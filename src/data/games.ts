import type { CategorySlug } from "./categories";
import type { ButtonId } from "@/games/types";

export type CabinetOrientation = "portrait" | "landscape";
export type ArcadeButtonColor = "red" | "yellow" | "blue";

export interface ActionButtonConfig {
  id: ButtonId;
  label: string;
  sublabel: string;
  color: ArcadeButtonColor;
}

export interface Game {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: CategorySlug;
  cover: string;
  /** Screen shape of the game: portrait uses a vertical cabinet, landscape a wide one. */
  orientation: CabinetOrientation;
  controls: ActionButtonConfig[];
  /** "playable" requires an entry in src/games/registry.ts */
  status: "playable" | "coming-soon";
  hiScore: number;
  featured?: boolean;
  addedAt: string;
}

export const games: Game[] = [
  {
    slug: "space-blaster",
    title: "Space Blaster",
    tagline: "Sparatutto spaziale",
    description:
      "Le flotte aliene scendono in formazione. Muovi la tua astronave, spara a raffica e usa la bomba quando la situazione si fa disperata.",
    category: "sparatutto",
    cover: "/games/space-blaster.png",
    orientation: "portrait",
    controls: [
      { id: "a", label: "Fuoco", sublabel: "Fire", color: "red" },
      { id: "b", label: "Bomba", sublabel: "Bomb", color: "yellow" },
    ],
    status: "playable",
    hiScore: 999990,
    featured: true,
    addedAt: "2026-11-20",
  },
  {
    slug: "turbo-outrun",
    title: "Turbo Outrun",
    tagline: "Corse arcade",
    description: "Strada costiera, palme e una spider rossa. Supera i checkpoint prima che scada il tempo.",
    category: "corse",
    cover: "/games/turbo-outrun.png",
    orientation: "landscape",
    controls: [
      { id: "a", label: "Accelera", sublabel: "Gas", color: "red" },
      { id: "b", label: "Freno", sublabel: "Brake", color: "blue" },
    ],
    status: "coming-soon",
    hiScore: 870500,
    addedAt: "2026-11-25",
  },
  {
    slug: "ninja-street",
    title: "Ninja Street",
    tagline: "Picchiaduro a scorrimento",
    description: "Ripulisci le strade dai teppisti a colpi di calci volanti e tecniche speciali.",
    category: "picchiaduro",
    cover: "/games/ninja-street.png",
    orientation: "landscape",
    controls: [
      { id: "a", label: "Attacco", sublabel: "Attack", color: "red" },
      { id: "b", label: "Salta", sublabel: "Jump", color: "yellow" },
      { id: "c", label: "Speciale", sublabel: "Special", color: "blue" },
    ],
    status: "coming-soon",
    hiScore: 999990,
    addedAt: "2026-11-28",
  },
  {
    slug: "pixel-maze",
    title: "Pixel Maze",
    tagline: "Labirinto arcade",
    description: "Mangia tutti i puntini del labirinto evitando i fantasmi. Classico intramontabile.",
    category: "puzzle",
    cover: "/games/pixel-maze.png",
    orientation: "portrait",
    controls: [{ id: "a", label: "Turbo", sublabel: "Boost", color: "red" }],
    status: "coming-soon",
    hiScore: 654320,
    addedAt: "2026-12-01",
  },
  {
    slug: "galaxy-command",
    title: "Galaxy Command",
    tagline: "Battaglia spaziale",
    description: "Comanda l'ultima nave della flotta tra pianeti e campi di asteroidi.",
    category: "sparatutto",
    cover: "/games/galaxy-command.png",
    orientation: "portrait",
    controls: [
      { id: "a", label: "Fuoco", sublabel: "Fire", color: "red" },
      { id: "b", label: "Scudo", sublabel: "Shield", color: "blue" },
    ],
    status: "coming-soon",
    hiScore: 745000,
    addedAt: "2026-12-04",
  },
  {
    slug: "kung-fu-hero",
    title: "Kung-Fu Hero",
    tagline: "Arti marziali",
    description: "Sali i piani del tempio sconfiggendo i maestri di ogni stile.",
    category: "picchiaduro",
    cover: "/games/kung-fu-hero.png",
    orientation: "landscape",
    controls: [
      { id: "a", label: "Pugno", sublabel: "Punch", color: "red" },
      { id: "b", label: "Calcio", sublabel: "Kick", color: "yellow" },
    ],
    status: "coming-soon",
    hiScore: 812400,
    addedAt: "2026-12-08",
  },
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getFeaturedGame(): Game {
  return games.find((g) => g.featured && g.status === "playable") ?? games[0];
}

export function searchGames(query: string): Game[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return games.filter(
    (g) =>
      g.title.toLowerCase().includes(q) ||
      g.tagline.toLowerCase().includes(q) ||
      g.category.includes(q),
  );
}
