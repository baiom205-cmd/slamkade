import Image from "next/image";
import Link from "next/link";
import type { Game } from "@/data/games";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/play/${game.slug}`}
      className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-2 transition-colors hover:border-neon-pink focus-visible:border-neon-cyan focus-visible:outline-none md:flex-col md:items-stretch md:gap-0 md:p-1.5"
    >
      <div className="relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg sm:w-28 md:w-full">
        <Image
          src={game.cover || "/placeholder.svg"}
          alt={`Copertina di ${game.title}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 45vw, 112px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 md:flex-row md:items-center md:justify-between md:gap-2 md:px-1.5 md:py-2.5">
        <h3 className="w-full truncate text-sm font-bold uppercase tracking-wide text-foreground md:w-auto">
          {game.title}
        </h3>
        <span className="play-pill self-end rounded-md px-2.5 py-0.5 text-xs font-bold uppercase text-foreground md:self-auto">
          {game.status === "playable" ? "Gioca" : "Presto"}
        </span>
      </div>
    </Link>
  );
}
