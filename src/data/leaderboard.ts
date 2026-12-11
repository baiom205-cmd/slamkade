export interface ScoreEntry {
  player: string;
  score: number;
  gameSlug: string;
}

export const worldRecords: ScoreEntry[] = [
  { player: "MARIO_82", score: 2450000, gameSlug: "space-blaster" },
  { player: "RETRO_KID", score: 2120500, gameSlug: "ninja-street" },
  { player: "INSERT_COIN", score: 1985300, gameSlug: "turbo-outrun" },
  { player: "PIXEL_QUEEN", score: 1740200, gameSlug: "pixel-maze" },
  { player: "TURBO_JOE", score: 1512800, gameSlug: "galaxy-command" },
  { player: "BIT_MASTER", score: 1320000, gameSlug: "kung-fu-hero" },
  { player: "NEON_RIDER", score: 1105600, gameSlug: "turbo-outrun" },
  { player: "GAME_OVER", score: 998400, gameSlug: "space-blaster" },
];

export const arcadeStats = {
  playerOneScore: 24850,
  highScore: 999990,
  coinsInsertedToday: 12480,
};

export interface Tournament {
  id: string;
  title: string;
  gameSlug: string;
  prize: string;
  endsAt: string;
  players: number;
}

export const tournaments: Tournament[] = [
  {
    id: "torneo-del-giorno",
    title: "Torneo del giorno",
    gameSlug: "space-blaster",
    prize: "500 gettoni",
    endsAt: "Oggi, 23:59",
    players: 1284,
  },
  {
    id: "notte-dei-ninja",
    title: "La notte dei ninja",
    gameSlug: "ninja-street",
    prize: "1.000 gettoni",
    endsAt: "Sabato, 22:00",
    players: 642,
  },
  {
    id: "gran-premio-costiero",
    title: "Gran Premio Costiero",
    gameSlug: "turbo-outrun",
    prize: "750 gettoni",
    endsAt: "Domenica, 18:00",
    players: 911,
  },
];

export function formatScore(value: number, minDigits = 0): string {
  return value.toLocaleString("en-US").padStart(minDigits, "0");
}
