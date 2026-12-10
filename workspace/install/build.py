"""Build 'The 4 Installs' PDF in the house style (copy of workspace/limit/build.py). python3 build.py"""
import html, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
BROWSER = open(HERE.parent / 'remotion' / '.browser').read().strip()
E = html.escape

def src(*links):
    return '<div class="src">Sources: ' + ' &nbsp;·&nbsp; '.join(f'<a href="{u}">{E(u.replace("https://",""))}</a>' for u in links) + '</div>'
def sec(n, title): return f'<h2><i>{n}</i>{E(title)}</h2>'
def p(t, cls='body'): return f'<p class="{cls}">{t}</p>'
def code(t): return f'<pre class="code">{E(t)}</pre>'
def label(t): return f'<div class="lab">{E(t)}</div>'
def h4(t): return f'<div class="h4">{E(t)}</div>'
def step(n, t): return f'<div class="step"><span class="sn">{n}</span><div class="st">{t}</div></div>'
def ul(items): return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

CHECKED = 'Checked 10 Dec 2026. Tools change: check each link before you install.'

PROMPT = """I want to set up three tools on this computer. Go one step at a time. Show me each command before you run it, and stop and tell me if a step fails.

1. Check that Node and npx are installed (node -v and npx -v). If not, tell me how to install Node and stop.
2. Install find-skills: npx skills add https://github.com/vercel-labs/skills --skill find-skills
3. Install Caveman, skill only (no plugin, no hooks): npx skills add JuliusBrussee/caveman -g
4. Install Composio: curl -fsSL https://composio.dev/install | sh
   Then run: composio login
   Tell me when I need to sign in in my browser and wait for me.
5. Tell me what installed and what did not. Do not install anything else."""

pages = []
cover = ('<div class="page cover"><div class=kicker>THE EXACT METHOD &nbsp;·&nbsp; FREE GUIDE</div><div class=rule></div>'
         '<h1>The 4 Installs</h1><div class=sub>Composio, Claude in Chrome, find-skills and Caveman: what each does, what it costs, how to set it up</div>'
         f'<div class=fill>{CHECKED} Each section links its source.</div></div>')

# ---- p2: 01
pages.append(
 sec('01', 'What these are') +
 p(CHECKED, 'note') +
 p('You do not need to code for any of this. Three kinds of add-on come up, and each one is a different way to give Claude more reach.') +
 '<table class="kinds"><tr><th>Kind</th><th>In one line</th><th>Our tool</th></tr>'
 '<tr><td><b>Connector</b> (an MCP server)</td><td>A plug that lets Claude use another app for you.</td><td>Composio</td></tr>'
 '<tr><td><b>Extension</b></td><td>An add-on for your web browser. Claude works on the pages you have open.</td><td>Claude in Chrome</td></tr>'
 '<tr><td><b>Skill</b></td><td>A folder of written instructions that Claude loads when it fits the job.</td><td>find-skills, Caveman</td></tr></table>' +
 h4('Which Claude app each one works in') +
 '<table class="apps"><tr><th>Tool</th><th>Claude desktop app</th><th>Claude Code</th></tr>'
 '<tr><td>Composio</td><td>Yes, as a custom connector</td><td>Yes, install script</td></tr>'
 '<tr><td>Claude in Chrome</td><td>Yes, turn it on in Connectors</td><td>Yes, works together</td></tr>'
 '<tr><td>find-skills</td><td>Not by this route</td><td>Yes, needs Node</td></tr>'
 '<tr><td>Caveman</td><td>Plugin route, "not tested end to end" per its README</td><td>Yes, needs Node</td></tr></table>' +
 p('Claude Code is Anthropic\'s coding tool, run from a terminal window. The prompt in section 06 does the Claude Code part for you. Composio\'s own docs do not cover claude.ai in the browser, so this guide does not either.') +
 p('Costs, short version: Composio has a free plan. Claude in Chrome needs a paid Claude plan. find-skills and Caveman are free. So "all four are free" is <b>not</b> true.') +
 src('https://docs.composio.dev/docs/composio-connect.md', 'https://support.claude.com/en/articles/12012173', 'https://skills.sh/vercel-labs/skills/find-skills', 'https://github.com/JuliusBrussee/caveman'))

# ---- p3: 02 Composio
pages.append(
 sec('02', 'Composio: Claude can use your apps') +
 h4('What it does') +
 p('Composio\'s README says it gives agents "1000+ pre-authenticated toolkits" so they can turn intent into action. You connect an app once, then Claude can use it for you. We say "over a thousand" because Composio\'s own pages give different counts.') +
 h4('What it costs') +
 p('Free plan: $0, no card, 10,000 tool calls a month, $2 one-time credits (composio.dev/pricing, checked 10 Dec). Plans change, so look first.') +
 h4('Set up in the Claude desktop app') +
 step('1', 'In the message box, click <b>+</b>, then <b>Connectors</b>, then <b>Add connector</b>, then <b>Add custom connector</b>.') +
 step('2', 'Name it <code>Composio</code>. For the URL paste <code>https://connect.composio.dev/mcp</code>. Click <b>Add</b>.') +
 step('3', 'A browser window opens. Sign in to Composio there. No API key needed.') +
 p('<b>Set up in Claude Code:</b> Composio\'s docs say to run <code>curl -fsSL https://composio.dev/install | sh</code>, then <code>composio login</code>. Section 06 does it for you.') +
 h4('How we use it') +
 p('Every day: send email through Gmail, pull our Instagram Reel stats, and manage our Gumroad products, all from one chat.') +
 h4('Watch out') +
 ul(['<b>It acts as you.</b> It works inside the accounts you connect, so it can really send that email. Connect only the apps you need, and ask Claude to show you a message before it sends (our habit, not a setting).',
     'Claude Code\'s docs: only connect servers you trust. Servers that fetch outside content can expose you to prompt injection (hidden instructions in text Claude reads).',
     'The Claude Code install line runs a script from the internet. Read it first if you want to know what it does.']) +
 src('https://github.com/ComposioHQ/composio', 'https://docs.composio.dev/docs/composio-connect.md', 'https://composio.dev/pricing', 'https://code.claude.com/docs/en/mcp'))

# ---- p4: 03 Chrome
pages.append(
 sec('03', 'Claude in Chrome: Claude works in your browser') +
 h4('What it does') +
 p('Anthropic\'s page says Claude "reads the page you\'re signed in to, then clicks, types, and fills forms while you decide what happens next". It works on the web pages you have open.') +
 h4('What it costs') +
 p('It is <b>not free</b>. It is "available on all paid plans": Pro, Max, Ultra, Team and Enterprise. It works in <b>Google Chrome only</b>, not other Chromium browsers and not on mobile.') +
 h4('Set up') +
 step('1', 'Go to <code>claude.com/chrome</code> and click <b>Add to Chrome</b>. This opens the Chrome Web Store.') +
 step('2', 'Add the extension, then sign in with your Claude account.') +
 step('3', 'Pin it (the puzzle-piece icon in Chrome, then the pin) and grant the permissions it asks for.') +
 step('4', 'In the Claude desktop app: Settings, Customize, Connectors. In a chat it is off by default, so switch it on for each conversation. Keep the desktop app open for tasks that use local files.') +
 p('Claude Code and the extension work together, but you install the extension yourself. See section 06.') +
 h4('How we use it') +
 p('It posts our replies on Skool and downloads files from Gemini, clicking through pages we are already signed in to.') +
 h4('Watch out') +
 ul(['<b>Pages can hide instructions meant to redirect Claude.</b> Anthropic says its protections "aren\'t foolproof", and Claude can get things wrong.',
     'Avoid banking, health records, passwords and anything with a financial transaction.',
     'It asks before sensitive actions such as purchases. Read the question before you say yes.']) +
 src('https://claude.com/chrome', 'https://support.claude.com/en/articles/12012173'))

# ---- p5: 04 find-skills
pages.append(
 sec('04', 'find-skills: Claude finds more skills for you') +
 h4('What it does') +
 p('find-skills "helps users discover and install agent skills" when you ask things like "how do I do X" or "find a skill for X". You tell Claude what you want to do. It searches the open skills catalog (skills.sh) and offers what it finds. It installs a skill when you say yes.') +
 h4('What it costs') +
 p('Free. It is open source under the MIT licence. You need Node (it runs through <code>npx</code>).') +
 h4('Set up in Claude Code') +
 step('1', 'Open a terminal and start Claude Code, or just paste the section 06 prompt.') +
 step('2', 'Run this once:') +
 label('Run in your terminal') +
 code('npx skills add https://github.com/vercel-labs/skills --skill find-skills') +
 step('3', 'Start a new Claude Code session and ask: <b>find a skill for [what you want to do]</b>. Behind the scenes it runs <code>npx skills find</code> to search and <code>npx skills add</code> to install.') +
 h4('How we use it') +
 p('On 7 Dec we asked it for skills for our community work. It found and installed 9: replica, skool-money-model-strategist, find-first-customers, trend-discovery, trend-radar, daily-ai-news, how-to-guide, github-trending and hackernews. We made it show us the options before each install.') +
 h4('Watch out') +
 ul(['<b>Skills are not vetted.</b> The skills.sh docs say they "aren\'t guaranteed to be safe or high quality, so review them before installing". A skill is instructions Claude will follow, so read what you are adding.',
     'Check the source repo and what the skill tells Claude to do before you say yes.',
     'This route is for Claude Code (terminal). In the Claude desktop app and claude.ai, skills only work if you upload them there.']) +
 src('https://skills.sh/vercel-labs/skills/find-skills', 'https://github.com/vercel-labs/skills'))

# ---- p6: 05 Caveman
pages.append(
 sec('05', 'Caveman: Claude answers in short sentences') +
 h4('What it does') +
 p('The project describes itself as a skill and local proxy for coding agents: "shorter answers, smaller tool output, every original recoverable." The skill alone makes Claude talk in short, plain sentences with the filler cut out.') +
 h4('What it costs') +
 p('Free and open source (Apache-2.0). Needs Node for the install.') +
 h4('Set up in Claude Code (skill only)') +
 label('Run in your terminal') +
 code('npx skills add JuliusBrussee/caveman -g') +
 p('Then start a new session and type <code>/caveman</code>. Say "stop caveman" or "normal mode" to turn it off. The README also lists a plugin route and a full installer (<code>npx @caveman-ai/cli@latest</code>, Node 22.13 or newer). Those run scripts and hooks on your computer, so we use the skill only.', 'body') +
 h4('How we use it') +
 p('Caveman is in our setup, so Claude answers us short and we read less filler.') +
 h4('The honest savings note') +
 ul(['The short voice alone is about <b>3% shorter</b> than just telling Claude "Answer concisely" (the README, 10 tests). The rules also cost about 1,160 input tokens. So do not expect it to stretch your plan much.',
     'The big number in the README, "42.9% cheaper whole Claude Code sessions" (32 tasks, Sonnet 5.5), comes from trimming long tool output. That needs more than the skill alone, and it is measured in <b>API cost, not your plan limit</b>. We use the skill only, so we do not claim it.',
     'If you pay per request (for example GitHub Copilot), shorter answers save nothing.']) +
 h4('Watch out') +
 p('Short answers can drop detail. Say "normal mode" when you want the full explanation.') +
 src('https://github.com/JuliusBrussee/caveman'))

# ---- p7: 06
pages.append(
 sec('06', 'Set up three of the four with one prompt') +
 p('This prompt installs Composio, find-skills and Caveman. It does <b>not</b> install Claude in Chrome (see below), and you still sign in to Composio yourself once.') +
 label('Paste this into Claude Code') +
 code(PROMPT) +
 p('Claude Code asks permission before each command, so read each one. At <code>composio login</code>, sign in in the browser, then tell Claude you are done. Start a new session afterwards so the skills load.') +
 h4('Add Claude in Chrome yourself') +
 step('1', 'Make sure you are on a paid Claude plan (Pro, Max, Ultra, Team or Enterprise), and use Google Chrome.') +
 step('2', 'Go to <code>claude.com/chrome</code>, click <b>Add to Chrome</b>, and add it in the Chrome Web Store.') +
 step('3', 'Sign in with your Claude account, pin the extension, grant the permissions, and turn it on in your chat (off by default).') +
 p('<b>Check it worked:</b> ask Claude which apps it can reach through Composio; ask "find a skill for [a job you do]"; type <code>/caveman</code> and ask a question.') +
 src('https://docs.composio.dev/docs/composio-connect.md', 'https://skills.sh/vercel-labs/skills/find-skills', 'https://github.com/JuliusBrussee/caveman', 'https://claude.com/chrome'))

# ---- p8: Lab
pages.append(
 '<h2>Want more? The Exact Lab</h2>' +
 p('The Exact Lab is my community on Skool. Every week it gets one new AI setup that I run myself first, written up step by step so you can copy it.') +
 ul(['A new tested AI setup every week: prompts, Claude skills and how-tos',
     'Every drop is run on a real task first, with the steps written out',
     'Free to join. The full drops are in the paid part: $7 a month for founding members until 20 Dec 2026, and you keep that price as long as you stay. After that it is $12 a month.']) +
 '<div class="linkbox"><div class="lb1">Join The Exact Lab here</div><div class="lb2"><a href="https://www.skool.com/the-exact-lab-8575/about">https://www.skool.com/the-exact-lab-8575/about</a></div></div>' +
 p('Questions about this guide? DM @theexactmethod on Instagram.'))

CSS = open(HERE.parent / 'limit' / 'build.py').read().split('CSS = """')[1].split('"""')[0]
CSS += """
p.note { font-style: italic; color: #8a8379; font-size: 10.5pt; margin: -8pt 0 12pt }
table.kinds td, table.apps td { font-size: 11pt; vertical-align: top }
table.kinds th, table.apps th { text-align: left !important; width: auto !important }
table.kinds td:nth-child(n), table.apps td:nth-child(n) { text-align: left; width: auto }
table.kinds td:first-child { width: 120pt }
table.apps td:first-child { width: 110pt }
pre.code { font-size: 10pt }
.linkbox { margin: 18pt 0 16pt; padding: 16pt 18pt; border: 1.25pt solid #2b5d4c; background: #f1ede3 }
.lb1 { font-size: 10pt; letter-spacing: 1pt; color: #2b5d4c; text-transform: uppercase; margin-bottom: 6pt }
.lb2 { font-size: 13pt } .lb2 a { color: #1b1916; text-decoration: none }
.h4 { margin: 11pt 0 5pt }
"""

def build():
    out = [cover]
    for i, body in enumerate(pages, start=2):
        out.append(f'<div class=page><div class=inner>{body}</div>'
                   f'<div class=foot><span>The Exact Method · theexactmethod.com</span><span>{i}</span></div></div>')
    doc = (f'<!doctype html><html><head><meta charset="utf-8"><title>The 4 Installs</title><style>{CSS}</style></head>'
           f'<body>{"".join(out)}</body></html>')
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=BROWSER)
        pg = br.new_page()
        pg.set_content(doc)
        ov = pg.eval_on_selector_all('.page .inner', 'els => els.map(e => e.getBoundingClientRect().bottom * 0.75 - e.parentElement.getBoundingClientRect().top * 0.75)')
        print('content bottoms (pt, must be < 720):', [round(x) for x in ov])
        pg.pdf(path=str(HERE / 'The-4-Installs.pdf'), width='8.5in', height='11in', print_background=True)
        br.close()
    print('pages:', len(out))

if __name__ == '__main__':
    build()
