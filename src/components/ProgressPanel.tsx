"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useSlamkadeAuth } from "@/components/SupabaseAuthProvider";

type Flow = "link" | "recover" | null;

const nicknamePattern = /^[A-Za-z0-9_-]{3,20}$/;

function readableError(message: string) {
  const lower = message.toLowerCase();

  if (lower.includes("already registered") || lower.includes("already been registered") || lower.includes("already exists")) {
    return "Questa email è già associata a un profilo SlamKade. Usa «Recupera il mio profilo» invece di collegarla a questo profilo ospite.";
  }
  if (lower.includes("duplicate key") || lower.includes("profiles_nickname_ci_unique")) {
    return "Questo nickname è già utilizzato. Scegline un altro.";
  }
  if (lower.includes("profiles_nickname_format") || lower.includes("check constraint")) {
    return "Il nickname deve contenere da 3 a 20 caratteri: lettere, numeri, trattino o underscore.";
  }
  if (lower.includes("rate limit") || lower.includes("too many requests")) {
    return "Hai richiesto troppe email in poco tempo. Attendi un minuto e riprova.";
  }
  return message;
}

async function saveNickname(user: User, nickname: string) {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error("Configurazione Supabase non disponibile.");

  const cleanNickname = nickname.trim();
  if (!nicknamePattern.test(cleanNickname)) {
    throw new Error("Il nickname deve contenere da 3 a 20 caratteri: lettere, numeri, trattino o underscore.");
  }

  const { error } = await supabase
    .from("profiles")
    .update({ nickname: cleanNickname })
    .eq("id", user.id);

  if (error) throw new Error(readableError(error.message));
  return cleanNickname;
}

export default function ProgressPanel() {
  const { status, user, error: authError } = useSlamkadeAuth();

  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [flow, setFlow] = useState<Flow>(null);
  const [busy, setBusy] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showRecovery, setShowRecovery] = useState(false);

  const isAnonymous = Boolean(user?.is_anonymous);
  const isConnected = Boolean(user && !user.is_anonymous);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user) {
        setNickname("");
        return;
      }

      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;

      setProfileLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("nickname")
        .eq("id", user.id)
        .maybeSingle();

      if (!active) return;

      if (!error && data?.nickname) {
        setNickname(data.nickname);
      } else if (!data?.nickname && typeof user.user_metadata?.nickname === "string") {
        setNickname(user.user_metadata.nickname);
      }

      setProfileLoading(false);
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    if (isConnected) {
      setFlow(null);
      setOtp("");
      setShowRecovery(false);
      setNotice("Il profilo è collegato. La stessa email ti permetterà di recuperarlo da altri dispositivi.");
      setActionError(null);
    }
  }, [isConnected]);

  const statusCopy = useMemo(() => {
    if (status === "loading") {
      return {
        heading: "Prepariamo il tuo profilo giocatore…",
        description: "Stiamo creando la tua identità di gioco. Puoi continuare a esplorare SlamKade.",
        label: "CONNESSIONE",
        className: "border-zinc-600 bg-zinc-900 text-zinc-300",
      };
    }
    if (status === "unconfigured") {
      return {
        heading: "Il profilo giocatore sarà attivato a breve.",
        description: "Completa la configurazione locale di Supabase per attivare l'accesso ospite.",
        label: "CONFIGURAZIONE IN ATTESA",
        className: "border-zinc-600 bg-zinc-900 text-zinc-300",
      };
    }
    if (status === "error") {
      return {
        heading: "Non siamo riusciti ad attivare il profilo.",
        description: authError ?? "Controlla la connessione e la configurazione Supabase.",
        label: "CONNESSIONE DA VERIFICARE",
        className: "border-red-800 bg-red-950/50 text-red-300",
      };
    }
    if (isConnected) {
      return {
        heading: "Il tuo profilo è collegato.",
        description: "La tua email è verificata. Potrai usare lo stesso indirizzo per recuperare il profilo da altri dispositivi.",
        label: "EMAIL COLLEGATA",
        className: "border-green-700 bg-green-950/60 text-green-300",
      };
    }
    return {
      heading: "Il tuo profilo ospite è attivo.",
      description: "Gioca subito senza registrarti. Collega facoltativamente un'email per ritrovare il profilo su altri dispositivi.",
      label: "PROFILO OSPITE ATTIVO",
      className: "border-green-700 bg-green-950/60 text-green-300",
    };
  }, [status, authError, isConnected]);

  async function handleConnectEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError(null);
    setNotice(null);

    if (!user || !isAnonymous) {
      setActionError("La sessione ospite non è disponibile. Aggiorna la pagina e riprova.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setActionError("Inserisci un indirizzo email valido.");
      return;
    }

    setBusy(true);
    try {
      // Save the nickname against the existing anonymous UUID before linking the email.
      await saveNickname(user, nickname);

      const supabase = getSupabaseBrowserClient();
      if (!supabase) throw new Error("Configurazione Supabase non disponibile.");

      const { error } = await supabase.auth.updateUser(
        { email: cleanEmail },
        { emailRedirectTo: `${window.location.origin}/` },
      );

      if (error) throw new Error(readableError(error.message));

      setFlow("link");
      setNotice(
        "Richiesta inviata. Controlla la posta e conferma il nuovo indirizzo dal messaggio Supabase. Se ricevi un codice numerico invece del link, inseriscilo qui sotto. Non chiudere questa sessione finché non hai completato la verifica.",
      );
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Non è stato possibile collegare l'email.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRecover(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError(null);
    setNotice(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setActionError("Inserisci l'indirizzo email usato per il tuo profilo SlamKade.");
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setActionError("Configurazione Supabase non disponibile.");
      return;
    }

    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: `${window.location.origin}/`,
        },
      });

      if (error) throw new Error(readableError(error.message));

      setFlow("recover");
      setNotice(
        "Richiesta di recupero inviata. Apri il link ricevuto nella stessa finestra o scheda del browser. Se l'email contiene un codice numerico, puoi inserirlo qui sotto.",
      );
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Non è stato possibile avviare il recupero.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError(null);
    setNotice(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = otp.replace(/\s/g, "");
    if (!cleanEmail || !/^\d{6,10}$/.test(cleanOtp)) {
      setActionError("Inserisci l'email e il codice numerico ricevuto.");
      return;
    }
    if (!flow) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setActionError("Configurazione Supabase non disponibile.");
      return;
    }

    setBusy(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: flow === "link" ? "email_change" : "email",
      });
      if (error) throw new Error(readableError(error.message));

      await supabase.auth.refreshSession();
      setOtp("");
      setFlow(null);
      setNotice("Verifica completata. Stiamo aggiornando il tuo profilo SlamKade.");
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Codice non valido o scaduto.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRefreshAfterEmailConfirmation() {
    setActionError(null);
    setNotice(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setActionError("Configurazione Supabase non disponibile.");
      return;
    }

    setBusy(true);
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) throw error;

      if (data.session?.user && !data.session.user.is_anonymous) {
        setFlow(null);
        setNotice("Email verificata e profilo collegato correttamente.");
      } else {
        setNotice("La conferma non risulta ancora completata. Apri il messaggio più recente ricevuto da Supabase e clicca sul link di conferma; poi riprova.");
      }
    } catch (cause) {
      setActionError(cause instanceof Error ? readableError(cause.message) : "Non è stato possibile aggiornare la sessione.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateNickname(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError(null);
    setNotice(null);

    if (!user || !isConnected) {
      setActionError("Collega prima un'email al profilo.");
      return;
    }

    setBusy(true);
    try {
      const saved = await saveNickname(user, nickname);
      setNickname(saved);
      setNotice("Nickname aggiornato correttamente.");
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Non è stato possibile aggiornare il nickname.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="progressi" className="progress-strip mx-auto my-9 max-w-[1490px] px-4 md:px-6">
      <div className="progress-strip-inner">
        <div className="min-w-0 flex-1">
          <span className="eyebrow">IL TUO ARCADE, OVUNQUE</span>
          <h2>{statusCopy.heading}</h2>
          <p>{statusCopy.description}</p>

          {status === "anonymous" && !showRecovery && (
            <div className="mt-5 max-w-2xl">
              <form onSubmit={handleConnectEmail} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <label className="block text-left">
                  <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-zinc-300">Nickname giocatore</span>
                  <input
                    value={nickname}
                    onChange={(event) => setNickname(event.target.value)}
                    autoComplete="nickname"
                    minLength={3}
                    maxLength={20}
                    pattern="[A-Za-z0-9_-]{3,20}"
                    required
                    placeholder="Es. DARKPLAYER92"
                    className="w-full rounded-md border border-zinc-700 bg-black/70 px-3 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400"
                  />
                </label>
                <label className="block text-left">
                  <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-zinc-300">La tua email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                    placeholder="nome@email.com"
                    className="w-full rounded-md border border-zinc-700 bg-black/70 px-3 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400"
                  />
                </label>
                <button
                  type="submit"
                  disabled={busy || profileLoading}
                  className="btn-primary min-h-[42px] rounded-md px-4 py-2 text-[10px] uppercase tracking-wide disabled:cursor-wait disabled:opacity-60"
                >
                  {busy ? "INVIO..." : "COLLEGA EMAIL"}
                </button>
              </form>
              <p className="mt-2 text-[10px] leading-relaxed text-zinc-500">
                Nessuna password. L&apos;email resta privata; nelle classifiche verrà mostrato solo il nickname.
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowRecovery(true);
                  setFlow(null);
                  setActionError(null);
                  setNotice(null);
                }}
                className="mt-3 text-xs font-bold text-yellow-400 underline-offset-4 hover:underline"
              >
                Hai già un profilo? Recuperalo
              </button>
            </div>
          )}

          {status === "anonymous" && showRecovery && (
            <div className="mt-5 max-w-xl">
              <form onSubmit={handleRecover} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <label className="block flex-1 text-left">
                  <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-zinc-300">Email del tuo profilo</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                    placeholder="nome@email.com"
                    className="w-full rounded-md border border-zinc-700 bg-black/70 px-3 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400"
                  />
                </label>
                <button type="submit" disabled={busy} className="btn-primary min-h-[42px] rounded-md px-4 py-2 text-[10px] uppercase tracking-wide disabled:opacity-60">
                  {busy ? "INVIO..." : "INVIA RECUPERO"}
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  setShowRecovery(false);
                  setFlow(null);
                  setActionError(null);
                  setNotice(null);
                }}
                className="mt-3 text-xs font-bold text-yellow-400 underline-offset-4 hover:underline"
              >
                ← Torna al collegamento email
              </button>
            </div>
          )}

          {isConnected && (
            <div className="mt-5 max-w-xl">
              <form onSubmit={handleUpdateNickname} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <label className="block flex-1 text-left">
                  <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-zinc-300">Il tuo nickname</span>
                  <input
                    value={nickname}
                    onChange={(event) => setNickname(event.target.value)}
                    autoComplete="nickname"
                    minLength={3}
                    maxLength={20}
                    pattern="[A-Za-z0-9_-]{3,20}"
                    required
                    placeholder="Scegli un nickname"
                    className="w-full rounded-md border border-zinc-700 bg-black/70 px-3 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400"
                  />
                </label>
                <button type="submit" disabled={busy || profileLoading} className="btn-secondary min-h-[42px] rounded-md px-4 py-2 text-[10px] uppercase tracking-wide disabled:opacity-60">
                  {busy ? "SALVATAGGIO..." : "SALVA NICKNAME"}
                </button>
              </form>
              {user?.email && (
                <p className="mt-2 text-[10px] text-zinc-500">Email collegata: {user.email}</p>
              )}
            </div>
          )}

          {flow && (
            <form onSubmit={handleVerifyCode} className="mt-4 flex max-w-xl flex-col gap-2 sm:flex-row sm:items-end">
              <label className="block flex-1 text-left">
                <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-zinc-300">Hai ricevuto un codice?</span>
                <input
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 10))}
                  maxLength={10}
                  placeholder="Inserisci il codice"
                  className="w-full rounded-md border border-zinc-700 bg-black/70 px-3 py-2.5 text-sm tracking-[0.2em] text-white outline-none placeholder:tracking-normal placeholder:text-zinc-600 focus:border-yellow-400"
                />
              </label>
              <button type="submit" disabled={busy || otp.length < 6} className="btn-secondary min-h-[42px] rounded-md px-4 py-2 text-[10px] uppercase tracking-wide disabled:opacity-50">
                VERIFICA CODICE
              </button>
            </form>
          )}

          {flow === "link" && status === "anonymous" && (
            <button
              type="button"
              onClick={() => void handleRefreshAfterEmailConfirmation()}
              disabled={busy}
              className="mt-3 rounded border border-zinc-700 bg-zinc-900 px-3 py-2 text-[10px] font-black tracking-wide text-yellow-300 hover:border-yellow-400 disabled:opacity-50"
            >
              HO CONFERMATO IL LINK — AGGIORNA PROFILO
            </button>
          )}

          {notice && <p role="status" className="mt-3 max-w-2xl text-xs leading-relaxed text-green-300">{notice}</p>}
          {actionError && <p role="alert" className="mt-3 max-w-2xl text-xs leading-relaxed text-red-300">{actionError}</p>}
        </div>

        <span className={`mt-4 inline-flex shrink-0 self-start rounded border px-3 py-2 text-[10px] font-black tracking-wider md:mt-0 ${statusCopy.className}`}>
          {statusCopy.label}
        </span>
      </div>
    </section>
  );
}
