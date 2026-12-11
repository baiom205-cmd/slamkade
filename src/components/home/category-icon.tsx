import { CarFront, Ghost, PersonStanding, Puzzle, Rocket, Swords, type LucideIcon } from "lucide-react";
import type { CategorySlug } from "@/data/categories";

const icons: Record<CategorySlug | "tutti", LucideIcon> = {
  tutti: Ghost,
  sparatutto: Rocket,
  picchiaduro: Swords,
  corse: CarFront,
  platform: PersonStanding,
  puzzle: Puzzle,
};

const tints: Record<CategorySlug | "tutti", string> = {
  tutti: "text-neon-pink",
  sparatutto: "text-neon-cyan",
  picchiaduro: "text-arcade-yellow",
  corse: "text-arcade-red",
  platform: "text-arcade-yellow",
  puzzle: "text-neon-cyan",
};

export function CategoryIcon({ slug, className }: { slug: CategorySlug | "tutti"; className?: string }) {
  const Icon = icons[slug];
  return <Icon className={`${tints[slug]} ${className ?? "size-4"}`} aria-hidden="true" />;
}
