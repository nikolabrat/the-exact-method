"""Build 'The Limit Fix' PDF in the house style of the 20-prompt pack. python3 build.py"""
import html, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
BROWSER = open(HERE.parent / 'remotion' / '.browser').read().strip()
E = html.escape

def src(*links):
    return '<div class="src">Sources: ' + ' &nbsp;·&nbsp; '.join(f'<a href="{u}">{E(u.replace("https://",""))}</a>' for u in links) + '</div>'

def sec(n, title):
    return f'<h2><i>{n}</i>{E(title)}</h2>'

def p(t, cls='body'): return f'<p class="{cls}">{t}</p>'
def code(t): return f'<pre class="code">{E(t)}</pre>'
def label(t): return f'<div class="lab">{E(t)}</div>'
def step(n, t): return f'<div class="step"><span class="sn">{n}</span><div class="st">{t}</div></div>'
def ul(items): return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

SUBAGENT = """---
name: chore-helper
description: Finds files, searches the codebase and reads long logs or command output, then reports a short summary. Use for any small search or read-only chore.
tools: Read, Grep, Glob
model: haiku
---

You do small, read-only chores. Find files, search code, and read logs or long output.

Report back:
- the file paths and line numbers that matter
- a summary in 10 lines or fewer

Never edit or create files. If the question needs a decision or a design, say so and stop."""

EXPLORE = """---
name: Explore
description: Fast agent for searching and analyzing codebases. Use for file discovery and code search.
tools: Read, Grep, Glob, Bash
model: haiku
---

Search the codebase and report what you find. Do not edit files."""

CLAUDEMD = ("Send file searches and log reading to the chore-helper subagent. "
            "Do the main work yourself.")

pages = []

# ---- cover
cover = ('<div class="page cover"><div class=kicker>THE EXACT METHOD &nbsp;·&nbsp; FREE GUIDE</div><div class=rule></div>'
         '<h1>The Limit Fix</h1><div class=sub>Make your Claude Code plan last longer: give the chores to Haiku</div>'
         '<div class=fill>Checked against Anthropic\'s own docs on 3 Dec 2026. Commands and settings can change, so each section links its source.</div></div>')

# ---- p2: 01 + 02
pages.append(
 sec('01', 'Why your limit runs out') +
 p('Claude Code starts on <b>Opus 5.5</b> on Pro, Max, Ultra, Team and Enterprise plans. Anthropic\'s support article adds that your default "depends on how you signed in and on your organization\'s settings". Type <code>/model</code> to see which one you have.') +
 p('Anthropic says Opus "uses meaningfully more of your quota", and that "Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku." The order is clear: Opus fastest, then Sonnet, then Haiku. Anthropic does not publish an exact multiplier for plans, so this guide does not make one up.') +
 p('Here is the catch. Small jobs run on the same model as your hardest problems. Renaming a file, searching files and reading logs all go to Opus unless you send them somewhere else. Even the built-in Explore helper, which searches your code, uses your main model. On a subscription that means Opus.') +
 p('On Max, the weekly limit applies across all models, so the fix is to spend less on the small stuff before you hit it.') +
 src('https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code',
     'https://code.claude.com/docs/en/model-config',
     'https://code.claude.com/docs/en/sub-agents') +
 '<div class="gap"></div>' +
 sec('02', 'Check where it goes') +
 p('Run <code>/usage</code>. The command <code>/cost</code> is an alias for it. On Pro, Max, Ultra, Team and Enterprise you see:') +
 ul(['plan usage bars and activity stats',
     'a breakdown of what counts against your limits: skills, subagents, plugins and MCP servers, each as a % share',
     'recommendations, with a switch between the last 24 hours and 7 days (press <code>d</code> or <code>w</code>)']) +
 p('Two details. The numbers come from local history on this machine, so other devices and claude.ai are not included. And the "Session" cost line is aimed at API users, so it does not describe your subscription bill. Write down your numbers now; you will compare them at the end.') +
 src('https://code.claude.com/docs/en/costs', 'https://code.claude.com/docs/en/commands'))

# ---- p3: 03 setup (own page)
pages.append(
 sec('03', 'The setup: hand the chores to Haiku') +
 p('A subagent is a helper with its own instructions. You can set which model it uses. We make one that runs on Haiku and give it the search and read jobs.') +
 step('1', 'Pick where it lives. <code>.claude/agents/</code> in your project covers that project. <code>~/.claude/agents/</code> covers all your projects. If two files share a name, the project one wins.') +
 step('2', 'Create a file called <code>chore-helper.md</code> in that folder and paste this in. Only <code>name</code> and <code>description</code> are required. <code>model: haiku</code> is the line that matters.') +
 label('Paste into .claude/agents/chore-helper.md') +
 code(SUBAGENT) +
 step('3', 'Claude Code watches these folders, so a new file is usually picked up within a few seconds. If Claude can\'t find it, restart Claude Code.') +
 src('https://code.claude.com/docs/en/sub-agents', 'https://code.claude.com/docs/en/costs'))

# ---- p4: 03 continued
pages.append(
 '<h3 class="cont"><i>03</i>The setup, continued</h3>' +
 step('4', '<b>Optional: make the built-in Explore run on Haiku.</b> The docs say a subagent you name <code>Explore</code> overrides the built-in one and keeps its own <code>model</code> field, "so define one with <code>model: haiku</code>". Save this as <code>.claude/agents/Explore.md</code> (or <code>~/.claude/agents/Explore.md</code>). The tools line is our choice.') +
 label('Paste into .claude/agents/Explore.md') +
 code(EXPLORE) +
 step('5', '<b>Tell Claude to use the helper.</b> Claude decides when to hand work over, based on the helper\'s <code>description</code>. Adding one line to your <code>CLAUDE.md</code> file nudges it. This line is our suggestion, not an official feature.') +
 label('Add to CLAUDE.md in your project') +
 code(CLAUDEMD) +
 '<div class="h4">What to expect</div>' +
 ul(['Haiku is the smallest model. Keep it on chores: finding, reading, summarising. Keep design and hard debugging on your main model.',
     'The helper\'s requests still draw on your usage. Anthropic\'s cost page says so. You are choosing a smaller model, not making them free.',
     'Verbose output, like logs and test runs, stays in the helper\'s own context. Only a summary comes back to your main chat.']) +
 src('https://code.claude.com/docs/en/sub-agents', 'https://code.claude.com/docs/en/costs'))

# ---- p5: 04 advisor
pages.append(
 sec('04', 'Second option: Sonnet as your main model, Opus as advisor') +
 p('Instead of Opus doing everything, Sonnet does the routine work and "consults a second, typically stronger model at key moments". The advisor sees the full conversation. Claude decides when to call it.') +
 label('Type in Claude Code') +
 code('/model sonnet\n/advisor opus') +
 p('Claude Code confirms with "Advisor set to" and the model name. <code>/advisor</code> with no name opens a picker. <code>/advisor off</code> turns it off. Two other ways to set it:') +
 ul(['in settings: <code>{"advisorModel": "opus"}</code>',
     'for one session only: <code>claude --advisor opus</code>']) +
 '<div class="h4">Know before you use it</div>' +
 ul(['<b>Experimental.</b> Anthropic says behavior, pricing and availability may change.',
     '<b>It still counts.</b> On subscription plans, "advisor usage counts toward your plan\'s usage limits". Each call reads your conversation at the advisor model\'s rate. Anthropic says this typically costs less than running the stronger model throughout, but gives no number. We did not measure it.',
     '<b>Pairing rule.</b> The advisor must rank at or above your main model. With Sonnet 5.5 as main, the accepted advisors are Fable, Opus 5 or later, and Sonnet 5.5.',
     '<b>Versions.</b> <code>/advisor</code> in non-interactive mode, the Agent SDK, the desktop app and Remote Control needs Claude Code v2.1.260 or later. Haiku 5.5 as main or advisor needs v2.1.293 or later. AWS and Google-managed providers need v2.1.300 or later.',
     '<b>Providers.</b> It works with the Anthropic API, Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed). It is not available on Amazon Bedrock, Google Cloud\'s Agent Platform or Microsoft Foundry. It is open to subscription and API-billed accounts.',
     'Fable as advisor needs Fable access and, on some plans, your consent to bill it to usage credits.']) +
 src('https://code.claude.com/docs/en/advisor'))

# ---- p6: 05 + 06
pages.append(
 sec('05', 'Third option: Opus plans, Sonnet builds') +
 label('Type in Claude Code') +
 code('/model opusplan') +
 p('<code>opusplan</code> uses Opus in plan mode, then switches to Sonnet for execution. Press <b>Shift+Tab</b> to cycle to plan mode. You get Opus thinking for the plan, and Sonnet\'s lower use for the typing. Anthropic lists no version requirement for <code>opusplan</code> itself.') +
 src('https://code.claude.com/docs/en/model-config', 'https://code.claude.com/docs/en/costs') +
 '<div class="gap"></div>' +
 sec('06', 'The fine print') +
 p('These are <b>API prices</b>, per million tokens. Your Pro or Max plan has limits, not a per-token bill, and Anthropic does not publish exact per-model rates for those limits. Use the table to compare models, not to predict your plan.') +
 '<table><tr><th>Model</th><th>Input</th><th>Output</th></tr>'
 '<tr><td>Haiku 5.5, prompt up to 100,000 tokens</td><td>$0.10</td><td>$0.50</td></tr>'
 '<tr><td>Haiku 5.5, prompt over 100,000 tokens</td><td>$0.50</td><td>$2.50</td></tr>'
 '<tr><td>Haiku 4.5</td><td>$1</td><td>$5</td></tr>'
 '<tr><td>Sonnet 5.5</td><td>$2</td><td>$10</td></tr>'
 '<tr><td>Opus 5.5</td><td>$4</td><td>$20</td></tr></table>' +
 p('Haiku 5.5 costs 90% less than Haiku 4.5, but <b>only for prompts up to 100,000 tokens</b>. A request over that pays the higher price, and the length counts everything sent, cache reads and writes included. Each request is priced on its own. Sonnet 5.5 and Opus 5.5 have no such surcharge.') +
 p('That is why chores suit Haiku. A search or a log read is a short prompt. A long, tangled coding session is not.') +
 src('https://platform.claude.com/docs/en/about-claude/pricing', 'https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code'))

# ---- p7: 07 checklist + closing note
CHECK = [
 'Run <code>/model</code> and note your default model.',
 'Run <code>/usage</code> and write down your numbers.',
 'Create <code>.claude/agents/chore-helper.md</code> with <code>model: haiku</code>.',
 'Optional: create <code>Explore.md</code> with <code>model: haiku</code>.',
 'Add the one line to <code>CLAUDE.md</code> that sends searches and log reading to the helper.',
 'For long jobs, try <code>/model sonnet</code> then <code>/advisor opus</code>, or <code>/model opusplan</code>.',
 'After a few days, run <code>/usage</code> again and look at the subagents share.']
pages.append(
 sec('07', 'One-page checklist') +
 ''.join(f'<div class="chk"><span class="bx"></span><div>{c}</div></div>' for c in CHECK) +
 src('https://code.claude.com/docs/en/sub-agents', 'https://code.claude.com/docs/en/costs', 'https://code.claude.com/docs/en/advisor') +
 '<div class="closing">' + p('The full method, The Exact Method, is at theexactmethod.com.') + '</div>')

CSS = """
@page { size: 612pt 792pt; margin: 0 }
* { box-sizing: border-box }
body { margin: 0; font-family: 'Liberation Serif', serif; color: #1b1916; }
.page { width: 612pt; height: 792pt; position: relative; background: #fbf8f3; page-break-after: always; overflow: hidden }
.inner { position: absolute; left: 68.25pt; right: 68.25pt; top: 61.5pt }
.foot { position: absolute; left: 68.25pt; right: 68.25pt; top: 731.25pt; border-top: 0.75pt solid #e3ddd1;
        padding-top: 11pt; font-size: 9pt; color: #9c9589; display: flex; justify-content: space-between }
h2 { font-weight: normal; font-size: 19pt; margin: 0 0 16pt; line-height: 1.25 }
h2 i, h3 i { color: #2b5d4c; margin-right: 8pt }
h3.cont { font-weight: normal; font-size: 14pt; margin: 0 0 14pt }
p.body { font-size: 11.8pt; line-height: 1.55; color: #262320; margin: 0 0 11pt }
code { font-family: 'Liberation Mono', monospace; font-size: 11pt; background: #f1ede3; padding: 0 2pt }
pre.code { font-family: 'Liberation Mono', monospace; font-size: 11pt; line-height: 1.5; background: #f1ede3;
           border: 0.75pt solid #e3ddd1; padding: 11pt 14pt; margin: 0 0 12pt; white-space: pre-wrap; color: #1b1916 }
.lab { font-size: 10pt; letter-spacing: 1pt; color: #2b5d4c; text-transform: uppercase; margin: 2pt 0 5pt }
.step { display: flex; gap: 10pt; margin: 0 0 10pt }
.sn { flex: none; width: 20pt; height: 20pt; border-radius: 10pt; background: #2b5d4c; color: #fbf8f3; text-align: center;
      font-size: 11pt; line-height: 20pt; margin-top: 1pt }
.st { font-size: 11.8pt; line-height: 1.55; color: #262320 }
.h4 { font-size: 13pt; color: #2b5d4c; margin: 14pt 0 7pt }
ul { margin: 0 0 11pt; padding-left: 18pt }
li { font-size: 11.8pt; line-height: 1.5; color: #262320; margin: 0 0 6pt }
.src { font-size: 8.5pt; line-height: 1.5; color: #8a8379; margin: 4pt 0 0; overflow-wrap: anywhere }
.src a { color: #8a8379; text-decoration: none }
.gap { height: 26pt }
table { border-collapse: collapse; width: 100%; margin: 0 0 12pt; font-size: 11.5pt }
th { text-align: left; font-weight: normal; font-style: italic; color: #5c564c; border-bottom: 1pt solid #2b5d4c; padding: 5pt 6pt }
td { padding: 6pt; border-bottom: 0.75pt solid #e3ddd1 }
td:nth-child(2), td:nth-child(3), th:nth-child(2), th:nth-child(3) { text-align: right; width: 70pt }
.chk { display: flex; gap: 12pt; align-items: flex-start; font-size: 12.5pt; line-height: 1.5; padding: 9pt 0; border-bottom: 0.75pt solid #e3ddd1 }
.bx { flex: none; width: 15pt; height: 15pt; border: 1.25pt solid #2b5d4c; margin-top: 3pt }
.closing { margin-top: 36pt; padding-top: 14pt; border-top: 2pt solid #2b5d4c; width: 100% }
.cover .kicker { position: absolute; left: 68.25pt; top: 236pt; font-size: 10.5pt; letter-spacing: 2pt; color: #5c7265 }
.cover .rule { position: absolute; left: 68.25pt; top: 288pt; width: 22pt; border-top: 2pt solid #2b5d4c }
.cover h1 { position: absolute; left: 68.25pt; top: 300pt; margin: 0; font-weight: normal; font-size: 44pt; line-height: 1.12; width: 400pt }
.cover .sub { position: absolute; left: 68.25pt; top: 372pt; width: 330pt; font-style: italic; font-size: 16pt; line-height: 1.5; color: #3f3b36 }
.cover .fill { position: absolute; left: 68.25pt; right: 68.25pt; top: 694pt; border-top: 0.75pt solid #e3ddd1; padding-top: 12pt;
               font-style: italic; font-size: 10pt; color: #8a8379 }
"""

def build():
    out = [cover]
    for i, body in enumerate(pages, start=2):
        out.append(f'<div class=page><div class=inner>{body}</div>'
                   f'<div class=foot><span>The Exact Method · theexactmethod.com</span><span>{i}</span></div></div>')
    doc = (f'<!doctype html><html><head><meta charset="utf-8"><title>The Limit Fix</title><style>{CSS}</style></head>'
           f'<body>{"".join(out)}</body></html>')
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=BROWSER)
        pg = br.new_page()
        pg.set_content(doc)
        ov = pg.eval_on_selector_all('.page .inner', 'els => els.map(e => e.getBoundingClientRect().bottom * 0.75 - e.parentElement.getBoundingClientRect().top * 0.75)')
        print('content bottoms (pt, must be < 720):', [round(x) for x in ov])
        pg.pdf(path=str(HERE / 'The-Limit-Fix.pdf'), width='8.5in', height='11in', print_background=True)
        br.close()
    print('pages:', len(out))

if __name__ == '__main__':
    build()
