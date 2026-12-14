# Drop 3 research: UPDATE lane (new releases 25 Nov - 14 Dec 2026)

Researched Mon 14 Dec 2026. Drop goes live Mon 21 Dec. Sources: claude.com changelog (pages 1-2; Nov 25-30 page 3 not read), claude.com blog announcements, help.openai.com ChatGPT release notes (first 100k chars), gemini.google release notes, HN Algolia API (points/comments read 14 Dec), web search. No paid credits used.
Quote rule: text in "quotes" is official wording as returned by the fetch tool. Anything else is paraphrase of the official page. "unv" = not verified. Several fetches were stored copies (retrieved 8-14 Dec), so check live pages before building.
Excluded as asked: comment-to-DM bot, Claude + Remotion Reels, and the 7 Dec list (Claude Design move, Dots agent, artifact desktop app, code-driven illustrations, Google Workspace MCP inbox triage, STE80 humanizer). Where a candidate touches that list, the new news since 7 Dec is stated.

## Ranking (best first)

| # | Candidate | Released | Stage | Effort | Verdict |
|---|---|---|---|---|---|
| 1 | ChatGPT video + audio understanding (GPT-6.3 Astra) | 11 Dec | Emergence-growth | S/M | Best fit: new capability, demo-able in one sitting, directly useful to Reel makers |
| 2 | Claude Duet out of research preview | 10 Dec | Peaking (preview was 21 Oct) | M | Strong demand, but crowded; needs a narrow angle |
| 3 | Intuit QuickBooks plugin in Claude | 7 Dec | Emergence | M/L | Real solo-business job, US only, needs a QuickBooks account |
| 4 | ChatGPT dot's own email (dotmail) | 8 Dec | Emergence | S/M | New since 7 Dec, but Pro/Business only |
| 5 | Claude Explore (artifacts, beta) | 9 Dec | Growth | M | HN traction, but public features are limited by plan and region |

Considered, not kept: see the end of the file.

---

## 1. ChatGPT video + audio understanding (GPT-6.3 Astra)

- What shipped: OpenAI says GPT-6.3 Astra is "rolling out starting today" (11 Dec) and "for the first time, Astra can perceive motion and sound directly" (9to5mac write-up of the announcement). ChatGPT release notes 11 Dec: "Analyze uploaded videos with GPT-6.3 Astra" (ask about what is seen and heard in an uploaded video) and "Analyze uploaded audio" (audio understanding, listed for Work and Codex).
- Sources: https://help.openai.com/en/articles/6825453-chatgpt-release-notes (11 Dec entries); https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/
- Plans / regions: eligible Plus, Pro, Business, Enterprise (video); audio entry lists Work and Codex. Staged rollout. Regions: not stated by OpenAI. Free plan: not listed. Plus, Pro and Business get 3x the Astra usage compared with GPT-6.2 Astra.
- What the member ends up with (3 jobs):
  1. A "video critic" prompt set: upload their own Reel/Short, get a second-by-second audit of hook, on-screen text, pacing, audio and sound (what is seen AND heard), plus a fix list.
  2. A "reference teardown" sheet: upload a competitor/winner video, get a beat sheet (shot, text, voice line, timing) they can remake.
  3. A repurpose list: upload a client call or long video, get timestamped best moments, titles and captions.
- Demand evidence (HN, read 14 Dec): "GPT-6.3 Astra" 1759 points / 998 comments (11 Dec); "GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task" 525 / 243 (11 Dec); "Show HN: GPT-6.3 Astra and Gemini made GEB videos and playgrounds" 14 / 10 (12 Dec). Trade press covered it same day (Digital Trends, Android Authority, 9to5mac, Unite.ai). Those are mostly model news, not the video-analysis job. YouTube/Reddit: unv.
- Trend-radar stage: model news is at peak; "use it to audit your own Reels" is emergence (nobody visible doing it yet; unv).
- Effort: S/M. We test with our own Reels (we have real videos and a known "hook is the problem" pain).
- Risks: upload limits (length, file size) not stated: unv, must test. Rollout is staged, so some members may not see it on 21 Dec. Accuracy of timestamps unverified. API price ($8/$40 per million tokens) is irrelevant to chat members. Another AI-vs-AI model comparison is not what we sell: keep it to the job.

## 2. Claude Duet (out of research preview)

- What shipped: 10 Dec, "out of research preview, with no waitlist." Official summary: a proactive agent that checks connected tools like email and calendar and picks up tasks without waiting to be asked; asks before higher-risk actions like payments and deletions. Example jobs from Anthropic: morning briefs, calendar conflict flags, follow-up drafts, dashboards, forecasts, web app prototypes.
- Sources: https://claude.com/changelog/claude-duet-out-of-research-preview ; https://claude.com/blog/claude-duet-waitlist-lifted ; setup help: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet
- Plans / regions: Pro, Max, Ultra, Team (Team turns on 17 Dec; owner can switch on sooner). Enterprise: private beta on request. Free not eligible. iOS, Android, Mac, web (claude.ai/duet). "More than 150 countries"; NOT in the EEA, UK or Switzerland yet. (Members in the EU are blocked: flag it in the drop.)
- Connectors named in the help page: Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly. Help page examples: "Check Stripe for unpaid invoices and draft reminder emails for me to approve." and "Every Friday at 3 pm, list what I committed to this week."
- What the member ends up with (3 jobs, pick for creators/solo business):
  1. Morning brief for a solo creator: today's calls, deadlines, unanswered client emails, what to do first.
  2. Unpaid-invoice chaser: checks Stripe/QuickBooks, drafts reminder emails the member approves.
  3. Pre-call brief + follow-up draft after each client call (Calendar + Gmail).
- Demand evidence (HN): preview launch "Claude Duet" 568 points / 539 comments (21 Oct); "Claude Duet is the first personal-assistant-type harness that feels useful" 126 / 143 (29 Oct); the 10 Dec GA post got only 5 points / 1 comment, so GA itself is low-buzz. Coverage by Every ("vibe check"), Lenny's Newsletter, Towards AI, Digital Trends (search results, not opened). 209 HN hits for "Claude Duet".
- Trend-radar stage: peaking/over-covered as a general topic (launched 21 Oct, many reviews). Still fresh as "GA, no waitlist, here is a tested setup for jobs X/Y/Z".
- Effort: M. Needs a Pro+ account we control, connectors, and a few days of routine runs to show real morning briefs. Rules (Settings > Rules, standing approvals) are the useful part to document.
- Risks: overlaps the 7 Dec ideas (Google Workspace MCP inbox triage, ChatGPT Dots): must be framed as a different setup (routines + approvals + Stripe/QuickBooks), not "inbox triage". Counts toward weekly usage; when a limit is hit "the morning brief and check-ins pause until it resets". Checks accounts at intervals, can make mistakes, can't send texts/calls. Anthropic notes it "won't always ask first" on scheduled tasks: needs a safety section. Duet pause/limit behaviour on Pro is a cost risk for members (unv how much a daily brief uses).

## 3. Intuit QuickBooks plugin in Claude

- What shipped: changelog 7 Dec "Bringing QuickBooks Financial Platform into Claude." Per the page, the plugin lets you categorize transactions, match them with invoices and bills, and reconcile accounts with bank statements; manage bills, see which customers owe you money, check whether you can cover payroll, and pull profit and loss or cash flow. "Available in the US on every Claude plan, on web and desktop." Add it from Plugins in Claude and connect your Intuit account. Old connector leaves Claude Marketplace 22 Dec 2026 and stops working in Jan 2027 (so members using the old one must switch).
- Source: https://claude.com/changelog/bringing-quickbooks-financial-platform-into-claude
- Plans / regions: every Claude plan (incl. Free per the page wording), US only, web and desktop. Needs a QuickBooks account (paid Intuit product: member cost, unv tiers). Accountant Suite plugin: separate, US beta.
- What the member ends up with:
  1. "Who owes me money" weekly report plus draft chaser emails.
  2. Month-end: categorize transactions + match to invoices with a review list.
  3. Cash-flow check ("can I cover payroll / next month's costs") with a plain-English summary.
- Demand evidence: none found. HN/Reddit/YouTube: unv. The old connector's shutdown date creates a built-in "switch now" reason.
- Trend-radar stage: emergence (almost no coverage found).
- Effort: M/L. Needs a QuickBooks sandbox/test company (unv whether free sandbox works with the plugin). Our own business may not use QuickBooks.
- Risks: US only; not every member uses QuickBooks; finance data and write actions need a clear "approve before it changes books" safeguard; we can't test on real books. Fits solo-business/freelancer members but not creators.

## 4. ChatGPT dot's own email address (dotmail)

- What shipped: 8 Dec release note "Email your dot": "Give your dot its own email address to send it tasks by email." Help page: you can email it a task, forward a thread or attachment, or CC it, and it "doesn't need access to your Gmail or Outlook inbox." Addresses use dotmail.com; the handle is chosen once and can't be changed.
- Sources: https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email ; https://9to5mac.com/2026/12/08/openai-rolls-out-dotmail-email-addresses-for-chatgpt-dots-heres-how-to-set-it-up/ ; release notes 8 Dec.
- Plans / regions: ChatGPT Pro and Business (global); Plus "coming soon"; Enterprise off by default in admin preview. Dots on Plus/Pro launched 2 Dec for Plus users 18+ in supported regions, Pro also in EEA/UK/Switzerland. Region list for email itself: not stated.
- What the member ends up with:
  1. Forward-to-assistant: forward a client email or receipt, dot replies with a draft or summary.
  2. Quote/proposal drafting by CC: CC the dot on a client thread, get a draft reply to review.
  3. Attachment processing: forward a PDF brief, get a one-page summary and a task list.
- Demand evidence: coverage from Digital Trends, 9to5mac, Let's Data Science, News24 (search results, not opened). HN: weak ("Ask HN: What's Going on with ChatGPT MCP, Plugins, Apps, etc.?" 5 points / 1 comment, 12 Dec; Dots outage post 2 points). Reddit/YouTube: unv.
- Trend-radar stage: emergence.
- Effort: S/M. Setup is a few clicks, but we need a Pro or Business seat to test (Plus not yet).
- Risks: members on Plus can't use it on 21 Dec (unv when Plus arrives). Direct overlap with the excluded Dots agent idea: only worth it if framed around the email-forwarding workflow. Replies "may send ... without asking" (auto-review) and the dot can reply to everyone in To/Cc: forward-only-to-dot habit must be taught. Email data handled like chats (training rules on personal accounts outside EEA/UK if "Improve the model for everyone" is on).

## 5. Claude Explore (artifacts page, beta)

- What shipped: 9 Dec, "Find and build on artifacts your coworkers share with the new Explore page, now in beta on web and desktop." Per the article: Team and Enterprise get their own company Explore page; anyone can browse a public one; "Make your own" gives a private copy. HN title: "Anthropic announces Explore, a Claude artifacts app store."
- Sources: https://claude.com/resources/articles/explore-artifacts ; https://claude.com/changelog/explore-is-now-in-beta ; also 10 Dec: https://claude.com/changelog/accept-artifact-invites-existing-account
- Plans / regions: Team (company page on by default), Enterprise (off until an owner turns it on), Ultra (can claim a username and make a public profile). Public page and public profiles not available in the EU or UK (Ultra users there can still claim a username). Not available to HIPAA-ready orgs. Copies from the public page don't include saved data. Usernames can't be changed.
- What the member ends up with:
  1. A small client-facing tool (quote calculator, brief generator) built as an artifact, shared via Explore/invite.
  2. A "starter pack" by remixing public artifacts with "Make your own", adapted to their niche.
  3. (Team owners) an internal template library for their freelancers/VA.
- Demand evidence (HN): "Anthropic announces Explore, a Claude artifacts app store" 161 points / 124 comments (9 Dec). Other: "The Last Boring Slide" (an artifact link) 90 / 85 (9 Dec). YouTube/Reddit: unv.
- Trend-radar stage: growth (decent HN traction, still few how-tos; unv).
- Effort: M. Public publishing needs Ultra: we can test browsing and remixing on a lower plan, but publishing is plan-gated (unv exactly which plans can see the public page).
- Risks: beta; most members (Pro/Max) can browse and remix but not publish publicly; EU/UK blocked for public page; weak "make money / get clients" payoff. Close to the excluded "Claude artifact as desktop app", so needs a different angle (remix-and-resell niche tools).

---

## Considered, not kept

- Claude Docs export (2 Dec): "People you share Claude Docs with can now export them" (Word, PDF, Markdown, HTML, plain text, Google Docs; Free, Pro, Max, Ultra, Team, Enterprise). Works on Free, but it is a small tweak, not a setup. https://claude.com/changelog/docs-export-any-access
- Add connectors from your terminal (3 Dec): `claude mcp add --web` for paid plans. Needs Claude Code and a terminal: not for non-coders. https://claude.com/changelog/add-connectors-from-your-terminal
- Claude Tag in Slack GA (8 Dec): Team and Enterprise only; page does not say non-coders can use it. https://claude.com/changelog/claude-tag-in-slack-is-generally-available
- Claude projects beta (30 Nov): "Start one conversation, and Claude runs the work in parallel threads." Team and Enterprise only, beta (details page not opened). https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
- Claude Ship (23 Nov): code review/PR agents, Team/Enterprise, GitHub only. Out of lane for non-coders. https://claude.com/resources/articles/introducing-claude-ship
- Personal Finance in Claude: article dated 5 Nov, so outside the window; Pro/Max/Ultra, US only, read-only via Plaid. HN 217 / 214 on 4 Dec (unv why it resurfaced). https://claude.com/resources/articles/introducing-personal-finance-in-claude
- ChatGPT Tax Checkup (3 Dec): US only, estimate only, "doesn't file returns or make payments." Not a creator job.
- ChatGPT Real Estate Agent plugin (8 Dec), Edit plugins directly in ChatGPT (3 Dec), health/shopping/gift cards/tickets features: niche or US-only consumer features.
- Gemini minis (9 Dec): TechCrunch describes them as part of enterprise Gemini/Workspace; no plans or regions given; not usable on a normal personal plan (unv). https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/
- Gemini tools for small business owners (business landing page, on-brand visuals, financial insights): blog dated 20 Oct, rollout "in the coming days", so outside the window. gemini.google release notes show no entries after 19 Nov. https://blog.google/innovation-and-ai/products/gemini-app/new-tools-small-business-owners/
- Claude on Apple Watch (1 Dec), Claude Science moving into Claude (2 Dec), Dispatch in Cowork retired (11 Dec): not setup material.

## Gaps and cautions for the caller

- Gemini had little in the window on its own release notes (latest 19 Nov: Mac computer use, US/English, AI Plus/Pro/Ultra). Gemini 4 price/cache changes (HN, 39 points) are API news, not member-facing.
- Claude changelog Nov 25-30 (page 3) was not read; OpenAI release notes were read only up to Nov 30 on the first 100k chars (nine entries, 30 Nov-11 Dec). A missed item is possible.
- Not checked: Reddit, YouTube, X numbers for any candidate. All marked unv.
- Fetch-tool summaries paraphrase most pages, so exact quotes above are only those in quotation marks.
- Memory-based note for the caller: none used in the research itself.
