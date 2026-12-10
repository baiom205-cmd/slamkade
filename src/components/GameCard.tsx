import Link from "next/link";
import Image from "next/image";
import { Game } from "@/data/games";

interface GameCardProps { game: Game; }

export default function GameCard({ game }: GameCardProps) {
  const statusLabel = game.status === "prototype" ? "In sviluppo" : game.status === "coming-soon" ? "In arrivo" : "Disponibile";
  const statusColor = game.status === "live" ? "bg-emerald-400/15 text-emerald-200" : game.status === "prototype" ? "bg-orange-400/15 text-orange-200" : "bg-violet-400/15 text-violet-200";
  const categoryName = game.categories[0]?.replaceAll("-", " ") ?? "Arcade";

  return (
    <Link href={`/games/${game.slug}`} className="game-card group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-[#11182b] shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
        <Image src={game.coverImage} alt={game.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/95 via-transparent to-black/10" />
        <span className={`absolute left-2 top-2 rounded-md px-2 py-1 text-[8px] font-black uppercase tracking-wider backdrop-blur-md ${statusColor}`}>{statusLabel}</span>
        {game.access === "premium" && <span className="absolute right-2 top-2 rounded-md bg-yellow-300/90 px-2 py-1 text-[8px] font-black uppercase tracking-wider text-slate-950">Premium</span>}
        <div className="absolute bottom-2 left-3 right-3">
          <h3 className="truncate text-sm font-black uppercase leading-tight text-white drop-shadow-lg">{game.title}</h3>
          <p className="mt-0.5 truncate text-[10px] capitalize text-slate-300">{categoryName}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-[10px] text-slate-400">{game.shortDescription}</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-cyan-200/80">{game.access === "premium" ? "Accesso premium" : "Gioco gratuito"} · SlamKade arcade</p>
        </div>
        <span className="shrink-0 rounded-lg border border-pink-300/60 bg-pink-500 px-3 py-2 text-[9px] font-black uppercase text-white shadow-[0_0_12px_rgba(255,59,189,.25)] transition group-hover:bg-fuchsia-400">{game.status === "live" ? "Gioca" : game.status === "coming-soon" ? "Presto" : "Scopri"}</span>
      </div>
    </Link>
  );
}
