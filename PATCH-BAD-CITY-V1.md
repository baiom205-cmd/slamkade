# SLAMKADE — Patch BAD CITY V1

Questa patch si applica sopra la versione del portale che ha già `GamePlayer`, Supabase Auth e il bridge `src/games/sdk/persistence.ts` della patch GAME READY V1.

## File inclusi
- `package.json`: aggiunge Phaser 3.90.0.
- `src/games/modules/bad-city/Game.tsx`: primo runtime giocabile.
- `src/games/registry.ts`: registra il modulo BAD CITY.
- `src/components/GamePlayer.tsx`: consente di avviare un modulo registrato anche se il titolo è ancora marcato come prototipo.
- `src/data/games.ts`, pagine catalogo e dettaglio: metadati non inventati per popolarità e data d'uscita.
- `public/games/bad-city/`: frame grafici originali del protagonista.

## Installazione su Windows
1. Ferma il server con `CTRL + C`.
2. Estrai la patch nella cartella principale `slamkade-main`, mantenendo le cartelle e sovrascrivendo i file richiesti.
3. Non cancellare `.env.local`.
4. Apri CMD nella cartella principale e lancia `npm install` (il progetto ora richiede Phaser 3.90.0 e npm aggiornerà anche `package-lock.json`).
5. Avvia con `npm run dev` e apri `http://localhost:3000/games/bad-city`.

## Controlli
- A / D o frecce sinistra/destra: movimento.
- Spazio: salto.
- J: pugno.
- K: calcio.
- L: gancio.
- Su smartphone: pulsanti touch a schermo.

## Salvataggi
BAD CITY salva record, wave/checkpoint ed eliminazioni al checkpoint e al Game Over. Il checkpoint consente di riprendere dall'inizio della wave salvata, non dal singolo fotogramma. Il bridge prova il cloud e usa il salvataggio locale come fallback. La RPC `save_game_progress` deve essere già installata nel progetto Supabase.

## Verifiche svolte qui
- Tutti i file TS/TSX hanno superato il controllo di sintassi TypeScript.
- Gli 8 frame PNG sono stati verificati come immagini RGBA con trasparenza.
- Non è stata completata una build Next.js completa in questo ambiente: Phaser non era installato e l'accesso al registry npm è andato in timeout. La build va verificata sul PC dopo `npm install`.
