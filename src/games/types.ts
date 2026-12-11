import type { ComponentType } from "react";

/** Physical action buttons available on the cabinet. Games pick which ones they use. */
export type ButtonId = "a" | "b" | "c";

/** Live controller state shared by touch controls, keyboard and the running game. */
export interface InputState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  a: boolean;
  b: boolean;
  c: boolean;
}

export function createInputState(): InputState {
  return { up: false, down: false, left: false, right: false, a: false, b: false, c: false };
}

/**
 * Contract every game module must implement.
 * The player shell owns coins, credits, pause, audio and fullscreen;
 * the game only reads `input` and reports score / game over.
 */
export interface GameProps {
  input: { readonly current: InputState };
  /** 0 = attract mode (demo, no player). Incremented each time a new run starts. */
  runId: number;
  paused: boolean;
  muted: boolean;
  onScore: (score: number) => void;
  onGameOver: (finalScore: number) => void;
}

export type GameComponent = ComponentType<GameProps>;
