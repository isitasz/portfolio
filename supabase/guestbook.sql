create table if not exists public.guestbook_entries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 1 and 40),
  website text check (
    website is null or (
      char_length(website) <= 240 and
      website ~ '^(https?://|mailto:)[^[:space:]]+$'
    )
  ),
  message text not null check (char_length(trim(message)) between 1 and 500),
  drawing_data_url text check (
    drawing_data_url is null or (
      char_length(drawing_data_url) <= 350000 and
      drawing_data_url like 'data:image/jpeg;base64,%'
    )
  ),
  created_at timestamptz not null default now()
);

alter table public.guestbook_entries enable row level security;
grant select, insert on public.guestbook_entries to anon;
grant usage, select on sequence public.guestbook_entries_id_seq to anon;

drop policy if exists "Anyone can read guestbook entries" on public.guestbook_entries;
create policy "Anyone can read guestbook entries"
  on public.guestbook_entries for select to anon using (true);

drop policy if exists "Anyone can sign guestbook" on public.guestbook_entries;
create policy "Anyone can sign guestbook"
  on public.guestbook_entries for insert to anon
  with check (true);
