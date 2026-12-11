"use client";

import { useState } from "react";
import { categories, type CategorySlug } from "@/data/categories";
import type { Game } from "@/data/games";
import { GameGrid } from "@/components/games/game-grid";
import { CategoryIcon } from "./category-icon";
import { cn } from "@/lib/cn";

type Filter = CategorySlug | "tutti";

const filters: { slug: Filter; name: string }[] = [{ slug: "tutti", name: "Tutti" }, ...categories];

export function GameBrowser({ games }: { games: Game[] }) {
  const [active, setActive] = useState<Filter>("tutti");
  const visible = active === "tutti" ? games : games.filter((g) => g.category === active);

  return (
    <section aria-labelledby="games-heading" className="flex min-w-0 flex-col gap-4">
      <h2 id="games-heading" className="sr-only">
        Giochi
      </h2>
      <div role="group" aria-label="Filtra per categoria" className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 md:mx-0 md:flex-wrap md:px-0">
        {filters.map((f) => {
          const selected = active === f.slug;
          return (
            <button
              key={f.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(f.slug)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
                selected
                  ? "border-neon-pink bg-neon-pink/15 text-foreground shadow-[0_0_10px_rgb(255_62_165/0.45)]"
                  : "border-border bg-surface text-foreground hover:border-neon-cyan",
              )}
            >
              <CategoryIcon slug={f.slug} />
              {f.name}
            </button>
          );
        })}
      </div>
      <GameGrid games={visible} />
    </section>
  );
}
