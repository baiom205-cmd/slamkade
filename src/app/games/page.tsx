import Link from "next/link";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";
import type { GameStatus } from "@/data/games";
import { categories } from "@/data/categories";
import { genres } from "@/data/genres";
import type { GameGenreSlug } from "@/data/games";

interface GamesPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = await searchParams;
  const sort = typeof params.sort === "string" ? params.sort : "popular";
  const category = typeof params.category === "string" ? params.category : null;
  const genre = typeof params.genre === "string" && genres.some((item) => item.slug === params.genre) ? params.genre as GameGenreSlug : null;
  const access = typeof params.access === "string" ? params.access : null;
  const status = typeof params.status === "string" && ["prototype", "coming-soon", "live"].includes(params.status)
    ? params.status as GameStatus
    : null;
  let filtered = [...games];

  if (category) filtered = filtered.filter((game) => game.categories.includes(category as import("@/data/categories").CategorySlug));
  if (genre) filtered = filtered.filter((game) => game.genres.includes(genre));
  if (access === "free" || access === "premium") filtered = filtered.filter((game) => game.access === access);
  if (status) filtered = filtered.filter((game) => game.status === status);
  if (sort === "newest") filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
  else if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
  else filtered.sort((a, b) => b.popularity - a.popularity);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <div className="neon-panel mb-7 rounded-2xl p-6 sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[.25em] text-cyan-200">Seleziona · Gioca · Fai record</p>
        <h1 className="neon-title mt-2 text-3xl font-black uppercase sm:text-4xl">Catalogo arcade</h1>
        <p className="mt-2 text-sm text-slate-300">{filtered.length} giochi nel catalogo SlamKade.</p>
      </div>

      <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0d1427] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-black uppercase tracking-widest text-slate-400">Ordina</span>
          <FilterLink href="/games?sort=popular" active={sort === "popular"}>Più popolari</FilterLink>
          <FilterLink href="/games?sort=newest" active={sort === "newest"}>Novità</FilterLink>
          <FilterLink href="/games?sort=title" active={sort === "title"}>A–Z</FilterLink>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-black uppercase tracking-widest text-slate-400">Stato</span>
          <FilterLink href="/games" active={!status}>Tutti</FilterLink>
          <FilterLink href="/games?status=live" active={status === "live"}>Giocabili</FilterLink>
          <FilterLink href="/games?status=prototype" active={status === "prototype"}>In sviluppo</FilterLink>
          <FilterLink href="/games?status=coming-soon" active={status === "coming-soon"}>In arrivo</FilterLink>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-black uppercase tracking-widest text-slate-400">Accesso</span>
          <FilterLink href="/games" active={!access}>Tutti</FilterLink>
          <FilterLink href="/games?access=free" active={access === "free"}>Free</FilterLink>
          <FilterLink href="/games?access=premium" active={access === "premium"}>Premium</FilterLink>
        </div>
      </div>

      <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
        <CategoryLink href="/games" active={!category && !genre}>Tutte</CategoryLink>
        {genres.map((item) => <CategoryLink key={item.slug} href={`/games?genre=${item.slug}`} active={genre === item.slug}>{item.name}</CategoryLink>)}
      </div>

      {filtered.length === 0 ? (
        <div className="neon-panel rounded-2xl py-20 text-center text-slate-300">Nessun gioco trovato con questi filtri.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      )}
    </main>
  );
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return <Link href={href} className={`min-h-9 rounded-lg border px-3 py-2 text-[10px] font-black uppercase tracking-wide transition ${active ? "border-pink-300/60 bg-pink-400/15 text-pink-100" : "border-white/10 bg-white/[.03] text-slate-400 hover:border-cyan-200/50 hover:text-cyan-100"}`}>{children}</Link>;
}
function CategoryLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return <Link href={href} className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-wide transition ${active ? "border-cyan-200/60 bg-cyan-300/10 text-cyan-100" : "border-white/10 bg-[#0d1427] text-slate-400 hover:border-pink-300/50 hover:text-white"}`}>{children}</Link>;
}
