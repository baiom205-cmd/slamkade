# SLAMKADE

**OLD SCHOOL GAMES. NO ORDINARY RULES.**

Portale arcade indipendente di videogiochi originali, ispirato alle sale giochi classiche e progettato per giocare direttamente dal browser.

## Interfaccia arcade

- Homepage responsive con hero illustrato, barra generi, griglia giochi e pannelli laterali per classifiche e tornei.
- Navigazione desktop e mobile, ricerca e catalogo filtrabile.
- Classifiche e tornei sono attualmente anteprime grafiche: non mostrano ancora dati reali.
- Tema scuro con neon ciano, fucsia, viola e giallo.

## Aggiungere un gioco

Homepage, catalogo, ricerca, generi e pagine di dettaglio leggono il registro unico in `src/data/games.ts`.

Per un nuovo gioco Free:
1. Carica l'intera build web/HTML5 in `public/games/<slug>/`, con `index.html` come punto d'ingresso.
2. Carica la copertina in `public/covers/`.
3. Aggiungi un solo record a `src/data/games.ts`, con generi e categorie, stato, accesso e percorso del gioco.
4. Imposta `status: "live"`, `access: "free"` e `playUrl: "/games/<slug>/index.html"` quando il gioco è pronto.

La guida completa, con modello di record e limiti di sicurezza, è in [docs/ADDING_A_GAME.md](docs/ADDING_A_GAME.md).

**Attenzione Premium:** non caricare mai build Premium in `public/`. Prima di attivare i giochi a pagamento servono storage privato, autorizzazione server-side e verifica dell'abbonamento.

## Avvio in locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000

## Verifiche

```bash
npm run lint
npm run build
```

GitHub Actions esegue automaticamente ESLint e build di produzione sulle pull request verso `main`.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS v4

## Funzionalità non ancora attive

Backend e account, salvataggio dei progressi, punteggi/classifiche reali, tornei, pagamenti e accesso Premium protetto richiedono integrazioni server-side dedicate.
