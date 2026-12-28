import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PortfolioAI } from "@/components/PortfolioAI";
import { SilkWaveBackground } from "@/components/SilkWaveBackground";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#0e1015",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Ved Shah — Portfolio",
  description:
    "Learning by building. Growing by creating. Portfolio of Ved Shah, second-year ECE student at PICT, Pune.",
  keywords: [
    "Ved Shah",
    "PICT Pune",
    "Electronics and Computer Engineering",
    "Web Development",
    "C++ DSA",
    "Cybersecurity",
    "Portfolio",
  ],
  authors: [{ name: "Ved Shah", url: "https://github.com/vedpict2025-stack" }],
  openGraph: {
    title: "Ved Shah — Portfolio",
    description:
      "Learning by building. Growing by creating. Projects, background, and interactive AI assistant.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} dark`}>
      <body className="antialiased">
        <SilkWaveBackground />
        <SmoothScroll>
          {children}
          <PortfolioAI />
        </SmoothScroll>
      </body>
    </html>
  );
}
