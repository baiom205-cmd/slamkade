SLAMKADE — BAD CITY V2: FONDI FUMETTISTICI + VITA 130

Questa patch aggiorna esclusivamente:
- src/games/modules/bad-city/Game.tsx
- public/games/bad-city/backgrounds/ (4 fondali originali)

MODIFICHE
- I paesaggi geometrici sono sostituiti da fondali illustrati in stile fumetto/graphic novel.
- La scena cambia automaticamente ogni 3 wave:
  Wave 1-3: Centro Neon
  Wave 4-6: Porto Industriale
  Wave 7-9: Sotterranei
  Wave 10-12: Distretto in Fiamme
  Wave 13-15: nuova rotazione dal Centro Neon.
- La vita iniziale passa da 100 a 130 (+30%).
- L'HUD mostra anche il valore numerico della vita (es. 130/130).

CONSERVATO
- Boss Il Sindaco e le wave boss.
- Titolo di sconfitta condiviso SLAMMED!.
- Checkpoint, rollback punteggio e record storico.
- Salvataggi Supabase e bridge.
- Controlli e gancio speciale.
- Collisioni e piattaforma fisica del gioco.

INSTALLAZIONE
1. Ferma il server con CTRL+C.
2. Estrai lo ZIP nella cartella slamkade-main (quella che contiene package.json).
3. Conferma la sostituzione di src/games/modules/bad-city/Game.tsx.
4. Assicurati che i 4 JPG siano in public/games/bad-city/backgrounds/.
5. Non eliminare né sovrascrivere .env.local.
6. Riavvia con npm run dev.

Non serve npm install e non serve eseguire SQL.

VERIFICA
La patch è stata controllata per riferimenti ai quattro asset, dichiarazioni di salute,
boss, checkpoint e costante SLAMMED!. La compilazione e il gameplay finali vanno
verificati nel browser locale.
