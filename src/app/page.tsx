import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import ProgressPanel from "@/components/ProgressPanel";
import { categories } from "@/data/categories";
import { getPopularGames } from "@/data/games";

function GamepadMark() {
  return (
    <svg viewBox="0 0 32 24" aria-hidden="true" className="section-mark">
      <path d="M8 3h16c3 0 5 2 6 6l1 7c.5 4-4 6-7 3l-3-3H11l-3 3c-3 3-7 1-7-3l1-7c1-4 3-6 6-6Z" fill="currentColor" />
      <path d="M9 8v7M5.5 11.5h7M22 10h.1M26 14h.1" stroke="#151515" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function HomePage() {
  const popular = getPopularGames(6);

  return (
    <>
      <Hero />

      <section className="arcade-section mx-auto max-w-[1490px] px-4 py-7 md:px-6 md:py-8">
        <div className="section-heading">
          <h2><GamepadMark /> ESPLORA L&apos;ARCADE</h2>
          <Link href="/categories">Vedi tutte le categorie <span aria-hidden="true">→</span></Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
        </div>
      </section>

      <section className="featured-section border-t border-zinc-800">
        <div className="mx-auto max-w-[1490px] px-4 py-8 md:px-6 md:py-9">
          <div className="section-heading">
            <h2><span className="featured-star">★</span> GIOCHI IN EVIDENZA</h2>
            <Link href="/games">Vedi tutti i giochi <span aria-hidden="true">→</span></Link>
          </div>
          <div className="game-grid">
            {popular.map((game) => <GameCard key={game.id} game={game} />)}
          </div>
        </div>
      </section>

      <ProgressPanel />
    </>
  );
}
