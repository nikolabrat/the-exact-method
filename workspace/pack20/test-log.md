# Test runs, 1 Dec 2026 (Claude Opus 5.5 Medium, claude.ai, user's account; ChatGPT for #11-#12)

## #13 PASS (topic: compound interest)
Snowball comparison, ~170 words, $100 at 10% worked example, then "Question 1 of 3" only. Wrong answer given on
purpose ("bank raised the rate") -> "Not quite. The rate stayed the same..." re-explained only that part with a
new comparison (teacher's bonus stickers) and a fresh check question. No change needed.

## #17 PASS (tagline, home bakery custom birthday cakes, Plovdiv; must: plain words, warm+local, <8 words)
A "Custom birthday cakes, home-baked in Plovdiv." 10/6/10 · B "Your birthday cake, from a Plovdiv kitchen." 7/9/10 ·
C "Seven hills, one perfect birthday cake." 5/8/10, each score with a reason. Merged: "Your custom birthday cake,
from Plovdiv's hills." with sources per part (A/B/C) + named what it dropped. No change needed.

## #18 PASS (goal: sell 10 copies of the $17 pack this month; plan: a Reel a day; 1 h/day, $0)
10x = 100 sales/month, 5 bullets each marked ✅ realistic now / ⏳ not yet (sales system ✅, more posts ⏳ partly,
other audiences ⏳, proof engine ⏳, numbers ✅). First step week: count free→paid rate, fix last page of free PDFs,
one follow-up email. Note: the account's memory was read (made it more specific); structure held regardless.

## #19 PASS (custom birthday cakes from home; costs 18+3 EUR + 4 h; local bakeries 45-70 EUR)
Asked exactly 3 questions, one at a time (goal / why parents pick you + current price / requests turned down).
Then a table: low 50 / middle 60 / high 75 EUR with kept per cake, per hour, per week, cakes needed to match
today (maths checked: 50-21=29, 29/4=7.25). What each means, one test (quote new price to new requests for 2
weeks, count yeses). Never called one "right". Added an unprompted trademark note on character cakes (useful).

## #20 PASS (Google Sheets formulas for a small online shop owner, never written a formula)
Claude built it as a Claude Doc (downloadable as PDF): "1. Write your first formula" (=, cell refs, drag the
fill handle, $F$1), "2. Add up your sales" (SUM/AVERAGE/MAX/MIN), COUNTIF/SUMIF, money maths (margin, VAT, IF),
XLOOKUP, then 3 common mistakes (incl. comma vs semicolon in European Sheets). 6 sections, <=4 lines each.

## #15 PASS (restaurant bill splitter: total, tip %, people -> tip, total, each rounded up to 0.50)
Read-back first ("Inputs: ... / Output: ..."), then a working calculator inline in the chat: bill 86.40, tip 10%,
4 people -> tip 8.64, total 95.04, each 24.00 (23.76 rounded up, checked), "4 x 24.00 = 96.00 collected, 0.96 more",
0/5/10/15/20% buttons, bad-entry messages. Note for the PDF: it appeared inline in the chat (not a side panel).

## #16 PASS (Ember & Oak soy candles, 3 scents, 24 EUR, deep green accent)
Single HTML file ember-and-oak.html, sections in the given order, headline "A calm evening at home, without
synthetic perfume.", serif, off-white, one green accent, no photos/emoji/gradients. Missing facts left as brackets
and listed back: [what the scent is made from], [Customer quote], [Customer name], href="[order link]".
No invented testimonial or numbers.

## #14 PASS (attached our own 8-page PDF, The Specialist Method)
Central idea + 6 branches, max 3 points each; 12 flashcards in a 2-column table, answers <20 words. Said
"Nothing needed a (?): every point is stated in the guide". Spot-checked facts against the PDF (327%, relay, chef,
Grok/X, Cursor diffs, DeepSeek, self-review) -> all present.

## #11 PASS, example changed (ChatGPT free, our own Sage image)
Draft example asked to put him "sitting at a small wooden table": ChatGPT refused and explained ("making him sit
would require changing his pose... I can replace only the background, he would remain standing") = the way-out
line working. Go-ahead "keep him standing, only replace the background" -> sunlit café, same face, glasses, hair,
green sweater, collar, pose. Fix: example must not need a pose change -> "e.g. swap the plain background for a
sunlit café".

## #12 PASS (ChatGPT free; test input = a casual phone-style candle photo ChatGPT made first in the same chat,
"EMBER & OAK / cedar" kraft label on an amber jar, cluttered counter)
Prompt referred to "the candle photo above". Result: warm-white seamless backdrop, soft light, gentle shadow,
centred, label text intact and readable ("EMBER & OAK", rule, "cedar"), jar shape and colour kept.

## Changes from the runs
- #11 example -> "e.g. swap the plain background for a sunlit café" (the old one needed a pose change).
- #15 note -> Claude built the tool inline in the chat (not in a side panel).
- #20 note -> Claude may hand it back as a doc you can download as a PDF.

## W-8 premise check (1 Dec, ChatGPT free) -> #11's "changes your face" hook NOT supported
- Sage + plain "Put him in a sunlit café." -> face, glasses, sweater, pose kept (line art is easy to keep).
- Fictional photoreal man (made by ChatGPT, resembles no one) + plain "Put him in a sunlit café." -> same face.
- Same man + plain "Now make him sit at a table by the window, laughing, holding a cup of coffee." -> new pose,
  still clearly the same person. Today's model keeps identity well; the aistuff outlier is about older models.
- Backup check #16: plain "Write the text for a landing page for my candle shop..." in ChatGPT -> no invented
  reviews or numbers. So "AI invents fake testimonials" is not provable today either.
Conclusion: don't claim face drift. #11 stays in the pack (its value = control + the refusal when an edit would
change the person), but it is a weak W-8 hook.
