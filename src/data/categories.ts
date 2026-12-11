export type CategorySlug = "sparatutto" | "picchiaduro" | "corse" | "platform" | "puzzle";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export const categories: Category[] = [
  {
    slug: "sparatutto",
    name: "Sparatutto",
    description: "Astronavi, invasori e raffiche di laser. Il genere che ha acceso le sale giochi.",
  },
  {
    slug: "picchiaduro",
    name: "Picchiaduro",
    description: "Calci volanti, combo e risse di strada. Pugni pixelati a volontà.",
  },
  {
    slug: "corse",
    name: "Corse",
    description: "Strade costiere, palme e motori rombanti. Pedale a tavoletta.",
  },
  {
    slug: "platform",
    name: "Platform",
    description: "Salti millimetrici, piattaforme e segreti nascosti in ogni livello.",
  },
  {
    slug: "puzzle",
    name: "Puzzle",
    description: "Labirinti, blocchi e rompicapi per allenare riflessi e cervello.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function isCategorySlug(value: string | undefined | null): value is CategorySlug {
  return categories.some((c) => c.slug === value);
}
