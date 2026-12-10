"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Classici" },
  { href: "/games?status=live", label: "Arcade" },
  { href: "/games?sort=popular", label: "Più giocati" },
  { href: "/categories", label: "Categorie" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-white/10 bg-[#090d1a]/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[68px] max-w-[1320px] items-center gap-3 px-4 py-2.5 md:px-6">
        <Link href="/" aria-label="SlamKade homepage" className="shrink-0">
          <Logo size="sm" />
        </Link>

        <nav className="ml-4 hidden items-center gap-1 xl:flex" aria-label="Navigazione principale">
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} className={`rounded-lg px-2.5 py-2 text-[11px] font-extrabold transition hover:bg-white/5 hover:text-cyan-200 ${index === 0 ? "text-cyan-200" : "text-slate-300"}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/search" className="ml-auto hidden h-9 min-w-0 max-w-[310px] flex-1 items-center gap-2 rounded-full border border-slate-500/30 bg-[#171e31] px-3 text-xs text-slate-400 transition hover:border-cyan-300/50 sm:flex">
          <span className="text-base text-cyan-200">⌕</span>
          <span className="truncate">Cerca un gioco arcade...</span>
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
          <span className="hidden items-center gap-1.5 text-[10px] font-semibold text-slate-400 2xl:inline-flex"><span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" /> Sala aperta</span>
          <Link href="/games" className="hidden min-h-9 items-center rounded-lg border border-pink-300/60 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-3 text-[10px] font-black uppercase tracking-wide text-white shadow-[0_0_16px_rgba(255,59,189,.35)] transition hover:brightness-110 sm:inline-flex">
            Gioca subito
          </Link>
          <Link href="/search" aria-label="Cerca giochi" className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[.04] text-lg text-cyan-200 sm:hidden">⌕</Link>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/[.04] text-lg text-white xl:hidden" aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"} aria-expanded={mobileOpen}>
            {mobileOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-cyan-300/20 bg-[#0b1021] px-4 py-3 shadow-2xl xl:hidden" aria-label="Menu mobile">
          <div className="mx-auto grid max-w-[1320px] gap-1 sm:grid-cols-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-extrabold text-slate-200 hover:bg-white/5 hover:text-cyan-200">{link.label}</Link>
            ))}
            <Link href="/search" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-extrabold text-cyan-200 hover:bg-white/5">Cerca un gioco</Link>
            <Link href="/games" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-extrabold text-pink-200 hover:bg-white/5">Gioca subito</Link>
          </div>
        </nav>
      )}
      <div className="neon-rule" />
    </header>
  );
}
