SLAMKADE — BAD CITY V4: SCENARI COMIC, PAVIMENTI ALLINEATI E AVVISI PULITI

CONTENUTO DELLA PATCH
- src/games/modules/bad-city/Game.tsx
- public/games/bad-city/backgrounds/district-neon.jpg
- public/games/bad-city/backgrounds/district-port.jpg
- public/games/bad-city/backgrounds/district-underground.jpg
- public/games/bad-city/backgrounds/district-burning.jpg

COSA CAMBIA
1. Tutti e quattro i fondali sono uniformati a 2600x540, la stessa misura del mondo Phaser.
2. Gli ambienti sono trattati in stile graphic novel/comic: contorni più marcati, colori più decisi e texture più leggibili.
3. La metropolitana è più luminosa e leggibile, con treno, cartelli METRO/USCITA e architettura della stazione.
4. Il distretto in fiamme usa una variante urbana rossa, con fumo, fiamme disegnate e braci.
5. Il livello fisico condiviso è abbassato a GROUND_TOP=466 e il piano di combattimento cambia finitura per distretto:
   - Centro Neon: asfalto urbano bagnato
   - Porto Industriale: cemento portuale e segnaletica di sicurezza
   - Sotterranei: piastrelle della banchina e linea gialla di sicurezza
   - Distretto in Fiamme: asfalto scuro con segni incandescenti
6. Ombre di contatto sotto eroe, nemici e boss più leggibili per dare un appoggio visivo chiaro.
7. Gli avvisi ripetuti CARICA!/SALTA! sopra il boss sono sostituiti da un unico avviso HUD contestuale: “ATTACCO IN ARRIVO · SCHIVA!”. Non vengono più creati popup duplicati a ogni fase dell'attacco.
8. I nemici normali mantengono soltanto il piccolo simbolo “!” sopra la testa.

CONSERVATO
- Boss Il Sindaco, attacchi, seconda fase e barra vita.
- SLAMMED! come titolo di sconfitta tramite GAME_DEFEAT_TITLE.
- Vita massima 130.
- Punteggi, combo, bonus wave e record.
- Checkpoint e rollback del punteggio.
- Salvataggi Supabase e fallback locale.
- Gancio speciale, controlli tastiera e touch.
- Ciclo dei distretti ogni 3 wave.

INSTALLAZIONE
1. Ferma il server con CTRL+C.
2. Estrai lo ZIP nella cartella radice del progetto slamkade-main (quella con package.json).
3. Conferma la sostituzione di Game.tsx e dei 4 JPG nella cartella backgrounds.
4. NON eliminare né sovrascrivere .env.local.
5. Riavvia con: npm run dev
6. Nel browser esegui CTRL+F5 per ricaricare anche i fondali.

Non serve npm install e non serve eseguire SQL.

VERIFICHE E LIMITI
- Sintassi TSX verificata con TypeScript transpile.
- Tutti i fondali verificati a 2600x540 e con i percorsi usati da Phaser.
- Controllato che i popup letterali “CARICA!” e “SALTA!” non siano più generati dal boss.
- Non è stata eseguita una build Next.js completa nel progetto Windows dell'utente; la compilazione finale va confermata sul PC.
