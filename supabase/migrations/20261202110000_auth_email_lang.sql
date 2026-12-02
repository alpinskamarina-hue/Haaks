-- Auth e-mails (Supabase templates) pick their language from user_metadata.lang.
-- 1) A new account starts with the language of the sign-up page (the form sends lang).
-- 2) Changing the cabinet language (profiles.language) copies it into user_metadata.lang.
-- 3) Existing accounts get their current cabinet language once.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, account_type, language)
  values (
    new.id,
    case when new.raw_user_meta_data ->> 'account_type' = 'company' then 'company' else 'worker' end,
    case when new.raw_user_meta_data ->> 'lang' in ('pl', 'ro', 'uk', 'ru', 'tr', 'en', 'nl')
      then new.raw_user_meta_data ->> 'lang' else 'pl' end
  )
  on conflict do nothing;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create or replace function public.sync_profile_lang()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  update auth.users
     set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('lang', new.language)
   where id = new.id
     and (raw_user_meta_data ->> 'lang') is distinct from new.language;
  return new;
end;
$$;
revoke execute on function public.sync_profile_lang() from public, anon, authenticated;

create trigger profiles_sync_lang
  after update of language on public.profiles
  for each row when (new.language is distinct from old.language)
  execute function public.sync_profile_lang();

update auth.users u
   set raw_user_meta_data = coalesce(u.raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('lang', p.language)
  from public.profiles p
 where p.id = u.id
   and (u.raw_user_meta_data ->> 'lang') is distinct from p.language;
