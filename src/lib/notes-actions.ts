"use server";

import { createHash, randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isAdmin, signIn, signOut, tokenMatches } from "@/lib/admin";
import {
  BUCKET,
  db,
  hasStore,
  memory,
  NOTES_TAG,
  useMemoryStore,
} from "@/lib/notes";

export type WriteState = { ok: boolean; message: string; id?: string };

const MAX_BODY = 300;
const MAX_NAME = 12;
const MAX_PHOTO = 3 * 1024 * 1024;
/** A writer may leave this many stars per window. */
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/** Picture type from its first bytes: the file's own claim is not trusted. */
function sniffImage(bytes: Uint8Array): { ext: string; mime: string } | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    return { ext: "jpg", mime: "image/jpeg" };
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47)
    return { ext: "png", mime: "image/png" };
  if (
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  )
    return { ext: "webp", mime: "image/webp" };
  return null;
}

async function writerHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const salt = process.env.ROLLING_PAPER_ADMIN_TOKEN ?? "rolling-paper";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export async function createNote(_prev: WriteState, form: FormData): Promise<WriteState> {
  // A bot fills every field; a person never sees this one.
  if (String(form.get("website") ?? "")) return { ok: true, message: "별이 떠올랐어요." };

  if (!hasStore && !useMemoryStore)
    return { ok: false, message: "아직 준비 중이에요. 조금만 기다려 주세요." };

  const body = String(form.get("body") ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim();
  const nickname =
    String(form.get("nickname") ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_NAME) || "익명";

  if (!body) return { ok: false, message: "남기고 싶은 말을 적어 주세요." };
  if (body.length > MAX_BODY)
    return { ok: false, message: `${MAX_BODY}자까지 쓸 수 있어요.` };
  if ((body.match(/https?:\/\/|www\./gi) ?? []).length > 0)
    return { ok: false, message: "링크는 남길 수 없어요." };

  const ipHash = await writerHash();

  // Optional photo.
  let photo: { bytes: Uint8Array; ext: string; mime: string } | null = null;
  const file = form.get("photo");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_PHOTO)
      return { ok: false, message: "사진은 3MB 이하만 올릴 수 있어요." };
    const bytes = new Uint8Array(await file.arrayBuffer());
    const kind = sniffImage(bytes);
    if (!kind) return { ok: false, message: "JPG, PNG, WebP 사진만 올릴 수 있어요." };
    photo = { bytes, ...kind };
  }

  const id = randomUUID();
  const since = new Date(Date.now() - RATE_WINDOW_MS).toISOString();

  if (useMemoryStore) {
    const recent = memory.filter((n) => n.ip_hash === ipHash && n.created_at > since);
    if (recent.length >= RATE_LIMIT)
      return { ok: false, message: "잠시 후에 다시 남겨 주세요." };
    memory.push({
      id,
      body,
      nickname,
      ip_hash: ipHash,
      created_at: new Date().toISOString(),
      photo_path: photo
        ? `data:${photo.mime};base64,${Buffer.from(photo.bytes).toString("base64")}`
        : null,
    });
  } else {
    const supabase = db();
    const { count } = await supabase
      .from("rolling_paper_notes")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gt("created_at", since);
    if ((count ?? 0) >= RATE_LIMIT)
      return { ok: false, message: "잠시 후에 다시 남겨 주세요." };

    let photoPath: string | null = null;
    if (photo) {
      photoPath = `${id}.${photo.ext}`;
      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(photoPath, photo.bytes, { contentType: photo.mime });
      if (error) return { ok: false, message: "사진을 올리지 못했어요. 다시 시도해 주세요." };
    }

    const { error } = await supabase
      .from("rolling_paper_notes")
      .insert({ id, body, nickname, photo_path: photoPath, ip_hash: ipHash });
    if (error) {
      if (photoPath) await supabase.storage.from(BUCKET).remove([photoPath]);
      return { ok: false, message: "저장하지 못했어요. 다시 시도해 주세요." };
    }
  }

  updateTag(NOTES_TAG);
  return { ok: true, message: "별이 떠올랐어요.", id };
}

/** Owner only. Removes the note and its photo. */
export async function deleteNote(form: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;

  if (useMemoryStore) {
    const i = memory.findIndex((n) => n.id === id);
    if (i >= 0) memory.splice(i, 1);
  } else if (hasStore) {
    const supabase = db();
    const { data } = await supabase
      .from("rolling_paper_notes")
      .select("photo_path")
      .eq("id", id)
      .maybeSingle();
    await supabase.from("rolling_paper_notes").delete().eq("id", id);
    if (data?.photo_path) await supabase.storage.from(BUCKET).remove([data.photo_path]);
  }
  updateTag(NOTES_TAG);
}

export async function adminSignIn(_prev: { error: string }, form: FormData) {
  if (!tokenMatches(String(form.get("token") ?? ""))) return { error: "토큰이 맞지 않아요." };
  await signIn();
  redirect("/rolling-paper/admin");
}

export async function adminSignOut() {
  await signOut();
  redirect("/rolling-paper/admin");
}
