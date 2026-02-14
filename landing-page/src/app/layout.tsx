import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EchoBot - Your AI Assistant via Text",
  description: "Talk to your AI assistant through iMessage. No apps, no bullshit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
