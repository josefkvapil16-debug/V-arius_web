# Jednorázově: označí přeložitelné texty na stránkách webu (data-i18n /
# data-i18n-attr) a vypíše český slovník (cs.json) - klíč = normalizovaný text.
import sys, re, json
from html.parser import HTMLParser
ROOT = '/Users/mp/Developer/V-arius_web/'
PAGES = ['index.html', 'funkce/index.html', 'pribeh/index.html', 'otazky/index.html']
UNIT = {'title', 'h1', 'h2', 'h3', 'h4', 'p', 'li', 'legend', 'button', 'summary', 'dt', 'dd',
        'span', 'a', 'strong', 'small', 'figcaption', 'td', 'th', 'em', 'b', 'label', 'div'}
VOID = {'meta', 'link', 'img', 'input', 'br', 'hr', 'source', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'}
ATTRS = ('alt', 'aria-label', 'placeholder', 'data-caption', 'title')
SKIP = {'iPhone', 'Android', 'V-arius', 'EN', '‹', '›'}
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
def has_letters(s): return re.search(r'[^\W\d_]', s) is not None and norm(s) not in SKIP

BLOCKS = {'p', 'div', 'section', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'form', 'fieldset', 'main', 'nav', 'article', 'details', 'dl', 'table', 'tr', 'header', 'footer'}
class P(HTMLParser):
    def __init__(s, src):
        super().__init__(convert_charrefs=False); s.src = src; s.ins = []; s.strings = []
        s.root = dict(tag='#', kids=[], text=False, cls=''); s.stack = [s.root]
        ls = src.split('\n'); s.off = [0]
        for l in ls: s.off.append(s.off[-1] + len(l) + 1)
    def pos(s): l, c = s.getpos(); return s.off[l - 1] + c
    def handle_starttag(s, tag, attrs):
        start = s.pos(); st = s.get_starttag_text(); end = start + len(st)
        a = dict(attrs)
        tr = [k for k in ATTRS if a.get(k) and has_letters(a[k])]
        if tag == 'meta' and a.get('name') == 'description': tr.append('content')
        if tr:
            s.ins.append((end - (2 if st.endswith('/>') else 1), ' data-i18n-attr="%s"' % ','.join(tr)))
            for k in tr: s.strings.append(norm(a[k]))
        if tag in VOID: return
        e = dict(tag=tag, inner=end, kids=[], text=False, cls=a.get('class') or '')
        s.stack[-1]['kids'].append(e); s.stack.append(e)
    def handle_endtag(s, tag):
        if tag in VOID: return
        while len(s.stack) > 1:
            e = s.stack.pop()
            if e['tag'] == tag: break
        e['end'] = s.pos()
    def handle_data(s, d):
        if d.strip(): s.stack[-1]['text'] = True
    def handle_entityref(s, n): s.stack[-1]['text'] = True
    def walk(s, e):
        def has(e, f): return any(f(k) or has(k, f) for k in e['kids'])
        inner = s.src[e['inner']:e['end']] if 'end' in e else ''
        if (e['tag'] in UNIT and e['text'] and 'nav-item' not in e['cls'] and e['tag'] != 'svg'
                and not has(e, lambda k: k['tag'] in BLOCKS or k['tag'] == 'svg')
                and has_letters(re.sub(r'<[^>]+>', '', inner))):
            s.ins.append((e['inner'] - 1, ' data-i18n')); s.strings.append(norm(inner)); return
        for k in e['kids']: s.walk(k)

allstr = []
for pg in PAGES:
    src = open(ROOT + pg, encoding='utf-8').read()
    if 'data-i18n' in src: print('uz oznaceno', pg); continue
    # položky menu: text do <span data-nav>
    i = [0]
    def navsub(m):
        r = m.group(1) + '<span data-nav="%d">%s</span>' % (i[0], m.group(2).strip()) + m.group(3); i[0] += 1; return r
    src = re.sub(r'(<a class="nav-item"[^>]*>\s*<svg[\s\S]*?</svg>)\s*([^<]+?)\s*(</a>)', navsub, src)
    p = P(src); p.feed(src); p.walk(p.root)
    for at, txt in sorted(p.ins, key=lambda x: -x[0]):
        src = src[:at] + txt + src[at:]
    if '--write' in sys.argv: open(ROOT + pg, 'w', encoding='utf-8').write(src)
    allstr += p.strings
    print(pg, len(p.strings))
d = {}
for s_ in allstr: d.setdefault(s_, s_)
json.dump(d, open(__file__.replace('tag.py', 'cs.json'), 'w'), ensure_ascii=False, indent=1)
print('celkem unikatnich', len(d))
