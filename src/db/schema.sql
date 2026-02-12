-- ─── EchoBot Database Schema ─────────────────────────────────────────
-- Run this in your Supabase SQL editor to set up the tables.

-- Users: one row per phone number
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,
  name text,
  channel text not null default 'imessage', -- 'imessage' | 'sms'
  timezone text default 'America/New_York',
  google_refresh_token text,
  google_calendar_id text,
  onboarded boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Messages: conversation log (for context window)
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  phone text not null references users(phone),
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  channel text not null,
  created_at timestamptz default now()
);

-- Events: calendar events created by echobot
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id),
  title text not null,
  description text,
  start_at timestamptz not null,
  end_at timestamptz,
  google_event_id text,
  recurrence text, -- iCal RRULE string
  created_at timestamptz default now()
);

-- Reminders: scheduled notifications
create table if not exists reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id),
  message text not null,
  remind_at timestamptz not null,
  sent boolean default false,
  job_id text, -- BullMQ job ID for cancellation
  created_at timestamptz default now()
);

-- Indexes
create index if not exists idx_messages_phone on messages(phone, created_at desc);
create index if not exists idx_events_user on events(user_id, start_at);
create index if not exists idx_reminders_pending on reminders(remind_at) where sent = false;
create index if not exists idx_users_phone on users(phone);

-- Row-level security (enable once auth is wired up)
-- alter table users enable row level security;
-- alter table messages enable row level security;
-- alter table events enable row level security;
-- alter table reminders enable row level security;
