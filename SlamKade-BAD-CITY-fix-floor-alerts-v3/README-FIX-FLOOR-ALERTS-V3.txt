SLAMKADE - BAD CITY V3 FIX: PIANO DI APPOGGIO + AVVISI DUPLICATI

Questa patch contiene solo:
- src/games/modules/bad-city/Game.tsx

Correzioni:
1. Aggiunge un piano stradale in stile fumetto allineato al collider fisico GROUND_TOP,
   così eroe e nemici hanno una superficie visibile su cui appoggiare i piedi.
2. Rende più visibile l'ombra di contatto dell'eroe.
3. Elimina i segnali CARICA!/SALTA! quando un nemico viene interrotto da un colpo,
   prima di crearne uno nuovo e quando il nemico viene distrutto o la scena termina.

Non modifica: punteggi, checkpoint, rollback, SLAMMED!, boss, wave, Supabase,
email, banner, copertine o le quattro immagini degli scenari.

INSTALLAZIONE
1. Ferma il server con CTRL+C.
2. Estrai lo ZIP nella cartella slamkade-main.
3. Sovrascrivi src/games/modules/bad-city/Game.tsx.
4. Riavvia con npm run dev.
Non serve npm install e non eseguire SQL.
