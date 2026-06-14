import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Display serif (the headline voice) — variable, with a real italic for accents.
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});
// UI sans + operator-console mono.
const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Faraz Ahmad — Full-Stack AI Engineer",
  description:
    "Faraz Ahmad — Full-Stack AI Engineer. Voice agents, RAG pipelines, multi-agent orchestration. Lahore, Pakistan.",
  metadataBase: new URL("https://faraz.dev"),
};

// Dark by default — this build commits to one mood (near-black + a single bright accent).
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
