# Drop 3 research, REBUILD lane (Mon 14 Dec 2026)

Lane: a paid SaaS rebuilt free (or near-free) with Claude/ChatGPT + free tools, no code. Drop goes live Mon 21 Dec.
Excluded: comment-to-DM bot (drop 1), Claude + Remotion Reels (drop 2), the 7 Dec list.

## How this was researched (read first)

- Tools: WebFetch/WebSearch, HN Algolia API (points and comments read 14 Dec 2026). I read the three skills' SKILL.md (replica-entrepreneur, github-trending, hackernews) and followed their rules: real quotes only, every quote linked, no scraping of review sites beyond reading pages. No ScrapeCreators / Apify / Composio credits used.
- Limits, stated plainly:
  - Reddit is blocked for WebFetch here (SITE_BLOCKED) and the unauthenticated JSON endpoint returns "Blocked". So there are NO Reddit thread counts in this file. Reddit threads = unv. If you want them, the demand lane's Composio Reddit route is the way (see `demand.md`).
  - GitHub API is not enabled in this session, so stars come from repo pages read through WebFetch (stored copies, dates noted). github.com/trending was not scraped (no relevant need found; the candidates are not new repos).
  - WebFetch often returns a stored copy. The retrieved date is given with each fact. Prices and quotes must be re-read live before the drop text is written.
  - Several pricing pages show prices only in JavaScript (QR Code Generator Pro, Linktree, Interact, VidIQ). Where I could not read a price I say "unv" and give what I could read.
- Candidate count: 10 found, 5 kept. The 5 dropped are listed at the end with reasons.

## Ranking of the 5 kept (best fit first)

| # | Candidate | Replaces | Effort | One-line verdict |
|---|---|---|---|---|
| 1 | Dynamic QR codes that never expire, with a scan counter | QR Code Generator Pro, QR TIGER style | S/M | Cleanest evidence, most surprising, 20-minute live demo (scan, edit a cell, scan again) |
| 2 | Inquiry-to-paid client flow in one Google Sheet | HoneyBook / Dubsado / Bonsai | L (M without e-sign) | Strongest "price hike" story, fits freelancers and solo owners |
| 3 | Creator storefront: link-in-bio + products + booking + email, $0/month | Stan Store, Linktree Pro | M | Most relevant to members who sell; weakest complaint evidence (Stan reviewers are happy) |
| 4 | Clip factory: long video to captioned 9:16 clips | OpusClip, Descript clip/cleanup | L | Biggest demand and best visual demo, hardest to make safe for non-coders |
| 5 | SERP-based content brief with term coverage score | Surfer SEO | S/M | Real money saved ($49-251/mo), but closest to "generic" unless built exactly as below |

---

## 1. Forever QR: dynamic QR codes you own

**Paid tool replaced and price.** QR Code Generator Pro (qr-code-generator.com). Pricing page lists three paid plans with 2 / 50 / 250 dynamic QR codes (Starter / Advanced / Professional); Starter has 10,000 tracked scans, the others unlimited. Page says plans start "from EUR 8/month"; the per-plan price cells render as "EUR --" in the fetch, so exact prices = unv. Reviewers quote $25/month and $66/year (Capterra, below). Links: https://www.qr-code-generator.com/pricing/ and https://www.qr-code-generator.com/upgrade (stored copies, retrieved 13-14 Dec 2026).

**What the member ends up with.** A printable QR code (in their brand colours, as PNG/SVG) that points to a short link on their own account. They change where it goes by editing one cell in a Google Sheet. Every scan is logged with date, QR name and country-level info (what Cloudflare provides) into a second tab, with a small "scans this week" table. No expiry, no per-code fee, no scan cap we know of.

**How the rebuild works.**
1. Cloudflare Worker (free) receives `/q/<name>`, looks up the destination in a published Google Sheet (CSV), answers with a 302 redirect, and logs the scan.
2. Logging: Worker sends one request to a Google Apps Script web app (free) that appends a row to the Sheet.
3. Claude writes the Worker and the Apps Script; the member pastes both into the browser dashboards (no terminal).
4. Claude writes a one-page QR maker (single HTML file, runs in the browser, no upload) that draws the QR with logo and colours and downloads PNG/SVG.
5. Free plan limits that matter (all read 13-14 Dec 2026):
   - Cloudflare Workers Free: 100,000 requests/day, 10 ms CPU per request, 100 Workers per account, 50 subrequests per call. https://developers.cloudflare.com/workers/platform/limits/
   - Cloudflare Pages `_redirects` fallback (no logging, no Worker): 2,000 static + 100 dynamic redirects. https://developers.cloudflare.com/pages/platform/redirects/
   - Apps Script, consumer account: 20,000 URL fetch calls/day, 100 email recipients/day, 90 min/day trigger runtime. https://developers.google.com/apps-script/guides/services/quotas
6. Print safety: the `*.workers.dev` address works but is ugly. For anything printed (menus, flyers, packaging) a custom domain is the right move. Domain cost = not free (about $10/yr, price unv). Say this in the drop.

**Demand evidence.**
- Trustpilot, QR Code Generator Pro: TrustScore 1.3 / 5 from 9,337 reviews (stored copy retrieved 23 Oct 2026). https://www.trustpilot.com/review/www.qr-code-generator.com?page=2 . Verbatim 1-star excerpts:
  - Jinto Lonappan, 21 Nov 2025: "They disable your code after two weeks and ask for $20/ month."
  - Gregory Kendall, 29 Aug 2026: "2 weeks later the code doesn't work and I need to pay $120."
  - Ferran Capo, 9 Feb 2026: "They advertise a "free" plan, but it isn't really free."
  - Jonathan Sullivan, 7 Sep 2026: "Support refused because I had not cancelled before the renewal date."
- Capterra, QR Code Generator Pro: 2.4 / 5 from 82 reviews, value for money 2.0, customer service 1.7 (retrieved 13 Dec 2026). https://www.capterra.com/p/177261/QR-Code-Generator-Pro/ . Verbatim:
  - "Two weeks later they deactivated it so it doesn't work and want $25 a month to keep it active."
  - "They don't tell you that the qr codes will be deactivated after 14 days."
  - "The lowest priced option to reactivate is $66 paid once yearly with no option for a shorter subscription period."
- HN (small, but shows builders hit the same wall): "Show HN: BetterQR - I got tired of $20/mo+ subscriptions for simple QR codes", 3 points, 0 comments, 21 Dec 2025. https://news.ycombinator.com/item?id=46345352 . "Show HN: ZodQR - create, share and track unlimited dynamic QR codes for free", 1 point, 15 Jan 2026. https://news.ycombinator.com/item?id=46634967 . "Show HN: I'm building an onetime-payment dynamic QR code solution", 3 points, 13 Jun 2024. https://news.ycombinator.com/item?id=40671519
- Reddit: unv (blocked here).
- Competition note: free dynamic-QR tools exist (ZodQR above). Our edge is "you own it, nobody can deactivate it, and you can see how it works".

**Effort for us (build + test).** S/M. One Worker (about 40 lines), one Apps Script (about 15 lines), one HTML QR maker. Test: 5 phones, 20 scans, change a destination, confirm the counter. About half a day.

**Risks.**
- Cloudflare and Google accounts are the member's single point of failure. A QR on print depends on them staying alive: say so, and add a "export your sheet monthly" step.
- Scan location data: only what Cloudflare gives (country/city level); tell members to add a privacy line if they collect it (GDPR for EU members). No cookies needed.
- Redirect services can be flagged by phones/spam filters if abused. Not a ToS issue for normal use (unv: Cloudflare acceptable-use text not read).
- Fake-QR "quishing" is a topic in the news; keep the drop to the member's own links.

**Why it is not generic.** The result is a physical, scannable thing with a live counter, and the pain is a specific trap (code dies after the trial, then costs $25/month).

---

## 2. Inquiry-to-paid: a HoneyBook-style client flow in one Google Sheet

**Paid tool replaced and price.** HoneyBook (client CRM + proposals + contracts + invoices + scheduler).
- Pricing page now (stored copy, retrieved 13 Dec 2026), two sets of numbers that disagree on the same page, so exact current price = unv: Starter $30/mo billed annually ($36 list), Essentials $38 annual ($59 list), Premium $83 annual ($129 list); a second listing shows $29 / $49 / $109 billed yearly. Live-form limits: Starter 2, Essentials 10, Premium unlimited. Card fees on the page: "2.7% + 10c" in the FAQ vs "2.9% + 25c" in the table. https://www.honeybook.com/pricing
- The 89% hike: Fstoppers, 24 Jan 2025 (modified 30 Jan 2025): Starter $19 to $36 (+89.47%), Essentials $39 to $59, Premium $79 to $125, effective 4 Feb 2025. https://fstoppers.com/business/honeybooks-price-hike-coming-heres-what-need-know-and-how-save-690584 (the article's image alt text says "890% INCREASE", which is a typo; the text says 89%).

**What the member ends up with.** One Google Sheet that is the whole pipeline: a public inquiry form, a row per client with a stage (New, Proposal sent, Signed, Invoiced, Paid), one-click "Make proposal" that fills a Google Doc template and saves a PDF, a "Send" button that emails it from their own Gmail, a Stripe payment link or invoice per client, and a "Paid" column they tick (or Stripe email forwarded). Claude drafts the proposal text from the inquiry and the member's price list in a Claude Project.

**How the rebuild works.**
- Google Forms (inquiry) to Sheet; Apps Script menu "Make proposal" copies a Docs template, merges fields, exports PDF, emails via GmailApp. Quotas: 250 documents created/day, 100 email recipients/day (consumer account). https://developers.google.com/apps-script/guides/services/quotas
- Payments: Stripe, no monthly fee; 2.9% + $0.30 per US domestic card; Stripe Invoicing 0.4% per paid invoice (stored copy, retrieved 14 Dec 2026). https://stripe.com/pricing
- Contract signing, honest options:
  - SignWell free plan: 3 documents/month, 1 sender, 1 template (retrieved 13 Dec 2026). https://www.signwell.com/pricing/ . That is enough for a part-time freelancer, not for a busy photographer.
  - Or a typed-name "I accept" step in the Form with timestamp. Whether that is valid depends on the country and contract: legal question, we do not give legal advice. unv.
- Discovery calls: Cal.com Free (one user, unlimited booking links, Stripe/PayPal, Google Calendar). https://cal.com/pricing

**Demand evidence.**
- HoneyBook community thread "Disappointed by recent price hikes: a tough blow for small businesses", 21 Jan 2025, 1 like, 44 views, 0 replies, thread closed. Quotes: "recent price hikes have made it increasingly difficult to justify continuing with this platform." and "the recent increase feels disproportionate for small businesses like ours." https://community.honeybook.com/business-talk-46/disappointed-by-recent-price-hikes-a-tough-blow-for-small-businesses-4320 (small thread; one voice).
- Trustpilot HoneyBook: TrustScore 4.0 from 751 reviews (stored copy retrieved 1 Nov 2026). https://www.trustpilot.com/review/honeybook.com?page=6 . Verbatim:
  - Nerissa Shelmidine, 1 star, 28 Jun 2026: "they have jacked up the prices to over $60 a month."
  - Foxglove Team, 2 stars, 22 Jun 2026: "I feel that the service is very expensive for what I get, poor value."
  - Amanda Madden, 5 stars, 9 Jun 2026: "the invoice system is expensive so that is the one thing I do not use from them."
  - Note: overall score is decent, so this is "price pain", not "everyone hates it".
- HN: "I built a HoneyBook alternative after they raised prices 89%", 2 points, 0 comments, 21 May 2026. https://news.ycombinator.com/item?id=48220167 (page itself not readable, rate-limited; title and counts from Algolia). "Show HN: Atrium - An open-source, self-hosted client portal", 5 points, 3 comments, 2 Mar 2026. https://news.ycombinator.com/item?id=47217750
- Internal link, from the demand lane (not re-verified by me): small-business owners ask what to do with Claude beyond writing; one renovation owner already has "invoices, proposals, and estimates" written by Claude (r/ClaudeAI, ~12 Dec 2026, 14 comments) and an r/ChatGPT thread about invoice templates that keep changing details (~1 Dec). See `/home/claude/the-exact-method/workspace/community/drop3-research/demand.md`.
- Reddit threads about HoneyBook pricing: unv.

**Effort for us.** L (M if we skip e-signature). Sheet + Apps Script (about 120 lines), 3 templates, Stripe setup walkthrough, test with a fake client end to end. About 1.5 days.

**Risks.**
- Legal: contracts and e-signature validity vary by country; tax/VAT on invoices; we must say "not legal advice" and keep the contract template generic or let the member supply their own.
- Client data in a personal Google account: GDPR for EU members; use a dedicated Google account.
- Apps Script quotas and "script needs authorisation" screens scare non-coders; needs screenshots in Steps.
- No client login portal (HoneyBook has one). Be upfront: this is the flow, not the portal.
- Stripe account approval depends on country.

**Why it is not generic.** Not "write proposals with ChatGPT": a working pipeline that sends the PDF, takes the payment and shows the stage, replacing a tool that rose 89% on the entry plan.

---

## 3. Creator storefront at $0/month: link-in-bio, products, booking, email list

**Paid tool replaced and price.**
- Stan Store: Creator $29/month or $300/year; Creator Pro $99/month or $948/year; 14-day trial, no free plan; Stan charges no transaction fee (you pay Stripe/PayPal). Creator includes storefront, calendar booking, analytics, course builder, subscriptions, email collection, AutoDM. Page dated 2025, updated Jul 2026 (stored copy, retrieved 13 Dec 2026). https://stan.store/blog/stan-store-pricing/
- Linktree: Free lacks branding removal, custom design and mailing-list integrations (those start at Pro); basic analytics from Starter; extended analytics, export and scheduling at Premium; Linktree charges $0.25 per payout. Dollar prices not readable in the fetch = unv. https://linktr.ee/s/pricing (stored copy, retrieved 13 Dec 2026)

**What the member ends up with.** A fast, unbranded one-page storefront on their own address: bio, link buttons, 1-3 products with Buy buttons, a "Book a call" button, an email signup, and visit analytics. Claude designs and writes it; changes happen by telling Claude "swap the price" and re-uploading one file.

**How the rebuild works.**
- Page: one HTML file built by Claude, hosted on Cloudflare Pages Free (500 builds/month, 20,000 files per site, 25 MiB per file, 100 custom domains per project; retrieved 14 Dec 2026). https://developers.cloudflare.com/pages/platform/limits/
- Payments: Stripe Payment Links (2.9% + $0.30 US card, no monthly fee). https://stripe.com/pricing
- Digital file delivery: Stripe Payment Links alone does not host files (unv, not read). Options: Kit digital products on the free plan, 3.5% + 30c; or Gumroad/Payhip (fees unv). Kit Free: up to 10,000 subscribers, unlimited broadcasts, unlimited landing pages and forms, NO sequences on Free. Kit paid starts at Creator $33/mo monthly. https://kit.com/pricing (retrieved 14 Dec 2026)
- Booking: Cal.com Free. https://cal.com/pricing
- Analytics: Cloudflare Web Analytics (free; not read today, unv).

**Demand evidence.** Honest read: price pain is real for Linktree, thin for Stan.
- Linktree Trustpilot: TrustScore 4.1 from 7,164 reviews (stored copy retrieved 30 Oct 2026). https://www.trustpilot.com/review/linktr.ee . Verbatim: Michael, 2 stars, 7 Oct 2026: "the price has more than doubled since then including a 50% increase from last year alone." and "I think paying $144 for an entire year is way overpriced."; shaun, 1 star, 25 Sep 2026: "Another scam subscription racket."
- Stan Store Trustpilot: TrustScore 4.7 from 2,207 reviews (retrieved 31 Oct 2026). https://www.trustpilot.com/review/stan.store . Complaints are about payouts and billing support, not price: Stephanie US, 2 stars, 19 Oct 2026: "Yall do not pay out fast enough."
- HN: "LittleLink: Lightweight self-hosted linktree alternative", 34 points, 7 comments, 20 Apr 2024. https://news.ycombinator.com/item?id=40093558 (shows builders want it free, but it is old and developer-oriented).
- Internal: a "Free link-in-bio page you own (Linktree rebuild)" was one of the three options in the Skool vote post (`skool-setup.md`, line about "Vote: what should drop 2 be?"). Drop 2 became the Reels option; vote counts for it are unv. This is a ready-made audience signal to check in the Skool poll results.
- Reddit: unv.

**Effort for us.** M. Page template + Stripe link + Kit/Cal.com wiring; the digital delivery path needs one real test purchase (use Stripe test mode, then one real $1 sale refunded). About 1 day.

**Risks.**
- Free alternatives already exist (Linktree free, Gumroad, Kit pages), so the drop must show something they cannot: owning the page, no branding, no monthly fee, and the Claude-edit loop.
- Taxes/VAT on digital sales (EU members) are on the member; Stan and Gumroad-style merchant-of-record tools handle some of that, Stripe alone does not (unv for Kit). State it.
- Stripe account/country limits.
- Static page means no AutoDM and no course hosting: be explicit about what is not replaced.

**Why it is not generic.** Not "build a website with Claude": a store that takes a real payment and a real booking, benchmarked against a named $29/month tool.

---

## 4. Clip factory: one long video to five captioned vertical clips

**Paid tools replaced and prices.**
- OpusClip: Free $0 (60 credits/month, watermark, clips not exportable after 3 days); Starter $15/month (150 credits, watermark removal); Pro $29/month or $14.5/month annual ($174/year, 3,600 credits per year, unused credits roll over 2 months). https://www.opus.pro/pricing (stored copy, retrieved 14 Dec 2026; only first 100k of 256k characters read, so check the plan table live).
- Descript: Free 1 media hour/month, watermark, 720p; Hobbyist $16 or $24; Creator $24 or $35 (page does not label which is monthly vs annual; HN title says "$24/mo" which fits Hobbyist monthly = $24, unv). https://www.descript.com/pricing (retrieved 14 Dec 2026)

**What the member ends up with.** Drop in a 20-60 minute recording. Get a transcript with timestamps, a ranked list of the 5 best moments with hook line and why, five cut 1080x1920 clips with burned-in captions, and (optional) silences and filler words removed from the original.

**How the rebuild works.**
- Transcribe locally with a free Whisper app (candidates MacWhisper free tier, Vibe, Buzz: licences, stars and limits NOT checked = unv; pick one in the build).
- Claude (chat, no API) reads the transcript and returns timestamps, hooks and titles for the 5 best clips.
- Cuts and 9:16 crop with ffmpeg (free) driven by Claude via the member's existing local setup; captions rendered with the Remotion captions setup the members already have from drop 2; silence cutting with Auto-Editor (GitHub page: 5.7k stars, Unlicense; stored copy retrieved 30 Oct 2026). https://github.com/WyattBlue/auto-editor
- Remotion licence terms (free for individuals/very small companies, paid above that) = unv, page did not return the rules; check before shipping.
- Reference that already exists: OpenShorts, "open-source / self hosted AI clip generator", 10.3k stars, MIT (core), needs Docker, a Gemini API key, 8 GB+ RAM; the `cloud/` folder has a separate commercial licence (stored copy retrieved 5 Dec 2026). https://github.com/mutonby/openshorts . HN post 11 Nov 2026: 2 points, 0 comments. https://news.ycombinator.com/item?id=50455209 . We should NOT just point members at it (Docker is too much for non-coders); we show a lighter version and say OpenShorts exists for the full thing.

**Demand evidence.**
- Trustpilot OpusClip: TrustScore 4.0 from 512 reviews (stored copy retrieved 31 Oct 2026). https://www.trustpilot.com/review/opus.pro?page=2 . Verbatim:
  - Andrew, 2 stars, 29 Aug 2026: "The fact that they take away all your unused credit after the 12 month window is dishonorable in my opinion."
  - Emma Gardner, 4 stars, 16 Sep 2026: "Correcting a generated mistake can require additional credits"
  - Ruben Elio, 1 star, 10 Sep 2026: "The one time it didn't the clips were only like 14 seconds."
- HN: "Show HN: Descript wanted $24/mo, I built an open-source alternative in a weekend" (Rescript, runs in browser, local transcription, delete words to cut video), 39 points, 43 comments, 27 Jul 2026. https://news.ycombinator.com/item?id=49065779 . Useful pushback to learn from: one commenter says "$24/mo saving when you invest 100x that much in your time is probably not the way to sell it" (user ZiiS). Another: "I didn't want to pay trivial money for a product, so I paid nontrivial money to have an AI make a version that's worse in every way that matters" (vitally3643). So: sell the result and the ownership, not "save $15".
- Internal link, from the demand lane (not re-verified): "I tried turning our existing blog tips and customer questions into short clips manually in an editor, and it ate up my entire Sunday just to finish three videos." r/content_marketing, ~13 Dec 2026, 22 comments (`demand.md`).
- Reddit complaint threads about OpusClip: unv.

**Effort for us.** L. Most moving parts of the five: Whisper install, ffmpeg, crop logic (no face tracking in the light version: fixed centre crop or Claude-chosen crop box per clip), caption render, test on 3 different videos (talking head, podcast, screen recording). About 2 days. Reuses drop 2's Remotion project, which lowers risk.

**Risks.**
- Quality gap: no face tracking, no auto B-roll, so crops can cut off a face; must show an honest before/after.
- Copyright: members must only clip their own content or content they have rights to.
- Install pain on Windows/Mac (ffmpeg, Whisper models are hundreds of MB to GB); needs a "works on / not tested on" matrix.
- Overlap risk with drop 2 (also Remotion captions): different job (cutting existing video vs making animation), but the Steps must not feel like a repeat.
- Remotion licence unv.

**Why it is not generic.** The member leaves with five real MP4 clips from their own video, made without a subscription; two named tools with fresh public complaints (expiring credits, price).

---

## 5. SERP brief: a Surfer-style content brief with a term-coverage score

**Paid tool replaced and price.** Surfer (surferseo.com redirects to surfer.ai). Prices per month billed yearly: Discovery $49 (120 documents/month), Standard $83.17 (360), Pro $152.88 (360), Peace of Mind $251.16 (unlimited, fair use); monthly-billing prices not shown, credits reset yearly (stored copy, retrieved 13 Dec 2026). https://surfer.ai/pricing/

**What the member ends up with.** For a target keyword: a brief built from what the current top 10 pages actually contain (word-count range, headings that appear on many of them, terms that most of them use, questions answered), a suggested outline, and a coverage score of the member's own draft against those terms with a "add these 8 terms and these 3 sections" list.

**How the rebuild works.**
- Claude (with web search/fetch on) reads the top results, tabulates them in a table. Search Console (free) supplies the member's real queries/impressions for existing pages. Keyword volume: Google Keyword Planner is free with a Google Ads account but shows ranges without ad spend (unv, not read today).
- A reusable Claude Project with a fixed brief format and a "score my draft" prompt; results in a Google Sheet.
- Limits: depends on Claude's web tool reading each page (some pages block fetching; the brief must say "read 7 of 10"). No true SERP difficulty or search-volume data. Do not claim ranking results.

**Demand evidence.**
- Trustpilot Surfer: TrustScore 4.2 from 222 reviews, 108 in the last 12 months (stored copy retrieved 14 Oct 2026). https://www.trustpilot.com/review/surferseo.com . Verbatim:
  - Sandro ES, 1 star, 30 Dec 2025: "Not worth the money they are asking."
  - Customer US, 2 stars, 15 Dec 2025: "If you buy pay per article it is too expensive."
  - John Dyer GB, 2 stars, 1 May 2026 (updated 20 May 2026): "Surfer SEO has refused to refund the unused AI credits."
  - Wolf.Stadt US, 1 star, 23 Sep 2026: "We cancelled our account and our accounts were charged anyway."
- HN / Reddit: no relevant threads found in this pass (unv).

**Effort for us.** S/M. Prompts + a Sheet template + test on 5 keywords, compare against one public Surfer sample (we do not run a paid Surfer account, so no side-by-side: unv). About 1 day.

**Risks.**
- Generic risk is the highest here ("use Claude for SEO"). Only worth it if the demo is the coverage-score table plus the "7 of 10 pages read" honesty.
- Copying competitor structure: tell members to write their own text, not paraphrase top pages.
- Weaker than Surfer on data (volume, difficulty, NLP model). State it in the first paragraph.
- Complaint evidence is mostly billing/refund, not "I can't afford it".

**Why it is not generic.** It replaces a specific $49-251/month report with a table the member can verify against the live results, not a "write me an SEO article" prompt.

---

## The 5 not kept (10 found, short notes, all unv beyond what is stated)

| Candidate | Replaces | Why dropped |
|---|---|---|
| Transcript + show-notes pipeline | Otter ($16.99 Pro, free = 300 min/month, 30 min per conversation, 3 lifetime imports; https://otter.ai/pricing, retrieved 14 Dec 2026), Castmagic (price unv) | Otter's Trustpilot page showed no 1-2 star reviews (4.4 from 825, copy of 31 Oct 2026), and free Whisper apps already do it. Folded into candidate 4's first step |
| Free voiceover in the browser (Kokoro-class open TTS) | ElevenLabs, Murf | We use ElevenLabs ourselves; HN has "VoiceStudio - local open-source ElevenLabs alternative" (6 points, 15 Sep 2026, https://news.ycombinator.com/item?id=49706572) but quality and licence not tested; it is "install a free tool", not a rebuild |
| YouTube outlier finder in Google Sheets (YouTube Data API) | VidIQ / ViewStats outlier tools | VidIQ pricing page unreadable, no complaint evidence found; YouTube API quota numbers came back inconsistent from the fetch (search.list cost unv, my memory says 100 units per call vs the 10,000 units/day default), so feasibility unv |
| Competitor page-change monitor with Claude summaries | Visualping | No demand evidence found (one HN "alternative" post, 1-2 points); Visualping has its own free tier |
| Bulk on-brand carousel maker | Canva Pro bulk create | No price/complaint evidence gathered; Claude already has a Canva connector and the IG carousel skill exists |

## Notes for the main session

- Best demo-per-effort: #1 (QR). Best story: #2 (HoneyBook). Best audience match: #3 (storefront, and it was a Skool poll option). Biggest wow but most risk: #4.
- Everything quoted above came from pages read today through WebFetch, many of them stored copies. Re-open each link before copying a quote into a public post, and do not quote Trustpilot reviewers by name in public copy (use "a 1-star review, Sep 2026").
- Not in memory/CLAUDE.md terms: nothing public was touched; no commit, no push.
