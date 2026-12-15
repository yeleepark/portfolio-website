"use client";

import dynamic from "next/dynamic";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import type { Note } from "@/lib/notes";
import { createNote, type WriteState } from "@/lib/notes-actions";
import { useSkyMode } from "@/lib/useSkyMode";

// three.js is large and only the browser can draw it: load it on its own.
const StarField = dynamic(() => import("./StarField").then((m) => m.StarField), {
  ssr: false,
});

const MAX_BODY = 300;
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

/** Letters: a sky with one star (or paper plane) per letter, and the dialogs. */
export function Letters({ notes, ownerName }: { notes: readonly Note[]; ownerName: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [writing, setWriting] = useState(false);
  const [flat, setFlat] = useState(false);
  const [toast, setToast] = useState("");
  const mode = useSkyMode();

  const index = notes.findIndex((n) => n.id === openId);
  const note = index >= 0 ? notes[index] : null;
  const select = useCallback((id: string) => setOpenId(id), []);
  const unsupported = useCallback(() => setFlat(true), []);

  return (
    <>
      <div className="relative h-[min(74svh,700px)] min-h-[420px] overflow-hidden rounded-sm border border-line sky">
        {flat ? null : <StarField mode={mode} notes={notes} onSelect={select} onUnsupported={unsupported} />}

        <p className="pointer-events-none absolute left-4 top-4 m-0 font-mono text-[11px] text-muted">
          {notes.length === 0 ? "아직 편지가 없어요" : `편지 ${notes.length}통`}
        </p>
        <p className="pointer-events-none absolute bottom-4 left-4 m-0 hidden font-mono text-[11px] text-muted min-[701px]:block">
          {notes.length === 0 ? "첫 번째 편지를 남겨 주세요" : "눌러서 편지를 읽어 보세요"}
        </p>
        <button
          type="button"
          onClick={() => setWriting(true)}
          className="absolute bottom-4 right-4 cursor-pointer border border-ink bg-ink px-4 py-2 font-mono text-xs text-bg transition-colors hover:bg-transparent hover:text-ink"
        >
          편지 남기기 ✦
        </button>
        {toast && (
          <p
            role="status"
            className="absolute left-1/2 top-4 m-0 -translate-x-1/2 bg-ink px-3 py-1.5 font-mono text-[11px] text-bg"
          >
            {toast}
          </p>
        )}
      </div>

      {/* The way in for keyboards and screen readers; also the fallback without WebGL. */}
      <ul
        aria-label="남겨진 편지 목록"
        className={
          flat
            ? "m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 min-[701px]:grid-cols-2"
            : "sr-only"
        }
      >
        {notes.map((n) => (
          <li key={n.id}>
            <button
              type="button"
              onClick={() => setOpenId(n.id)}
              className="w-full cursor-pointer border border-line bg-transparent p-4 text-left font-body text-sm text-ink"
            >
              <span className="block font-mono text-[11px] text-muted">
                {n.nickname} · {formatDate(n.createdAt)}
              </span>
              <span className="line-clamp-2">{n.body}</span>
            </button>
          </li>
        ))}
      </ul>

      <ReadDialog
        note={note}
        hasNewer={index > 0}
        hasOlder={index >= 0 && index < notes.length - 1}
        onNewer={() => setOpenId(notes[index - 1].id)}
        onOlder={() => setOpenId(notes[index + 1].id)}
        onClose={() => setOpenId(null)}
      />
      <WriteDialog
        open={writing}
        ownerName={ownerName}
        onClose={() => setWriting(false)}
        onDone={(message) => {
          setWriting(false);
          setToast(message);
          window.setTimeout(() => setToast(""), 3500);
        }}
      />
    </>
  );
}

/** A native dialog kept in step with an `open` flag. */
function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const props = {
    ref,
    onClose,
    // A click on the backdrop lands on the dialog itself, not on its content.
    onClick: (e: React.MouseEvent<HTMLDialogElement>) => {
      if (e.target === e.currentTarget) e.currentTarget.close();
    },
  };
  return props;
}

function ReadDialog({
  note,
  hasNewer,
  hasOlder,
  onNewer,
  onOlder,
  onClose,
}: {
  note: Note | null;
  hasNewer: boolean;
  hasOlder: boolean;
  onNewer: () => void;
  onOlder: () => void;
  onClose: () => void;
}) {
  const dialog = useDialog(note !== null, onClose);
  // Keep the last note on screen while the dialog fades out.
  const [shown, setShown] = useState<Note | null>(note);
  if (note && note !== shown) setShown(note);
  const n = note ?? shown;

  return (
    <dialog
      {...dialog}
      aria-label="남겨진 편지"
      className="m-auto max-h-[92svh] w-[min(92vw,440px)] overflow-visible border-0 bg-transparent p-0 text-[#232321] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {n && (
        <article className="paper relative max-h-[90svh] overflow-y-auto bg-[#f6f0e0] p-5 shadow-[0_24px_60px_rgb(0_0_0/0.5)]">
          {n.photoUrl && (
            // A photo is already compressed by the browser that sent it.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={n.photoUrl}
              alt={`${n.nickname}님이 남긴 사진`}
              loading="lazy"
              className="mb-4 block max-h-[46svh] w-full bg-[#ddd3c0] object-cover"
            />
          )}
          <p className="m-0 whitespace-pre-wrap break-words font-body text-[15px] leading-[1.75]">
            {n.body}
          </p>
          <p className="mb-0 mt-5 flex items-baseline justify-between gap-3 border-t border-[#232321]/15 pt-3 font-mono text-[11px] text-[#686458]">
            <span>— {n.nickname}</span>
            <time dateTime={n.createdAt}>{formatDate(n.createdAt)}</time>
          </p>
          <div className="mt-4 flex items-center justify-between font-mono text-xs">
            <button type="button" disabled={!hasNewer} onClick={onNewer} className="paper-btn">
              ← 최근 별
            </button>
            <button
              type="button"
              onClick={(e) => e.currentTarget.closest("dialog")?.close()}
              className="paper-btn"
            >
              닫기
            </button>
            <button type="button" disabled={!hasOlder} onClick={onOlder} className="paper-btn">
              이전 별 →
            </button>
          </div>
        </article>
      )}
    </dialog>
  );
}

/** Shrinks a photo in the browser: smaller upload, and the location data in it is dropped. */
async function shrink(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  if (!blob) throw new Error("encode");
  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}

const initial: WriteState = { ok: false, message: "" };

function WriteDialog({
  open,
  ownerName,
  onClose,
  onDone,
}: {
  open: boolean;
  ownerName: string;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const dialog = useDialog(open, onClose);
  const [state, action, pending] = useActionState(createNote, initial);
  const [count, setCount] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const handled = useRef(state);

  // A finished submission closes the dialog and clears the form once.
  useEffect(() => {
    if (state === handled.current || !state.ok) return;
    handled.current = state;
    formRef.current?.reset();
    setCount(0);
    setPreview(null);
    onDone(state.message);
  }, [state, onDone]);

  const clearPhoto = () => {
    if (fileRef.current) fileRef.current.value = "";
    setPreview(null);
  };

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setPhotoError("");
    if (!file) return clearPhoto();
    try {
      const small = await shrink(file);
      const data = new DataTransfer();
      data.items.add(small);
      e.target.files = data.files;
      setPreview(URL.createObjectURL(small));
    } catch {
      clearPhoto();
      setPhotoError("이 사진은 사용할 수 없어요. 다른 사진을 골라 주세요.");
    }
  }

  const field =
    "w-full border border-[#232321]/25 bg-white/60 px-3 py-2 font-body text-sm text-[#232321] outline-none focus:border-[#4b6579]";

  return (
    <dialog
      {...dialog}
      aria-label="편지 남기기"
      className="m-auto max-h-[92svh] w-[min(92vw,460px)] overflow-visible border-0 bg-transparent p-0 text-[#232321] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <form
        ref={formRef}
        action={action}
        className="paper max-h-[90svh] overflow-y-auto bg-[#f6f0e0] p-5 shadow-[0_24px_60px_rgb(0_0_0/0.5)]"
      >
        <h2 className="m-0 font-display text-lg font-bold tracking-[-0.01em]">
          {ownerName}에게 편지 한 통
        </h2>
        <p className="mb-4 mt-1 font-mono text-[11px] text-[#686458]">
          이름은 남지 않아요. 닉네임은 비워도 괜찮아요.
        </p>

        <label className="mb-1 block font-mono text-[11px] text-[#686458]" htmlFor="letter-body">
          편지 내용
        </label>
        <textarea
          id="letter-body"
          name="body"
          required
          maxLength={MAX_BODY}
          rows={5}
          onChange={(e) => setCount(e.target.value.length)}
          className={`${field} resize-none leading-[1.7]`}
        />
        <p className="mb-3 mt-1 text-right font-mono text-[11px] text-[#686458]">
          {count} / {MAX_BODY}
        </p>

        <label className="mb-1 block font-mono text-[11px] text-[#686458]" htmlFor="letter-name">
          닉네임 (선택)
        </label>
        <input id="letter-name" name="nickname" maxLength={12} placeholder="익명" className={field} />

        {/* Hidden from people; bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="mt-4">
          <label className="mb-1 block font-mono text-[11px] text-[#686458]" htmlFor="letter-photo">
            사진 (선택)
          </label>
          <input
            ref={fileRef}
            id="letter-photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onPick}
            className="block w-full font-mono text-[11px] text-[#686458] file:mr-3 file:cursor-pointer file:border file:border-[#232321]/40 file:bg-transparent file:px-3 file:py-1.5 file:font-mono file:text-[11px] file:text-[#232321]"
          />
          {photoError && (
            <p role="alert" className="mb-0 mt-2 text-xs text-[#9c4f36]">
              {photoError}
            </p>
          )}
          {preview && (
            <div className="mt-3 flex items-end gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="첨부할 사진 미리보기" className="h-24 w-24 object-cover" />
              <button type="button" onClick={clearPhoto} className="paper-btn font-mono text-xs">
                사진 빼기
              </button>
            </div>
          )}
        </div>

        {state.message && !state.ok && (
          <p role="alert" className="mb-0 mt-4 text-sm text-[#9c4f36]">
            {state.message}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between font-mono text-xs">
          <button type="button" onClick={onClose} className="paper-btn">
            취소
          </button>
          <button
            type="submit"
            disabled={pending}
            className="cursor-pointer border border-[#232321] bg-[#232321] px-4 py-2 text-[#f6f0e0] transition-colors hover:bg-transparent hover:text-[#232321] disabled:cursor-wait disabled:opacity-50"
          >
            {pending ? "보내는 중…" : "편지 남기기 ✦"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
