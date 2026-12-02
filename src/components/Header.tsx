"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const navItems = [
  { href: "/", label: "HOME", icon: "🏠" },
  { href: "/games", label: "GIOCHI", icon: "🎮" },
  { href: "/categories", label: "CATEGORIE", icon: "📁" },
  { href: "/games?sort=popular", label: "PIÙ POPOLARI", icon: "🔥" },
  { href: "/games?sort=newest", label: "NOVITÀ", icon: "✨" },
  { href: "/premium", label: "PREMIUM", icon: "👑" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-6">
        <div className="flex-shrink-0">
          <Logo size="sm" />
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold tracking-wide text-muted transition-colors hover:bg-white/5 hover:text-yellow-400"
            >
              <span className="text-sm">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="rounded-md border border-border bg-anthracite px-3 py-1.5 text-sm text-muted transition hover:border-red hover:text-white"
            aria-label="Cerca"
          >
            🔍
          </Link>
          <Link
            href="/#profile"
            className="hidden rounded-md border border-border bg-anthracite px-3 py-1.5 text-xs font-bold text-white transition hover:border-yellow hover:text-yellow-400 sm:inline-block"
          >
            PROGRESSI
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md border border-border p-2 text-white lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border bg-anthracite lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 border-b border-border/40 py-3 text-sm font-bold tracking-wide text-muted transition-colors hover:text-yellow-400"
              >
                <span>{item.icon}</span>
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
