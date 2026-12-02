"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames } from "@/data/games";

export default function Hero() {
  const featured = getFeaturedGames();
  const game = featured[0];

  if (!game) return null;

  return (
    <section className="bg-black py-6">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-xl border border-red/40 shadow-2xl shadow-red/20">
          <div className="absolute inset-0">
            <Image
              src={game.coverImage}
              alt=""
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
          </div>

          <div className="relative flex min-h-[320px] items-center p-6 md:min-h-[380px] md:p-10 lg:min-h-[420px]">
            <div className="z-10 max-w-md space-y-3">
              <h1 className="text-6xl font-black uppercase leading-none tracking-tight text-white drop-shadow-lg md:text-7xl lg:text-8xl">
                <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">BAD</span>
                <span className="text-red"> CITY</span>
              </h1>

              <p className="text-sm text-gray-200 md:text-base">
                Una città fuori controllo.<br />
                Azione, caos e zero morali.
              </p>

              <div className="pt-2">
                <span className="inline-block rounded bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-wider text-black">
                  COMING SOON
                </span>
              </div>
            </div>
          </div>

          <button className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80">
            ‹
          </button>
          <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80">
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
