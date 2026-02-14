"use client";

import { motion } from "framer-motion";

const features = [
  {
    emoji: "💬",
    title: "JUST TEXT",
    description:
      "No app downloads. No account creation. No bullshit. Just text like you always do.",
    color: "bg-brutal-pink",
  },
  {
    emoji: "🧠",
    title: "ACTUALLY SMART",
    description:
      "Powered by Claude AI. It remembers context, understands you, and gets shit done.",
    color: "bg-brutal-lime",
  },
  {
    emoji: "📅",
    title: "CALENDAR SYNC",
    description:
      "Create events, check your schedule, get reminders. All through text messages.",
    color: "bg-brutal-blue",
  },
  {
    emoji: "⚡",
    title: "INSTANT",
    description:
      "No loading screens. No waiting. Ask, and get answers in seconds. That's it.",
    color: "bg-brutal-yellow",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? 2 : -2 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`${feature.color} border-8 border-brutal-black p-8 shadow-brutal-lg hover:shadow-brutal transition-all hover:-translate-y-2 noise-bg`}
    >
      <div className="relative z-10">
        <div className="text-6xl mb-4">{feature.emoji}</div>
        <h3 className="text-3xl font-bold mb-4 uppercase">{feature.title}</h3>
        <p className="text-lg font-medium leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="py-24 px-6 bg-brutal-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-block bg-brutal-black text-brutal-yellow border-8 border-brutal-black px-8 py-4 mb-6 rotate-[-1deg] shadow-brutal-lg">
            <h2 className="text-5xl md:text-7xl font-bold uppercase">
              HOW IT WORKS
            </h2>
          </div>
          <p className="text-xl md:text-2xl font-bold max-w-2xl mx-auto">
            Forget complicated apps. EchoBot lives where you already are:{" "}
            <span className="underline decoration-4 decoration-brutal-pink">
              your messages
            </span>
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-block">
            <div className="bg-brutal-cream border-8 border-brutal-black p-8 shadow-brutal-lg rotate-[1deg]">
              <p className="text-2xl font-bold mb-4">
                READY TO TRY IT? (It's free btw)
              </p>
              <button className="bg-brutal-pink text-brutal-white border-6 border-brutal-black px-10 py-4 text-xl font-bold shadow-brutal hover:shadow-brutal-hover transition-all hover:-translate-y-1">
                GET STARTED →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
