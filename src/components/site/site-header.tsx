"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "./logo";
import { SearchForm } from "./search-form";
import { isActivePath, mainNav } from "./nav-links";
import { arcadeStats, formatScore } from "@/data/leaderboard";
import { getFeaturedGame } from "@/data/games";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const startHref = `/play/${getFeaturedGame().slug}`;

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <div className="hidden justify-end gap-6 px-6 pt-2 font-pixel text-[10px] lg:flex">
        <span>
          <span className="text-neon-cyan">1UP:</span>{" "}
          <span className="text-foreground">{formatScore(arcadeStats.playerOneScore)}</span>
        </span>
        <span>
          <span className="text-neon-cyan">HIGH SCORE:</span>{" "}
          <span className="text-arcade-yellow">{formatScore(arcadeStats.highScore)}</span>
        </span>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-3 md:px-6 lg:h-16 lg:gap-8">
        <button
          type="button"
          className="hidden text-foreground md:flex lg:hidden"
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <Logo variant="stacked" className="hidden lg:flex" />
        <Logo variant="inline" className="lg:hidden md:mx-auto" />

        <nav aria-label="Principale" className="hidden items-center gap-6 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-bold uppercase tracking-wide transition-colors hover:text-neon-cyan",
                isActivePath(pathname, item.href) ? "text-foreground" : "text-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SearchForm className="ml-auto hidden w-72 lg:flex" />

        <button
          type="button"
          className="ml-auto text-foreground md:ml-0 lg:hidden"
          aria-label="Cerca"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((v) => !v)}
        >
          <Search className="size-5" />
        </button>

        <Link
          href={startHref}
          className="neon-button rounded-md px-2.5 py-1.5 text-xs font-bold uppercase md:hidden"
        >
          Start
        </Link>
        <Link
          href={startHref}
          className="neon-button hidden rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wide lg:block"
        >
          Inserisci gettone / Start
        </Link>
      </div>

      {searchOpen && (
        <div className="px-3 pb-3 md:px-6 lg:hidden">
          <SearchForm autoFocus onSubmitted={() => setSearchOpen(false)} />
        </div>
      )}

      {menuOpen && (
        <nav aria-label="Menu" className="hidden flex-col border-t border-border px-6 py-2 md:flex lg:hidden">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-sm font-bold uppercase text-foreground hover:text-neon-cyan"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <nav aria-label="Sezioni" className="hidden justify-center gap-1 md:flex lg:hidden">
        {mainNav.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "border-b-2 px-4 pb-2 text-xs font-bold uppercase tracking-wide",
                active ? "border-neon-pink text-foreground" : "border-transparent text-muted hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="neon-rule" />
    </header>
  );
}
