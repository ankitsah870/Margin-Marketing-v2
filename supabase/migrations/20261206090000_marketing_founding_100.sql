-- Applied to margin-production on 2026-12-06 (migration name: marketing_founding_100).
-- Copy this into the app repo's supabase/migrations so its migration history stays in sync.
--
-- Marketing site: Founding 100 sign-ups. Isolated from the app's tables.
create schema if not exists marketing;
revoke all on schema marketing from public, anon, authenticated;

create table marketing.founding_signups (
  id bigint generated always as identity primary key,
  email text not null,
  source text,
  created_at timestamptz not null default now(),
  constraint founding_signups_email_unique unique (email),
  constraint founding_signups_email_format check (
    char_length(email) <= 254 and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'
  ),
  constraint founding_signups_source_length check (source is null or char_length(source) <= 40)
);
comment on table marketing.founding_signups is
  'Marketing site Founding 100 sign-ups. No API role has direct access; written only through public.join_founding_100 by the service role.';

alter table marketing.founding_signups enable row level security;
-- Deliberately no policies: anon and authenticated cannot read or write this table.

-- Join (idempotent per email). Returns whether this email is within the first 100, and spots left.
create or replace function public.join_founding_100(p_email text, p_source text default null)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
  v_id bigint;
  v_position bigint;
  v_taken bigint;
begin
  if v_email is null
     or char_length(v_email) > 254
     or v_email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;

  insert into marketing.founding_signups (email, source)
  values (v_email, left(p_source, 40))
  on conflict (email) do nothing;

  select s.id into v_id from marketing.founding_signups s where s.email = v_email;
  select count(*) into v_position from marketing.founding_signups s where s.id <= v_id;
  select count(*) into v_taken from marketing.founding_signups;

  return json_build_object(
    'founding', v_position <= 100,
    'spots_left', greatest(100 - v_taken, 0)
  );
end;
$$;

create or replace function public.founding_spots_left()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select greatest(100 - count(*), 0)::integer from marketing.founding_signups;
$$;

-- Only the server (service role) may call these. Functions are executable by PUBLIC by default.
revoke all on function public.join_founding_100(text, text) from public, anon, authenticated;
revoke all on function public.founding_spots_left() from public, anon, authenticated;
grant execute on function public.join_founding_100(text, text) to service_role;
grant execute on function public.founding_spots_left() to service_role;
