-- FitTrack: run this once in Supabase Dashboard -> SQL Editor -> New query.
-- Stores one private JSON document per authenticated user.
create table if not exists public.fittrack_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.fittrack_data enable row level security;

-- Users can access only the row whose user_id matches their authenticated UID.
drop policy if exists "Users can read their own FitTrack data" on public.fittrack_data;
create policy "Users can read their own FitTrack data"
  on public.fittrack_data for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own FitTrack data" on public.fittrack_data;
create policy "Users can insert their own FitTrack data"
  on public.fittrack_data for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own FitTrack data" on public.fittrack_data;
create policy "Users can update their own FitTrack data"
  on public.fittrack_data for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- No anonymous access policies are created. Do not disable RLS.
grant select, insert, update on public.fittrack_data to authenticated;
revoke all on public.fittrack_data from anon;
