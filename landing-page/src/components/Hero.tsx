"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

const ECHOBOT_PHONE = "+17862847802";
const SMS_URL = `sms:${ECHOBOT_PHONE}?&body=Hi%20EchoBot!`;
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000").replace(/\/$/, "");

type SignupState =
  | { type: "idle"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export default function Hero() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signupState, setSignupState] = useState<SignupState>({
    type: "idle",
    message: "",
  });

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSignupState({ type: "idle", message: "" });

    try {
      const response = await fetch(`${API_BASE_URL}/api/landing-signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(payload?.error || "Signup failed. Please try again.");
      }

      setSignupState({
        type: "success",
        message: `Success. ${payload?.phone || "Your number"} is now registered.`,
      });
      setName("");
      setPhone("");
    } catch (err) {
      setSignupState({
        type: "error",
        message: err instanceof Error ? err.message : "Signup failed. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative min-h-screen bg-charcoal text-cream overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-50" />

      {/* Floating gradient blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-coral rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-mint rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "4s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-charcoal/80 backdrop-blur-sm border border-cream/20 rounded-full px-4 py-2 mb-8"
        >
          <span className="text-xs font-medium text-mint">✓ No app needed</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold mb-6 leading-tight text-balance"
        >
          Your family AI
          <br />
          assistant via{" "}
          <span className="text-coral">text</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-cream/80 mb-8 max-w-2xl text-balance"
        >
          Calendar, reminders, and AI chat - all in your messages. No downloads, no logins, no BS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {["📅 Calendar", "⏰ Reminders", "💬 AI Chat", "⚡ Instant"].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 + idx * 0.1 }}
              className="bg-charcoal/60 backdrop-blur-sm border border-cream/20 rounded-2xl px-4 py-2"
            >
              <span className="text-sm font-medium text-cream/90">{feature}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="space-y-4"
        >
          <form
            onSubmit={handleSignup}
            className="bg-charcoal/80 backdrop-blur-sm border border-cream/20 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row gap-3 md:items-center max-w-3xl"
          >
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              type="text"
              placeholder="Name (optional)"
              className="flex-1 min-w-0 rounded-xl bg-charcoal/50 border border-cream/30 px-4 py-3 text-cream placeholder:text-cream/50 focus:outline-none focus:border-coral"
            />
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              type="tel"
              required
              placeholder="Phone number"
              className="flex-1 min-w-0 rounded-xl bg-charcoal/50 border border-cream/30 px-4 py-3 text-cream placeholder:text-cream/50 focus:outline-none focus:border-coral"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-mint hover:bg-mint/90 disabled:opacity-70 text-charcoal font-bold px-6 py-3 transition-colors"
            >
              {isSubmitting ? "Creating..." : "Sign up"}
            </button>
          </form>

          {signupState.message ? (
            <p
              className={`text-sm ${
                signupState.type === "error" ? "text-red-300" : "text-mint"
              }`}
            >
              {signupState.message}
            </p>
          ) : null}

          <a
            href={SMS_URL}
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral/90 text-white font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Text EchoBot Now
            <span className="text-xl">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
