import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { getComingSoonGames, getFeaturedGames, getNewestGames, getPopularGames, getPlayableGames } from "@/data/games";

export default function HomePage() {
  const featured = getFeaturedGames(6);
  const playable = getPlayableGames(4);
  const popular = getPopularGames(6);
  const newest = getNewestGames(4);
  const comingSoon = getComingSoonGames(4);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 pb-9 md:px-6">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-black uppercase tracking-[.25em] text-cyan-300">Scegli il tuo mondo</p>
            <h2 className="neon-title text-xl font-black uppercase tracking-wide sm:text-2xl">Esplora le categorie</h2>
          </div>
          <Link href="/categories" className="shrink-0 text-xs font-extrabold uppercase tracking-wide text-pink-300 hover:text-cyan-200">Tutte <span aria-hidden>→</span></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => <CategoryCard key={cat.slug} category={cat} />)}
        </div>
      </section>

      {playable.length > 0 && <GameShelf eyebrow="Pronti ai comandi" title="Gioca subito" games={playable} href="/games?status=live" />}

      {featured.length > 0 && <GameShelf eyebrow="Selezionati da SlamKade" title="In evidenza" games={featured} href="/games?sort=popular" />}

      <GameShelf eyebrow="La community li ama" title="Più popolari" games={popular} href="/games?sort=popular" />

      <GameShelf eyebrow="Appena arrivati" title="Le ultime novità" games={newest} href="/games?sort=newest" />

      {comingSoon.length > 0 && <GameShelf eyebrow="Prossimamente nell’arcade" title="In arrivo" games={comingSoon} href="/games?status=coming-soon" />}

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="neon-panel flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.25em] text-yellow-300">La sala è aperta</p>
            <h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">Il prossimo record può essere tuo.</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">Scegli un gioco, entra in partita e punta al tuo nuovo high score.</p>
          </div>
          <Link href="/games" className="btn-primary shrink-0">Entra nell’arcade →</Link>
        </div>
      </section>
    </>
  );
}

function GameShelf({ eyebrow, title, games, href }: { eyebrow: string; title: string; games: import("@/data/games").Game[]; href: string }) {
  if (games.length === 0) return null;
  return (
    <section className="border-y border-white/10 bg-[#0a1020]/80 py-9 md:py-11">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-black uppercase tracking-[.25em] text-pink-300">{eyebrow}</p>
            <h2 className="neon-title text-xl font-black uppercase tracking-wide sm:text-2xl">{title}</h2>
          </div>
          <Link href={href} className="shrink-0 text-xs font-extrabold uppercase tracking-wide text-cyan-200 hover:text-pink-300">Vedi tutti <span aria-hidden>→</span></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      </div>
    </section>
  );
}
