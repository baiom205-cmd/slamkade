import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { getPopularGames, getNewestGames, games } from "@/data/games";

export default function HomePage() {
  const popular = getPopularGames(6);
  const newest = getNewestGames(4);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
              <span className="text-red">🎮</span> Esplora l&apos;Arcade
            </h2>
            <p className="mt-1 text-sm text-muted">Scegli il tuo veleno</p>
          </div>
          <Link
            href="/categories"
            className="hidden text-sm font-bold text-yellow-400 hover:underline md:inline"
          >
            Vedi tutte le categorie →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-anthracite/40 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
                <span className="text-yellow-400">★</span> Giochi in evidenza
              </h2>
              <p className="mt-1 text-sm text-muted">Quelli che fanno più rumore</p>
            </div>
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

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
              Ultime uscite
            </h2>
            <p className="mt-1 text-sm text-muted">Prototipi freschi di fabbrica</p>
          </div>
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
        className="border-t border-border bg-gradient-to-r from-red-950/50 to-orange-950/40 py-16"
      >
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
            Conserva i tuoi progressi
          </h2>
          <p className="mt-3 text-muted">
            Gioca subito senza account. Quando vuoi, collega una email e ritrova punteggi, preferiti
            e salvataggi su qualsiasi dispositivo.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="btn-primary rounded-md px-6 py-3 text-sm uppercase tracking-wide">
              Collega Email (presto)
            </button>
            <span className="text-xs text-muted">
              Nessuna password richiesta · Solo verifica email
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="rounded-xl border border-border bg-card p-8 text-center md:p-12">
          <h2 className="text-xl font-black uppercase text-white md:text-2xl">
            {games.length} giochi in catalogo
          </h2>
          <p className="mt-2 text-sm text-muted">
            Tutti originali. Tutti in sviluppo. Nessuna copia di titoli esistenti.
          </p>
          <Link
            href="/games"
            className="btn-primary mt-6 inline-flex rounded-md px-8 py-3 text-sm uppercase tracking-wide"
          >
            Apri il Catalogo Completo
          </Link>
        </div>
      </section>
    </>
  );
}
