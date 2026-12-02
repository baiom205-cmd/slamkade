import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { getPopularGames, getNewestGames } from "@/data/games";

export default function HomePage() {
  const popular = getPopularGames(6);
  const newest = getNewestGames(4);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-black uppercase tracking-wide text-white md:text-2xl">
            <span className="text-red">🎮</span> Esplora l&apos;Arcade
          </h2>
          <Link
            href="/categories"
            className="text-sm font-bold text-yellow-400 hover:underline"
          >
            Vedi tutte le categorie →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-anthracite/30 py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-black uppercase tracking-wide text-white md:text-2xl">
              <span className="text-yellow-400">★</span> Giochi in evidenza
            </h2>
            <Link
              href="/games?sort=popular"
              className="text-sm font-bold text-yellow-400 hover:underline"
            >
              Vedi tutti i giochi →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-black uppercase tracking-wide text-white md:text-2xl">
            Ultime uscite
          </h2>
          <Link
            href="/games?sort=newest"
            className="text-sm font-bold text-yellow-400 hover:underline"
          >
            Vedi tutte →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section
        id="profile"
        className="border-t border-border bg-gradient-to-r from-red-950/40 to-orange-950/30 py-14"
      >
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="text-2xl font-black uppercase tracking-wide text-white">
            Conserva i tuoi progressi
          </h2>
          <p className="mt-3 text-muted">
            Gioca subito senza account. Quando vuoi, collega una email e ritrova punteggi e
            salvataggi su qualsiasi dispositivo.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="btn-primary rounded-md px-6 py-3 text-sm uppercase tracking-wide">
              Collega Email (presto)
            </button>
            <span className="text-xs text-muted">
              Nessuna password · Solo verifica email
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
