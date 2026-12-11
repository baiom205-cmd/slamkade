import Image from "next/image";
import Link from "next/link";
import { getFeaturedGame } from "@/data/games";

export function Hero() {
  const featured = getFeaturedGame();

  return (
    <section className="px-3 pt-3 md:px-0 md:pt-0">
      <div className="neon-frame-cyan relative overflow-hidden rounded-2xl border-2 border-neon-cyan md:rounded-none md:border-x-0 md:border-t-0 md:border-b-neon-pink md:shadow-none">
        <Image
          src="/images/hero-synthwave.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/25" aria-hidden="true" />

        <div className="relative flex min-h-44 flex-col items-center justify-center gap-3 px-4 py-6 text-center md:min-h-64 lg:min-h-80 lg:gap-4">
          <h1 className="text-neon text-balance text-2xl font-bold uppercase leading-tight tracking-wide md:text-5xl lg:text-6xl">
            <span className="md:hidden">SlamKade - Premi Start</span>
            <span className="hidden md:inline lg:hidden">Premi Start</span>
            <span className="hidden lg:inline">{"SlamKade \u2022 Premi Start"}</span>
          </h1>
          <p className="hidden text-pretty text-xs font-bold uppercase tracking-wide text-foreground md:block lg:text-lg">
            {"Gioca subito sul browser \u2022 Zero download \u2022 100% gratis"}
          </p>
          <Link
            href={`/play/${featured.slug}`}
            className="neon-button mt-1 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold uppercase tracking-wide lg:mt-4 lg:px-6 lg:py-3 lg:text-lg"
          >
            <span className="size-3 rounded-full bg-arcade-red shadow-[0_0_8px_var(--arcade-red)] lg:size-4" aria-hidden="true" />
            <span className="md:hidden">Gioca subito</span>
            <span className="hidden md:inline">Premi Start - Gioca ora</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
