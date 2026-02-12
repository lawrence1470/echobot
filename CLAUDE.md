# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

EchoBot is an iMessage-based family AI assistant that integrates with iMessage (via Sendblue), Google Calendar, and Claude AI to provide conversational calendar management, reminders, and family coordination.

**Core Flow**: Inbound message → Webhook → AI processing → Outbound response

## Development Commands

```bash
# Development (with hot reload)
npm run dev

# Build TypeScript
npm run build

# Production start
npm start

# Database operations (Supabase)
npm run db:push    # Apply schema changes
npm run db:reset   # Reset database to schema
```

## Architecture

### Message Processing Pipeline

1. **Webhook Entry** (`src/index.ts`)
   - `/webhooks/sendblue` - iMessage inbound (JSON)
   - Routes to handler in `src/messaging/sendblue.ts`

2. **Message Handler** (`src/messaging/sendblue.ts`)
   - Normalizes inbound payload into `InboundMessage` interface
   - Calls `processInboundMessage()` from `src/ai/agent.ts`
   - Sends reply via Sendblue

3. **AI Agent** (`src/ai/agent.ts`)
   - Fetches conversation history from Supabase (last 20 messages)
   - Stores user message in database
   - Calls Claude API with system prompt + history + new message
   - Returns reply (max 300 tokens for SMS brevity)
   - **TODO**: Parse action JSON (calendar events, reminders) from Claude's response

4. **Action Execution** (partially implemented)
   - Calendar: `src/calendar/google.ts` - OAuth2 flow, create/list events
   - Reminders: `src/scheduler/reminders.ts` - BullMQ queue with Redis backend
   - Database: `src/db/client.ts` - Supabase client (service role key)

### Key Components

**AI Agent (`src/ai/agent.ts`)**
- Claude Sonnet 4.5 with specialized system prompt for SMS-style responses
- Maintains conversation context per phone number
- New users get auto-created on first message
- Expected action format: JSON blocks in triple backticks with `action`, `title`, `date`, etc.

**Calendar Integration (`src/calendar/google.ts`)**
- OAuth2 flow initiated by sending user an auth URL
- Refresh token stored in Supabase `users` table
- Creates events on primary calendar
- Mirrors events to local `events` table for cross-reference

**Reminder System (`src/scheduler/reminders.ts`)**
- BullMQ queue backed by Redis
- Delayed jobs scheduled for `remind_at` time
- Worker process (`startReminderWorker()`) sends reminders via appropriate channel
- Job IDs stored in database for cancellation capability

**Database (`src/db/schema.sql`)**
- `users` - phone numbers, names, Google tokens, timezone settings
- `messages` - conversation history (role: user|assistant)
- `events` - calendar events created by bot
- `reminders` - scheduled notifications with BullMQ job references

### Channel Architecture

**iMessage via Sendblue**
- Primary and only messaging channel
- Supports MMS (media_url), group messages, and SMS fallback
- Webhook receives JSON payload with `is_outbound` flag to ignore echoes

### Environment Configuration

Required environment variables (see `.env.example`):
- **Supabase**: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` (server-side only)
- **Claude API**: `ANTHROPIC_API_KEY`
- **Sendblue**: `SENDBLUE_API_KEY`, `SENDBLUE_API_SECRET`
- **Google OAuth**: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`
- **Redis**: `REDIS_URL` (defaults to localhost:6379)

### Path Aliases

TypeScript uses `@/*` for `src/*` imports (configured in `tsconfig.json`).

## Important Patterns

### Message Storage
All messages (user + assistant) are stored in Supabase `messages` table for conversation context. History is fetched in reverse chronological order (newest first), then reversed for Claude API.

### Google Calendar Timezone
Currently hardcoded to `America/New_York` in `src/calendar/google.ts:96,100`. Should be pulled from `users.timezone` column.

### Action Parsing
Claude's response may contain JSON action blocks (e.g., `{"action": "create_event", ...}`). Parsing and execution logic is marked TODO in `src/ai/agent.ts:148`.

### Reminder Worker Lifecycle
Start the reminder worker process separately or in `src/index.ts` for production. It's not auto-started in the current codebase.

### Service Role Key Security
The Supabase service role key bypasses Row-Level Security (RLS). RLS policies are currently disabled (commented out in `schema.sql`). Enable before production.

## Database Schema Notes

- Single-user architecture - one bot instance per phone number
- `messages.phone` directly references `users.phone` (not UUID)
- `reminders.job_id` links to BullMQ for job cancellation
- Indexes optimize for conversation history lookup and pending reminders

## Known TODOs

1. Parse and execute action JSON from Claude's responses (`src/ai/agent.ts:148`)
2. Wire up Google OAuth callback endpoint to exchange code for tokens (`src/index.ts:52`)
3. User timezone handling in calendar events (`src/calendar/google.ts:96`)
4. Start reminder worker process in production (`src/scheduler/reminders.ts:69`)
5. Enable Row-Level Security policies for production deployment
