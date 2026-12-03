import type { Lang } from "@/lib/i18n";

// Demo cabinet texts (Nasim 2026-12-03): Sofia's «open the demo» button and the dark «Demo mode»
// banner on top of the cabinet.
export type DemoDict = {
  open: string; // Sofia's button
  opening: string;
  offer: string; // Sofia's line before the buttons
  title: string;
  text: string;
  reset: string;
  confirmTitle: string;
  confirmText: string;
  confirmYes: string;
  cancel: string;
  save: string;
};

const DICT: Record<Lang, DemoDict> = {
  ru: {
    open: "👀 Открыть демо-кабинет",
    opening: "Готовлю демо…",
    offer: "Хотите сначала посмотреть, как это выглядит у мастера, который уже работает? Открою демо-кабинет с примерами.",
    title: "Демо-режим",
    text: "Это примеры плиточника Марека из Роттердама. Нажимайте всё: клиентам ничего не уйдёт.",
    reset: "Начать своё с чистого листа",
    confirmTitle: "Убрать примеры Марека?",
    confirmText: "Предложения, счета, заказы, чеки и документы-примеры удалятся. Ваш кабинет и 7 бесплатных дней остаются, и вы заполните его своими данными.",
    confirmYes: "Да, начать своё",
    cancel: "Ещё посмотрю",
    save: "Сохранить аккаунт",
  },
  uk: {
    open: "👀 Відкрити демо-кабінет",
    opening: "Готую демо…",
    offer: "Хочете спершу подивитися, як це виглядає в майстра, який уже працює? Відкрию демо-кабінет із прикладами.",
    title: "Демо-режим",
    text: "Це приклади плиточника Марека з Роттердама. Натискайте все: клієнтам нічого не піде.",
    reset: "Почати своє з чистого аркуша",
    confirmTitle: "Прибрати приклади Марека?",
    confirmText: "Пропозиції, рахунки, замовлення, чеки й документи-приклади видаляться. Ваш кабінет і 7 безкоштовних днів залишаються, і ви заповните його своїми даними.",
    confirmYes: "Так, почати своє",
    cancel: "Ще подивлюся",
    save: "Зберегти акаунт",
  },
  pl: {
    open: "👀 Otwórz konto demo",
    opening: "Przygotowuję demo…",
    offer: "Chcesz najpierw zobaczyć, jak to wygląda u fachowca, który już pracuje? Otworzę konto demo z przykładami.",
    title: "Tryb demo",
    text: "To przykłady glazurnika Marka z Rotterdamu. Klikaj śmiało: nic nie trafi do klientów.",
    reset: "Zacznij swoje od zera",
    confirmTitle: "Usunąć przykłady Marka?",
    confirmText: "Przykładowe oferty, faktury, zlecenia, paragony i dokumenty zostaną usunięte. Twoje konto i 7 darmowych dni zostają, a Ty wpiszesz swoje dane.",
    confirmYes: "Tak, zaczynam swoje",
    cancel: "Jeszcze popatrzę",
    save: "Zapisz konto",
  },
  ro: {
    open: "👀 Deschide contul demo",
    opening: "Pregătesc demo…",
    offer: "Vrei să vezi întâi cum arată la un meșter care deja lucrează? Îți deschid un cont demo cu exemple.",
    title: "Mod demo",
    text: "Acestea sunt exemplele faianțarului Marek din Rotterdam. Apasă orice: nimic nu ajunge la clienți.",
    reset: "Începe al tău de la zero",
    confirmTitle: "Ștergi exemplele lui Marek?",
    confirmText: "Ofertele, facturile, comenzile, bonurile și documentele de exemplu se șterg. Contul tău și cele 7 zile gratuite rămân, iar tu îl completezi cu datele tale.",
    confirmYes: "Da, încep al meu",
    cancel: "Mai mă uit",
    save: "Salvează contul",
  },
  tr: {
    open: "👀 Demo hesabı aç",
    opening: "Demo hazırlanıyor…",
    offer: "Önce çalışan bir ustanın hesabında nasıl göründüğüne bakmak ister misiniz? Örneklerle dolu bir demo hesabı açayım.",
    title: "Demo modu",
    text: "Bunlar Rotterdam'dan fayansçı Marek'in örnekleri. Her şeye basabilirsiniz: müşterilere hiçbir şey gitmez.",
    reset: "Kendi hesabıma sıfırdan başla",
    confirmTitle: "Marek'in örnekleri silinsin mi?",
    confirmText: "Örnek teklifler, faturalar, işler, fişler ve belgeler silinir. Hesabınız ve 7 ücretsiz gün kalır, kendi bilgilerinizi girersiniz.",
    confirmYes: "Evet, kendiminkine başla",
    cancel: "Biraz daha bakayım",
    save: "Hesabı kaydet",
  },
  en: {
    open: "👀 Open the demo cabinet",
    opening: "Preparing the demo…",
    offer: "Want to see first how it looks for a builder who already works with it? I'll open a demo cabinet with examples.",
    title: "Demo mode",
    text: "These are examples of Marek, a tiler from Rotterdam. Click anything: nothing goes to clients.",
    reset: "Start your own from scratch",
    confirmTitle: "Remove Marek's examples?",
    confirmText: "The sample quotes, invoices, jobs, receipts and documents are deleted. Your cabinet and the 7 free days stay, and you fill it with your own data.",
    confirmYes: "Yes, start my own",
    cancel: "Keep looking",
    save: "Save account",
  },
  nl: {
    open: "👀 Open de demo",
    opening: "Demo wordt klaargezet…",
    offer: "Eerst zien hoe het eruitziet bij een vakman die er al mee werkt? Ik open een demo met voorbeelden.",
    title: "Demomodus",
    text: "Dit zijn voorbeelden van Marek, tegelzetter uit Rotterdam. Klik gerust overal: er gaat niets naar klanten.",
    reset: "Begin je eigen vanaf nul",
    confirmTitle: "Voorbeelden van Marek weghalen?",
    confirmText: "De voorbeeldoffertes, -facturen, -klussen, -bonnen en -documenten worden verwijderd. Je account en de 7 gratis dagen blijven, en je vult het met je eigen gegevens.",
    confirmYes: "Ja, begin mijn eigen",
    cancel: "Nog even kijken",
    save: "Account opslaan",
  },
};

export function getDemoDict(lang: Lang): DemoDict {
  return DICT[lang] ?? DICT.en;
}
