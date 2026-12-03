# BAD CITY — prototipo giocabile V1

## Contenuto
- Beat 'em up 2D a scorrimento orizzontale, eseguito con Phaser 3.90.0.
- Personaggio principale con frame originali: idle, camminata, guardia, pugno, gancio e calcio.
- Nemici normali, pesanti e boss a ondate.
- Movimento, salto, pugno, calcio, vita, punteggio, eliminazioni, checkpoint e Game Over.
- Controlli touch per smartphone.
- Salvataggio di record, wave/checkpoint ed eliminazioni tramite il bridge SlamKade; fallback locale se il cloud non risponde.

## Installazione
Dopo aver copiato la patch nella cartella del progetto, eseguire `npm install phaser@3.90.0` per aggiornare `package.json` e `package-lock.json`. Poi `npm run dev`.

## Controlli
- A/D o frecce: movimento.
- Spazio: salto.
- J: pugno.
- K: calcio.
- L: gancio.
- Menu: Continua dall'ultimo checkpoint o Nuova partita.

## Limiti della V1
Questo è un primo prototipo giocabile, non una release completa. Non contiene ancora audio, livelli narrativi multipli, progressione inventario, controlli anti-cheat server-side o sincronizzazione frame-per-frame. Il checkpoint viene registrato al completamento di ogni wave; la sessione non viene ripresa nello stesso fotogramma.
