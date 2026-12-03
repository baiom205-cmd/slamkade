import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export type JsonValue = string | number | boolean | null | JsonObject | JsonValue[];
export interface JsonObject { [key: string]: JsonValue }

export interface GameProgressSnapshot {
  gameSlug: string;
  data: JsonObject;
  formatVersion: number;
  revision: number;
  updatedAt: string;
  source: "cloud" | "local";
}

export interface SaveProgressResult {
  stored: "cloud" | "local" | "failed";
  revision?: number;
  updatedAt: string;
  warning?: string;
}

export interface GameProgressBridge {
  /** Stable Supabase UUID for this visitor, anonymous or email-linked. */
  playerId: string | null;
  loadProgress(): Promise<GameProgressSnapshot | null>;
  saveProgress(data: JsonObject, formatVersion?: number): Promise<SaveProgressResult>;
}

const MAX_SAVE_BYTES = 256 * 1024;

function localKey(userId: string | null, gameSlug: string) {
  return `slamkade:save:${userId ?? "local-device"}:${gameSlug}`;
}

function assertGameSlug(slug: string) {
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) {
    throw new Error("Identificativo gioco non valido.");
  }
}

function assertSaveData(data: JsonObject) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Il salvataggio deve essere un oggetto JSON.");
  }
  let encoded: string;
  try {
    encoded = JSON.stringify(data);
  } catch {
    throw new Error("Il salvataggio contiene dati non serializzabili.");
  }
  if (new TextEncoder().encode(encoded).byteLength > MAX_SAVE_BYTES) {
    throw new Error("Il salvataggio supera il limite di 256 KB.");
  }
}

function readLocal(key: string, slug: string): GameProgressSnapshot | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameProgressSnapshot>;
    if (!parsed.data || typeof parsed.data !== "object" || Array.isArray(parsed.data)) return null;
    return {
      gameSlug: slug,
      data: parsed.data as JsonObject,
      formatVersion: Number(parsed.formatVersion) || 1,
      revision: Number(parsed.revision) || 0,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date(0).toISOString(),
      source: "local",
    };
  } catch {
    return null;
  }
}

function writeLocal(key: string, snapshot: GameProgressSnapshot): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(snapshot));
    return true;
  } catch {
    // Local storage can be unavailable (private browsing or quota). Cloud save is still attempted.
    return false;
  }
}

async function persistCloud(
  supabase: NonNullable<ReturnType<typeof getSupabaseBrowserClient>>,
  gameSlug: string,
  data: JsonObject,
  formatVersion: number,
): Promise<{ revision: number; updatedAt: string }> {
  const { data: result, error } = await supabase.rpc("save_game_progress", {
    p_game_slug: gameSlug,
    p_save_data: data,
    p_format_version: formatVersion,
  });
  if (error) throw error;
  const rawRow = Array.isArray(result) ? result[0] : result;
  const row = rawRow as { revision?: number | string; updated_at?: string } | null;
  return {
    revision: Number(row?.revision ?? 1),
    updatedAt: typeof row?.updated_at === "string" ? row.updated_at : new Date().toISOString(),
  };
}

export function createGameProgressBridge(
  gameSlug: string,
  playerId: string | null,
): GameProgressBridge {
  assertGameSlug(gameSlug);
  const key = localKey(playerId, gameSlug);

  return {
    playerId,

    async loadProgress() {
      const local = readLocal(key, gameSlug);
      const supabase = getSupabaseBrowserClient();
      if (!supabase || !playerId) return local;

      const { data, error } = await supabase
        .from("game_saves")
        .select("save_data, format_version, revision, updated_at")
        .eq("user_id", playerId)
        .eq("game_slug", gameSlug)
        .maybeSingle();

      if (error) {
        if (local) return local;
        throw new Error(`Impossibile caricare il salvataggio cloud: ${error.message}`);
      }
      if (!data) {
        if (!local) return null;
        // If a local save was made while offline, push it when connectivity returns.
        try {
          const synced = await persistCloud(supabase, gameSlug, local.data, local.formatVersion);
          const snapshot: GameProgressSnapshot = { ...local, ...synced, source: "cloud" };
          writeLocal(key, snapshot);
          return snapshot;
        } catch {
          return local;
        }
      }

      const cloudSnapshot: GameProgressSnapshot = {
        gameSlug,
        data: data.save_data as JsonObject,
        formatVersion: data.format_version,
        revision: Number(data.revision),
        updatedAt: data.updated_at,
        source: "cloud",
      };

      // If an offline local copy is newer, keep it available for the next save instead
      // of silently overwriting it with an older cloud snapshot.
      if (local && Date.parse(local.updatedAt) > Date.parse(cloudSnapshot.updatedAt)) {
        try {
          const synced = await persistCloud(supabase, gameSlug, local.data, local.formatVersion);
          const snapshot: GameProgressSnapshot = { ...local, ...synced, source: "cloud" };
          writeLocal(key, snapshot);
          return snapshot;
        } catch {
          return local;
        }
      }
      writeLocal(key, cloudSnapshot);
      return cloudSnapshot;
    },

    async saveProgress(data, formatVersion = 1) {
      assertSaveData(data);
      if (!Number.isInteger(formatVersion) || formatVersion < 1) {
        throw new Error("Versione formato salvataggio non valida.");
      }

      const updatedAt = new Date().toISOString();
      const previous = readLocal(key, gameSlug);
      const localSnapshot: GameProgressSnapshot = {
        gameSlug,
        data,
        formatVersion,
        revision: previous ? previous.revision + 1 : 1,
        updatedAt,
        source: "local",
      };
      const localAvailable = writeLocal(key, localSnapshot);

      const supabase = getSupabaseBrowserClient();
      if (!supabase || !playerId) {
        return {
          stored: localAvailable ? "local" : "failed",
          revision: localSnapshot.revision,
          updatedAt,
          warning: localAvailable ? undefined : "Il browser non ha consentito il salvataggio locale.",
        };
      }

      let synced: { revision: number; updatedAt: string };
      try {
        synced = await persistCloud(supabase, gameSlug, data, formatVersion);
      } catch (cause) {
        return {
          stored: localAvailable ? "local" : "failed",
          revision: localSnapshot.revision,
          updatedAt,
          warning: `Salvataggio cloud non riuscito${localAvailable ? "; progressi conservati sul dispositivo" : " e il browser non ha consentito la copia locale"}: ${cause instanceof Error ? cause.message : "errore sconosciuto"}`,
        };
      }

      const revision = synced.revision;
      const cloudUpdatedAt = synced.updatedAt;
      const cloudSnapshot: GameProgressSnapshot = {
        ...localSnapshot,
        revision,
        updatedAt: cloudUpdatedAt,
        source: "cloud",
      };
      writeLocal(key, cloudSnapshot);
      return { stored: "cloud", revision, updatedAt: cloudUpdatedAt };
    },
  };
}
