import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GamePlayer } from "@/components/player/game-player";
import { games, getGame } from "@/data/games";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGame((await params).slug);
  if (!game) return { title: "Gioco non trovato" };
  return { title: `Gioca a ${game.title}`, description: game.description };
}

export default async function PlayPage({ params }: Props) {
  const game = getGame((await params).slug);
  if (!game) notFound();
  return <GamePlayer game={game} />;
}
