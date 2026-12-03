# SLAMKADE

**OLD SCHOOL GAMES. NO ORDINARY RULES.**

Portale arcade indipendente di videogiochi originali.

## Release: redesign visuale della Fase 1

Questa versione mantiene la struttura e le pagine della Fase 1 e rinnova la homepage seguendo il concept visivo approvato:

- Banner illustrato SLAMKADE a tutta larghezza con logo integrato
- Menu pulito, senza emoji e senza registrazione obbligatoria
- Hero BAD CITY panoramico con titolo e pulsanti HTML navigabili
- Sei categorie con artwork dedicato
- Copertine dei giochi e schede aggiornate
- Sezione progressi predisposta per la futura Fase 2
- Layout responsive per desktop, tablet e smartphone

## Funzionalità ancora escluse

- Backend / Supabase
- Autenticazione anonima / email
- Salvataggi locali e cloud
- Giochi reali (Phaser)
- Pagamenti e abbonamenti

## Avvio su Windows 11

Aprire il terminale nella cartella del progetto ed eseguire:

```bash
npm install
npm run dev
```

Aprire http://localhost:3000

Per fermare il server: `CTRL + C` nel terminale.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

## Struttura

```text
public/
  logo/header-banner.jpg
  covers/                    # copertine e illustrazione BAD CITY
  categories/                # artwork delle sei categorie
src/
  app/
    page.tsx                 # Homepage
    games/                   # Catalogo e pagine dettaglio
    categories/              # Categorie
    premium/page.tsx         # Pagina Premium dimostrativa
    search/page.tsx          # Ricerca
  components/
    Header.tsx
    Footer.tsx
    Logo.tsx
    Hero.tsx
    GameCard.tsx
    CategoryCard.tsx
  data/
    games.ts                 # Catalogo demo
    categories.ts
```

## Fasi successive

1. Collegamento Supabase
2. Identità anonima automatica
3. Collegamento email con OTP / magic link
4. Migrazione e salvataggio dei progressi
5. Nickname e profilo
6. RLS e sicurezza
7. Primo gioco funzionante: BAD CITY

## Note

- I giochi sono prototipi o in arrivo e non sono ancora giocabili.
- Gli asset grafici sono inclusi nella cartella `public`.
- Non sono inclusi backend, pagamenti o servizi esterni.
