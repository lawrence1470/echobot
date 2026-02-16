import { z } from "zod";

/**
 * Sendblue webhook payload validation schema
 */
export const SendblueWebhookSchema = z.object({
  accountEmail: z.string().email(),
  content: z.string().max(10000), // Prevent DoS via huge messages
  is_outbound: z.boolean(),
  from_number: z.string().regex(/^\+\d{10,15}$/),
  to_number: z.string().regex(/^\+\d{10,15}$/),
  was_downgraded: z.boolean(),
  media_url: z.string().url().optional(),
  message_type: z.enum(["message", "group_message"]),
  group_id: z.string().optional(),
  participants: z.array(z.string()).optional(),
  date: z.string(),
});

export type SendblueWebhook = z.infer<typeof SendblueWebhookSchema>;

/**
 * Landing page signup validation schema
 */
export const LandingSignupSchema = z.object({
  phone: z.string().min(10).max(20),
  name: z.string().min(1).max(100).optional(),
});

export type LandingSignup = z.infer<typeof LandingSignupSchema>;
