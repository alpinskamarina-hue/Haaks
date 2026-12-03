-- Demo cabinet (Nasim 2026-12-03): Sofia on the landing offers «Открыть демо-кабинет». The visitor
-- gets an ordinary guest account (7 days, like «Попробовать бесплатно») that is filled with sample
-- data of a tiler «Marek» from Rotterdam, so the cabinet is not empty on the first look.
-- profiles.demo_at marks the moment the samples were made: every quote, invoice, order, receipt,
-- document and work of that user created at or before demo_at is a sample. «Начать с чистого листа»
-- and saving the account remove exactly those rows (done by the app with the user's own rights), so
-- what the visitor made themselves stays.

alter table public.profiles add column if not exists demo_at timestamptz;

-- Only seed_demo()/end_demo() change demo_at (it decides which rows count as samples).
create or replace function public.protect_profile_demo()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() is not null and not public.is_haaks_server()
     and coalesce(current_setting('haaks.demo_change', true), '') <> 'on' then
    if tg_op = 'INSERT' then
      new.demo_at := null;
    else
      new.demo_at := old.demo_at;
    end if;
  end if;
  return new;
end;
$$;

create or replace trigger profiles_protect_demo
  before insert or update on public.profiles
  for each row execute function public.protect_profile_demo();

create or replace function public.seed_demo()
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  me public.profiles;
  t timestamptz := now();
  d date := (now() at time zone 'Europe/Amsterdam')::date;
  y text := to_char(now() at time zone 'Europe/Amsterdam', 'YYYY');
  order_open uuid;
  order_done uuid;
  quote_ok uuid;
begin
  if uid is null then
    raise exception 'not signed in';
  end if;
  -- Only a fresh guest: never touches a real account or one that already has its own data.
  if not public.is_guest() then
    raise exception 'only_guests';
  end if;
  select * into me from public.profiles where id = uid for update;
  if me.id is null or me.demo_at is not null or me.onboarded_at is not null then
    raise exception 'not_fresh';
  end if;
  if exists (select 1 from public.quotes where user_id = uid)
     or exists (select 1 from public.invoices where user_id = uid)
     or exists (select 1 from public.orders where user_id = uid) then
    raise exception 'not_fresh';
  end if;

  perform set_config('haaks.demo_change', 'on', true);
  update public.profiles set
    demo_at = t,
    full_name = 'Marek Nowak',
    company_name = 'Nowak Tegelwerk',
    phone = '+31 6 00000000',
    trade = 'tiler',
    trades = array['tiler'],
    city = 'Rotterdam',
    home_lat = 51.9244,
    home_lng = 4.4777,
    travel_km = 40,
    hourly_rate = 45,
    experience_years = 10,
    vehicle = 'van',
    tools = 'full',
    about = 'Tegelzetter met ruim 10 jaar ervaring: badkamers, keukens, vloeren. Netjes, op tijd, vaste prijs.',
    languages = array['pl', 'en', 'nl'],
    business_address = 'Voorbeeldstraat 1, 3011 AA Rotterdam',
    kvk_number = '00000000',
    iban = 'NL91ABNA0417164300',
    available = true,
    onboarded_at = t
  where id = uid;
  perform set_config('haaks.demo_change', 'off', true);

  -- Orders: one in progress, one finished.
  insert into public.orders (user_id, title, client_name, address, status, hourly_rate, created_at)
  values (uid, 'Badkamer betegelen', 'Fam. de Vries', 'Kralingseweg 120, Rotterdam', 'open', 45, t - interval '10 days')
  returning id into order_open;
  insert into public.orders (user_id, title, client_name, address, status, hourly_rate, created_at)
  values (uid, 'Vloer woonkamer', 'Fam. van Dijk', 'Schiedamseweg 45, Rotterdam', 'closed', 45, t - interval '40 days')
  returning id into order_done;
  update public.profiles set current_order_id = order_open where id = uid;

  -- Quotes: accepted (Akkoord), sent and opened by the client, draft.
  insert into public.quotes (user_id, order_id, number, status, title, client_name, client_address, intro, terms, lines,
                             valid_until, sent_at, viewed_at, accepted_at, accepted_name, created_at, updated_at)
  values (uid, order_open, 'OFF-' || y || '-001', 'accepted', 'Badkamer betegelen', 'Fam. de Vries', 'Kralingseweg 120, Rotterdam',
          'Beste familie De Vries, hierbij mijn offerte voor het betegelen van de badkamer.',
          'Prijzen zijn in euro''s. Meerwerk alleen na overleg. Betaling binnen 14 dagen na factuurdatum.',
          '[{"kind":"labour","description":"Wandtegels zetten","quantity":24,"unit":"m2","unit_price":38,"vat_rate":21},
            {"kind":"labour","description":"Vloertegels zetten","quantity":6,"unit":"m2","unit_price":42,"vat_rate":21},
            {"kind":"material","description":"Tegellijm (zak 25 kg)","quantity":8,"unit":"st","unit_price":14.5,"vat_rate":21},
            {"kind":"material","description":"Voegmiddel","quantity":3,"unit":"st","unit_price":12,"vat_rate":21}]'::jsonb,
          d + 20, t - interval '14 days', t - interval '13 days', t - interval '12 days', 'R. de Vries', t - interval '14 days', t - interval '12 days')
  returning id into quote_ok;
  insert into public.quotes (user_id, number, status, title, client_name, client_address, intro, terms, lines,
                             valid_until, sent_at, viewed_at, created_at, updated_at)
  values (uid, 'OFF-' || y || '-002', 'sent', 'Keukenwand tegelen', 'J. Bakker', 'Bergweg 12, Rotterdam',
          'Beste heer Bakker, zoals besproken mijn prijs voor de keukenwand.',
          'Prijzen zijn in euro''s. Meerwerk alleen na overleg. Betaling binnen 14 dagen na factuurdatum.',
          '[{"kind":"labour","description":"Keukenwand tegelen (metrotegels)","quantity":5,"unit":"m2","unit_price":55,"vat_rate":21},
            {"kind":"material","description":"Tegellijm en voeg","quantity":1,"unit":"post","unit_price":45,"vat_rate":21}]'::jsonb,
          d + 25, t - interval '4 days', t - interval '2 days', t - interval '4 days', t - interval '4 days');
  insert into public.quotes (user_id, number, status, title, client_name, client_address, terms, lines, valid_until, created_at, updated_at)
  values (uid, 'OFF-' || y || '-003', 'draft', 'Toilet vloer en wand', 'M. Jansen', 'Oudedijk 8, Rotterdam',
          'Prijzen zijn in euro''s. Meerwerk alleen na overleg. Betaling binnen 14 dagen na factuurdatum.',
          '[{"kind":"labour","description":"Toilet wand en vloer tegelen","quantity":9,"unit":"m2","unit_price":40,"vat_rate":21}]'::jsonb,
          d + 30, t - interval '1 day', t - interval '1 day');

  -- Invoices: paid, sent (waiting), overdue to a company with btw verlegd.
  insert into public.invoices (user_id, order_id, number, status, vat_mode, invoice_date, due_date, project_address,
                               client_name, client_address, lines, sent_at, paid_at, created_at, updated_at)
  values (uid, order_done, y || '-001', 'paid', 'normal', d - 35, d - 21, 'Schiedamseweg 45, Rotterdam',
          'Fam. van Dijk', 'Schiedamseweg 45, Rotterdam',
          '[{"kind":"labour","description":"Vloertegels woonkamer zetten","quantity":32,"unit":"m2","unit_price":40,"vat_rate":21},
            {"kind":"material","description":"Tegellijm en voeg","quantity":1,"unit":"post","unit_price":180,"vat_rate":21}]'::jsonb,
          t - interval '35 days', t - interval '24 days', t - interval '35 days', t - interval '24 days');
  insert into public.invoices (user_id, order_id, quote_id, number, status, vat_mode, invoice_date, due_date, project_address,
                               client_name, client_address, lines, sent_at, created_at, updated_at)
  values (uid, order_open, quote_ok, y || '-002', 'sent', 'normal', d - 5, d + 9, 'Kralingseweg 120, Rotterdam',
          'Fam. de Vries', 'Kralingseweg 120, Rotterdam',
          '[{"kind":"labour","description":"Aanbetaling badkamer (50%)","quantity":1,"unit":"post","unit_price":620,"vat_rate":21}]'::jsonb,
          t - interval '5 days', t - interval '5 days', t - interval '5 days');
  insert into public.invoices (user_id, number, status, vat_mode, invoice_date, due_date, project_address,
                               client_name, client_address, client_kvk, lines, sent_at, created_at, updated_at)
  values (uid, y || '-003', 'sent', 'reverse', d - 20, d - 6, 'Nieuwbouw Hillegersberg, Rotterdam',
          'Bouwbedrijf Voorbeeld B.V.', 'Industrieweg 5, Rotterdam', '00000000',
          '[{"kind":"labour","description":"Tegelwerk badkamers blok A","quantity":40,"unit":"uur","unit_price":45,"vat_rate":21}]'::jsonb,
          t - interval '20 days', t - interval '20 days', t - interval '20 days');

  -- Receipts for the current order (no real photo: the sample has no file).
  insert into public.receipts (user_id, order_id, file_path, file_name, mime_type, store_name, store_city, purchased_on,
                               total_incl_vat, total_excl_vat, vat_total, vat_lines, items, ai_status, created_at)
  values (uid, order_open, uid::text || '/demo/bon-1.jpg', 'bon-hornbach.jpg', 'image/jpeg', 'Hornbach', 'Rotterdam', d - 8,
          163.35, 135.00, 28.35, '[{"rate":21,"base":135,"vat":28.35}]'::jsonb,
          '[{"description":"Tegellijm 25 kg","quantity":8,"total":116},{"description":"Voegmiddel","quantity":3,"total":19}]'::jsonb,
          'done', t - interval '8 days'),
         (uid, order_open, uid::text || '/demo/bon-2.jpg', 'bon-gamma.jpg', 'image/jpeg', 'Gamma', 'Rotterdam', d - 3,
          42.35, 35.00, 7.35, '[{"rate":21,"base":35,"vat":7.35}]'::jsonb,
          '[{"description":"Kitspuit en kit sanitair","quantity":2,"total":35}]'::jsonb,
          'done', t - interval '3 days');

  -- ZZP-passport documents (VCA ends soon, so the home page shows a to-do).
  insert into public.documents (user_id, doc_type, file_path, file_name, mime_type, document_number, holder_name,
                                issued_on, expires_on, insurer, coverage_amount, ai_status, created_at)
  values (uid, 'kvk_extract', uid::text || '/demo/kvk.pdf', 'kvk-uittreksel.pdf', 'application/pdf', '00000000', 'Nowak Tegelwerk',
          d - 60, null, null, null, 'done', t - interval '30 days'),
         (uid, 'vca', uid::text || '/demo/vca.pdf', 'vca-basis.pdf', 'application/pdf', 'VCA-000000', 'Marek Nowak',
          d - 3630, d + 21, null, null, 'done', t - interval '30 days'),
         (uid, 'avb', uid::text || '/demo/avb.pdf', 'avb-polis.pdf', 'application/pdf', 'AVB-000000', 'Nowak Tegelwerk',
          d - 200, d + 165, 'Voorbeeld Verzekeringen', '€ 2.500.000', 'done', t - interval '30 days');

  -- A finished job in «Мои работы».
  insert into public.works (user_id, order_id, title, description, trade, city, done_on, created_at)
  values (uid, order_done, 'Vloer woonkamer 32 m²', 'Grote vloertegels 60×60, strak gevoegd.', 'tiler', 'Rotterdam', d - 36, t - interval '30 days');

  return t;
end;
$$;
revoke execute on function public.seed_demo() from public, anon;
grant execute on function public.seed_demo() to authenticated;

-- After the app removed the sample rows: the account is an ordinary guest (or saved account) again.
-- Profile fields that still hold the sample values are emptied, so the visitor fills in their own
-- (onboarding again when the name was still Marek's).
create or replace function public.end_demo()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  perform set_config('haaks.demo_change', 'on', true);
  update public.profiles set
    demo_at = null,
    onboarded_at = case when full_name = 'Marek Nowak' then null else onboarded_at end,
    full_name = nullif(full_name, 'Marek Nowak'),
    company_name = nullif(company_name, 'Nowak Tegelwerk'),
    phone = nullif(phone, '+31 6 00000000'),
    about = case when about like 'Tegelzetter met ruim 10 jaar ervaring%' then null else about end,
    business_address = nullif(business_address, 'Voorbeeldstraat 1, 3011 AA Rotterdam'),
    kvk_number = nullif(kvk_number, '00000000'),
    iban = nullif(iban, 'NL91ABNA0417164300'),
    experience_years = case when full_name = 'Marek Nowak' then null else experience_years end
  where id = auth.uid() and demo_at is not null;
  perform set_config('haaks.demo_change', 'off', true);
end;
$$;
revoke execute on function public.end_demo() from public, anon;
grant execute on function public.end_demo() to authenticated;
