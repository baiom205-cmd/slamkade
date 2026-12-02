import Link from "next/link";
import { Category } from "@/data/categories";

interface CategoryCardProps {
  category: Category;
}

const iconMap: Record<string, string> = {
  "classic-arcade": "🕹️",
  "black-humor": "💀",
  violence: "💥",
  "after-dark": "🌙",
  chaos: "🌀",
  "no-morals": "🔥",
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all hover:border-red hover:shadow-lg hover:shadow-red/20 hover:-translate-y-1"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 transition group-hover:opacity-25`}
      />
      <div className="relative flex flex-col h-full">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-black/40 text-3xl border border-white/10">
          {iconMap[category.slug] || "🎮"}
        </div>
        <h3 className="text-sm font-black uppercase tracking-wider text-white group-hover:text-yellow-400 transition">
          {category.name}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted line-clamp-2">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
