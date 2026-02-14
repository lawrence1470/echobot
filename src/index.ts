import "dotenv/config";
import express from "express";
import { supabase } from "./db/client";
import { handleOAuthCallback } from "./calendar/google";
import { createSendblueContact, handleSendblueWebhook, sendIMessage } from "./messaging/sendblue";
import { startReminderWorker } from "./scheduler/reminders";
import { logger } from "./utils/logger";

const app = express();
const PORT = process.env.PORT || 3000;
const LANDING_ALLOWED_ORIGINS = new Set(
  [
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    ...(process.env.LANDING_PAGE_ORIGIN ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ]
);

function setLandingCors(req: express.Request, res: express.Response) {
  const origin = req.headers.origin;
  if (origin && LANDING_ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function normalizePhone(rawPhone: string): string | null {
  const trimmed = rawPhone.trim();
  const digits = trimmed.replace(/\D/g, "");

  if (digits.length === 10) {
    return `+1${digits}`;
  }

  if (digits.length === 11 && digits.startsWith("1")) {
    return `+${digits}`;
  }

  if (/^\+\d{10,15}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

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
app.options("/api/landing-signup", (req, res) => {
  setLandingCors(req, res);
  res.sendStatus(204);
});

app.post("/api/landing-signup", async (req, res) => {
  setLandingCors(req, res);

  try {
    const phoneInput =
      typeof req.body?.phone === "string" ? req.body.phone : "";
    const normalizedPhone = normalizePhone(phoneInput);

    if (!normalizedPhone) {
      res.status(400).json({ error: "Please enter a valid phone number." });
      return;
    }

    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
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
    logger.info("Sendblue webhook received", { from: req.body.from_number });
    await handleSendblueWebhook(req.body);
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

// ─── Start Server ────────────────────────────────────────────────────
app.listen(PORT, () => {
  logger.info(`echobot running on port ${PORT}`);

  // Start reminder worker for background job processing
  // TODO: Install Redis first with: brew install redis
  // startReminderWorker();
  // logger.info("Reminder worker initialized");
});

export default app;
