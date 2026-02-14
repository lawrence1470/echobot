import { getRecentEmails, sendEmail, searchEmails } from "../gmail/client";
import { createCalendarEvent, getUpcomingEvents, getGoogleAuthUrl } from "../calendar/google";
import { supabase } from "../db/client";
import { logger } from "../utils/logger";

export interface Action {
  action: string;
  [key: string]: unknown;
}

// ─── Check Google Connection ────────────────────────────────────────
async function isGoogleConnected(phone: string): Promise<boolean> {
  const { data: user } = await supabase
    .from("users")
    .select("google_refresh_token")
    .eq("phone", phone)
    .single();

  return !!user?.google_refresh_token;
}

// ─── Parse Actions from Claude Response ────────────────────────────
export function parseActions(text: string): Action[] {
  const actions: Action[] = [];
  const codeBlockRegex = /```(?:json)?\s*(\{[\s\S]*?\})\s*```/g;

  let match;
  while ((match = codeBlockRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.action) {
        actions.push(parsed);
      }
    } catch (err) {
      logger.warn("Failed to parse action JSON", { text: match[1] });
    }
  }

  return actions;
}

// ─── Execute Actions ────────────────────────────────────────────────
export async function executeActions(
  actions: Action[],
  phone: string
): Promise<string[]> {
  const results: string[] = [];

  for (const action of actions) {
    try {
      const result = await executeAction(action, phone);
      if (result) results.push(result);
    } catch (err) {
      logger.error("Action execution failed", {
        action: action.action,
        error: err instanceof Error ? err.message : String(err),
      });
      results.push(`❌ Failed to ${action.action}: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  }

  return results;
}

// ─── Execute Single Action ──────────────────────────────────────────
async function executeAction(action: Action, phone: string): Promise<string | null> {
  switch (action.action) {
    case "get_emails": {
      const connected = await isGoogleConnected(phone);
      if (!connected) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      const maxResults = typeof action.maxResults === "number" ? action.maxResults : 10;
      const emails = await getRecentEmails(phone, maxResults);

      if (!emails) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      if (emails.length === 0) {
        return "📧 No unread emails!";
      }

      return `📧 You have ${emails.length} unread email(s):\n\n` +
        emails.map((e, i) => `${i + 1}. From: ${e.from}\nSubject: ${e.subject}\n${e.snippet}\n`).join("\n");
    }

    case "send_email": {
      const connected = await isGoogleConnected(phone);
      if (!connected) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      const to = String(action.to || "");
      const subject = String(action.subject || "");
      const body = String(action.body || "");

      if (!to || !subject || !body) {
        return "❌ Missing email details (to, subject, or body)";
      }

      const result = await sendEmail(phone, to, subject, body);
      if (!result) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      return `✅ Email sent to ${to}`;
    }

    case "search_emails": {
      const connected = await isGoogleConnected(phone);
      if (!connected) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      const query = String(action.query || "");
      const maxResults = typeof action.maxResults === "number" ? action.maxResults : 5;

      if (!query) {
        return "❌ Missing search query";
      }

      const emails = await searchEmails(phone, query, maxResults);

      if (!emails) {
        const authUrl = getGoogleAuthUrl(phone);
        return `📧 Gmail not connected. Tap here to connect Google: ${authUrl}`;
      }

      if (emails.length === 0) {
        return `📧 No emails found for: ${query}`;
      }

      return `📧 Found ${emails.length} email(s):\n\n` +
        emails.map((e, i) => `${i + 1}. From: ${e.from}\nSubject: ${e.subject}\nDate: ${e.date}\n`).join("\n");
    }

    case "create_event": {
      const title = String(action.title || "");
      const date = String(action.date || "");
      const time = String(action.time || "");
      const durationMinutes = typeof action.durationMinutes === "number" ? action.durationMinutes : 60;
      const description = action.description ? String(action.description) : undefined;

      if (!title || !date || !time) {
        return "❌ Missing event details (title, date, or time)";
      }

      const result = await createCalendarEvent(phone, {
        title,
        date,
        time,
        durationMinutes,
        description,
      });

      if (!result.success) {
        return result.message || "❌ Failed to create calendar event";
      }

      return `📅 Event created: ${title} on ${date} at ${time}`;
    }

    case "get_events": {
      const days = typeof action.days === "number" ? action.days : 7;
      const events = await getUpcomingEvents(phone, days);

      if (events.length === 0) {
        return `📅 No upcoming events in the next ${days} days`;
      }

      return `📅 Upcoming events (next ${days} days):\n\n` +
        events.map((e, i) => `${i + 1}. ${e.title}\n   ${e.start}\n${e.description ? `   ${e.description}\n` : ""}`).join("\n");
    }

    default:
      logger.warn("Unknown action", { action: action.action });
      return null;
  }
}
