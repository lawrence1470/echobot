"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    emoji: "💬",
    title: "Just Text",
    description: "No apps to download. Works in your native messaging app - iMessage, SMS, whatever you use.",
    bgColor: "bg-lavender/30",
  },
  {
    emoji: "📅",
    title: "Smart Calendar",
    description: "Create events, check your schedule, and manage your calendar - all through simple conversations.",
    bgColor: "bg-mint/30",
  },
  {
    emoji: "⏰",
    title: "Reminders",
    description: "Set reminders and get notified at the right time. No more forgotten tasks or missed appointments.",
    bgColor: "bg-coral/30",
  },
  {
    emoji: "🧠",
    title: "AI-Powered",
    description: "Powered by Claude AI. Understands context, remembers your conversations, and gets smarter over time.",
    bgColor: "bg-charcoal/10",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
    >
      <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-6 text-3xl group-hover:scale-110 transition-transform duration-300`}>
        {feature.emoji}
      </div>
      <h3 className="text-2xl font-bold text-charcoal mb-3">{feature.title}</h3>
      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Everything you need,
            <br />
            nothing you don't
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A family assistant that actually fits into your life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} feature={feature} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
