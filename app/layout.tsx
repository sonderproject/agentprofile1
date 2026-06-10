import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import { agent } from "@/config/agent";
import { readableTextColor } from "@/lib/color";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Let users pinch-zoom for accessibility; don't lock scaling.
  maximumScale: 5,
  themeColor: "#161310",
};

export const metadata: Metadata = {
  title: `${agent.agentName} — ${agent.title} | ${agent.brokerage}`,
  description: agent.heroSubheadline,
  openGraph: {
    title: `${agent.agentName} — ${agent.brokerage}`,
    description: agent.heroSubheadline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Expose the single brand accent color (and its readable text color) as CSS
  // variables so every component can reference it without prop drilling.
  const brandStyle = {
    "--brand-color": agent.brandColor,
    "--brand-on": readableTextColor(agent.brandColor),
  } as React.CSSProperties;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      style={brandStyle}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
