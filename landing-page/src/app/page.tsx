"use client";

import { useState, useEffect } from "react";

const conversation = [
  { type: "user", text: "What's on my calendar tomorrow?" },
  { type: "bot", text: "Team standup 10AM, Lunch 12PM, Client call 3PM" },
  { type: "user", text: "Move lunch to 1PM" },
  { type: "bot", text: "✓ Done. Lunch moved to 1PM." },
];

export default function Home() {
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
      const resetTimer = setTimeout(() => {
        setMessages([]);
        setCurrentIndex(0);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex]);

  return (
    <main className="bg-white">
      {/* HERO - Dark Theme */}
      <section className="min-h-[85vh] bg-black text-white border-b-6 border-black relative">
        <div className="absolute inset-0 grid-pattern"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 md:py-16">
          {/* Badge */}
          <div className="inline-block border-2 border-white px-3 py-1.5 mb-6">
            <p className="text-[10px] font-bold tracking-wider">
              NO APPS / JUST TEXT
            </p>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[0.9] tracking-tight">
            ECHO
            <br />
            BOT
          </h1>

          {/* Subheadline */}
          <div className="max-w-lg mb-8">
            <p className="text-base md:text-lg font-bold leading-tight">
              AI ASSISTANT IN YOUR TEXT MESSAGES
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-8 max-w-3xl">
            {["CALENDAR", "REMINDERS", "AI CHAT", "INSTANT", "iMESSAGE"].map((feature, idx) => (
              <div
                key={idx}
                className="border-2 border-white px-2 py-2 text-center hover:bg-white hover:text-black transition-all duration-200"
              >
                <p className="text-[10px] font-bold">{feature}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 items-start">
            <button className="bg-white text-black border-4 border-white px-8 py-3 text-sm md:text-base font-black hover:bg-black hover:text-white transition-all duration-200">
              TEXT NOW →
            </button>
            <div className="border-2 border-white px-4 py-3">
              <p className="text-xs">
                <span className="font-black">2,847</span> USERS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES - Light Theme */}
      <section className="py-12 md:py-16 border-b-6 border-black">
        <div className="max-w-4xl mx-auto px-4">
          {/* Section Header */}
          <div className="mb-10">
            <div className="inline-block border-4 border-black bg-black text-white px-3 py-1.5 mb-4">
              <h2 className="text-[10px] font-bold tracking-wider">01</h2>
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
              HOW IT
              <br />
              WORKS
            </h2>
            <p className="text-sm md:text-base max-w-lg">
              No apps. EchoBot lives in your messages.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid gap-4 mb-10">
            {[
              {
                num: "01",
                title: "JUST TEXT",
                desc: "No downloads. Just text like always.",
              },
              {
                num: "02",
                title: "SMART",
                desc: "Claude AI. Remembers context.",
              },
              {
                num: "03",
                title: "CALENDAR",
                desc: "Events, schedule, reminders via text.",
              },
              {
                num: "04",
                title: "INSTANT",
                desc: "Answers in seconds. No wait.",
              },
            ].map((feature) => (
              <div
                key={feature.num}
                className="border-4 border-black p-4 md:p-6 hover:shadow-brutal transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="border-2 border-black px-2 py-1">
                    <p className="text-[10px] font-bold">{feature.num}</p>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-2">{feature.title}</h3>
                <p className="text-xs md:text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="border-4 border-black p-6 md:p-8 text-center">
            <p className="text-lg md:text-xl font-black mb-4">READY?</p>
            <button className="bg-black text-white border-4 border-black px-8 py-3 text-sm font-black hover:bg-white hover:text-black transition-all duration-200">
              START →
            </button>
          </div>
        </div>
      </section>

      {/* MESSAGE DEMO - Dark Theme */}
      <section className="py-12 md:py-16 bg-black text-white border-b-6 border-black">
        <div className="max-w-3xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="inline-block border-4 border-white bg-white text-black px-3 py-1.5 mb-4">
              <h2 className="text-[10px] font-bold tracking-wider">02</h2>
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
              SEE IT
            </h2>
            <p className="text-sm md:text-base">Real conversation.</p>
          </div>

          {/* Message Container */}
          <div className="border-4 border-white bg-white text-black p-4 md:p-6">
            {/* Header */}
            <div className="border-b-2 border-black pb-3 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 border-2 border-black bg-black text-white flex items-center justify-center font-black text-xs">
                  EB
                </div>
                <div>
                  <p className="font-black text-xs">ECHOBOT</p>
                  <p className="text-[10px]">ONLINE</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="space-y-3 min-h-[250px] md:min-h-[300px]">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] border-2 border-black p-3 font-bold text-xs md:text-sm ${
                      message.type === "user"
                        ? "bg-black text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="mt-4 border-t-2 border-black pt-4 flex gap-2">
              <div className="flex-1 border-2 border-black px-3 py-2 text-xs bg-white">
                TYPE MESSAGE...
              </div>
              <button className="bg-black text-white border-2 border-black px-4 py-2 font-bold text-xs hover:bg-white hover:text-black transition-all">
                SEND
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - Light Theme */}
      <footer className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Final CTA */}
          <div className="text-center mb-12 border-4 border-black p-8 md:p-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              STOP
              <br />
              READING
            </h2>
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
              START
              <br />
              TEXTING
            </h2>
            <button className="bg-black text-white border-4 border-black px-10 py-4 text-base md:text-lg font-black hover:bg-white hover:text-black transition-all duration-200">
              TEXT NOW →
            </button>
          </div>

          {/* Footer Grid */}
          <div className="grid gap-6 mb-8 pb-8 border-b-2 border-black">
            <div>
              <div className="border-3 border-black bg-black text-white px-2 py-1 inline-block mb-3">
                <h3 className="text-[10px] font-bold">ABOUT</h3>
              </div>
              <p className="text-xs leading-relaxed">
                AI assistant in your texts. No apps.
              </p>
            </div>

            <div>
              <div className="border-3 border-black bg-black text-white px-2 py-1 inline-block mb-3">
                <h3 className="text-[10px] font-bold">FEATURES</h3>
              </div>
              <ul className="space-y-1 text-xs">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-black"></span>
                  AI CHAT
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-black"></span>
                  CALENDAR
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-black"></span>
                  REMINDERS
                </li>
              </ul>
            </div>

            <div>
              <div className="border-3 border-black bg-black text-white px-2 py-1 inline-block mb-3">
                <h3 className="text-[10px] font-bold">CONTACT</h3>
              </div>
              <a href="mailto:hello@echobot.ai" className="text-xs underline hover:no-underline block mb-3">
                HELLO@ECHOBOT.AI
              </a>
              <div className="flex gap-2">
                {["TWITTER", "GITHUB"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="border-2 border-black px-2 py-1 text-[10px] font-bold hover:bg-black hover:text-white transition-all"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 border-2 border-black bg-black text-white flex items-center justify-center font-black text-[10px]">
                EB
              </div>
              <p className="font-black">ECHOBOT</p>
            </div>

            <p className="text-[10px]">© 2024</p>

            <div className="flex gap-4 text-[10px]">
              <a href="#" className="hover:underline">PRIVACY</a>
              <a href="#" className="hover:underline">TERMS</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
