export type CategorySlug =
  | "classic-arcade"
  | "black-humor"
  | "violence"
  | "after-dark"
  | "chaos"
  | "no-morals";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  {
    slug: "classic-arcade",
    name: "CLASSIC ARCADE",
    description: "Azione arcade pura, sfide di riflessi e gameplay senza fronzoli.",
    icon: "arcade",
    color: "from-yellow-500 to-orange-600",
  },
  {
    slug: "black-humor",
    name: "BLACK HUMOR",
    description: "Comicità nera, situazioni assurde e battute politicamente scorrette.",
    icon: "skull",
    color: "from-purple-600 to-red-700",
  },
  {
    slug: "violence",
    name: "VIOLENCE",
    description: "Distruzione esagerata, sangue finto e caos totale. Divertimento estremo.",
    icon: "impact",
    color: "from-red-600 to-red-900",
  },
  {
    slug: "after-dark",
    name: "AFTER DARK",
    description: "Temi maturi, contenuti allusivi e atmosfere notturne. Solo per adulti.",
    icon: "after-dark",
    color: "from-indigo-700 to-purple-900",
  },
  {
    slug: "chaos",
    name: "CHAOS",
    description: "Sistemi imprevedibili, follia emergente e anarchia controllata.",
    icon: "chaos",
    color: "from-cyan-500 to-blue-700",
  },
  {
    slug: "no-morals",
    name: "NO MORALS",
    description: "Nessun eroe, nessuna lezione, nessuna morale. Solo gameplay senza filtri.",
    icon: "no-morals",
    color: "from-orange-600 to-rose-700",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
