"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Hand, Keyboard, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Game } from "@/data/games";
import { gameRegistry } from "@/games/registry";
import { createInputState, type ButtonId, type InputState } from "@/games/types";
import { formatScore } from "@/data/leaderboard";
import { Logo } from "@/components/site/logo";
import { Joystick } from "./joystick";
import { ActionButtons, CoinStartButtons } from "./arcade-buttons";
import { cn } from "@/lib/cn";

type Phase = "attract" | "playing" | "gameover";

const directionKeys: Record<string, keyof InputState> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  KeyW: "up",
  KeyS: "down",
  KeyA: "left",
  KeyD: "right",
};

const actionKeys: Record<string, ButtonId> = {
  KeyZ: "a",
  KeyJ: "a",
  Space: "a",
  KeyX: "b",
  KeyK: "b",
  KeyC: "c",
  KeyL: "c",
};

export function GamePlayer({ game }: { game: Game }) {
  const GameModule = game.status === "playable" ? gameRegistry[game.slug] : undefined;
  const input = useRef<InputState>(createInputState());
  const rootRef = useRef<HTMLDivElement>(null);

  const [credits, setCredits] = useState(0);
  const [runId, setRunId] = useState(0);
  const [phase, setPhase] = useState<Phase>("attract");
  const [score, setScore] = useState(0);
  const [lastScore, setLastScore] = useState(0);
  const [hiScore, setHiScore] = useState(game.hiScore);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const insertCoin = useCallback(() => setCredits((c) => Math.min(99, c + 1)), []);

  const start = useCallback(() => {
    if (!GameModule || phase === "playing" || credits <= 0) return;
    setCredits((c) => c - 1);
    setScore(0);
    setPaused(false);
    setRunId((r) => r + 1);
    setPhase("playing");
  }, [GameModule, phase, credits]);

  const handleScore = useCallback((value: number) => {
    setScore(value);
    setHiScore((h) => Math.max(h, value));
  }, []);

  const handleGameOver = useCallback((finalScore: number) => {
    setLastScore(finalScore);
    setPhase("gameover");
  }, []);

  useEffect(() => {
    if (phase !== "gameover") return;
    const timer = setTimeout(() => {
      setPhase("attract");
      setRunId(0);
    }, 5000);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    const state = input.current;
    function onKey(event: KeyboardEvent, down: boolean) {
      const dir = directionKeys[event.code];
      const action = actionKeys[event.code];
      if (dir) state[dir] = down;
      else if (action) state[action] = down;
      if (down && (event.code === "Enter" || event.code === "Digit1")) start();
      if (down && (event.code === "Digit5" || event.code === "KeyI")) insertCoin();
      if (down && event.code === "KeyP" && phase === "playing") setPaused((p) => !p);
      if (dir || action) event.preventDefault();
    }
    const down = (e: KeyboardEvent) => onKey(e, true);
    const up = (e: KeyboardEvent) => onKey(e, false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [start, insertCoin, phase]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setPaused(true);
    };
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.().catch(() => {});
  };

  const creditLabel = String(credits).padStart(2, "0");
  const canStart = Boolean(GameModule) && credits > 0 && phase !== "playing";

  const coinStart = <CoinStartButtons onCoin={insertCoin} onStart={start} canStart={canStart} />;
  const touchBadge = (
    <span className="flex items-center gap-1.5 rounded-md border border-border bg-background/80 px-2 py-1 text-[10px] font-bold uppercase leading-tight text-neon-cyan">
      <Hand className="size-3.5" aria-hidden="true" />
      <span className="lg:hidden">Controlli touch attivi</span>
      <span className="hidden lg:inline">Touch + tastiera</span>
    </span>
  );

  return (
    <div
      ref={rootRef}
      className="flex h-dvh flex-col overflow-hidden overscroll-none bg-background pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)]"
    >
      <header className="flex shrink-0 items-center gap-3 border-b-2 border-neon-pink/70 bg-surface px-3 py-2 shadow-[0_0_14px_rgb(255_62_165/0.35)]">
        <Logo variant="stacked" className="[&_svg]:size-5" />
        <h1 className="sr-only">{game.title}</h1>
        <div className="flex flex-1 flex-col items-center gap-1.5 font-pixel text-[10px] sm:text-xs landscape:flex-row landscape:justify-center landscape:gap-6">
          <p>
            <span className="text-arcade-red">1UP:</span>{" "}
            <span className="text-foreground">{formatScore(score).padStart(7, "0")}</span>
          </p>
          <p>
            <span className="text-neon-cyan">HI-SCORE:</span>{" "}
            <span className="text-arcade-yellow">{formatScore(hiScore)}</span>
          </p>
          <p className="hidden landscape:block">
            <span className="text-neon-cyan">CREDIT:</span> <span className="text-foreground">{creditLabel}</span>
          </p>
        </div>
        <div className="flex items-center gap-1">
          <HudButton
            label={paused ? "Riprendi" : "Pausa"}
            onClick={() => setPaused((p) => !p)}
            disabled={phase !== "playing"}
          >
            {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
          </HudButton>
          <HudButton label={muted ? "Attiva audio" : "Disattiva audio"} onClick={() => setMuted((m) => !m)}>
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </HudButton>
          <HudButton label={fullscreen ? "Esci da schermo intero" : "Schermo intero"} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize className="size-5" /> : <Maximize className="size-5" />}
          </HudButton>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-2 p-2 landscape:flex-row landscape:gap-3 landscape:px-3">
        <section
          aria-label="Gettone, start e joystick"
          className="control-deck neon-frame-cyan hidden w-[27%] max-w-80 shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-neon-cyan/70 p-3 landscape:flex"
        >
          {coinStart}
          <Joystick input={input} className="size-[min(9.5rem,45vh)] lg:size-44" />
        </section>

        <div className="screen-fit flex min-h-0 min-w-0 flex-1 items-center justify-center">
          <div
            className={cn(
              "relative rounded-[1.5rem] border-2 border-border bg-surface-raised p-2 shadow-[0_10px_30px_rgb(0_0_0/0.6)]",
              game.orientation === "portrait" ? "screen-portrait" : "screen-landscape",
            )}
          >
            <div className="crt relative h-full w-full overflow-hidden rounded-2xl bg-background">
              {GameModule ? (
                <GameModule
                  input={input}
                  runId={runId}
                  paused={paused}
                  muted={muted}
                  onScore={handleScore}
                  onGameOver={handleGameOver}
                />
              ) : (
                <Image src={game.cover || "/placeholder.svg"} alt={`Anteprima di ${game.title}`} fill sizes="80vw" className="object-cover opacity-50" />
              )}
              <ScreenOverlay phase={phase} paused={paused} credits={credits} lastScore={lastScore} available={Boolean(GameModule)} title={game.title} />
              <p className="pointer-events-none absolute bottom-2 right-3 font-pixel text-[9px] text-foreground sm:text-[10px]">
                CREDIT {creditLabel}
              </p>
            </div>
          </div>
        </div>

        <section
          aria-label="Pulsanti azione"
          className="control-deck neon-frame-pink hidden w-[27%] max-w-80 shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-neon-pink/70 p-3 landscape:flex"
        >
          <ActionButtons controls={game.controls} input={input} layout="panel" />
          {touchBadge}
          <KeyboardHint />
        </section>

        <section
          aria-label="Pannello di controllo"
          className="control-deck neon-frame-pink flex shrink-0 select-none flex-col gap-2 rounded-2xl border-2 border-neon-pink/70 p-3 landscape:hidden"
        >
          <div className="flex items-start justify-center gap-4">
            {coinStart}
            <div className="pt-1.5">{touchBadge}</div>
          </div>
          <div className="flex items-center justify-between gap-3 px-1">
            <Joystick input={input} className="size-36 sm:size-44" />
            <ActionButtons controls={game.controls} input={input} layout="deck" />
          </div>
          <p className="text-right text-[10px] font-semibold uppercase tracking-wide text-muted">Insert coin to play</p>
        </section>
      </div>
    </div>
  );
}

function HudButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:text-neon-cyan disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function KeyboardHint() {
  return (
    <p className="hidden items-start gap-2 text-xs leading-relaxed text-muted lg:flex">
      <Keyboard className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>Frecce/WASD muovi · Z X C azioni · 5 gettone · Invio start · P pausa</span>
    </p>
  );
}

function ScreenOverlay({
  phase,
  paused,
  credits,
  lastScore,
  available,
  title,
}: {
  phase: Phase;
  paused: boolean;
  credits: number;
  lastScore: number;
  available: boolean;
  title: string;
}) {
  let content: React.ReactNode = null;

  if (!available) {
    content = (
      <>
        <p className="text-neon text-sm sm:text-lg">{title.toUpperCase()}</p>
        <p className="text-arcade-yellow">PROSSIMAMENTE</p>
        <p className="text-[9px] text-foreground sm:text-[10px]">QUESTO CABINATO È IN COSTRUZIONE</p>
      </>
    );
  } else if (phase === "playing" && paused) {
    content = <p className="text-neon-cyan animate-blink">PAUSA</p>;
  } else if (phase === "gameover") {
    content = (
      <>
        <p className="text-neon">GAME OVER</p>
        <p className="text-arcade-yellow">{formatScore(lastScore)}</p>
        {credits > 0 && <p className="animate-blink text-foreground">PREMI START</p>}
      </>
    );
  } else if (phase === "attract") {
    content = (
      <p className="animate-blink text-arcade-yellow">{credits > 0 ? "PREMI START" : "INSERT COIN"}</p>
    );
  }

  if (!content) return null;

  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/30 px-4 text-center font-pixel text-xs sm:text-sm"
    >
      {content}
    </div>
  );
}
