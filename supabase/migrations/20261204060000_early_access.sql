-- Early access (Nasim, 2026-12-04): until payments open, every account works as Ultra for free.
-- Switch off with: update public.pricing_settings set early_access = false;
-- and set EARLY_ACCESS = false in src/lib/plans.ts at the same time.

alter table public.pricing_settings add column if not exists early_access boolean not null default true;

create or replace function public.early_access()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select s.early_access from public.pricing_settings s where s.id), false);
$$;
grant execute on function public.early_access() to anon, authenticated;

create or replace function public.plan_of(p_plan text, p_until timestamptz)
returns text
language sql
stable
set search_path = ''
as $$
  select case
    when public.early_access() then 'ultra'
    when p_plan in ('pro', 'ultra') and (p_until is null or p_until > now()) then p_plan
    else 'free'
  end;
$$;
