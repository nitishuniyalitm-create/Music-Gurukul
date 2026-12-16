create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create table public.students (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null default '',
  phone text not null default '',
  inst text not null,
  level text not null,
  fees int not null default 1500,
  status text not null default 'Pending' check (status in ('Paid','Pending')),
  method text not null default '-',
  drive text not null default '',
  present boolean not null default false
);

alter table public.admins enable row level security;
alter table public.students enable row level security;
grant select on public.admins to authenticated;
grant select, insert, update, delete on public.students to authenticated;

create policy "own admin row" on public.admins for select to authenticated
  using (user_id = auth.uid());
create policy "admin all" on public.students for all to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "student reads own" on public.students for select to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email'));
