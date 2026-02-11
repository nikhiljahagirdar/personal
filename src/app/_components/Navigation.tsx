"use client";

import { useState } from "react";
import Link from "next/link";
import { cvData } from "../../lib/cvData";

const navItems = [
  { label: "Home", href: "/#content" },
  { label: "Skills", href: "/skills#content" },
  { label: "Timeline", href: "/timeline#content" },
  { label: "Education", href: "/education#content" },
  { label: "Tools", href: "/tools#content" },
  { label: "Products", href: "/products#content" },
  { label: "Contact", href: "/contact#content" },
];

const brandName = cvData.personalInformation.fullName.split(" ")[0];

const linkBase =
  "rounded-lg border border-transparent bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-100/80 transition hover:border-indigo-400/40 hover:bg-indigo-500/20 hover:text-white";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const createLinks = (isDesktop: boolean) =>
    navItems.map((tab) => (
      <Link
        key={`${tab.href}-${isDesktop ? "desktop" : "mobile"}`}
        href={tab.href}
        onClick={!isDesktop ? () => setIsOpen(false) : undefined}
        className={`${linkBase} ${isDesktop ? "md:inline-flex" : "w-full text-center"}`}
      >
        {tab.label}
      </Link>
    ));

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-indigo-300/30 bg-linear-to-r from-indigo-900/90 via-violet-900/85 to-cyan-900/80 shadow-[0_10px_30px_rgba(49,46,129,0.35)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#content"
            className="text-xs font-semibold uppercase tracking-[0.45em] text-indigo-100/80"
            onClick={() => setIsOpen(false)}
          >
            {brandName}
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-2 md:flex">
            {createLinks(true)}
          </div>

          <button
            type="button"
            className="md:hidden rounded-full border border-white/20 p-2 text-white transition hover:border-white/40 focus-visible:border-white focus-visible:outline-none"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={toggleMenu}
          >
            <span className="sr-only">Toggle navigation</span>
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>

        <div
          id="primary-navigation"
          className={`mt-3 flex flex-col gap-2 overflow-hidden transition-all duration-200 md:hidden ${
            isOpen ? "max-h-105 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {createLinks(false)}
        </div>
      </div>
    </nav>
  );
}
