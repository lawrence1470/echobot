import { google } from "googleapis";
import { supabase } from "../db/client";
import { logger } from "../utils/logger";

// ─── OAuth2 Client ──────────────────────────────────────────────────
function getOAuth2Client() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI // e.g. https://yourdomain.com/auth/google/callback
  );
}

// ─── Generate Auth URL ──────────────────────────────────────────────
// Send this link to the user via text so they can connect their Google account
export function getGoogleAuthUrl(phone: string): string {
  const oauth2 = getOAuth2Client();

  return oauth2.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/gmail.send",
      "https://www.googleapis.com/auth/gmail.modify",
    ],
    state: phone, // pass phone number through OAuth flow
  });
}

// Backward compatibility alias
export const getCalendarAuthUrl = getGoogleAuthUrl;

// ─── Exchange Code for Tokens ───────────────────────────────────────
export async function handleOAuthCallback(code: string, phone: string) {
  const oauth2 = getOAuth2Client();
  const { tokens } = await oauth2.getToken(code);

  // Store refresh token in Supabase
  await supabase
    .from("users")
    .update({
      google_refresh_token: tokens.refresh_token,
      google_calendar_id: "primary",
    })
    .eq("phone", phone);

  logger.info("Google Calendar connected", { phone });
}

// ─── Get Authenticated Calendar Client ──────────────────────────────
async function getCalendarClient(phone: string) {
  const { data: user } = await supabase
    .from("users")
    .select("google_refresh_token")
    .eq("phone", phone)
    .single();

  if (!user?.google_refresh_token) {
    return null; // Calendar not connected
  }

  const oauth2 = getOAuth2Client();
  oauth2.setCredentials({ refresh_token: user.google_refresh_token });

  return google.calendar({ version: "v3", auth: oauth2 });
}

// ─── Create Calendar Event ──────────────────────────────────────────
export async function createCalendarEvent(
  phone: string,
  event: {
    title: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM
    durationMinutes?: number;
    description?: string;
  }
) {
  const calendar = await getCalendarClient(phone);

  if (!calendar) {
    const authUrl = getGoogleAuthUrl(phone);
    return {
      success: false,
      message: `Calendar not connected. Tap here to connect Google: ${authUrl}`,
    };
  }

  const startDateTime = `${event.date}T${event.time}:00`;
  const duration = event.durationMinutes ?? 60;
  const endDate = new Date(
    new Date(startDateTime).getTime() + duration * 60000
  );

  try {
    const res = await calendar.events.insert({
      calendarId: "primary",
      requestBody: {
        summary: event.title,
        description: event.description,
        start: {
          dateTime: startDateTime,
          timeZone: "America/New_York", // TODO: use user's timezone
        },
        end: {
          dateTime: endDate.toISOString(),
          timeZone: "America/New_York",
        },
      },
    });

    // Store in our DB too
    const { data: user } = await supabase
      .from("users")
      .select("id")
      .eq("phone", phone)
      .single();

    if (user) {
      await supabase.from("events").insert({
        user_id: user.id,
        title: event.title,
        description: event.description,
        start_at: startDateTime,
        end_at: endDate.toISOString(),
        google_event_id: res.data.id,
      });
    }

    logger.info("Calendar event created", {
      phone,
      title: event.title,
      googleId: res.data.id,
    });

    return { success: true, eventId: res.data.id };
  } catch (err) {
    logger.error("Failed to create calendar event", err);
    return { success: false, message: "Couldn't create the event. Try again?" };
  }
}

// ─── Get Upcoming Events ────────────────────────────────────────────
export async function getUpcomingEvents(phone: string, days: number = 7) {
  const calendar = await getCalendarClient(phone);
  if (!calendar) {
    logger.warn("Calendar not connected", { phone });
    return [];
  }

  const now = new Date();
  const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  try {
    const res = await calendar.events.list({
      calendarId: "primary",
      timeMin: now.toISOString(),
      timeMax: future.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
      maxResults: 20,
    });

    return (res.data.items ?? []).map((e) => ({
      title: e.summary,
      start: e.start?.dateTime || e.start?.date,
      end: e.end?.dateTime || e.end?.date,
      description: e.description,
    }));
  } catch (err) {
    logger.error("Failed to fetch events", err);
    return [];
  }
}
