import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Nikhil Jahagirdar | Enterprise Solution Architect & Full Stack Engineer",
  description: "Nikhil Jahagirdar — Enterprise Solution Architect with 18+ years building cloud-native platforms, SaaS products and AI-enabled applications.",
  openGraph: {
    title: "Nikhil Jahagirdar | Solution Architect & Full Stack Engineer",
    description: "Enterprise architecture, SaaS product engineering, AI and cloud-native systems.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${manrope.variable} ${playfair.variable} antialiased`}>{children}</body></html>;
}
