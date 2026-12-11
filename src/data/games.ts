import type { CategorySlug } from "./categories";

export type ContentRating = "humor" | "violence" | "dark" | "suggestive" | "explicit";
export type AccessType = "free" | "premium";
export type GameStatus = "prototype" | "coming-soon" | "live";
export type GameGenreSlug = "shoot-em-up" | "platform" | "beat-em-up" | "racing" | "puzzle" | "retro-classics" | "spicy" | "banned";

/**
 * One entry in this registry powers the homepage, catalog, category pages,
 * search results and the individual game page.
 *
 * To publish a browser game, add its files to public/games/<slug>/ and set
 * status: "live" plus playUrl: "/games/<slug>/index.html".
 */
export interface Game {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  categories: CategorySlug[];
  /** Arcade gameplay genres, separate from content/category classifications. */
  genres: GameGenreSlug[];
  ratings: ContentRating[];
  access: AccessType;
  status: GameStatus;
  coverImage: string;
  coverGradient: string;
  /** Show this game in the homepage featured shelf. */
  featured?: boolean;
  /** Optional path to the game's standalone HTML5 entry point. */
  playUrl?: string;
  /** Higher values appear first in popularity-based shelves. */
  popularity: number;
  releaseDate: string;
  tags: string[];
}

export const games: Game[] = [
  {
    id: "bad-city",
    slug: "bad-city",
    title: "BAD CITY",
    shortDescription: "Arcade mayhem in a city that hates you. Survive the streets, break the rules.",
    description:
      "Welcome to Bad City — a neon-soaked, crime-ridden playground where every corner hides a new way to die (or make someone else die first). Classic arcade gameplay with black humor, over-the-top violence and zero moral compass. Score high, look good doing it, and never trust the mayor.",
    categories: ["classic-arcade", "black-humor", "violence"],
    genres: ["beat-em-up", "retro-classics"],
    ratings: ["humor", "violence"],
    access: "free",
    status: "prototype",
    coverImage: "/covers/bad-city.svg",
    coverGradient: "from-red-900 via-orange-800 to-yellow-700",
    featured: true,
    popularity: 98,
    releaseDate: "2026-01-15",
    tags: ["arcade", "action", "score-attack"],
  },
  {
    id: "office-hell",
    slug: "office-hell",
    title: "OFFICE HELL",
    shortDescription: "Satirical interactive choices in the ultimate corporate nightmare.",
    description:
      "You are a disposable middle-manager in a company that runs on caffeine, passive aggression and quarterly targets. Make choices. Suffer consequences. Climb the ladder or burn it down. A darkly comic interactive experience about modern work.",
    categories: ["black-humor", "no-morals"],
    genres: ["puzzle"],
    ratings: ["humor", "dark"],
    access: "free",
    status: "prototype",
    coverImage: "/covers/office-hell.svg",
    coverGradient: "from-slate-800 via-gray-700 to-zinc-600",
    featured: true,
    popularity: 87,
    releaseDate: "2026-02-01",
    tags: ["interactive", "satire", "choices"],
  },
  {
    id: "after-hours",
    slug: "after-hours",
    title: "AFTER HOURS",
    shortDescription: "Adult visual novel. Late nights, bad decisions, interesting company.",
    description:
      "A mature visual novel about the things that happen after the office lights go out. Branching stories, adult characters and situations. Explicit content will be gated behind age verification in future versions.",
    categories: ["after-dark"],
    genres: ["puzzle", "spicy"],
    ratings: ["suggestive", "dark"],
    access: "premium",
    status: "coming-soon",
    coverImage: "/covers/after-hours.svg",
    coverGradient: "from-purple-900 via-indigo-900 to-slate-900",
    popularity: 76,
    releaseDate: "2026-04-01",
    tags: ["visual-novel", "adult", "story"],
  },
  {
    id: "chaos-driver",
    slug: "chaos-driver",
    title: "CHAOS DRIVER",
    shortDescription: "Arcade driving at its most unhinged. Rules optional.",
    description:
      "Drive like the city is ending. Collect points, cause maximum chaos, avoid (or embrace) the consequences. Pure arcade driving with physics that make no sense and a soundtrack that punches you in the face.",
    categories: ["classic-arcade", "chaos", "violence"],
    genres: ["racing"],
    ratings: ["violence", "humor"],
    access: "free",
    status: "prototype",
    coverImage: "/covers/chaos-driver.svg",
    coverGradient: "from-cyan-800 via-blue-700 to-indigo-800",
    featured: true,
    popularity: 91,
    releaseDate: "2026-01-28",
    tags: ["driving", "arcade", "chaos"],
  },
  {
    id: "last-survivor",
    slug: "last-survivor",
    title: "LAST SURVIVOR",
    shortDescription: "Retro survival. One life. Endless night. No second chances.",
    description:
      "A brutal retro survival experience. Scavenge, craft, fight and try not to become just another body in the dark. Classic arcade tension meets modern survival systems.",
    categories: ["classic-arcade", "violence", "no-morals"],
    genres: ["platform", "retro-classics"],
    ratings: ["violence", "dark"],
    access: "free",
    status: "prototype",
    coverImage: "/covers/last-survivor.svg",
    coverGradient: "from-green-950 via-emerald-900 to-black",
    popularity: 84,
    releaseDate: "2026-03-10",
    tags: ["survival", "retro", "horror"],
  },
  {
    id: "dirty-business",
    slug: "dirty-business",
    title: "DIRTY BUSINESS",
    shortDescription: "Run a morally bankrupt empire. Profit is the only score that matters.",
    description:
      "Build, expand and exploit in this ironic management strategy game. Hire the worst people, cut every corner and watch the money roll in. A satirical take on capitalism with zero redeeming qualities — and that's the point.",
    categories: ["black-humor", "no-morals", "chaos"],
    genres: ["puzzle"],
    ratings: ["humor", "dark"],
    access: "premium",
    status: "coming-soon",
    coverImage: "/covers/dirty-business.svg",
    coverGradient: "from-amber-900 via-yellow-800 to-orange-700",
    popularity: 72,
    releaseDate: "2026-05-01",
    tags: ["strategy", "management", "satire"],
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export function getFeaturedGames(limit = 6): Game[] {
  return games
    .filter((game) => game.featured)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function getGamesByCategory(category: CategorySlug): Game[] {
  return games.filter((game) => game.categories.includes(category));
}

export function getPopularGames(limit = 6): Game[] {
  return [...games].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function getNewestGames(limit = 6): Game[] {
  return [...games]
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
    .slice(0, limit);
}

export function getComingSoonGames(limit = 6): Game[] {
  return games
    .filter((game) => game.status === "coming-soon")
    .sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime())
    .slice(0, limit);
}

export function getPlayableGames(limit = 6): Game[] {
  return games
    .filter((game) => game.status === "live" && Boolean(game.playUrl))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}
