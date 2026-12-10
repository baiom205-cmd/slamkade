import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames, getPopularGames, getPlayableGames } from "@/data/games";

export default function Hero() {
  const game = getFeaturedGames(1)[0] ?? getPopularGames(1)[0];
  const playableGame = getPlayableGames(1)[0];
  return (
    <section className="px-3 pb-5 pt-5 md:px-6 md:pt-7">
      <div className="mx-auto max-w-[1320px]">
        <div className="arcade-hero relative isolate flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl px-5 py-10 text-center sm:min-h-[290px] md:min-h-[315px] md:px-12">
          <div className="absolute inset-0 -z-20">
            <Image src="/arcade/hero-banner.svg" alt="" fill priority sizes="(max-width: 768px) 100vw, 1320px" className="object-cover object-center" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b18]/50 via-[#080b18]/35 to-[#080b18]/50" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(67,234,255,.15),transparent_58%)]" />
          <div className="max-w-3xl">
            <p className="mb-3 text-[10px] font-black uppercase tracking-[.3em] text-cyan-100 sm:text-xs">Benvenuto su SlamKade</p>
            <h1 className="neon-title text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Il paradiso dei giochi arcade
            </h1>
            <p className="mt-3 text-sm font-black uppercase tracking-wide text-cyan-100 sm:text-base md:text-lg">{playableGame ? "Gioca subito, zero installazione" : "Nuove sfide arcade in arrivo"}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href={playableGame ? `/games/${playableGame.slug}` : "/games"} className="arcade-hero-button">{playableGame ? "🕹️ Gioca ora · Gratis" : "🕹️ Scopri i giochi"}</Link>
              <span className="rounded-full border border-white/20 bg-black/55 px-4 py-2 text-[10px] font-semibold text-slate-100">⚡ Nessun download richiesto</span>
            </div>
            {game && <p className="mt-4 text-[10px] font-bold uppercase tracking-[.16em] text-white/80">In evidenza: {game.title}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
