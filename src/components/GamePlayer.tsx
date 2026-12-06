"use client";

import { Component, useEffect, useMemo, useRef, useState, type ComponentType, type ErrorInfo, type ReactNode } from "react";
import type { GameEngine } from "@/data/games";
import { useSlamkadeAuth } from "@/components/SupabaseAuthProvider";
import { gameRuntimeLoaders } from "@/games/registry";
import type { GameRuntimeProps } from "@/games/types";
import { createGameProgressBridge } from "@/games/sdk/persistence";

interface GamePlayerProps {
  slug: string;
  title: string;
  engine: GameEngine;
  status: "prototype" | "coming-soon" | "live";
  saveFormatVersion: number;
}

interface BoundaryState { hasError: boolean }
class RuntimeErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };
  static getDerivedStateFromError(): BoundaryState { return { hasError: true }; }
  componentDidCatch(error: Error, _info: ErrorInfo) {
    // Runtime details remain in the browser console; visitors see a friendly message.
    console.error("SlamKade game runtime error:", error);
  }
  render() {
    if (this.state.hasError) {
      return <div className="flex min-h-[260px] items-center justify-center p-8 text-center"><div><p className="font-black text-white">Il gioco ha incontrato un problema.</p><p className="mt-2 text-sm text-zinc-400">Ricarica la pagina per riprovare.</p></div></div>;
    }
    return this.props.children;
  }
}

export default function GamePlayer({ slug, title, engine, status, saveFormatVersion }: GamePlayerProps) {
  const { user } = useSlamkadeAuth();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [Runtime, setRuntime] = useState<ComponentType<GameRuntimeProps> | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const loader = gameRuntimeLoaders[slug];
  const bridge = useMemo(
    () => createGameProgressBridge(slug, user?.id ?? null),
    [slug, user?.id],
  );

  useEffect(() => {
    let active = true;
    setRuntime(null);
    setLoadError(null);

    if (!loader) {
      setLoading(false);
      return () => { active = false; };
    }

    setLoading(true);
    loader()
      .then((module) => {
        if (active) setRuntime(() => module.default);
      })
      .catch((cause: unknown) => {
        if (active) setLoadError(cause instanceof Error ? cause.message : "Modulo gioco non disponibile.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [loader, slug, bridge]);

  async function toggleFullscreen() {
    const element = viewportRef.current;
    if (!element) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await element.requestFullscreen();
    } catch (cause) {
      console.warn("Fullscreen non disponibile:", cause);
    }
  }

  const engineLabel = engine === "phaser" ? "PHASER 2D" : "WEB INTERACTIVE";

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#090909]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black tracking-[0.16em] text-yellow-400">GAME PLAYER</span>
          <span className="rounded border border-zinc-700 px-2 py-1 text-[9px] font-bold text-zinc-400">{engineLabel}</span>
        </div>
        <button type="button" onClick={toggleFullscreen} className="rounded border border-zinc-700 px-3 py-1.5 text-[10px] font-bold text-zinc-200 transition hover:border-yellow-400 hover:text-yellow-300">SCHERMO INTERO</button>
      </div>

      <div ref={viewportRef} className="game-viewport relative flex aspect-video min-h-[260px] w-full items-center justify-center bg-black text-white">
        {status !== "live" && !loader && (
          <div className="max-w-md px-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-red-500/40 bg-red-950/40 text-2xl">⌁</div>
            <p className="text-xs font-black tracking-[0.18em] text-yellow-400">{status === "prototype" ? "PROTOTIPO IN SVILUPPO" : "IN ARRIVO"}</p>
            <h3 className="mt-2 text-2xl font-black uppercase">{title}</h3>
            <p className="mt-2 text-sm text-zinc-400">Il modulo di gioco verrà inserito qui. La pagina, il catalogo e il sistema di salvataggio sono già predisposti.</p>
          </div>
        )}

        {status === "live" && !loader && (
          <div className="max-w-md px-6 text-center">
            <p className="text-xs font-black tracking-[0.18em] text-yellow-400">MODULO NON ANCORA COLLEGATO</p>
            <h3 className="mt-2 text-xl font-black uppercase">{title}</h3>
            <p className="mt-2 text-sm text-zinc-400">Il gioco è segnato come disponibile ma il suo modulo non è registrato. Completa l&apos;integrazione nel registry prima della pubblicazione.</p>
          </div>
        )}

        {loader && loading && <p className="text-sm text-zinc-400">Caricamento di {title}…</p>}
        {loader && loadError && <p role="alert" className="max-w-md px-6 text-center text-sm text-red-300">Non è stato possibile caricare il gioco: {loadError}</p>}

        {Runtime && (
          <div className="absolute inset-0 overflow-hidden">
            <RuntimeErrorBoundary>
              <Runtime
                game={{ slug, title, engine, saveFormatVersion }}
                bridge={bridge}
              />
            </RuntimeErrorBoundary>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-zinc-950 px-4 py-2 text-[10px] text-zinc-500">
        <span>Giocatore: {user?.user_metadata?.nickname || (user?.is_anonymous ? "OSPITE" : user?.email ? "COLLEGATO" : "IN ATTESA")}</span>
        <span>Salvataggi: cloud quando disponibile · locale come fallback</span>
      </div>
    </div>
  );
}
