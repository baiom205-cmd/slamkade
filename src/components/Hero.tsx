"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames } from "@/data/games";

export default function Hero() {
  const featured = getFeaturedGames();
  const game = featured[0];

  if (!game) return null;

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <div className="relative overflow-hidden rounded-xl border border-red/50 shadow-2xl shadow-red/30">
          <div className="absolute inset-0">
            <Image
              src={game.coverImage}
              alt=""
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
          </div>

          <div className="relative flex min-h-[300px] items-center p-6 md:min-h-[380px] md:p-10 lg:min-h-[420px]">
            <div className="z-10 max-w-lg space-y-4">
              <h1 className="text-6xl font-black uppercase leading-none tracking-tight text-white drop-shadow-lg md:text-7xl lg:text-8xl">
                <span className="bg-gradient-to-r from-white via-yellow-200 to-orange-400 bg-clip-text text-transparent">
                  BAD
                </span>
                <span className="text-red"> CITY</span>
              </h1>

              <p className="text-base text-gray-100 md:text-lg">
                Una città fuori controllo.<br />
                Azione, caos e zero morali.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="rounded bg-yellow-400 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-black">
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
          </div>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
