// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { MouseGradient } from "@/components/layout/MouseGradient";

// Load SF Pro locally with display=swap for faster text rendering
const sfPro = localFont({
  src: [
    { path: "./fonts/SFPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SFPro-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/SFPro-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/SFPro-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-sf-pro",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umair Jamil - Software Product Builder",
  description: "Building systems for 2035 and beyond.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sfPro.variable} ${geistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#0a0a0a] text-white font-sans antialiased">
        {/* Global mouse gradient */}
        <MouseGradient />
        {children}
      </body>
    </html>
  );
}