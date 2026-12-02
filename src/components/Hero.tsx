"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { getFeaturedGames } from "@/data/games";

export default function Hero() {
  const featured = getFeaturedGames();
  const [active, setActive] = useState(0);
  const game = featured[active] || featured[0];

  if (!game) return null;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src={game.coverImage}
          alt=""
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/60" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:px-6 md:py-16 lg:py-20">
        <div className="flex-1 space-y-5 z-10">
          <div className="flex items-center gap-2">
            <span className="rounded bg-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              IN EVIDENZA
            </span>
            <span className="text-xs font-medium text-muted">
              {game.status === "prototype" ? "PROTOTIPO IN SVILUPPO" : game.status.toUpperCase()}
            </span>
          </div>

          <h1 className="text-5xl font-black uppercase leading-none tracking-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
            {game.title}
          </h1>

          <p className="max-w-lg text-base text-gray-300 md:text-lg">
            {game.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/games/${game.slug}`}
              className="btn-primary inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-sm font-bold uppercase tracking-wide"
            >
              {game.status === "coming-soon" ? "COMING SOON" : "SCOPRI IL GIOCO"}
            </Link>
            <Link
              href="/games"
              className="btn-secondary inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold uppercase tracking-wide"
            >
              TUTTI I GIOCHI
            </Link>
          </div>
        </div>

        <div className="relative flex-shrink-0 z-10">
          <div className="relative h-64 w-full overflow-hidden rounded-xl border-2 border-red/60 shadow-2xl shadow-red/30 md:h-80 md:w-80 lg:h-[22rem] lg:w-[22rem]">
            <Image
              src={game.coverImage}
              alt={game.title}
              fill
              className="object-cover"
              sizes="400px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="text-lg font-black uppercase text-white drop-shadow-md">
                {game.title}
              </span>
            </div>
          </div>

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
