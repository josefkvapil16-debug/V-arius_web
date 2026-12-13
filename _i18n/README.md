# Překlady webu

- Čeština je přímo v HTML. Přeložitelné prvky mají `data-i18n` (obsah), atributy `data-i18n-attr="alt,aria-label,..."`.
- `cs.json` = seznam českých textů (klíče), `tr_<jazyk>.json` = překlady ve stejném pořadí.
- `python3 _i18n/build.py en sk de pl uk hu` vygeneruje `i18n/<jazyk>.js` a zkontroluje, že překlad má stejné HTML značky.
- Nový nebo změněný český text: přidat `data-i18n` do HTML, text do `cs.json` (na konec) a překlad na konec každého `tr_*.json`, pak build.
  Chybějící překlad se na webu ukáže česky.
- `tag.py` = jednorázové označení stránek (už provedeno, znovu ho nespouštět s --write).
- Stránka zásad má vlastní generátor v repu aplikace (`tool/l10n/export_privacy_html.py`).
