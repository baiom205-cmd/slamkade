"use client";

import { useEffect, useRef } from "react";
import type { GameProps } from "../types";

const W = 240;
const H = 320;
const COLS = 7;
const ROWS = 4;
const SHIP_MIN_Y = H * 0.62;
const ROW_COLORS = ["#ff3ea5", "#ffd23f", "#6dff8a", "#2ee6ff"];
const ROW_POINTS = [300, 200, 100, 100];

type Sprite = readonly string[];

const SQUID: Sprite = ["...XX...", "..XXXX..", ".XXXXXX.", "XX.XX.XX", "XXXXXXXX", "..X..X..", ".X.XX.X.", "X.X..X.X"];
const CRAB: Sprite = [
  "..X.....X..",
  "...X...X...",
  "..XXXXXXX..",
  ".XX.XXX.XX.",
  "XXXXXXXXXXX",
  "X.XXXXXXX.X",
  "X.X.....X.X",
  "...XX.XX...",
];
const SHIP: Sprite = ["....X....", "....X....", "...XWX...", "..XXWXX..", ".XXXXXXX.", "XXXXXXXXX", "XX.XXX.XX", "X...X...X"];

interface Enemy {
  x: number;
  y: number;
  row: number;
  alive: boolean;
}
interface Bullet {
  x: number;
  y: number;
  vy: number;
}
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}
interface Popup {
  x: number;
  y: number;
  text: string;
  life: number;
}

interface State {
  attract: boolean;
  px: number;
  py: number;
  lives: number;
  bombs: number;
  score: number;
  wave: number;
  fireCd: number;
  enemyFireCd: number;
  invuln: number;
  flash: number;
  time: number;
  dir: 1 | -1;
  ox: number;
  oy: number;
  speed: number;
  over: boolean;
  prevBomb: boolean;
  enemies: Enemy[];
  bullets: Bullet[];
  enemyBullets: Bullet[];
  particles: Particle[];
  popups: Popup[];
  stars: { x: number; y: number; s: number }[];
}

function spawnWave(): Enemy[] {
  const enemies: Enemy[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      enemies.push({ x: 30 + col * 30, y: 34 + row * 22, row, alive: true });
    }
  }
  return enemies;
}

function createState(attract: boolean): State {
  return {
    attract,
    px: W / 2,
    py: H - 30,
    lives: 3,
    bombs: 3,
    score: 0,
    wave: 1,
    fireCd: 0,
    enemyFireCd: 1.2,
    invuln: 1.5,
    flash: 0,
    time: 0,
    dir: 1,
    ox: -10,
    oy: 0,
    speed: 18,
    over: false,
    prevBomb: false,
    enemies: spawnWave(),
    bullets: [],
    enemyBullets: [],
    particles: [],
    popups: [],
    stars: Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: Math.random() })),
  };
}

function drawSprite(ctx: CanvasRenderingContext2D, sprite: Sprite, cx: number, cy: number, scale: number, color: string, accent = "#ffffff") {
  const w = sprite[0].length * scale;
  const h = sprite.length * scale;
  const left = Math.round(cx - w / 2);
  const top = Math.round(cy - h / 2);
  for (let r = 0; r < sprite.length; r++) {
    for (let c = 0; c < sprite[r].length; c++) {
      const ch = sprite[r][c];
      if (ch === ".") continue;
      ctx.fillStyle = ch === "W" ? accent : color;
      ctx.fillRect(left + c * scale, top + r * scale, scale, scale);
    }
  }
}

function explode(s: State, x: number, y: number, color: string, count = 14) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 30 + Math.random() * 90;
    s.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.4 + Math.random() * 0.4, color: Math.random() < 0.4 ? "#ffd23f" : color });
  }
}

export default function SpaceBlaster({ input, runId, paused, muted, onScore, onGameOver }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<State>(createState(true));
  const propsRef = useRef({ paused, muted, onScore, onGameOver });
  const audioRef = useRef<AudioContext | null>(null);

  propsRef.current = { paused, muted, onScore, onGameOver };

  useEffect(() => {
    stateRef.current = createState(runId === 0);
  }, [runId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.imageSmoothingEnabled = false;
    const pixelFont = getComputedStyle(canvas).getPropertyValue("--font-press-start").trim() || "monospace";

    function sfx(freq: number, duration: number, type: OscillatorType = "square", volume = 0.04, slide = 0) {
      const s = stateRef.current;
      if (propsRef.current.muted || s.attract) return;
      try {
        audioRef.current ??= new AudioContext();
        const audio = audioRef.current;
        if (audio.state === "suspended") void audio.resume();
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audio.currentTime);
        if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), audio.currentTime + duration);
        gain.gain.setValueAtTime(volume, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
        osc.connect(gain).connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + duration);
      } catch {
        // Audio is optional: ignore browsers that block or lack Web Audio.
      }
    }

    function addScore(s: State, points: number, x: number, y: number) {
      s.score += points;
      s.popups.push({ x, y, text: `+${points}`, life: 0.8 });
      if (!s.attract) propsRef.current.onScore(s.score);
    }

    function update(s: State, dt: number) {
      s.time += dt;
      for (const star of s.stars) {
        star.y += (10 + star.s * 40) * dt;
        if (star.y > H) {
          star.y = 0;
          star.x = Math.random() * W;
        }
      }

      const controls = input.current;
      const alive = s.enemies.filter((e) => e.alive);

      if (!s.over) {
        if (s.attract) {
          s.px = W / 2 + Math.sin(s.time * 0.9) * 80;
          s.invuln = 1;
        } else {
          const speed = 130;
          if (controls.left) s.px -= speed * dt;
          if (controls.right) s.px += speed * dt;
          if (controls.up) s.py -= speed * 0.7 * dt;
          if (controls.down) s.py += speed * 0.7 * dt;
          s.px = Math.min(W - 10, Math.max(10, s.px));
          s.py = Math.min(H - 22, Math.max(SHIP_MIN_Y, s.py));
        }

        s.fireCd -= dt;
        const wantsFire = s.attract ? true : controls.a;
        if (wantsFire && s.fireCd <= 0) {
          s.fireCd = s.attract ? 0.45 : 0.22;
          s.bullets.push({ x: s.px - 5, y: s.py - 8, vy: -260 }, { x: s.px + 5, y: s.py - 8, vy: -260 });
          sfx(880, 0.08, "square", 0.025, -500);
        }

        const bombPressed = !s.attract && controls.b;
        if (bombPressed && !s.prevBomb && s.bombs > 0 && alive.length > 0) {
          s.bombs--;
          s.flash = 0.35;
          s.enemyBullets = [];
          const lowestRow = Math.max(...alive.map((e) => e.row));
          for (const e of alive) {
            if (e.row === lowestRow) {
              e.alive = false;
              explode(s, e.x + s.ox, e.y + s.oy, ROW_COLORS[e.row], 18);
              addScore(s, ROW_POINTS[e.row], e.x + s.ox, e.y + s.oy);
            }
          }
          sfx(120, 0.6, "sawtooth", 0.08, -80);
        }
        s.prevBomb = bombPressed;
      }

      s.invuln = Math.max(0, s.invuln - dt);
      s.flash = Math.max(0, s.flash - dt);

      if (alive.length > 0) {
        const minX = Math.min(...alive.map((e) => e.x)) + s.ox - 12;
        const maxX = Math.max(...alive.map((e) => e.x)) + s.ox + 12;
        s.ox += s.dir * s.speed * dt;
        if ((s.dir === 1 && maxX >= W - 4) || (s.dir === -1 && minX <= 4)) {
          s.dir = s.dir === 1 ? -1 : 1;
          s.oy += s.attract ? 0 : 5;
        }

        s.enemyFireCd -= dt;
        if (s.enemyFireCd <= 0) {
          s.enemyFireCd = Math.max(0.35, 1.1 - s.wave * 0.08) * (0.6 + Math.random() * 0.8);
          const shooter = alive[Math.floor(Math.random() * alive.length)];
          s.enemyBullets.push({ x: shooter.x + s.ox, y: shooter.y + s.oy + 8, vy: 100 + s.wave * 10 });
        }

        const lowestY = Math.max(...alive.map((e) => e.y)) + s.oy;
        if (!s.attract && !s.over && lowestY > SHIP_MIN_Y - 10) s.lives = 0;
      } else {
        s.wave++;
        s.enemies = spawnWave();
        s.ox = -10;
        s.oy = 0;
        s.speed = 18 + s.wave * 6;
        if (s.attract) s.wave = 1;
        else sfx(520, 0.4, "triangle", 0.06, 400);
      }

      for (const b of s.bullets) b.y += b.vy * dt;
      for (const b of s.enemyBullets) b.y += b.vy * dt;

      for (const b of s.bullets) {
        for (const e of s.enemies) {
          if (!e.alive) continue;
          const ex = e.x + s.ox;
          const ey = e.y + s.oy;
          if (Math.abs(b.x - ex) < 11 && Math.abs(b.y - ey) < 9) {
            e.alive = false;
            b.y = -100;
            explode(s, ex, ey, ROW_COLORS[e.row]);
            addScore(s, ROW_POINTS[e.row], ex, ey);
            sfx(220, 0.18, "sawtooth", 0.05, -150);
            break;
          }
        }
      }

      if (!s.over && s.invuln <= 0) {
        for (const b of s.enemyBullets) {
          if (Math.abs(b.x - s.px) < 8 && Math.abs(b.y - s.py) < 8) {
            b.y = H + 100;
            s.lives--;
            s.invuln = 2;
            explode(s, s.px, s.py, "#2ee6ff", 24);
            sfx(90, 0.5, "sawtooth", 0.08, -60);
            break;
          }
        }
      }

      if (!s.attract && !s.over && s.lives <= 0) {
        s.over = true;
        explode(s, s.px, s.py, "#ff3ea5", 40);
        propsRef.current.onGameOver(s.score);
      }

      s.bullets = s.bullets.filter((b) => b.y > -10);
      s.enemyBullets = s.enemyBullets.filter((b) => b.y < H + 10);
      for (const p of s.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }
      s.particles = s.particles.filter((p) => p.life > 0);
      for (const p of s.popups) {
        p.y -= 20 * dt;
        p.life -= dt;
      }
      s.popups = s.popups.filter((p) => p.life > 0);
    }

    function draw(c: CanvasRenderingContext2D, s: State) {
      c.fillStyle = "#05060f";
      c.fillRect(0, 0, W, H);

      for (const star of s.stars) {
        c.fillStyle = star.s > 0.8 ? "#ffffff" : star.s > 0.5 ? "#8f98c4" : "#3a4170";
        c.fillRect(Math.round(star.x), Math.round(star.y), 1, 1);
      }

      const bob = Math.sin(s.time * 4) > 0 ? 1 : 0;
      for (const e of s.enemies) {
        if (!e.alive) continue;
        drawSprite(c, e.row < 2 ? SQUID : CRAB, e.x + s.ox, e.y + s.oy + bob, 2, ROW_COLORS[e.row]);
      }

      c.fillStyle = "#2ee6ff";
      for (const b of s.bullets) c.fillRect(Math.round(b.x) - 1, Math.round(b.y), 2, 7);
      c.fillStyle = "#ff6a3d";
      for (const b of s.enemyBullets) c.fillRect(Math.round(b.x) - 1, Math.round(b.y), 2, 5);

      const blink = s.invuln > 0 && !s.attract && Math.floor(s.time * 12) % 2 === 0;
      if (!s.over && !blink) {
        drawSprite(c, SHIP, s.px, s.py, 2, "#d9dcf0", "#ff2e3a");
        c.fillStyle = Math.floor(s.time * 20) % 2 ? "#ffd23f" : "#ff6a3d";
        c.fillRect(Math.round(s.px) - 3, Math.round(s.py) + 9, 2, 3);
        c.fillRect(Math.round(s.px) + 1, Math.round(s.py) + 9, 2, 3);
      }

      for (const p of s.particles) {
        c.globalAlpha = Math.min(1, p.life * 2);
        c.fillStyle = p.color;
        c.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
      }
      c.globalAlpha = 1;

      c.font = `8px ${pixelFont}`;
      c.textAlign = "center";
      c.fillStyle = "#ffffff";
      for (const p of s.popups) c.fillText(p.text, p.x, p.y);

      if (!s.attract) {
        for (let i = 0; i < Math.max(0, s.lives - 1); i++) drawSprite(c, SHIP, 12 + i * 14, H - 9, 1, "#d9dcf0", "#ff2e3a");
        c.textAlign = "left";
        c.fillStyle = "#ffd23f";
        c.fillText(`B${s.bombs}`, 56, H - 5);
        c.textAlign = "center";
        c.fillStyle = "#8f98c4";
        c.fillText(`WAVE ${s.wave}`, W / 2, 12);
      }

      if (s.flash > 0) {
        c.globalAlpha = s.flash * 1.6;
        c.fillStyle = "#ffffff";
        c.fillRect(0, 0, W, H);
        c.globalAlpha = 1;
      }
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      if (!propsRef.current.paused) update(s, dt);
      draw(ctx, s);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [input]);

  useEffect(() => () => void audioRef.current?.close(), []);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      className="pixelated block h-full w-full"
      aria-label="Space Blaster: muovi l'astronave, Fuoco per sparare, Bomba per ripulire la fila più bassa"
      role="img"
    />
  );
}
