import Link from "next/link";
import Image from "next/image";
import { Game } from "@/data/games";

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const statusLabel = game.status === "prototype" ? "PROTOTIPO" : game.status === "coming-soon" ? "COMING SOON" : "LIVE";
  const statusColor = game.status === "live" ? "game-status-live" : game.status === "prototype" ? "game-status-prototype" : "game-status-soon";

  return (
    <Link href={`/games/${game.slug}`} className="game-card group">
      <div className="game-cover">
        <Image
          src={game.coverImage}
          alt={`Copertina di ${game.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className={`game-status ${statusColor}`}>{statusLabel}</span>
        <span className={`game-access ${game.access === "premium" ? "game-access-premium" : "game-access-free"}`}>
          {game.access === "premium" ? "PREMIUM" : "FREE"}
        </span>
        <div className="game-cover-fade" />
      </div>
      <div className="game-card-copy">
        <div className="flex items-start justify-between gap-3">
          <h3>{game.title}</h3>
          <span className="game-card-arrow" aria-hidden="true">↗</span>
        </div>
        <p>{game.shortDescription}</p>
        <div className="game-tags">
          {game.ratings.slice(0, 2).map((rating) => <span key={rating}>{rating}</span>)}
        </div>
      </div>
    </Link>
  );
}
