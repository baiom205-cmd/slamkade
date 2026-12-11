import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { GameGrid } from "@/components/games/game-grid";
import { categories, getCategory } from "@/data/categories";
import { games } from "@/data/games";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return { title: category?.name ?? "Categoria" };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();

  return (
    <PageContainer>
      <PageHeading title={category.name} subtitle={category.description} />
      <GameGrid games={games.filter((g) => g.category === category.slug)} />
    </PageContainer>
  );
}
