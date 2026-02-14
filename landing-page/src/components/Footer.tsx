"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-brutal-black text-brutal-white py-16 px-6 border-t-8 border-brutal-black">
      <div className="max-w-7xl mx-auto">
        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 uppercase">
            STOP READING.
            <br />
            START TEXTING.
          </h2>
          <button className="bg-brutal-yellow text-brutal-black border-8 border-brutal-white px-12 py-6 text-2xl font-bold shadow-[8px_8px_0_#FFFFFF] hover:shadow-[4px_4px_0_#FFFFFF] transition-all hover:-translate-y-1">
            TEXT ECHOBOT →
          </button>
        </motion.div>

        {/* Footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-t-4 border-brutal-white pt-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-brutal-pink inline-block px-3 py-1 border-4 border-brutal-white">
              ABOUT
            </h3>
            <p className="font-medium text-brutal-cream leading-relaxed">
              EchoBot is an AI assistant that lives in your text messages. No
              apps. No bullshit. Just helpful AI when you need it.
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-brutal-lime text-brutal-black inline-block px-3 py-1 border-4 border-brutal-white">
              FEATURES
            </h3>
            <ul className="space-y-2 font-mono text-sm">
              <li>→ AI Chat Assistant</li>
              <li>→ Calendar Management</li>
              <li>→ Smart Reminders</li>
              <li>→ Context Memory</li>
              <li>→ iMessage Native</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-brutal-blue text-brutal-black inline-block px-3 py-1 border-4 border-brutal-white">
              CONTACT
            </h3>
            <div className="space-y-3 font-mono text-sm">
              <p className="text-brutal-cream">Questions? Just text us.</p>
              <a
                href="mailto:hello@echobot.ai"
                className="block text-brutal-yellow hover:text-brutal-pink transition-colors underline"
              >
                hello@echobot.ai
              </a>
              <div className="flex gap-4 mt-4">
                {["Twitter", "GitHub", "Discord"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="bg-brutal-white text-brutal-black border-4 border-brutal-white px-4 py-2 font-bold text-xs hover:bg-brutal-yellow transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t-4 border-brutal-white pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brutal-pink border-4 border-brutal-white flex items-center justify-center text-2xl">
              🤖
            </div>
            <p className="font-bold text-xl">ECHOBOT</p>
          </div>

          <p className="font-mono text-sm text-brutal-cream">
            © 2024 EchoBot • Made with ⚡ and 🔥
          </p>

          <div className="flex gap-4 font-mono text-xs">
            <a href="#" className="text-brutal-cream hover:text-brutal-yellow">
              Privacy
            </a>
            <span className="text-brutal-cream">•</span>
            <a href="#" className="text-brutal-cream hover:text-brutal-yellow">
              Terms
            </a>
            <span className="text-brutal-cream">•</span>
            <a href="#" className="text-brutal-cream hover:text-brutal-yellow">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
