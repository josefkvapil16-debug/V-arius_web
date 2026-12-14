/**
 * V-arius – texty e-mailů a stránky odhlášení v jazycích webu.
 * Druhý soubor stejného projektu Apps Script (vedle Code.gs).
 * Zástupné znaky: {phones} zvolené telefony, {unsub} odkaz na odhlášení,
 * {name} telefon (iPhone / Android), {link} odkaz do obchodu, {other} poznámka
 * o druhém telefonu (nebo prázdné).
 */

const LANGS = ['cs', 'sk', 'en', 'de', 'pl', 'uk', 'hu'];

const TEXTS = {
  cs: {
    and: ' a ',
    confirmSubject: 'V-arius: přihlášení k upozornění na vydání',
    confirmBody: 'Dobrý den,\n\nděkujeme za zájem o V-arius. Přihlášení k upozornění na vydání pro {phones} je hotové. ' +
      'Až bude aplikace k dispozici, přijde jedna zpráva s odkazem ke stažení. Nic jiného vám posílat nebudeme ' +
      'a po zprávě o vydání se e-mail smaže.\n\nPokud jste se nepřihlásili vy nebo si to rozmyslíte, ' +
      'e-mail se po kliknutí na tento odkaz okamžitě smaže:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius je venku pro {name}',
    releaseBody: 'Dobrý den,\n\nV-arius je k dispozici pro {name}:\n{link}\n\n' +
      'Tuto zprávu dostáváte, protože jste na webu www.v-arius.cz požádali o upozornění na vydání. ' +
      'Další zprávy už nepřijdou{other}.\n\nOdhlásit a smazat e-mail: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (kromě upozornění pro druhý zvolený telefon)',
    unsubTitle: 'Odhlásit upozornění na vydání V-arius',
    unsubBody: 'Po potvrzení se váš e-mail okamžitě smaže a žádná další zpráva už nepřijde.',
    unsubButton: 'Odhlásit a smazat e-mail',
    doneTitle: 'Hotovo',
    doneBody: 'E-mail je smazaný. Děkujeme za zájem o V-arius.',
    back: 'Zpět na web',
  },
  sk: {
    and: ' a ',
    confirmSubject: 'V-arius: prihlásenie k upozorneniu na vydanie',
    confirmBody: 'Dobrý deň,\n\nďakujeme za záujem o V-arius. Prihlásenie k upozorneniu na vydanie pre {phones} je hotové. ' +
      'Keď bude aplikácia k dispozícii, príde jedna správa s odkazom na stiahnutie. Nič iné vám posielať nebudeme ' +
      'a po správe o vydaní sa e-mail vymaže.\n\nAk ste sa neprihlásili vy alebo si to rozmyslíte, ' +
      'e-mail sa po kliknutí na tento odkaz okamžite vymaže:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius je vonku pre {name}',
    releaseBody: 'Dobrý deň,\n\nV-arius je k dispozícii pre {name}:\n{link}\n\n' +
      'Túto správu dostávate, pretože ste na webe www.v-arius.cz požiadali o upozornenie na vydanie. ' +
      'Ďalšie správy už neprídu{other}.\n\nOdhlásiť a vymazať e-mail: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (okrem upozornenia pre druhý zvolený telefón)',
    unsubTitle: 'Odhlásiť upozornenie na vydanie V-arius',
    unsubBody: 'Po potvrdení sa váš e-mail okamžite vymaže a žiadna ďalšia správa už nepríde.',
    unsubButton: 'Odhlásiť a vymazať e-mail',
    doneTitle: 'Hotovo',
    doneBody: 'E-mail je vymazaný. Ďakujeme za záujem o V-arius.',
    back: 'Späť na web',
  },
  en: {
    and: ' and ',
    confirmSubject: 'V-arius: release notification sign-up',
    confirmBody: 'Hello,\n\nthank you for your interest in V-arius. You are signed up for the release notification for {phones}. ' +
      'Once the app is available, you will receive one message with a download link. We will not send you anything else, ' +
      'and your email address will be deleted after the release message.\n\nIf you did not sign up or change your mind, ' +
      'clicking this link deletes your email address immediately:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius is out for {name}',
    releaseBody: 'Hello,\n\nV-arius is now available for {name}:\n{link}\n\n' +
      'You are receiving this message because you asked for a release notification on www.v-arius.cz. ' +
      'No further messages will follow{other}.\n\nUnsubscribe and delete your email address: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (except the notification for your other chosen phone)',
    unsubTitle: 'Unsubscribe from the V-arius release notification',
    unsubBody: 'After you confirm, your email address is deleted immediately and no further message will be sent.',
    unsubButton: 'Unsubscribe and delete email',
    doneTitle: 'Done',
    doneBody: 'Your email address has been deleted. Thank you for your interest in V-arius.',
    back: 'Back to the website',
  },
  de: {
    and: ' und ',
    confirmSubject: 'V-arius: Anmeldung zur Benachrichtigung',
    confirmBody: 'Guten Tag,\n\nvielen Dank für Ihr Interesse an V-arius. Die Anmeldung zur Benachrichtigung über die Veröffentlichung für {phones} ist erfolgt. ' +
      'Sobald die App verfügbar ist, erhalten Sie eine Nachricht mit einem Download-Link. Sonst schicken wir Ihnen nichts, ' +
      'und nach der Nachricht zur Veröffentlichung wird Ihre E-Mail-Adresse gelöscht.\n\nFalls Sie sich nicht selbst angemeldet haben oder es sich anders überlegen, ' +
      'wird Ihre E-Mail-Adresse über diesen Link sofort gelöscht:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius ist da für {name}',
    releaseBody: 'Guten Tag,\n\nV-arius ist jetzt für {name} verfügbar:\n{link}\n\n' +
      'Sie erhalten diese Nachricht, weil Sie auf www.v-arius.cz um eine Benachrichtigung zur Veröffentlichung gebeten haben. ' +
      'Weitere Nachrichten folgen nicht{other}.\n\nAbmelden und E-Mail-Adresse löschen: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (außer der Benachrichtigung für das zweite gewählte Telefon)',
    unsubTitle: 'Benachrichtigung zu V-arius abbestellen',
    unsubBody: 'Nach der Bestätigung wird Ihre E-Mail-Adresse sofort gelöscht und es kommt keine weitere Nachricht.',
    unsubButton: 'Abmelden und E-Mail löschen',
    doneTitle: 'Erledigt',
    doneBody: 'Die E-Mail-Adresse wurde gelöscht. Vielen Dank für Ihr Interesse an V-arius.',
    back: 'Zurück zur Website',
  },
  pl: {
    and: ' i ',
    confirmSubject: 'V-arius: zapis na powiadomienie o premierze',
    confirmBody: 'Dzień dobry,\n\ndziękujemy za zainteresowanie V-arius. Zapis na powiadomienie o premierze na {phones} został przyjęty. ' +
      'Gdy aplikacja będzie dostępna, przyjdzie jedna wiadomość z linkiem do pobrania. Nic innego nie będziemy wysyłać, ' +
      'a po wiadomości o premierze adres e-mail zostanie usunięty.\n\nJeśli ten zapis nie pochodzi od Państwa lub zmienią Państwo zdanie, ' +
      'kliknięcie tego linku natychmiast usunie adres e-mail:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius jest już dostępny na {name}',
    releaseBody: 'Dzień dobry,\n\nV-arius jest już dostępny na {name}:\n{link}\n\n' +
      'Ta wiadomość przychodzi, ponieważ na stronie www.v-arius.cz poproszono o powiadomienie o premierze. ' +
      'Kolejne wiadomości już nie przyjdą{other}.\n\nWypisz się i usuń adres e-mail: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (poza powiadomieniem dla drugiego wybranego telefonu)',
    unsubTitle: 'Rezygnacja z powiadomienia o premierze V-arius',
    unsubBody: 'Po potwierdzeniu adres e-mail zostanie natychmiast usunięty i żadna kolejna wiadomość nie przyjdzie.',
    unsubButton: 'Wypisz się i usuń e-mail',
    doneTitle: 'Gotowe',
    doneBody: 'Adres e-mail został usunięty. Dziękujemy za zainteresowanie V-arius.',
    back: 'Powrót na stronę',
  },
  uk: {
    and: ' і ',
    confirmSubject: 'V-arius: підписка на повідомлення про вихід',
    confirmBody: 'Добрий день!\n\nДякуємо за інтерес до V-arius. Підписку на повідомлення про вихід для {phones} оформлено. ' +
      'Коли застосунок стане доступним, надійде один лист із посиланням для завантаження. Нічого іншого ми не надсилатимемо, ' +
      'а після повідомлення про вихід адресу буде видалено.\n\nЯкщо ви не підписувалися або передумаєте, ' +
      'перейдіть за цим посиланням, і адресу буде негайно видалено:\n{unsub}\n\nЙозеф Квапіл, V-arius\nwww.v-arius.cz',
    releaseSubject: 'V-arius вийшов для {name}',
    releaseBody: 'Добрий день!\n\nV-arius уже доступний для {name}:\n{link}\n\n' +
      'Ви отримали цей лист, бо на сайті www.v-arius.cz просили повідомити про вихід. ' +
      'Більше листів не буде{other}.\n\nВідписатися й видалити адресу: {unsub}\n\nЙозеф Квапіл, V-arius',
    other: ' (окрім повідомлення для другого вибраного телефона)',
    unsubTitle: 'Відписатися від повідомлення про вихід V-arius',
    unsubBody: 'Після підтвердження вашу адресу буде негайно видалено, і більше листів не надійде.',
    unsubButton: 'Відписатися й видалити адресу',
    doneTitle: 'Готово',
    doneBody: 'Адресу видалено. Дякуємо за інтерес до V-arius.',
    back: 'Назад на сайт',
  },
  hu: {
    and: ' és ',
    confirmSubject: 'V-arius: feliratkozás a megjelenési értesítésre',
    confirmBody: 'Jó napot kívánunk!\n\nKöszönjük érdeklődését a V-arius iránt. A feliratkozás a megjelenési értesítésre ({phones}) megtörtént. ' +
      'Amikor az alkalmazás elérhető lesz, egy üzenetet küldünk a letöltési linkkel. Mást nem küldünk, ' +
      'és a megjelenésről szóló üzenet után az e-mail-címet töröljük.\n\nHa nem Ön iratkozott fel, vagy meggondolja magát, ' +
      'erre a linkre kattintva az e-mail-címet azonnal töröljük:\n{unsub}\n\nJosef Kvapil, V-arius\nwww.v-arius.cz',
    releaseSubject: 'Megjelent a V-arius ({name})',
    releaseBody: 'Jó napot kívánunk!\n\nA V-arius már elérhető ({name}):\n{link}\n\n' +
      'Ezt az üzenetet azért kapja, mert a www.v-arius.cz oldalon értesítést kért a megjelenésről. ' +
      'További üzenet nem érkezik{other}.\n\nLeiratkozás és az e-mail-cím törlése: {unsub}\n\nJosef Kvapil, V-arius',
    other: ' (kivéve a második választott telefonra vonatkozó értesítést)',
    unsubTitle: 'Leiratkozás a V-arius megjelenési értesítéséről',
    unsubBody: 'A megerősítés után az e-mail-címét azonnal töröljük, és további üzenet nem érkezik.',
    unsubButton: 'Leiratkozás és e-mail törlése',
    doneTitle: 'Kész',
    doneBody: 'Az e-mail-címet töröltük. Köszönjük érdeklődését a V-arius iránt.',
    back: 'Vissza a weboldalra',
  },
};

/** Texty pro jazyk (neznámý / starý řádek bez jazyka = čeština). */
function tx_(lang) {
  return TEXTS[LANGS.indexOf(lang) >= 0 ? lang : 'cs'];
}

/** Nahradí {klíče} v textu. */
function fill_(s, vals) {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));
}
