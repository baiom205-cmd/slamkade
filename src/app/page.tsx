import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import { genres } from "@/data/genres";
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
      <section className="mx-auto max-w-[1320px] px-4 pb-3 md:px-6">
        <nav className="arcade-category-strip" aria-label="Generi arcade">
          <Link href="/games" className="arcade-chip arcade-chip-active">🔥 Tutti</Link>
          {genres.map((genre) => (
            <Link key={genre.slug} href={`/games?genre=${genre.slug}`} className="arcade-chip">
              <span>{genre.icon}</span>{genre.name}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-4 px-4 pb-10 md:px-6 lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_280px]">
        <main className="min-w-0">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-black uppercase tracking-[.22em] text-cyan-300">Selezione arcade</p>
              <h2 className="neon-title text-xl font-black uppercase tracking-wide sm:text-2xl">Scegli e gioca</h2>
            </div>
            <Link href="/games" className="shrink-0 pb-1 text-[10px] font-black uppercase tracking-wider text-pink-300 hover:text-cyan-200">Tutti i giochi →</Link>
          </div>
          {arcadeGames.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {arcadeGames.map((game) => <GameCard key={game.id} game={game} />)}
            </div>
          ) : (
            <div className="neon-panel rounded-xl p-8 text-center text-sm text-slate-300">I primi giochi stanno arrivando. Torna presto!</div>
          )}

          {comingSoon.length > 0 && (
            <section className="mt-7">
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-black uppercase tracking-[.2em] text-pink-300">Prossimamente</p>
                  <h2 className="neon-title text-lg font-black uppercase">In arrivo nell’arcade</h2>
                </div>
                <Link href="/games?status=coming-soon" className="text-[10px] font-black uppercase tracking-wider text-cyan-200">Scopri →</Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {comingSoon.map((game) => <GameCard key={game.id} game={game} />)}
              </div>
            </section>
          )}
        </main>

        <aside className="arcade-sidebar space-y-3">
          <LeaderboardPanel />
          <div id="tournaments" className="tournament-panel scroll-mt-24 rounded-xl p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wide text-white">🏆 Torneo del giorno</span>
              <span className="rounded-full bg-cyan-300/10 px-2 py-1 text-[8px] font-black uppercase text-cyan-200">In arrivo</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold text-slate-200">La prossima sfida SlamKade</p>
              <span className="text-[10px] font-black tabular-nums text-yellow-300">500 Token</span>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-slate-400">Classifiche e sfide community in preparazione.</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-300 to-pink-400" /></div>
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
    <section id="leaderboard" className="leaderboard-panel scroll-mt-24 overflow-hidden rounded-xl">
      <header className="flex items-center justify-between border-b border-white/10 px-3 py-3">
        <h2 className="text-[11px] font-black uppercase tracking-wide text-cyan-200">🏆 Top high scores</h2>
        <span className="text-sm">🪙 🪙</span>
      </header>
      <ol className="divide-y divide-white/[.07] px-3">
        {entries.map((entry) => (
          <li key={entry.name} className="flex items-center gap-2 py-2.5">
            <span className="w-4 shrink-0 text-center text-[11px] font-black text-slate-400">{entry.rank}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-extrabold text-white">{entry.name}</p>
              <p className="truncate text-[9px] text-slate-500">Game: {entry.game}</p>
            </div>
            <span className="shrink-0 text-[9px] font-black tabular-nums text-yellow-300">{entry.score} pts</span>
          </li>
        ))}
      </ol>
      <footer className="border-t border-white/10 px-3 py-2 text-center text-[8px] font-bold uppercase tracking-wider text-slate-500">Anteprima grafica · Classifiche online in futuro</footer>
    </section>
  );
}
