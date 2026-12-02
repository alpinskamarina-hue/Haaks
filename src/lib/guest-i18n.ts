import type { Lang } from "@/lib/i18n";

// Guest mode (Nasim 2026-12-02): a visitor enters the cabinet without an e-mail, everything is open
// for 7 days (Ultra included), then they save the account (e-mail) to keep using Haaks.
export const GUEST_DAYS = 7;

export type GuestDict = {
  start: string;
  startNote: string;
  starting: string;
  startError: string;
  startLimit: string;
  google: string;
  saveGoogle: string;
  or: string;
  googleTaken: string;
  guest: string;
  bannerTitle: string; // {days}
  bannerLastDay: string;
  bannerText: string;
  save: string;
  saveTitle: string;
  saveText: string;
  emailLabel: string;
  sendLink: string;
  sent: string; // {email}
  emailTaken: string;
  tooMany: string;
  error: string;
  passwordTitle: string;
  passwordText: string;
  passwordLabel: string;
  passwordHint: string;
  savePassword: string;
  done: string;
  toCabinet: string;
  endedTitle: string;
  endedText: string;
  madeQuotes: string; // {n}
  madeInvoices: string; // {n}
  madeOrders: string; // {n}
  madeProfile: string;
  freeNote: string;
  needAccount: string;
  contactHidden: string;
};

// "6 days" with the right plural form.
export function daysWord(n: number, lang: Lang): string {
  const m10 = n % 10;
  const m100 = n % 100;
  const slav = (one: string, few: string, many: string) =>
    m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
  switch (lang) {
    case "ru":
      return `${n} ${slav("день", "дня", "дней")}`;
    case "uk":
      return `${n} ${slav("день", "дні", "днів")}`;
    case "pl":
      return `${n} ${n === 1 ? "dzień" : "dni"}`;
    case "ro":
      return n === 1 ? "o zi" : `${n} zile`;
    case "tr":
      return `${n} gün`;
    case "nl":
      return `${n} ${n === 1 ? "dag" : "dagen"}`;
    default:
      return `${n} ${n === 1 ? "day" : "days"}`;
  }
}

const dicts: Record<Lang, GuestDict> = {
  ru: {
    start: "Попробовать бесплатно — без регистрации",
    startNote: "7 дней всё открыто. Почта не нужна.",
    starting: "Открываем кабинет…",
    startError: "Не получилось открыть кабинет. Попробуйте ещё раз или зарегистрируйтесь ниже.",
    startLimit: "С вашего интернета сегодня уже открыли много пробных кабинетов. Зарегистрируйтесь ниже, это бесплатно.",
    google: "Продолжить с Google",
    saveGoogle: "Сохранить через Google",
    or: "или",
    googleTaken: "Этот Google уже привязан к другому аккаунту Haaks. Войдите в него или укажите e-mail.",
    guest: "Гость",
    bannerTitle: "Пробный доступ: осталось {days}.",
    bannerLastDay: "Пробный доступ: сегодня последний день.",
    bannerText: "Сохраните аккаунт, чтобы не потерять свои счета и предложения.",
    save: "Сохранить аккаунт",
    saveTitle: "Сохранить аккаунт",
    saveText: "Укажите e-mail, мы пришлём ссылку. Всё, что вы уже сделали, останется в аккаунте.",
    emailLabel: "E-mail",
    sendLink: "Прислать ссылку",
    sent: "Письмо отправлено на {email}. Откройте его и нажмите кнопку, чтобы подтвердить почту.",
    emailTaken: "Этот e-mail уже зарегистрирован в Haaks. Укажите другой или войдите в свой аккаунт.",
    tooMany: "Слишком много писем подряд. Подождите немного и попробуйте снова.",
    error: "Не получилось. Попробуйте ещё раз.",
    passwordTitle: "Почта подтверждена! Придумайте пароль",
    passwordText: "С этим паролем и почтой вы будете входить в Haaks с любого телефона.",
    passwordLabel: "Пароль",
    passwordHint: "Не меньше 8 символов",
    savePassword: "Сохранить пароль",
    done: "Готово! Аккаунт сохранён, все ваши данные на месте.",
    toCabinet: "В кабинет",
    endedTitle: "Пробные 7 дней закончились",
    endedText: "Сохраните аккаунт бесплатно. Всё, что вы сделали, останется.",
    madeQuotes: "Предложения: {n}",
    madeInvoices: "Счета: {n}",
    madeOrders: "Заказы: {n}",
    madeProfile: "ZZP-паспорт и профиль",
    freeNote: "Бесплатный тариф остаётся бесплатным.",
    needAccount: "Чтобы отправлять документы клиентам и откликаться на заказы, сохраните аккаунт. Это бесплатно и займёт минуту.",
    contactHidden: "Контакт заказчика откроется после сохранения аккаунта",
  },
  uk: {
    start: "Спробувати безкоштовно — без реєстрації",
    startNote: "7 днів усе відкрито. Пошта не потрібна.",
    starting: "Відкриваємо кабінет…",
    startError: "Не вдалося відкрити кабінет. Спробуйте ще раз або зареєструйтеся нижче.",
    startLimit: "З вашого інтернету сьогодні вже відкрили багато пробних кабінетів. Зареєструйтеся нижче, це безкоштовно.",
    google: "Продовжити з Google",
    saveGoogle: "Зберегти через Google",
    or: "або",
    googleTaken: "Цей Google уже прив’язаний до іншого акаунта Haaks. Увійдіть у нього або вкажіть e-mail.",
    guest: "Гість",
    bannerTitle: "Пробний доступ: залишилось {days}.",
    bannerLastDay: "Пробний доступ: сьогодні останній день.",
    bannerText: "Збережіть акаунт, щоб не втратити свої рахунки та пропозиції.",
    save: "Зберегти акаунт",
    saveTitle: "Зберегти акаунт",
    saveText: "Вкажіть e-mail, ми надішлемо посилання. Усе, що ви вже зробили, залишиться в акаунті.",
    emailLabel: "E-mail",
    sendLink: "Надіслати посилання",
    sent: "Лист надіслано на {email}. Відкрийте його й натисніть кнопку, щоб підтвердити пошту.",
    emailTaken: "Цей e-mail уже зареєстровано в Haaks. Вкажіть інший або увійдіть у свій акаунт.",
    tooMany: "Забагато листів поспіль. Зачекайте трохи й спробуйте знову.",
    error: "Не вдалося. Спробуйте ще раз.",
    passwordTitle: "Пошту підтверджено! Придумайте пароль",
    passwordText: "З цим паролем і поштою ви входитимете в Haaks з будь-якого телефона.",
    passwordLabel: "Пароль",
    passwordHint: "Щонайменше 8 символів",
    savePassword: "Зберегти пароль",
    done: "Готово! Акаунт збережено, усі ваші дані на місці.",
    toCabinet: "До кабінету",
    endedTitle: "Пробні 7 днів закінчилися",
    endedText: "Збережіть акаунт безкоштовно. Усе, що ви зробили, залишиться.",
    madeQuotes: "Пропозиції: {n}",
    madeInvoices: "Рахунки: {n}",
    madeOrders: "Замовлення: {n}",
    madeProfile: "ZZP-паспорт і профіль",
    freeNote: "Безкоштовний тариф залишається безкоштовним.",
    needAccount: "Щоб надсилати документи клієнтам і відгукуватися на замовлення, збережіть акаунт. Це безкоштовно й займе хвилину.",
    contactHidden: "Контакт замовника відкриється після збереження акаунта",
  },
  pl: {
    start: "Wypróbuj za darmo — bez rejestracji",
    startNote: "7 dni wszystko otwarte. E-mail niepotrzebny.",
    starting: "Otwieramy panel…",
    startError: "Nie udało się otworzyć panelu. Spróbuj jeszcze raz albo zarejestruj się niżej.",
    startLimit: "Z Twojego internetu otwarto już dziś wiele kont próbnych. Zarejestruj się poniżej, to nic nie kosztuje.",
    google: "Kontynuuj z Google",
    saveGoogle: "Zapisz przez Google",
    or: "lub",
    googleTaken: "To konto Google jest już połączone z innym kontem Haaks. Zaloguj się do niego lub podaj e-mail.",
    guest: "Gość",
    bannerTitle: "Dostęp próbny: zostało {days}.",
    bannerLastDay: "Dostęp próbny: dziś ostatni dzień.",
    bannerText: "Zapisz konto, żeby nie stracić swoich faktur i ofert.",
    save: "Zapisz konto",
    saveTitle: "Zapisz konto",
    saveText: "Podaj e-mail, wyślemy link. Wszystko, co już zrobiłeś, zostanie na koncie.",
    emailLabel: "E-mail",
    sendLink: "Wyślij link",
    sent: "Wysłaliśmy wiadomość na {email}. Otwórz ją i kliknij przycisk, żeby potwierdzić e-mail.",
    emailTaken: "Ten e-mail jest już zarejestrowany w Haaks. Podaj inny albo zaloguj się na swoje konto.",
    tooMany: "Za dużo wiadomości naraz. Poczekaj chwilę i spróbuj ponownie.",
    error: "Nie udało się. Spróbuj jeszcze raz.",
    passwordTitle: "E-mail potwierdzony! Ustaw hasło",
    passwordText: "Tym hasłem i e-mailem zalogujesz się do Haaks z każdego telefonu.",
    passwordLabel: "Hasło",
    passwordHint: "Co najmniej 8 znaków",
    savePassword: "Zapisz hasło",
    done: "Gotowe! Konto zapisane, wszystkie dane są na miejscu.",
    toCabinet: "Do panelu",
    endedTitle: "Próbne 7 dni minęło",
    endedText: "Zapisz konto za darmo. Wszystko, co zrobiłeś, zostanie.",
    madeQuotes: "Oferty: {n}",
    madeInvoices: "Faktury: {n}",
    madeOrders: "Zlecenia: {n}",
    madeProfile: "Paszport ZZP i profil",
    freeNote: "Darmowy plan zostaje darmowy.",
    needAccount: "Żeby wysyłać dokumenty klientom i odpowiadać na zlecenia, zapisz konto. To darmowe i zajmie minutę.",
    contactHidden: "Kontakt do klienta otworzy się po zapisaniu konta",
  },
  ro: {
    start: "Încearcă gratuit — fără înregistrare",
    startNote: "7 zile totul deschis. Fără e-mail.",
    starting: "Deschidem contul…",
    startError: "Nu am putut deschide contul. Încearcă din nou sau înregistrează-te mai jos.",
    startLimit: "Din internetul dvs. s-au deschis deja azi multe conturi de probă. Înregistrați-vă mai jos, este gratuit.",
    google: "Continuă cu Google",
    saveGoogle: "Salvează cu Google",
    or: "sau",
    googleTaken: "Acest Google este deja legat de alt cont Haaks. Intrați în el sau introduceți un e-mail.",
    guest: "Vizitator",
    bannerTitle: "Acces de probă: mai ai {days}.",
    bannerLastDay: "Acces de probă: azi e ultima zi.",
    bannerText: "Salvează contul ca să nu pierzi facturile și ofertele.",
    save: "Salvează contul",
    saveTitle: "Salvează contul",
    saveText: "Scrie e-mailul, îți trimitem un link. Tot ce ai făcut rămâne în cont.",
    emailLabel: "E-mail",
    sendLink: "Trimite linkul",
    sent: "Am trimis un e-mail la {email}. Deschide-l și apasă butonul ca să confirmi adresa.",
    emailTaken: "Acest e-mail este deja înregistrat în Haaks. Scrie altul sau conectează-te în contul tău.",
    tooMany: "Prea multe e-mailuri la rând. Așteaptă puțin și încearcă din nou.",
    error: "Nu a mers. Încearcă din nou.",
    passwordTitle: "E-mail confirmat! Alege o parolă",
    passwordText: "Cu această parolă și e-mail intri în Haaks de pe orice telefon.",
    passwordLabel: "Parolă",
    passwordHint: "Cel puțin 8 caractere",
    savePassword: "Salvează parola",
    done: "Gata! Contul e salvat, toate datele tale sunt la locul lor.",
    toCabinet: "La cont",
    endedTitle: "Cele 7 zile de probă s-au terminat",
    endedText: "Salvează contul gratuit. Tot ce ai făcut rămâne.",
    madeQuotes: "Oferte: {n}",
    madeInvoices: "Facturi: {n}",
    madeOrders: "Comenzi: {n}",
    madeProfile: "Pașaport ZZP și profil",
    freeNote: "Planul gratuit rămâne gratuit.",
    needAccount: "Ca să trimiți documente clienților și să răspunzi la lucrări, salvează contul. E gratuit și durează un minut.",
    contactHidden: "Contactul clientului se deschide după ce salvezi contul",
  },
  tr: {
    start: "Ücretsiz dene — kayıt olmadan",
    startNote: "7 gün her şey açık. E-posta gerekmez.",
    starting: "Hesap açılıyor…",
    startError: "Hesap açılamadı. Tekrar dene ya da aşağıdan kayıt ol.",
    startLimit: "İnternetinizden bugün çok sayıda deneme hesabı açıldı. Aşağıdan ücretsiz kayıt olun.",
    google: "Google ile devam et",
    saveGoogle: "Google ile kaydet",
    or: "veya",
    googleTaken: "Bu Google hesabı zaten başka bir Haaks hesabına bağlı. O hesaba girin veya e-posta yazın.",
    guest: "Misafir",
    bannerTitle: "Deneme erişimi: {days} kaldı.",
    bannerLastDay: "Deneme erişimi: bugün son gün.",
    bannerText: "Faturalarını ve tekliflerini kaybetmemek için hesabını kaydet.",
    save: "Hesabı kaydet",
    saveTitle: "Hesabı kaydet",
    saveText: "E-postanı yaz, sana bir bağlantı gönderelim. Yaptığın her şey hesapta kalır.",
    emailLabel: "E-posta",
    sendLink: "Bağlantı gönder",
    sent: "{email} adresine e-posta gönderdik. Açıp butona basarak adresini onayla.",
    emailTaken: "Bu e-posta Haaks'ta zaten kayıtlı. Başka bir adres yaz ya da hesabına giriş yap.",
    tooMany: "Arka arkaya çok fazla e-posta. Biraz bekleyip tekrar dene.",
    error: "Olmadı. Tekrar dene.",
    passwordTitle: "E-posta onaylandı! Bir şifre belirle",
    passwordText: "Bu şifre ve e-postayla Haaks'a her telefondan girebilirsin.",
    passwordLabel: "Şifre",
    passwordHint: "En az 8 karakter",
    savePassword: "Şifreyi kaydet",
    done: "Tamam! Hesabın kaydedildi, tüm verilerin yerinde.",
    toCabinet: "Hesaba git",
    endedTitle: "7 günlük deneme bitti",
    endedText: "Hesabını ücretsiz kaydet. Yaptığın her şey kalır.",
    madeQuotes: "Teklifler: {n}",
    madeInvoices: "Faturalar: {n}",
    madeOrders: "İşler: {n}",
    madeProfile: "ZZP pasaportu ve profil",
    freeNote: "Ücretsiz plan ücretsiz kalır.",
    needAccount: "Müşterilere belge göndermek ve işlere yanıt vermek için hesabını kaydet. Ücretsiz, bir dakika sürer.",
    contactHidden: "Müşterinin iletişim bilgisi hesabı kaydettikten sonra açılır",
  },
  en: {
    start: "Try it free — no sign-up",
    startNote: "Everything open for 7 days. No e-mail needed.",
    starting: "Opening your cabinet…",
    startError: "Could not open the cabinet. Try again or sign up below.",
    startLimit: "Many trial accounts were already opened from your internet connection today. Please sign up below, it is free.",
    google: "Continue with Google",
    saveGoogle: "Save with Google",
    or: "or",
    googleTaken: "This Google account is already linked to another Haaks account. Sign in to it or enter an e-mail.",
    guest: "Guest",
    bannerTitle: "Trial access: {days} left.",
    bannerLastDay: "Trial access: today is the last day.",
    bannerText: "Save your account so you don't lose your invoices and quotes.",
    save: "Save account",
    saveTitle: "Save your account",
    saveText: "Enter your e-mail and we'll send a link. Everything you've done stays in the account.",
    emailLabel: "E-mail",
    sendLink: "Send link",
    sent: "We sent an e-mail to {email}. Open it and tap the button to confirm your address.",
    emailTaken: "This e-mail is already registered with Haaks. Use another one or sign in to your account.",
    tooMany: "Too many e-mails in a row. Wait a little and try again.",
    error: "That didn't work. Try again.",
    passwordTitle: "E-mail confirmed! Choose a password",
    passwordText: "With this password and e-mail you can sign in to Haaks from any phone.",
    passwordLabel: "Password",
    passwordHint: "At least 8 characters",
    savePassword: "Save password",
    done: "Done! Your account is saved and all your data is still there.",
    toCabinet: "To the cabinet",
    endedTitle: "Your 7 trial days are over",
    endedText: "Save your account for free. Everything you made stays.",
    madeQuotes: "Quotes: {n}",
    madeInvoices: "Invoices: {n}",
    madeOrders: "Orders: {n}",
    madeProfile: "ZZP passport and profile",
    freeNote: "The free plan stays free.",
    needAccount: "To send documents to clients and reply to jobs, save your account. It's free and takes a minute.",
    contactHidden: "The client's contact opens once you save your account",
  },
  nl: {
    start: "Gratis proberen — zonder aanmelden",
    startNote: "7 dagen alles open. Geen e-mail nodig.",
    starting: "Je omgeving wordt geopend…",
    startError: "Openen is niet gelukt. Probeer het opnieuw of meld je hieronder aan.",
    startLimit: "Vanaf uw internetverbinding zijn vandaag al veel proefaccounts geopend. Registreer hieronder, het is gratis.",
    google: "Doorgaan met Google",
    saveGoogle: "Opslaan met Google",
    or: "of",
    googleTaken: "Dit Google-account is al gekoppeld aan een ander Haaks-account. Log daarop in of vul een e-mail in.",
    guest: "Gast",
    bannerTitle: "Proeftoegang: nog {days}.",
    bannerLastDay: "Proeftoegang: vandaag is de laatste dag.",
    bannerText: "Bewaar je account zodat je je facturen en offertes niet kwijtraakt.",
    save: "Account bewaren",
    saveTitle: "Account bewaren",
    saveText: "Vul je e-mail in, we sturen een link. Alles wat je al gedaan hebt blijft in het account.",
    emailLabel: "E-mail",
    sendLink: "Link sturen",
    sent: "We hebben een e-mail gestuurd naar {email}. Open hem en klik op de knop om je adres te bevestigen.",
    emailTaken: "Dit e-mailadres is al aangemeld bij Haaks. Gebruik een ander adres of log in op je account.",
    tooMany: "Te veel e-mails achter elkaar. Wacht even en probeer opnieuw.",
    error: "Dat lukte niet. Probeer opnieuw.",
    passwordTitle: "E-mail bevestigd! Kies een wachtwoord",
    passwordText: "Met dit wachtwoord en e-mailadres log je op elke telefoon in bij Haaks.",
    passwordLabel: "Wachtwoord",
    passwordHint: "Minstens 8 tekens",
    savePassword: "Wachtwoord opslaan",
    done: "Klaar! Je account is bewaard en al je gegevens staan er nog.",
    toCabinet: "Naar je omgeving",
    endedTitle: "Je 7 proefdagen zijn voorbij",
    endedText: "Bewaar je account gratis. Alles wat je gemaakt hebt blijft.",
    madeQuotes: "Offertes: {n}",
    madeInvoices: "Facturen: {n}",
    madeOrders: "Klussen: {n}",
    madeProfile: "ZZP-paspoort en profiel",
    freeNote: "Het gratis abonnement blijft gratis.",
    needAccount: "Om documenten naar klanten te sturen en op klussen te reageren, bewaar je account. Het is gratis en duurt een minuut.",
    contactHidden: "Het contact van de klant gaat open zodra je je account bewaart",
  },
};

export function getGuestDict(lang: Lang): GuestDict {
  return dicts[lang];
}

// Whole days left (at least 0) of a guest's 7 days, counted from when the guest account was made.
export function guestDaysLeft(createdAt: string, now = Date.now()): number {
  const end = new Date(createdAt).getTime() + GUEST_DAYS * 24 * 3600 * 1000;
  return Math.max(0, Math.ceil((end - now) / (24 * 3600 * 1000)));
}

export function guestExpired(createdAt: string, now = Date.now()): boolean {
  return now >= new Date(createdAt).getTime() + GUEST_DAYS * 24 * 3600 * 1000;
}
