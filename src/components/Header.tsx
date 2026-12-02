"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 bg-black">
      <div className="relative w-full overflow-hidden">
        <Image
          src="/logo/header-banner.jpg"
          alt="SLAMKADE"
          width={1920}
          height={360}
          className="h-auto w-full object-cover object-center"
          priority
        />
      </div>

      <div className="border-b border-zinc-800 bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:px-6">
          <nav className="hidden items-center gap-1 lg:flex">
            <Link href="/" className="flex items-center gap-1.5 rounded bg-red px-3 py-1.5 text-xs font-bold text-white">
              <span>🏠</span> HOME
            </Link>
            <Link href="/games" className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold text-gray-300 hover:bg-white/5 hover:text-white">
              <span>🎮</span> GIOCHI
            </Link>
            <Link href="/categories" className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold text-gray-300 hover:bg-white/5 hover:text-white">
              <span>▦</span> CATEGORIE ▾
            </Link>
            <Link href="/games?sort=popular" className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold text-gray-300 hover:bg-white/5 hover:text-white">
              <span>🔥</span> PIÙ POPOLARI
            </Link>
            <Link href="/games?sort=newest" className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold text-gray-300 hover:bg-white/5 hover:text-white">
              <span>✦</span> NOVITÀ
            </Link>
            <Link href="/premium" className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold text-yellow-400 hover:text-yellow-300">
              <span>👑</span> PREMIUM
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link href="/search" className="rounded border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-gray-400 hover:border-red hover:text-white">
              🔍
            </Link>
            <Link href="/#profile" className="hidden sm:inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white hover:border-yellow hover:text-yellow-400">
              <span>👤</span> ACCEDI
            </Link>
            <Link href="/#profile" className="hidden sm:inline-flex rounded bg-red px-4 py-1.5 text-xs font-bold text-white hover:bg-red-600">
              REGISTRATI
            </Link>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded border border-zinc-700 p-2 text-white lg:hidden" aria-label="Menu">
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-zinc-800 bg-zinc-950 lg:hidden">
            <div className="flex flex-col px-4 py-2 text-sm font-bold">
              <Link href="/" onClick={() => setMobileOpen(false)} className="border-b border-zinc-800 py-3 text-red">HOME</Link>
              <Link href="/games" onClick={() => setMobileOpen(false)} className="border-b border-zinc-800 py-3">GIOCHI</Link>
              <Link href="/categories" onClick={() => setMobileOpen(false)} className="border-b border-zinc-800 py-3">CATEGORIE</Link>
              <Link href="/games?sort=popular" onClick={() => setMobileOpen(false)} className="border-b border-zinc-800 py-3">PIÙ POPOLARI</Link>
              <Link href="/games?sort=newest" onClick={() => setMobileOpen(false)} className="border-b border-zinc-800 py-3">NOVITÀ</Link>
              <Link href="/premium" onClick={() => setMobileOpen(false)} className="py-3 text-yellow-400">PREMIUM</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
