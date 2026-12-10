import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getGameBySlug, games } from "@/data/games";
import { getCategory } from "@/data/categories";
import GameCard from "@/components/GameCard";

interface GamePageProps { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const related = games.filter((item) => item.id !== game.id && item.categories.some((category) => game.categories.includes(category))).slice(0, 3);
  const statusLabel = game.status === "prototype" ? "Prototipo in sviluppo" : game.status === "coming-soon" ? "In arrivo" : "Disponibile";

  return (
    <main className="mx-auto max-w-7xl px-4 py-7 md:px-6 md:py-10">
      <nav className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-500">
        <Link href="/games" className="hover:text-cyan-200">Arcade</Link><span className="mx-2 text-pink-300">/</span><span className="text-slate-200">{game.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <section className="neon-panel overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] min-h-[220px] sm:aspect-[2/1]">
              <Image src={game.coverImage} alt={game.title} fill priority sizes="(max-width: 1024px) 100vw, 850px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b18] via-[#080b18]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-orange-300/40 bg-orange-400/15 px-2 py-1 text-[9px] font-black uppercase text-orange-100">{statusLabel}</span>
                  <span className={`category-badge ${game.access === "premium" ? "rating-premium" : "rating-free"}`}>{game.access}</span>
                </div>
                <h1 className="neon-title mt-3 text-3xl font-black uppercase sm:text-5xl">{game.title}</h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-200">{game.shortDescription}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 p-4 sm:p-6">
              {game.categories.map((categorySlug) => {
                const category = getCategory(categorySlug);
                return category ? <Link key={categorySlug} href={`/categories/${categorySlug}`} className="rounded-full border border-cyan-200/20 bg-cyan-200/[.05] px-3 py-2 text-[10px] font-black uppercase text-cyan-100 hover:border-pink-300/50">{category.name}</Link> : null;
              })}
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-white/10 bg-[#0e1529] p-5 sm:p-7">
            <h2 className="text-sm font-black uppercase tracking-widest text-yellow-200">Descrizione</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{game.description}</p>
          </section>

          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-sm font-black uppercase tracking-widest text-cyan-100">Area di gioco</h2>
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Cabinet SlamKade</span>
            </div>
            <div className="neon-panel flex aspect-video min-h-[230px] items-center justify-center rounded-2xl p-5 text-center sm:min-h-[360px]">
              <div>
                <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-pink-300/40 bg-pink-300/10 text-3xl">🕹️</div>
                <p className="mt-4 text-lg font-black uppercase text-white">{statusLabel}</p>
                <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">Questa esperienza è in preparazione. L’area è pronta ad ospitare il gioco quando sarà integrato.</p>
                <button disabled className="mt-5 cursor-not-allowed rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-xs font-black uppercase text-slate-500">Play non ancora disponibile</button>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-white/10 bg-[#0e1529] p-5">
            <h2 className="text-sm font-black uppercase tracking-widest text-yellow-200">Classificazione contenuti</h2>
            <div className="mt-3 flex flex-wrap gap-2">{game.ratings.map((rating) => <span key={rating} className={`category-badge ${rating === "humor" ? "rating-humor" : rating === "violence" ? "rating-violence" : rating === "dark" ? "rating-dark" : "rating-explicit"}`}>{rating}</span>)}</div>
            <p className="mt-3 text-xs text-slate-500">Tutti i personaggi sono adulti fittizi. Nessun contenuto che coinvolga minori.</p>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="neon-panel rounded-2xl p-5">
            <h2 className="text-xs font-black uppercase tracking-widest text-cyan-100">Scheda gioco</h2>
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Stato</dt><dd className="text-right font-bold text-white">{statusLabel}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Accesso</dt><dd className="font-bold uppercase text-white">{game.access}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Popolarità</dt><dd className="font-bold text-white">{game.popularity}/100</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Uscita prevista</dt><dd className="font-bold text-white">{new Date(game.releaseDate).toLocaleDateString("it-IT", { month: "short", year: "numeric" })}</dd></div>
            </dl>
          </section>
          <section className="neon-panel rounded-2xl p-5">
            <h2 className="text-xs font-black uppercase tracking-widest text-pink-200">Tags</h2>
            <div className="mt-3 flex flex-wrap gap-2">{game.tags.map((tag) => <span key={tag} className="rounded-md bg-white/[.05] px-2 py-1 text-[10px] text-slate-300">#{tag}</span>)}</div>
          </section>
          <section className="rounded-2xl border border-dashed border-cyan-200/20 bg-cyan-200/[.03] p-5 text-center text-xs leading-5 text-slate-400">I progressi e i preferiti saranno collegati alle funzionalità account già previste dal progetto.</section>
        </aside>
      </div>

      {related.length > 0 && <section className="mt-12"><h2 className="neon-title mb-5 text-xl font-black uppercase">Altri giochi da provare</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <GameCard key={item.id} game={item} />)}</div></section>}
    </main>
  );
}
