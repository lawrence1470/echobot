import Anthropic from "@anthropic-ai/sdk";
import { supabase } from "../db/client";
import { logger } from "../utils/logger";
import { parseActions, executeActions } from "./actions";

// ─── Types ──────────────────────────────────────────────────────────
export interface InboundMessage {
  phone: string;
  text: string;
  mediaUrl?: string;
  channel: "imessage";
  groupId?: string;
}

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
}

// ─── Claude Client ──────────────────────────────────────────────────
const claude = new Anthropic();

// ─── System Prompt ──────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are EchoBot, a friendly family AI assistant that lives in text messages.

Your job is to help families stay organized. You can:
- Manage calendar events (add, check, remind)
- Coordinate schedules between family members
- Set reminders for important things
- **Manage Gmail** (read unread emails, send emails, search)
- Answer quick questions
- Parse photos of school flyers, invites, etc. into calendar events

Communication style:
- Keep messages SHORT — you're texting, not writing essays
- Use a warm, casual tone (like a helpful friend)
- Use line breaks instead of bullet points
- Confirm actions clearly ("Got it! Added soccer practice to Tuesday at 4pm")
- Ask clarifying questions when details are missing
- Never be preachy or over-explain

When you need to create a calendar event, respond with a JSON block like:
{"action": "create_event", "title": "...", "date": "YYYY-MM-DD", "time": "HH:MM", "duration_minutes": 60}

When you need to set a reminder:
{"action": "set_reminder", "message": "...", "remind_at": "YYYY-MM-DDTHH:MM:SS"}

When you need to check emails:
{"action": "get_emails", "maxResults": 10}

When you need to send an email:
{"action": "send_email", "to": "email@example.com", "subject": "...", "body": "..."}

When you need to search emails:
{"action": "search_emails", "query": "from:john subject:meeting", "maxResults": 5}

Always wrap action JSON in triple backticks so the system can parse it.`;

// ─── Conversation History ───────────────────────────────────────────
// Fetches recent messages for context (last 20 messages)
async function getConversationHistory(
  phone: string
): Promise<ConversationMessage[]> {
  const { data, error } = await supabase
    .from("messages")
    .select("role, content")
    .eq("phone", phone)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    logger.error("Failed to fetch conversation history", error);
    return [];
  }

  return (data ?? []).reverse() as ConversationMessage[];
}

// Store a message in the conversation log
async function storeMessage(
  phone: string,
  role: "user" | "assistant",
  content: string,
  channel: "imessage"
) {
  const { error } = await supabase.from("messages").insert({
    phone,
    role,
    content,
    channel,
  });

  if (error) {
    logger.error("Failed to store message", error);
  }
}

// ─── Process Inbound Message ────────────────────────────────────────
export async function processInboundMessage(
  msg: InboundMessage
): Promise<string | null> {
  logger.info("Processing message", {
    from: msg.phone,
    channel: msg.channel,
  });

  // Get user profile for personalization
  const { data: user } = await supabase
    .from("users")
    .select("*")
    .eq("phone", msg.phone)
    .single();

  // If new user, create a profile
  if (!user) {
    await supabase.from("users").insert({
      phone: msg.phone,
      channel: msg.channel,
    });

    return (
      "Hey! 👋 I'm EchoBot, your family's AI assistant.\n\n" +
      "I can help with:\n" +
      "📅 Calendar & scheduling\n" +
      "⏰ Reminders\n" +
      "🍽️ Meal planning\n\n" +
      "What's your name?"
    );
  }

  // Build conversation with history
  const history = await getConversationHistory(msg.phone);

  // Store the inbound message
  await storeMessage(msg.phone, "user", msg.text, msg.channel);

  // Build messages array for Claude
  const messages: ConversationMessage[] = [
    ...history,
    { role: "user", content: msg.text },
  ];

  // Call Claude
  try {
    const response = await claude.messages.create({
      model: "claude-3-5-haiku-20241022", // Cheapest model - perfect for SMS chatbot
      max_tokens: 300, // Keep responses short for SMS
      system: SYSTEM_PROMPT + (user.name ? `\n\nUser's name: ${user.name}` : ""),
      messages,
    });

    const reply =
      response.content[0].type === "text" ? response.content[0].text : null;

    if (reply) {
      // Store the assistant reply
      await storeMessage(msg.phone, "assistant", reply, msg.channel);

      // Parse and execute actions (calendar, reminders, Gmail)
      const actions = parseActions(reply);
      if (actions.length > 0) {
        logger.info("Executing actions", { count: actions.length, phone: msg.phone });
        const actionResults = await executeActions(actions, msg.phone);

        // If actions produced results, append them to the reply
        if (actionResults.length > 0) {
          return reply + "\n\n" + actionResults.join("\n");
        }
      }
    }

    return reply;
  } catch (err) {
    logger.error("Claude API error", err);
    return "Sorry, I hit a snag. Try again in a sec!";
  }
}
