"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/games", label: "GIOCHI" },
  { href: "/categories", label: "CATEGORIE" },
  { href: "/games?sort=popular", label: "PIÙ POPOLARI" },
  { href: "/games?sort=newest", label: "NOVITÀ" },
  { href: "/premium", label: "PREMIUM" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Logo size="sm" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="px-3 py-2 text-sm font-bold tracking-wide text-muted transition-colors hover:text-yellow-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="rounded-md border border-border bg-anthracite px-3 py-1.5 text-sm text-muted transition hover:border-red hover:text-white"
          >
            🔍 Cerca
          </Link>
          <Link
            href="/#profile"
            className="hidden rounded-md border border-border bg-anthracite px-3 py-1.5 text-sm font-medium text-white transition hover:border-yellow hover:text-yellow-400 sm:inline-block"
          >
            PROGRESSI
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md border border-border p-2 text-white lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-border bg-anthracite lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/50 py-3 text-sm font-bold tracking-wide text-muted transition-colors hover:text-yellow-400"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#profile"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-bold text-yellow-400"
            >
              PROGRESSI / PROFILO
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
