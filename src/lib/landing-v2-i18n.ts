// Landing v2 (Nasim 2026-12-02, built after the Ogledko example): pain first, every block with a small
// animated scene. Texts for the scenes stay short; Dutch document words (Offerte, Factuur, Akkoord) stay Dutch.
// Machine-assisted translations: have a native speaker review.
import type { Lang } from "./i18n";

type Item = { title: string; text: string };

export type LandingV2Dict = {
  navHow: string;
  navFeatures: string;
  eyebrow: string;
  title: [string, string, string]; // before, highlighted, after
  lead: string;
  chips: string[];
  haveAccount: string;
  signIn: string;
  isCompany: string;
  companyLink: string;
  phone: {
    feed: string;
    permitTag: string;
    permitTitle: string;
    permitMeta: string;
    letterTag: string;
    letterMeta: string;
    akkoordMeta: string;
    float: [string, string, string];
  };
  painEyebrow: string;
  painTitle: string;
  painLead: string;
  pains: Item[]; // 6
  pv: {
    yourWork: string;
    middleman: string;
    perContact: string;
    perMonth: string;
    job: string;
    jobPlace: string;
    taken: string;
    takenBy: string;
    youLate: string;
    unpaid: string;
    daysWait: string;
    company: string;
    you: string;
    dbaQ: [string, string, string];
  };
  turnTitle: string;
  turnText: string;
  turnCta: string;
  howTitle: string;
  how: Item[]; // 4
  featTitle: string;
  featLead: string;
  feats: Item[]; // 6
  fv: {
    tabs: [string, string, string, string];
    hours: string;
    total: string;
    newJobs: string;
    checked: string;
  };
  stats: { n: string; label: string }[]; // 4
  finalTitle: string;
  finalText: string;
};

const ru: LandingV2Dict = {
  navHow: "Как это работает",
  navFeatures: "Возможности",
  eyebrow: "Для строителей ZZP в Нидерландах",
  title: ["Заказчики ищут строителя ", "прямо сейчас.", " Haaks показывает их вам первым"],
  lead: "Новые разрешения на стройку рядом с вами, письмо владельцу на голландском и все бумаги ZZP. Без комиссии, на вашем языке.",
  chips: ["Без карты", "7 дней всё открыто", "0% комиссии", "7 языков"],
  haveAccount: "Уже есть аккаунт?",
  signIn: "Войти",
  isCompany: "Вы компания?",
  companyLink: "Разместить заказ",
  phone: {
    feed: "Лента",
    permitTag: "Новое разрешение",
    permitTitle: "Пристройка, Utrecht",
    permitMeta: "3,2 км от вас · подано вчера",
    letterTag: "Письмо готово",
    letterMeta: "на голландском · 1 кнопка",
    akkoordMeta: "заказчик принял предложение",
    float: ["новых заказа рядом", "письмо на голландском", "счёт оплачен"],
  },
  painEyebrow: "Знакомо?",
  painTitle: "Работы много. Но заказы достаются другим",
  painLead:
    "Строитель ZZP теряет деньги не потому, что плохо работает, а потому что узнаёт о заказах последним, платит посредникам и тратит вечера на бумаги.",
  pains: [
    { title: "Платите посредникам", text: "Сайты заказов берут деньги за каждый контакт, агентства берут процент с каждого часа. Даже если заказчик выбрал не вас." },
    { title: "Узнаёте о заказе последним", text: "Владелец получил разрешение на стройку и уже ищет строителя. А вы увидите объявление, когда всё решено." },
    { title: "Голландский язык", text: "Письмо заказчику, предложение, ответ из налоговой. Каждый раз переводчик, ошибки и сомнения." },
    { title: "Бумаги по вечерам", text: "Предложения, счета, часы, btw verlegd, документы для подрядчика. После 10 часов на стройке." },
    { title: "Платят с опозданием", text: "Почти половина ZZP ждёт деньги дольше срока. Напоминать неловко, а без денег не купить материал." },
    { title: "Компании боятся ZZP", text: "С 2026 года налоговая проверяет «фиктивных ZZP». Фирмы берут тех, кто может показать документы и своих клиентов." },
  ],
  pv: {
    yourWork: "ваша работа",
    middleman: "посредник",
    perContact: "€3–96 за контакт",
    perMonth: "−€720 в месяц",
    job: "Ремонт ванной",
    jobPlace: "Amersfoort · 5 км",
    taken: "Уже договорились",
    takenBy: "с другим строителем",
    youLate: "вы узнали через 2 недели",
    unpaid: "Не оплачен",
    daysWait: "дней ждёте",
    company: "Компания BV",
    you: "Вы, ZZP",
    dbaQ: ["«А вы точно не ", "фиктивный ZZP", "?»"],
  },
  turnTitle: "Haaks решает это в одном приложении",
  turnText: "Заказы раньше других, письма на голландском, бумаги за минуту. На вашем языке.",
  turnCta: "Попробовать бесплатно",
  howTitle: "От разрешения на стройку до оплаченного счёта",
  how: [
    { title: "Новая стройка рядом", text: "Каждое утро: разрешения, тендеры, заказы компаний" },
    { title: "Письмо владельцу", text: "На голландском, в одну кнопку" },
    { title: "Предложение → Akkoord", text: "Заказчик принимает по ссылке" },
    { title: "Счёт оплачен", text: "Кнопка «Оплатить» и напоминания" },
  ],
  featTitle: "Всё для работы ZZP в одном месте",
  featLead: "Сначала заказчики, потом бумаги. Всё на вашем языке, а заказчик видит голландский.",
  feats: [
    { title: "Лента заказов", text: "Разрешения на стройку по всей стране, тендеры и заказы компаний. Только по вашей профессии и району." },
    { title: "Письма на голландском", text: "Вы пишете на своём языке, заказчик получает правильный голландский." },
    { title: "Предложение и счёт", text: "Offerte за минуту, Akkoord по ссылке, из него сразу Factuur с кнопкой «Оплатить»." },
    { title: "Часы → счёт", text: "Вносите часы, подрядчик подтверждает по ссылке, счёт готов сам." },
    { title: "ZZP-паспорт", text: "KvK, VCA, страховка и отзывы одной ссылкой. Компания видит, что вы настоящий предприниматель." },
    { title: "Сразу на телефон", text: "Уведомление или Telegram, как только рядом появился подходящий заказ." },
  ],
  fv: { tabs: ["Заказы", "Скоро стройка", "Тендеры", "Компании"], hours: "часы", total: "итого", newJobs: "новых заказов", checked: "проверено" },
  stats: [
    { n: "0%", label: "комиссии с заказа" },
    { n: "€0", label: "за контакт с заказчиком" },
    { n: "7", label: "языков в приложении" },
    { n: "7", label: "дней всё бесплатно" },
  ],
  finalTitle: "Новая стройка рядом с вами появится завтра утром",
  finalText: "Откройте Haaks за минуту и узнайте о ней первым.",
};

const uk: LandingV2Dict = {
  navHow: "Як це працює",
  navFeatures: "Можливості",
  eyebrow: "Для будівельників ZZP у Нідерландах",
  title: ["Замовники шукають будівельника ", "просто зараз.", " Haaks показує їх вам першим"],
  lead: "Нові дозволи на будівництво поруч із вами, лист власнику нідерландською і всі папери ZZP. Без комісії, вашою мовою.",
  chips: ["Без картки", "7 днів усе відкрито", "0% комісії", "7 мов"],
  haveAccount: "Вже є акаунт?",
  signIn: "Увійти",
  isCompany: "Ви компанія?",
  companyLink: "Розмістити замовлення",
  phone: {
    feed: "Стрічка",
    permitTag: "Новий дозвіл",
    permitTitle: "Прибудова, Utrecht",
    permitMeta: "3,2 км від вас · подано вчора",
    letterTag: "Лист готовий",
    letterMeta: "нідерландською · 1 кнопка",
    akkoordMeta: "замовник прийняв пропозицію",
    float: ["нових замовлення поруч", "лист нідерландською", "рахунок оплачено"],
  },
  painEyebrow: "Знайомо?",
  painTitle: "Роботи багато. Але замовлення дістаються іншим",
  painLead:
    "Будівельник ZZP втрачає гроші не тому, що погано працює, а тому, що дізнається про замовлення останнім, платить посередникам і витрачає вечори на папери.",
  pains: [
    { title: "Платите посередникам", text: "Сайти замовлень беруть гроші за кожен контакт, агентства беруть відсоток з кожної години. Навіть якщо замовник обрав не вас." },
    { title: "Дізнаєтеся останнім", text: "Власник отримав дозвіл на будівництво і вже шукає будівельника. А ви побачите оголошення, коли все вирішено." },
    { title: "Нідерландська мова", text: "Лист замовнику, пропозиція, відповідь податковій. Щоразу перекладач, помилки й сумніви." },
    { title: "Папери вечорами", text: "Пропозиції, рахунки, години, btw verlegd, документи для підрядника. Після 10 годин на будові." },
    { title: "Платять із запізненням", text: "Майже половина ZZP чекає гроші довше строку. Нагадувати незручно, а без грошей не купити матеріал." },
    { title: "Компанії бояться ZZP", text: "З 2026 року податкова перевіряє «фіктивних ZZP». Фірми беруть тих, хто може показати документи і своїх клієнтів." },
  ],
  pv: {
    yourWork: "ваша робота",
    middleman: "посередник",
    perContact: "€3–96 за контакт",
    perMonth: "−€720 на місяць",
    job: "Ремонт ванної",
    jobPlace: "Amersfoort · 5 км",
    taken: "Вже домовилися",
    takenBy: "з іншим будівельником",
    youLate: "ви дізналися через 2 тижні",
    unpaid: "Не оплачено",
    daysWait: "днів чекаєте",
    company: "Компанія BV",
    you: "Ви, ZZP",
    dbaQ: ["«А ви точно не ", "фіктивний ZZP", "?»"],
  },
  turnTitle: "Haaks вирішує це в одному застосунку",
  turnText: "Замовлення раніше за інших, листи нідерландською, папери за хвилину. Вашою мовою.",
  turnCta: "Спробувати безкоштовно",
  howTitle: "Від дозволу на будівництво до оплаченого рахунку",
  how: [
    { title: "Нове будівництво поруч", text: "Щоранку: дозволи, тендери, замовлення компаній" },
    { title: "Лист власнику", text: "Нідерландською, в одну кнопку" },
    { title: "Пропозиція → Akkoord", text: "Замовник приймає за посиланням" },
    { title: "Рахунок оплачено", text: "Кнопка «Оплатити» і нагадування" },
  ],
  featTitle: "Усе для роботи ZZP в одному місці",
  featLead: "Спочатку замовники, потім папери. Усе вашою мовою, а замовник бачить нідерландську.",
  feats: [
    { title: "Стрічка замовлень", text: "Дозволи на будівництво по всій країні, тендери і замовлення компаній. Лише за вашою професією і районом." },
    { title: "Листи нідерландською", text: "Ви пишете своєю мовою, замовник отримує правильну нідерландську." },
    { title: "Пропозиція і рахунок", text: "Offerte за хвилину, Akkoord за посиланням, з нього одразу Factuur з кнопкою «Оплатити»." },
    { title: "Години → рахунок", text: "Вносите години, підрядник підтверджує за посиланням, рахунок готовий сам." },
    { title: "ZZP-паспорт", text: "KvK, VCA, страховка і відгуки одним посиланням. Компанія бачить, що ви справжній підприємець." },
    { title: "Одразу на телефон", text: "Сповіщення або Telegram, щойно поруч з’явилося відповідне замовлення." },
  ],
  fv: { tabs: ["Замовлення", "Скоро будова", "Тендери", "Компанії"], hours: "години", total: "разом", newJobs: "нових замовлень", checked: "перевірено" },
  stats: [
    { n: "0%", label: "комісії із замовлення" },
    { n: "€0", label: "за контакт із замовником" },
    { n: "7", label: "мов у застосунку" },
    { n: "7", label: "днів усе безкоштовно" },
  ],
  finalTitle: "Нове будівництво поруч із вами з’явиться завтра зранку",
  finalText: "Відкрийте Haaks за хвилину і дізнайтеся про нього першим.",
};

const pl: LandingV2Dict = {
  navHow: "Jak to działa",
  navFeatures: "Możliwości",
  eyebrow: "Dla budowlańców ZZP w Holandii",
  title: ["Klienci szukają wykonawcy ", "właśnie teraz.", " Haaks pokazuje ich Tobie pierwszemu"],
  lead: "Nowe pozwolenia na budowę w Twojej okolicy, list do właściciela po niderlandzku i wszystkie papiery ZZP. Bez prowizji, w Twoim języku.",
  chips: ["Bez karty", "7 dni wszystko otwarte", "0% prowizji", "7 języków"],
  haveAccount: "Masz już konto?",
  signIn: "Zaloguj się",
  isCompany: "Jesteś firmą?",
  companyLink: "Dodaj zlecenie",
  phone: {
    feed: "Zlecenia",
    permitTag: "Nowe pozwolenie",
    permitTitle: "Rozbudowa, Utrecht",
    permitMeta: "3,2 km od Ciebie · złożone wczoraj",
    letterTag: "List gotowy",
    letterMeta: "po niderlandzku · 1 przycisk",
    akkoordMeta: "klient przyjął ofertę",
    float: ["nowe zlecenia w pobliżu", "list po niderlandzku", "faktura opłacona"],
  },
  painEyebrow: "Znasz to?",
  painTitle: "Pracy jest dużo. Ale zlecenia trafiają do innych",
  painLead:
    "Budowlaniec ZZP traci pieniądze nie dlatego, że źle pracuje, ale dlatego, że dowiaduje się o zleceniach ostatni, płaci pośrednikom i spędza wieczory nad papierami.",
  pains: [
    { title: "Płacisz pośrednikom", text: "Portale zleceń biorą pieniądze za każdy kontakt, agencje procent od każdej godziny. Nawet gdy klient wybrał kogoś innego." },
    { title: "Dowiadujesz się ostatni", text: "Właściciel dostał pozwolenie na budowę i już szuka wykonawcy. A Ty zobaczysz ogłoszenie, gdy wszystko jest ustalone." },
    { title: "Język niderlandzki", text: "List do klienta, oferta, odpowiedź do urzędu skarbowego. Za każdym razem tłumacz, błędy i wątpliwości." },
    { title: "Papiery wieczorami", text: "Oferty, faktury, godziny, btw verlegd, dokumenty dla wykonawcy. Po 10 godzinach na budowie." },
    { title: "Płacą z opóźnieniem", text: "Prawie połowa ZZP czeka na pieniądze dłużej niż termin. Przypominać niezręcznie, a bez pieniędzy nie kupisz materiału." },
    { title: "Firmy boją się ZZP", text: "Od 2026 roku urząd skarbowy sprawdza „fikcyjnych ZZP”. Firmy biorą tych, którzy pokażą dokumenty i własnych klientów." },
  ],
  pv: {
    yourWork: "Twoja praca",
    middleman: "pośrednik",
    perContact: "€3–96 za kontakt",
    perMonth: "−€720 miesięcznie",
    job: "Remont łazienki",
    jobPlace: "Amersfoort · 5 km",
    taken: "Już ustalone",
    takenBy: "z innym wykonawcą",
    youLate: "dowiedziałeś się po 2 tygodniach",
    unpaid: "Nieopłacona",
    daysWait: "dni czekasz",
    company: "Firma BV",
    you: "Ty, ZZP",
    dbaQ: ["„Czy na pewno nie jesteś ", "fikcyjnym ZZP", "?”"],
  },
  turnTitle: "Haaks rozwiązuje to w jednej aplikacji",
  turnText: "Zlecenia przed innymi, listy po niderlandzku, papiery w minutę. W Twoim języku.",
  turnCta: "Wypróbuj za darmo",
  howTitle: "Od pozwolenia na budowę do opłaconej faktury",
  how: [
    { title: "Nowa budowa w pobliżu", text: "Każdego ranka: pozwolenia, przetargi, zlecenia firm" },
    { title: "List do właściciela", text: "Po niderlandzku, jednym przyciskiem" },
    { title: "Oferta → Akkoord", text: "Klient akceptuje przez link" },
    { title: "Faktura opłacona", text: "Przycisk „Zapłać” i przypomnienia" },
  ],
  featTitle: "Wszystko dla pracy ZZP w jednym miejscu",
  featLead: "Najpierw klienci, potem papiery. Wszystko w Twoim języku, a klient widzi niderlandzki.",
  feats: [
    { title: "Lista zleceń", text: "Pozwolenia na budowę w całym kraju, przetargi i zlecenia firm. Tylko dla Twojego zawodu i regionu." },
    { title: "Listy po niderlandzku", text: "Piszesz w swoim języku, klient dostaje poprawny niderlandzki." },
    { title: "Oferta i faktura", text: "Offerte w minutę, Akkoord przez link, z niego od razu Factuur z przyciskiem „Zapłać”." },
    { title: "Godziny → faktura", text: "Wpisujesz godziny, wykonawca potwierdza przez link, faktura gotowa sama." },
    { title: "Paszport ZZP", text: "KvK, VCA, ubezpieczenie i opinie jednym linkiem. Firma widzi, że jesteś prawdziwym przedsiębiorcą." },
    { title: "Od razu na telefon", text: "Powiadomienie lub Telegram, gdy tylko w pobliżu pojawi się pasujące zlecenie." },
  ],
  fv: { tabs: ["Zlecenia", "Wkrótce budowa", "Przetargi", "Firmy"], hours: "godziny", total: "razem", newJobs: "nowych zleceń", checked: "sprawdzone" },
  stats: [
    { n: "0%", label: "prowizji od zlecenia" },
    { n: "€0", label: "za kontakt z klientem" },
    { n: "7", label: "języków w aplikacji" },
    { n: "7", label: "dni wszystko za darmo" },
  ],
  finalTitle: "Nowa budowa w Twojej okolicy pojawi się jutro rano",
  finalText: "Otwórz Haaks w minutę i dowiedz się o niej pierwszy.",
};

const ro: LandingV2Dict = {
  navHow: "Cum funcționează",
  navFeatures: "Funcții",
  eyebrow: "Pentru constructorii ZZP din Țările de Jos",
  title: ["Clienții caută un constructor ", "chiar acum.", " Haaks ți-i arată primul"],
  lead: "Autorizații de construire noi lângă tine, scrisoare către proprietar în neerlandeză și toate actele ZZP. Fără comision, în limba ta.",
  chips: ["Fără card", "7 zile totul deschis", "0% comision", "7 limbi"],
  haveAccount: "Ai deja cont?",
  signIn: "Intră",
  isCompany: "Ești o firmă?",
  companyLink: "Publică o lucrare",
  phone: {
    feed: "Lucrări",
    permitTag: "Autorizație nouă",
    permitTitle: "Extindere, Utrecht",
    permitMeta: "3,2 km de tine · depusă ieri",
    letterTag: "Scrisoare gata",
    letterMeta: "în neerlandeză · 1 buton",
    akkoordMeta: "clientul a acceptat oferta",
    float: ["lucrări noi aproape", "scrisoare în neerlandeză", "factură plătită"],
  },
  painEyebrow: "Îți sună cunoscut?",
  painTitle: "Muncă e multă. Dar lucrările le iau alții",
  painLead:
    "Constructorul ZZP pierde bani nu pentru că lucrează prost, ci pentru că află ultimul de lucrări, plătește intermediari și își petrece serile cu actele.",
  pains: [
    { title: "Plătești intermediari", text: "Site-urile de lucrări iau bani pentru fiecare contact, agențiile procent din fiecare oră. Chiar dacă clientul a ales pe altcineva." },
    { title: "Afli ultimul", text: "Proprietarul a primit autorizația de construire și caută deja constructor. Tu vezi anunțul când totul e decis." },
    { title: "Limba neerlandeză", text: "Scrisoare către client, ofertă, răspuns la fisc. De fiecare dată traducător, greșeli și îndoieli." },
    { title: "Acte seara", text: "Oferte, facturi, ore, btw verlegd, documente pentru antreprenor. După 10 ore pe șantier." },
    { title: "Plătesc cu întârziere", text: "Aproape jumătate din ZZP așteaptă banii peste termen. E jenant să amintești, iar fără bani nu cumperi material." },
    { title: "Firmele se tem de ZZP", text: "Din 2026 fiscul verifică „ZZP fictivi”. Firmele îi iau pe cei care pot arăta acte și clienți proprii." },
  ],
  pv: {
    yourWork: "munca ta",
    middleman: "intermediar",
    perContact: "€3–96 pe contact",
    perMonth: "−€720 pe lună",
    job: "Renovare baie",
    jobPlace: "Amersfoort · 5 km",
    taken: "S-au înțeles deja",
    takenBy: "cu alt constructor",
    youLate: "ai aflat după 2 săptămâni",
    unpaid: "Neplătită",
    daysWait: "zile aștepți",
    company: "Firmă BV",
    you: "Tu, ZZP",
    dbaQ: ["„Sigur nu ești un ", "ZZP fictiv", "?”"],
  },
  turnTitle: "Haaks rezolvă asta într-o singură aplicație",
  turnText: "Lucrări înaintea altora, scrisori în neerlandeză, acte într-un minut. În limba ta.",
  turnCta: "Încearcă gratuit",
  howTitle: "De la autorizația de construire la factura plătită",
  how: [
    { title: "Șantier nou aproape", text: "În fiecare dimineață: autorizații, licitații, lucrări de la firme" },
    { title: "Scrisoare către proprietar", text: "În neerlandeză, cu un singur buton" },
    { title: "Ofertă → Akkoord", text: "Clientul acceptă prin link" },
    { title: "Factură plătită", text: "Butonul „Plătește” și mementouri" },
  ],
  featTitle: "Tot ce îți trebuie ca ZZP, într-un singur loc",
  featLead: "Întâi clienții, apoi actele. Totul în limba ta, iar clientul vede neerlandeză.",
  feats: [
    { title: "Lista de lucrări", text: "Autorizații de construire din toată țara, licitații și lucrări de la firme. Doar pentru meseria și zona ta." },
    { title: "Scrisori în neerlandeză", text: "Scrii în limba ta, clientul primește neerlandeză corectă." },
    { title: "Ofertă și factură", text: "Offerte într-un minut, Akkoord prin link, din el direct Factuur cu butonul „Plătește”." },
    { title: "Ore → factură", text: "Introduci orele, antreprenorul confirmă prin link, factura se face singură." },
    { title: "Pașaport ZZP", text: "KvK, VCA, asigurare și recenzii într-un singur link. Firma vede că ești antreprenor adevărat." },
    { title: "Direct pe telefon", text: "Notificare sau Telegram imediat ce apare o lucrare potrivită aproape." },
  ],
  fv: { tabs: ["Lucrări", "Șantier curând", "Licitații", "Firme"], hours: "ore", total: "total", newJobs: "lucrări noi", checked: "verificat" },
  stats: [
    { n: "0%", label: "comision din lucrare" },
    { n: "€0", label: "pe contact cu clientul" },
    { n: "7", label: "limbi în aplicație" },
    { n: "7", label: "zile totul gratuit" },
  ],
  finalTitle: "Un șantier nou lângă tine apare mâine dimineață",
  finalText: "Deschide Haaks într-un minut și află primul de el.",
};

const tr: LandingV2Dict = {
  navHow: "Nasıl çalışır",
  navFeatures: "Özellikler",
  eyebrow: "Hollanda'daki ZZP inşaat ustaları için",
  title: ["Müşteriler ", "şu anda", " usta arıyor. Haaks onları size ilk gösterir"],
  lead: "Yakınınızdaki yeni inşaat izinleri, ev sahibine Hollandaca mektup ve tüm ZZP evrakları. Komisyon yok, kendi dilinizde.",
  chips: ["Kart gerekmez", "7 gün her şey açık", "%0 komisyon", "7 dil"],
  haveAccount: "Hesabınız var mı?",
  signIn: "Giriş yap",
  isCompany: "Şirket misiniz?",
  companyLink: "İş ilanı ver",
  phone: {
    feed: "İşler",
    permitTag: "Yeni izin",
    permitTitle: "Ek bina, Utrecht",
    permitMeta: "size 3,2 km · dün başvuruldu",
    letterTag: "Mektup hazır",
    letterMeta: "Hollandaca · 1 düğme",
    akkoordMeta: "müşteri teklifi kabul etti",
    float: ["yakında yeni iş", "Hollandaca mektup", "fatura ödendi"],
  },
  painEyebrow: "Tanıdık geldi mi?",
  painTitle: "İş çok. Ama siparişler başkalarına gidiyor",
  painLead:
    "ZZP usta kötü çalıştığı için değil, işleri en son duyduğu, aracılara ödediği ve akşamlarını evrakla geçirdiği için para kaybeder.",
  pains: [
    { title: "Aracılara ödüyorsunuz", text: "İş siteleri her iletişim için para, ajanslar her saatten yüzde alır. Müşteri sizi seçmese bile." },
    { title: "En son siz duyuyorsunuz", text: "Ev sahibi inşaat iznini aldı ve usta arıyor. Siz ilanı her şey bitince görüyorsunuz." },
    { title: "Hollandaca", text: "Müşteriye mektup, teklif, vergi dairesine cevap. Her seferinde çevirmen, hata ve şüphe." },
    { title: "Akşamları evrak", text: "Teklifler, faturalar, saatler, btw verlegd, yüklenici belgeleri. Şantiyede 10 saatten sonra." },
    { title: "Geç ödüyorlar", text: "ZZP'lerin neredeyse yarısı parasını vadeden geç alıyor. Hatırlatmak zor, para yoksa malzeme de yok." },
    { title: "Şirketler ZZP'den çekiniyor", text: "2026'dan beri vergi dairesi „sahte ZZP”leri denetliyor. Şirketler belge ve kendi müşterisini gösterebileni seçiyor." },
  ],
  pv: {
    yourWork: "sizin işiniz",
    middleman: "aracı",
    perContact: "iletişim başı €3–96",
    perMonth: "ayda −€720",
    job: "Banyo yenileme",
    jobPlace: "Amersfoort · 5 km",
    taken: "Anlaşıldı bile",
    takenBy: "başka bir ustayla",
    youLate: "2 hafta sonra duydunuz",
    unpaid: "Ödenmedi",
    daysWait: "gündür bekliyorsunuz",
    company: "Şirket BV",
    you: "Siz, ZZP",
    dbaQ: ["„Siz ", "sahte ZZP", " değilsiniz, değil mi?”"],
  },
  turnTitle: "Haaks bunu tek bir uygulamada çözer",
  turnText: "İşler herkesten önce, Hollandaca mektuplar, evrak bir dakikada. Kendi dilinizde.",
  turnCta: "Ücretsiz deneyin",
  howTitle: "İnşaat izninden ödenmiş faturaya",
  how: [
    { title: "Yakında yeni inşaat", text: "Her sabah: izinler, ihaleler, şirket işleri" },
    { title: "Ev sahibine mektup", text: "Hollandaca, tek düğmeyle" },
    { title: "Teklif → Akkoord", text: "Müşteri bağlantıdan kabul eder" },
    { title: "Fatura ödendi", text: "„Öde” düğmesi ve hatırlatmalar" },
  ],
  featTitle: "ZZP işi için her şey tek yerde",
  featLead: "Önce müşteriler, sonra evrak. Her şey sizin dilinizde, müşteri Hollandaca görür.",
  feats: [
    { title: "İş akışı", text: "Ülke genelinde inşaat izinleri, ihaleler ve şirket işleri. Sadece mesleğinize ve bölgenize uygun olanlar." },
    { title: "Hollandaca mektuplar", text: "Kendi dilinizde yazarsınız, müşteri doğru Hollandaca alır." },
    { title: "Teklif ve fatura", text: "Bir dakikada Offerte, bağlantıyla Akkoord, ondan hemen „Öde” düğmeli Factuur." },
    { title: "Saatler → fatura", text: "Saatleri girersiniz, yüklenici bağlantıdan onaylar, fatura kendiliğinden hazır." },
    { title: "ZZP pasaportu", text: "KvK, VCA, sigorta ve yorumlar tek bağlantıda. Şirket gerçek bir girişimci olduğunuzu görür." },
    { title: "Hemen telefona", text: "Yakında uygun bir iş çıkar çıkmaz bildirim veya Telegram." },
  ],
  fv: { tabs: ["İşler", "Yakında inşaat", "İhaleler", "Şirketler"], hours: "saat", total: "toplam", newJobs: "yeni iş", checked: "doğrulandı" },
  stats: [
    { n: "%0", label: "işten komisyon" },
    { n: "€0", label: "müşteriyle iletişim başı" },
    { n: "7", label: "uygulamada dil" },
    { n: "7", label: "gün her şey ücretsiz" },
  ],
  finalTitle: "Yakınınızda yeni bir inşaat yarın sabah çıkacak",
  finalText: "Haaks'ı bir dakikada açın ve ilk siz haberdar olun.",
};

const en: LandingV2Dict = {
  navHow: "How it works",
  navFeatures: "Features",
  eyebrow: "For ZZP builders in the Netherlands",
  title: ["Clients are looking for a builder ", "right now.", " Haaks shows them to you first"],
  lead: "New building permits near you, a letter to the owner in Dutch and all your ZZP paperwork. No commission, in your language.",
  chips: ["No card", "7 days everything open", "0% commission", "7 languages"],
  haveAccount: "Already have an account?",
  signIn: "Sign in",
  isCompany: "A company?",
  companyLink: "Post a job",
  phone: {
    feed: "Feed",
    permitTag: "New permit",
    permitTitle: "Extension, Utrecht",
    permitMeta: "3.2 km from you · filed yesterday",
    letterTag: "Letter ready",
    letterMeta: "in Dutch · 1 tap",
    akkoordMeta: "client accepted the quote",
    float: ["new jobs nearby", "letter in Dutch", "invoice paid"],
  },
  painEyebrow: "Sounds familiar?",
  painTitle: "Plenty of work. But the jobs go to others",
  painLead:
    "A ZZP builder doesn't lose money by working badly, but by hearing about jobs last, paying middlemen and spending evenings on paperwork.",
  pains: [
    { title: "You pay middlemen", text: "Job sites charge for every contact, agencies take a cut of every hour. Even when the client picks someone else." },
    { title: "You hear about it last", text: "The owner got a building permit and is already looking for a builder. You see the ad when it's all decided." },
    { title: "The Dutch language", text: "A letter to the client, a quote, a reply to the tax office. Every time a translator, mistakes and doubts." },
    { title: "Paperwork at night", text: "Quotes, invoices, hours, btw verlegd, documents for the contractor. After 10 hours on site." },
    { title: "Late payments", text: "Almost half of ZZP get paid late. Reminding is awkward, and without money you can't buy materials." },
    { title: "Companies fear ZZP", text: "Since 2026 the tax office checks for “fake ZZP”. Firms hire those who can show documents and their own clients." },
  ],
  pv: {
    yourWork: "your work",
    middleman: "middleman",
    perContact: "€3–96 per contact",
    perMonth: "−€720 a month",
    job: "Bathroom renovation",
    jobPlace: "Amersfoort · 5 km",
    taken: "Already agreed",
    takenBy: "with another builder",
    youLate: "you heard 2 weeks later",
    unpaid: "Unpaid",
    daysWait: "days waiting",
    company: "Company BV",
    you: "You, ZZP",
    dbaQ: ["“Are you sure you're not a ", "fake ZZP", "?”"],
  },
  turnTitle: "Haaks solves this in one app",
  turnText: "Jobs before others, letters in Dutch, paperwork in a minute. In your language.",
  turnCta: "Try it free",
  howTitle: "From building permit to paid invoice",
  how: [
    { title: "New build nearby", text: "Every morning: permits, tenders, company jobs" },
    { title: "Letter to the owner", text: "In Dutch, in one tap" },
    { title: "Quote → Akkoord", text: "The client accepts via a link" },
    { title: "Invoice paid", text: "A “Pay” button and reminders" },
  ],
  featTitle: "Everything for ZZP work in one place",
  featLead: "Clients first, then paperwork. All in your language, while the client sees Dutch.",
  feats: [
    { title: "Job feed", text: "Building permits across the country, tenders and company jobs. Only for your trade and area." },
    { title: "Letters in Dutch", text: "You write in your language, the client gets correct Dutch." },
    { title: "Quote and invoice", text: "An Offerte in a minute, Akkoord via a link, then a Factuur with a “Pay” button." },
    { title: "Hours → invoice", text: "Enter your hours, the contractor confirms via a link, the invoice makes itself." },
    { title: "ZZP passport", text: "KvK, VCA, insurance and reviews in one link. Companies see you're a real entrepreneur." },
    { title: "Straight to your phone", text: "A notification or Telegram as soon as a fitting job appears nearby." },
  ],
  fv: { tabs: ["Jobs", "Build soon", "Tenders", "Companies"], hours: "hours", total: "total", newJobs: "new jobs", checked: "checked" },
  stats: [
    { n: "0%", label: "commission per job" },
    { n: "€0", label: "per client contact" },
    { n: "7", label: "languages in the app" },
    { n: "7", label: "days all free" },
  ],
  finalTitle: "A new build near you will appear tomorrow morning",
  finalText: "Open Haaks in a minute and be the first to know.",
};

const nl: LandingV2Dict = {
  navHow: "Hoe het werkt",
  navFeatures: "Functies",
  eyebrow: "Voor zzp-bouwvakkers in Nederland",
  title: ["Opdrachtgevers zoeken ", "nu", " een vakman. Haaks laat ze jou als eerste zien"],
  lead: "Nieuwe omgevingsvergunningen bij jou in de buurt, een brief aan de eigenaar en al je zzp-papierwerk. Geen commissie, in jouw taal.",
  chips: ["Geen creditcard", "7 dagen alles open", "0% commissie", "7 talen"],
  haveAccount: "Al een account?",
  signIn: "Inloggen",
  isCompany: "Een bedrijf?",
  companyLink: "Plaats een klus",
  phone: {
    feed: "Klussen",
    permitTag: "Nieuwe vergunning",
    permitTitle: "Aanbouw, Utrecht",
    permitMeta: "3,2 km van jou · gisteren aangevraagd",
    letterTag: "Brief klaar",
    letterMeta: "in het Nederlands · 1 tik",
    akkoordMeta: "klant heeft de offerte geaccepteerd",
    float: ["nieuwe klussen dichtbij", "brief in het Nederlands", "factuur betaald"],
  },
  painEyebrow: "Herkenbaar?",
  painTitle: "Werk genoeg. Maar de klussen gaan naar anderen",
  painLead:
    "Een zzp'er in de bouw verliest geld niet door slecht werk, maar omdat hij als laatste van klussen hoort, tussenpersonen betaalt en zijn avonden aan papierwerk kwijt is.",
  pains: [
    { title: "Je betaalt tussenpersonen", text: "Klussensites rekenen per contact, bureaus nemen een deel van elk uur. Ook als de klant een ander kiest." },
    { title: "Je hoort het als laatste", text: "De eigenaar kreeg een vergunning en zoekt al een vakman. Jij ziet de advertentie als alles al rond is." },
    { title: "De taal", text: "Een brief aan de klant, een offerte, een antwoord aan de Belastingdienst. Steeds vertalen, fouten en twijfel." },
    { title: "Papierwerk 's avonds", text: "Offertes, facturen, uren, btw verlegd, documenten voor de aannemer. Na 10 uur op de bouw." },
    { title: "Te laat betaald", text: "Bijna de helft van de zzp'ers wordt te laat betaald. Herinneren is ongemakkelijk, en zonder geld geen materiaal." },
    { title: "Bedrijven zijn bang voor zzp", text: "Sinds 2026 controleert de Belastingdienst op schijnzelfstandigheid. Bedrijven kiezen wie papieren en eigen klanten kan laten zien." },
  ],
  pv: {
    yourWork: "jouw werk",
    middleman: "tussenpersoon",
    perContact: "€3–96 per contact",
    perMonth: "−€720 per maand",
    job: "Badkamer renoveren",
    jobPlace: "Amersfoort · 5 km",
    taken: "Al afgesproken",
    takenBy: "met een andere vakman",
    youLate: "jij hoorde het 2 weken later",
    unpaid: "Niet betaald",
    daysWait: "dagen wachten",
    company: "Bedrijf BV",
    you: "Jij, zzp",
    dbaQ: ["„Ben je zeker geen ", "schijnzelfstandige", "?”"],
  },
  turnTitle: "Haaks lost dit op in één app",
  turnText: "Klussen eerder dan anderen, nette brieven, papierwerk in een minuut. In jouw taal.",
  turnCta: "Probeer gratis",
  howTitle: "Van omgevingsvergunning tot betaalde factuur",
  how: [
    { title: "Nieuwe bouw dichtbij", text: "Elke ochtend: vergunningen, aanbestedingen, klussen van bedrijven" },
    { title: "Brief aan de eigenaar", text: "Netjes Nederlands, met één tik" },
    { title: "Offerte → Akkoord", text: "De klant accepteert via een link" },
    { title: "Factuur betaald", text: "Een „Betalen”-knop en herinneringen" },
  ],
  featTitle: "Alles voor je zzp-werk op één plek",
  featLead: "Eerst opdrachtgevers, dan papierwerk. Alles in jouw taal, de klant ziet Nederlands.",
  feats: [
    { title: "Klussenfeed", text: "Vergunningen uit het hele land, aanbestedingen en klussen van bedrijven. Alleen voor jouw vak en regio." },
    { title: "Brieven in het Nederlands", text: "Jij schrijft in je eigen taal, de klant krijgt correct Nederlands." },
    { title: "Offerte en factuur", text: "Een offerte in een minuut, Akkoord via een link, daarna meteen een factuur met „Betalen”-knop." },
    { title: "Uren → factuur", text: "Uren invoeren, de aannemer keurt goed via een link, de factuur maakt zichzelf." },
    { title: "ZZP-paspoort", text: "KvK, VCA, verzekering en reviews in één link. Bedrijven zien dat je echt ondernemer bent." },
    { title: "Direct op je telefoon", text: "Een melding of Telegram zodra er een passende klus in de buurt is." },
  ],
  fv: { tabs: ["Klussen", "Bouw straks", "Aanbesteding", "Bedrijven"], hours: "uren", total: "totaal", newJobs: "nieuwe klussen", checked: "gecontroleerd" },
  stats: [
    { n: "0%", label: "commissie per klus" },
    { n: "€0", label: "per klantcontact" },
    { n: "7", label: "talen in de app" },
    { n: "7", label: "dagen alles gratis" },
  ],
  finalTitle: "Morgenochtend verschijnt er een nieuwe bouw bij jou in de buurt",
  finalText: "Open Haaks in een minuut en weet het als eerste.",
};

const dicts: Record<Lang, LandingV2Dict> = { ru, uk, pl, ro, tr, en, nl };

export function getLandingV2(lang: Lang): LandingV2Dict {
  return dicts[lang] ?? en;
}
