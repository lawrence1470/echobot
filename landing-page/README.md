# EchoBot Landing Page

A **neobrutalist** landing page built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## 🎨 Design Philosophy

**Aggressive Neobrutalism** - This landing page embodies:
- Heavy black borders on everything
- Clashing vibrant colors (hot pink, electric lime, cyber yellow, electric blue)
- Offset shadows and stamp-like rotated elements
- Bold typography with Space Grotesk display font
- Hand-drawn, imperfect aesthetic
- Anti-corporate, rebellious energy

## 🚀 Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Build for production
```bash
npm run build
npm start
```

## 📦 Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with improved performance
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations and interactions

## 🎯 Features

- **Hero Section** - Bold headline with rotating circle animations
- **Feature Cards** - Four key features with hover effects and staggered animations
- **Message Demo** - Animated conversation showing the product in action
- **Footer** - Complete with social links and final CTA
- **Responsive** - Mobile-first design that works on all devices
- **Animations** - Smooth scroll-triggered animations throughout

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change the color palette:
```typescript
colors: {
  brutal: {
    black: "#000000",
    white: "#FFFFFF",
    yellow: "#FFE500",
    pink: "#FF006B",
    lime: "#B4FF00",
    blue: "#00D4FF",
    cream: "#FFF8E8",
  },
}
```

### Typography
Fonts are loaded from Google Fonts in `globals.css`:
- Display: Space Grotesk (bold, geometric)
- Mono: JetBrains Mono (code-style)

Change fonts by updating the `@import` statements and CSS variables.

### Content
- Hero text: `src/components/Hero.tsx`
- Features: `src/components/Features.tsx` (features array)
- Message conversation: `src/components/MessageDemo.tsx` (conversation array)
- Footer links: `src/components/Footer.tsx`

## 📱 Sections

1. **Hero** - Main headline, CTA, and feature tags
2. **Features** - Four brutalist cards explaining how it works
3. **Message Demo** - Animated chat interface showing conversation
4. **Footer** - About, features list, contact, and final CTA

## 🎬 Animations

All animations use Framer Motion:
- Staggered reveals on scroll
- Hover effects with transform and shadow changes
- Rotating background elements
- Animated message conversation
- Float and pulse effects

## 🔧 File Structure

```
landing-page/
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles, custom utilities
│   │   ├── layout.tsx         # Root layout with metadata
│   │   └── page.tsx           # Home page composition
│   └── components/
│       ├── Hero.tsx           # Hero section
│       ├── Features.tsx       # Feature cards
│       ├── MessageDemo.tsx    # Animated chat demo
│       └── Footer.tsx         # Footer with CTA
├── public/                    # Static assets
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🌟 Performance

- Static generation by default (fast page loads)
- Optimized fonts with `display=swap`
- CSS-only animations where possible
- Framer Motion lazy-loaded components
- Minimal JavaScript bundle

## 📄 License

MIT
