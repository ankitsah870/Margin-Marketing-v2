-- Checks the Founding 100 promise: sign-up 100 is a founding member, sign-up 101 is not,
-- and signing up again (any case, extra spaces) gives the same answer.
-- Everything runs in one transaction that is rolled back, so no rows are kept.
-- Run in the Supabase SQL editor, or: psql "$DATABASE_URL" -f supabase/tests/founding_100_test.sql
begin;

do $$
declare
  v_existing int := (select count(*) from marketing.founding_signups);
  r json;
begin
  -- Fill the list up to 99 sign-ups with throwaway addresses.
  for i in 1..greatest(99 - v_existing, 0) loop
    perform public.join_founding_100('filler' || i || '@test.invalid');
  end loop;

  if v_existing < 100 then
    r := public.join_founding_100('hundredth@test.invalid');
    assert (r->>'founding')::boolean, 'sign-up 100 should be a founding member';
    assert (r->>'spots_left')::int = 0, 'no spots should be left after sign-up 100';
  end if;

  r := public.join_founding_100('late@test.invalid');
  assert not (r->>'founding')::boolean, 'sign-up 101 should not be a founding member';

  r := public.join_founding_100('  LATE@test.invalid ');
  assert not (r->>'founding')::boolean, 'joining again should give the same answer';
  assert (select count(*) from marketing.founding_signups where email = 'late@test.invalid') = 1,
    'joining again should not add a second row';

  raise notice 'founding_100 test passed';
end $$;

rollback;
