import Link from "next/link";
import Image from "next/image";
import { Game } from "@/data/games";

interface GameCardProps { game: Game; }

export default function GameCard({ game }: GameCardProps) {
  const statusLabel = game.status === "prototype" ? "In sviluppo" : game.status === "coming-soon" ? "Prossimamente" : "Disponibile";
  const statusColor = game.status === "live" ? "border-emerald-300/40 bg-emerald-400/15 text-emerald-200" : game.status === "prototype" ? "border-orange-300/40 bg-orange-400/15 text-orange-200" : "border-violet-300/40 bg-violet-400/15 text-violet-200";

  return (
    <Link href={`/games/${game.slug}`} className="game-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#11182d] shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image src={game.coverImage} alt={game.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/90 via-transparent to-black/20" />
        <span className={`absolute left-3 top-3 rounded-md border px-2 py-1 text-[9px] font-black uppercase tracking-wider backdrop-blur-md ${statusColor}`}>{statusLabel}</span>
        <span className={`absolute right-3 top-3 rounded-md px-2 py-1 text-[9px] font-black uppercase tracking-wider backdrop-blur-md ${game.access === "premium" ? "rating-premium" : "rating-free"}`}>{game.access === "premium" ? "Premium" : "Free"}</span>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <h3 className="text-lg font-black uppercase leading-tight text-white drop-shadow-lg">{game.title}</h3>
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-cyan-200/40 bg-black/55 text-lg text-cyan-100 transition group-hover:border-pink-300 group-hover:text-pink-200">↗</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-2 text-xs leading-5 text-slate-300">{game.shortDescription}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {game.ratings.slice(0, 2).map((rating) => <span key={rating} className={`category-badge ${rating === "humor" ? "rating-humor" : rating === "violence" ? "rating-violence" : rating === "dark" ? "rating-dark" : "rating-explicit"}`}>{rating}</span>)}
        </div>
      </div>
    </Link>
  );
}
