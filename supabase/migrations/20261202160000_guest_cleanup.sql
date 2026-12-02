-- Guest mode, step 3a: abandoned guest accounts remove themselves (Nasim's plan 2026-12-02).
-- A guest (no e-mail) who was made more than 30 days ago and has not used the app for 30 days can
-- never come back to that account, so it is deleted with everything in it (cascades from auth.users).
-- Runs every night at 03:15 UTC via pg_cron. Files in storage stay (Supabase forbids deleting them
-- from SQL); they are unreachable and few.
create extension if not exists pg_cron;

create or replace function public.cleanup_guests()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid;
  n integer := 0;
begin
  for uid in
    select u.id from auth.users u
     where u.is_anonymous
       and u.created_at < now() - interval '30 days'
       and coalesce(u.last_sign_in_at, u.created_at) < now() - interval '30 days'
       and not exists (
         select 1 from auth.sessions s
          where s.user_id = u.id
            and greatest(s.created_at, s.updated_at, s.refreshed_at at time zone 'UTC') > now() - interval '30 days'
       )
     limit 500
  loop
    -- One by one, so one account that cannot go does not stop the rest.
    begin
      delete from auth.users where id = uid and is_anonymous;
      n := n + 1;
    exception when others then
      raise warning 'cleanup_guests: % not deleted: %', uid, sqlerrm;
    end;
  end loop;
  return n;
end;
$$;
revoke execute on function public.cleanup_guests() from public, anon, authenticated;

select cron.schedule('haaks-cleanup-guests', '15 3 * * *', 'select public.cleanup_guests()');
