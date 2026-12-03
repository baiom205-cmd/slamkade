# SlamKade - collegamento email e recupero profilo

Questa patch estende l'autenticazione anonima già verificata.

## Cosa aggiunge
- Salvataggio del nickname in `public.profiles` (3-20 caratteri: lettere, numeri, `_` e `-`).
- Collegamento dell'email al profilo anonimo esistente tramite `auth.updateUser({ email })`. L'UUID resta lo stesso.
- Verifica tramite link email Supabase; è disponibile anche l'inserimento manuale del codice se il template del progetto lo invia.
- Recupero da un altro browser/dispositivo tramite `signInWithOtp` con `shouldCreateUser: false`.
- Aggiornamento del nickname per gli utenti già collegati.
- Nessuna email viene salvata nella tabella pubblica `profiles`.

## Requisiti già configurati nel progetto Supabase
- Anonymous sign-ins abilitato.
- Manual linking abilitato.
- Email provider abilitato e conferma email attiva.
- Magic link / email OTP abilitato.
- Site URL e Redirect URL comprendono `http://localhost:3000`.

## Installazione
1. Arrestare il server con Ctrl+C.
2. Estrarre la patch nella cartella principale del progetto (quella che contiene `package.json`) e sovrascrivere i file.
3. Non cancellare `.env.local`.
4. Eseguire `npm run dev`. Non sono state aggiunte dipendenze.

## Limiti dell'email Supabase integrata
Il servizio email predefinito Supabase è pensato per test, non per il lancio pubblico; può limitare i destinatari ai membri del progetto e applicare limiti molto bassi. Per testare usare prima un indirizzo email appartenente al team Supabase. Prima del lancio, configurare un SMTP personalizzato e verificare mittente e dominio.

Il template email predefinito può inviare un link invece del codice numerico. La schermata mostra entrambe le possibilità: cliccare il link oppure inserire il codice, se presente. Per personalizzare i template con un vero OTP numerico servirà SMTP personalizzato.

## Nota sui salvataggi
Questa patch collega e recupera l'identità e il nickname. Non sincronizza ancora lo stato delle partite: i giochi attuali sono prototipi e non producono ancora dati di partita. La tabella `game_saves` è già predisposta; la sincronizzazione verrà collegata al primo gioco funzionante (BAD CITY), con gestione delle versioni e dei conflitti.
