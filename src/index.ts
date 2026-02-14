import "dotenv/config";
import express from "express";
import { handleSendblueWebhook } from "./messaging/sendblue";
import { startReminderWorker } from "./scheduler/reminders";
import { logger } from "./utils/logger";

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON bodies (Sendblue webhooks)
app.use(express.json());
// Parse URL-encoded bodies (Twilio webhooks)
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "echobot" });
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
  // TODO: exchange code for tokens, store refresh token in Supabase
  const { code } = req.query;
  if (!code) {
    res.status(400).send("Missing authorization code");
    return;
  }
  // Placeholder — wire up in calendar/google.ts
  res.send("Calendar connected! You can close this window.");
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
