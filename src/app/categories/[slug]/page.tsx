import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { getGamesByCategory } from "@/data/games";
import GameCard from "@/components/GameCard";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const categoryGames = getGamesByCategory(category.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/categories" className="hover:text-yellow-400">
          Categorie
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white">{category.name}</span>
      </nav>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-red/40 sm:h-32 sm:w-64">
          <Image
            src={`/categories/${category.slug}.jpg`}
            alt={`Illustrazione della categoria ${category.name}`}
            fill
            sizes="(max-width: 640px) 100vw, 256px"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-wide text-white md:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-2xl text-muted">{category.description}</p>
        </div>
      </div>

      {categoryGames.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-16 text-center text-muted">
          Nessun gioco ancora in questa categoria. In arrivo.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
