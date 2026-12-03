# Moduli gioco SlamKade

Ogni gioco deve vivere nella propria cartella `src/games/modules/<slug>/` ed esportare un componente React predefinito da `Game.tsx`.

Il componente riceve `GameRuntimeProps`:
- `game`: slug, titolo, engine e versione del formato salvataggio;
- `bridge.playerId`: UUID Supabase corrente (anonimo o collegato a email);
- `bridge.loadProgress()`: carica lo stato cloud, con fallback locale;
- `bridge.saveProgress(data, formatVersion)`: salva prima localmente e poi tenta la sincronizzazione cloud.

Per rendere giocabile un titolo:
1. Creare `src/games/modules/<slug>/Game.tsx`.
2. Aggiungere una voce lazy in `src/games/registry.ts`.
3. Solo dopo aver testato il runtime, impostare `status: "live"` in `src/data/games.ts`.

Per i giochi Phaser, installare Phaser quando si inizia il primo gioco Phaser e importarlo soltanto nel relativo modulo. Non caricare il motore nel bundle globale del portale.

Esempio minimo:

```tsx
"use client";
import { useEffect, useState } from "react";
import type { GameRuntimeProps } from "@/games/types";

export default function ExampleGame({ bridge }: GameRuntimeProps) {
  const [message, setMessage] = useState("Caricamento partita…");
  useEffect(() => {
    let active = true;
    bridge.loadProgress().then((save) => {
      if (active) setMessage(save ? "Partita ripristinata" : "Nuova partita");
    }).catch(() => {
      if (active) setMessage("Salvataggio non disponibile");
    });
    return () => { active = false; };
  }, [bridge]);
  return <div className="flex h-full items-center justify-center">{message}</div>;
}
```

Non fidarsi dei punteggi inviati dal browser per classifiche pubbliche: la validazione anti-cheat e l'eventuale invio punteggi devono essere progettati lato server prima del lancio delle leaderboard.
