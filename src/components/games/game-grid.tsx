import type { Game } from "@/data/games";
import { GameCard } from "./game-card";

export function GameGrid({ games }: { games: Game[] }) {
  if (games.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">
        Nessun gioco trovato. Nuovi cabinati in arrivo!
      </p>
    );
  }

  return (
    <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {games.map((game) => (
        <li key={game.slug}>
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  );
}
