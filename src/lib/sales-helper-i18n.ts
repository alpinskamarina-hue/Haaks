// «Anna», the sales helper on the landing (Nasim 2026-12-03; first a builder «Bas», then Nasim asked for a woman,
// same face as the digital employee Anna): a floating helper who opens by herself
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
};

const eur = (n: number) => `€${Math.round(n / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

const ru: SalesHelperDict = {
  name: "Анна",
  role: "помощник Haaks · онлайн",
  open: "Открыть чат с помощником",
  close: "Закрыть",
  teaser: "Привет! Я Анна 👋 За минуту посчитаю, сколько денег вы теряете на заказах. Ответите на 3 вопроса?",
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
  aiOff: "Хороший вопрос! Напишите его после входа, в кабинете вам ответят подробно. А пока самое простое: попробуйте 7 дней бесплатно.",
};

const DICTS: Partial<Record<Lang, SalesHelperDict>> = { ru };

export function getSalesHelper(lang: Lang): SalesHelperDict {
  return DICTS[lang] ?? ru;
}
