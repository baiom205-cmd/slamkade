# SlamKade — struttura pronta per integrare i giochi

## Cosa è stato predisposto
- Catalogo con motore dichiarato per titolo (`phaser` o `react`).
- Un `GamePlayer` standard, responsive e con fullscreen.
- Registry di caricamento lazy per mantenere separato il bundle di ogni gioco.
- Contratto comune `GameRuntimeProps` e `GameProgressBridge`.
- Salvataggio JSON per singolo utente/gioco, con cache locale e sincronizzazione Supabase.
- RPC SQL atomica che incrementa la revisione del salvataggio e rispetta RLS.

## Aggiungere un gioco
1. Creare `src/games/modules/<slug>/Game.tsx`.
2. Il componente deve esportare `default` e ricevere `GameRuntimeProps`.
3. Aggiungere in `src/games/registry.ts` un loader dinamico per lo slug.
4. Integrare caricamento e salvataggio usando `bridge.loadProgress()` e `bridge.saveProgress(data, formatVersion)`.
5. Testare desktop, mobile, pausa/ripresa, salvataggi e gestione errori.
6. Solo alla fine impostare `status: "live"` in `src/data/games.ts`.

## Phaser
Phaser non è installato nella base del portale. Verrà aggiunto quando inizierà BAD CITY, evitando di aumentare ora dimensioni e dipendenze del portale. Il modulo Phaser sarà caricato solo attraverso il loader del gioco.

## Salvataggi
La cache locale è un fallback sul dispositivo. Il salvataggio cloud usa `public.game_saves` e richiede la migration `202612020002_game_save_rpc.sql`, da eseguire in Supabase prima di attivare i moduli che chiamano `saveProgress`.

Ogni gioco deve mantenere il proprio `game_slug` e incrementare `saveFormatVersion` quando cambia in modo incompatibile il formato dei dati. La funzione SQL limita ogni payload a 256 KB.

## Sicurezza e classifiche
RLS limita i salvataggi al proprietario dell'UUID Supabase. Non usare mai chiavi `service_role` nel browser. I punteggi per classifiche pubbliche non sono inclusi in questa fase: dovranno essere validati lato server/anti-cheat prima di diventare affidabili.

## Stato attuale
I sei titoli del catalogo sono ancora prototipi o in arrivo. Il player standard è pronto, ma nessun gioco è dichiarato giocabile finché il suo modulo non esiste, è registrato e viene testato.
