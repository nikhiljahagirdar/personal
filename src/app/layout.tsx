import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const siteUrl = "https://bio.nikhiljahagirdar.com";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nikhil Jahagirdar | Solution Architect & Full Stack Engineer",
    template: "%s | Nikhil Jahagirdar",
  },
  description:
    "Nikhil Jahagirdar is an Node.js Architect and Solution Architect with 20+ years of experience in cloud architecture, SaaS platforms, Node.js, React, .NET, DevSecOps and Generative AI.",
  applicationName: "Nikhil Jahagirdar — Portfolio",
  authors: [{ name: "Nikhil Jahagirdar", url: siteUrl }],
  creator: "Nikhil Jahagirdar",
  publisher: "Nikhil Jahagirdar",
  category: "technology",
  keywords: [
    "Nikhil Jahagirdar",
    "Nikhil Jahagirdar Solution Architect",
    "Enterprise Solution Architect",
    "Solution Architect India",
    "Node.js Architect",
    "Cloud-Native Engineering",
    "Full Stack Engineer",
    "Software Architect",
    "Cloud Architect",
    "SaaS Architecture",
    "Node.js Developer",
    "React Developer",
    "TypeScript",
    ".NET",
    "Generative AI",
    "RAG",
    "DevSecOps",
    "Microservices",
    "Enterprise Software Engineering",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Nikhil Jahagirdar — Portfolio",
    locale: "en_IN",
    title: "Nikhil Jahagirdar | Enterprise Solution Architect & Full Stack Engineer",
    description:
      "Explore the portfolio, engineering projects, technical expertise and professional experience of Nikhil Jahagirdar.",
  },
  twitter: {
    card: "summary",
    title: "Nikhil Jahagirdar | Solution Architect & Full Stack Engineer",
    description:
      "Enterprise architecture, cloud-native SaaS, full-stack engineering and Generative AI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nikhil Jahagirdar",
  url: siteUrl,
  jobTitle: "Enterprise Solution Architect and Full Stack Engineer",
  description:
    "Node.js Architect and Solution Architect with 20+ years of experience in cloud-native platforms, SaaS architecture, full-stack engineering, DevSecOps and Generative AI.",
  email: "mailto:nikhil.jahagirdar@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Enterprise Architecture",
    "Cloud Architecture",
    "SaaS Platform Engineering",
    "Microservices",
    "Node.js",
    "React",
    "TypeScript",
    ".NET",
    "Generative AI",
    "Retrieval-Augmented Generation",
    "DevSecOps",
    "API Design",
  ],
  sameAs: ["https://github.com/nikhiljahagirdar"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nikhil Jahagirdar — Portfolio",
  url: siteUrl,
  description:
    "Professional portfolio of Nikhil Jahagirdar, Enterprise Solution Architect and Full Stack Engineer.",
  inLanguage: "en-IN",
  author: {
    "@type": "Person",
    name: "Nikhil Jahagirdar",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
