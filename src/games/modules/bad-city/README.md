# BAD CITY — prototipo giocabile V1

Beat 'em up 2D realizzato con Phaser 3.90.0 e caricato tramite il registry lazy di SlamKade.

## Controlli desktop
- A / D oppure frecce sinistra/destra: muovi il personaggio.
- Spazio: salta.
- J: pugno.
- K: calcio.
- L: gancio.
- Clicca Continua o Nuova partita nel menu iniziale.

Su schermi stretti sono disponibili controlli touch.

## Progressi
Il bridge standard di SlamKade salva record, wave/checkpoint e eliminazioni. Il checkpoint viene registrato al completamento di ogni wave; la sessione corrente non viene salvata frame per frame. Il cloud richiede che la migration `save_game_progress` sia stata eseguita nel progetto Supabase. Se il cloud non è raggiungibile, il bridge usa il salvataggio locale come fallback.

## Asset
Gli otto frame del protagonista sono asset originali nella cartella `public/games/bad-city/`. I nemici e gli elementi dell'ambiente vengono disegnati a runtime con Phaser Graphics.
