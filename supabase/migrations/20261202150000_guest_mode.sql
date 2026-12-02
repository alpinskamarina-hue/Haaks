-- Guest mode (Nasim 2026-12-02): a visitor enters the cabinet without an e-mail (Supabase anonymous
-- sign-in), everything is open for 7 days including Ultra, then they save the account with an e-mail
-- and keep all their data (same user id). Ultra trial for everyone is 7 days again.
-- Guests do not get client contacts and cannot send anything to real people (replies to company and
-- client jobs, review requests) until they save the account.

-- Is the signed-in user a guest (anonymous sign-in)? Read from the session token.
create or replace function public.is_guest()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false);
$$;
grant execute on function public.is_guest() to authenticated;

-- The same fact on the profile, for public pages, the Haaks server account and the clean-up.
alter table public.profiles add column if not exists is_guest boolean not null default false;

-- New account: guests get 7 days of Ultra straight away (counts as their one trial).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, account_type, language, is_guest, plan, plan_until, trial_started_at)
  values (
    new.id,
    case when coalesce(new.is_anonymous, false) then 'worker'
         when new.raw_user_meta_data ->> 'account_type' = 'company' then 'company' else 'worker' end,
    case when new.raw_user_meta_data ->> 'lang' in ('pl', 'ro', 'uk', 'ru', 'tr', 'en', 'nl')
      then new.raw_user_meta_data ->> 'lang' else 'pl' end,
    coalesce(new.is_anonymous, false),
    case when coalesce(new.is_anonymous, false) then 'ultra' else 'free' end,
    case when coalesce(new.is_anonymous, false) then now() + interval '7 days' end,
    case when coalesce(new.is_anonymous, false) then now() end
  )
  on conflict do nothing;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- A guest who confirms an e-mail stops being a guest (same account, same data).
create or replace function public.sync_profile_guest()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  perform set_config('haaks.guest_sync', 'on', true);
  update public.profiles set is_guest = coalesce(new.is_anonymous, false) where id = new.id;
  perform set_config('haaks.guest_sync', 'off', true);
  return new;
end;
$$;
revoke execute on function public.sync_profile_guest() from public, anon, authenticated;

create or replace trigger on_auth_user_guest_changed
  after update of is_anonymous on auth.users
  for each row when (new.is_anonymous is distinct from old.is_anonymous)
  execute function public.sync_profile_guest();

-- Only Haaks sets is_guest; a guest cannot show up in the builder search or the company catalog.
create or replace function public.protect_profile_guest()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() is not null and not public.is_haaks_server()
     and coalesce(current_setting('haaks.guest_sync', true), '') <> 'on' then
    if tg_op = 'INSERT' then
      new.is_guest := public.is_guest();
    else
      new.is_guest := old.is_guest;
    end if;
    if new.is_guest then
      new.in_search := false;
      new.in_catalog := false;
    end if;
  end if;
  return new;
end;
$$;

create or replace trigger profiles_protect_guest
  before insert or update on public.profiles
  for each row execute function public.protect_profile_guest();

-- Nothing goes to a real person from a guest account.
create or replace function public.block_guest()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if public.is_guest() then
    raise exception 'guest_must_register';
  end if;
  return new;
end;
$$;

create or replace trigger job_replies_block_guest before insert on public.job_replies
  for each row execute function public.block_guest();
create or replace trigger client_replies_block_guest before insert on public.client_replies
  for each row execute function public.block_guest();
create or replace trigger reviews_block_guest before insert on public.reviews
  for each row execute function public.block_guest();

-- The Ultra trial is 7 days (Nasim, 2026-12-02: «везде 7 дней»), still once per account, no card.
create or replace function public.start_ultra_trial()
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  me public.profiles;
  ends timestamptz := now() + interval '7 days';
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  select * into me from public.profiles where id = auth.uid() for update;
  if me.account_type is distinct from 'worker' then
    raise exception 'only builders';
  end if;
  if me.trial_started_at is not null then
    raise exception 'trial_used';
  end if;
  if public.plan_of(me.plan, me.plan_until) <> 'free' then
    raise exception 'already_paid';
  end if;
  perform set_config('haaks.plan_change', 'on', true);
  update public.profiles set plan = 'ultra', plan_until = ends, trial_started_at = now() where id = auth.uid();
  perform set_config('haaks.plan_change', 'off', true);
  return ends;
end;
$$;

-- Feed: same as before, but no client contacts for guests.
create or replace function public.feed_for_me()
returns table (id uuid, source text, source_name text, source_url text, kind text, title text, summary text, translations jsonb, trades text[], city text, timing text, budget text, contact text, published_at timestamptz, is_demo boolean, locked boolean)
language sql
stable
security definer
set search_path = ''
as $$
  with me as (
    select public.my_plan() <> 'free' as pro,
      p.home_lat, p.home_lng, p.travel_km,
      array_remove(array[lower(nullif(trim(p.city), ''))] || coalesce((select array_agg(lower(trim(c))) from unnest(p.extra_cities) c), '{}'), null) as places
    from (select 1) one
    left join public.profiles p on p.id = auth.uid()
  ),
  items as (
    select f.*, coalesce(f.published_at, now() - f.demo_age) as published,
      exists (select 1 from public.feed_unlocks u where u.user_id = auth.uid() and u.item_id = f.id)
        or exists (select 1 from public.job_shares s where s.to_user = auth.uid() and s.item_id = f.id) as opened,
      exists (select 1 from public.job_shares s where s.to_user = auth.uid() and s.item_id = f.id) as shared
    from public.feed_items f, me
    where auth.uid() is not null
      and (f.expires_at is null or f.expires_at > now())
      and case
        when f.kind in ('permit', 'private') then coalesce(f.published_at, now() - f.demo_age) > now() - interval '7 days'
        when f.expires_at is not null then true
        else coalesce(f.published_at, now() - f.demo_age) > now() - interval '30 days'
      end
      and (
        public.feed_near(f.kind, f.lat, f.lng, f.city, f.region, me.home_lat, me.home_lng, me.travel_km, me.places)
        or exists (select 1 from public.job_shares s where s.to_user = auth.uid() and s.item_id = f.id)
      )
  )
  select
    i.id,
    case when l.locked then null else i.source end,
    case when l.locked then null else i.source_name end,
    case when me.pro or i.opened then i.source_url end,
    i.kind,
    case when l.locked then null else i.title end,
    case when l.locked then null else i.summary end,
    case when l.locked then '{}'::jsonb else i.translations end,
    i.trades,
    i.city,
    case when l.locked then null else i.timing end,
    case when l.locked then null else i.budget end,
    -- Guests (no e-mail yet) never get client contacts: a bot could otherwise copy them all.
    case when (me.pro or i.opened) and not public.is_guest() then i.contact end,
    i.published,
    i.is_demo,
    l.locked
  from items i
  cross join me
  cross join lateral (select not me.pro and not i.opened and i.published > now() - interval '24 hours' as locked) l
  order by i.shared desc, i.published desc
  limit 500;
$$;
