-- Bot protection for guest entry (Nasim 2026-12-02). A guest account can only be created with a
-- one-time ticket that the Haaks server issues after the Cloudflare Turnstile check passed.
-- The Supabase "before user created" hook (Auth Hooks in the dashboard) checks the ticket and
-- also limits guests per IP address. Accounts with an e-mail are not touched by this hook.

create table if not exists public.guest_tickets (
  id uuid primary key default gen_random_uuid(),
  ip text not null default '',
  created_at timestamptz not null default now(),
  used_at timestamptz,
  used_ip text
);
alter table public.guest_tickets enable row level security;
-- No policies: only the security definer functions below touch it.
create index if not exists guest_tickets_ip_idx on public.guest_tickets (ip, created_at);
create index if not exists guest_tickets_used_ip_idx on public.guest_tickets (used_ip, used_at);

-- Limits: guests per IP per 24 h, and all guests per hour (a brake if a bot farm gets through).
create or replace function public.guest_limits()
returns table (per_ip_day int, per_hour int)
language sql
immutable
set search_path = ''
as $$ select 5, 300 $$;

-- Called by the Haaks server account after Turnstile passed; ip = the visitor's address.
create or replace function public.issue_guest_ticket(p_ip text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  lim record;
  ticket uuid;
begin
  if not public.is_haaks_server() then
    raise exception 'not allowed';
  end if;
  select * into lim from public.guest_limits();
  if coalesce(p_ip, '') <> '' and (
    select count(*) from public.guest_tickets t
    where t.ip = p_ip and t.created_at > now() - interval '24 hours'
  ) >= lim.per_ip_day * 2 then
    raise exception 'guest_limit';
  end if;
  if (select count(*) from public.guest_tickets t where t.created_at > now() - interval '1 hour') >= lim.per_hour * 2 then
    raise exception 'guest_limit';
  end if;
  insert into public.guest_tickets (ip) values (coalesce(p_ip, '')) returning id into ticket;
  -- Old tickets are not needed after a few days.
  delete from public.guest_tickets where created_at < now() - interval '3 days';
  return ticket;
end;
$$;
revoke execute on function public.issue_guest_ticket(text) from public, anon;
grant execute on function public.issue_guest_ticket(text) to authenticated;

-- Supabase Auth hook "Before User Created" (Postgres function).
create or replace function public.hook_before_user_created(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  lim record;
  ip text := coalesce(event -> 'metadata' ->> 'ip_address', '');
  raw_ticket text := event -> 'user' -> 'user_metadata' ->> 'ticket';
  ticket uuid;
  ok uuid;
begin
  -- Normal sign-ups with an e-mail: nothing changes.
  if not coalesce((event -> 'user' ->> 'is_anonymous')::boolean, false) then
    return '{}'::jsonb;
  end if;

  select * into lim from public.guest_limits();
  begin
    ticket := raw_ticket::uuid;
  exception when others then
    ticket := null;
  end;

  update public.guest_tickets t set used_at = now(), used_ip = ip
  where t.id = ticket and t.used_at is null and t.created_at > now() - interval '15 minutes'
  returning t.id into ok;
  if ok is null then
    return jsonb_build_object('error', jsonb_build_object('http_code', 403, 'message', 'guest_check_failed'));
  end if;

  if ip <> '' and (
    select count(*) from public.guest_tickets t
    where t.used_ip = ip and t.used_at > now() - interval '24 hours'
  ) > lim.per_ip_day then
    return jsonb_build_object('error', jsonb_build_object('http_code', 429, 'message', 'guest_limit'));
  end if;
  if (select count(*) from public.guest_tickets t where t.used_at > now() - interval '1 hour') > lim.per_hour then
    return jsonb_build_object('error', jsonb_build_object('http_code', 429, 'message', 'guest_limit'));
  end if;

  return '{}'::jsonb;
end;
$$;
revoke execute on function public.hook_before_user_created(jsonb) from public, anon, authenticated;
grant execute on function public.hook_before_user_created(jsonb) to supabase_auth_admin;
grant usage on schema public to supabase_auth_admin;
