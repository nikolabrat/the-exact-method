"""Build the Drop 2 PDFs from the three .md files. python3 build.py"""
import html, pathlib, re
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
BROWSER = open('/home/claude/the-exact-method/workspace/remotion/.browser').read().strip()
E = html.escape
FOOT = 'The Exact Lab · Drop 2 · 11 Dec 2026'

def inline(t):
    t = E(t)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'(https://[^\s<]+[^\s<.,)])', r'<a href="\1">\1</a>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*([^*]+)\*(?!\w)', r'<i>\1</i>', t)
    return t

def join_wrapped(md):
    src = md.split('\n'); res = []; fence = False
    for l in src:
        if l.startswith('```'): fence = not fence; res.append(l); continue
        if fence or not l.strip(): res.append(l); continue
        prev = res[-1] if res else ''
        cont = False
        if prev.strip() and not prev.startswith('```') and not prev.startswith('#') and not l.startswith(('#', '```', '> ', '>')):
            if l.startswith(' '): cont = True
            elif re.match(r'(\d+\. |- |>)', l) or l.startswith('**') and l.endswith(':**'): cont = False
            elif prev.startswith(('- ', '> ')) or re.match(r'\d+\. ', prev): cont = False
            elif l.startswith('*') and not l.startswith('**'): cont = False
            elif prev.startswith('*') and prev.endswith('*') and not prev.startswith('**'): cont = False
            elif prev.startswith('**') and l.startswith('**'): cont = False
            else: cont = not (prev.startswith('**') and False)
        if cont: res[-1] = prev.rstrip() + ' ' + l.strip()
        else: res.append(l)
    return '\n'.join(res)

def render(md):
    md = join_wrapped(md)
    lines = md.split('\n'); out = []; i = 0
    while i < len(lines):
        l = lines[i]
        if not l.strip(): i += 1; continue
        if l.startswith('# '):
            out.append(f'<h1>{inline(l[2:])}</h1>')
        elif l.startswith('## '):
            m = re.match(r'(\d+)\. (.*)', l[3:])
            out.append(f'<h2><i>{m.group(1)}</i>{inline(m.group(2))}</h2>' if m else (f'<h2 style="break-before:page">{inline(l[3:])}</h2>' if 'guide stops' in l else f'<h2>{inline(l[3:])}</h2>'))
        elif l.startswith('```'):
            i += 1; buf = []
            while not lines[i].startswith('```'): buf.append(lines[i]); i += 1
            cls = 'code short' if len(buf) <= 22 else 'code'
            out.append(f'<pre class="{cls}">' + E('\n'.join(buf)) + '</pre>')
        elif l.startswith('>'):
            buf = []
            while i < len(lines) and lines[i].startswith('>'):
                buf.append(lines[i][1:].strip()); i += 1
            paras = [p for p in '\n'.join(buf).split('\n\n') if p.strip()]
            out.append('<div class="tip">' + ''.join(f'<p>{inline(p.replace(chr(10), " "))}</p>' for p in paras) + '</div>')
            continue
        elif re.match(r'\d+\. ', l):
            out.append('<div class="steps">')
            while i < len(lines) and re.match(r'\d+\. ', lines[i]):
                n, t = lines[i].split('. ', 1)
                out.append(f'<div class="step"><span class="sn">{n}</span><div class="st">{inline(t)}</div></div>'); i += 1
            out.append('</div>')
            continue
        elif l.startswith('- [ ] '):
            while i < len(lines) and lines[i].startswith('- [ ] '):
                out.append(f'<div class="chk"><span class="bx"></span><div>{inline(lines[i][6:])}</div></div>'); i += 1
            continue
        elif l.startswith('- '):
            items = []
            while i < len(lines) and lines[i].startswith('- '):
                items.append(inline(lines[i][2:])); i += 1
            out.append('<ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>')
            continue
        elif l.startswith('*') and l.endswith('*') and not l.startswith('**'):
            out.append(f'<p class="sub">{inline(l[1:-1])}</p>')
        elif re.match(r'\*\*[^*]+:\*\*$', l):
            out.append(f'<p class="use">{inline(l)}</p>')
        elif l.startswith('**Use it when:**'):
            out.append(f'<p class="use">{inline(l)}</p>')
        else:
            out.append(f'<p class="body">{inline(l)}</p>')
        i += 1
    return '\n'.join(out)

CSS = """
* { box-sizing: border-box }
body { margin: 0; font-family: 'Liberation Serif', serif; color: #1b1916; -webkit-print-color-adjust: exact }
h1 { font-weight: normal; font-size: 34pt; line-height: 1.12; margin: 0 0 8pt; padding-top: 14pt; border-top: 2pt solid #2b5d4c; width: 100% }
p.sub { font-style: italic; font-size: 13pt; line-height: 1.45; color: #3f3b36; margin: 0 0 22pt }
h2 { font-weight: normal; font-size: 18pt; margin: 22pt 0 11pt; line-height: 1.25; break-after: avoid; break-inside: avoid }
h2 i { color: #2b5d4c; margin-right: 8pt }
p.body { font-size: 11.5pt; line-height: 1.55; color: #262320; margin: 0 0 10pt; orphans: 3; widows: 3 }
pre.short { break-inside: avoid }
p.use { font-size: 11.5pt; line-height: 1.5; margin: 0 0 8pt; break-after: avoid }
code { font-family: 'Liberation Mono', monospace; font-size: 10.5pt; background: #f1ede3; padding: 0 2pt }
pre.code { font-family: 'Liberation Mono', monospace; font-size: 10.5pt; line-height: 1.5; background: #f1ede3;
  border: 0.75pt solid #e3ddd1; border-left: 3pt solid #2b5d4c; padding: 10pt 13pt; margin: 0 0 12pt; white-space: pre-wrap; color: #1b1916 }
.steps { break-inside: avoid }
.step { display: flex; gap: 10pt; margin: 0 0 8pt; break-inside: avoid }
.sn { flex: none; min-width: 22pt; height: 22pt; border-radius: 11pt; background: #2b5d4c; color: #fbf8f3; text-align: center;
  font-size: 11pt; line-height: 22pt; margin-top: 0 }
.st { font-size: 11.5pt; line-height: 1.5; color: #262320; flex: 1 }
ul { margin: 0 0 11pt; padding-left: 18pt }
li { break-inside: avoid; font-size: 11.5pt; line-height: 1.5; color: #262320; margin: 0 0 6pt }
.tip { background: #eef3ef; border-left: 3pt solid #2b5d4c; padding: 9pt 13pt 2pt; margin: 8pt 0 14pt; break-inside: avoid }
.tip p { font-size: 11pt; line-height: 1.5; margin: 0 0 8pt; color: #262320 }
.chk { display: flex; gap: 11pt; align-items: flex-start; font-size: 11.5pt; line-height: 1.5; padding: 7pt 0; border-bottom: 0.75pt solid #e3ddd1; break-inside: avoid }
.bx { flex: none; width: 14pt; height: 14pt; border: 1.25pt solid #2b5d4c; margin-top: 3pt }
"""

FILES = [('how-it-works', '1 How it works'), ('prompts', '2 Prompts'), ('steps', '3 Steps'),
]
FOOTS = {}

def main():
    out = HERE / 'pdf'; (out / 'preview').mkdir(parents=True, exist_ok=True)
    mk = lambda F: (f'<div style="width:100%;font-family:Liberation Serif,serif;font-size:9pt;color:#9c9589;padding:0 0.95in;'
            f'display:flex;justify-content:space-between"><span>{F}</span><span class="pageNumber"></span></div>')
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=BROWSER)
        for fn, name in FILES:
            body = render((HERE / f'{fn}.md').read_text())
            doc = f'<!doctype html><html><head><meta charset="utf-8"><title>{name}</title><style>{CSS}</style></head><body>{body}</body></html>'
            pg = br.new_page(); pg.set_content(doc)
            pg.pdf(path=str(out / f'{name}.pdf'), width='8.5in', height='11in', print_background=True,
                   display_header_footer=True, header_template='<div></div>', footer_template=mk(FOOTS.get(fn, FOOT)),
                   margin=dict(top='0.85in', bottom='0.95in', left='0.95in', right='0.95in'))
    import fitz
    for fn, name in FILES:
        d = fitz.open(out / f'{name}.pdf'); print(name, len(d), 'pages')
        for n, page in enumerate(d, 1):
            page.get_pixmap(dpi=80).save(out / 'preview' / f'{fn}-{n:02d}.png')
main()
