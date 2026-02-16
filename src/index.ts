import "dotenv/config";
import express from "express";
import { z } from "zod";
import { supabase } from "./db/client";
import { handleOAuthCallback } from "./calendar/google";
import { createSendblueContact, handleSendblueWebhook, sendIMessage } from "./messaging/sendblue";
import { startReminderWorker } from "./scheduler/reminders";
import { logger } from "./utils/logger";
import { PhoneUtil } from "./shared/utils/phone.util";
import { createLandingCorsMiddleware, parseAllowedOrigins } from "./api/middleware/cors.middleware";
import { errorHandler } from "./api/middleware/error-handler.middleware";
import { SendblueWebhookSchema, LandingSignupSchema } from "./shared/validation/webhook.schemas";

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins = parseAllowedOrigins(process.env.LANDING_PAGE_ORIGIN);
const landingCors = createLandingCorsMiddleware(allowedOrigins);


function splitName(name: string): { firstName?: string; lastName?: string } {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return {};
  if (parts.length === 1) return { firstName: parts[0] };

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}

// Parse JSON bodies (Sendblue webhooks)
app.use(express.json());
// Parse URL-encoded bodies (Twilio webhooks)
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "echobot" });
});

// Landing signup: create a Sendblue contact + local user profile
app.post("/api/landing-signup", landingCors, async (req, res) => {
  try {
    // Validate input
    const validationResult = LandingSignupSchema.safeParse(req.body);
    if (!validationResult.success) {
      res.status(400).json({
        error: "Invalid input",
        details: validationResult.error.errors
      });
      return;
    }

    const { phone: phoneInput, name = "" } = validationResult.data;
    const normalizedPhone = PhoneUtil.normalize(phoneInput);

    if (!normalizedPhone) {
      res.status(400).json({ error: "Please enter a valid phone number." });
      return;
    }
    const { firstName, lastName } = splitName(name);

    const sendblueContact = await createSendblueContact({
      number: normalizedPhone,
      firstName,
      lastName,
    });

    const userPayload: { phone: string; channel: string; name?: string } = {
      phone: normalizedPhone,
      channel: "imessage",
    };
    if (name) userPayload.name = name;

    const { error: upsertError } = await supabase
      .from("users")
      .upsert(userPayload, { onConflict: "phone" });

    if (upsertError) {
      logger.warn("Landing signup user upsert failed", {
        phone: normalizedPhone,
        error: upsertError.message,
      });
    }

    res.status(201).json({
      ok: true,
      phone: normalizedPhone,
      sendblue: sendblueContact,
    });
  } catch (err) {
    logger.error("Landing signup failed", {
      error: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined,
    });
    res.status(500).json({ error: "Unable to complete signup right now." });
  }
});

// ─── Webhook Endpoints ───────────────────────────────────────────────
// Sendblue: receives inbound iMessages
app.post("/webhooks/sendblue", async (req, res) => {
  try {
    // Validate webhook payload
    const validationResult = SendblueWebhookSchema.safeParse(req.body);
    if (!validationResult.success) {
      logger.warn("Invalid Sendblue webhook payload", {
        errors: validationResult.error.errors
      });
      res.status(400).json({ error: "Invalid payload" });
      return;
    }

    logger.info("Sendblue webhook received", {
      from: validationResult.data.from_number
    });
    await handleSendblueWebhook(validationResult.data);
    res.sendStatus(200);
  } catch (err) {
    logger.error("Sendblue webhook error", {
      error: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined
    });
    res.sendStatus(500);
  }
});


// ─── Google Calendar OAuth callback ──────────────────────────────────
app.get("/auth/google/callback", async (req, res) => {
  const { code, state } = req.query;

  if (!code || typeof code !== "string") {
    res.status(400).send("Missing authorization code");
    return;
  }

  if (!state || typeof state !== "string") {
    res.status(400).send("Missing state (phone number)");
    return;
  }

  try {
    await handleOAuthCallback(code, state);

    // Send confirmation text
    await sendIMessage({
      number: state,
      content: "🎉 Google connected! You can now use calendar and Gmail features. Try asking me to check your emails or create a calendar event!",
    });

    logger.info("OAuth callback successful", { phone: state });

    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Google Connected!</title>
          <style>
            body { font-family: system-ui; text-align: center; padding: 50px; }
            h1 { color: #10b981; }
          </style>
        </head>
        <body>
          <h1>✅ Google Connected!</h1>
          <p>Your calendar and Gmail are now linked to EchoBot.</p>
          <p>You can close this window and return to your messages.</p>
        </body>
      </html>
    `);
  } catch (err) {
    logger.error("OAuth callback error", {
      error: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined,
    });

    res.status(500).send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Connection Failed</title>
          <style>
            body { font-family: system-ui; text-align: center; padding: 50px; }
            h1 { color: #ef4444; }
          </style>
        </head>
        <body>
          <h1>❌ Connection Failed</h1>
          <p>Something went wrong. Please try again.</p>
        </body>
      </html>
    `);
  }
});

// ─── Error Handler (must be last) ───────────────────────────────────
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────────────────────
app.listen(PORT, () => {
  logger.info(`echobot running on port ${PORT}`);

  // Start reminder worker for background job processing
  // TODO: Install Redis first with: brew install redis
  // startReminderWorker();
  // logger.info("Reminder worker initialized");
});

export default app;
