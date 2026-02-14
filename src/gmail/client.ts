import { google } from "googleapis";
import { supabase } from "../db/client";
import { logger } from "../utils/logger";

// ─── Gmail OAuth Client Factory ─────────────────────────────────────
function getOAuth2Client() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
}

// ─── Get Gmail Client ───────────────────────────────────────────────
async function getGmailClient(phone: string) {
  const { data: user } = await supabase
    .from("users")
    .select("google_refresh_token")
    .eq("phone", phone)
    .single();

  if (!user?.google_refresh_token) {
    return null; // Gmail not connected
  }

  const oauth2 = getOAuth2Client();
  oauth2.setCredentials({
    refresh_token: user.google_refresh_token,
  });

  return google.gmail({ version: "v1", auth: oauth2 });
}

// ─── Read Recent Emails ─────────────────────────────────────────────
export async function getRecentEmails(phone: string, maxResults = 10) {
  const gmail = await getGmailClient(phone);
  if (!gmail) return null;

  const response = await gmail.users.messages.list({
    userId: "me",
    maxResults,
    q: "is:unread", // Only unread emails
  });

  const messages = response.data.messages || [];
  const emails = [];

  for (const message of messages) {
    const email = await gmail.users.messages.get({
      userId: "me",
      id: message.id!,
      format: "full",
    });

    const headers = email.data.payload?.headers || [];
    const subject = headers.find((h) => h.name === "Subject")?.value || "(No subject)";
    const from = headers.find((h) => h.name === "From")?.value || "Unknown";
    const snippet = email.data.snippet || "";

    emails.push({ id: message.id, subject, from, snippet });
  }

  return emails;
}

// ─── Send Email ─────────────────────────────────────────────────────
export async function sendEmail(
  phone: string,
  to: string,
  subject: string,
  body: string
) {
  const gmail = await getGmailClient(phone);
  if (!gmail) return null;

  const message = [
    `To: ${to}`,
    `Subject: ${subject}`,
    "",
    body,
  ].join("\n");

  const encodedMessage = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedMessage,
    },
  });

  logger.info("Gmail sent", { to, messageId: response.data.id });
  return response.data;
}

// ─── Search Emails ──────────────────────────────────────────────────
export async function searchEmails(phone: string, query: string, maxResults = 5) {
  const gmail = await getGmailClient(phone);
  if (!gmail) return null;

  const response = await gmail.users.messages.list({
    userId: "me",
    maxResults,
    q: query,
  });

  const messages = response.data.messages || [];
  const emails = [];

  for (const message of messages) {
    const email = await gmail.users.messages.get({
      userId: "me",
      id: message.id!,
      format: "metadata",
      metadataHeaders: ["Subject", "From", "Date"],
    });

    const headers = email.data.payload?.headers || [];
    const subject = headers.find((h) => h.name === "Subject")?.value || "(No subject)";
    const from = headers.find((h) => h.name === "From")?.value || "Unknown";
    const date = headers.find((h) => h.name === "Date")?.value || "";

    emails.push({ id: message.id, subject, from, date });
  }

  return emails;
}
