"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthStatus = "loading" | "unconfigured" | "anonymous" | "email" | "error";

type AuthContextValue = {
  status: AuthStatus;
  user: User | null;
  error: string | null;
};

const AuthContext = createContext<AuthContextValue>({
  status: "loading",
  user: null,
  error: null,
});

// Avoid duplicate anonymous sign-ins during React Strict Mode's development remount.
let anonymousSignInInFlight: Promise<User> | null = null;

async function ensureVisitorSession(): Promise<User> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    throw new Error("Configurazione Supabase mancante.");
  }

  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;

  if (sessionData.session?.user) {
    return sessionData.session.user;
  }

  if (!anonymousSignInInFlight) {
    anonymousSignInInFlight = (async () => {
      const { data, error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
      if (!data.user) throw new Error("Supabase non ha restituito un profilo giocatore.");
      return data.user;
    })().finally(() => {
      anonymousSignInInFlight = null;
    });
  }

  return anonymousSignInInFlight;
}

export function SupabaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setStatus("unconfigured");
      return () => {
        mounted = false;
      };
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setStatus(
        nextUser ? (nextUser.is_anonymous ? "anonymous" : "email") : "loading",
      );
      setError(null);
    });

    void ensureVisitorSession()
      .then((nextUser) => {
        if (!mounted) return;
        setUser(nextUser);
        setStatus(nextUser.is_anonymous ? "anonymous" : "email");
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!mounted) return;
        const message = cause instanceof Error ? cause.message : "Errore di autenticazione.";
        setError(message);
        setStatus("error");
      });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({ status, user, error }), [status, user, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useSlamkadeAuth() {
  return useContext(AuthContext);
}
