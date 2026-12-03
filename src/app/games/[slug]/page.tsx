import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GameCard from "@/components/GameCard";
import GamePlayer from "@/components/GamePlayer";
import { getCategory } from "@/data/categories";
import { getGameBySlug, games } from "@/data/games";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const related = games
    .filter((item) => item.id !== game.id && item.categories.some((category) => game.categories.includes(category)))
    .slice(0, 3);

  const statusLabel = game.status === "prototype"
    ? "PROTOTIPO IN SVILUPPO"
    : game.status === "coming-soon" ? "IN ARRIVO" : "DISPONIBILE";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <nav className="mb-6 text-sm text-muted" aria-label="Percorso">
        <Link href="/games" className="hover:text-yellow-400">Giochi</Link>
        <span className="mx-2">/</span>
        <span className="text-white">{game.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-red/40 bg-black sm:aspect-square sm:w-64">
              <Image src={game.coverImage} alt={`Copertina di ${game.title}`} fill sizes="(max-width: 640px) 100vw, 256px" className="object-cover" priority />
            </div>

            <div className="flex min-w-0 flex-col justify-center">
              <div className="flex flex-wrap gap-2">
                <span className="rounded bg-orange-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{statusLabel}</span>
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${game.access === "premium" ? "rating-premium" : "rating-free"}`}>
                  {game.access === "premium" ? "PREMIUM" : "FREE"}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white md:text-4xl">{game.title}</h1>
              <p className="mt-2 text-muted">{game.shortDescription}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {game.categories.map((categorySlug) => {
                  const category = getCategory(categorySlug);
                  return category ? <Link key={categorySlug} href={`/categories/${categorySlug}`} className="rounded border border-border px-2 py-1 text-xs font-bold uppercase text-muted hover:border-red hover:text-white">{category.name}</Link> : null;
                })}
              </div>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase text-yellow-400">Descrizione</h2>
            <p className="mt-3 leading-relaxed text-muted">{game.description}</p>
          </section>

          <section className="mt-10" aria-label={`Area di gioco ${game.title}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold uppercase text-yellow-400">Area di gioco</h2>
              <span className="rounded border border-zinc-700 px-2 py-1 text-[9px] font-black tracking-wider text-zinc-400">{game.engine === "phaser" ? "PHASER 2D" : "WEB INTERACTIVE"}</span>
            </div>
            <GamePlayer slug={game.slug} title={game.title} engine={game.engine} status={game.status} saveFormatVersion={game.saveFormatVersion} />
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase text-yellow-400">Classificazione contenuti</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {game.ratings.map((rating) => (
                <span key={rating} className={`category-badge ${rating === "humor" ? "rating-humor" : rating === "violence" ? "rating-violence" : rating === "dark" ? "rating-dark" : "rating-explicit"}`}>{rating}</span>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Classificazione riferita ai contenuti previsti per questo gioco. Le sezioni per adulti resteranno soggette ai controlli richiesti prima della pubblicazione.</p>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold uppercase text-yellow-400">Info gioco</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-muted">Stato</dt><dd className="text-right font-medium text-white">{statusLabel}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Accesso</dt><dd className="font-medium uppercase text-white">{game.access}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Motore</dt><dd className="font-medium text-white">{game.engine === "phaser" ? "Phaser 2D" : "React / Web"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Popolarità</dt><dd className="font-medium text-white">{game.popularity == null ? "Non ancora disponibile" : `${game.popularity}/100`}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Uscita prevista</dt><dd className="font-medium text-white">{game.releaseDate ? new Date(game.releaseDate).toLocaleDateString("it-IT", { month: "short", year: "numeric" }) : "Da definire"}</dd></div>
            </dl>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold uppercase text-yellow-400">Tags</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {game.tags.map((tag) => <span key={tag} className="rounded bg-anthracite px-2 py-1 text-xs text-muted">#{tag}</span>)}
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-border bg-anthracite/50 p-5 text-center">
            <p className="text-sm text-muted">BAD CITY salva record, eliminazioni e checkpoint delle wave. Quando sei collegato al profilo, i progressi vengono sincronizzati con il cloud; se non è disponibile, resta una copia locale.</p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-black uppercase text-white">Giochi correlati</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <GameCard key={item.id} game={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
