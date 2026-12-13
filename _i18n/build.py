import json, sys, re, os
H = os.path.dirname(os.path.abspath(__file__))
cs = list(json.load(open(os.path.join(H, 'cs.json'))).keys())
for l in sys.argv[1:]:
    tr = json.load(open(os.path.join(H, f'tr_{l}.json')))
    assert len(tr) == len(cs), (l, len(tr), len(cs))
    for c, t in zip(cs, tr):
        # značky HTML musí zůstat stejné (odkazy, citace)
        tags = lambda s: re.findall(r'<(?:a href="[^"]*"|/?[a-z]+)', s)
        assert tags(c) == tags(t), (l, c[:60], t[:60])
    d = dict(zip(cs, tr))
    out = '// V-arius web - %s (generováno ze slovníku, klíč = český text)\nwindow.VARIUS_I18N = window.VARIUS_I18N || {};\nwindow.VARIUS_I18N.%s = %s;\n' % (l, l, json.dumps(d, ensure_ascii=False, indent=0))
    open(os.path.join(H, '..', 'i18n', f'{l}.js'), 'w').write(out)
    print(l, 'ok', len(d))
