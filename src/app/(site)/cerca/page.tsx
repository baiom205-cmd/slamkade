import type { Metadata } from "next";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { SearchForm } from "@/components/site/search-form";
import { GameGrid } from "@/components/games/game-grid";
import { searchGames } from "@/data/games";

export const metadata: Metadata = { title: "Cerca" };

export default async function CercaPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q?.slice(0, 80) ?? "";
  const results = searchGames(q);

  return (
    <PageContainer>
      <PageHeading title="Cerca" subtitle={q ? `Risultati per "${q}"` : "Trova il tuo classico arcade."} />
      <SearchForm key={q} defaultValue={q} className="max-w-md" />
      {q && <GameGrid games={results} />}
    </PageContainer>
  );
}
