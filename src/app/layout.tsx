import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Nikhil Jahagirdar | Enterprise Solution Architect & Full Stack Engineer",
  description: "Enterprise Solution Architect with 18+ years of experience building cloud-native platforms, SaaS products, AI-enabled applications and enterprise systems.",
  openGraph: {
    title: "Nikhil Jahagirdar | Enterprise Solution Architect & Full Stack Engineer",
    description: "Explore selected engineering projects, technical expertise and professional experience.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} font-sans antialiased`}>{children}</body></html>;
}
