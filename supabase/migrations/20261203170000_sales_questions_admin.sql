-- Admin page «Вопросы к Софии» (Nasim 2026-12-03): the latest questions visitors typed to the sales helper.
create or replace function public.admin_sales_questions(p_limit int default 200)
returns table (id bigint, lang text, question text, created_at timestamptz, visitor text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin) then
    raise exception 'not allowed';
  end if;
  return query
    select q.id, q.lang, q.question, q.created_at, left(q.ip_hash, 6)
    from public.sales_questions q
    order by q.created_at desc
    limit least(greatest(coalesce(p_limit, 200), 1), 1000);
end;
$$;
revoke execute on function public.admin_sales_questions(int) from public, anon;
grant execute on function public.admin_sales_questions(int) to authenticated;
