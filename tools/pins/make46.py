# one-off: derive build46.py and check46.py from build.py / check.py for batch b46
p = 'specs_b46.py'; s = open(p).read()
s = s.replace('("Goal and viewer", "Who it\'s for, in one line. What they should do after watching."),',
              '("Goal and viewer", "Who it\'s for, in one line … What they should do after watching …"),')
open(p, 'w').write(s)

b = open('build.py').read()
def rep(a, c):
    global b
    assert a in b, a[:60]
    b = b.replace(a, c)
rep("from specs import *\nfrom specs_rep import REP\nPINS = [REP.get(p['slug'], p) for p in PINS]",
    "from specs import GUIDES, BOARD_NAMES\nfrom specs_b46 import SCHEDULE\nPINS = [p for day in SCHEDULE for p in day]")
rep("pin-media/b45/", "pin-media/b46/")
rep("START = datetime.date(2026, 11, 16)", "START = datetime.date(2026, 12, 1)")
rep("def alt(p, dark):\n    parts = [", '''def alt(p, dark):
    if p.get('sheet'):
        sh = p['sheet']
        parts = [f"{'Dark green' if dark else 'Light paper'} cheat-sheet pin. Small label: {p['kicker']}. Headline: {clean_head(p['head'])}",
                 f"A table titled {sh['label']} with {len(sh['rows'])} rows: " + '; '.join(short(r[0], 30) for r in sh['rows'])]
        parts.append(f"Mint footer: Free PDF: {GUIDES[p['g']]['name']}, theexactmethod.com.")
        return '. '.join(x.rstrip('.') for x in parts)[:500]
    parts = [''')
rep("""order = {'n': [], 'p': [], 'v': []}
for p in PINS: order[p['g']].append(p)
records = []
for g in 'npv':
    for i, p in enumerate(order[g]):
        dark = i % 2 == 1
        day = START + datetime.timedelta(days=i)
""", """records = []
for di, daypins in enumerate(SCHEDULE):
    for si, p in enumerate(daypins):
        g = p['g']
        dark = (di + si) % 2 == 1
        day = START + datetime.timedelta(days=di)
""")
rep("publish_date=day.isoformat(), guide=GUIDES[g]['name'], dark=dark)",
    "publish_date=day.isoformat(), guide=GUIDES[g]['name'], dark=dark, kind='sheet' if p.get('sheet') else 'standard')")
rep("and not p.get('source'): err('number without a source field')",
    "and not any(x.get('source') for x in PINS if x['slug'] == n): err('number without a source field')")
rep("json.dump(records, open('pins.json', 'w'), indent=1, ensure_ascii=False)",
    "json.dump(records, open('pins_b46.json', 'w'), indent=1, ensure_ascii=False)\n"
    "old = json.load(open('/tmp/pm/b45/pins.json')) if os.path.exists('/tmp/pm/b45/pins.json') else []\n"
    "print('titles clashing with b45:', (set(r['title'] for r in records) & set(r['title'] for r in old)) or 'none')")
SHEET_CSS = """.sheet{flex:1;display:flex;flex-direction:column;justify-content:center;padding:30px 0 34px}
.sheet .sl{font-family:Plex;font-weight:500;font-size:19px;letter-spacing:.08em;text-transform:uppercase;color:var(--k);margin-bottom:14px}
table{width:100%;border-collapse:separate;border-spacing:0;background:#FFFDF7;color:#10261C;border:4px solid #10261C;border-radius:22px;overflow:hidden;box-shadow:8px 8px 0 #10261C}
.dark table{box-shadow:8px 8px 0 #0A1A13}
th{font-family:Plex;font-weight:500;font-size:18px;letter-spacing:.08em;text-transform:uppercase;text-align:left;background:#10261C;color:#6BE0A0;padding:12px 20px}
td{padding:var(--pad) 20px;border-top:2px solid #D8D2C2;vertical-align:top;font-size:var(--fs);line-height:1.22}
td.a{font-weight:850;width:var(--aw)}
td.b{font-family:Newsreader;font-size:calc(var(--fs) + 2px)}
.note{font-weight:800;font-size:30px;line-height:1.2;margin-top:26px;color:var(--acc)}
"""
rep(".foot code{display:block;font-family:Plex;font-size:28px;margin-top:10px}\n",
    ".foot code{display:block;font-family:Plex;font-size:28px;margin-top:10px}\n" + SHEET_CSS)
SHEET_PAGE = '''def page(p, r):
    g = GUIDES[p['g']]
    if p.get('sheet'):
        sh = p['sheet']; n = len(sh['rows']); L = sum(len(x[1]) for x in sh['rows'])
        fs = 30 if n <= 3 else 26 if n <= 6 else 23 if n <= 9 else 20
        if L > 900: fs = min(fs, 21)
        pad = 18 if n <= 6 else 11 if n <= 9 else 8
        aw = '70px' if sh['cols'][0] == '#' else '290px'
        rows = ''.join(f'<tr><td class="a">{html.escape(a)}</td><td class="b">{html.escape(c)}</td></tr>' for a, c in sh['rows'])
        note = f'<div class="note">{html.escape(sh["note"])}</div>' if sh.get('note') else ''
        hs = 72 if len(p['head']) > 44 else 80
        return (f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
                f'<div class="pin {"dark" if r["dark"] else "light"}"><div class="main" id="main" style="--fs:{fs}px;--pad:{pad}px;--aw:{aw}">'
                f'<div class="kick">{html.escape(p["kicker"])}</div><h1 style="font-size:{hs}px">{head_html(p["head"])}</h1>'
                f'<div class="sheet"><div class="sl">{html.escape(sh["label"])}</div><table><tr><th>{html.escape(sh["cols"][0])}</th><th>{html.escape(sh["cols"][1])}</th></tr>{rows}</table>{note}</div></div>'
                f'<div class="foot"><b>Free PDF: {html.escape(g["name"])}</b><i>{html.escape(g["sub"])}</i><code>theexactmethod.com</code></div></div></body></html>')
'''
rep("def page(p, r):\n    g = GUIDES[p['g']]\n", SHEET_PAGE)
rep("os.makedirs('out', exist_ok=True)", "os.makedirs('out46', exist_ok=True)")
rep('pg.screenshot(path=f"out/{r[\'slug\']}.png")', 'pg.screenshot(path=f"out46/{r[\'slug\']}.png")')
open('build46.py', 'w').write(b)

c = open('check.py').read()
c = c.replace("from specs import *", "from specs import P3, L1, L2\nfrom specs_b46 import SCHEDULE\nPINS = [p for d in SCHEDULE for p in d]")
c = c.replace("    for kind,label,text in p['blocks']:",
              "    items = list(p['blocks']) + [('row', '', x[1]) for x in (p.get('sheet') or {}).get('rows', [])]\n    for kind,label,text in items:")
import re
c = re.sub(r"for frag in re\.split\(r'.*?',t\):", lambda m: "for frag in re.split(r'…|\\n| · |\\[|\\]|\\(|\\)|\"|, (?=highlighting)|(?<=highlighting its) ',t):", c)
open('check46.py', 'w').write(c)
print('ok')
