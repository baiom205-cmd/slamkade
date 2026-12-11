import dynamic from "next/dynamic";
import type { GameComponent } from "./types";

/**
 * Maps a game slug (see src/data/games.ts) to its lazily loaded implementation.
 * To add a new game: create src/games/<slug>/<slug>.tsx implementing GameProps,
 * register it here, and set `status: "playable"` in the catalog entry.
 */
export const gameRegistry: Partial<Record<string, GameComponent>> = {
  "space-blaster": dynamic(() => import("./space-blaster/space-blaster")),
};
