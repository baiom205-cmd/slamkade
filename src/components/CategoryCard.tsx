import Link from "next/link";
import { Category } from "@/data/categories";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative overflow-hidden rounded-lg border border-border bg-card p-5 transition hover:border-red"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 transition group-hover:opacity-20`}
      />
      <div className="relative">
        <span className="text-3xl">{category.icon}</span>
        <h3 className="mt-2 text-sm font-black uppercase tracking-wider text-white group-hover:text-yellow-400">
          {category.name}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{category.description}</p>
      </div>
    </Link>
  );
}
