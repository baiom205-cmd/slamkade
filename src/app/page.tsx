import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import { categories } from "@/data/categories";
import { getComingSoonGames, getFeaturedGames, getPopularGames } from "@/data/games";

export default function HomePage() {
  const featured = getFeaturedGames(3);
  const popular = getPopularGames(6);
  const comingSoon = getComingSoonGames(3);
  const featuredIds = new Set(featured.map((game) => game.id));
  const arcadeGames = [...featured, ...popular.filter((game) => !featuredIds.has(game.id))].slice(0, 6);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1320px] px-4 pb-4 md:px-6">
        <div className="arcade-category-strip" aria-label="Categorie giochi">
          <Link href="/games" className="arcade-chip arcade-chip-active">🔥 Tutti</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/games?category=${category.slug}`} className="arcade-chip">
              <span>{category.icon}</span> {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-5 px-4 pb-12 md:px-6 lg:grid-cols-[minmax(0,1fr)_270px] xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-black uppercase tracking-[.24em] text-cyan-300">Selezione arcade</p>
              <h2 className="neon-title text-xl font-black uppercase tracking-wide sm:text-2xl">Scegli e gioca</h2>
            </div>
            <Link href="/games" className="shrink-0 text-[10px] font-black uppercase tracking-wider text-pink-300 hover:text-cyan-200">Tutti i giochi →</Link>
          </div>
          {arcadeGames.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {arcadeGames.map((game) => <GameCard key={game.id} game={game} />)}
            </div>
          ) : (
            <div className="neon-panel rounded-xl p-8 text-center text-sm text-slate-300">I primi giochi stanno arrivando. Torna presto!</div>
          )}

          {comingSoon.length > 0 && (
            <div className="mt-9">
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-black uppercase tracking-[.24em] text-pink-300">Prossimamente</p>
                  <h2 className="neon-title text-xl font-black uppercase">In arrivo nell’arcade</h2>
                </div>
                <Link href="/games?status=coming-soon" className="text-[10px] font-black uppercase tracking-wider text-cyan-200">Scopri →</Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {comingSoon.map((game) => <GameCard key={game.id} game={game} />)}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <LeaderboardPanel />
          <div id="tournaments" className="tournament-panel scroll-mt-24 rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wide text-white">🏆 Torneo del giorno</span>
              <span className="rounded-full bg-cyan-300/10 px-2 py-1 text-[9px] font-black uppercase text-cyan-200">In arrivo</span>
            </div>
            <p className="mt-3 text-sm font-bold text-slate-200">La prossima sfida SlamKade</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Stiamo preparando le classifiche e le sfide della community.</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-300 to-pink-400" /></div>
            <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-500">Modalità torneo in preparazione</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#11182b] p-4">
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-yellow-300">La sala è aperta</p>
            <h3 className="mt-2 text-lg font-black uppercase text-white">Pronto a fare record?</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">Entra nel catalogo e trova la tua prossima sfida.</p>
            <Link href="/games" className="btn-primary mt-4 w-full text-xs">Gioca subito →</Link>
          </div>
        </aside>
      </section>
    </>
  );
}

function LeaderboardPanel() {
  const entries = [
    { rank: "🥇", name: "PixelKing", game: "Neon Striker", score: "1,245,800" },
    { rank: "🥈", name: "RetroSam", game: "Cyber Brawl", score: "1,182,300" },
    { rank: "🥉", name: "ArcadeQueen", game: "Satellite Def.", score: "985,400" },
    { rank: "4", name: "TurboJoe", game: "Turbo Drift", score: "894,150" },
    { rank: "5", name: "BitMaster", game: "Pixel Runner", score: "812,000" },
  ];

  return (
    <div id="leaderboard" className="leaderboard-panel scroll-mt-24 overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <h2 className="text-xs font-black uppercase tracking-wide text-cyan-200">🏆 Top high scores</h2>
        <span className="text-base">🪙 🪙</span>
      </div>
      <ol className="divide-y divide-white/[.07] px-4">
        {entries.map((entry) => (
          <li key={entry.name} className="flex items-center gap-2 py-3">
            <span className="w-5 shrink-0 text-center text-xs font-black text-slate-400">{entry.rank}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-extrabold text-white">{entry.name}</p>
              <p className="truncate text-[10px] text-slate-500">Game: {entry.game}</p>
            </div>
            <span className="shrink-0 text-[10px] font-black tabular-nums text-yellow-300">{entry.score} pts</span>
          </li>
        ))}
      </ol>
      <div className="border-t border-white/10 px-4 py-3 text-center text-[9px] font-bold uppercase tracking-wider text-slate-500">Anteprima grafica · Classifiche online in futuro</div>
    </div>
  );
}
