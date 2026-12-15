import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLogin } from "@/components/AdminLogin";
import { isAdmin } from "@/lib/admin";
import { getNotes } from "@/lib/notes";
import { adminSignOut, deleteNote } from "@/lib/notes-actions";

export const metadata: Metadata = {
  title: "Rolling Paper 관리",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="flex-1 py-[clamp(28px,5vh,56px)]">
      <h1 className="m-0 mb-6 font-mono text-xs font-normal text-muted">Rolling Paper 관리</h1>
      <Suspense fallback={null}>
        <Panel />
      </Suspense>
    </main>
  );
}

async function Panel() {
  if (!(await isAdmin())) return <AdminLogin />;
  const notes = await getNotes();

  return (
    <>
      <form action={adminSignOut} className="mb-6">
        <button type="submit" className="navlink">
          로그아웃
        </button>
      </form>
      {notes.length === 0 && <p className="text-sm text-muted">남겨진 글이 없어요.</p>}
      <ul className="m-0 list-none border-t border-line p-0">
        {notes.map((n) => (
          <li key={n.id} className="flex items-start justify-between gap-4 border-b border-line py-4">
            <div className="min-w-0">
              <p className="m-0 font-mono text-[11px] text-muted">
                {n.nickname} · {new Date(n.createdAt).toLocaleString("ko-KR")}
              </p>
              <p className="my-1 whitespace-pre-wrap break-words text-sm">{n.body}</p>
              {n.photoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={n.photoUrl} alt="" className="mt-2 h-24 w-24 object-cover" />
              )}
            </div>
            <form action={deleteNote}>
              <input type="hidden" name="id" value={n.id} />
              <button
                type="submit"
                className="cursor-pointer border border-terra bg-transparent px-3 py-1.5 font-mono text-[11px] text-terra hover:bg-terra hover:text-bg"
              >
                삭제
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
