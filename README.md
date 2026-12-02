# SLAMKADE

**OLD SCHOOL GAMES. NO ORDINARY RULES.**

Portale arcade indipendente di videogiochi originali.

## Fase 1 — Portale (completata)

Questa release implementa la **Fase 1** del progetto:

- Configurazione Next.js (App Router) + TypeScript + Tailwind CSS
- Identità visiva SLAMKADE (logo testuale aggressivo, palette nero/rosso/giallo/arancione)
- Homepage completa con hero, categorie, giochi popolari e novità
- Catalogo giochi con filtri (categoria, free/premium, ordinamento)
- Pagine dettaglio gioco (area Phaser predisposta)
- Pagine categorie
- Pagina Premium dimostrativa
- Ricerca client-side
- Layout responsive
- Navigazione completa
- Dati dimostrativi (6 giochi prototipo)

**Non inclusi in questa fase** (come da specifica):

- Backend / Supabase
- Autenticazione anonima / email
- Salvataggi
- Giochi reali (Phaser)
- Pagamenti

## Avvio

```bash
cd slamkade
npm install
npm run dev
```

Apri http://localhost:3000

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

## Struttura

```
src/
  app/
    page.tsx              → Homepage
    games/
      page.tsx            → Catalogo
      [slug]/page.tsx     → Dettaglio gioco
    categories/
      page.tsx
      [slug]/page.tsx
    premium/page.tsx
    search/page.tsx
  components/
    Header.tsx
    Footer.tsx
    Logo.tsx
    Hero.tsx
    GameCard.tsx
    CategoryCard.tsx
  data/
    games.ts              → Catalogo demo
    categories.ts
```

## Prossimi passi (Fase 2)

1. Collegamento Supabase
2. Identità anonima automatica
3. Collegamento email + OTP / magic link
4. Migrazione progressi
5. Salvataggi locali (IndexedDB) + cloud
6. Nickname e profilo
7. RLS e sicurezza

## Note

- Tutti i giochi sono marcati come prototipo o coming soon.
- Nessun contenuto protetto da copyright di terzi.
- L'area di gioco è un placeholder pronto per l'integrazione Phaser.
