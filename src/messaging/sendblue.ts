import { processInboundMessage } from "../ai/agent";
import { logger } from "../utils/logger";

// ─── Sendblue Types ──────────────────────────────────────────────────
interface SendblueInbound {
  accountEmail: string;
  content: string;
  is_outbound: boolean;
  from_number: string;
  to_number: string;
  was_downgraded: boolean; // true if fell back to SMS
  media_url?: string;      // MMS image URL
  message_type: "message" | "group_message";
  group_id?: string;
  participants?: string[];
  date: string;
}

interface SendblueSendOptions {
  number: string;
  content: string;
  mediaUrl?: string;
  groupId?: string;
}

interface SendblueCreateContactOptions {
  number: string;
  firstName?: string;
  lastName?: string;
}

// ─── Sendblue API Client ────────────────────────────────────────────
const SENDBLUE_API = "https://api.sendblue.co/api";

async function sendblueRequest(
  endpoint: string,
  body: Record<string, unknown>
) {
  const res = await fetch(`${SENDBLUE_API}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "sb-api-key-id": process.env.SENDBLUE_API_KEY!,
      "sb-api-secret-key": process.env.SENDBLUE_API_SECRET!,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Sendblue API error ${res.status}: ${text}`);
  }

  return res.json();
}

// ─── Send iMessage ──────────────────────────────────────────────────
export async function sendIMessage(opts: SendblueSendOptions) {
  logger.info("Sending iMessage", { to: opts.number });

  if (opts.groupId) {
    return sendblueRequest("/send-group-message", {
      numbers: [opts.number],
      group_id: opts.groupId,
      content: opts.content,
      ...(opts.mediaUrl && { media_url: opts.mediaUrl }),
    });
  }

  return sendblueRequest("/send-message", {
    number: opts.number,
    from_number: process.env.SENDBLUE_PHONE_NUMBER || "+17862847802",
    content: opts.content,
    ...(opts.mediaUrl && { media_url: opts.mediaUrl }),
  });
}

// ─── Create Contact ────────────────────────────────────────────────
export async function createSendblueContact(opts: SendblueCreateContactOptions) {
  logger.info("Creating Sendblue contact", { number: opts.number });

  return sendblueRequest("/create-contact", {
    number: opts.number,
    ...(opts.firstName && { first_name: opts.firstName }),
    ...(opts.lastName && { last_name: opts.lastName }),
  });
}

// ─── Handle Inbound Webhook ─────────────────────────────────────────
export async function handleSendblueWebhook(payload: SendblueInbound) {
  // Ignore outbound message echoes
  if (payload.is_outbound) return;

  const reply = await processInboundMessage({
    phone: payload.from_number,
    text: payload.content,
    mediaUrl: payload.media_url,
    channel: "imessage",
    groupId: payload.group_id,
  });

  if (reply) {
    await sendIMessage({
      number: payload.from_number,
      content: reply,
      groupId: payload.group_id,
    });
  }
}
