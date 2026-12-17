create table public.classes (
  id bigint generated always as identity primary key,
  date date not null,
  time time not null,
  inst text not null
);
create table public.attendance (
  student_id bigint not null references public.students(id) on delete cascade,
  date date not null,
  present boolean not null,
  primary key (student_id, date)
);
alter table public.classes enable row level security;
alter table public.attendance enable row level security;
grant select, insert, update, delete on public.classes, public.attendance to authenticated;

create policy "read classes" on public.classes for select to authenticated using (true);
create policy "admin classes" on public.classes for all to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "admin attendance" on public.attendance for all to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "own attendance" on public.attendance for select to authenticated
  using (exists (select 1 from public.students s where s.id = student_id and lower(s.email) = lower(auth.jwt() ->> 'email')));
