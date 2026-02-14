import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EchoBot - Your Family AI Assistant via Text",
  description: "AI assistant in your text messages. Calendar, reminders, and chat - no apps needed. Get your own personal number today.",
  openGraph: {
    title: "EchoBot - Your Family AI Assistant via Text",
    description: "AI assistant in your text messages. Calendar, reminders, and chat - no apps needed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="grain-overlay">{children}</body>
    </html>
  );
}
