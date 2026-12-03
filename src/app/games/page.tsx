import Link from "next/link";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";
import { categories } from "@/data/categories";

interface GamesPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = await searchParams;
  const sort = typeof params.sort === "string" ? params.sort : "popular";
  const category = typeof params.category === "string" ? params.category : null;
  const access = typeof params.access === "string" ? params.access : null;

  let filtered = [...games];

  if (category) {
    filtered = filtered.filter((g) =>
      g.categories.includes(category as import("@/data/categories").CategorySlug)
    );
  }
  if (access === "free" || access === "premium") {
    filtered = filtered.filter((g) => g.access === access);
  }

  if (sort === "newest") {
    filtered.sort(
      (a, b) => new Date(b.releaseDate ?? 0).getTime() - new Date(a.releaseDate ?? 0).getTime()
    );
  } else if (sort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    // popular
    filtered.sort((a, b) => (b.popularity ?? -1) - (a.popularity ?? -1));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-wide text-white md:text-4xl">
          Catalogo Giochi
        </h1>
        <p className="mt-2 text-muted">
          {filtered.length} giochi · Prototipi e in arrivo · Tutti originali
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-3 border-b border-border pb-6">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-bold uppercase text-muted self-center mr-1">Ordina:</span>
          <FilterLink href="/games?sort=popular" active={sort === "popular"}>
            Popolari
          </FilterLink>
          <FilterLink href="/games?sort=newest" active={sort === "newest"}>
            Novità
          </FilterLink>
          <FilterLink href="/games?sort=title" active={sort === "title"}>
            A-Z
          </FilterLink>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-bold uppercase text-muted self-center mr-1">Accesso:</span>
          <FilterLink href="/games" active={!access}>
            Tutti
          </FilterLink>
          <FilterLink href="/games?access=free" active={access === "free"}>
            Free
          </FilterLink>
          <FilterLink href="/games?access=premium" active={access === "premium"}>
            Premium
          </FilterLink>
        </div>
      </div>

      {/* Category chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/games"
          className={`rounded-full border px-3 py-1 text-xs font-bold uppercase transition ${
            !category
              ? "border-red bg-red/20 text-white"
              : "border-border text-muted hover:border-red hover:text-white"
          }`}
        >
          Tutte
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/games?category=${cat.slug}`}
            className={`rounded-full border px-3 py-1 text-xs font-bold uppercase transition ${
              category === cat.slug
                ? "border-red bg-red/20 text-white"
                : "border-border text-muted hover:border-red hover:text-white"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center text-muted">
          Nessun gioco trovato con questi filtri.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded px-3 py-1 text-xs font-bold uppercase transition ${
        active
          ? "bg-red text-white"
          : "border border-border text-muted hover:border-red hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
}
