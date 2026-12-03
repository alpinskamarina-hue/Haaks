// «Sofia», the sales helper on the landing (Nasim 2026-12-03). First a builder «Bas», then Nasim asked for a
// young woman, and for one name that sounds normal in all 7 languages: Sofia. A floating helper who opens by herself
// and talks the visitor through SPIN questions (Situation, Problem, Implication, Need-payoff)
// to the free 7-day guest start. Buttons do the talking; a free question goes to the AI.
// Machine-assisted translations: have a native speaker review.
import type { Lang } from "./i18n";

export type Pain = "few" | "agency" | "papers" | "late";

type Choice = { label: string; value: number };

export type SalesHelperDict = {
  name: string;
  role: string;
  open: string; // launcher aria-label
  close: string;
  teaser: string;
  teaserYes: string;
  hello: string;
  // S: situation
  trade: { q: string; opts: string[] };
  source: { q: string; opts: string[] };
  // P: problem
  pain: { q: string; opts: { id: Pain; label: string }[] };
  // I: implication, one question per pain; the answer gives the cost of the problem
  impl: Record<Pain, { q: string; opts: Choice[]; say: (v: number) => string }>;
  // N: need-payoff
  need: Record<Pain, string>;
  needOpts: [string, string, string]; // yes / how? / not sure
  doubt: string;
  how: string;
  offer: Record<Pain, string>;
  free: string;
  inputPh: string;
  send: string;
  restart: string;
  aiOff: string;
  limit: string;
};

const eur = (n: number) => `€${Math.round(n / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

const ru: SalesHelperDict = {
  name: "София",
  role: "помощница Haaks · онлайн",
  open: "Открыть чат с помощницей",
  close: "Закрыть",
  teaser: "Привет! Я София 👋 За минуту посчитаю, сколько денег вы теряете на заказах. Ответите на 3 вопроса?",
  teaserYes: "Давай посчитаем",
  hello: "Отлично! Я каждый день помогаю строителям в Нидерландах и знаю, где они теряют деньги. Начнём: кем вы работаете?",
  trade: { q: "", opts: ["Плитка", "Сантехника", "Электрика", "Ремонт и отделка", "Плотник", "Другое"] },
  source: {
    q: "Поняла. А откуда сейчас берёте заказы?",
    opts: ["Через посредника / бюро", "Знакомые, сарафан", "Сайты вроде Werkspot", "Пока почти нет заказов"],
  },
  pain: {
    q: "А что сейчас мешает больше всего?",
    opts: [
      { id: "few", label: "Мало прямых заказов" },
      { id: "agency", label: "Посредник забирает часть денег" },
      { id: "papers", label: "Бумаги и письма на голландском" },
      { id: "late", label: "Клиенты платят поздно" },
    ],
  },
  impl: {
    few: {
      q: "Знакомо. Сколько рабочих дней в месяц вы стоите без заказа?",
      opts: [
        { label: "2–3 дня", value: 2.5 },
        { label: "Около недели", value: 5 },
        { label: "10 и больше", value: 10 },
      ],
      say: (v) => `Если день работы стоит около €300, это ${eur(v * 300)} в месяц мимо вас. За год — ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Понимаю. Сколько посредник забирает с каждого вашего часа?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 и больше", value: 12 },
      ],
      say: (v) => `При 35 часах в неделю это ${eur(v * 35 * 4.33)} в месяц и ${eur(v * 35 * 52)} в год. Это ваши деньги, они уходят посреднику. 😬`,
    },
    papers: {
      q: "Знаю, это вечно ночью. Сколько часов в неделю уходит на счета, письма и переводы?",
      opts: [
        { label: "1–2 часа", value: 1.5 },
        { label: "3–4 часа", value: 3.5 },
        { label: "5 и больше", value: 5 },
      ],
      say: (v) => `Это около ${Math.round(v * 4.33)} часов в месяц. Если ваш час стоит €40, бумаги съедают ${eur(v * 4.33 * 40)} в месяц, и никто за это не платит.`,
    },
    late: {
      q: "Неприятно. Сколько вам сейчас должны клиенты?",
      opts: [
        { label: "До €1 000", value: 1 },
        { label: "€1 000–5 000", value: 2 },
        { label: "Больше €5 000", value: 3 },
      ],
      say: () => "Эти деньги вы уже заработали, а лежат они у клиента. А бензин, материалы и аренду платить вам, и сейчас.",
    },
  },
  need: {
    few: "А если бы новые заказы рядом с домом сами приходили вам на телефон, каждый день, это бы помогло?",
    agency: "А если бы заказчики писали вам напрямую, без посредника и без процента, что бы это для вас изменило?",
    papers: "А если бы счёт и письмо клиенту на голландском делались за минуту, а объясняли всё на вашем языке, вы бы пользовались?",
    late: "А если бы клиент получал счёт с кнопкой оплаты, а вежливое напоминание уходило само, это бы помогло?",
  },
  needOpts: ["Да, конечно", "Звучит хорошо, но как?", "Сомневаюсь"],
  doubt: "Понимаю, обещаний много. Поэтому ничего не нужно покупать: 7 дней бесплатно, без регистрации и без карты. Просто посмотрите сами.",
  how: "Сейчас покажу. Вот что Haaks сделает для вас:",
  offer: {
    few: "📍 Каждое утро лента заказов рядом с вами: разрешения на стройку, тендеры, компании, которые ищут мастера. Новые приходят пушем на телефон.",
    agency: "🤝 Заказчики видят ваш профиль и пишут напрямую. Haaks не берёт процент с заказа, никогда.",
    papers: "🧾 Offerte и счёт на голландском за минуту, письма из налоговой объясняем на вашем языке и готовим ответ.",
    late: "💶 Счёт с кнопкой оплаты, статус «открыт» и напоминания клиенту на голландском, без неловких звонков.",
  },
  free: "Попробуйте 7 дней бесплатно, со всеми функциями. Без регистрации, без карты. Нажмите кнопку 👇",
  inputPh: "Или напишите свой вопрос…",
  send: "Отправить",
  restart: "Начать заново",
  aiOff: "Хороший вопрос! Сейчас не могу ответить подробно. Проще всего посмотреть самому: 7 дней бесплатно, без регистрации 👇",
  limit: "На сегодня я ответила на много ваших вопросов 🙂 Лучше всего попробовать Haaks самому: 7 дней бесплатно, без регистрации 👇",
};

const uk: SalesHelperDict = {
  name: "Софія",
  role: "помічниця Haaks · онлайн",
  open: "Відкрити чат з помічницею",
  close: "Закрити",
  teaser: "Привіт! Я Софія 👋 За хвилину порахую, скільки грошей ви втрачаєте на замовленнях. Відповісте на 3 питання?",
  teaserYes: "Давай порахуємо",
  hello: "Чудово! Я щодня допомагаю будівельникам у Нідерландах і знаю, де вони втрачають гроші. Почнімо: ким ви працюєте?",
  trade: { q: "", opts: ["Плитка", "Сантехніка", "Електрика", "Ремонт і оздоблення", "Тесляр", "Інше"] },
  source: {
    q: "Зрозуміла. А звідки зараз берете замовлення?",
    opts: ["Через посередника / бюро", "Знайомі, сарафанне радіо", "Сайти на кшталт Werkspot", "Поки майже немає замовлень"],
  },
  pain: {
    q: "А що зараз заважає найбільше?",
    opts: [
      { id: "few", label: "Мало прямих замовлень" },
      { id: "agency", label: "Посередник забирає частину грошей" },
      { id: "papers", label: "Папери й листи нідерландською" },
      { id: "late", label: "Клієнти платять пізно" },
    ],
  },
  impl: {
    few: {
      q: "Знайомо. Скільки робочих днів на місяць ви стоїте без замовлення?",
      opts: [
        { label: "2–3 дні", value: 2.5 },
        { label: "Близько тижня", value: 5 },
        { label: "10 і більше", value: 10 },
      ],
      say: (v) => `Якщо день роботи коштує близько €300, це ${eur(v * 300)} на місяць повз вас. За рік — ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Розумію. Скільки посередник забирає з кожної вашої години?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 і більше", value: 12 },
      ],
      say: (v) => `При 35 годинах на тиждень це ${eur(v * 35 * 4.33)} на місяць і ${eur(v * 35 * 52)} на рік. Це ваші гроші, вони йдуть посереднику. 😬`,
    },
    papers: {
      q: "Знаю, це завжди вночі. Скільки годин на тиждень іде на рахунки, листи й переклади?",
      opts: [
        { label: "1–2 години", value: 1.5 },
        { label: "3–4 години", value: 3.5 },
        { label: "5 і більше", value: 5 },
      ],
      say: (v) => `Це близько ${Math.round(v * 4.33)} годин на місяць. Якщо ваша година коштує €40, папери з'їдають ${eur(v * 4.33 * 40)} на місяць, і ніхто за це не платить.`,
    },
    late: {
      q: "Неприємно. Скільки вам зараз винні клієнти?",
      opts: [
        { label: "До €1 000", value: 1 },
        { label: "€1 000–5 000", value: 2 },
        { label: "Понад €5 000", value: 3 },
      ],
      say: () => "Ці гроші ви вже заробили, а лежать вони в клієнта. А бензин, матеріали й оренду платити вам, і зараз.",
    },
  },
  need: {
    few: "А якби нові замовлення біля дому самі приходили вам на телефон щодня, це б допомогло?",
    agency: "А якби замовники писали вам напряму, без посередника і без відсотка, що б це для вас змінило?",
    papers: "А якби рахунок і лист клієнту нідерландською робилися за хвилину, а все пояснювали вашою мовою, ви б користувалися?",
    late: "А якби клієнт отримував рахунок із кнопкою оплати, а ввічливе нагадування надходило само, це б допомогло?",
  },
  needOpts: ["Так, звісно", "Звучить добре, але як?", "Сумніваюся"],
  doubt: "Розумію, обіцянок багато. Тому нічого не треба купувати: 7 днів безкоштовно, без реєстрації і без картки. Просто подивіться самі.",
  how: "Зараз покажу. Ось що Haaks зробить для вас:",
  offer: {
    few: "📍 Щоранку стрічка замовлень біля вас: дозволи на будівництво, тендери, компанії, які шукають майстра. Нові приходять пушем на телефон.",
    agency: "🤝 Замовники бачать ваш профіль і пишуть напряму. Haaks не бере відсоток із замовлення, ніколи.",
    papers: "🧾 Offerte і рахунок нідерландською за хвилину, листи з податкової пояснюємо вашою мовою і готуємо відповідь.",
    late: "💶 Рахунок із кнопкою оплати, статус «відкритий» і нагадування клієнту нідерландською, без незручних дзвінків.",
  },
  free: "Спробуйте 7 днів безкоштовно, з усіма функціями. Без реєстрації, без картки. Натисніть кнопку 👇",
  inputPh: "Або напишіть своє питання…",
  send: "Надіслати",
  restart: "Почати знову",
  aiOff: "Гарне питання! Зараз не можу відповісти докладно. Найпростіше подивитися самому: 7 днів безкоштовно, без реєстрації 👇",
  limit: "На сьогодні я відповіла на багато ваших питань 🙂 Найкраще спробувати Haaks самому: 7 днів безкоштовно, без реєстрації 👇",
};

const pl: SalesHelperDict = {
  name: "Sofia",
  role: "asystentka Haaks · online",
  open: "Otwórz czat z asystentką",
  close: "Zamknij",
  teaser: "Cześć! Jestem Sofia 👋 W minutę policzę, ile pieniędzy tracisz na zleceniach. Odpowiesz na 3 pytania?",
  teaserYes: "Policzmy",
  hello: "Super! Codziennie pomagam budowlańcom w Holandii i wiem, gdzie tracą pieniądze. Zaczynamy: czym się zajmujesz?",
  trade: { q: "", opts: ["Płytki", "Hydraulika", "Elektryka", "Remonty i wykończenia", "Stolarka", "Inne"] },
  source: {
    q: "Rozumiem. A skąd teraz bierzesz zlecenia?",
    opts: ["Przez pośrednika / biuro", "Znajomi, polecenia", "Strony typu Werkspot", "Na razie prawie brak zleceń"],
  },
  pain: {
    q: "A co teraz przeszkadza najbardziej?",
    opts: [
      { id: "few", label: "Mało bezpośrednich zleceń" },
      { id: "agency", label: "Pośrednik zabiera część pieniędzy" },
      { id: "papers", label: "Papiery i listy po niderlandzku" },
      { id: "late", label: "Klienci płacą z opóźnieniem" },
    ],
  },
  impl: {
    few: {
      q: "Znam to. Ile dni roboczych w miesiącu stoisz bez zlecenia?",
      opts: [
        { label: "2–3 dni", value: 2.5 },
        { label: "Około tygodnia", value: 5 },
        { label: "10 i więcej", value: 10 },
      ],
      say: (v) => `Jeśli dzień pracy jest wart około €300, to ${eur(v * 300)} miesięcznie przechodzi Ci koło nosa. Rocznie — ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Rozumiem. Ile pośrednik zabiera z każdej Twojej godziny?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 i więcej", value: 12 },
      ],
      say: (v) => `Przy 35 godzinach tygodniowo to ${eur(v * 35 * 4.33)} miesięcznie i ${eur(v * 35 * 52)} rocznie. To Twoje pieniądze, a trafiają do pośrednika. 😬`,
    },
    papers: {
      q: "Wiem, zawsze w nocy. Ile godzin tygodniowo zajmują faktury, listy i tłumaczenia?",
      opts: [
        { label: "1–2 godziny", value: 1.5 },
        { label: "3–4 godziny", value: 3.5 },
        { label: "5 i więcej", value: 5 },
      ],
      say: (v) => `To około ${Math.round(v * 4.33)} godzin miesięcznie. Jeśli Twoja godzina jest warta €40, papiery zjadają ${eur(v * 4.33 * 40)} miesięcznie, a nikt za to nie płaci.`,
    },
    late: {
      q: "Nieprzyjemne. Ile klienci są Ci teraz winni?",
      opts: [
        { label: "Do €1 000", value: 1 },
        { label: "€1 000–5 000", value: 2 },
        { label: "Ponad €5 000", value: 3 },
      ],
      say: () => "Te pieniądze już zarobiłeś, a leżą u klienta. A paliwo, materiały i czynsz płacisz Ty, i to teraz.",
    },
  },
  need: {
    few: "A gdyby nowe zlecenia blisko domu same przychodziły na telefon, codziennie, czy to by pomogło?",
    agency: "A gdyby klienci pisali do Ciebie bezpośrednio, bez pośrednika i bez prowizji, co by to dla Ciebie zmieniło?",
    papers: "A gdyby faktura i list do klienta po niderlandzku robiły się w minutę, a wszystko tłumaczono w Twoim języku, korzystałbyś?",
    late: "A gdyby klient dostawał fakturę z przyciskiem płatności, a uprzejme przypomnienie wychodziło samo, czy to by pomogło?",
  },
  needOpts: ["Tak, jasne", "Brzmi dobrze, ale jak?", "Mam wątpliwości"],
  doubt: "Rozumiem, obietnic jest dużo. Dlatego nic nie musisz kupować: 7 dni za darmo, bez rejestracji i bez karty. Po prostu zobacz sam.",
  how: "Już pokazuję. Oto co Haaks zrobi dla Ciebie:",
  offer: {
    few: "📍 Każdego ranka lista zleceń w Twojej okolicy: pozwolenia na budowę, przetargi, firmy szukające fachowca. Nowe przychodzą powiadomieniem na telefon.",
    agency: "🤝 Klienci widzą Twój profil i piszą bezpośrednio. Haaks nigdy nie bierze prowizji od zlecenia.",
    papers: "🧾 Offerte i faktura po niderlandzku w minutę, listy z urzędu skarbowego tłumaczymy w Twoim języku i przygotowujemy odpowiedź.",
    late: "💶 Faktura z przyciskiem płatności, status «otwarta» i przypomnienia dla klienta po niderlandzku, bez niezręcznych telefonów.",
  },
  free: "Wypróbuj 7 dni za darmo, ze wszystkimi funkcjami. Bez rejestracji, bez karty. Kliknij przycisk 👇",
  inputPh: "Albo napisz swoje pytanie…",
  send: "Wyślij",
  restart: "Zacznij od nowa",
  aiOff: "Dobre pytanie! Teraz nie mogę odpowiedzieć dokładnie. Najprościej zobaczyć samemu: 7 dni za darmo, bez rejestracji 👇",
  limit: "Na dziś odpowiedziałam już na wiele Twoich pytań 🙂 Najlepiej wypróbuj Haaks sam: 7 dni za darmo, bez rejestracji 👇",
};

const ro: SalesHelperDict = {
  name: "Sofia",
  role: "asistenta Haaks · online",
  open: "Deschide chatul cu asistenta",
  close: "Închide",
  teaser: "Salut! Sunt Sofia 👋 Într-un minut calculez câți bani pierzi la comenzi. Răspunzi la 3 întrebări?",
  teaserYes: "Hai să calculăm",
  hello: "Super! Ajut zilnic constructori din Olanda și știu unde pierd bani. Să începem: ce meserie ai?",
  trade: { q: "", opts: ["Faianță", "Instalații sanitare", "Electrică", "Renovări și finisaje", "Tâmplar", "Altceva"] },
  source: {
    q: "Am înțeles. Și de unde iei acum comenzi?",
    opts: ["Prin intermediar / agenție", "Cunoscuți, recomandări", "Site-uri ca Werkspot", "Deocamdată aproape deloc"],
  },
  pain: {
    q: "Și ce te încurcă cel mai tare acum?",
    opts: [
      { id: "few", label: "Puține comenzi directe" },
      { id: "agency", label: "Intermediarul ia o parte din bani" },
      { id: "papers", label: "Acte și scrisori în olandeză" },
      { id: "late", label: "Clienții plătesc târziu" },
    ],
  },
  impl: {
    few: {
      q: "Cunosc situația. Câte zile lucrătoare pe lună stai fără comandă?",
      opts: [
        { label: "2–3 zile", value: 2.5 },
        { label: "Cam o săptămână", value: 5 },
        { label: "10 sau mai multe", value: 10 },
      ],
      say: (v) => `Dacă o zi de muncă valorează cam €300, pierzi ${eur(v * 300)} pe lună. Pe an — ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Înțeleg. Cât ia intermediarul din fiecare oră a ta?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 sau mai mult", value: 12 },
      ],
      say: (v) => `La 35 de ore pe săptămână, asta înseamnă ${eur(v * 35 * 4.33)} pe lună și ${eur(v * 35 * 52)} pe an. Sunt banii tăi și ajung la intermediar. 😬`,
    },
    papers: {
      q: "Știu, mereu noaptea. Câte ore pe săptămână îți iau facturile, scrisorile și traducerile?",
      opts: [
        { label: "1–2 ore", value: 1.5 },
        { label: "3–4 ore", value: 3.5 },
        { label: "5 sau mai multe", value: 5 },
      ],
      say: (v) => `Asta înseamnă cam ${Math.round(v * 4.33)} ore pe lună. Dacă ora ta valorează €40, actele îți mănâncă ${eur(v * 4.33 * 40)} pe lună și nimeni nu plătește pentru asta.`,
    },
    late: {
      q: "Neplăcut. Cât îți datorează acum clienții?",
      opts: [
        { label: "Sub €1 000", value: 1 },
        { label: "€1 000–5 000", value: 2 },
        { label: "Peste €5 000", value: 3 },
      ],
      say: () => "Banii ăștia i-ai câștigat deja, dar stau la client. Iar benzina, materialele și chiria le plătești tu, acum.",
    },
  },
  need: {
    few: "Și dacă comenzi noi de lângă casă ți-ar veni singure pe telefon, în fiecare zi, te-ar ajuta?",
    agency: "Și dacă clienții ți-ar scrie direct, fără intermediar și fără comision, ce ar schimba asta pentru tine?",
    papers: "Și dacă factura și scrisoarea către client în olandeză s-ar face într-un minut, cu explicații în limba ta, ai folosi-o?",
    late: "Și dacă clientul ar primi factura cu buton de plată, iar o reamintire politicoasă ar pleca singură, te-ar ajuta?",
  },
  needOpts: ["Da, sigur", "Sună bine, dar cum?", "Am îndoieli"],
  doubt: "Înțeleg, sunt multe promisiuni. De aceea nu trebuie să cumperi nimic: 7 zile gratuit, fără înregistrare și fără card. Vezi singur.",
  how: "Îți arăt acum. Iată ce face Haaks pentru tine:",
  offer: {
    few: "📍 În fiecare dimineață, lista de comenzi din zona ta: autorizații de construire, licitații, firme care caută meseriași. Cele noi vin ca notificare pe telefon.",
    agency: "🤝 Clienții îți văd profilul și îți scriu direct. Haaks nu ia niciodată comision din comandă.",
    papers: "🧾 Offerte și factură în olandeză într-un minut; scrisorile de la fisc ți le explicăm în limba ta și pregătim răspunsul.",
    late: "💶 Factură cu buton de plată, status «deschisă» și reamintiri către client în olandeză, fără telefoane jenante.",
  },
  free: "Încearcă 7 zile gratuit, cu toate funcțiile. Fără înregistrare, fără card. Apasă butonul 👇",
  inputPh: "Sau scrie întrebarea ta…",
  send: "Trimite",
  restart: "De la început",
  aiOff: "Bună întrebare! Acum nu pot răspunde pe larg. Cel mai simplu e să vezi singur: 7 zile gratuit, fără înregistrare 👇",
  limit: "Azi ți-am răspuns deja la multe întrebări 🙂 Cel mai bine încearcă Haaks singur: 7 zile gratuit, fără înregistrare 👇",
};

const tr: SalesHelperDict = {
  name: "Sofia",
  role: "Haaks asistanı · çevrimiçi",
  open: "Asistanla sohbeti aç",
  close: "Kapat",
  teaser: "Merhaba! Ben Sofia 👋 Bir dakikada işlerde ne kadar para kaybettiğinizi hesaplayayım. 3 soruya cevap verir misiniz?",
  teaserYes: "Hadi hesaplayalım",
  hello: "Harika! Her gün Hollanda'daki inşaat ustalarına yardım ediyorum ve nerede para kaybettiklerini biliyorum. Başlayalım: ne iş yapıyorsunuz?",
  trade: { q: "", opts: ["Fayans", "Tesisat", "Elektrik", "Tadilat ve boya", "Marangoz", "Diğer"] },
  source: {
    q: "Anladım. Şu an işleri nereden buluyorsunuz?",
    opts: ["Aracı / büro üzerinden", "Tanıdıklar, tavsiye", "Werkspot gibi siteler", "Şimdilik neredeyse iş yok"],
  },
  pain: {
    q: "Şu an sizi en çok ne zorluyor?",
    opts: [
      { id: "few", label: "Doğrudan iş az" },
      { id: "agency", label: "Aracı paranın bir kısmını alıyor" },
      { id: "papers", label: "Felemenkçe evrak ve mektuplar" },
      { id: "late", label: "Müşteriler geç ödüyor" },
    ],
  },
  impl: {
    few: {
      q: "Tanıdık geliyor. Ayda kaç iş günü işsiz kalıyorsunuz?",
      opts: [
        { label: "2–3 gün", value: 2.5 },
        { label: "Yaklaşık bir hafta", value: 5 },
        { label: "10 ve üzeri", value: 10 },
      ],
      say: (v) => `Bir iş günü yaklaşık €300 ederse, ayda ${eur(v * 300)} elinizden kaçıyor. Yılda — ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Anlıyorum. Aracı her saatinizden ne kadar alıyor?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 ve üzeri", value: 12 },
      ],
      say: (v) => `Haftada 35 saatle bu, ayda ${eur(v * 35 * 4.33)}, yılda ${eur(v * 35 * 52)} ediyor. Bu sizin paranız ve aracıya gidiyor. 😬`,
    },
    papers: {
      q: "Biliyorum, hep gece yarısı. Haftada faturalara, mektuplara ve çevirilere kaç saat gidiyor?",
      opts: [
        { label: "1–2 saat", value: 1.5 },
        { label: "3–4 saat", value: 3.5 },
        { label: "5 ve üzeri", value: 5 },
      ],
      say: (v) => `Bu ayda yaklaşık ${Math.round(v * 4.33)} saat. Saatiniz €40 ederse, evrak işi ayda ${eur(v * 4.33 * 40)} yiyor ve kimse bunun parasını ödemiyor.`,
    },
    late: {
      q: "Can sıkıcı. Müşteriler şu an size ne kadar borçlu?",
      opts: [
        { label: "€1 000'e kadar", value: 1 },
        { label: "€1 000–5 000", value: 2 },
        { label: "€5 000'den fazla", value: 3 },
      ],
      say: () => "Bu parayı zaten kazandınız ama müşteride duruyor. Benzini, malzemeyi ve kirayı ise siz şimdi ödüyorsunuz.",
    },
  },
  need: {
    few: "Peki evinize yakın yeni işler her gün kendiliğinden telefonunuza gelse, işinize yarar mıydı?",
    agency: "Peki müşteriler size aracısız ve komisyonsuz doğrudan yazsa, sizin için ne değişirdi?",
    papers: "Peki Felemenkçe fatura ve müşteri mektubu bir dakikada hazır olsa, her şey kendi dilinizde anlatılsa, kullanır mıydınız?",
    late: "Peki müşteri ödeme butonlu fatura alsa ve kibar bir hatırlatma kendiliğinden gitse, işinize yarar mıydı?",
  },
  needOpts: ["Evet, tabii", "Kulağa hoş geliyor, ama nasıl?", "Emin değilim"],
  doubt: "Anlıyorum, vaat çok. Bu yüzden hiçbir şey satın almanız gerekmiyor: 7 gün ücretsiz, kayıt yok, kart yok. Kendiniz görün.",
  how: "Hemen göstereyim. Haaks sizin için şunu yapar:",
  offer: {
    few: "📍 Her sabah yakınınızdaki işler: inşaat izinleri, ihaleler, usta arayan firmalar. Yenileri telefonunuza bildirim olarak gelir.",
    agency: "🤝 Müşteriler profilinizi görür ve size doğrudan yazar. Haaks işten asla komisyon almaz.",
    papers: "🧾 Felemenkçe offerte ve fatura bir dakikada; vergi dairesinden gelen mektupları kendi dilinizde açıklar, cevabı hazırlarız.",
    late: "💶 Ödeme butonlu fatura, «açık» durumu ve müşteriye Felemenkçe hatırlatmalar, can sıkıcı telefonlar olmadan.",
  },
  free: "7 gün ücretsiz deneyin, tüm özelliklerle. Kayıt yok, kart yok. Butona basın 👇",
  inputPh: "Ya da sorunuzu yazın…",
  send: "Gönder",
  restart: "Baştan başla",
  aiOff: "Güzel soru! Şu an ayrıntılı cevap veremiyorum. En kolayı kendiniz görmek: 7 gün ücretsiz, kayıt yok 👇",
  limit: "Bugün sorularınızın çoğunu cevapladım 🙂 En iyisi Haaks'ı kendiniz deneyin: 7 gün ücretsiz, kayıt yok 👇",
};

const en: SalesHelperDict = {
  name: "Sofia",
  role: "Haaks assistant · online",
  open: "Open chat with the assistant",
  close: "Close",
  teaser: "Hi! I'm Sofia 👋 In one minute I'll work out how much money you're losing on jobs. Can I ask 3 questions?",
  teaserYes: "Let's work it out",
  hello: "Great! I help builders in the Netherlands every day and I know where they lose money. Let's start: what's your trade?",
  trade: { q: "", opts: ["Tiling", "Plumbing", "Electrics", "Renovation & finishing", "Carpentry", "Other"] },
  source: {
    q: "Got it. And where do you get your jobs now?",
    opts: ["Through an agency / middleman", "Friends, word of mouth", "Sites like Werkspot", "Hardly any jobs yet"],
  },
  pain: {
    q: "What gets in your way the most right now?",
    opts: [
      { id: "few", label: "Too few direct jobs" },
      { id: "agency", label: "The middleman takes a cut" },
      { id: "papers", label: "Dutch paperwork and letters" },
      { id: "late", label: "Clients pay late" },
    ],
  },
  impl: {
    few: {
      q: "Sounds familiar. How many working days a month are you without a job?",
      opts: [
        { label: "2–3 days", value: 2.5 },
        { label: "About a week", value: 5 },
        { label: "10 or more", value: 10 },
      ],
      say: (v) => `If a working day is worth about €300, that's ${eur(v * 300)} a month passing you by. In a year: ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "I see. How much does the middleman take from each of your hours?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 or more", value: 12 },
      ],
      say: (v) => `At 35 hours a week that's ${eur(v * 35 * 4.33)} a month and ${eur(v * 35 * 52)} a year. Your money, going to the middleman. 😬`,
    },
    papers: {
      q: "I know, always late at night. How many hours a week go to invoices, letters and translations?",
      opts: [
        { label: "1–2 hours", value: 1.5 },
        { label: "3–4 hours", value: 3.5 },
        { label: "5 or more", value: 5 },
      ],
      say: (v) => `That's about ${Math.round(v * 4.33)} hours a month. If your hour is worth €40, paperwork eats ${eur(v * 4.33 * 40)} a month, and nobody pays you for it.`,
    },
    late: {
      q: "Annoying. How much do clients owe you right now?",
      opts: [
        { label: "Up to €1,000", value: 1 },
        { label: "€1,000–5,000", value: 2 },
        { label: "Over €5,000", value: 3 },
      ],
      say: () => "You've already earned that money, but it sits with the client. Fuel, materials and rent you pay yourself, right now.",
    },
  },
  need: {
    few: "What if new jobs near your home came straight to your phone, every day? Would that help?",
    agency: "What if clients wrote to you directly, with no middleman and no cut? What would that change for you?",
    papers: "What if a Dutch invoice and client letter took one minute, with everything explained in your language? Would you use it?",
    late: "What if clients got an invoice with a pay button, and a polite reminder went out by itself? Would that help?",
  },
  needOpts: ["Yes, of course", "Sounds good, but how?", "Not sure"],
  doubt: "I get it, there are lots of promises out there. That's why you don't buy anything: 7 days free, no sign-up, no card. Just see for yourself.",
  how: "Let me show you. Here's what Haaks does for you:",
  offer: {
    few: "📍 Every morning, jobs near you: building permits, tenders, companies looking for a tradesman. New ones arrive as a push on your phone.",
    agency: "🤝 Clients see your profile and write to you directly. Haaks never takes a cut of your jobs.",
    papers: "🧾 Dutch offerte and invoice in a minute; letters from the tax office explained in your language, with a reply ready.",
    late: "💶 Invoice with a pay button, «open» status and reminders to the client in Dutch, no awkward phone calls.",
  },
  free: "Try 7 days free, with everything. No sign-up, no card. Tap the button 👇",
  inputPh: "Or type your question…",
  send: "Send",
  restart: "Start again",
  aiOff: "Good question! I can't answer in detail right now. The easiest way is to see for yourself: 7 days free, no sign-up 👇",
  limit: "I've answered a lot of your questions today 🙂 Best to try Haaks yourself: 7 days free, no sign-up 👇",
};

const nl: SalesHelperDict = {
  name: "Sofia",
  role: "assistent van Haaks · online",
  open: "Open chat met de assistent",
  close: "Sluiten",
  teaser: "Hoi! Ik ben Sofia 👋 In één minuut reken ik uit hoeveel geld je misloopt op klussen. Mag ik 3 vragen stellen?",
  teaserYes: "Reken maar uit",
  hello: "Top! Ik help elke dag bouwvakkers in Nederland en ik weet waar ze geld laten liggen. We beginnen: wat is je vak?",
  trade: { q: "", opts: ["Tegelzetter", "Loodgieter", "Elektricien", "Renovatie & afbouw", "Timmerman", "Anders"] },
  source: {
    q: "Duidelijk. Waar haal je nu je klussen vandaan?",
    opts: ["Via bemiddelaar / bureau", "Kennissen, mond-tot-mond", "Sites zoals Werkspot", "Nog bijna geen klussen"],
  },
  pain: {
    q: "Wat zit je nu het meest in de weg?",
    opts: [
      { id: "few", label: "Te weinig directe klussen" },
      { id: "agency", label: "Bemiddelaar pakt een deel" },
      { id: "papers", label: "Papierwerk en brieven" },
      { id: "late", label: "Klanten betalen laat" },
    ],
  },
  impl: {
    few: {
      q: "Herkenbaar. Hoeveel werkdagen per maand zit je zonder klus?",
      opts: [
        { label: "2–3 dagen", value: 2.5 },
        { label: "Ongeveer een week", value: 5 },
        { label: "10 of meer", value: 10 },
      ],
      say: (v) => `Als een werkdag zo'n €300 waard is, loop je ${eur(v * 300)} per maand mis. Per jaar: ${eur(v * 300 * 12)}. 😬`,
    },
    agency: {
      q: "Snap ik. Hoeveel houdt de bemiddelaar in op elk uur van jou?",
      opts: [
        { label: "€5", value: 5 },
        { label: "€8–10", value: 9 },
        { label: "€12 of meer", value: 12 },
      ],
      say: (v) => `Bij 35 uur per week is dat ${eur(v * 35 * 4.33)} per maand en ${eur(v * 35 * 52)} per jaar. Jouw geld, dat naar de bemiddelaar gaat. 😬`,
    },
    papers: {
      q: "Ik weet het, altijd 's avonds laat. Hoeveel uur per week gaat op aan facturen, brieven en vertalen?",
      opts: [
        { label: "1–2 uur", value: 1.5 },
        { label: "3–4 uur", value: 3.5 },
        { label: "5 of meer", value: 5 },
      ],
      say: (v) => `Dat is zo'n ${Math.round(v * 4.33)} uur per maand. Als je uur €40 waard is, kost papierwerk je ${eur(v * 4.33 * 40)} per maand, en niemand betaalt je ervoor.`,
    },
    late: {
      q: "Vervelend. Hoeveel zijn klanten je nu schuldig?",
      opts: [
        { label: "Tot €1.000", value: 1 },
        { label: "€1.000–5.000", value: 2 },
        { label: "Meer dan €5.000", value: 3 },
      ],
      say: () => "Dat geld heb je al verdiend, maar het staat bij de klant. Brandstof, materiaal en huur betaal jij wel, en nu.",
    },
  },
  need: {
    few: "En als nieuwe klussen dicht bij huis elke dag vanzelf op je telefoon binnenkwamen, zou dat helpen?",
    agency: "En als klanten je direct schreven, zonder bemiddelaar en zonder procent, wat zou dat voor jou veranderen?",
    papers: "En als een factuur en klantbrief in één minuut klaar waren, met uitleg in je eigen taal, zou je dat gebruiken?",
    late: "En als de klant een factuur met betaalknop kreeg en een vriendelijke herinnering vanzelf ging, zou dat helpen?",
  },
  needOpts: ["Ja, zeker", "Klinkt goed, maar hoe?", "Twijfel nog"],
  doubt: "Snap ik, er wordt veel beloofd. Daarom hoef je niets te kopen: 7 dagen gratis, zonder registratie en zonder pas. Kijk gewoon zelf.",
  how: "Ik laat het zien. Dit doet Haaks voor jou:",
  offer: {
    few: "📍 Elke ochtend klussen bij jou in de buurt: bouwvergunningen, aanbestedingen, bedrijven die een vakman zoeken. Nieuwe komen als melding op je telefoon.",
    agency: "🤝 Klanten zien je profiel en schrijven je direct. Haaks neemt nooit een procent van je klus.",
    papers: "🧾 Offerte en factuur in één minuut; brieven van de Belastingdienst leggen we uit in je eigen taal, met een antwoord klaar.",
    late: "💶 Factuur met betaalknop, status «open» en herinneringen aan de klant, zonder vervelende telefoontjes.",
  },
  free: "Probeer 7 dagen gratis, met alles erop en eraan. Geen registratie, geen pas. Tik op de knop 👇",
  inputPh: "Of typ je vraag…",
  send: "Versturen",
  restart: "Opnieuw beginnen",
  aiOff: "Goede vraag! Ik kan nu niet uitgebreid antwoorden. Het makkelijkst is zelf kijken: 7 dagen gratis, zonder registratie 👇",
  limit: "Ik heb vandaag al veel van je vragen beantwoord 🙂 Probeer Haaks het best zelf: 7 dagen gratis, zonder registratie 👇",
};

const DICTS: Record<Lang, SalesHelperDict> = { ru, uk, pl, ro, tr, en, nl };

export function getSalesHelper(lang: Lang): SalesHelperDict {
  return DICTS[lang] ?? en;
}
