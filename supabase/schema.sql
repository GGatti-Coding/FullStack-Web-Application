/*
 * File: supabase/schema.sql
 * Name:  Tejanpreet Singh dherdi 
 * Date: December 1, 2026
 * Description: Database setup for the Internet Movies Rental Company (IMR) movie portal.
 * Input: Run once in the Supabase SQL Editor. It is safe to run again, since every
 * step checks whether it already exists.
 * Processing: It creates the movies table with rules that match the Zod schema, turns
 * on Row Level Security, and adds policies so anyone can view movies but only admins
 * can add, edit or delete them.
 * Output: A ready-to-use movies table with sample data, an is_admin() helper, and an
 * updated_at column that refreshes on every edit.
 */



-- =====================================================================
-- 1. MOVIES TABLE
--    The check rules match schemas/movie.ts, so the database rejects
--    bad data even if a request skips the API.
-- =====================================================================
create table if not exists public.movies (
  id            bigint generated always as identity primary key,
  title         text        not null check (char_length(trim(title)) between 1 and 80),
  actors        text[]      not null check (
                                cardinality(actors) between 1 and 15
                                and array_position(actors, null) is null
                                and array_position(actors, '') is null
                              ),
  release_year  integer     not null check (release_year between 1888 and 2100),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);


-- =====================================================================
-- 2. AUTO-UPDATE "updated_at" ON EVERY EDIT
-- =====================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists movies_set_updated_at on public.movies;
create trigger movies_set_updated_at
  before update on public.movies
  for each row
  execute function public.set_updated_at();


-- =====================================================================
-- 3. ADMIN CHECK
--    True when the logged-in user's app_metadata has role = "admin".
--    Users cannot change their own app_metadata, so they cannot make
--    themselves admin.
-- =====================================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;


-- =====================================================================
-- 4. TABLE ACCESS
--    anon          = visitor using only the publishable key
--    authenticated = logged-in user
-- =====================================================================
grant select                         on public.movies to anon;
grant select, insert, update, delete on public.movies to authenticated;


-- =====================================================================
-- 5. ROW LEVEL SECURITY + POLICIES
--    With RLS on, everything is blocked unless a policy allows it.
--    Note: add/edit/delete only work once admin login is built.
-- =====================================================================
alter table public.movies enable row level security;

drop policy if exists "Anyone can view movies"   on public.movies;
drop policy if exists "Admins can add movies"    on public.movies;
drop policy if exists "Admins can edit movies"   on public.movies;
drop policy if exists "Admins can delete movies" on public.movies;

-- Everyone can see the movie list
create policy "Anyone can view movies"
  on public.movies for select
  to anon, authenticated
  using (true);

-- Only admins can add
create policy "Admins can add movies"
  on public.movies for insert
  to authenticated
  with check (public.is_admin());

-- Only admins can edit
create policy "Admins can edit movies"
  on public.movies for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Only admins can delete
create policy "Admins can delete movies"
  on public.movies for delete
  to authenticated
  using (public.is_admin());


-- =====================================================================
-- 6. MAKE A USER AN ADMIN
--    1) Create the user in Supabase: Authentication > Users > Add user
--    2) Put their email below and run this part
--    3) They must log out and back in for the role to apply
-- =====================================================================
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where email = 'admintest@example.com'; /* Password: Admintest */


-- =====================================================================
-- 7. SAMPLE DATA
--    Only added when the table is empty, so re-running won't duplicate it.
-- =====================================================================
insert into public.movies (title, actors, release_year)
select title, actors, release_year
from (values
  ('Toy Story',            array['Tom Hanks', 'Tim Allen'],                 1995),
  ('Inception',            array['Leonardo DiCaprio', 'Elliot Page'],       2010),
  ('The Dark Knight',      array['Christian Bale', 'Heath Ledger'],         2008),
  ('Spirited Away',        array['Rumi Hiiragi', 'Miyu Irino'],             2001),
  ('Interstellar',         array['Matthew McConaughey', 'Anne Hathaway'],   2014)
) as sample(title, actors, release_year)
where not exists (select 1 from public.movies);