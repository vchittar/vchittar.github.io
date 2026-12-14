import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Vishnu Chittari",
  description:
    "Software engineer building full-stack apps, distributed backends, and data-driven trading systems.",
  metadataBase: new URL("https://vchittar.github.io"),
  openGraph: {
    title: "Vishnu Chittari",
    description:
      "Software engineer building full-stack apps, distributed backends, and data-driven trading systems.",
    url: "https://vchittar.github.io",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
