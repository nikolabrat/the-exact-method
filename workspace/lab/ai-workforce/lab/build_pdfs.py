"""Build the 3 AI Workforce PDFs (house style of The Limit Fix). python3 build_pdfs.py"""
import html, pathlib, re
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
ROOT = pathlib.Path('/home/claude/the-exact-method')
BROWSER = open(ROOT / 'workspace' / 'remotion' / '.browser').read().strip()
FOOT = 'The Exact Lab · AI Workforce'

def E(t): return html.escape(t, quote=False)
def sec(n, title): return f'<h2>{f"<i>{n}</i>" if n else ""}{E(title)}</h2>'

TOOLS = r'trash_message|trash_thread|delete_draft|delete_label|create_event|update_event|delete_event|respond_to_event'
PHRASES = (r"(?<=Type: )[^\n]*?(?=\.$)|Run my morning standup|Update my business details|"
           r"I'm away until Mon 4 Jan\.|Set up my scheduled tasks|Run my weekly ops review|ok all|ok except 3|" + TOOLS)

def inline(t, codeify=False):
    if not codeify: return E(t)
    out, pos = [], 0
    for m in re.finditer(PHRASES, t):
        out.append(E(t[pos:m.start()])); out.append(f'<code>{E(m.group(0))}</code>'); pos = m.end()
    out.append(E(t[pos:]))
    return ''.join(out)

def parse(path):
    title = sub = None; secs = []
    for ln in path.read_text(encoding='utf-8').splitlines():
        if not ln.strip(): continue
        if ln.startswith('## '):
            m = re.match(r'## (?:(\d+) )?(.*)', ln); secs.append([m.group(1) or '', m.group(2), []])
        elif ln.startswith('# '): title = ln[2:]
        elif secs: secs[-1][2].append(ln)
        elif sub is None: sub = ln
    return title, sub, secs

def render_section(n, name, lines, mode):
    code_inline = mode == 'steps'
    h = [sec(n, name)]; i = 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('- '):
            items = []
            while i < len(lines) and lines[i].startswith('- '): items.append(lines[i][2:]); i += 1
            h.append('<ul>' + ''.join(f'<li>{inline(x, code_inline)}</li>' for x in items) + '</ul>')
        elif re.match(r'\d+\. ', ln):
            h.append('<div class="steps">')
            while i < len(lines) and re.match(r'\d+\. ', lines[i]):
                k, t = lines[i].split('. ', 1)
                h.append(f'<div class="step"><span class="sn">{k}</span><div class="st">{inline(t, code_inline)}</div></div>'); i += 1
            h.append('</div>')
        else:
            # prompt line: keep with the explanation bullets under it
            if mode == 'prompts':
                grp = [f'<pre class="code">{E(ln)}</pre>']; i += 1
                if i < len(lines) and lines[i].startswith('- '):
                    items = []
                    while i < len(lines) and lines[i].startswith('- '): items.append(lines[i][2:]); i += 1
                    grp.append('<ul>' + ''.join(f'<li>{E(x)}</li>' for x in items) + '</ul>')
                h.append('<div class="grp">' + ''.join(grp) + '</div>')
            else:
                lead = ' lead' if i + 1 < len(lines) and (lines[i+1].startswith('- ') or re.match(r'\d+\. ', lines[i+1])) else ''
                h.append(f'<p class="body{lead}">{inline(ln, code_inline)}</p>'); i += 1
    return f'<section>{"".join(h)}</section>'

CSS = """
@page { size: 612pt 792pt; margin: 61.5pt 68.25pt 84pt 68.25pt; background: #fbf8f3 }
@page cover { margin: 0; background: #fbf8f3 }
* { box-sizing: border-box }
html, body { margin: 0; background: #fbf8f3 }
body { font-family: 'Liberation Serif', serif; color: #1b1916; }
p.lead { break-after: avoid }
.steps { break-inside: avoid }
section { margin: 0 0 9pt; break-inside: avoid }
h2 { font-weight: normal; font-size: 19pt; margin: 0 0 12pt; line-height: 1.25; break-after: avoid }
h2 i { color: #2b5d4c; margin-right: 8pt }
p.body { font-size: 11.8pt; line-height: 1.55; color: #262320; margin: 0 0 11pt; orphans: 3; widows: 3 }
code { font-family: 'Liberation Mono', monospace; font-size: 11pt; background: #f1ede3; padding: 0 2pt }
pre.code { font-family: 'Liberation Mono', monospace; font-size: 12pt; line-height: 1.5; background: #f1ede3;
           border: 0.75pt solid #e3ddd1; padding: 11pt 14pt; margin: 0 0 9pt; white-space: pre-wrap; color: #1b1916; break-inside: avoid }
.grp { break-inside: avoid; margin: 0 0 6pt }
.step { display: flex; gap: 10pt; margin: 0 0 10pt; break-inside: avoid }
.sn { flex: none; width: 20pt; height: 20pt; border-radius: 10pt; background: #2b5d4c; color: #fbf8f3; text-align: center;
      font-size: 11pt; line-height: 20pt; margin-top: 1pt }
.st { font-size: 11.8pt; line-height: 1.55; color: #262320 }
ul { break-inside: avoid; margin: 0 0 11pt; padding-left: 18pt }
li { font-size: 11.8pt; line-height: 1.5; color: #262320; margin: 0 0 6pt; break-inside: avoid }
.cover { page: cover; width: 612pt; height: 792pt; position: relative; break-after: page; overflow: hidden; background: #fbf8f3 }
.cover .kicker { position: absolute; left: 68.25pt; top: 236pt; font-size: 10.5pt; letter-spacing: 2pt; color: #5c7265 }
.cover .rule { position: absolute; left: 68.25pt; top: 288pt; width: 22pt; border-top: 2pt solid #2b5d4c }
.cover h1 { position: absolute; left: 68.25pt; top: 300pt; margin: 0; font-weight: normal; font-size: 44pt; line-height: 1.12; width: 440pt }
.cover .sub { position: absolute; left: 68.25pt; top: 440pt; width: 380pt; font-style: italic; font-size: 16pt; line-height: 1.5; color: #3f3b36 }
"""

FOOTER = ('<div style="width:100%;font-family:\'Liberation Serif\',serif;font-size:9pt;color:#9c9589;padding:0 68.25pt;'
          'display:flex;justify-content:space-between"><span style="border-top:0.75pt solid #e3ddd1;padding-top:8pt;width:100%;display:flex;justify-content:space-between">'
          f'<span>{FOOT}</span><span class="pageNumber"></span></span></div>')

JOBS = [('how-it-works', '1 How it works', 'how'), ('steps', '3 Steps', 'steps'), ('prompts', '2 Prompts', 'prompts')]

def build():
    (HERE / 'files').mkdir(exist_ok=True)
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=BROWSER)
        for stem, out, mode in JOBS:
            title, sub, secs = parse(HERE / 'pdf-src' / f'{stem}.md')
            cover = (f'<div class="cover"><div class=kicker>{E(FOOT.upper())}</div><div class=rule></div>'
                     f'<h1>{E(title)}</h1><div class=sub>{E(sub)}</div></div>')
            body = ''.join(render_section(n, t, ls, mode) for n, t, ls in secs)
            doc = f'<!doctype html><html><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}</style></head><body>{cover}{body}</body></html>'
            pg = br.new_page(); pg.set_content(doc)
            path = HERE / 'files' / f'{out}.pdf'
            pg.pdf(path=str(path), prefer_css_page_size=True, print_background=True,
                   display_header_footer=True, header_template='<div></div>', footer_template=FOOTER)
            pg.close(); print(out, path)
        br.close()

if __name__ == '__main__':
    build()
