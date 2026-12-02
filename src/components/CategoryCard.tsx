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
      className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-card px-3 py-5 text-center transition-all hover:border-red hover:shadow-lg hover:shadow-red/20 hover:-translate-y-1"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 transition group-hover:opacity-25`}
      />
      <div className="relative z-10">
        <div className="mb-2 text-3xl">{iconMap[category.slug] || "🎮"}</div>
        <h3 className="text-xs font-black uppercase tracking-wider text-white group-hover:text-yellow-400 transition">
          {category.name}
        </h3>
        <p className="mt-1 text-[10px] leading-tight text-muted line-clamp-2">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
