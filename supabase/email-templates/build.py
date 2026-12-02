"""Builds the Supabase Auth email templates (subject + HTML) in all Haaks languages.

The language comes from user_metadata.lang ({{ .Data.lang }}): the sign-up form sends it and a
trigger on profiles keeps it equal to the cabinet language. Unknown or missing -> English.
Run: python3 supabase/email-templates/build.py  -> writes *.html and subjects.json next to it.
"""
import json, pathlib

LANGS = ["pl", "ro", "uk", "ru", "tr", "nl", "en"]  # en last = fallback

T = {
 "confirmation": {
  "subject": {"pl": "Potwierdź e-mail", "ro": "Confirmă e-mailul", "uk": "Підтвердіть e-mail", "ru": "Подтвердите e-mail", "tr": "E-postanı onayla", "nl": "Bevestig je e-mail", "en": "Confirm your e-mail"},
  "title": {"pl": "Witaj w Haaks!", "ro": "Bine ai venit în Haaks!", "uk": "Вітаємо в Haaks!", "ru": "Добро пожаловать в Haaks!",
            "tr": "Haaks'a hoş geldin!", "nl": "Welkom bij Haaks!", "en": "Welcome to Haaks!"},
  "text": {"pl": "Kliknij przycisk, aby potwierdzić adres e-mail i otworzyć swoje konto.",
           "ro": "Apasă butonul ca să confirmi adresa de e-mail și să intri în contul tău.",
           "uk": "Натисніть кнопку, щоб підтвердити e-mail і відкрити свій кабінет.",
           "ru": "Нажмите кнопку, чтобы подтвердить e-mail и открыть свой кабинет.",
           "tr": "E-posta adresini onaylamak ve hesabını açmak için butona bas.",
           "nl": "Klik op de knop om je e-mailadres te bevestigen en je account te openen.",
           "en": "Tap the button to confirm your e-mail address and open your account."},
  "button": {"pl": "Potwierdź e-mail", "ro": "Confirmă e-mailul", "uk": "Підтвердити e-mail", "ru": "Подтвердить e-mail",
             "tr": "E-postayı onayla", "nl": "E-mail bevestigen", "en": "Confirm e-mail"},
  "note": {"pl": "Jeśli nie zakładałeś konta w Haaks, zignoruj tę wiadomość.",
           "ro": "Dacă nu ți-ai creat cont în Haaks, ignoră acest e-mail.",
           "uk": "Якщо ви не реєструвалися в Haaks, просто проігноруйте цей лист.",
           "ru": "Если вы не регистрировались в Haaks, просто проигнорируйте это письмо.",
           "tr": "Haaks'a kayıt olmadıysan bu e-postayı dikkate alma.",
           "nl": "Heb je je niet aangemeld bij Haaks? Dan kun je deze e-mail negeren.",
           "en": "If you did not sign up for Haaks, you can ignore this e-mail."},
 },
 "magic_link": {
  "subject": {"pl": "Link do logowania", "ro": "Link de conectare", "uk": "Посилання для входу", "ru": "Ссылка для входа", "tr": "Giriş bağlantısı", "nl": "Je inloglink", "en": "Your sign-in link"},
  "title": {"pl": "Logowanie do Haaks", "ro": "Conectare la Haaks", "uk": "Вхід у Haaks", "ru": "Вход в Haaks",
            "tr": "Haaks'a giriş", "nl": "Inloggen bij Haaks", "en": "Sign in to Haaks"},
  "text": {"pl": "Kliknij przycisk, aby się zalogować. Potem możesz ustawić nowe hasło.",
           "ro": "Apasă butonul ca să te conectezi. După aceea poți seta o parolă nouă.",
           "uk": "Натисніть кнопку, щоб увійти. Після цього можна задати новий пароль.",
           "ru": "Нажмите кнопку, чтобы войти. После этого можно задать новый пароль.",
           "tr": "Giriş yapmak için butona bas. Sonra yeni bir şifre belirleyebilirsin.",
           "nl": "Klik op de knop om in te loggen. Daarna kun je een nieuw wachtwoord instellen.",
           "en": "Tap the button to sign in. After that you can set a new password."},
  "button": {"pl": "Zaloguj się", "ro": "Conectează-te", "uk": "Увійти", "ru": "Войти", "tr": "Giriş yap",
             "nl": "Inloggen", "en": "Sign in"},
  "note": {"pl": "Link działa przez 1 godzinę i tylko raz. Jeśli to nie Ty, zignoruj tę wiadomość.",
           "ro": "Linkul funcționează o oră și o singură dată. Dacă nu ai cerut tu, ignoră acest e-mail.",
           "uk": "Посилання діє 1 годину і лише один раз. Якщо це були не ви, проігноруйте лист.",
           "ru": "Ссылка действует 1 час и только один раз. Если это были не вы, проигнорируйте письмо.",
           "tr": "Bağlantı 1 saat geçerlidir ve bir kez kullanılabilir. Sen istemediysen bu e-postayı dikkate alma.",
           "nl": "De link werkt 1 uur en maar één keer. Heb jij dit niet aangevraagd? Negeer deze e-mail dan.",
           "en": "The link works for 1 hour and only once. If you did not ask for it, ignore this e-mail."},
 },
 "recovery": {
  "subject": {"pl": "Nowe hasło", "ro": "Parolă nouă", "uk": "Новий пароль", "ru": "Новый пароль", "tr": "Yeni şifre", "nl": "Nieuw wachtwoord", "en": "New password"},
  "title": {"pl": "Ustaw nowe hasło", "ro": "Setează o parolă nouă", "uk": "Задайте новий пароль", "ru": "Задайте новый пароль",
            "tr": "Yeni şifre belirle", "nl": "Stel een nieuw wachtwoord in", "en": "Set a new password"},
  "text": {"pl": "Kliknij przycisk, aby zalogować się i ustawić nowe hasło.",
           "ro": "Apasă butonul ca să te conectezi și să setezi o parolă nouă.",
           "uk": "Натисніть кнопку, щоб увійти й задати новий пароль.",
           "ru": "Нажмите кнопку, чтобы войти и задать новый пароль.",
           "tr": "Giriş yapıp yeni şifre belirlemek için butona bas.",
           "nl": "Klik op de knop om in te loggen en een nieuw wachtwoord in te stellen.",
           "en": "Tap the button to sign in and set a new password."},
  "button": {"pl": "Ustaw hasło", "ro": "Setează parola", "uk": "Задати пароль", "ru": "Задать пароль",
             "tr": "Şifre belirle", "nl": "Wachtwoord instellen", "en": "Set password"},
  "note": "magic_link",
 },
 "email_change": {
  # Also sent when a guest (anonymous account, no e-mail yet) saves the account: then .Email is empty
  # and the body says «confirm your e-mail» instead of «change of e-mail» (see body()). Neutral subject.
  "subject": "confirmation",
  "title": {"pl": "Zmiana e-maila", "ro": "Schimbarea e-mailului", "uk": "Зміна e-mail", "ru": "Смена e-mail",
            "tr": "E-posta değişikliği", "nl": "E-mail wijzigen", "en": "Change of e-mail"},
  "text": {"pl": "Kliknij przycisk, aby potwierdzić nowy adres: {{ .NewEmail }}",
           "ro": "Apasă butonul ca să confirmi noua adresă: {{ .NewEmail }}",
           "uk": "Натисніть кнопку, щоб підтвердити нову адресу: {{ .NewEmail }}",
           "ru": "Нажмите кнопку, чтобы подтвердить новый адрес: {{ .NewEmail }}",
           "tr": "Yeni adresi onaylamak için butona bas: {{ .NewEmail }}",
           "nl": "Klik op de knop om je nieuwe adres te bevestigen: {{ .NewEmail }}",
           "en": "Tap the button to confirm your new address: {{ .NewEmail }}"},
  "button": "confirmation",
  "note": {"pl": "Jeśli to nie Ty zmieniasz e-mail, zignoruj tę wiadomość i zmień hasło.",
           "ro": "Dacă nu tu schimbi e-mailul, ignoră acest mesaj și schimbă-ți parola.",
           "uk": "Якщо це не ви змінюєте e-mail, проігноруйте лист і змініть пароль.",
           "ru": "Если это не вы меняете e-mail, проигнорируйте письмо и смените пароль.",
           "tr": "E-postayı değiştiren sen değilsen bu mesajı dikkate alma ve şifreni değiştir.",
           "nl": "Wijzig jij je e-mail niet? Negeer dit bericht en verander je wachtwoord.",
           "en": "If you are not changing your e-mail, ignore this message and change your password."},
 },
}

def field(kind, key):
    v = T[kind][key]
    return T[v][key] if isinstance(v, str) else v

def switch(parts):
    """Go-template switch on .Data.lang; English is the fallback."""
    out = ""
    for i, lang in enumerate(LANGS[:-1]):
        out += ("{{ if" if i == 0 else "{{ else if") + f' and .Data.lang (eq .Data.lang "{lang}") }}}}' + parts[lang]
    return out + "{{ else }}" + parts["en"] + "{{ end }}"

def subject_switch(parts):
    """Short switch for subjects (the sender name already says Haaks) (Supabase limits a subject to 255 characters): Dutch gets the English subject."""
    langs = ["ru", "uk", "pl", "ro", "tr"]
    out = "{{$l:=.Data.lang}}"
    for i, lang in enumerate(langs):
        out += ("{{if" if i == 0 else "{{else if") + f' eq $l "{lang}"}}}}' + parts[lang]
    out += "{{else}}" + parts["en"] + "{{end}}"
    assert len(out) <= 255, (len(out), out)
    return out

def body(kind, lang):
    if kind == "email_change":
        # A guest saving the account has no old address: show the sign-up text then.
        return "{{ if .Email }}" + body_of(kind, lang) + "{{ else }}" + body_of("confirmation", lang) + "{{ end }}"
    return body_of(kind, lang)

def body_of(kind, lang):
    f = lambda k: field(kind, k)[lang]
    return f"""
<h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#1d1f22">{f('title')}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.5;color:#1d1f22">{f('text')}</p>
<a href="{{{{ .ConfirmationURL }}}}" style="display:inline-block;background:#e8590c;color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;padding:14px 28px;border-radius:10px">{f('button')}</a>
<p style="margin:24px 0 0;font-size:13px;line-height:1.5;color:#6e6a63">{f('note')}</p>"""

def page(kind):
    lang_attr = switch({l: l for l in LANGS})
    return f"""<!doctype html>
<html lang="{lang_attr}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f6f3ee;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f3ee"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="padding:0 4px 16px"><a href="https://haaks.app" style="text-decoration:none"><img src="https://haaks.app/icon-192.png" width="40" height="40" alt="" style="vertical-align:middle;border-radius:10px;border:0"> <span style="vertical-align:middle;font-size:22px;font-weight:800;color:#1d1f22">Haaks</span></a></td></tr>
<tr><td style="background:#ffffff;border:1px solid #e8e2d8;border-top:4px solid #e8590c;border-radius:14px;padding:28px 24px">
{switch({l: body(kind, l) for l in LANGS})}
</td></tr>
<tr><td style="padding:16px 4px;font-size:12px;color:#6e6a63">Haaks · <a href="https://haaks.app" style="color:#6e6a63">haaks.app</a></td></tr>
</table></td></tr></table></body></html>
"""

here = pathlib.Path(__file__).parent
subjects = {}
for kind in T:
    (here / f"{kind}.html").write_text(page(kind))
    subjects[kind] = subject_switch(field(kind, "subject"))
(here / "subjects.json").write_text(json.dumps(subjects, ensure_ascii=False, indent=2) + "\n")
print("ok", {k: len((here / f"{k}.html").read_text()) for k in T})
