"use client";

import { useActionState } from "react";
import { adminSignIn } from "@/lib/notes-actions";

/** Asks for the owner's token. A right one sets the cookie and reloads the page. */
export function AdminLogin() {
  const [state, action, pending] = useActionState(adminSignIn, { error: "" });

  return (
    <form action={action} className="flex max-w-sm flex-col gap-3">
      <label htmlFor="token" className="font-mono text-[11px] text-muted">
        관리자 토큰
      </label>
      <input
        id="token"
        name="token"
        type="password"
        autoComplete="current-password"
        required
        className="border border-line bg-transparent px-3 py-2 font-mono text-sm text-ink"
      />
      {state.error && (
        <p role="alert" className="m-0 text-sm text-terra">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-fit cursor-pointer border border-ink bg-ink px-4 py-2 font-mono text-xs text-bg disabled:opacity-50"
      >
        로그인
      </button>
    </form>
  );
}
