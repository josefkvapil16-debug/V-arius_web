// V-arius web - jazyky. Čeština je přímo v HTML (prvky s data-i18n, atributy
// v data-i18n-attr), překlady jsou v i18n/<jazyk>.js jako slovník
// "český text -> překlad" (stejný text na více stránkách = jeden překlad).
// Volba se pamatuje (localStorage) a platí i pro zásady ochrany údajů.
(function () {
  var LANGS = ['cs', 'sk', 'en', 'de', 'pl', 'uk', 'hu'];
  var NAMES = { cs: 'Čeština', sk: 'Slovenčina', en: 'English', de: 'Deutsch', pl: 'Polski', uk: 'Українська', hu: 'Magyar' };
  var LABEL = { cs: 'JAZYK', sk: 'JAZYK', en: 'LANGUAGE', de: 'SPRACHE', pl: 'JĘZYK', uk: 'МОВА', hu: 'NYELV' };
  var LOCALE = { en: 'en-GB' };
  var KEY = 'varius-lang';
  var me = document.currentScript;
  var base = me ? me.src.replace(/lang\.js(\?.*)?$/, '') : '';
  var ver = me && me.src.indexOf('?') >= 0 ? me.src.slice(me.src.indexOf('?')) : '';
  var root = document.documentElement;
  // datum v hlavičce (.js-today) vyplňuje site.js - do klíče nepatří
  var norm = function (s) {
    return s.replace(/(<span class="js-today">)[^<]*(<\/span>)/g, '$1$2').replace(/\s+/g, ' ').trim();
  };

  window.VARIUS_I18N = window.VARIUS_I18N || {};
  var cur = 'cs';

  /** Překlad českého textu do zvoleného jazyka (chybí-li, zůstane čeština). */
  function T(cs) {
    var d = window.VARIUS_I18N[cur];
    return (cur !== 'cs' && d && d[norm(cs)]) || cs;
  }
  window.variusT = T;
  window.variusLang = function () { return cur; };
  window.variusDate = function (d) {
    if (cur === 'cs') return d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getFullYear();
    try { return d.toLocaleDateString(LOCALE[cur] || cur); } catch (e) { return d.toLocaleDateString(); }
  };

  function pick() {
    var q = null, st = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    try { st = localStorage.getItem(KEY); } catch (e) {}
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (LANGS.indexOf(q) >= 0) { save(q); return q; }
    if (LANGS.indexOf(st) >= 0) return st;
    return LANGS.indexOf(nav) >= 0 ? nav : 'en';
  }
  function save(c) { try { localStorage.setItem(KEY, c); } catch (e) {} }

  // původní (české) texty
  var units = [], attrs = [];
  function collect() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      units.push({ el: el, cs: norm(el.innerHTML) });
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (a) {
        attrs.push({ el: el, a: a, cs: norm(el.getAttribute(a) || '') });
      });
    });
  }

  function apply(c) {
    cur = c;
    units.forEach(function (u) { u.el.innerHTML = T(u.cs); });
    attrs.forEach(function (u) { u.el.setAttribute(u.a, T(u.cs)); });
    root.lang = c;
    // odkazy na zásady v aktuálním jazyce
    document.querySelectorAll('a[href*="privacy/"]').forEach(function (a) {
      var h = a.getAttribute('href').split('#');
      a.setAttribute('href', h[0].replace(/\?lang=[a-z]+/, '') + '?lang=' + c + (h[1] ? '#' + h[1] : ''));
    });
    document.querySelectorAll('.newsletter-form input[name="lang"]').forEach(function (i) { i.value = c; });
    var b = document.getElementById('lang-menu');
    if (b) { b.textContent = c.toUpperCase() + ' ▾'; b.setAttribute('aria-label', LABEL[c]); }
    var t = document.getElementById('lang-sheet-title');
    if (t) t.textContent = LABEL[c];
    document.querySelectorAll('.lang-sheet .sheet-list button').forEach(function (x) {
      x.setAttribute('aria-current', x.dataset.set === c ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('varius:lang', { detail: c }));
    root.classList.remove('i18n-wait');
  }

  function load(c, done) {
    if (c === 'cs' || window.VARIUS_I18N[c]) { done(); return; }
    var s = document.createElement('script');
    s.src = base + 'i18n/' + c + '.js' + ver;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function setLang(c) { save(c); load(c, function () { apply(c); }); }

  // tlačítko v hlavičce desky + spodní panel (jako na stránce zásad)
  function ui() {
    var head = document.querySelector('.board-header');
    if (!head) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-btn'; b.id = 'lang-menu'; b.setAttribute('aria-haspopup', 'dialog');
    head.insertBefore(b, head.querySelector('.board-action'));
    var bd = document.createElement('div'); bd.className = 'sheet-backdrop';
    var sh = document.createElement('div');
    sh.className = 'sheet lang-sheet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-labelledby', 'lang-sheet-title');
    sh.innerHTML = '<div class="board-inner"><div class="board-header"><span class="board-dot"></span>' +
      '<span class="board-title" id="lang-sheet-title"></span></div><div class="board-divider"></div>' +
      '<div class="sheet-list">' + LANGS.map(function (l) {
        return '<button type="button" data-set="' + l + '" lang="' + l + '">' + NAMES[l] + '</button>';
      }).join('') + '</div></div>';
    document.body.appendChild(bd); document.body.appendChild(sh);
    function close() { document.body.classList.remove('sheet-open'); }
    b.addEventListener('click', function () { document.body.classList.add('sheet-open'); });
    bd.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    sh.querySelectorAll('.sheet-list button').forEach(function (x) {
      x.addEventListener('click', function () { close(); setLang(x.dataset.set); });
    });
  }

  function init() {
    collect(); ui();
    var c = pick();
    load(c, function () { apply(c); });
    // pojistka: obsah se neschová natrvalo, ani když se překlad nenačte
    setTimeout(function () { root.classList.remove('i18n-wait'); }, 2500);
  }
  // skript je na konci <body>: obsah už existuje, české texty se seberou hned
  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
