import Link from "next/link";
import Image from "next/image";
import { Game } from "@/data/games";

interface GameCardProps { game: Game; }

export default function GameCard({ game }: GameCardProps) {
  const statusLabel = game.status === "prototype" ? "In sviluppo" : game.status === "coming-soon" ? "In arrivo" : "Disponibile";
  const statusColor = game.status === "live" ? "bg-emerald-400/20 text-emerald-200" : game.status === "prototype" ? "bg-orange-400/20 text-orange-200" : "bg-violet-400/25 text-violet-200";
  const categoryName = game.categories[0]?.replaceAll("-", " ") ?? "Arcade";

  return (
    <Link href={`/games/${game.slug}`} className="game-card group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-[#11182b] shadow-lg">
      <div className="arcade-game-art relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image src={game.coverImage} alt={game.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/95 via-[#080b18]/5 to-black/10" />
        <span className={`absolute left-2 top-2 rounded-md px-2 py-1 text-[8px] font-black uppercase tracking-wider backdrop-blur-md ${statusColor}`}>{statusLabel}</span>
        {game.access === "premium" && <span className="absolute right-2 top-2 rounded-md bg-yellow-300 px-2 py-1 text-[8px] font-black uppercase tracking-wider text-slate-950 shadow-lg">Premium</span>}
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-black uppercase leading-tight text-white drop-shadow-lg">{game.title}</h3>
            <p className="mt-0.5 truncate text-[9px] font-semibold capitalize text-slate-200">{categoryName}</p>
          </div>
          <span className="shrink-0 rounded-lg border border-pink-200/70 bg-gradient-to-r from-pink-500 to-fuchsia-500 px-3 py-2 text-[9px] font-black uppercase text-white shadow-[0_0_14px_rgba(255,59,189,.35)] transition group-hover:brightness-110">{game.status === "live" ? "Gioca" : "Gioca"}</span>
        </div>
      </div>
      <div className="flex min-h-[34px] items-center justify-between gap-2 border-t border-white/[.06] px-3 py-2">
        <p className="min-w-0 truncate text-[9px] text-slate-400">{game.shortDescription}</p>
        <span className="shrink-0 text-[8px] font-bold uppercase tracking-wide text-cyan-200/80">{game.access === "premium" ? "Premium" : "Gratis"}</span>
      </div>
    </Link>
  );
}
