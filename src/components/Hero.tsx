import Link from "next/link";
import Image from "next/image";
import { getFeaturedGames, getPopularGames } from "@/data/games";

export default function Hero() {
  const game = getFeaturedGames(1)[0] ?? getPopularGames(1)[0];
  if (!game) return null;

  const status = game.status === "live" ? "Gioca subito" : game.status === "prototype" ? "In sviluppo" : "Prossimamente";

  return (
    <section className="px-3 pb-7 pt-5 md:px-6 md:pt-8">
      <div className="mx-auto max-w-7xl">
        <div className="neon-panel relative isolate overflow-hidden rounded-2xl md:rounded-[26px]">
          <div className="absolute inset-0 -z-20">
            <Image src={game.coverImage} alt="" fill priority sizes="(max-width: 768px) 100vw, 1280px" className="object-cover object-center opacity-55" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b18] via-[#080b18]/85 to-[#080b18]/20 md:via-[#080b18]/65" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_50%,rgba(67,234,255,.16),transparent_45%)]" />

          <div className="grid min-h-[390px] items-center gap-6 p-6 sm:p-9 md:min-h-[440px] md:grid-cols-[1.05fr_.95fr] md:p-12">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">
                <span className="size-2 animate-pulse rounded-full bg-cyan-300" /> Old school games · No ordinary rules
              </div>
              <p className="mb-3 text-xs font-black uppercase tracking-[.3em] text-pink-300">Benvenuto su SlamKade</p>
              <h1 className="neon-title max-w-xl text-4xl font-black uppercase leading-[.94] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Il tuo prossimo<br /><span className="text-cyan-200">high score</span><br />inizia qui.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-slate-200 sm:text-base">
                Entra nell’arcade. Scopri giochi originali, sfida i tuoi record e torna a giocare.
                Nessun download: il divertimento parte dal browser.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/games" className="btn-primary">🕹️ Gioca ora</Link>
                <Link href="/categories" className="btn-secondary">Esplora categorie <span aria-hidden>→</span></Link>
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-[440px] md:block">
              <div className="absolute -inset-4 rounded-[30px] bg-gradient-to-br from-pink-500/20 to-cyan-300/20 blur-2xl" />
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-cyan-200/40 bg-[#080b18] shadow-2xl">
                <Image src={game.coverImage} alt={game.title} fill sizes="440px" className="object-cover transition duration-700 hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080b18] via-[#080b18]/80 to-transparent p-5 pt-16">
                  <div className="text-[10px] font-black uppercase tracking-[.22em] text-cyan-200">{status}</div>
                  <div className="mt-1 text-2xl font-black uppercase text-white">{game.title}</div>
                </div>
                <div className="absolute right-3 top-3 rounded-lg border border-pink-300/50 bg-black/70 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-pink-200">Featured</div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 h-1 w-2/3 bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-300" />
        </div>
      </div>
    </section>
  );
}
