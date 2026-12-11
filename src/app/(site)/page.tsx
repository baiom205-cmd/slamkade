import { Hero } from "@/components/home/hero";
import { GameBrowser } from "@/components/home/game-browser";
import { CoinsCard, WorldRecords } from "@/components/home/world-records";
import { games } from "@/data/games";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-3 py-5 md:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-6 lg:py-6">
        <GameBrowser games={games} />
        <aside className="flex flex-col gap-4 md:flex-row lg:flex-col lg:pt-12" aria-label="Statistiche">
          <div className="md:flex-1 lg:flex-none">
            <WorldRecords />
          </div>
          <div className="hidden md:block lg:block">
            <CoinsCard />
          </div>
        </aside>
      </div>
    </>
  );
}
