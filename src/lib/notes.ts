import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

/** What the page may know about a note. Nothing that identifies the writer. */
export type Note = {
  id: string;
  body: string;
  nickname: string;
  photoUrl: string | null;
  createdAt: string;
};

export const NOTES_TAG = "rolling-paper";
export const BUCKET = "rolling-paper";
/** Stars drawn at once; older ones stay stored but leave the sky. */
const SKY_LIMIT = 150;

type Row = {
  id: string;
  body: string;
  nickname: string;
  photo_path: string | null;
  created_at: string;
};

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/** True when Supabase is configured. */
export const hasStore = Boolean(url && serviceKey);

/**
 * Without Supabase, `next dev` keeps notes in memory so the page can be tried
 * locally. Production never does this: an unconfigured site shows nothing.
 */
export const useMemoryStore = !hasStore && process.env.NODE_ENV !== "production";

/** The service role key bypasses row level security: it stays on the server. */
export function db(): SupabaseClient {
  return createClient(url!, serviceKey!, { auth: { persistSession: false } });
}

type Memory = (Row & { ip_hash: string })[];
const globalStore = globalThis as unknown as { __notes?: Memory };
export const memory = (globalStore.__notes ??= []);

function publicUrl(path: string | null) {
  if (!path) return null;
  // The dev store keeps the picture itself as a data URL.
  if (path.startsWith("data:")) return path;
  return `${url}/storage/v1/object/public/${BUCKET}/${path}`;
}

const toNote = (row: Row): Note => ({
  id: row.id,
  body: row.body,
  nickname: row.nickname,
  photoUrl: publicUrl(row.photo_path),
  createdAt: row.created_at,
});

/** Newest first. Cached until a note is added or deleted (updateTag). */
export async function getNotes(): Promise<Note[]> {
  "use cache";
  cacheTag(NOTES_TAG);
  cacheLife("hours");

  if (useMemoryStore) {
    return [...memory]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, SKY_LIMIT)
      .map(toNote);
  }
  if (!hasStore) return [];

  const { data, error } = await db()
    .from("rolling_paper_notes")
    .select("id, body, nickname, photo_path, created_at")
    .order("created_at", { ascending: false })
    .limit(SKY_LIMIT);
  if (error) throw new Error(`Could not read notes: ${error.message}`);
  return (data as Row[]).map(toNote);
}
