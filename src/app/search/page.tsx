"use client";

import { useMemo, useState } from "react";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return games.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.shortDescription.toLowerCase().includes(q) ||
        g.tags.some((t) => t.includes(q)) ||
        g.categories.some((c) => c.includes(q)) ||\n        g.genres.some((genre) => genre.includes(q))
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-black uppercase tracking-wide text-white md:text-4xl">
        Cerca
      </h1>

      <div className="mt-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Titolo, tag, categoria..."
          className="w-full max-w-xl rounded-lg border border-border bg-anthracite px-4 py-3 text-white placeholder:text-muted focus:border-red focus:outline-none focus:ring-1 focus:ring-red"
          autoFocus
        />
      </div>

      {query.trim() && (
        <p className="mt-4 text-sm text-muted">
          {results.length} risultat{results.length === 1 ? "o" : "i"} per &quot;{query}&quot;
        </p>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {!query.trim() && (
        <p className="mt-12 text-center text-muted">Inizia a digitare per cercare nel catalogo.</p>
      )}
    </div>
  );
}
