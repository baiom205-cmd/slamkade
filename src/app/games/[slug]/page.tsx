import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameBySlug, games } from "@/data/games";
import { getCategory } from "@/data/categories";
import GameCard from "@/components/GameCard";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) notFound();

  const related = games
    .filter(
      (g) =>
        g.id !== game.id &&
        g.categories.some((c) => game.categories.includes(c))
    )
    .slice(0, 3);

  const statusLabel =
    game.status === "prototype"
      ? "PROTOTIPO IN SVILUPPO"
      : game.status === "coming-soon"
        ? "IN ARRIVO"
        : "DISPONIBILE";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted">
        <Link href="/games" className="hover:text-yellow-400">
          Giochi
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white">{game.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        {/* Main */}
        <div>
          {/* Cover + Title */}
          <div className="flex flex-col gap-6 sm:flex-row">
            <div
              className={`flex h-56 w-full shrink-0 items-center justify-center rounded-xl border-2 border-red/40 bg-gradient-to-br ${game.coverGradient} sm:h-64 sm:w-64`}
            >
              <span className="text-7xl">{game.coverEmoji}</span>
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2">
                <span className="rounded bg-orange-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                  {statusLabel}
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                    game.access === "premium" ? "rating-premium" : "rating-free"
                  }`}
                >
                  {game.access === "premium" ? "PREMIUM" : "FREE"}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
                {game.title}
              </h1>

              <p className="mt-2 text-muted">{game.shortDescription}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {game.categories.map((slug) => {
                  const cat = getCategory(slug);
                  return cat ? (
                    <Link
                      key={slug}
                      href={`/categories/${slug}`}
                      className="rounded border border-border px-2 py-1 text-xs font-bold uppercase text-muted hover:border-red hover:text-white"
                    >
                      {cat.name}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-10">
            <h2 className="text-lg font-bold uppercase text-yellow-400">Descrizione</h2>
            <p className="mt-3 leading-relaxed text-muted">{game.description}</p>
          </div>

          {/* Play area placeholder */}
          <div className="mt-10">
            <h2 className="text-lg font-bold uppercase text-yellow-400">Area di gioco</h2>
            <div className="mt-4 flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-border bg-anthracite">
              <div className="text-center">
                <p className="text-4xl">🕹️</p>
                <p className="mt-2 font-bold text-white">PROTOTIPO</p>
                <p className="mt-1 max-w-xs text-sm text-muted">
                  Il gioco non è ancora giocabile. Questa area ospiterà il canvas Phaser nella
                  Fase 3.
                </p>
                <button
                  disabled
                  className="btn-primary mt-4 cursor-not-allowed rounded-md px-6 py-2 text-sm opacity-60"
                >
                  PLAY (non disponibile)
                </button>
              </div>
            </div>
          </div>

          {/* Ratings */}
          <div className="mt-10">
            <h2 className="text-lg font-bold uppercase text-yellow-400">Classificazione contenuti</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {game.ratings.map((r) => (
                <span
                  key={r}
                  className={`category-badge ${
                    r === "humor"
                      ? "rating-humor"
                      : r === "violence"
                        ? "rating-violence"
                        : r === "dark"
                          ? "rating-dark"
                          : "rating-explicit"
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              Tutti i personaggi sono adulti fittizi. Nessun contenuto che coinvolga minori.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold uppercase text-yellow-400">Info</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Stato</dt>
                <dd className="font-medium text-white">{statusLabel}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Accesso</dt>
                <dd className="font-medium text-white uppercase">{game.access}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Popolarietà</dt>
                <dd className="font-medium text-white">{game.popularity}/100</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Rilascio previsto</dt>
                <dd className="font-medium text-white">
                  {new Date(game.releaseDate).toLocaleDateString("it-IT", {
                    month: "short",
                    year: "numeric",
                  })}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold uppercase text-yellow-400">Tags</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-anthracite px-2 py-1 text-xs text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-border bg-anthracite/50 p-5 text-center">
            <p className="text-sm text-muted">
              Preferiti e salvataggi saranno disponibili dalla Fase 2.
            </p>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-black uppercase text-white">Giochi correlati</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((g) => (
              <GameCard key={g.id} game={g} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
