"use client";

import { useRef, useState, type PointerEvent, type RefObject } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import type { InputState } from "@/games/types";
import { cn } from "@/lib/cn";

interface JoystickProps {
  input: RefObject<InputState>;
  className?: string;
}

export function Joystick({ input, className }: JoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  function update(event: PointerEvent<HTMLDivElement>) {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    let dx = event.clientX - (rect.left + rect.width / 2);
    let dy = event.clientY - (rect.top + rect.height / 2);
    const max = rect.width * 0.26;
    const length = Math.hypot(dx, dy);
    if (length > max) {
      dx = (dx / length) * max;
      dy = (dy / length) * max;
    }
    setKnob({ x: dx, y: dy });
    const dead = max * 0.35;
    const state = input.current;
    state.left = dx < -dead;
    state.right = dx > dead;
    state.up = dy < -dead;
    state.down = dy > dead;
  }

  function release() {
    setKnob({ x: 0, y: 0 });
    const state = input.current;
    state.left = state.right = state.up = state.down = false;
  }

  return (
    <div
      ref={baseRef}
      role="application"
      aria-label="Joystick: trascina per muoverti"
      className={cn("relative shrink-0 touch-none select-none rounded-full", className)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) update(e);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="absolute inset-0 rounded-full border-2 border-neon-pink/80 shadow-[0_0_14px_rgb(255_62_165/0.5)]" />
      <div className="absolute inset-[14%] rounded-full border-2 border-neon-cyan/70 bg-background/70 shadow-[inset_0_0_14px_rgb(46_230_255/0.35)]" />
      <ChevronUp className="absolute left-1/2 top-[2%] size-[16%] -translate-x-1/2 text-neon-cyan" aria-hidden="true" />
      <ChevronDown className="absolute bottom-[2%] left-1/2 size-[16%] -translate-x-1/2 text-neon-cyan" aria-hidden="true" />
      <ChevronLeft className="absolute left-[2%] top-1/2 size-[16%] -translate-y-1/2 text-neon-pink" aria-hidden="true" />
      <ChevronRight className="absolute right-[2%] top-1/2 size-[16%] -translate-y-1/2 text-neon-pink" aria-hidden="true" />
      <div
        className="joystick-ball pointer-events-none absolute left-1/2 top-1/2 size-[42%] rounded-full"
        style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }}
      />
    </div>
  );
}
