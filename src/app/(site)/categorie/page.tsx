import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { CategoryIcon } from "@/components/home/category-icon";
import { categories } from "@/data/categories";
import { games } from "@/data/games";

export const metadata: Metadata = { title: "Categorie" };

export default function CategoriePage() {
  return (
    <PageContainer>
      <PageHeading title="Categorie" subtitle="Scegli il tuo genere preferito." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const count = games.filter((g) => g.category === c.slug).length;
          return (
            <li key={c.slug}>
              <Link
                href={`/categorie/${c.slug}`}
                className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-neon-pink"
              >
                <span className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-lg font-bold uppercase">
                    <CategoryIcon slug={c.slug} className="size-5" />
                    {c.name}
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    {count} {count === 1 ? "gioco" : "giochi"}
                  </span>
                </span>
                <span className="text-pretty text-sm leading-relaxed text-muted">{c.description}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </PageContainer>
  );
}
