import Link from "next/link";
import { Coins, Trophy } from "lucide-react";
import { arcadeStats, formatScore, worldRecords } from "@/data/leaderboard";

export function WorldRecords() {
  const top = worldRecords.slice(0, 3);

  return (
    <section aria-labelledby="records-heading" className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id="records-heading" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-arcade-yellow">
          <Trophy className="size-4" aria-hidden="true" />
          Record mondiali
        </h2>
        <Link href="/classifica" className="text-xs font-semibold uppercase text-muted hover:text-neon-cyan">
          Tutti
        </Link>
      </div>
      <ol className="mt-3 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-x-6 lg:flex-col lg:gap-x-0">
        {top.map((entry, i) => (
          <li key={entry.player} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <span className="font-bold text-arcade-yellow">{i + 1}.</span>
              <span className="font-semibold uppercase text-foreground">{entry.player}</span>
            </span>
            <span className="font-pixel text-[10px] text-arcade-yellow">{formatScore(entry.score)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CoinsCard() {
  return (
    <section aria-label="Gettoni inseriti oggi" className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
      <Coins className="size-8 shrink-0 text-arcade-yellow" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase text-muted">Gettoni inseriti oggi</span>
        <span className="font-pixel text-base text-foreground">{formatScore(arcadeStats.coinsInsertedToday)}</span>
      </div>
    </section>
  );
}
