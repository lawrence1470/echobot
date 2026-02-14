"use client";

export default function HeroSimple() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg px-6 py-20">
      {/* Rotating circles background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] border-8 border-brutal-pink rounded-full opacity-20 animate-rotate" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] border-8 border-brutal-lime rounded-full opacity-20"
             style={{ animation: "rotate 25s linear infinite reverse" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Stamp badge */}
        <div className="inline-block mb-8 animate-float">
          <div className="bg-brutal-yellow border-4 border-brutal-black px-6 py-3 rotate-[-3deg] shadow-brutal">
            <p className="font-mono text-sm font-bold uppercase tracking-wider">
              ⚡ NO APPS • NO BS • JUST TEXT
            </p>
          </div>
        </div>

        {/* Main headline */}
        <h1 className="text-7xl md:text-9xl font-bold mb-8 leading-none">
          <span className="block text-stroke text-transparent">ECHO</span>
          <span className="block bg-brutal-pink text-brutal-white px-4 py-2 inline-block border-4 border-brutal-black shadow-brutal-lg rotate-[1deg]">
            BOT
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-2xl md:text-4xl font-bold mb-12 max-w-3xl">
          Your AI assistant lives in your{" "}
          <span className="bg-brutal-lime px-3 py-1 border-4 border-brutal-black inline-block rotate-[-1deg]">
            text messages
          </span>
        </p>

        {/* Features grid */}
        <div className="flex flex-wrap gap-3 mb-12">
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
        </div>

        {/* CTA Button */}
        <div>
          <button className="group relative bg-brutal-blue border-8 border-brutal-black px-12 py-6 text-3xl font-bold shadow-brutal-lg hover:shadow-brutal transition-all hover:-translate-y-2 active:translate-y-1 active:shadow-none">
            <span className="relative z-10">TEXT ECHOBOT NOW 👋</span>
            <div className="absolute inset-0 bg-brutal-yellow transform translate-x-2 translate-y-2 -z-10 border-4 border-brutal-black" />
          </button>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex items-center gap-4 justify-center">
          <div className="bg-brutal-black text-brutal-yellow border-4 border-brutal-black px-4 py-2 font-mono text-sm font-bold">
            ★★★★★
          </div>
          <p className="font-mono text-sm">
            <span className="font-bold">2,847</span> people already chatting
          </p>
        </div>
      </div>
    </section>
  );
}
