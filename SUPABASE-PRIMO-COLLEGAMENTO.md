# SlamKade – primo collegamento Supabase

Questa patch attiva soltanto la creazione automatica della sessione anonima del visitatore.

## Requisiti

Nel file `.env.local`, nella cartella che contiene `package.json`, devono essere presenti:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
```

Sostituisci i valori di esempio con il Project URL e la Publishable key del progetto Supabase SlamKade. Non usare mai una Secret key o `service_role` nelle variabili `NEXT_PUBLIC_*`.

## Installazione

Da terminale, nella cartella del progetto:

```bash
npm install
npm run dev
```

Apri `http://localhost:3000`. La prima visita crea una sessione anonima; le visite successive riutilizzano la sessione salvata nel browser. Il trigger SQL già installato crea il record in `public.profiles`.

## Verifica

Nella homepage, alla sezione `PROGRESSI`, deve comparire `PROFILO OSPITE ATTIVO`.

In Supabase, apri Authentication → Users: deve comparire un utente anonimo. Nel Table Editor → `public.profiles` deve comparire una riga con lo stesso UUID.

Questa patch non implementa ancora il collegamento email, i salvataggi cloud né i preferiti: saranno attivati e testati dopo aver verificato la sessione anonima.
