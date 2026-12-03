-- Sales helper «Sofia» on the landing (Nasim 2026-12-03): visitors can type a free question and the AI
-- answers. Each question is counted here so one visitor (IP) cannot burn the AI credits:
-- 12 questions per IP per 24 h and 600 for the whole site per 24 h. The question is kept 60 days so
-- Nasim can see what visitors ask; the IP is stored only as a hash.
create table if not exists public.sales_questions (
  id bigint generated always as identity primary key,
  ip_hash text not null default '',
  lang text,
  question text not null,
  created_at timestamptz not null default now()
);
alter table public.sales_questions enable row level security;
-- No policies: only the function below writes, admins read via SQL.
create index if not exists sales_questions_ip_idx on public.sales_questions (ip_hash, created_at);
create index if not exists sales_questions_time_idx on public.sales_questions (created_at);

-- Called by the Haaks server account before asking the AI. Raises sales_limit when over the limit.
create or replace function public.take_sales_question(p_ip_hash text, p_lang text, p_question text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_haaks_server() then
    raise exception 'not allowed';
  end if;
  if (select count(*) from public.sales_questions q
      where q.ip_hash = coalesce(p_ip_hash, '') and q.created_at > now() - interval '24 hours') >= 12 then
    raise exception 'sales_limit';
  end if;
  if (select count(*) from public.sales_questions q where q.created_at > now() - interval '24 hours') >= 600 then
    raise exception 'sales_limit';
  end if;
  delete from public.sales_questions q where q.created_at < now() - interval '60 days';
  insert into public.sales_questions (ip_hash, lang, question)
  values (coalesce(p_ip_hash, ''), left(p_lang, 5), left(p_question, 500));
end;
$$;
revoke execute on function public.take_sales_question(text, text, text) from public, anon;
grant execute on function public.take_sales_question(text, text, text) to authenticated;
