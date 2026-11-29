import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { requestLang } from "@/lib/lang";
import { Tracker } from "@/components/Tracker";

// Manrope: reads well on a phone and covers Polish, Romanian, Turkish, Ukrainian and Russian letters.
const manrope = Manrope({ subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Haaks",
  description: "All documents of a self-employed construction worker in one link.",
  appleWebApp: { capable: true, title: "Haaks", statusBarStyle: "default" },
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e8590c",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={await requestLang()} className={manrope.variable}>
      <body className="bg-sand text-ink antialiased">
        {children}
        <Tracker />
      </body>
    </html>
  );
}
