"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames } from "@/data/games";

export default function Hero() {
  const featured = getFeaturedGames();
  const game = featured[0];

  if (!game) return null;

  return (
    <section className="relative border-b border-border bg-black">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <div className="relative overflow-hidden rounded-xl border border-red/40 shadow-2xl shadow-red/20">
          <div className="absolute inset-0">
            <Image
              src={game.coverImage}
              alt=""
              fill
              className="object-cover object-center opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          </div>

          <div className="relative flex min-h-[280px] flex-col justify-center gap-6 p-6 md:min-h-[340px] md:flex-row md:items-center md:p-10 lg:min-h-[380px]">
            <div className="flex-1 space-y-4 z-10 max-w-xl">
              <h1 className="text-5xl font-black uppercase leading-none tracking-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-white via-yellow-200 to-orange-400 bg-clip-text text-transparent">
                  BAD
                </span>
                <span className="text-red"> CITY</span>
              </h1>

              <p className="text-base text-gray-200 md:text-lg max-w-md">
                Una città fuori controllo.<br />
                Azione, caos e zero morali.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="rounded bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-wider text-black">
                  COMING SOON
                </span>
                <Link
                  href={`/games/${game.slug}`}
                  className="btn-primary rounded-md px-6 py-2.5 text-sm font-bold uppercase tracking-wide"
                >
                  Scopri di più
                </Link>
              </div>
            </div>

            <div className="relative z-10 hidden md:block">
              <div className="relative h-56 w-72 overflow-hidden rounded-lg border-2 border-white/20 shadow-xl lg:h-64 lg:w-80">
                <Image
                  src={game.coverImage}
                  alt={game.title}
                  fill
                  className="object-cover object-center"
                  sizes="320px"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            <span className="h-2 w-2 rounded-full bg-red" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
