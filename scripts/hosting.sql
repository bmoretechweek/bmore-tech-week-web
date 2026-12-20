-- Independent of legacy host_requests so existing reservations are preserved.
create table public.host_applications (
  id uuid primary key default gen_random_uuid(),
  created timestamptz not null default now(),
  tier int not null check (tier between 0 and 2),
  proposal jsonb not null,
  status text not null default 'pending' check (status in ('pending','approved','confirmed','declined','expired')),
  featured_position int unique check (featured_position between 1 and 5),
  check ((tier = 2 and status in ('approved','confirmed')) = (featured_position is not null))
);
alter table public.host_applications enable row level security;
revoke all on public.host_applications from anon, authenticated;
grant select,insert,update on public.host_applications to service_role;
