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
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-indigo-300/30 bg-gradient-to-r from-indigo-900/90 via-violet-900/85 to-cyan-900/80 shadow-[0_10px_30px_rgba(49,46,129,0.35)] backdrop-blur">
      <div className="mx-auto flex min-h-20 w-full max-w-6xl flex-wrap items-center justify-center gap-2 px-6 py-3">
        {navItems.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="rounded-lg border border-transparent bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-100/80 transition hover:border-indigo-400/40 hover:bg-indigo-500/20 hover:text-white"
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
