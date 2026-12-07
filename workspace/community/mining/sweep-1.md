# Customer mining, sweep 1 (7 Dec 2026)

Data: Composio `reddit` (own account), 7-day gate on created_utc (now = 2026-12-07 13:30 UTC). All 10 top threads are 0.2 to 3.8 days old. Comment counts are as read today and include nested replies.
Method: 35 keyword searches (sort new, time week), plus a direct scan of the newest posts in 23 target subs (about 4,400 posts from the last 7 days), plus about 1,500 posts returned by the searches. About 25 candidates opened with comments; 10 ranked below.

Honest read: **no one asked for a free ManyChat this week.** The nearest things: one thread where ManyChat is already recommended (#3), two builder posts (competition, see bottom), and several Instagram + Claude non-coder threads. Strongest supply of fit is category (d) usage limits and (b) non-coders using Claude for real tasks, often on Instagram.

## 1. ICP, 5 lines (from the threads below)
1. Non-developer using Claude or ChatGPT every day, on a $20 plan, who ran into a wall that is about setup, not intelligence (usage burn, "read but can't publish", "where do I start").
2. Often runs a small Instagram account or a one-person business (jewelry brand, lawyer, small firm, 600-follower account) and wants posting, replies or DMs handled with a human approval step.
3. Says "I'm not a dev / total beginner / noob", is tired of YouTube hype, and asks for a boring first project that actually works.
4. Complains in plain words about limits ("hit my limit in a single day", "weekly limit a few days before reset") and tries plugins and skills before understanding long-chat cost.
5. Hangs out in r/ClaudeAI (most threads), r/ChatGPT and r/ChatGPTPro (Dots), r/InstagramMarketing, r/automation, r/ArtificialInteligence, r/AI_Agents, r/smallbusiness.

## 2. Top 10 threads (ranked by fit x freshness x low competition)

| # | Thread | Sub | Age | Asked (1 line) | Fit | Answers so far | Sub self-promo rule |
|---|---|---|---|---|---|---|---|
| 1 | https://www.reddit.com/comments/1ydstd0 | r/ClaudeAI | 1.7 d | Cowork project runs an Instagram account (9 content pillars), burning usage; how to restructure | 5 | 16 comments, several good (md files, CSV tracker) | Promo only for projects built with Claude, with detail; plain helpful comments fine |
| 2 | https://www.reddit.com/comments/1yc1tkf | r/ClaudeAI | 3.8 d | Beginner, Claude read-only on Instagram via Composio, wants scheduled posts with approval | 5 | 15 comments, good (business account + FB page, approval step) | Same as above |
| 3 | https://www.reddit.com/comments/1yd5pz6 | r/automation | 2.5 d | Automate social outreach (TikTok, Instagram) | 4 (comment-to-DM adjacent) | 21 comments; ManyChat comment-keyword already mentioned twice | Self-promo allowed if not spam, 9:1 rule; no referral links |
| 4 | https://www.reddit.com/comments/1yexo83 | r/ClaudeAI | 0.2 d | Non-dev hitting 5h and weekly limit; token-saving plugins seem ignored | 4 (Limit Fix) | 27 comments, many generic | Same as #1 |
| 5 | https://www.reddit.com/comments/1yet89z | r/ClaudeAI | 0.4 d | Cowork coordinator project ate the $20 plan in one day | 4 (Limit Fix) | 21 comments, good (fresh chats, handoff files) | Same as #1 |
| 6 | https://www.reddit.com/comments/1ydf2iz | r/ClaudeAI | 2.1 d | New Pro user: what to do first (skills, settings, MCPs), save tokens | 4 | 9 comments, decent | Same as #1 |
| 7 | https://www.reddit.com/comments/1ydyc47 | r/ClaudeAI | 1.5 d | AI noob: are YouTube-style automations (email drafts, Instagram reels, daily summary) real? | 4 | 36 comments + mod TL;DR; crowded | Same as #1 |
| 8 | https://www.reddit.com/comments/1ycysfd | r/AI_Agents | 2.7 d | Non-developers: what was your first project, did you finish it | 3 | 11 comments | Self-promo ok at about 1 in 10; links in comments |
| 9 | https://www.reddit.com/comments/1ydsvtb | r/ClaudeAI | 1.7 d | Lawyer, coding beginner: best daily uses, especially personal software | 3 | 31 comments + mod TL;DR; crowded | Same as #1 |
| 10 | https://www.reddit.com/comments/1ycryxb | r/ArtificialInteligence | 2.9 d | Self-employed lawyer: how to actually use AI in practice | 3 | 11 comments, mixed | "No spam, standalone value"; no product pitches |

Honorable mentions (not in top 10): 1yevkko r/ChatGPT "How do you all use dot?" (0.3 d, 17 comments; fits drop 2 but only reply after Nikola has really used Dots); 1yc1qb8 r/InstagramMarketing, same OP and question as #2 (3.8 d, 24 comments; sub bans self-promotion, so use #2 instead); 1ybl0oe r/n8n "outreach automation in instagram" (4.4 d; sub bans Skool/Gumroad/"comment for link"); 1yd39w4 r/smallbusiness AI for a jewelry brand (2.6 d; sub removes product mentions).

Account note: u/Nikolata_BG has 4 total karma (created 2020). Strict subs may auto-filter new comments; start with r/ClaudeAI and r/AI_Agents, and keep comments substantive.

## 3. Ready public replies (no link, no product name)
Check each claim against what Nikola really did before posting. Marked [verify] where it leans on our notes.

**#1 r/ClaudeAI, Cowork Instagram usage (1ydstd0)**
```
I run a similar setup, Claude plus Composio on one Instagram account, and the big chats were what ate my limit too. What helped me was moving the stable stuff (voice, what's already posted, what's next) into a short status file that each new chat reads first, then one fresh chat per task. Happy to share how I set mine up if that's useful.
```

**#2 r/ClaudeAI, Instagram read but not publish (1yc1tkf)**
```
I hit the same "it can read but not publish" wall. Publishing only worked for me once the account was a professional (creator/business) account and the connection had publish permission, not just read. I also keep a human step in the middle: Claude prepares the post, I look at the exact photo and caption, and only then does anything go live. Happy to share how I set it up if you want the steps.
```

**#3 r/automation, social outreach (1yd5pz6)**
```
What worked better for me than cold DMs was starting from people who already raised their hand: someone comments a keyword on a Reel and gets a DM back with what they asked for. Since they asked for it, they actually open the DM, even when it lands in their requests folder. ManyChat does this, and I ended up running my own small version on Cloudflare with Meta's API for our account. Happy to share how I set it up.
```
[verify: Cloudflare + Meta API is our real setup per CLAUDE.md section 3b.]

**#4 r/ClaudeAI, token usage (1yexo83)**
```
I had the same feeling that my instructions were ignored. What changed things for me was taking those decisions away from Claude: I pick the model before I start, one session per task, and I end each session with a short handoff note instead of asking it to manage its own usage. I also trim big pastes before sending them. At least in my case that did more than any plugin. Happy to share the handoff format I use.
```
[verify: handoff file = our STATUS.md habit; compression = our token-compression step.]

**#5 r/ClaudeAI, Cowork credits (1yet89z)**
```
This happened to me when a project kept growing: every turn re-reads everything, so a big project plus helper tasks adds up fast. What fixed it for me was keeping the stable context in a short notes file and starting a fresh chat for each job instead of continuing one long one. It's a boring change but my limit lasted noticeably longer. Happy to share how I structure the notes file.
```

**#6 r/ClaudeAI, new Pro user (1ydf2iz)**
```
When I started, the order that worked for me was: one Project with who I am and how I want answers, then one real repeated task, and only later skills and MCPs. Every connected tool seemed to add overhead, so I only kept the ones I used daily. For tokens, a fresh chat per task helped more than any trick. Happy to share the short list of setups I'd try first if that helps.
```

**#7 r/ClaudeAI, noob automations (1ydyc47)**
```
I'm not a developer either, and a couple of those are real in my experience: Claude helps me write and plan our Instagram content, and a small automation replies with a DM when someone comments a keyword on a Reel. What made them work was picking one boring task first and keeping a human approval step before anything is sent or posted. I'd treat the viral-reel and email-all-day demos with caution, since they skip the debugging. Happy to share how I set the DM one up.
```
[verify: Nikola is happy to say he does not code.]

**#8 r/AI_Agents, first project (1ycysfd)**
```
My first non-dev project was a small comment-to-DM bot for our Instagram account, built with Claude. It's live now, so I'd call it finished, though it still needs the odd fix. The slow part wasn't the code, it was Meta's app permissions and access tokens. Keeping the first project boring and testing it with a real comment before announcing it saved me a lot of time. Happy to share how I set it up.
```
[verify: "slow part = permissions/tokens" is inferred from our notes (token errors, app Live status).]

**#9 r/ClaudeAI, lawyer personal software (1ydsvtb)**
```
Non-dev here too. The personal software that earned its place for me was the kind that runs without me: a small automation that answers people who comment a keyword on our Instagram with a DM. Apps I use once a week faded, ones that save me a repeated chore stuck. At least for me, "what do I do every week by hand?" was a better prompt than "what should I build?". Happy to share how I built the DM one.
```

**#10 r/ArtificialInteligence, practical AI for a lawyer (1ycryxb)**
```
What clicked for me as a non-technical user was picking one repeated job and giving Claude my own earlier example to copy. For your "change names and addresses" documents that could mean pasting a past filing and telling it to change only the marked details, then checking the result line by line. I'm not sure how this fits legal confidentiality rules, so I'd check that before pasting client material. Happy to share how I set up my repeated jobs.
```

## 4. Tracker
`/home/claude/the-exact-method/workspace/community/mining/pipeline.csv`

## 5. Next sweep
- Search Instagram-side wording: "ManyChat pricing", "ManyChat alternative", "Instagram auto reply comments", "link in bio keyword", "comment GUIDE" in r/InstagramMarketing, r/Instagram, r/ContentCreators, r/Manychat, plus r/SideProject posts that mention "paying for ManyChat".
- Search Dots and Cowork asks in r/ChatGPT, r/ChatGPTPro, r/ClaudeAI ("how do you use Dot", "Cowork non-developer", "Claude Design"), and try Claude "Install as app" and "poster" wording for drop 2 votes.
- Re-check this week's replies and 2-day-old limit threads ("weekly limit", "hit my limit", "token usage") in r/ClaudeAI, r/claude, r/Anthropic; open only posts under 24 hours old to beat the competition.

## Competitor signals seen (not leads)
- r/indie_startups 1yezgeq (0.1 d): open-source ManyChat alternative "TinyChat" on Cloudflare Workers, MIT, 0 comments.
- r/sideprojects 1yd41lw and r/SideProject 1ycnrja (2.5 and 3.0 d): a comment-to-DM tool by a builder.
- r/InstagramMarketing 1yc2itn (3.8 d): builder seeking creators for a DM automation + bio page tool.
These show others sell or give this away; our edge is the written-up, non-coder walkthrough.
