"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navItems = [
  { href: "/", label: "HOME", active: true },
  { href: "/games", label: "GIOCHI" },
  { href: "/categories", label: "CATEGORIE" },
  { href: "/games?sort=popular", label: "PIÙ POPOLARI" },
  { href: "/games?sort=newest", label: "NOVITÀ" },
  { href: "/premium", label: "PREMIUM", highlight: true },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 bg-black">
      <div className="relative w-full overflow-hidden border-b border-red/30">
        <Image
          src="/logo/header-banner.jpg"
          alt="SLAMKADE"
          width={1920}
          height={400}
          className="h-auto w-full object-cover object-center"
          priority
        />
      </div>

      <div className="border-b border-border bg-black/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-6">
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={`rounded px-3 py-1.5 text-xs font-bold tracking-wide transition-colors ${
                  item.active
                    ? "bg-red text-white"
                    : item.highlight
                      ? "text-yellow-400 hover:text-yellow-300"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/search"
              className="rounded border border-border bg-anthracite px-3 py-1.5 text-sm text-muted hover:border-red hover:text-white transition"
            >
              🔍
            </Link>
            <Link
              href="/#profile"
              className="hidden sm:inline-flex rounded border border-border bg-anthracite px-3 py-1.5 text-xs font-bold text-white hover:border-yellow hover:text-yellow-400 transition"
            >
              ACCEDI
            </Link>
            <Link
              href="/#profile"
              className="hidden sm:inline-flex rounded bg-red px-3 py-1.5 text-xs font-bold text-white hover:bg-red-bright transition"
            >
              REGISTRATI
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded border border-border p-2 text-white lg:hidden"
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
                  className={`border-b border-border/40 py-3 text-sm font-bold tracking-wide ${
                    item.active ? "text-red" : item.highlight ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
