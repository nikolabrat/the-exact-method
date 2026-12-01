"""Build '20 Zero-Ambiguity Prompts' PDF in the same design as the 10-prompt pack.
Blocks are measured in Chromium, packed into Letter pages, then printed. python3 build.py"""
import json, html, re, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
BROWSER = open(HERE.parent / 'remotion' / '.browser').read().strip()
old = json.load(open(HERE / 'p01_10.json'))

P10A = ('"Here\'s the job posting: [paste it in full]. Here\'s my current resume: [paste it]. Go through my existing '
        'bullet points one by one and tell me which are relevant to this posting and which are dead weight for this '
        'specific application. Don\'t suggest anything new yet."')
P10B = ('"Now list what the posting asks for that my resume doesn\'t address. Quote the line from the posting for '
        'each one, and don\'t write anything for me yet."')
N10A = ('Pair, part 1 of 2. Asking it to sort what you already have, rather than rewrite from scratch, keeps the '
        'result honest instead of inflated.')
N10B = ('Pair, part 2 of 2. Run this in the same conversation, right after part 1. Quoting the posting\'s own words '
        'makes each gap checkable.')

blocks = []  # (num, title, prompt, note)
for it in old:
    if it['n'] == '10':
        blocks.append(('10', it['title'], P10A, N10A))
        blocks.append(('', '', P10B, N10B))
    else:
        blocks.append((it['n'], it['title'], it['prompt'], it['note']))

NEW = [
 ('11', 'Editing a Photo Without Changing the Face',
  '"Edit the photo I\'ve attached. The one change: [what you want changed, e.g. swap the plain background for a sunlit café]. Keep the person exactly as they are: same face, features, expression, skin tone, hair, body shape and pose. Change only what I named and nothing else. If the change can\'t be made without altering the person, tell me instead of doing it."',
  'Image tools redraw the whole picture, so anything you don\'t protect gets reinterpreted. Naming what stays, and giving it a way out, is what stops it quietly inventing a new face. In our test, asked for a change that needed a new pose, it said so instead of redrawing the person.'),
 ('12', 'Turning a Phone Photo Into a Studio Product Shot',
  '"Here\'s a phone photo of my product: [attach it]. It\'s a [what the product is]. Turn it into a studio product shot: [background, e.g. a plain warm-white backdrop], soft even light from the front left, a gentle shadow under the product, the product centred and filling about two thirds of the frame. Keep the product exactly as it is: same shape, colours, label and text, nothing added or removed. If any label text would come out unreadable, keep it as it is in my photo."',
  'Label text is where image tools slip most. Saying what must not change, and what to do if it can\'t hold it, keeps the result usable as a real listing photo.'),
 ('13', 'Explaining Anything Like You\'re 10, Then Testing You',
  '"Explain [topic] to me as if I\'m 10 years old: short sentences, no jargon, and one everyday comparison I\'d already understand. Keep it under 200 words. Then ask me 3 questions, one at a time, waiting for my answer each time, to check I actually understood. If I get one wrong, explain only that part again, a different way."',
  'The questions are the part people skip. Repeating a simple explanation isn\'t the same as understanding it, and the quiz shows you exactly which part didn\'t land.'),
 ('14', 'Turning a Book or Long PDF Into a Mind Map and Flashcards',
  '"Here\'s [the book / document / notes]: [attach or paste it]. First, give me a mind map of its main ideas as an indented list: the central idea, then 4 to 6 branches, each with no more than 3 points. Use only what\'s in the text, and mark anything you\'re unsure is in it with (?) instead of filling it in. Then make 12 flashcards as a table with two columns, Question and Answer, each answer under 20 words."',
  'Attach the text. Given only a title, it works from memory and can confidently invent chapters. The (?) rule makes any guess visible instead of blending it in.'),
 ('15', 'Building a Working Mini-Tool in One Message',
  '"Build me a small working tool I can use right here in the chat: [what it does, e.g. a calculator that splits a restaurant bill, with tip, between any number of people]. Inputs: [list each one]. Output: [exactly what it should show]. One screen, no sign-up, nothing saved. Before you build it, list the inputs and the output back to me in one line each, then build it."',
  'The read-back line costs one second and catches a misread input before it\'s baked into the tool. Tested in Claude, which built the tool right inside the chat, working on the first try.'),
 ('16', 'A Landing Page That Doesn\'t Look Cheap',
  '"Build a one-page landing page for [product] for [who it\'s for], as a single HTML file. Sections in this order: a headline that states the result, three benefits with one line each, one example or piece of proof, then the price and one button that says [button text]. Style: [two or three words, e.g. calm, warm, editorial], one accent colour ([colour]), lots of white space, no stock photos, no emoji, no gradients. Use only the facts I gave you, and leave a [bracket] wherever a fact is missing instead of inventing one."',
  '"Expensive" mostly means fewer things: a fixed section order, one accent colour and a short ban list. The bracket rule stops it filling the gaps with made-up testimonials and numbers.'),
 ('17', 'Three Versions, Scored, and the Best One Merged',
  '"I need [what you\'re making, e.g. a tagline for my home bakery]. It has to: [2 or 3 things it must do]. Write 3 versions that take clearly different approaches. Score each one from 1 to 10 against each of those points, with one sentence of reason per score. Then write one merged version that keeps the strongest part of each, and say which part came from which version."',
  'Asking again and again gets you variations of the same first idea. Fixed points and scores make the choice visible, and you can argue with one score instead of starting over.'),
 ('18', 'The 10x Version of Your Goal, Then the First Step',
  '"My goal is [goal], and my current plan is [plan]. Describe what this would look like if it were 10 times bigger, in 5 bullet points. Then, for that 10x version, give me the smallest first step I could take this week with [the time and money I actually have]. Mark which parts of the 10x version are realistic for me now and which aren\'t yet."',
  'The big version is only useful if it comes back down to something you can do this week. The last line keeps the ambition honest.'),
 ('19', 'Pricing Your Product or Service',
  '"I sell [what you sell] to [who buys it]. My costs per [unit / hour / order] are [list them]. Similar offers I know of cost [what you\'ve seen, or that you don\'t know]. Before suggesting anything, ask me up to 3 questions about my customers and my goals, one at a time. Then give me three price options, low, middle and high, what each would mean for me, and the one thing to test first. Don\'t call any of them the right price; I\'ll make that call."',
  'Without your real costs it can only guess from averages. With them, every option shows what you\'d actually keep, and the last line keeps it a recommendation, not a verdict.'),
 ('20', 'Any Topic on One Page You\'ll Actually Keep',
  '"Make a one-page cheat sheet on [topic] for [who it\'s for, and how much they already know]. At most 6 sections, each with a short heading and no more than 4 lines. Only things they can act on or look up: no history, no introduction. End with the 3 most common mistakes. Lay it out as a single printable page that also reads well on a phone."',
  'The limits do the work. Six sections and four lines force it to choose what matters, which is the whole point of a cheat sheet.'),
]
blocks += NEW

INTRO = [
 "Every prompt in this pack is written the same way: with the decisions already made, so the AI isn't guessing at what you meant.",
 "You don't need to know why that works to use them. Copy the bracketed prompt, replace the bracketed parts with your own details, and send it exactly as written. Two of the twenty come as a pair, meant to be run back to back: #01 with #02, and #10 with a second prompt printed right under it. Their notes are marked \"Pair\", and the second prompt only works once you've run the first and have a real answer to feed into it.",
 "Two of them, #11 and #12, edit pictures, so they need an AI that can work with images. We tested those two in ChatGPT and the rest in Claude.",
 "One honest note: a template can only take you so far. It covers the shape of the problem, not your specific one, which is why some answers will still need a follow-up question or two of your own. That's normal, and it's also exactly the skill the full version of this method teaches: building a prompt like this from nothing, for a problem that isn't on this list. These twenty exist so you have something useful today, whether or not you ever go further than that.",
]
OUTRO = [
 "These twenty cover common ground. The moment your situation doesn't match one of them exactly (a different kind of project, a tool that isn't on this list, a question none of these twenty quite fit), you're back to writing your own prompt from nothing.",
 "That's the actual skill underneath all twenty of these: knowing how to build a prompt like this for a problem nobody wrote a template for, and knowing which tool to hand it to once it's built. That full method, including how to pick the right AI tool for a given task and how to chain more than one of them together on bigger projects, is what The Exact Method teaches in full.",
]

CSS = """
@page { size: 612pt 792pt; margin: 0 }
* { box-sizing: border-box }
body { margin: 0; font-family: 'Liberation Serif', serif; color: #1b1916; }
.page { width: 612pt; height: 792pt; position: relative; background: #fbf8f3; page-break-after: always; overflow: hidden }
.inner { position: absolute; left: 68.25pt; right: 68.25pt; top: 61.5pt }
.foot { position: absolute; left: 68.25pt; right: 68.25pt; top: 731.25pt; border-top: 0.75pt solid #e3ddd1;
        padding-top: 11pt; font-size: 9pt; color: #9c9589; display: flex; justify-content: space-between }
h2 { font-weight: normal; font-size: 19pt; margin: 0 0 18pt }
p.body { font-size: 11.8pt; line-height: 1.6; color: #262320; margin: 0 0 14pt }
.blk { padding-top: 22pt }
.blk.first { padding-top: 0 }
.blk h3 { font-weight: normal; font-size: 14pt; margin: 0 0 14pt }
.blk h3 i { color: #2b5d4c; margin-right: 6pt }
.box { background: #f1ede3; border: 0.75pt solid #e3ddd1; padding: 15pt 22pt; font-style: italic; font-size: 11.8pt; line-height: 1.6 }
.note { font-style: italic; font-size: 10.8pt; line-height: 1.7; color: #5c564c; margin-top: 10pt }
.cover .kicker { position: absolute; left: 68.25pt; top: 236pt; font-size: 10.5pt; letter-spacing: 2pt; color: #5c7265 }
.cover .rule { position: absolute; left: 68.25pt; top: 288pt; width: 22pt; border-top: 2pt solid #2b5d4c }
.cover h1 { position: absolute; left: 68.25pt; top: 300pt; margin: 0; font-weight: normal; font-size: 40pt; line-height: 1.12; width: 330pt }
.cover .sub { position: absolute; left: 68.25pt; top: 418pt; width: 300pt; font-style: italic; font-size: 16pt; line-height: 1.5; color: #3f3b36 }
.cover .fill { position: absolute; left: 68.25pt; right: 68.25pt; top: 694pt; border-top: 0.75pt solid #e3ddd1; padding-top: 12pt;
               font-style: italic; font-size: 9.5pt; color: #8a8379 }
"""

def blk_html(b, first=False):
    n, title, prompt, note = b
    h = f'<h3><i>{n}</i>{html.escape(title)}</h3>' if n else ''
    return (f'<div class="blk{" first" if first else ""}">{h}<div class="box">{html.escape(prompt)}</div>'
            f'<div class="note">{html.escape(note)}</div></div>')

AVAIL = 731.25 - 61.5 - 18  # content height in pt

def build():
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=BROWSER)
        pg = br.new_page()
        # measure each block (as non-first) and the intro
        meas = '<div id=m style="width:475.5pt">' + ''.join(
            f'<div class=mb>{blk_html(b)}</div>' for b in blocks) + \
            '<div class=mb><h2>Before You Start</h2>' + ''.join(f'<p class=body>{html.escape(x)}</p>' for x in INTRO) + '</div></div>'
        pg.set_content(f'<style>{CSS}</style>{meas}')
        hs = pg.eval_on_selector_all('.mb', 'els => els.map(e => e.getBoundingClientRect().height * 0.75)')
        bh, intro_h = hs[:-1], hs[-1]
        # pack: page 2 = intro + as many blocks as fit; keep pairs' part 2 allowed to start a page
        pages = []; cur = []; used = intro_h; intro_page = True
        for i, b in enumerate(blocks):
            h = bh[i] - (22 if (not cur and not intro_page) else 0)
            if used + h > AVAIL:
                pages.append((intro_page, cur)); cur = []; intro_page = False; used = 0; h = bh[i] - 22
            cur.append(b); used += h
        pages.append((intro_page, cur))
        out = ['<div class="page cover"><div class=kicker>THE EXACT METHOD &nbsp;·&nbsp; PROMPT PACK</div><div class=rule></div>'
               '<h1>20 Zero-Ambiguity Prompts</h1><div class=sub>Ready-to-run prompts for twenty things people ask AI for '
               'constantly, built so there\'s nothing left for it to guess.</div><div class=fill>Fill in the bracketed parts, '
               'copy the rest exactly, and run them in order where an order is given.</div></div>']
        pno = 2
        for intro, bl in pages:
            body = ''
            if intro:
                body += '<h2>Before You Start</h2>' + ''.join(f'<p class=body>{html.escape(x)}</p>' for x in INTRO)
            body += ''.join(blk_html(b, first=(j == 0 and not intro)) for j, b in enumerate(bl))
            out.append(f'<div class=page><div class=inner>{body}</div><div class=foot><span>The Exact Method</span><span>{pno}</span></div></div>')
            pno += 1
        out.append('<div class=page><div class=inner><h2>If You Want to Build These Yourself</h2>' +
                   ''.join(f'<p class=body>{html.escape(x)}</p>' for x in OUTRO) +
                   '<p class=body style="margin-top:22pt">Where to find the full guide: theexactmethod.com</p></div>'
                   f'<div class=foot><span>The Exact Method</span><span>{pno}</span></div></div>')
        pg.set_content(f'<!doctype html><html><head><title>20 Zero-Ambiguity Prompts</title><style>{CSS}</style></head><body>{"".join(out)}</body></html>')
        # overflow check
        ov = pg.eval_on_selector_all('.page .inner', 'els => els.map(e => e.getBoundingClientRect().bottom * 0.75 - e.parentElement.getBoundingClientRect().top * 0.75)')
        print('content bottoms (pt, must be < 720):', [round(x) for x in ov])
        pg.pdf(path=str(HERE / '4-20-Zero-Ambiguity-Prompts.pdf'), width='8.5in', height='11in', print_background=True)
        br.close()
        print('pages:', pno, [len(b) for _, b in pages])

if __name__ == '__main__':
    build()
