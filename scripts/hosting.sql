-- Run once in the Supabase SQL editor. The service role is the only API writer.
create extension if not exists btree_gist;
create table public.host_requests (
  id uuid primary key default gen_random_uuid(),
  created timestamptz not null default now(),
  tier int not null check (tier between 0 and 2),
  room text not null,
  starts timestamptz not null,
  ends timestamptz not null,
  proposal jsonb not null,
  status text not null default 'pending' check (status in ('pending','approved','confirmed','declined','expired')),
  check (room = case when tier=0 then 'Workshop room' else 'Main room' end),
  check (ends = starts + case when tier=2 then interval '2 hours' else interval '1 hour' end),
  exclude using gist (room with =, tstzrange(starts,ends,'[)') with &&)
    where (status in ('pending','approved','confirmed'))
);
alter table public.host_requests enable row level security;
revoke all on public.host_requests from anon, authenticated;
grant select,insert,update on public.host_requests to service_role;
