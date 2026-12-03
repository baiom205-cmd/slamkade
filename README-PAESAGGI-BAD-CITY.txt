SLAMKADE - BAD CITY: PAESAGGI A ROTAZIONE OGNI 3 WAVE

Questa patch aggiorna esclusivamente:
  src/games/modules/bad-city/Game.tsx

Installazione:
1. Ferma il server con CTRL+C.
2. Estrai questo ZIP nella cartella principale slamkade-main.
3. Conferma la sostituzione di Game.tsx.
4. NON cancellare .env.local e non modificare Supabase.
5. Riavvia con: npm run dev

Rotazione scenari:
- Wave 1-3: Centro Neon
- Wave 4-6: Porto Industriale
- Wave 7-9: Sotterranei
- Wave 10-12: Distretto in Fiamme
- Dalla wave 13 la rotazione riparte dal Centro Neon.

Il cambio avviene solo all'inizio di una nuova wave e non altera boss, nemici,
movimenti, collisioni, punteggi, checkpoint, salvataggi cloud o schermata SLAMMED!.
