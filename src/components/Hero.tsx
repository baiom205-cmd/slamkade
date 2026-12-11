import Link from "next/link";
import Image from "next/image";
import { getPlayableGames } from "@/data/games";

export default function Hero() {
  const playableGame = getPlayableGames(1)[0];

  return (
    <section className="px-3 pb-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto max-w-[1320px]">
        <div className="arcade-hero relative isolate flex min-h-[230px] items-center justify-center overflow-hidden rounded-xl px-5 py-5 text-center sm:min-h-[245px] md:min-h-[260px] md:px-12">
          <div className="absolute inset-0 -z-20">
            <Image src="/arcade/hero-banner.svg" alt="" fill priority sizes="(max-width: 768px) 100vw, 1320px" className="object-cover object-center" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b18]/25 via-[#080b18]/35 to-[#080b18]/20" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,8,20,.12),rgba(5,8,20,.02)_48%,rgba(5,8,20,.42))]" />
          <div className="max-w-4xl">
            <p className="mb-2 text-[9px] font-black uppercase tracking-[.3em] text-cyan-100 sm:text-[10px]">Benvenuto su SlamKade</p>
            <h1 className="neon-title text-xl font-black uppercase leading-[1.05] tracking-tight sm:text-2xl md:text-3xl lg:text-[38px]">
              Il paradiso dei giochi arcade
            </h1>
            <p className="mt-2 text-[11px] font-black uppercase tracking-wide text-cyan-200 sm:text-xs md:text-sm">Gioca subito, zero installazione</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link href={playableGame ? `/games/${playableGame.slug}` : "/games"} className="arcade-hero-button">🪙 {playableGame ? "Gioca ora · Gratis" : "Gioca ora - Gratis"}</Link>
            </div>
            <span className="mt-3 inline-flex rounded-full border border-white/15 bg-[#11182b]/85 px-4 py-1.5 text-[9px] font-semibold text-slate-100 shadow-lg">⚡ Nessun download richiesto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
