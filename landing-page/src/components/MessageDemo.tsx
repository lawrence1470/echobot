"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const conversation = [
  { type: "user", text: "Hey, what's on my calendar tomorrow?" },
  {
    type: "bot",
    text: "You have 3 events: Team standup at 10am, Lunch with Sarah at 12pm, and Client presentation at 3pm.",
  },
  { type: "user", text: "Can you move the lunch to 1pm?" },
  { type: "bot", text: "Done! ✓ Moved lunch with Sarah to 1pm tomorrow." },
];

export default function MessageDemo() {
  const [messages, setMessages] = useState<typeof conversation>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < conversation.length) {
      const timer = setTimeout(
        () => {
          setMessages((prev) => [...prev, conversation[currentIndex]]);
          setCurrentIndex((prev) => prev + 1);
        },
        currentIndex === 0 ? 500 : 1500
      );
      return () => clearTimeout(timer);
    } else {
      // Reset after showing all messages
      const resetTimer = setTimeout(() => {
        setMessages([]);
        setCurrentIndex(0);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex]);

  return (
    <section className="py-24 px-6 bg-brutal-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-brutal-yellow border-4 border-brutal-black rotate-12 opacity-20" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-brutal-pink border-4 border-brutal-black rotate-[-15deg] opacity-20" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-brutal-lime border-8 border-brutal-black px-8 py-4 rotate-[2deg] shadow-brutal-lg mb-6">
            <h2 className="text-5xl md:text-7xl font-bold uppercase">
              SEE IT IN ACTION
            </h2>
          </div>
          <p className="text-xl font-bold">
            No screenshots. This is a{" "}
            <span className="bg-brutal-yellow px-2 py-1 border-4 border-brutal-black inline-block">
              REAL
            </span>{" "}
            conversation.
          </p>
        </motion.div>

        {/* iPhone-style message container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brutal-black border-8 border-brutal-black p-6 md:p-10 shadow-brutal-lg max-w-2xl mx-auto"
        >
          {/* Phone header */}
          <div className="bg-brutal-white border-4 border-brutal-black p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brutal-blue border-4 border-brutal-black rounded-full flex items-center justify-center text-2xl">
                🤖
              </div>
              <div>
                <p className="font-bold text-lg">EchoBot</p>
                <p className="text-xs font-mono">Online</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-4 h-4 bg-brutal-pink border-2 border-brutal-black rounded-full" />
              <div className="w-4 h-4 bg-brutal-yellow border-2 border-brutal-black rounded-full" />
              <div className="w-4 h-4 bg-brutal-lime border-2 border-brutal-black rounded-full" />
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-4 min-h-[400px]">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: message.type === "user" ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-4 border-4 border-brutal-black font-medium ${
                      message.type === "user"
                        ? "bg-brutal-blue text-brutal-black"
                        : "bg-brutal-white text-brutal-black"
                    } shadow-brutal`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Input bar */}
          <div className="mt-6 bg-brutal-white border-4 border-brutal-black p-4 flex items-center gap-3">
            <div className="flex-1 bg-brutal-cream border-4 border-brutal-black px-4 py-3 font-mono text-sm">
              Type a message...
            </div>
            <button className="bg-brutal-pink border-4 border-brutal-black px-6 py-3 font-bold shadow-brutal hover:shadow-brutal-hover transition-all">
              SEND
            </button>
          </div>
        </motion.div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 text-xl font-bold"
        >
          That's it. No complicated UI.{" "}
          <span className="underline decoration-4 decoration-brutal-pink">
            Just conversation.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
