"use client";

import { motion } from "framer-motion";

const ECHOBOT_PHONE = "+17862847802";
const SMS_URL = `sms:${ECHOBOT_PHONE}?&body=Hi%20EchoBot!`;

export default function Hero() {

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
        >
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
