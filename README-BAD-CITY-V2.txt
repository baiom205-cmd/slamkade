SLAMKADE – BAD CITY V2
=====================

CONTENUTO DELLA PATCH
- src/games/modules/bad-city/Game.tsx
- public/games/bad-city/enemies/*.png (8 pose originali del nemico)

COSA CAMBIA
- Nemici illustrati in stile fumetto con animazioni di camminata, attacco, reazione al colpo e caduta.
- Varianti thug/heavy/boss ottenute con dimensioni, tinta, resistenza e tempi di attacco differenti.
- Attacchi nemici con avviso visivo prima dell'impatto.
- Barre della salute per nemici feriti, heavy e boss.
- Effetti d'impatto, numeri danno, punti fluttuanti, tremolio camera.
- Combo e carica del Gancio Speciale.
- Gancio Speciale disponibile con L su PC e pulsante SPECIALE su touch quando la carica arriva al 100%.
- Scenario arricchito con auto, lampioni, barili con fiamme, manifesti e pozzanghere.
- Ombre dinamiche per protagonista e nemici.
- Pulizia delle ombre/barre/indicatori quando si ricomincia una partita.

CHECKPOINT
La logica del checkpoint V3 è mantenuta: il salvataggio del punteggio/wave al checkpoint resta separato dal record storico. La patch non modifica SQL e non cambia la struttura delle tabelle.

INSTALLAZIONE
1. Ferma il server locale con CTRL+C.
2. Estrai il contenuto dello ZIP nella cartella principale slamkade-main, quella che contiene package.json.
3. Conferma la sostituzione di Game.tsx e consenti la creazione della cartella public/games/bad-city/enemies.
4. Avvia il progetto con: npm run dev
5. Apri: http://localhost:3000/games/bad-city

Non sostituire né eliminare .env.local. Non serve eseguire SQL.
Non sono state aggiunte dipendenze npm: Phaser è già richiesto dal prototipo precedente.

CONTROLLI
A/D o frecce: movimento
SPAZIO: salto
J: pugno
K: calcio
L: gancio; diventa GANCIO SPECIALE quando la barra è al 100%
Su mobile sono presenti anche i pulsanti touch, incluso SPECIALE.

NOTA DI VERIFICA
La patch è stata sottoposta a controllo sintattico TypeScript e controllo dei percorsi asset nel pacchetto. Non è stata eseguita una build Next.js completa in questo ambiente; la verifica di runtime va completata sul PC con npm run dev.
