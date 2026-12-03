import type { GameEngine } from "@/data/games";
import type { GameProgressBridge } from "@/games/sdk/persistence";

export interface GameRuntimeInfo {
  slug: string;
  title: string;
  engine: GameEngine;
  saveFormatVersion: number;
}

/** Props supplied by the SlamKade shell to every isolated game module. */
export interface GameRuntimeProps {
  game: GameRuntimeInfo;
  bridge: GameProgressBridge;
  onExit?: () => void;
}
