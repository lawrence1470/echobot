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
          <div className="bg-slate-900 rounded-[3rem] p-3 shadow-2xl">
            {/* Screen */}
            <div className="bg-cream rounded-[2.5rem] overflow-hidden">
              {/* Status bar */}
              <div className="bg-charcoal px-6 py-3 flex items-center justify-between text-xs text-cream">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-3 border border-cream rounded-sm" />
                  <div className="w-1 h-3 bg-cream rounded-sm" />
                </div>
              </div>

              {/* Contact header */}
              <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-coral rounded-full flex items-center justify-center text-white font-bold">
                  EB
                </div>
                <div>
                  <div className="font-bold text-charcoal">EchoBot</div>
                  <div className="text-xs text-mint flex items-center gap-1">
                    <div className="w-2 h-2 bg-mint rounded-full animate-pulse-soft" />
                    Online
                  </div>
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
                            ? "bg-coral text-white bubble-tail-right rounded-br-md"
                            : "bg-slate-200 text-charcoal bubble-tail-left rounded-bl-md"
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
                      <div className="bg-slate-200 px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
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

              {/* Input area */}
              <div className="bg-white border-t border-slate-200 px-4 py-3 flex items-center gap-2">
                <div className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm text-slate-400">
                  iMessage
                </div>
                <div className="w-8 h-8 bg-coral rounded-full flex items-center justify-center text-white">
                  ↑
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
