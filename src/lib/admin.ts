import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "rp-admin";

/** The secret the owner signs in with. Unset means nobody can. */
const secret = process.env.ROLLING_PAPER_ADMIN_TOKEN;

const sign = (value: string) =>
  createHmac("sha256", secret ?? "").update(value).digest("hex");

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Is this the right token? */
export function tokenMatches(attempt: string) {
  return Boolean(secret) && same(sign(attempt), sign(secret!));
}

/** Browser cookie: a keyed hash of the token, never the token itself. */
export async function signIn() {
  (await cookies()).set(COOKIE, sign("rp-admin-session"), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/rolling-paper",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function signOut() {
  (await cookies()).delete({ name: COOKIE, path: "/rolling-paper" });
}

/** Called at the top of every admin action: the page is not a guard. */
export async function isAdmin() {
  if (!secret) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  return Boolean(value) && same(value!, sign("rp-admin-session"));
}
