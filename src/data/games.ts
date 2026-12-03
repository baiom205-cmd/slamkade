import { CategorySlug } from "./categories";

export type ContentRating =
  | "humor"
  | "violence"
  | "dark"
  | "suggestive"
  | "explicit";

export type AccessType = "free" | "premium";

/** Runtime planned for each title. Phaser is loaded only by games that need it. */
export type GameEngine = "phaser" | "react";

export interface Game {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  categories: CategorySlug[];
  ratings: ContentRating[];
  access: AccessType;
  status: "prototype" | "coming-soon" | "live";
  engine: GameEngine;
  saveFormatVersion: number;
  coverImage: string;
  coverGradient: string;
  featured?: boolean;
  popularity?: number;
  releaseDate?: string;
  tags: string[];
}

export const games: Game[] = [
  {
    id: "bad-city",
    slug: "bad-city",
    title: "BAD CITY",
    shortDescription: "Una città che ti odia. Sopravvivi alle strade e infrangi ogni regola.",
    description:
      "Benvenuto a Bad City: una metropoli al neon dove ogni angolo nasconde un guaio. Gameplay arcade, umorismo nero, azione esagerata e zero bussola morale. Fai il punteggio più alto e non fidarti mai del sindaco.",
    categories: ["classic-arcade", "black-humor", "violence"],
    ratings: ["humor", "violence"],
    access: "free",
    status: "prototype",
    engine: "phaser",
    saveFormatVersion: 1,
    coverImage: "/covers/bad-city.jpg",
    coverGradient: "from-red-900 via-orange-800 to-yellow-700",
    featured: true,
    tags: ["arcade", "action", "score-attack"],
  },
  {
    id: "office-hell",
    slug: "office-hell",
    title: "OFFICE HELL",
    shortDescription: "Scelte interattive e satira nell’incubo aziendale definitivo.",
    description:
      "Sei un quadro sacrificabile in un’azienda alimentata da caffè, passivo-aggressività e obiettivi trimestrali. Fai le tue scelte, affrontane le conseguenze e prova a scalare la gerarchia o a darle fuoco. Una satira interattiva del lavoro moderno.",
    categories: ["black-humor", "no-morals"],
    ratings: ["humor", "dark"],
    access: "free",
    status: "prototype",
    engine: "react",
    saveFormatVersion: 1,
    coverImage: "/covers/office-hell.svg",
    coverGradient: "from-slate-800 via-gray-700 to-zinc-600",
    featured: true,
    tags: ["interactive", "satire", "choices"],
  },
  {
    id: "after-hours",
    slug: "after-hours",
    title: "AFTER HOURS",
    shortDescription: "Visual novel per adulti. Notti lunghe, pessime decisioni e incontri inattesi.",
    description:
      "Una visual novel dai temi maturi, ambientata quando le luci degli uffici si spengono. Storie a bivi, personaggi adulti e situazioni notturne. Gli eventuali contenuti espliciti resteranno disattivati fino alla verifica dell’età.",
    categories: ["after-dark"],
    ratings: ["suggestive", "dark"],
    access: "premium",
    status: "coming-soon",
    engine: "react",
    saveFormatVersion: 1,
    coverImage: "/covers/after-hours.svg",
    coverGradient: "from-purple-900 via-indigo-900 to-slate-900",
    tags: ["visual-novel", "adult", "story"],
  },
  {
    id: "chaos-driver",
    slug: "chaos-driver",
    title: "CHAOS DRIVER",
    shortDescription: "Guida arcade fuori controllo. Le regole sono facoltative.",
    description:
      "Guida come se la città stesse per finire. Accumula punti, crea il massimo caos e affronta le conseguenze. Corse arcade, fisica imprevedibile e adrenalina pura.",
    categories: ["classic-arcade", "chaos", "violence"],
    ratings: ["violence", "humor"],
    access: "free",
    status: "prototype",
    engine: "phaser",
    saveFormatVersion: 1,
    coverImage: "/covers/chaos-driver.jpg",
    coverGradient: "from-cyan-800 via-blue-700 to-indigo-800",
    featured: true,
    tags: ["driving", "arcade", "chaos"],
  },
  {
    id: "last-survivor",
    slug: "last-survivor",
    title: "LAST SURVIVOR",
    shortDescription: "Survival rétro. Una vita, una notte infinita, nessuna seconda possibilità.",
    description:
      "Un survival rétro spietato. Cerca risorse, costruisci, combatti e cerca di non diventare un altro nome nell’oscurità. La tensione arcade incontra le meccaniche survival moderne.",
    categories: ["classic-arcade", "violence", "no-morals"],
    ratings: ["violence", "dark"],
    access: "free",
    status: "prototype",
    engine: "phaser",
    saveFormatVersion: 1,
    coverImage: "/covers/last-survivor.svg",
    coverGradient: "from-green-950 via-emerald-900 to-black",
    tags: ["survival", "retro", "horror"],
  },
  {
    id: "dirty-business",
    slug: "dirty-business",
    title: "DIRTY BUSINESS",
    shortDescription: "Gestisci un impero senza scrupoli. Il profitto è l’unico punteggio che conta.",
    description:
      "Costruisci, espandi e sfrutta in questo gestionale satirico. Assumi le persone peggiori, taglia ogni costo e guarda arrivare i profitti. Una parodia del capitalismo senza qualità da riscattare: è proprio questo il punto.",
    categories: ["black-humor", "no-morals", "chaos"],
    ratings: ["humor", "dark"],
    access: "premium",
    status: "coming-soon",
    engine: "react",
    saveFormatVersion: 1,
    coverImage: "/covers/dirty-business.svg",
    coverGradient: "from-amber-900 via-yellow-800 to-orange-700",
    tags: ["strategy", "management", "satire"],
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getFeaturedGames(): Game[] {
  return games.filter((g) => g.featured).sort((a, b) => (b.popularity ?? -1) - (a.popularity ?? -1));
}

export function getGamesByCategory(category: CategorySlug): Game[] {
  return games.filter((g) => g.categories.includes(category));
}

export function getPopularGames(limit = 6): Game[] {
  return [...games].sort((a, b) => (b.popularity ?? -1) - (a.popularity ?? -1)).slice(0, limit);
}

export function getNewestGames(limit = 6): Game[] {
  return [...games]
    .sort((a, b) => new Date(b.releaseDate ?? 0).getTime() - new Date(a.releaseDate ?? 0).getTime())
    .slice(0, limit);
}
