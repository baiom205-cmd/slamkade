"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Arcade" },
  { href: "/categories", label: "Categorie" },
  { href: "/games?sort=popular", label: "Più giocati" },
  { href: "/games?sort=newest", label: "Novità" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-white/10 bg-[#080b18]/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label="SlamKade homepage" className="shrink-0">
            <Logo size="sm" />
          </Link>
          <span className="hidden border-l border-white/15 pl-3 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/75 xl:block">
            Old school games<br />No ordinary rules
          </span>
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigazione principale">
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} className={`rounded-lg px-3 py-2 text-xs font-extrabold uppercase tracking-wider transition hover:bg-white/5 hover:text-cyan-200 ${index === 0 ? "text-pink-300" : "text-slate-300"}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/search" aria-label="Cerca giochi" className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-lg text-cyan-200 transition hover:border-cyan-300/60">
            ⌕
          </Link>
          <Link href="/#profile" className="hidden min-h-10 items-center rounded-xl border border-pink-400/40 px-3 text-xs font-black uppercase tracking-wide text-pink-200 transition hover:bg-pink-400/10 sm:inline-flex">
            Accedi
          </Link>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[.04] text-xl text-white lg:hidden" aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"} aria-expanded={mobileOpen}>
            {mobileOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-cyan-300/20 bg-[#0b1021] px-4 py-3 shadow-2xl lg:hidden" aria-label="Menu mobile">
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-slate-200 hover:bg-white/5 hover:text-cyan-200">
                {link.label}
              </Link>
            ))}
            <Link href="/#profile" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-extrabold uppercase text-pink-200 hover:bg-white/5 sm:hidden">Accedi / Registrati</Link>
          </div>
        </nav>
      )}
      <div className="neon-rule" />
    </header>
  );
}
