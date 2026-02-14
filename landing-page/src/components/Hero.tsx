"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg px-6 py-20">
      {/* Rotating circles background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] border-8 border-brutal-pink rounded-full opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] border-8 border-brutal-lime rounded-full opacity-20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Stamp badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-8"
        >
          <div className="bg-brutal-yellow border-4 border-brutal-black px-6 py-3 rotate-[-3deg] shadow-brutal">
            <p className="font-mono text-sm font-bold uppercase tracking-wider">
              ⚡ NO APPS • NO BS • JUST TEXT
            </p>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-7xl md:text-9xl font-bold mb-8 leading-none"
        >
          <span className="block text-stroke text-transparent">ECHO</span>
          <span className="block bg-brutal-pink text-brutal-white px-4 py-2 inline-block border-4 border-brutal-black shadow-brutal-lg rotate-[1deg]">
            BOT
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl md:text-4xl font-bold mb-12 max-w-3xl"
        >
          Your AI assistant lives in your{" "}
          <span className="bg-brutal-lime px-3 py-1 border-4 border-brutal-black inline-block rotate-[-1deg]">
            text messages
          </span>
        </motion.p>

        {/* Features grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {[
            "📅 CALENDAR",
            "⏰ REMINDERS",
            "🤖 AI CHAT",
            "🔥 INSTANT",
            "📱 iMESSAGE",
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-brutal-white border-4 border-brutal-black px-5 py-3 font-mono font-bold text-sm shadow-brutal hover:shadow-brutal-hover transition-all hover:-translate-y-1"
            >
              {feature}
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <button className="group relative bg-brutal-blue border-8 border-brutal-black px-12 py-6 text-3xl font-bold shadow-brutal-lg hover:shadow-brutal transition-all hover:-translate-y-2 active:translate-y-1 active:shadow-none">
            <span className="relative z-10">TEXT ECHOBOT NOW 👋</span>
            <div className="absolute inset-0 bg-brutal-yellow transform translate-x-2 translate-y-2 -z-10 border-4 border-brutal-black" />
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 flex items-center gap-4 justify-center"
        >
          <div className="bg-brutal-black text-brutal-yellow border-4 border-brutal-black px-4 py-2 font-mono text-sm font-bold">
            ★★★★★
          </div>
          <p className="font-mono text-sm">
            <span className="font-bold">2,847</span> people already chatting
          </p>
        </motion.div>
      </div>
    </section>
  );
}
