"use client";

import Navigation from "./Navigation";
import Hero from "./Hero";

export default function SiteShell({
  children,
  showHero = false,
}: {
  children: React.ReactNode;
  showHero?: boolean;
}) {
  return (
    <main className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500/40 via-indigo-500/30 to-blue-500/40 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-200px] top-[200px] h-[520px] w-[520px] rounded-full bg-gradient-to-r from-fuchsia-500/30 via-violet-500/20 to-blue-500/30 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-240px] left-[-200px] h-[520px] w-[520px] rounded-full bg-gradient-to-r from-indigo-500/20 via-blue-500/30 to-cyan-400/20 blur-[160px]" />

      <Navigation />
      {showHero ? <Hero /> : null}

      {children}
    </main>
  );
}
