# Drop 3 research, DEMAND lane (14 Dec 2026, rewritten with real Reddit data)

Method: the user's own Reddit account in Composio (toolkit reddit, account reddit_nael-clear). Read-only: REDDIT_SEARCH_ACROSS_SUBREDDITS (sort new, time_filter month, then cut to created_utc >= 30 Nov 2026) and REDDIT_RETRIEVE_POST_COMMENTS (top comments, depth 1). Nothing posted, voted or messaged. No paid credits, no new connection. About 25 search queries across r/ClaudeAI, r/ChatGPT, r/ChatGPTPro, r/smallbusiness, r/Entrepreneur, r/freelance, r/socialmedia, r/content_marketing, r/SideProject, r/n8n, r/automation, r/AI_Agents, and 18 threads read.

Limits (be honest about them):
- Search is keyword based and capped (20-40 per query), so counts are "found", not "all that exist". Treat as lower bounds.
- Dates: created_utc is from the API. Where I show a date without epoch it is converted from created_utc (UTC). "~" = I derived the day from the epoch gap to now (1797247842), not read from the API.
- Quotes are verbatim from the API text (post text or top comment). Post bodies were cut at ~600 characters by me; comment text cut at ~300. Quotes are shortened with "..." where I trimmed.
- r/smallbusiness has a lot of promo posts and one visible astroturf (the 1yhbn60 thread contains a "second account" self-comment). Treated that thread as a real ask (the cleaning-company owner post is genuine in form) but flagged it.
- Not checked: r/n8n and r/automation gave mostly builder-side posts, no clear non-coder asks in the window. HN is developer-only (see first draft).

## Ranked clusters

### 1. "I run a small business or solo job and don't code. What do I actually set Claude up to do for me?" (business-operating setup)  -- VERIFIED, 10 separate asks
Job in their words:
- "I'm not a developer or anything but im gonna start using Claude code and want some inspiration on how to use it to the fullest potential... I'm a full time university student who also has a full time job in an executive position who also has founded... a couple of nonprofits." r/ClaudeAI, 13 Dec 2026 23:19 UTC (created_utc 1797203980), 42 comments, score 62. https://www.reddit.com/r/ClaudeAI/comments/1yk83ka/how_can_i_use_claude_code_to_better_my_life_as_a/
- "I own a small renovation company. I use claude currently... Claude no writes my invoices, proposals, and estimates... It writes my facebook posts. What else can should I do with it?" r/ClaudeAI, ~12 Dec (1797082426), 14 comments. https://www.reddit.com/r/ClaudeAI/comments/1yj3ygz/ideas_for_a_simple_man/
- "Run a 6 person cleaning company. So far I only use ChatGPT to rewrite angry customer emails so I don't sound angry back lol. Feels like I'm missing the obvious stuff." r/smallbusiness, 10 Dec 2026 06:07 UTC (1796882828), 16 comments. https://www.reddit.com/r/smallbusiness/comments/1yhbn60/small_business_owners_whove_actually_started/ (flag: contains a promo self-comment)
- "We never built systems that run without me, so everything comes back to me." (11-person engineering firm owner, non-programmer) r/ClaudeAI, ~3 Dec (1796340596), 37 comments. https://www.reddit.com/r/ClaudeAI/comments/1yc8smj/
- "I have about 25 different projects... I want to connect all these md files like a big brain but projects dont work like that." r/ClaudeAI, 11 Dec 2026 (1796989146), 23 comments. https://www.reddit.com/r/ClaudeAI/comments/1yi9ge4/how_to_best_use_claude_cowork/

Separate asks found in the last 14 days (10):
1. https://www.reddit.com/r/ClaudeAI/comments/1yk83ka/ (13 Dec, 1797203980)
2. https://www.reddit.com/r/ClaudeAI/comments/1yj3ygz/ (~12 Dec, 1797082426)
3. https://www.reddit.com/r/smallbusiness/comments/1yhbn60/ (10 Dec, 1796882828)
4. https://www.reddit.com/r/ClaudeAI/comments/1yc8smj/ (~3 Dec, 1796340596)
5. https://www.reddit.com/r/ClaudeAI/comments/1yi9ge4/ (11 Dec, 1796989146)
6. https://www.reddit.com/r/ClaudeAI/comments/1ygds2a/ "How do you maximize Claude Pro Max if you're not a coder or programmer?" (~9 Dec, 1796779048, 21 comments)
7. https://www.reddit.com/r/ClaudeAI/comments/1yfycjx/ "Anyone using Claude to create an AI Administrator for their business?" ("My only admin staff member left the business last month so i have been trying to automate as much as possible with AI.") (~8 Dec, 1796739375, 28 comments)
8. https://www.reddit.com/r/ClaudeAI/comments/1ydsvtb/ "Pro subscriber here: what are your best daily uses of Claude..." (~5 Dec, 1796506574, 40 comments)
9. https://www.reddit.com/r/smallbusiness/comments/1yjb2g9/ "How are you deciding which parts of your business to automate first?" (~12 Dec, 1797102033, 34 comments)
10. https://www.reddit.com/r/ClaudeAI/comments/1ydstd0/ "Best workflow to reduce token usage in Claude Cowork? (Managing a 9-pillar Instagram account with Excel & Canva)" (~5 Dec, 1796506384, 20 comments)

What answers they got and why they fall short:
- Top comment on #1 (score 37): "Of course! I'd be happy to help! Why don't your start by telling me what you're passionate about?" and (21) "Have you tried asking Claude how it could help with the same info you put here?" Jokes, no setup.
- #6 top answers: "Congratulations on getting Max. You are now a coder, just click Claude code and ask it how it can improve your workflow" (12) and "Maybe just downgrade?" (7). One useful answer: "One Project per recurring job, not one giant Project for everything" (26).
- #4: top answers say the owner should hire "an experienced software engineer" or "a consultant", and "Claude Code is a builder, not a production system". Correct, but leaves a non-technical owner with no next step.
- The useful answers repeat the same pattern (STATUS.md per folder, CLAUDE.md at the top, an INDEX.md, a read-only morning briefing, turn anything explained twice into a skill) but as one-line tips with no steps, no files, no test. Example: "every project gets its own folder with a STATUS.md that Claude reads first and updates... my favorite daily one is a read-only mornin..." (#8, score 37).
- #3 answers: list of ideas (intake, review requests, reminders), no build.
- #2 answers: list of ideas (change orders, review requests, checklists), no build.

Setup we'd build ("AI chief of staff folder for a solo business", 60-90 min, no code):
- Claude Cowork (or Claude Projects on free/Pro) pointed at one folder with: CLAUDE.md (business facts, prices, rules, "draft only, never send"), INDEX.md, STATUS.md, a voice file, and 3 skills the member picks from a menu: quote/estimate, customer reply, weekly "what needs me" briefing.
- Draft-only rule everywhere (matches what the best commenters say). Free tools: Claude Pro (member's own), Google Drive/Docs. Optional: Gmail read-only draft step.
- Member ends up with: a working folder, 3 tested skills, a Monday briefing, and a one-page "what I never hand off" list.
Effort: M. Demo-able: one fake small business from blank folder to briefing in one sitting.
Risks: Cowork/Claude feature names and limits change fast (check before Mon 21 Dec); usage limits (several threads complain about Cowork burning credits, #10 and "Running out of usage credits while using Cowork" 1yet89z, ~7 Dec, 23 comments); needs member to have a paid Claude plan; do not promise "runs the business".

### 2. "Clients/readers can tell it's AI. Make it sound like me, consistently."  -- VERIFIED, 1 strong ask + 4 adjacent posts
Strong ask:
- "I just had a client push back on a batch of deliverables because the drafts sounded too much like ChatGPT... Right now I spend almost two hours per piece manually rewriting line by line... I have tried feeding it huge blocks of my past writing and building long negative word lists in custom instructions, but the underlying rhythm still leaks through after a few paragraphs." r/ChatGPTPro, 11 Dec 2026 19:04 UTC (1797015877), 101 comments. https://www.reddit.com/r/ChatGPTPro/comments/1yijkhd/clients_keep_spotting_the_chatgpt_tone_how_do_you/
Adjacent (answers or demos, not asks, but show live interest):
- "'Make it sound like me' needs more than adjectives in custom instructions" r/ChatGPTPro, ~12 Dec (1797100542), 10 comments. https://www.reddit.com/r/ChatGPTPro/comments/1yjaijs/
- "Same request, with and without a VOICE.md file" r/ClaudeAI, 14 Dec 2026 04:02 UTC (1797220978), 6 comments, score 3-4. https://www.reddit.com/r/ClaudeAI/comments/1ykdkit/
- r/ClaudeAI 1yi9ge4 (cluster 1 #5): the poster keeps "voice profiles for various things that I use-like emails, articles, feedback reports".
- 1ykbkcu "When does a reusable ChatGPT prompt need a Project instead of a template?" r/ChatGPT, 14 Dec 02:14 UTC (1797214465), 5 comments.
Direct asks counted: 1 (plus 4 adjacent) in the window. Lower than I guessed, but the one thread is big.
Answers and why they fall short (1yijkhd top comments): "have you considered... Just writing it yourself?" (score 132), "Give it writing samples and tell it to emulate that style" (29, which the poster already said failed), "I like that they can tell. Good on them for pushing back the slop" (27), "add to custom instructions the specific writing rules I want" (18). Nobody gave a tested system, a blind comparison or a way to stop drift past a few paragraphs.
Setup: Voice Kit in a Claude Project / custom GPT: sample selection rules (what makes a good sample), measurable style rules (sentence length range, opening patterns, banned structures, with examples, not adjectives), a self-check pass, and a before/after test on 3 real tasks. Free: Claude/ChatGPT, Google Doc.
Effort: S. Demo-able, strong visual (side by side).
Risks: overlaps our free Plain Voice guide; "sounds human" claims must be calibrated (no detector guarantees). Best used as a module inside cluster 1.

### 3. "I can't keep up posting. Make AI do the weekly batch without it looking generic."  -- VERIFIED, 7 asks
Quotes:
- "I have recently been neglecting social media (Instagram and LinkedIn) and have noticed a drop in clients. I tried using automation and AI, but the results were not what I expected." r/smallbusiness, ~12 Dec (1797089924), 47 comments. https://www.reddit.com/r/smallbusiness/comments/1yj6jzg/
- "I run a small online furniture store. I usually have product photos ready, but turning them into Instagram posts and Pinterest pins takes longer than I expect... posting is the first thing I put off." r/smallbusiness, ~10 Dec (1796889914), 35 comments. https://www.reddit.com/r/smallbusiness/comments/1yhdhmu/
- "I tried turning our existing blog tips and customer questions into short clips manually in an editor, and it ate up my entire Sunday just to finish three videos." r/content_marketing, ~13 Dec (1797142057), 22 comments. https://www.reddit.com/r/content_marketing/comments/1yjnxhk/
- "I'm pretty new to AI stuff... connect Claude to my Instagram through Composio. It can read my stats, but I haven't figured out how to get it to schedule or publish anything." r/ClaudeAI, ~3 Dec (1796323305), 16 comments. https://www.reddit.com/r/ClaudeAI/comments/1yc1tkf/
Asks (7): 1yj6jzg, 1yhdhmu, 1yjnxhk, 1yc1tkf, plus https://www.reddit.com/r/socialmedia/comments/1yi258n/ (creator posting 5x/day, "the issue isn't producing content, it's finding the time to consistently upload, write captions, and publish", ~11 Dec, 1796961696, 55 comments), https://www.reddit.com/r/socialmedia/comments/1yf17op/ ("How do you keep one calendar when each app has its own schedule?", ~Dec 4, 1796644014, 18 comments), https://www.reddit.com/r/smallbusiness/comments/1yi1fg3/ (on-brand content without a designer, ~11 Dec, 1796959364).
Answers and why short: "Batching one short session a week" (score 5), "Social media is lazy-man's marketing... touch grass" (1), "hire a social media manager" / scheduler tool names (Buffer, Hootsuite). Good advice (batch, one photo two crops) but no AI setup; the one ask that did try AI (1yc1tkf) got "keep the publishing part away from the AI, that's where the permission mess lives" and a note that Instagram API publishing needs a Business/Creator account linked to a Facebook page.
Setup: Monday 60-minute batch: member's photos/customer questions/past posts → Claude Project with voice kit + platform rules → 4-6 posts and captions → member approves → free scheduler (Meta Business Suite or Buffer free). Draft-only on publishing.
Effort: M. Demo-able. Risks: crowded; close to drop 2 (animated Reels) and the repurposing idea; scheduler free-plan limits change (check); avoid promising growth.

### 4. "ChatGPT/Claude keeps changing the parts that must never change" (locked templates: invoices, quotes, standard documents)  -- VERIFIED, 3-4 asks, small
- "I use ChatGPT to create invoices for my business using a master template. However, every time I generate a new invoice, it keeps changing important details such as my phone number, GST number, bank account details, and even the formatting." r/ChatGPT, ~1 Dec (1796157357), 6 comments, score 2. https://www.reddit.com/r/ChatGPT/comments/1yaee6k/
- "How Can I Maintain Tutor Consistency Across Chats in a ChatGPT Project?" r/ChatGPTPro, ~4 Dec (1796663048), 14 comments. https://www.reddit.com/r/ChatGPTPro/comments/1yf8g73/
- "What am I doing wrong with GPT? Why can't I achieve the same quality as other people?" r/ChatGPTPro, ~8 Dec (1796842867), 58 comments. https://www.reddit.com/r/ChatGPTPro/comments/1ygxxvd/
- 1ykbkcu (above).
Answers: the best one (1yaee6k) is right: "keep the template as a word or google doc with placeholders like {client} and {items}" and "naming the only fields it's allowed to touch". Short because it is one comment, not a tested setup.
Setup: "fill-in-the-blanks" kit: template with placeholders, a fields-only rule, a stop-and-ask rule, a 5-item check, test with 5 invoices. Effort S. Risk: small topic, low money pull alone. Best as a module in cluster 1.

### 5. "My context lives in 3 places. How do I keep Claude and ChatGPT (and my files) in sync?"  -- VERIFIED, 4 asks, partly developer
- "problem is each one knows a different version of me... genuinely want to know what works, my current setup is held together with tape" r/ClaudeAI, 13 Dec 2026 16:27 UTC (1797179254), 7 comments. https://www.reddit.com/r/ClaudeAI/comments/1yjyu86/
- "I have $20 accounts on both Claude and Chatgpt, as they both do different things for me" ("Coordinating work between Claude and ChatGPT") r/ClaudeAI, ~4 Dec (1796669759), 37 comments. https://www.reddit.com/r/ClaudeAI/comments/1yfbcns/
- https://www.reddit.com/r/ClaudeAI/comments/1ygro09/ ("how do you manage or think about context when working in projects?", ~8 Dec, 1796827423, 9 comments)
- https://www.reddit.com/r/ClaudeAI/comments/1yd7px4/ (Claude Pro on Cowork plus another AI, ~5 Dec, 1796441912, 6 comments)
Answers: "shared folder with Markdown files" and "MCP server in front of your notes" (the latter is a self-promo of a tool), "Treat context like an environment variable". Fall short: no step-by-step for a non-coder, and the MCP route needs setup and trust.
Setup: one master "About me/my business" Markdown note + per-tool paste rules + a weekly sync ritual. Effort S. Risk: thin alone; fold into cluster 1.

## Clusters considered and dropped
- Receipts/invoice OCR in n8n (r/n8n 1yk0npc, 13 Dec): builder showing a solution, not an ask; developer-grade.
- "AI agent reliability / ops" (r/AI_Agents): developer asks, wrong audience.
- Client acquisition for AI/automation freelancers (r/smallbusiness 1yjz8h3, 1ygjsqa, 1yk5fax): high volume but not an AI setup; not buildable as a no-code setup.
- Claude usage/limits/Cowork credit burn (1yet89z, 1ydwmf2, 1ydstd0): real and recurring, but covered by The Limit Fix guide already.
- Claude testing an app as a user (1ygmgpn): developer ask.

## Recommendation
Build cluster 1 as the drop, with clusters 2, 4 and 5 as modules (voice file, fill-in-the-blanks documents, one context note). That gives one story ("what to set Claude up to do for a solo business, in one sitting") backed by 10 separate asks in 14 days, weak top answers ("ask Claude", "downgrade", "hire a consultant"), and a demo. Cluster 3 (weekly social batch) is the strongest standalone alternative (7 asks) if the team wants something closer to creators; check overlap with drop 2.
Check before locking: the exact current Cowork/Projects feature set (several December threads, e.g. 1yir06o "Can someone explain the new Claude Projects?", 1yjclf8 "Changes to Claude Projects removes User Agency...", show recent changes), and plan limits for a free vs Pro member.
