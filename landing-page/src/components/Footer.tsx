"use client";

import { motion } from "framer-motion";

const ECHOBOT_PHONE = "+17862847802";
const SMS_URL = `sms:${ECHOBOT_PHONE}?&body=Hi%20EchoBot!`;

export default function Footer() {
  return (
    <footer className="bg-cream">
      {/* CTA Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-charcoal mb-6 text-balance">
              Ready to text?
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              No credit card. No app download. Just text EchoBot and start chatting.
            </p>
            <a
              href={SMS_URL}
              className="inline-flex items-center gap-2 bg-coral hover:bg-coral/90 text-white font-bold text-lg px-10 py-5 rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Text +1 (786) 284-7802
              <span className="text-xl">→</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer Links */}
      <div className="border-t border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-coral rounded-full flex items-center justify-center text-white font-bold text-sm">
                EB
              </div>
              <span className="font-bold text-charcoal text-lg">EchoBot</span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-8 text-sm text-slate-600">
              <a href="#" className="hover:text-coral transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-coral transition-colors">
                Terms
              </a>
              <a href="mailto:hello@echobot.ai" className="hover:text-coral transition-colors">
                Contact
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-slate-500">
              © 2024 EchoBot
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
