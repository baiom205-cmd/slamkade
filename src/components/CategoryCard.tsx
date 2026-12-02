import Link from "next/link";
import { Category } from "@/data/categories";

interface CategoryCardProps {
  category: Category;
}

const iconMap: Record<string, string> = {
  "classic-arcade": "👾",
  "black-humor": "💀",
  violence: "💥",
  "after-dark": "💋",
  chaos: "🌀",
  "no-morals": "☢️",
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900/80 px-3 py-4 text-center transition-all hover:border-red hover:shadow-lg hover:shadow-red/20"
    >
      <div className="relative z-10">
        <div className="mb-2 text-3xl">{iconMap[category.slug] || "🎮"}</div>
        <h3 className="text-[11px] font-black uppercase tracking-wider text-white">
          {category.name}
        </h3>
        <p className="mt-1 text-[10px] leading-tight text-gray-400 line-clamp-2">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
