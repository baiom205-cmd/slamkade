"use client";

import { useState, type CSSProperties, type RefObject } from "react";
import type { ActionButtonConfig, ArcadeButtonColor } from "@/data/games";
import type { InputState } from "@/games/types";
import { cn } from "@/lib/cn";

const colorVar: Record<ArcadeButtonColor, string> = {
  red: "var(--arcade-red)",
  yellow: "var(--arcade-yellow)",
  blue: "var(--arcade-blue)",
};

function ArcadeButton({
  config,
  input,
  sizeClass,
}: {
  config: ActionButtonConfig;
  input: RefObject<InputState>;
  sizeClass: string;
}) {
  const [pressed, setPressed] = useState(false);
  const set = (value: boolean) => {
    input.current[config.id] = value;
    setPressed(value);
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        type="button"
        aria-label={config.label}
        data-pressed={pressed}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          set(true);
        }}
        onPointerUp={() => set(false)}
        onPointerCancel={() => set(false)}
        onLostPointerCapture={() => set(false)}
        onContextMenu={(e) => e.preventDefault()}
        style={{ "--btn": colorVar[config.color] } as CSSProperties}
        className={cn("arcade-btn touch-none rounded-full", sizeClass)}
      />
      <span className="text-xs font-bold uppercase leading-none text-foreground">{config.label}</span>
      <span className="text-[10px] uppercase leading-none text-muted">{config.sublabel}</span>
    </div>
  );
}

export function ActionButtons({
  controls,
  input,
  layout,
}: {
  controls: ActionButtonConfig[];
  input: RefObject<InputState>;
  layout: "deck" | "panel";
}) {
  const sizeClass = layout === "deck" ? "size-16 sm:size-20" : "size-14 lg:size-16";

  return (
    <div className={cn("flex items-end justify-center", layout === "deck" ? "gap-4" : "flex-wrap gap-x-4 gap-y-3")}>
      {controls.map((config, i) => (
        <div key={config.id} className={cn(i % 2 === 1 && "mb-8")}>
          <ArcadeButton config={config} input={input} sizeClass={sizeClass} />
        </div>
      ))}
    </div>
  );
}

export function CoinStartButtons({
  onCoin,
  onStart,
  canStart,
}: {
  onCoin: () => void;
  onStart: () => void;
  canStart: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={onCoin}
          style={{ "--btn": "var(--arcade-yellow)" } as CSSProperties}
          className="arcade-btn size-10 rounded-full sm:size-11"
          aria-label="Inserisci gettone"
        />
        <span className="text-[10px] font-bold uppercase leading-none text-foreground">Gettone</span>
        <span className="text-[9px] uppercase leading-none text-muted">Coin</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={onStart}
          style={{ "--btn": "var(--foreground)" } as CSSProperties}
          className={cn("arcade-btn size-10 rounded-full sm:size-11", canStart && "animate-blink")}
          aria-label="Start 1 giocatore"
        />
        <span className="text-[10px] font-bold uppercase leading-none text-foreground">1 Giocatore</span>
        <span className="text-[9px] uppercase leading-none text-muted">1P Start</span>
      </div>
    </div>
  );
}
