SLAMKADE – BAD CITY V3 + STANDARD SLAMMED!

Questa patch integra il boss "Il Sindaco" nella versione attuale di BAD CITY e conserva la schermata di sconfitta SLAMMED! tramite la costante condivisa GAME_DEFEAT_TITLE.

FILE INCLUSI
- src/games/modules/bad-city/Game.tsx (integrazione boss + titolo SLAMMED!)
- public/games/bad-city/bosses/il-sindaco.png (illustrazione boss)
- src/games/constants.ts (costante condivisa SLAMMED!)
- src/games/modules/DEFEAT-SCREEN-STANDARD.md (regola per tutti i giochi)

BOSS
- Compare alle wave multiple di 3, dopo i nemici normali.
- Attacchi: ravvicinato, carica e onda d'urto.
- Sotto il 50% della vita entra nella fase furiosa.
- Barra vita dedicata, avviso d'ingresso, scosse camera e ricompensa.

CONSERVATO
- SLAMMED! al posto di GAME OVER.
- Checkpoint e rollback: una sconfitta non avanza il checkpoint.
- Punteggio di checkpoint distinto dal record storico.
- Salvataggi Supabase e bridge esistenti.
- Controlli: A/D o frecce, SPAZIO, J, K, L.

INSTALLAZIONE
1. Ferma il server con CTRL+C.
2. Estrai il contenuto dello ZIP nella cartella slamkade-main (quella con package.json).
3. Sovrascrivi Game.tsx e constants.ts se Windows lo chiede.
4. Copia il file il-sindaco.png nel percorso indicato nello ZIP.
5. Non eliminare né sovrascrivere .env.local.
6. Riavvia con npm run dev.

Non serve npm install e non serve eseguire SQL: nessuna dipendenza o modifica database.

NOTA VERIFICA
La patch è derivata dal codice BAD CITY V3 e unita alla convenzione SLAMMED! condivisa. La sintassi TypeScript è stata verificata; il test completo di compilazione e gameplay va eseguito nel browser locale.
