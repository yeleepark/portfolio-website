-- Rolling paper: run once in the Supabase SQL editor.
-- The site reads and writes only through the server (service role key), so
-- row level security is on with no policies: the public anon key can do nothing.

create table if not exists public.rolling_paper_notes (
  id          uuid primary key default gen_random_uuid(),
  body        text not null check (char_length(body) between 1 and 300),
  nickname    text not null default '익명' check (char_length(nickname) <= 12),
  photo_path  text,
  -- Salted hash of the writer's IP, only for rate limiting. Never sent to the page.
  ip_hash     text,
  created_at  timestamptz not null default now()
);

create index if not exists rolling_paper_notes_created_idx
  on public.rolling_paper_notes (created_at desc);
create index if not exists rolling_paper_notes_ip_idx
  on public.rolling_paper_notes (ip_hash, created_at desc);

alter table public.rolling_paper_notes enable row level security;

-- Public bucket for photos: anyone can view a photo by its URL, but only the
-- server (service role) can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('rolling-paper', 'rolling-paper', true, 3145728,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
