"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const conversations = [
  [
    { type: "user", text: "What's on my calendar tomorrow?" },
    { type: "bot", text: "You have:\n• Team standup at 10am\n• Lunch with Sarah at 12pm\n• Client call at 3pm" },
    { type: "user", text: "Move lunch to 1pm" },
    { type: "bot", text: "✓ Done! Lunch with Sarah moved to 1pm tomorrow." },
  ],
  [
    { type: "user", text: "Remind me to call mom at 6pm" },
    { type: "bot", text: "✓ Got it! I'll remind you to call mom today at 6pm." },
    { type: "user", text: "What's the weather like?" },
    { type: "bot", text: "Currently 72°F and sunny. Perfect day! ☀️" },
  ],
];

const springTransition = {
  type: "spring" as const,
  stiffness: 500,
  damping: 30,
};

export default function MessageDemo() {
  const [conversationIndex, setConversationIndex] = useState(0);
  const [messages, setMessages] = useState<typeof conversations[0]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const currentConversation = conversations[conversationIndex];

    if (currentIndex < currentConversation.length) {
      const message = currentConversation[currentIndex];

      if (message.type === "bot") {
        setIsTyping(true);
        const typingTimer = setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [...prev, message]);
          setCurrentIndex((prev) => prev + 1);
        }, 1200);
        return () => clearTimeout(typingTimer);
      } else {
        const timer = setTimeout(() => {
          setMessages((prev) => [...prev, message]);
          setCurrentIndex((prev) => prev + 1);
        }, 800);
        return () => clearTimeout(timer);
      }
    } else {
      const resetTimer = setTimeout(() => {
        setMessages([]);
        setCurrentIndex(0);
        setConversationIndex((prev) => (prev + 1) % conversations.length);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex, conversationIndex]);

  return (
    <section className="bg-charcoal py-24 md:py-32 relative overflow-hidden">
      {/* Gradient mesh */}
      <div className="absolute inset-0 gradient-mesh" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-cream mb-4">
            See it in action
          </h2>
          <p className="text-xl text-cream/70">
            Real conversations with EchoBot
          </p>
        </motion.div>

        {/* iPhone Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-sm mx-auto"
        >
          {/* Phone frame */}
          <div className="bg-slate-900 rounded-[3rem] p-3 shadow-2xl relative">
            {/* Side buttons */}
            {/* Left side - Volume buttons */}
            <div className="absolute left-0 top-24 flex flex-col gap-3">
              <div className="w-1 h-8 bg-slate-800 rounded-r-sm" />
              <div className="w-1 h-8 bg-slate-800 rounded-r-sm" />
            </div>
            {/* Right side - Power button */}
            <div className="absolute right-0 top-32">
              <div className="w-1 h-14 bg-slate-800 rounded-l-sm" />
            </div>

            {/* Screen */}
            <div className="bg-cream rounded-[2.5rem] overflow-hidden">
              {/* Status bar with Dynamic Island */}
              <div className="bg-charcoal px-6 pt-3 pb-2 relative">
                {/* Dynamic Island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full" />

                {/* Status bar content */}
                <div className="flex items-center justify-between text-xs text-cream relative z-10">
                  <span className="font-semibold">9:41</span>
                  <div className="flex items-center gap-1.5">
                    {/* Signal strength */}
                    <div className="flex items-end gap-0.5">
                      <div className="w-0.5 h-1 bg-cream rounded-full" />
                      <div className="w-0.5 h-1.5 bg-cream rounded-full" />
                      <div className="w-0.5 h-2 bg-cream rounded-full" />
                      <div className="w-0.5 h-2.5 bg-cream rounded-full" />
                    </div>
                    {/* WiFi */}
                    <svg className="w-4 h-3" viewBox="0 0 16 12" fill="none">
                      <path d="M8 12C8.55 12 9 11.55 9 11C9 10.45 8.55 10 8 10C7.45 10 7 10.45 7 11C7 11.55 7.45 12 8 12ZM11.5 8C11.5 8 10.4 9.2 8 9.2C5.6 9.2 4.5 8 4.5 8C4.5 8 6 6.3 8 6.3C10 6.3 11.5 8 11.5 8ZM14 5C14 5 12 3 8 3C4 3 2 5 2 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {/* Battery */}
                    <div className="flex items-center gap-0.5">
                      <div className="w-5 h-2.5 border border-cream rounded-sm relative">
                        <div className="absolute inset-0.5 bg-cream rounded-[1px]" />
                      </div>
                      <div className="w-0.5 h-1.5 bg-cream rounded-r-sm" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact header - iOS iMessage style */}
              <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  {/* Back button */}
                  <div className="text-[#007AFF] text-lg font-semibold">‹</div>
                  {/* Center: Avatar and name */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-coral rounded-full flex items-center justify-center text-white text-xs font-bold mb-1">
                      EB
                    </div>
                    <div className="font-semibold text-charcoal text-sm">EchoBot</div>
                    <div className="text-xs text-mint flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-mint rounded-full animate-pulse-soft" />
                      Online
                    </div>
                  </div>
                  {/* Right spacer for balance */}
                  <div className="w-5" />
                </div>
              </div>

              {/* Messages */}
              <div className="bg-slate-50 px-4 py-6 min-h-[400px] max-h-[400px] overflow-y-auto">
                <AnimatePresence mode="popLayout">
                  {messages.map((message, index) => (
                    <motion.div
                      key={`${conversationIndex}-${index}`}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={springTransition}
                      className={`flex mb-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`relative max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                          message.type === "user"
                            ? "bg-[#007AFF] text-white"
                            : "bg-[#E5E5EA] text-charcoal"
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={springTransition}
                      className="flex justify-start mb-3"
                    >
                      <div className="bg-[#E5E5EA] px-4 py-3 rounded-2xl flex items-center gap-1">
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-2 h-2 bg-slate-400 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-slate-400 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-slate-400 rounded-full"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input area - iOS iMessage style */}
              <div className="bg-white border-t border-slate-200 px-4 py-2 flex items-center gap-2">
                {/* Plus button */}
                <div className="w-7 h-7 rounded-full border-2 border-slate-400 flex items-center justify-center text-slate-400 text-lg">
                  +
                </div>
                {/* Text input */}
                <div className="flex-1 bg-slate-100 border border-slate-300 rounded-full px-4 py-2 text-sm text-slate-400">
                  iMessage
                </div>
                {/* Send button */}
                <div className="w-8 h-8 bg-[#007AFF] rounded-full flex items-center justify-center text-white font-bold">
                  ↑
                </div>
              </div>

              {/* Home indicator */}
              <div className="bg-white pb-2 flex justify-center">
                <div className="w-32 h-1 bg-black/20 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
