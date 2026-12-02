"use client";

import Link from "next/link";
import { useState } from "react";
import { getFeaturedGames } from "@/data/games";

export default function Hero() {
  const featured = getFeaturedGames();
  const [active, setActive] = useState(0);
  const game = featured[active] || featured[0];

  if (!game) return null;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${game.coverGradient} opacity-40`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:px-6 md:py-20">
        {/* Text */}
        <div className="flex-1 space-y-5">
          <div className="flex items-center gap-2">
            <span className="rounded bg-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              IN EVIDENZA
            </span>
            <span className="text-xs text-muted">
              {game.status === "prototype" ? "PROTOTIPO IN SVILUPPO" : game.status.toUpperCase()}
            </span>
          </div>

          <h1 className="text-4xl font-black uppercase leading-none tracking-tight text-white md:text-5xl lg:text-6xl">
            {game.title}
          </h1>

          <p className="max-w-xl text-base text-muted md:text-lg">{game.shortDescription}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/games/${game.slug}`}
              className="btn-primary inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm uppercase tracking-wide"
            >
              {game.status === "coming-soon" ? "COMING SOON" : "PLAY / SCOPRI"}
            </Link>
            <Link
              href="/games"
              className="btn-secondary inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm uppercase tracking-wide"
            >
              TUTTI I GIOCHI
            </Link>
          </div>
        </div>

        {/* Cover / visual */}
        <div className="relative flex-shrink-0">
          <div
            className={`flex h-64 w-full items-center justify-center rounded-xl border-2 border-red/50 bg-gradient-to-br ${game.coverGradient} shadow-2xl shadow-red/20 md:h-80 md:w-80 lg:h-96 lg:w-96`}
          >
            <span className="text-8xl md:text-9xl">{game.coverEmoji}</span>
          </div>

          {/* Dots navigation */}
          {featured.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    i === active ? "bg-red scale-125" : "bg-border hover:bg-muted"
                  }`}
                  aria-label={`Vai al gioco ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
