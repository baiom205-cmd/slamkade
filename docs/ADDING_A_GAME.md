# Aggiungere un gioco a SlamKade

La homepage, il catalogo, le categorie, la ricerca e le pagine di dettaglio leggono tutte il registro centrale `src/data/games.ts`. Non creare una pagina React dedicata per ogni nuovo gioco.

## Procedura standard per giochi Free

1. Crea una cartella con lo slug del gioco: `public/games/<slug>/`.
2. Carica in quella cartella il pacchetto HTML5 esportato dal motore di gioco. Il file di ingresso deve chiamarsi `index.html`.
3. Carica la copertina in `public/covers/<slug>.jpg` (oppure usa un formato supportato da Next Image e aggiorna il percorso).
4. Aggiungi un solo oggetto all'array `games` in `src/data/games.ts`.
5. Imposta `access: "free"`, `status: "live"` e `playUrl: "/games/<slug>/index.html"` quando il gioco è pronto per il pubblico.
6. Imposta `featured: true` se deve apparire nella sezione In evidenza.
7. Verifica build, pagina del gioco e avvio da desktop e smartphone prima della pubblicazione.

## Modello di registrazione

```ts
{
  id: "my-new-game",
  slug: "my-new-game",
  title: "MY NEW GAME",
  shortDescription: "Una frase breve per le schede.",
  description: "Descrizione completa del gioco.",
  categories: ["classic-arcade"],
  genres: ["retro-classics"],
  ratings: ["humor"],
  access: "free",
  status: "live",
  coverImage: "/covers/my-new-game.jpg",
  coverGradient: "from-cyan-800 via-blue-700 to-indigo-800",
  featured: true,
  playUrl: "/games/my-new-game/index.html",
  popularity: 50,
  releaseDate: "2026-12-11",
  tags: ["arcade", "action"]
}
```

Assegna anche uno o più generi arcade (`genres`) definiti in `src/data/genres.ts`. I generi possono descrivere il gameplay (corse, platform, puzzle...) oppure la linea editoriale del titolo: `Spicy` e `Banned`. `Spicy` identifica contenuti dal tono adulto/sensuale; `Banned` è un’etichetta editoriale da assegnare solo ai giochi che SlamKade decide di classificare così. `categories` continua a descrivere il tema/classificazione del gioco. Usa solo valori definiti nei tipi di `src/data/games.ts` e nelle liste dedicate.

## Cosa si aggiorna automaticamente

- La homepage: giochi giocabili, in evidenza, più popolari, novità e prossime uscite.
- Il catalogo e le schede gioco.
- Le pagine delle categorie.
- La ricerca per titolo, descrizione, tag e categoria.
- La pagina di dettaglio e l'area di gioco incorporata.
- I filtri per stato, accesso, categoria e ordinamento.

## Contratto del pacchetto di gioco

- Il gioco deve essere esportato come build web/HTML5 autonoma.
- Il punto d'ingresso deve essere `index.html`.
- Tutti gli asset del gioco devono usare percorsi relativi alla cartella del gioco.
- Il gioco deve adattarsi al contenitore (responsive) e gestire input touch se destinato a smartphone.
- Non dipendere da percorsi locali del computer dello sviluppatore.
- Se il motore esporta file aggiuntivi (JS, CSS, immagini, audio, data), carica l'intera cartella, mantenendo la struttura generata dal motore.

## Attenzione: contenuti Premium

La cartella Next.js `public/` è accessibile pubblicamente. Non caricare lì build di giochi Premium o contenuti che devono essere protetti. Per ora le schede Premium restano visibili ma il player non avvia il gioco. Prima di pubblicare titoli Premium serviranno storage privato, autorizzazione lato server e verifica dell'abbonamento: nascondere un link nell'interfaccia non è una protezione.

## Limite importante della prima versione

Questa procedura gestisce giochi web statici/HTML5 Free e li incorpora nella scheda standard. Non configura ancora automaticamente account, salvataggio dei punteggi, classifiche, acquisti Premium o API di gioco: questi servizi richiederanno un'integrazione condivisa separata, non una riscrittura della homepage.
