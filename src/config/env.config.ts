import { z } from "zod";

/**
 * Environment configuration schema with validation
 */
const EnvSchema = z.object({
  // ─── Application ───────────────────────────────────────────────────
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),

  // ─── AI Provider ───────────────────────────────────────────────────
  ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is required"),
  AI_MODEL: z.string().default("claude-3-5-haiku-20241022"),
  AI_MAX_TOKENS: z.coerce.number().int().positive().default(300),

  // ─── Messaging (Sendblue) ──────────────────────────────────────────
  SENDBLUE_API_KEY: z.string().min(1, "SENDBLUE_API_KEY is required"),
  SENDBLUE_API_SECRET: z.string().min(1, "SENDBLUE_API_SECRET is required"),
  SENDBLUE_PHONE_NUMBER: z.string().default("+17862847802"),

  // ─── Database (Supabase) ───────────────────────────────────────────
  SUPABASE_URL: z.string().url("SUPABASE_URL must be a valid URL"),
  SUPABASE_SERVICE_KEY: z.string().min(1, "SUPABASE_SERVICE_KEY is required"),

  // ─── Google OAuth ──────────────────────────────────────────────────
  GOOGLE_CLIENT_ID: z.string().min(1, "GOOGLE_CLIENT_ID is required"),
  GOOGLE_CLIENT_SECRET: z.string().min(1, "GOOGLE_CLIENT_SECRET is required"),
  GOOGLE_REDIRECT_URI: z.string().url("GOOGLE_REDIRECT_URI must be a valid URL"),

  // ─── Redis ─────────────────────────────────────────────────────────
  REDIS_URL: z.string().default("redis://localhost:6379"),

  // ─── Landing Page ──────────────────────────────────────────────────
  LANDING_PAGE_ORIGIN: z.string().optional(),

  // ─── Feature Defaults ──────────────────────────────────────────────
  DEFAULT_TIMEZONE: z.string().default("America/New_York"),
  CONVERSATION_MAX_MESSAGES: z.coerce.number().int().positive().default(20),
});

export type Env = z.infer<typeof EnvSchema>;

/**
 * Validated and typed environment configuration
 * Use this instead of process.env for type safety
 */
export const env = EnvSchema.parse(process.env);

/**
 * Check if running in production
 */
export const isProd = env.NODE_ENV === "production";

/**
 * Check if running in development
 */
export const isDev = env.NODE_ENV === "development";

/**
 * Check if running in test
 */
export const isTest = env.NODE_ENV === "test";
