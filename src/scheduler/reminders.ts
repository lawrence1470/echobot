import { Queue, Worker } from "bullmq";
import { supabase } from "../db/client";
import { sendIMessage } from "../messaging/sendblue";
import { logger } from "../utils/logger";

// ─── Redis Connection ───────────────────────────────────────────────
const connection = {
  host: process.env.REDIS_URL?.includes("railway.internal")
    ? "redis.railway.internal"
    : process.env.REDIS_URL?.split("@")[1]?.split(":")[0] || "localhost",
  port: parseInt(
    process.env.REDIS_URL?.split(":").pop()?.split("/")[0] || "6379"
  ),
  password: process.env.REDIS_URL?.split(":")[2]?.split("@")[0],
  maxRetriesPerRequest: null,
};

// ─── Reminder Queue ─────────────────────────────────────────────────
export const reminderQueue = new Queue("reminders", { connection });

// ─── Schedule a Reminder ────────────────────────────────────────────
export async function scheduleReminder(
  userId: string,
  phone: string,
  message: string,
  remindAt: Date,
  channel: "imessage" = "imessage"
) {
  const delay = remindAt.getTime() - Date.now();

  if (delay <= 0) {
    logger.warn("Reminder time is in the past, sending immediately");
  }

  const job = await reminderQueue.add(
    "send-reminder",
    { userId, phone, message, channel },
    { delay: Math.max(delay, 0) }
  );

  // Store in DB so we can list/cancel reminders
  await supabase.from("reminders").insert({
    user_id: userId,
    message,
    remind_at: remindAt.toISOString(),
    job_id: job.id,
  });

  logger.info("Reminder scheduled", {
    phone,
    remindAt: remindAt.toISOString(),
    jobId: job.id,
  });

  return job.id;
}

// ─── Cancel a Reminder ──────────────────────────────────────────────
export async function cancelReminder(jobId: string) {
  const job = await reminderQueue.getJob(jobId);
  if (job) {
    await job.remove();
  }

  await supabase
    .from("reminders")
    .update({ sent: true })
    .eq("job_id", jobId);

  logger.info("Reminder cancelled", { jobId });
}

// ─── Worker: Processes Due Reminders ────────────────────────────────
export function startReminderWorker() {
  const worker = new Worker(
    "reminders",
    async (job) => {
      const { phone, message, channel } = job.data;

      logger.info("Sending reminder", { phone, message });

      try {
        await sendIMessage({ number: phone, content: `⏰ Reminder: ${message}` });

        // Mark as sent in DB
        await supabase
          .from("reminders")
          .update({ sent: true })
          .eq("job_id", job.id);
      } catch (err) {
        logger.error("Failed to send reminder", err);
        throw err; // BullMQ will retry
      }
    },
    {
      connection,
      concurrency: 5,
    }
  );

  worker.on("completed", (job) => {
    logger.info("Reminder sent successfully", { jobId: job.id });
  });

  worker.on("failed", (job, err) => {
    logger.error("Reminder job failed", { jobId: job?.id, error: err.message });
  });

  logger.info("Reminder worker started");
  return worker;
}
