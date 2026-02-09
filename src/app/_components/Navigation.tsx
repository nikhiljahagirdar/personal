"use client";

import Link from "next/link";

const navItems = [
  { label: "Home", href: "/#content" },
  { label: "Skills", href: "/skills#content" },
  { label: "Timeline", href: "/timeline#content" },
  { label: "Education", href: "/education#content" },
  { label: "Tools", href: "/tools#content" },
  { label: "Products", href: "/products#content" },
  { label: "Contact", href: "/contact#content" },
];

export default function Navigation() {
  return (
    <nav className="sticky top-4 z-30 mx-auto mt-6 mb-8 flex max-w-6xl items-center justify-center px-6">
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-indigo-900/60 px-3 py-2 shadow-[0_16px_40px_rgba(15,23,42,0.45)] backdrop-blur">
        {navItems.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="rounded-full border border-transparent bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-100/80 transition hover:border-indigo-400/40 hover:bg-indigo-500/20 hover:text-white"
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
