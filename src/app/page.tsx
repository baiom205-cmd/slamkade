import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";
import CategoryCard from "@/components/CategoryCard";
import Logo from "@/components/Logo";
import { categories } from "@/data/categories";
import { getPopularGames, getNewestGames, games } from "@/data/games";

export default function HomePage() {
  const popular = getPopularGames(6);
  const newest = getNewestGames(4);

  return (
    <>
      {/* Big Logo Banner */}
      <section className="border-b border-border bg-anthracite/50 py-10 md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center md:px-6">
          <Logo size="xl" showSlogan />
          <p className="mt-6 max-w-2xl text-sm text-muted md:text-base">
            Entra, gioca subito. Nessuna registrazione obbligatoria. Conserva i progressi quando vuoi.
          </p>
        </div>
      </section>

      <Hero />

      {/* Esplora l'Arcade - Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
              Esplora l&apos;Arcade\n            </h2>
            <p className="mt-1 text-sm text-muted">Scegli il tuo veleno</p>
          </div>
          <Link
            href="/categories"
            className="hidden text-sm font-bold text-yellow-400 hover:underline md:inline"
          >
            Tutte le categorie →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      {/* Più popolari */}
      <section className="border-t border-border bg-anthracite/30 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
                Più Popolari
              </h2>
              <p className="mt-1 text-sm text-muted">Quelli che fanno più rumore</p>
            </div>
            <Link
              href="/games?sort=popular"
              className="text-sm font-bold text-yellow-400 hover:underline"
            >
              Vedi tutti →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>

      {/* Novità */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
              Ultime Uscite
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

      {/* CTA Conserva Progressi */}
      <section id="profile" className="border-t border-border bg-gradient-to-r from-red-950/40 to-orange-950/30 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
            Conserva i tuoi progressi
          </h2>
          <p className="mt-3 text-muted">
            Gioca subito senza account. Quando vuoi, collega una email e ritrova punteggi, preferiti e
            salvataggi su qualsiasi dispositivo.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="btn-primary rounded-md px-6 py-3 text-sm uppercase tracking-wide">
              Collega Email (presto)
            </button>
            <span className="text-xs text-muted">Nessuna password richiesta · Solo verifica email</span>
          </div>
        </div>
      </section>

      {/* All games teaser */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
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
