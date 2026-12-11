import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Coins, Users } from "lucide-react";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { tournaments } from "@/data/leaderboard";
import { getGame } from "@/data/games";

export const metadata: Metadata = { title: "Tornei" };

export default function TorneiPage() {
  return (
    <PageContainer>
      <PageHeading title="Tornei" subtitle="Sfida gli altri giocatori e vinci gettoni." />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((t) => {
          const game = getGame(t.gameSlug);
          if (!game) return null;
          return (
            <li key={t.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
              <div className="relative aspect-[16/9]">
                <Image src={game.cover || "/placeholder.svg"} alt={`Copertina di ${game.title}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-bold uppercase">{t.title}</h2>
                  <p className="text-sm text-neon-cyan">{game.title}</p>
                </div>
                <dl className="flex flex-col gap-1.5 text-sm text-muted">
                  <div className="flex items-center gap-2">
                    <Coins className="size-4 text-arcade-yellow" aria-hidden="true" />
                    <dt className="sr-only">Montepremi</dt>
                    <dd className="text-foreground">{t.prize}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-4" aria-hidden="true" />
                    <dt className="sr-only">Termina</dt>
                    <dd>{t.endsAt}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="size-4" aria-hidden="true" />
                    <dt className="sr-only">Partecipanti</dt>
                    <dd>{t.players.toLocaleString("it-IT")} giocatori</dd>
                  </div>
                </dl>
                <Link href={`/play/${game.slug}`} className="neon-button mt-auto rounded-md px-4 py-2 text-center text-sm font-bold uppercase">
                  Partecipa
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </PageContainer>
  );
}
