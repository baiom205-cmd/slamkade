"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "HOME", active: true },
    { href: "/games", label: "GIOCHI" },
    { href: "/categories", label: "CATEGORIE" },
    { href: "/games?sort=popular", label: "PIÙ POPOLARI" },
    { href: "/games?sort=newest", label: "NOVITÀ" },
    { href: "/premium", label: "PREMIUM", premium: true },
  ];

  return (
    <header className="site-header relative z-50 bg-black">
      <Link href="/" aria-label="SlamKade - homepage" className="masthead relative block w-full overflow-hidden">
        <Image
          src="/logo/header-banner.png"
          alt="SlamKade — Old school games. No ordinary rules."
          width={2048}
          height={682}
          priority
          sizes="100vw"
          className="masthead-image"
        />
      </Link>

      <div className="site-nav border-y border-red/50 bg-black">
        <div className="nav-inner mx-auto flex max-w-[1510px] items-center justify-between px-4 md:px-6">
          <nav className="hidden h-full items-center gap-1 lg:flex" aria-label="Navigazione principale">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${link.active ? "nav-link-active" : ""} ${link.premium ? "nav-link-premium" : ""}`}
              >
                {link.label}
                {link.label === "CATEGORIE" && <span className="ml-1 text-[10px]">⌄</span>}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Link href="/search" aria-label="Cerca giochi" className="nav-icon-button">
              <SearchIcon />
            </Link>
            <Link href="/#progressi" className="progress-button">PROGRESSI</Link>
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="mobile-menu-button lg:hidden"
              aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={mobileOpen}
            >
              <span>{mobileOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav lg:hidden" aria-label="Navigazione mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={link.premium ? "text-yellow-400" : ""}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#progressi" onClick={() => setMobileOpen(false)}>PROGRESSI</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
