import type { GameGenreSlug } from "./games";

export interface GameGenre {
  slug: GameGenreSlug;
  name: string;
  icon: string;
}

export const genres: GameGenre[] = [
  { slug: "shoot-em-up", name: "Shoot 'Em Up", icon: "🚀" },
  { slug: "platform", name: "Platform", icon: "🏃" },
  { slug: "beat-em-up", name: "Picchiaduro", icon: "🥊" },
  { slug: "racing", name: "Corse", icon: "🏎️" },
  { slug: "puzzle", name: "Puzzle", icon: "🧩" },
  { slug: "retro-classics", name: "Retro Classici", icon: "👾" },
  { slug: "spicy", name: "Spicy", icon: "🌶️" },
  { slug: "banned", name: "Banned", icon: "🚫" },
];
