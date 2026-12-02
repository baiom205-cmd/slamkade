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
    description: "Score-chasing, high-intensity pure arcade action. No fluff, just skill.",
    icon: "🕹️",
    color: "from-yellow-500 to-orange-600",
  },
  {
    slug: "black-humor",
    name: "BLACK HUMOR",
    description: "Dark comedy, absurd situations and jokes that would never pass a corporate filter.",
    icon: "💀",
    color: "from-purple-600 to-red-700",
  },
  {
    slug: "violence",
    name: "VIOLENCE",
    description: "Cartoonish, over-the-top destruction. Blood, guts and mayhem — all in good (bad) fun.",
    icon: "💥",
    color: "from-red-600 to-red-900",
  },
  {
    slug: "after-dark",
    name: "AFTER DARK",
    description: "Mature themes, suggestive content and late-night vibes. For adults only.",
    icon: "🌙",
    color: "from-indigo-700 to-purple-900",
  },
  {
    slug: "chaos",
    name: "CHAOS",
    description: "Unpredictable systems, emergent madness and pure controlled anarchy.",
    icon: "🌀",
    color: "from-cyan-500 to-blue-700",
  },
  {
    slug: "no-morals",
    name: "NO MORALS",
    description: "No heroes, no lessons, no moral high ground. Just pure unfiltered gameplay.",
    icon: "🔥",
    color: "from-orange-600 to-rose-700",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
