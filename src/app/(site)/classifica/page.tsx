import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { formatScore, worldRecords } from "@/data/leaderboard";
import { getGame } from "@/data/games";

export const metadata: Metadata = { title: "Classifica" };

export default function ClassificaPage() {
  return (
    <PageContainer>
      <PageHeading title="Classifica" subtitle="I record mondiali dei cabinati SlamKade. Inserisci un gettone e scala la classifica." />
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border text-xs uppercase text-muted">
            <tr>
              <th scope="col" className="px-4 py-3">#</th>
              <th scope="col" className="px-4 py-3">Giocatore</th>
              <th scope="col" className="hidden px-4 py-3 sm:table-cell">Gioco</th>
              <th scope="col" className="px-4 py-3 text-right">Punti</th>
            </tr>
          </thead>
          <tbody>
            {worldRecords.map((entry, i) => {
              const game = getGame(entry.gameSlug);
              return (
                <tr key={entry.player} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-bold text-arcade-yellow">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold uppercase">{entry.player}</td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    {game && (
                      <Link href={`/play/${game.slug}`} className="text-neon-cyan hover:underline">
                        {game.title}
                      </Link>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-pixel text-[10px] text-arcade-yellow sm:text-xs">
                    {formatScore(entry.score)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PageContainer>
  );
}
