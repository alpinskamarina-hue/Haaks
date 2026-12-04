// Early access (Nasim, 2026-12-04): while Haaks has no users yet, the landing shows no prices.
// Everything is open for free; prices live only on /pricing, marked as a test period. Whoever
// signs up during early access gets the founder price for life (Pro {pro} €, Ultra {ultra} €).
// Machine-assisted translations: have a native speaker review.
import type { Lang } from "./i18n";

export type EarlyAccessDict = {
  strip: string; // top bar of the landing
  stripMore: string;
  heroChip: string;
  chip: string; // replaces «7 дней всё открыто» in the hero ticks
  statLabel: string; // «100%» stat
  eyebrow: string;
  title: string;
  lead: string;
  points: [string, string, string, string];
  note: string;
  noteLink: string;
  bonusHead: string;
  bonusTitle: string;
  bonusSmall: string;
  bonusCta: string;
  bundleUs: [string, string];
  bundleSub: string;
  bundleNote: string;
  faqFree: string;
  // /pricing and «Мой тариф»
  pricingTitle: string;
  testTitle: string;
  testText: string;
  bonusLine: string; // with {pro} {ultra} {proFull} {ultraFull}
  nowFree: string;
  later: string;
  forFounders: string;
  openNow: string;
  start: string;
  myTitle: string;
  myText: string;
  faq: [string, string][];
};

const ru: EarlyAccessDict = {
  strip: "Ранний доступ: сейчас всё бесплатно",
  stripMore: "Подробнее",
  heroChip: "Ранний доступ · всё бесплатно",
  chip: "Все функции открыты",
  statLabel: "функций бесплатно сейчас",
  eyebrow: "Ранний доступ",
  title: "Сейчас всё бесплатно. Помогите нам сделать Haaks лучше",
  lead: "Haaks только запускается. Пока мы тестируем сервис вместе со строителями, все функции открыты бесплатно.",
  points: [
    "Лента заказов, письма владельцам, отклики без лимита",
    "Предложения, счета, ZZP-паспорт и ИИ-помощник",
    "Без карты и без подписки",
    "Ваше мнение решает, что мы сделаем дальше",
  ],
  note: "Позже у Haaks появятся платные тарифы. Мы предупредим заранее, ничего не спишется само. Свои бумаги останутся бесплатными всегда.",
  noteLink: "Посмотреть будущие цены",
  bonusHead: "Бонус первым",
  bonusTitle: "Цена основателя навсегда",
  bonusSmall: "Для всех, кто зарегистрировался в раннем доступе. Цена в месяц без btw, после запуска оплаты.",
  bonusCta: "Занять место",
  bundleUs: ["Haaks, всё вместе", "сейчас бесплатно"],
  bundleSub: "ранний доступ",
  bundleNote: "Свои бумаги останутся бесплатными и потом.",
  faqFree:
    "Да. Сейчас идёт ранний доступ, и все функции открыты бесплатно, без карты. Позже появятся платные тарифы. Мы предупредим заранее, а все, кто с нами сейчас, получат цену основателя навсегда.",
  pricingTitle: "Сколько будет стоить Haaks",
  testTitle: "Тестовый период: сейчас всё бесплатно",
  testText: "Haaks в раннем доступе. Все тарифы ниже открыты бесплатно. Цены начнут действовать позже, они ещё могут измениться. Мы предупредим заранее.",
  bonusLine: "Бонус раннего доступа: цена основателя навсегда. Кто зарегистрировался сейчас, потом платит Pro {pro} € вместо {proFull} € и Ultra {ultra} € вместо {ultraFull} €.",
  nowFree: "Сейчас бесплатно",
  later: "Потом",
  forFounders: "для основателей",
  openNow: "Открыто в раннем доступе",
  start: "Начать бесплатно",
  myTitle: "Ранний доступ",
  myText: "Сейчас вам открыто всё, как в Ultra, бесплатно. Когда появится оплата, у вас будет цена основателя навсегда.",
  faq: [
    ["Когда начнётся оплата?", "Когда закончится тестовый период. Мы напишем заранее, минимум за 30 дней. Без вашего согласия ничего не спишется."],
    ["Что будет с моими документами?", "Они останутся у вас. Если не выберете тариф, вы просто перейдёте на Free."],
  ],
};

const uk: EarlyAccessDict = {
  strip: "Ранній доступ: зараз усе безкоштовно",
  stripMore: "Докладніше",
  heroChip: "Ранній доступ · усе безкоштовно",
  chip: "Усі функції відкриті",
  statLabel: "функцій безкоштовно зараз",
  eyebrow: "Ранній доступ",
  title: "Зараз усе безкоштовно. Допоможіть нам зробити Haaks кращим",
  lead: "Haaks тільки запускається. Поки ми тестуємо сервіс разом із будівельниками, усі функції відкриті безкоштовно.",
  points: [
    "Стрічка замовлень, листи власникам, відгуки без ліміту",
    "Пропозиції, рахунки, ZZP-паспорт і ШІ-помічник",
    "Без картки і без підписки",
    "Ваша думка вирішує, що ми зробимо далі",
  ],
  note: "Пізніше в Haaks з'являться платні тарифи. Ми попередимо заздалегідь, нічого не спишеться само. Свої папери залишаться безкоштовними завжди.",
  noteLink: "Подивитися майбутні ціни",
  bonusHead: "Бонус першим",
  bonusTitle: "Ціна засновника назавжди",
  bonusSmall: "Для всіх, хто зареєструвався в ранньому доступі. Ціна на місяць без btw, після запуску оплати.",
  bonusCta: "Зайняти місце",
  bundleUs: ["Haaks, усе разом", "зараз безкоштовно"],
  bundleSub: "ранній доступ",
  bundleNote: "Свої папери залишаться безкоштовними й потім.",
  faqFree:
    "Так. Зараз триває ранній доступ, і всі функції відкриті безкоштовно, без картки. Пізніше з'являться платні тарифи. Ми попередимо заздалегідь, а всі, хто з нами зараз, отримають ціну засновника назавжди.",
  pricingTitle: "Скільки коштуватиме Haaks",
  testTitle: "Тестовий період: зараз усе безкоштовно",
  testText: "Haaks у ранньому доступі. Усі тарифи нижче відкриті безкоштовно. Ціни почнуть діяти пізніше, вони ще можуть змінитися. Ми попередимо заздалегідь.",
  bonusLine: "Бонус раннього доступу: ціна засновника назавжди. Хто зареєструвався зараз, потім платить Pro {pro} € замість {proFull} € і Ultra {ultra} € замість {ultraFull} €.",
  nowFree: "Зараз безкоштовно",
  later: "Потім",
  forFounders: "для засновників",
  openNow: "Відкрито в ранньому доступі",
  start: "Почати безкоштовно",
  myTitle: "Ранній доступ",
  myText: "Зараз вам відкрито все, як в Ultra, безкоштовно. Коли з'явиться оплата, у вас буде ціна засновника назавжди.",
  faq: [
    ["Коли почнеться оплата?", "Коли закінчиться тестовий період. Ми напишемо заздалегідь, щонайменше за 30 днів. Без вашої згоди нічого не спишеться."],
    ["Що буде з моїми документами?", "Вони залишаться у вас. Якщо не оберете тариф, ви просто перейдете на Free."],
  ],
};

const pl: EarlyAccessDict = {
  strip: "Wczesny dostęp: teraz wszystko za darmo",
  stripMore: "Więcej",
  heroChip: "Wczesny dostęp · wszystko za darmo",
  chip: "Wszystkie funkcje otwarte",
  statLabel: "funkcji za darmo teraz",
  eyebrow: "Wczesny dostęp",
  title: "Teraz wszystko za darmo. Pomóż nam ulepszyć Haaks",
  lead: "Haaks dopiero startuje. Dopóki testujemy serwis razem z budowlańcami, wszystkie funkcje są otwarte za darmo.",
  points: [
    "Zlecenia, listy do właścicieli, odpowiedzi bez limitu",
    "Oferty, faktury, paszport ZZP i asystent AI",
    "Bez karty i bez subskrypcji",
    "Twoje zdanie decyduje, co zrobimy dalej",
  ],
  note: "Później Haaks będzie mieć płatne plany. Uprzedzimy wcześniej, nic nie zostanie pobrane samo. Własne dokumenty zawsze zostaną za darmo.",
  noteLink: "Zobacz przyszłe ceny",
  bonusHead: "Bonus dla pierwszych",
  bonusTitle: "Cena założyciela na zawsze",
  bonusSmall: "Dla wszystkich, którzy zarejestrowali się we wczesnym dostępie. Cena miesięczna bez btw, po uruchomieniu płatności.",
  bonusCta: "Zajmij miejsce",
  bundleUs: ["Haaks, wszystko razem", "teraz za darmo"],
  bundleSub: "wczesny dostęp",
  bundleNote: "Własne dokumenty zostaną za darmo także później.",
  faqFree:
    "Tak. Teraz trwa wczesny dostęp i wszystkie funkcje są otwarte za darmo, bez karty. Później pojawią się płatne plany. Uprzedzimy wcześniej, a wszyscy, którzy są z nami teraz, dostaną cenę założyciela na zawsze.",
  pricingTitle: "Ile będzie kosztować Haaks",
  testTitle: "Okres testowy: teraz wszystko za darmo",
  testText: "Haaks jest we wczesnym dostępie. Wszystkie plany poniżej są otwarte za darmo. Ceny zaczną obowiązywać później i mogą się jeszcze zmienić. Uprzedzimy wcześniej.",
  bonusLine: "Bonus wczesnego dostępu: cena założyciela na zawsze. Kto zarejestruje się teraz, płaci potem Pro {pro} € zamiast {proFull} € i Ultra {ultra} € zamiast {ultraFull} €.",
  nowFree: "Teraz za darmo",
  later: "Później",
  forFounders: "dla założycieli",
  openNow: "Otwarte we wczesnym dostępie",
  start: "Zacznij za darmo",
  myTitle: "Wczesny dostęp",
  myText: "Teraz masz otwarte wszystko, jak w Ultra, za darmo. Gdy pojawią się płatności, dostaniesz cenę założyciela na zawsze.",
  faq: [
    ["Kiedy zaczną się płatności?", "Gdy skończy się okres testowy. Napiszemy wcześniej, co najmniej 30 dni przed. Bez Twojej zgody nic nie zostanie pobrane."],
    ["Co z moimi dokumentami?", "Zostaną u Ciebie. Jeśli nie wybierzesz planu, po prostu przejdziesz na Free."],
  ],
};

const ro: EarlyAccessDict = {
  strip: "Acces timpuriu: acum totul e gratuit",
  stripMore: "Detalii",
  heroChip: "Acces timpuriu · totul gratuit",
  chip: "Toate funcțiile deschise",
  statLabel: "din funcții gratuite acum",
  eyebrow: "Acces timpuriu",
  title: "Acum totul e gratuit. Ajută-ne să facem Haaks mai bun",
  lead: "Haaks abia se lansează. Cât timp testăm serviciul împreună cu constructorii, toate funcțiile sunt deschise gratuit.",
  points: [
    "Comenzi, scrisori către proprietari, răspunsuri fără limită",
    "Oferte, facturi, pașaport ZZP și asistent AI",
    "Fără card și fără abonament",
    "Părerea ta decide ce facem mai departe",
  ],
  note: "Mai târziu Haaks va avea planuri plătite. Te anunțăm din timp, nimic nu se plătește singur. Actele tale rămân gratuite mereu.",
  noteLink: "Vezi prețurile viitoare",
  bonusHead: "Bonus pentru primii",
  bonusTitle: "Prețul de fondator pe viață",
  bonusSmall: "Pentru toți cei care s-au înregistrat în accesul timpuriu. Preț pe lună fără btw, după pornirea plăților.",
  bonusCta: "Ocupă un loc",
  bundleUs: ["Haaks, totul la un loc", "acum gratuit"],
  bundleSub: "acces timpuriu",
  bundleNote: "Actele tale rămân gratuite și după.",
  faqFree:
    "Da. Acum e acces timpuriu și toate funcțiile sunt deschise gratuit, fără card. Mai târziu vor apărea planuri plătite. Te anunțăm din timp, iar toți cei care sunt cu noi acum primesc prețul de fondator pe viață.",
  pricingTitle: "Cât va costa Haaks",
  testTitle: "Perioadă de test: acum totul e gratuit",
  testText: "Haaks e în acces timpuriu. Toate planurile de mai jos sunt deschise gratuit. Prețurile vor intra în vigoare mai târziu și se pot schimba. Te anunțăm din timp.",
  bonusLine: "Bonus de acces timpuriu: prețul de fondator pe viață. Cine se înregistrează acum plătește apoi Pro {pro} € în loc de {proFull} € și Ultra {ultra} € în loc de {ultraFull} €.",
  nowFree: "Acum gratuit",
  later: "Apoi",
  forFounders: "pentru fondatori",
  openNow: "Deschis în acces timpuriu",
  start: "Începe gratuit",
  myTitle: "Acces timpuriu",
  myText: "Acum ai totul deschis, ca în Ultra, gratuit. Când pornesc plățile, vei avea prețul de fondator pe viață.",
  faq: [
    ["Când încep plățile?", "Când se termină perioada de test. Îți scriem din timp, cu cel puțin 30 de zile înainte. Fără acordul tău nu se plătește nimic."],
    ["Ce se întâmplă cu documentele mele?", "Rămân la tine. Dacă nu alegi un plan, treci pur și simplu pe Free."],
  ],
};

const tr: EarlyAccessDict = {
  strip: "Erken erişim: şu an her şey ücretsiz",
  stripMore: "Ayrıntılar",
  heroChip: "Erken erişim · her şey ücretsiz",
  chip: "Tüm özellikler açık",
  statLabel: "özellik şu an ücretsiz",
  eyebrow: "Erken erişim",
  title: "Şu an her şey ücretsiz. Haaks'ı birlikte daha iyi yapalım",
  lead: "Haaks yeni başlıyor. Hizmeti inşaatçılarla birlikte test ettiğimiz sürece tüm özellikler ücretsiz açık.",
  points: [
    "İş akışı, ev sahibine mektup, sınırsız yanıt",
    "Teklifler, faturalar, ZZP pasaportu ve yapay zekâ asistanı",
    "Kart yok, abonelik yok",
    "Sonra ne yapacağımıza sizin görüşünüz karar verir",
  ],
  note: "İleride Haaks'ın ücretli paketleri olacak. Önceden haber vereceğiz, hiçbir şey kendiliğinden çekilmez. Kendi evraklarınız her zaman ücretsiz kalır.",
  noteLink: "Gelecek fiyatları gör",
  bonusHead: "İlk gelenlere bonus",
  bonusTitle: "Ömür boyu kurucu fiyatı",
  bonusSmall: "Erken erişimde kayıt olan herkes için. Aylık fiyat, btw hariç, ödemeler başladıktan sonra.",
  bonusCta: "Yerini ayırt",
  bundleUs: ["Haaks, hepsi bir arada", "şu an ücretsiz"],
  bundleSub: "erken erişim",
  bundleNote: "Kendi evraklarınız sonra da ücretsiz kalır.",
  faqFree:
    "Evet. Şu an erken erişim var ve tüm özellikler kartsız, ücretsiz açık. İleride ücretli paketler gelecek. Önceden haber vereceğiz; şimdi bizimle olan herkes ömür boyu kurucu fiyatı alır.",
  pricingTitle: "Haaks ne kadar tutacak",
  testTitle: "Test dönemi: şu an her şey ücretsiz",
  testText: "Haaks erken erişimde. Aşağıdaki tüm paketler ücretsiz açık. Fiyatlar daha sonra geçerli olacak ve hâlâ değişebilir. Önceden haber vereceğiz.",
  bonusLine: "Erken erişim bonusu: ömür boyu kurucu fiyatı. Şimdi kayıt olan, sonra Pro için {proFull} € yerine {pro} €, Ultra için {ultraFull} € yerine {ultra} € öder.",
  nowFree: "Şu an ücretsiz",
  later: "Sonra",
  forFounders: "kurucular için",
  openNow: "Erken erişimde açık",
  start: "Ücretsiz başla",
  myTitle: "Erken erişim",
  myText: "Şu an her şey Ultra'daki gibi ücretsiz açık. Ödemeler başladığında ömür boyu kurucu fiyatınız olacak.",
  faq: [
    ["Ödemeler ne zaman başlayacak?", "Test dönemi bitince. En az 30 gün önceden yazacağız. Onayınız olmadan hiçbir şey çekilmez."],
    ["Belgelerime ne olacak?", "Sizde kalır. Paket seçmezseniz Free'ye geçersiniz."],
  ],
};

const en: EarlyAccessDict = {
  strip: "Early access: everything is free right now",
  stripMore: "Learn more",
  heroChip: "Early access · everything free",
  chip: "All features open",
  statLabel: "of features free now",
  eyebrow: "Early access",
  title: "Everything is free right now. Help us make Haaks better",
  lead: "Haaks is just starting. While we test the service together with builders, every feature is open for free.",
  points: [
    "Job feed, letters to owners, unlimited replies",
    "Quotes, invoices, ZZP passport and AI assistant",
    "No card, no subscription",
    "Your opinion decides what we build next",
  ],
  note: "Later Haaks will have paid plans. We will tell you in advance, nothing is charged by itself. Your own paperwork stays free forever.",
  noteLink: "See future prices",
  bonusHead: "Bonus for the first",
  bonusTitle: "Founder price for life",
  bonusSmall: "For everyone who signed up during early access. Price per month without btw, once payments start.",
  bonusCta: "Claim your spot",
  bundleUs: ["Haaks, all in one", "free right now"],
  bundleSub: "early access",
  bundleNote: "Your own paperwork stays free later too.",
  faqFree:
    "Yes. It is early access now and every feature is open for free, no card. Paid plans come later. We will tell you in advance, and everyone who is with us now gets the founder price for life.",
  pricingTitle: "What Haaks will cost",
  testTitle: "Test period: everything is free right now",
  testText: "Haaks is in early access. All plans below are open for free. Prices start later and may still change. We will tell you in advance.",
  bonusLine: "Early access bonus: founder price for life. Sign up now and later pay Pro {pro} € instead of {proFull} € and Ultra {ultra} € instead of {ultraFull} €.",
  nowFree: "Free right now",
  later: "Later",
  forFounders: "for founders",
  openNow: "Open in early access",
  start: "Start for free",
  myTitle: "Early access",
  myText: "Right now everything is open for you, like Ultra, for free. When payments start, you keep the founder price for life.",
  faq: [
    ["When will payments start?", "When the test period ends. We will write at least 30 days in advance. Nothing is charged without your consent."],
    ["What happens to my documents?", "They stay yours. If you don't choose a plan, you simply move to Free."],
  ],
};

const nl: EarlyAccessDict = {
  strip: "Vroege toegang: nu alles gratis",
  stripMore: "Meer info",
  heroChip: "Vroege toegang · alles gratis",
  chip: "Alle functies open",
  statLabel: "van de functies nu gratis",
  eyebrow: "Vroege toegang",
  title: "Nu is alles gratis. Help ons Haaks beter te maken",
  lead: "Haaks begint net. Zolang we de dienst samen met bouwers testen, zijn alle functies gratis open.",
  points: [
    "Klussenfeed, brieven aan eigenaren, onbeperkt reageren",
    "Offertes, facturen, ZZP-paspoort en AI-assistent",
    "Geen creditcard, geen abonnement",
    "Jouw mening bepaalt wat we hierna bouwen",
  ],
  note: "Later krijgt Haaks betaalde abonnementen. We laten het ruim van tevoren weten, er wordt niets vanzelf afgeschreven. Je eigen administratie blijft altijd gratis.",
  noteLink: "Bekijk de toekomstige prijzen",
  bonusHead: "Bonus voor de eersten",
  bonusTitle: "Oprichtersprijs voor altijd",
  bonusSmall: "Voor iedereen die zich tijdens de vroege toegang aanmeldt. Prijs per maand excl. btw, zodra betalen start.",
  bonusCta: "Claim je plek",
  bundleUs: ["Haaks, alles in één", "nu gratis"],
  bundleSub: "vroege toegang",
  bundleNote: "Je eigen administratie blijft ook later gratis.",
  faqFree:
    "Ja. Het is nu vroege toegang en alle functies zijn gratis open, zonder creditcard. Later komen betaalde abonnementen. We laten het van tevoren weten, en iedereen die er nu bij is krijgt de oprichtersprijs voor altijd.",
  pricingTitle: "Wat Haaks gaat kosten",
  testTitle: "Testperiode: nu alles gratis",
  testText: "Haaks is in vroege toegang. Alle abonnementen hieronder zijn gratis open. De prijzen gelden pas later en kunnen nog veranderen. We laten het van tevoren weten.",
  bonusLine: "Bonus vroege toegang: oprichtersprijs voor altijd. Wie zich nu aanmeldt, betaalt later Pro {pro} € in plaats van {proFull} € en Ultra {ultra} € in plaats van {ultraFull} €.",
  nowFree: "Nu gratis",
  later: "Later",
  forFounders: "voor oprichters",
  openNow: "Open in vroege toegang",
  start: "Gratis beginnen",
  myTitle: "Vroege toegang",
  myText: "Nu staat alles voor je open, zoals Ultra, gratis. Als betalen start, houd je de oprichtersprijs voor altijd.",
  faq: [
    ["Wanneer begint betalen?", "Als de testperiode afloopt. We schrijven je minstens 30 dagen van tevoren. Zonder jouw toestemming wordt niets afgeschreven."],
    ["Wat gebeurt er met mijn documenten?", "Die blijven van jou. Kies je geen abonnement, dan ga je gewoon naar Free."],
  ],
};

const dicts: Record<Lang, EarlyAccessDict> = { ru, uk, pl, ro, tr, en, nl };

export const getEarlyAccessDict = (lang: Lang): EarlyAccessDict => dicts[lang] ?? en;
