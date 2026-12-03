# SlamKade — patch portale pronto per i giochi

## Installazione su Windows
1. Ferma il server locale con `CTRL + C`.
2. Estrai questo ZIP nella cartella `slamkade-main` che contiene `package.json`.
3. Conferma la sostituzione dei file quando Windows lo chiede.
4. **Non cancellare e non sovrascrivere `.env.local`.**
5. Non serve `npm install`: questa patch non aggiunge dipendenze.
6. Riavvia con `npm run dev` e controlla `/games` e `/games/bad-city`.

## File invariati
- `public/` (banner, logo, copertine e categorie)
- `src/components/Header.tsx` e `src/components/Logo.tsx`
- `src/components/SupabaseAuthProvider.tsx`
- `src/lib/supabase/client.ts`
- `.env.local`

Il pannello PROGRESSI include il flusso email con magic link già usato e verificato; non è stato convertito a OTP numerico.

## SQL da eseguire in Supabase
Aprire SQL Editor e avviare una sola volta:
`supabase/migrations/202612020002_game_save_rpc.sql`

La migration crea la funzione `save_game_progress`, che scrive i dati del gioco per `auth.uid()` e incrementa la revisione in modo atomico. Non elimina né ricrea tabelle. È richiesta prima di attivare il salvataggio cloud di un gioco.

## Stato
La piattaforma è predisposta per i moduli indipendenti, ma i sei titoli restano prototipi/in arrivo: nessun gioco viene dichiarato giocabile in questa patch.
