import Link from "next/link";
import Image from "next/image";
import { Game } from "@/data/games";

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const statusLabel =
    game.status === "prototype"
      ? "PROTOTIPO"
      : game.status === "coming-soon"
        ? "COMING SOON"
        : "LIVE";

  const statusColor =
    game.status === "live"
      ? "bg-green-600"
      : game.status === "prototype"
        ? "bg-orange-600"
        : "bg-purple-700";

  return (
    <Link
      href={`/games/${game.slug}`}
      className="game-card group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={game.coverImage}
          alt={game.title}
          fill
          className="object-cover object-center transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <span
          className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${statusColor}`}
        >
          {statusLabel}
        </span>

        <span
          className={`absolute right-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
            game.access === "premium" ? "rating-premium" : "rating-free"
          }`}
        >
          {game.access === "premium" ? "PREMIUM" : "FREE"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="text-base font-black uppercase tracking-wide text-white group-hover:text-yellow-400 transition">
          {game.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted">{game.shortDescription}</p>

        <div className="mt-auto flex flex-wrap gap-1 pt-3">
          {game.ratings.slice(0, 2).map((r) => (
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
      </div>
    </Link>
  );
}
