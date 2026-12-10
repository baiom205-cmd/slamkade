import Link from "next/link";
import { Category } from "@/data/categories";

interface CategoryCardProps { category: Category; }

const iconMap: Record<string, string> = {
  "classic-arcade": "👾", "black-humor": "💀", violence: "💥",
  "after-dark": "🌙", chaos: "🌀", "no-morals": "⚡",
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/categories/${category.slug}`} className="group neon-panel flex min-h-[142px] flex-col items-center justify-center rounded-xl p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-pink-300/70 hover:shadow-[0_8px_28px_rgba(255,59,189,.14)] sm:min-h-[158px]">
      <span className="mb-3 grid size-12 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] text-2xl transition group-hover:border-pink-300/40 group-hover:bg-pink-300/10">{iconMap[category.slug] || "🎮"}</span>
      <h3 className="text-[10px] font-black uppercase tracking-[.12em] text-white sm:text-xs">{category.name}</h3>
      <p className="mt-2 line-clamp-2 text-[10px] leading-4 text-slate-400">{category.description}</p>
    </Link>
  );
}
