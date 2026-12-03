import type { ComponentType } from "react";
import type { GameRuntimeProps } from "@/games/types";

export type GameRuntimeModule = { default: ComponentType<GameRuntimeProps> };
export type GameRuntimeLoader = () => Promise<GameRuntimeModule>;

/**
 * Registry of isolated game modules. Each title is lazy-loaded only when its
 * detail page opens, so game engines do not inflate the main portal bundle.
 */
export const gameRuntimeLoaders: Partial<Record<string, GameRuntimeLoader>> = {
  "bad-city": () => import("@/games/modules/bad-city/Game"),
};
