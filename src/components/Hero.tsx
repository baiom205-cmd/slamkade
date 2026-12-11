import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames, getPopularGames, getPlayableGames } from "@/data/games";

export default function Hero() {
  const game = getFeaturedGames(1)[0] ?? getPopularGames(1)[0];
  const playableGame = getPlayableGames(1)[0];

  return (
    <section className="px-3 pb-4 pt-4 md:px-6 md:pt-5">
      <div className="mx-auto max-w-[1320px]">
        <div className="arcade-hero relative isolate flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl px-5 py-7 text-center sm:min-h-[235px] md:min-h-[255px] md:px-12">
          <div className="absolute inset-0 -z-20">
            <Image src="/arcade/hero-banner.svg" alt="" fill priority sizes="(max-width: 768px) 100vw, 1320px" className="object-cover object-center" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b18]/35 via-[#080b18]/35 to-[#080b18]/30" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,8,20,.18),rgba(5,8,20,.08)_48%,rgba(5,8,20,.5))]" />
          <div className="max-w-4xl">
            <h1 className="neon-title text-2xl font-black uppercase leading-[1.05] tracking-tight sm:text-3xl md:text-4xl lg:text-[46px]">
              Il paradiso dei giochi arcade
            </h1>
            <p className="mt-2 text-xs font-black uppercase tracking-wide text-cyan-200 sm:text-sm md:text-base">Gioca subito, zero installazione</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link href={playableGame ? `/games/${playableGame.slug}` : "/games"} className="arcade-hero-button">🪙 {playableGame ? "Gioca ora · Gratis" : "Scopri i giochi"}</Link>
            </div>
            <span className="mt-3 inline-flex rounded-full border border-white/15 bg-[#11182b]/85 px-4 py-1.5 text-[9px] font-semibold text-slate-200 shadow-lg">⚡ Nessun download richiesto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
