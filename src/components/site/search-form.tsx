"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchFormProps {
  className?: string;
  autoFocus?: boolean;
  defaultValue?: string;
  onSubmitted?: () => void;
}

export function SearchForm({ className, autoFocus, defaultValue, onSubmitted }: SearchFormProps) {
  const router = useRouter();

  return (
    <form
      role="search"
      className={cn("flex", className)}
      onSubmit={(event) => {
        event.preventDefault();
        const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        router.push(q ? `/cerca?q=${encodeURIComponent(q)}` : "/cerca");
        onSubmitted?.();
      }}
    >
      <label className="flex w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 focus-within:border-neon-cyan">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Cerca un gioco</span>
        <input
          name="q"
          type="search"
          autoFocus={autoFocus}
          defaultValue={defaultValue}
          placeholder="Cerca un classico arcade..."
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
        />
      </label>
    </form>
  );
}
