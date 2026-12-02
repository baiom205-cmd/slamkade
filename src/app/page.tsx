import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { getPopularGames } from "@/data/games";

export default function HomePage() {
  const popular = getPopularGames(6);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-black uppercase tracking-wide text-white md:text-xl">
            <span className="text-red">🎮</span> Esplora l&apos;Arcade
          </h2>
          <Link href="/categories" className="text-sm font-bold text-gray-400 hover:text-yellow-400">
            Vedi tutte le categorie →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-800 bg-zinc-950/50 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-black uppercase tracking-wide text-white md:text-xl">
              <span className="text-yellow-400">★</span> Giochi in evidenza
            </h2>
            <Link href="/games" className="text-sm font-bold text-gray-400 hover:text-yellow-400">
              Vedi tutti i giochi →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
