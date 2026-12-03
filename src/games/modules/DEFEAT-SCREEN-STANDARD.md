# Regola comune: schermata di sconfitta SlamKade

In tutti i giochi SlamKade, quando il giocatore perde una vita/partita e viene mostrata la schermata finale di sconfitta, il titolo deve essere **SLAMMED!** e non "Game Over".

Per mantenere il testo coerente tra giochi Phaser, React o altri motori, importare la costante condivisa:

```ts
import { GAME_DEFEAT_TITLE } from "@/games/constants";
```

Usare `GAME_DEFEAT_TITLE` nel titolo della schermata di sconfitta. I pulsanti e le regole di ripresa (retry, checkpoint, nuova partita) restano specifici di ciascun gioco. Non cambiare punteggi, checkpoint o salvataggi quando si applica questa convenzione grafica.
