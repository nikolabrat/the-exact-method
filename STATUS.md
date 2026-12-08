# Status and calendar (keep this current)

Every chat that finishes or changes something updates this file and pushes it (branch `references`).
Dates are Europe/Sofia. Last updated: 7 Dec 2026.

- **30 Nov: idea mining Round 1 done.** Report (Docs): https://claude.ai/artifact/TCPEPFv5zG6drYJkvUcHDT · brief: `scripts/mining-brief.md`. Key: one spoken CTA at 88-96% ("If you want X, just comment WORD and I'll send it over", guide/PDF reward, no "follow") = median 2.0-2.2% leads vs ~1% otherwise; length 28-45 s; remake @tiarnan.ai "Claude just killed X" format first; PDF ideas: secret-codes cheat sheet, stop-the-yes-man, Plain Voice re-angle (nicksadler 9.7% leads), Claude-limit saver, ChatGPT→Claude switch. Week goal: 1k+ views on one Reel + first lead. Spent: Apify ~$1.82 of $5 (Nov), ScrapeCreators own account 100/100 credits used (connected in Composio, alias own), Composio wallet empty. Round 2: done, see next line. rea-video is slow here (5-10 min per video, one at a time, 8 GB RAM): use faster-whisper + frame sheets for most, rea-video for the top 2-3.
- **30 Nov: idea mining Round 2 done** (same report, section "Round 2"). Strongest trend: Claude usage limits + "Claude does [everyday fix] for free" (Wi-Fi: @youhadmeatllm 12k followers, 2.15M views, 274x; same script viral twice). Next Reel: Claude-limits topic in the Wi-Fi video's structure (status chip per beat, exact prompt on screen, proof number, "But the craziest part?" rehook, spoken CTA at the end), 35-45 s, plus PDF "Make your Claude limit last 3x longer". Try the two-voice skeptic format (@skillwars.ai) with Sage + Brick. CTA rule (212 Reels): spoken + at the end = 2.15% median leads vs 0.85% caption-only. Reference videos: `video/mining-r1r2/`. Budget left: Apify ~$1.74 (Nov), ScrapeCreators 1,160 credits. Round 3 = hooks-only mining on animated explainers.

- **29 Nov: setup fixed.** setup.sh no longer installs plugins/hooks (it was blocked as "Undermining Oversight"); Caveman (in repo, Apache-2.0) and AgentOne (fetched from upstream, licence "all rights reserved") are plain skills. New skill **find-skills** (vercel-labs/skills, MIT, in `skills/find-skills/`): `npx -y skills find <query>` works from the cloud chat. Project instructions now name the exact actions (push access, setup.sh, pushes) and a new-skill rule (every new skill goes into setup.sh). If a start step is still blocked, paste the start message with the exact actions as the first message. AgentOne's own compress CLI isn't installed (plugin-only), so the skill is guidance only. **P-4 for Mon 30 Nov was not built on 29 Nov** (container still to make).
- **29 Nov: rea-video installed** (skill + CLI, in setup.sh). Test on P-6: "code / template render 92%", screen recording found, 45 subtitle lines, 7 SFX on text pops (correct). **Kallaway's "CTA Strategist" is not public**: he sends it to people who comment "CTA" on his video. User: comment CTA there, then attach the file in a chat so it gets added to setup.sh.

- **Own comment-to-DM bot (built 24 Nov, testing):** Cloudflare Worker `exact-dm` (https://exact-dm.theexactmethodhq.workers.dev, code on branch `bot`, auto-deploys on push). Meta app "Exact Method DM" (id 1400181691959713, Live, Unified login, business portfolio "The Exact Method"), @theexactmethod = Instagram Tester, token in Cloudflare secret `IG_TOKEN` (system-user, never expires), webhooks comments/messages/messaging_postbacks. Flow: intro [Send it] → follow ask [I'm following] (skipped if they follow) → Gumroad keywords (NARROW/METHOD/PLAIN/VIDEO): guide + pointer · email keywords (PROMPT + future): "lmk which email" → Kit form email (form "IG PROMPT (DM bot)" 10238346) → DM "Sent ✅ check your inbox"; existing Kit subscribers get the freebie in the DM. Kit: account theexactmethodhq@gmail.com, Creator trial (14 days, then free Newsletter), secret `KIT_API_KEY`, tags `ig-<KEYWORD>`. Log: `/log`.
  - **25 Nov evening: the DM bot is official.** Kit/email flow removed (Kit never sent the email); flow = intro → follow (skipped for followers) → Gumroad link in the DM, PROMPT gets both prompts in the DM. KV write limit fixed (all state in the Durable Object). Old 2-hourly DM task trig_01TXEiDaG5Eg9imrwsLbhUd3 switched off. User may cancel the Kit trial and delete the KIT_API_KEY secret. Optional: PROMPT prompts as a free Gumroad product (ask first).
  - Later: send Kit emails from hello@theexactmethod.com instead of Gmail (Kit warned about deliverability; DNS in Cloudflare, ask first). Optional paid: Cloudflare email sending ($5/mo) so existing subscribers also get freebies by email.


## Week goals (set every Monday)
- **Week of 7 Dec:** (1) a Reel with 2,000+ views; (2) at least 1 paying member in The Exact Lab.
  Tue 8 Dec: connect the funnel to the Lab (bot last-DM line, Gumroad thank-you text, last page in each free PDF); post in Bulgarian AI Facebook groups. Research 7 Dec on how paid communities grow: see the chat (freemium tier, other Skool groups, Discovery = growth speed).

## Daily routine (every day)

- 20:00 the day's Reel goes out (one-shot publish task). The user uploads the TikTok version by hand
  (`<id>-tt` file, "DM me KEYWORD" caption, AI-generated label on).
- 20:17 the pins task posts 3 pins (b46, 1-14 Dec; 7 of the 42 are cheat-sheet test pins, compare saves vs standard pins around 21 Dec).
- Every 2 h (08-22, plus 00:48) the keyword task DMs people who commented NARROW / PLAIN / VIDEO.
  When a new Reel uses a keyword with a new promise, add its pointer line to that task's prompt.
- Morning check: yesterday's Reel stats (reach, skip rate, avg watch, saves, shares) into the log below.
- Buyer conversations this week (see Outreach).

## Calendar

Rhythm (from 19 Nov): 5 Reels a week, Mon-Fri. Plan Nov 30 – Dec 31 from idea mining R1+R2 (schedule page has the notes). Rules: 28-45 s, one spoken CTA at the end, hooks from the small-account patterns. Weekends: no Reels; strategy and content-quality work. Sunday builds Monday's Reel.

| Day | Reel (20:00) | Also that day |
| --- | --- | --- |
| Mon 16 Nov | W-5 · Stop typing the same rules (PLAIN), scheduled | Plain Voice PDF switch (laptop chat) before 20:00; TikTok upload of W-5 |
| Tue 17 Nov | A-1 · Stop asking "are you sure?" (METHOD → The Narrowing Method), rebuilt from scratch, 58.7 s, scheduled | TikTok upload of A-1 (laptop: Videos/TikTok versions). **N-7 real run** (AI run for Thu's Reel) |
| Wed 18 Nov | V-2 · Stop hunting for mistakes (VIDEO → The Video Brief, section 10 p12), new script, 28.1 s, first short-Reel test, scheduled (container 18079389593505069) | TikTok upload of V-2 (laptop: Videos/TikTok versions). Log V-2 stats 19 Nov |
| Thu 19 Nov | N-7 · Never sell ChatGPT's first idea (NARROW → section 03 p4), new script, hook 100, 30.0 s, real run 19 Nov, scheduled (container 18079790555505069) | TikTok upload of N-7 (laptop: Videos/TikTok versions). **P-4 real run**. Log N-7 stats 20 Nov |
| Fri 20 Nov | P-6 · Never send ChatGPT's first draft (PLAIN → sections 04 + 05), new script, hook 92.6, 24.1 s, 3 real runs 20 Nov, scheduled (container 18080082737505069) | TikTok upload of P-6 (laptop: Videos/TikTok versions). Log N-7 stats (24 h) and P-6 stats 21 Nov |
| Sat 21 Nov | none | **Strategy day**: next Short Form Growth System emails → update growth-system. **First Idea Mining** (growth-system §10, ig-viral skill): watchlist of 10-15 accounts serving our buyer, their Reels from the last 30 days with outlier score ≥ 1, ≥ 25,000 views, engagement ≥ 2%; top 5-7 winning topics; shortlist of 10-20 ideas (topic + our new seed from a real run + link to the outlier) in `scripts/idea-shortlist.md`. Analyse each with the 5 questions |
| Sun 22 Nov | none | **Hook mining first** (growth-system §12, from Day 3): from the outliers in `scripts/idea-shortlist.md`, write each one's text hook, frame-0 visual and spoken hook, check alignment, and keep the hook structures that won in `scripts/hook-bank.md`; pick W-7's hook from it. Then **build Mon's W-7** with the new rules: pick its idea from the outlier shortlist (remix: keep 8-10 of the outlier's 11 bricks, change 1-3), full §11 structure at 40-60 s (hook, lock-in, body 1 with 3-5 sentences of proof, rehook, body 2 with 3-5 sentences of proof, CTA); each body block states its surprising point out loud and explains why it works, schedule for Mon 20:00 (container valid 24 h: create it after ~20:00 Sun). **N-8 real run** |
| Mon 23 Nov | ✅ W-7 · 2 prompts built this calculator ($17 pack) | Scheduled 20:00 (container 18081153728505069, task trig_01PXKcCFgw6A2W5NbwDP4NY3). PROMPT rule added to the DM task. Laptop folder done. **User: upload TikTok version.** Log stats 24 Nov |
| Tue 24 Nov | ✅ N-8 · Stop paying for 3 AI tools (NARROW → section 03 p4), real runs 12:27/12:28, 67.6 s, hook 94.8, 14 QA fixes | Scheduled 20:00 (container 18081397130505069, task trig_01Cvv4rpws7fsizNT8mHh9aF). DM task: N-8 pointer added. Schedule page + laptop folder done. **User: upload TikTok version.** Log stats 25 Nov. **Next: build our own ManyChat (comment-to-DM bot)** |
| Wed 25 Nov | ✅ V-3 · Stop editing your Reels (VIDEO → section 07 p9), idea 19 (Reel built from its own 6-block brief), 76.8 s, brief-card spine + rail, 106 real SFX, −14.2 LUFS; audit fixed overlaps/mistimings, pointing pose dropped so captions stay full width | Scheduled 20:00 (container 18081746135505069, task trig_01WZ8QRN7q8skECd7fe2XfXi). Bot + 2-hourly DM task: V-3 pointer ("6-block brief"). Schedule page + laptop folder done. **User: upload TikTok version.** Log stats 26 Nov. Still open: bot PROMPT retest, N-9 real run |
| Thu 26 Nov | ✅ P-5 · 2 AIs, 2 signatures (PLAIN → sections 05-07 p6-8), hook 93.8, 63 s. Real runs 26 Nov in Chrome (same soap-email prompt): ChatGPT default 4 "!", bold, dash, "Don't miss out"; Claude default 3 emoji, list of 3, "means the world"; both "the perfect time". With Plain Voice: Claude clean (0 emoji, real dates); ChatGPT dropped bold + dash, kept 4 "!" (email draft view). Gemini errored 3× → dropped (user call). Captions/cues on ElevenLabs forced alignment, 82 SFX (69 distinct), −14.1 LUFS | **Batch 2 test** (one change: frame 0 = real ChatGPT chat, split screen, Sage small below). Scheduled 20:00 (container 18082084103505069, task trig_01BC5surYoX7UcmQJLZJo4Qy). Bot: default PLAIN pointer fits (caption has no "candle shop"). Schedule page + laptop folder (+ Raw footage/P-5 runs) done. **User: upload TikTok version** (DM-keyword + AI label). Test project "Plain Voice test (P-5 run)" left in the Claude account (can delete). Log stats 27 Nov; compare skip rate with N-8/V-3 (~94%) |
| Fri 27 Nov | ✅ N-9 · First 100 visitors: 6 places vs 1 (NARROW → section 03 p4), real runs 27 Nov (1-line ask → 6-channel chart "not a guaranteed forecast"; 3 steps, web search on → Facebook groups), 81.6 s, 69 real SFX, −13.9 LUFS. Mono caps labels replaced (user: never small thin caps again) | Scheduled 20:00 (container 18082310030505069, task trig_01MAeQjUtpXKavKsdYRCRMBQ). Bot pointer for "first 100 visitors" deployed. Laptop folder + schedule page done. **User: upload TikTok version.** ig-media/n9tmp still to delete (cleanup was blocked). |
| Sat 28 Nov | none | |
| Sun 29 Nov | none | Build Mon's P-4 (create the container after ~20:00) |
| Mon 30 Nov | ✅ P-7 · One line took ChatGPT's email from 9 AI giveaways to 0 (PLAIN → section 04 p5 + 05 p6), same 20 Nov runs as P-6, Wi-Fi status chip per beat + real result on frame 0 (tiarnan), spoken CTA at the end. 37.7 s, 56 SFX cues, −14.1 LUFS. Audit: workspace/reels/p7/audit.md (C11 batch-2 split-screen not used: mining replaced it; D7 under 45 s by the new 28-45 s rule) | Scheduled 20:00 (container 18083115161505069 after the mouth fix + captions moved to ElevenLabs forced alignment (whisper was up to 2 frames off), task trig_014iQZGzoNCmEKT6oyY43i6U). Mouth fixed 19:05: P-7 first had P-6's drawn mouth; now the real -mid/-open images (N-9 system). **Rule: every Sage Reel copies Sage from N9.tsx, never P6.tsx**. Bot: candle-shop PLAIN pointer fits; caption carries the exact line. **Published 20:00: https://www.instagram.com/reel/DgX7MUfhR0T/ (media 17946359970403350). PLAIN test from n.lazarovv_ 20:02: sent → follow-ok → delivered (webhook, ~20 s).** **User: upload TikTok version** (Chrome upload is capped at 3.8 MB, so it stays manual). Engagement round 19:40 done from @theexactmethod (Chrome): comments on rubenhassid, trywithmark, cracked.artificial, stm_fast, okaashish (reach) + saib.tech (peer); replies to halajil + migas.maciej under rubenhassid (buyers). ernestosoftware / adam.kelada.media had nothing new. Last pins day: **switch off the pins task**. Log P-7 stats 1 Dec |
| Tue 1 Dec | W-8 · prompt #11 (edit a photo without changing the face), PROMPT, $17 pack | **Pack expanded to 20 prompts** (#11-#20 from the 30 Nov mining, all test-run 1 Dec, log `workspace/pack20/test-log.md`); Gumroad renamed "20 Zero-Ambiguity Prompts", new file + description, bundle renamed, $127 line "everything in the smaller guides" reworded. Laptop folder: new PDF written, **user deletes 4-10-Zero-Ambiguity-Prompts.pdf**. P-7 24 h: reach 20, views 32, skip 45.5%, avg watch 12.7 s. **W-8 ready + scheduled** ("Edit the photo. Keep the face.", 49.2 s, Wi-Fi structure + H7 hook, seamless loop with no tail): real runs on a ChatGPT-made man (kitchen to café, same face; sit-at-a-table ask refused, verbatim). Premise "ChatGPT changes your face" failed our tests, so the Reel claims only what we ran. Container 18083295392505069, publish task trig_012fAfemV7BfyPqSx2FF7MXj (20:00, Sonnet). Bot: PROMPT on captions with "keep the face" sends prompt #11 (p6); W-7 text says 20 prompts. Bot test OK (18:03 PROMPT → sent → delivered). **W-8 at 2 h: reach 75, views 89, skip 81%, avg watch 5.9 s, saves 2, 0 real comments** (P-7 at 26 h: reach 22, skip 56%). Reach fine, hook hold weak: frame 0 = two near-identical photos (no visible change at feed size, no reveal), premise most viewers no longer feel, photo topic off-niche. Lesson: frame 0 must show the change happening; keep photo prompts off the main slots. Recheck at 24 h. **User uploads the TikTok version.** Laptop Videos folder done. **Buyer sweep 1 (17:40, hand-raisers + reddit-automation via Composio Reddit):** ~580 posts from the last 7 days → 45 possible asks → 10 read → 3 picks + 1 spare (r/ChatGPT honest feedback 1y89cy3, r/humanizing 1y94fni [Plain Voice, disclosed], r/singaporestartups 1y6fych [Claude reels], spare r/ChatGPT 1y93515 [image edits]). User posts by hand; log replies here. Start LIMIT PDF |
| Wed 2 Dec | V-4 · Stop typing "make it look professional" (VIDEO → section 13 p15), copied from @beshhq (13x, 2.3% leads): empty 1-13 list on frame 0, fills per beat. 3 real Claude runs 2 Dec (plain / "professional" / ban list pasted). 44.1 s, 45 SFX, -14 LUFS, seamless loop. **Scheduled 20:00** (container 18083569334505069, task trig_017dekAVxn5prgP8kNyxeuH1, Sonnet). Files on ig-media (v4*). Laptop folder done (Insta/TikTok versions, Raw footage/V-4 runs, Reference videos). Schedule page updated. **User: upload the TikTok version** (AI label). Log V-4 stats 3 Dec. **Buyer sweep 2 (19:05):** 258 posts from the last 7 days (21 searches) → 14 asks → 4 threads read → 3 picks: r/ClaudeAI 1yaz6hg (ZacDFilms-style shorts on Pro) [VIDEO], r/ClaudeAI 1y9uksd (motion videos, where to start) [VIDEO], r/PromptEngineering 1ya9ln7 (YT scripts without AI tone) [PLAIN]. Skipped r/NewTubers 1ya9jpq (AutoModerator redirects AI posts, hostile replies). Reddit blocks Gumroad links: DM theexactmethod.com/<guide>/ links instead; the $17 pack and Specialist Method need their own site pages before they can be offered on Reddit. **Buyer-intent sweep (19:45, paid methods):** 201 posts (9 searches) scored for buying signals → 5 with a real signal, 0 shopping for a course or paid system. Profiles: founder wanting an investor-ready model workflow (r/ClaudeAI 1yaqweb, picked, Narrowing reply), freelancer losing afternoons humanizing client drafts (r/Solopreneur 1y8p3kn, 27 replies, skipped), one-person airport PM wanting prompts for a recurring workload (r/PromptEngineering 1y9s03q, Specialist profile, 17 replies, skipped), paying Plus user ranting (r/ChatGPT 1yara4v, skipped). Lesson: paid-method buyers show up as people with work stakes asking how; free guide first, the paid offer goes by email. **Engagement round 2 Dec 19:50** (from @theexactmethod, 3 comments, all verified live): rubenhassid DgPoTzTM3BF (decision-first answers), saib.tech DgbrkQZNA72 (SSD speed after cache), stm_fast Dgc7xVWPIdX (Galaxy Buds only?). Skipped okaashish (caption gives nothing to react to), cracked.artificial (jailbreak tool topic). The DM-for-guide person viewed The Video Brief on Gumroad, not downloaded yet. **Reach diagnosis 2 Dec 20:30:** Account Status all green (no limits); bot ruled out (drop began 20 Nov, before the bot). Plain Voice Reels stall at ~20 reach every time (P-6 24, P-5 19, P-7 22); other topics 60-130 with 74-95% skip. Cause: we copied winning hook shapes onto small product topics. **Decision (user, 2 Dec):** (1) idea mining Round 3 tonight: hooks-only, animated/faceless explainer Reels (say the Apify cost first; $3.20 left this month); (2) Thu 3 Dec: LIMIT PDF + L-1, a beat-for-beat recreation of a proven Claude-limits outlier; (3) from then on every Reel comes from the Round 3 shortlist. Pause Plain Voice Reels (P-8 10 Dec) until then. **Round 3 done (21:10-21:40):** workspace/research/mining-r3-2026-12-02.md. 1,900 reels / 161 creators → 178 outliers → 45 faceless winners transcribed. Top patterns: "Claude can now fix [everyday thing] for free", "Claude just killed [expensive thing]" + skeptic, $20 plan = $100 plan (3 creators), "one Claude skill makes unlimited animated reels" (leads 6-7%), "Why does ChatGPT [annoying behaviour]?". Reel shortlist of 6 in the file; L-1 tomorrow recreates @skillwars.ai token-problem Reel. **Round 4 + strategy change (21:22-23:30): copy winning Reels directly.** Last Apify credit used ($0.13; Apify now $4.98/$5 until 28 Dec). 37 new creators → 49 outliers; 14 proven references downloaded (`video/mining-r4/`, also laptop Reference videos), rea-video + shot review on all 14 (`workspace/research/r4-breakdowns/`), beat sheets in `copy-sheets-r4.md`, ranked copy queue + rules in `copy-playbook-r4.md`. Limits topic now proven by 6 creators. **L-1 (Thu 3 Dec) = direct copy of @chenbuildsai LIMIT Reel (276k + re-upload 109k, 3.3% comments, 24.6 s, our paper style)**, draft lines in the playbook; verify on our run: /advisor (real, docs), Haiku 5.5 90% cheaper only ≤100k-token prompts. Next copies: skillwars $20-plan, adilet one-skill (our Sage format, keyword VIDEO), youhadmeatllm Wi-Fi (60 s), Claude-just-killed (Jarvis/architects), 4 MCPs, ash 'agree' (17.6 s). ScrapeCreators ≈760 credits left. **L-1 result (4 Dec 10:16):** 327 views, 3 LIMIT comments (0.9%), 2 went through the bot, 1 download of The Limit Fix = first Instagram lead. Bot follow check worked: both flows logged following=false at step 2, then Instagram returned is_user_follow_business=true on the tap (why=followed); if they're not followers now they unfollowed after. 3rd commenter got the intro and never tapped. Problem = reach, not conversion. **First real download from outreach (3 Dec 18:02):** The Narrowing Method via Reddit DM (most likely the Bulgarian r/ClaudeAI contact, mikezxnotfound). Proof the Reddit approach works: go bigger next week when usage resets (more sweeps, "experience + happy to share" first reply, disclose in DM). **Reddit sweep 3 (3 Dec 13:30, Sonnet agent, 36 searches, 566 posts, 0 rate limits):** picks r/ClaudeCode 1ybq0du (UK BBQ affiliate site, agents burn 10% weekly by Wed) [LIMIT], r/ChatGPT 1yaee6k (business invoices, ChatGPT changes GST/bank details) [prompt help → Exact Method later], r/AIToolsPerformance 1ybrjc0 (faceless channel + automate business on cheapest plan) [VIDEO], r/ClaudeCode 1ybrkks (2 Pro accounts?) [LIMIT]. New reply style: first comment = experience + "happy to share", no product/disclosure; disclose in the DM. The Limit Fix has no site page yet (Reddit blocks Gumroad): DM the helper file text instead. No Plain Voice/Remotion asks found. **Reddit 3 Dec 11:05:** OP of r/ClaudeAI 1yaz6hg (ZacDFilms-style shorts) replied "Cheers, I'll give this a try" to our brief comment; DM with theexactmethod.com/video-brief/ (section 07 p9, section 13 p15) drafted for the user to send. Bot: VIDEO pointer "13-item ban list" deployed | LIMIT PDF done → Gumroad listing (ask user first) + DM bot keyword LIMIT |
| Thu 3 Dec | L-1 · Stop burning your limit (LIMIT → The Limit Fix, section 03 p3). First direct copy: @chenbuildsai LIMIT Reel (276k + re-upload 109k, 3.3% comments), same 6 scenes/beats in our style. Facts: workspace/reels/l1/facts.md (official docs 3 Dec). 29.9 s, EL forced alignment, 86 SFX (+10 dB after user feedback), -14 LUFS. **Scheduled 20:00** (container 18083760908505069, task trig_0193FyFv8wbCgTDDzHSUp7Uj, Sonnet). Files on ig-media (l1*), laptop Insta/TikTok versions done. **The Limit Fix** live on Gumroad $0+ (id ORUI8UYcmd5jj0rLL0g20w==, /l/xjvwrn), PDF in laptop folder; bot keyword LIMIT deployed (pointer section 03 p3). Usage split rule added (CLAUDE.md §0.4): Sonnet agents did facts, PDF, Gumroad, SFX. **User: upload the TikTok version** (AI label). Log L-1 stats 4 Dec. | |
| Fri 4 Dec | N-10 · Why does ChatGPT agree with everything? (NARROW). Direct copy of @ash.ai.builds DeZ8K2Go79h, extended with context + spoken CTA after user feedback (v1 4 lines "said nothing"). Real runs 4 Dec (ChatGPT Temporary Chat): hype prompt → "MASSIVE POTENTIAL 🚀"; limits prompt (5 h/week, €300, no audience) → "1 — Critical: customer acquisition". 25.9 s, map/pins style, EL forced alignment, 67 SFX (levels evened), -14.8 LUFS. **Scheduled 20:00** (container 18083972768505069, task trig_018SJcTZve7tGVfm4Y2B7aU4, Sonnet). Files on ig-media (n10*), laptop Insta/TikTok versions done. Lesson: a direct copy still needs our own proof on screen + context for the example; check our run reproduces the claim before building. **User: upload the TikTok version** (AI label). Log N-10 stats 5 Dec. Bot NARROW pointer for this caption not added (usage). Week done (usage ~5%): next week bigger Reddit sweeps + next copies. | |
| Sat 5 Dec | none | Week 1 review; build CODES PDF; Round 3 hooks-only mining |
| Mon 7 Dec | V-6 · This Claude setup makes reels like this one (VIDEO, pointer no-slop-motion → section 13 p15). Direct copy of adilet-oneskill (46.2 s, 257k). 46.4 s, 171 SFX, -14 LUFS. QA 2 rounds (false 'reels made 3' badge removed, caption ghosting, empty CTA/objection areas). Files on ig-media (v6*, re-encoded yuv420p), laptop Insta/TikTok folders done. v2 after user feedback (caption band kept clear, keyboard typing SFX). Publish task trig_01DvFa79CSdA9z2d6uY36fgV (20:00, Sonnet) publishes ONLY container 18084726467505069 (FINISHED 18:20). 3 older v1 containers exist (finished, unpublished, expire in 24 h): never publish them. **V-6 stats 8 Dec 14:00:** 132 views, reach 115, skip 70.1%, avg watch 4.7 s, 4 comments (1 lead), 1 save. vs L-1 1,419 views / skip 34.6% / 12.3 s. Lesson: reel-making topic + 46 s loses most viewers in the first second; limits topic wins. C-1 moved (CODES PDF not built). **User: upload TikTok version.** Rule from 7 Dec: every Reel copies a viral script + its visuals. Engagement 7 Dec: user posted 4 Reddit replies by hand (1yexo83, 1yet89z, 1ydstd0, 1yd5pz6); 5th (r/AI_Agents 1ycysfd) blocked by Reddit's comment cooldown (4-karma account, ~1 comment per 10 min, retries reset it) → post 8 Dec. IG replies to other accounts' posts can't be posted via API (Instagram only allows comments on our own posts): user posts the 3 from mining/ig-sweep-1.md by hand. **IG engagement round 7 Dec ~19:50** (Chrome, all from @theexactmethod, verified): trywithmark DgpvMsWMnlw, cracked.artificial DgnGWq6A2AF, rubenhassid DgpYQgmqU2l, ernestosoftware Dgne9FkS9Ea. Skipped okaashish (doodle), stm_fast + saib.tech (off-niche), adam.kelada.media (last post 27 Oct). No buyer questions. | **The Exact Lab** (paid community) concept: `workspace/community/concept.md`. Decided: name The Exact Lab, Skool (Hobby), $7/mo founding for first 20 (kept while subscribed) then $12. Weekly drop (how it works + prompts + steps), lanes Rebuild/Trend/Update, drop 1 = ManyChat rebuild. Nothing built yet: waiting on concept OK. To check: Skool payouts to a Bulgarian bank. Skills installed 7 Dec (setup.sh + CLAUDE.md): replica (11), skool-money-model-strategist, find-first-customers, how-to-guide, trend-radar, daily-ai-news, github-trending, hackernews, trend-discovery. Early-trend claim dropped. Skool group set up by user (Hobby trial, card fixed). Copy kit `workspace/community/skool-setup.md`, art in `art/`. Drop 2 vote closes Thu 10 Dec 20:00 (options: desktop app, Claude Design, Dots, animated Reels; research `drop2-ideas.md`), drop 2 goes up Mon 14 Dec. **Drop 1 built** (`workspace/community/drop1/`: 3 PDFs + member bot template zip, tests pass); published as option 1 (code = ours, steps from official docs). Still to do: test run of steps.md on a second IG account this week, fix button names; pricing $7 on after files are in Classroom. Skool link https://www.skool.com/the-exact-lab-8575/about. **15:25 launch email sent** from theexactmethodhq@gmail.com (Gmail now in Composio, alias theexactmethodhq) to 9 downloaders, one by one (8 Limit Fix, 1 Narrowing; bobata1236 = user's friend, skipped). Reddit DMs (EN + BG) drafted, user sends. Next: 2-week customer mining, all pointed at The Exact Lab |
| Tue 8 Dec | L-2 · Claude doesn't run out because of your messages (LIMIT), Wi-Fi structure | |
| Wed 9 Dec | V-5 · Claude made this whole Reel (VIDEO) | |
| Thu 10 Dec | P-8 · It still writes like a robot? (PLAIN), skeptic | |
| Fri 11 Dec | W-9 · Claude just killed [task] #2 (PROMPT) | |
| Sat 12 Dec | none | Format verdict; build TRUTH PDF; FIX real runs on laptop |
| Mon 14 Dec | T-1 · ChatGPT agrees with you too much (TRUTH) | sourced number only |
| Tue 15 Dec | F-1 · Claude can now fix [X] for free (FIX) | |
| Wed 16 Dec | L-3 · POV: out of Claude credits, 9 s (LIMIT) | |
| Thu 17 Dec | C-2 · 5 codes that change how Claude answers (CODES) | |
| Fri 18 Dec | Winner slot | |
| Sat 19 Dec | none | Monthly re-mining + Round 4; build SWITCH PDF |
| Mon 21 Dec | S-1 · ChatGPT → Claude: 3 things first (SWITCH) | |
| Tue 22 Dec | F-2 · Claude fix #2 (FIX) | |
| Wed 23 Dec | Winner slot | |
| Thu 24 – Fri 25 Dec | none (holidays) | |
| Mon 28 Dec | Winner slot | |
| Tue 29 Dec | L-4 · Claude limits, year-end (LIMIT) | |
| Wed 30 Dec | Winner slot · best Claude tricks of 2026 | |
| Thu 31 Dec | none | Month review, plan January |

The live schedule page (https://claude.ai/artifact/FJ7UGJZBNgN7mehAp4hE9Y) has the same Reels with notes;
update it too when a date moves. Reels without a script in `scripts/` get their script written on the day,
from the title, the guide it points to, and the rules in memory.

## Open to-dos

- [ ] Plain Voice section 04: add a line that ChatGPT's email-draft view mostly ignores the formatting rule (P-6 run: rules alone 9 → 7 marks), and that the follow-up line fixes it (7 → 0). New PDF version via product-files
- [ ] Sage lip sync: real open-mouth poses made in Gemini 22 Nov (`public/sage/<pose>-mid.jpg` and `-open.jpg`, same 848x1264 framing as the originals): **all 16 Sage done**, Brick 1 of 18 (`brick-mid`). Gemini daily image limit hit; Brick resumes after the reset (same prompts, one new chat per image, download → ~/Downloads → stage). Then switch P6-style lip sync from drawn mouths to swapping closed/mid/open images

- [x] Instagram link restriction (19 Nov 20:14) lifted after review 20:24 same day ("our technology made a mistake"). DM task re-enabled

- [ ] Delete GitHub branch `plain-voice-claude-path` (user, on GitHub)
- [ ] Remove unused connectors from the keyword DM task (user, in the task's settings)
- [ ] Publish the 3 Gumroad email workflows once earnings pass $100 and a payout has happened
- [ ] Check that theexactmethod.com/plain-voice/ shows "Settings, then Your Claude, then Instructions" (merged 16 Nov, PR #15)
- [x] Plain Voice PDF switched into the folder and Gumroad (16 Nov)
- [ ] Re-run /ig-viral about monthly (next ~16 Dec) and update the project doc `claude/viral-formats.md`

## Notes (17 Nov)

- **Short-Reel test: ended 20 Nov, verdict: drop it.** V-2 6.0 s, N-7 7.3 s, P-6 6.0 s average watch vs ~7 s before; skip 58-72%. Shorter Reels did not keep people longer, they only gave them less. From W-7: 40-60 s with the full growth-system §11 structure (two real body blocks + one rehook). Keep: frame-0 headline, real result on frame 0, payoff teased by s 5.
- **Never done yet (found 20 Nov, from the growth-system emails):** (1) no Reel idea has ever come from a proven outlier (all ours were originals, pipe 6) → Idea Mining every 2 weeks from 21 Nov; (2) two full body blocks + rehook never had room → 40-60 s from W-7; (3) lock-in methods other than teasing proof (magic box, clarifying contrast) never tried; (4) never an open loop to the next Reel ("tomorrow: …") or a quick self-check for the viewer; (5) Follows / Keyword comments / Free downloads columns never filled → fill them for every Reel from now (follows: account insights; downloads: Gumroad /v2/sales).
- **P-6 diagnosis by brick (20 Nov):** text hook unclear ("giveaways" of what?); lock-in gave the end result by s 4; body 1 was only evidence (no point); body 2 one sentence, the line shown but never explained. The real surprises from the run (email-draft view ignores formatting rules; quoting its own mistakes back fixes it) were never said.

- Script audits now also check the script matches a viral format (project doc `claude/viral-formats.md`, research in `workspace/research/`).
- Every video also goes into the laptop folder `The Exact Method/Videos/` (manual §4 step 10).
- METHOD keyword added to the DM task: sends The Narrowing Method (habit one). Offer Reels point to a free guide, with the paid product as "link in bio".

## Outreach (week of 16 Nov: talk to possible buyers)

Goal: learn how buyers describe their AI problems; no selling in first messages.
- Who: people who commented on the Reels; buyer-type accounts nobleejohnson, emv710 (comment on their posts
  first); people asking "how do I get ChatGPT/Claude to..." under other AI creators' posts.
- How: no pitch, no link in message 1. One question about something they actually did, e.g. "What's the last
  thing you tried to get ChatGPT or Claude to do that came out wrong?" Offer the matching free guide only if
  they answer, then ask what was missing. 2-3 lines, max one follow-up. The user sends these by hand
  (ig-dm skill drafts them). Log replies below.
- Reddit: a post was taken down; mods have not replied. Don't repost in the same subreddit. One polite modmail
  asking which rule it broke. Meanwhile give useful answers (no links) in threads about bad AI answers, and
  only post in subreddits whose rules allow feedback/self-promo posts.

| Date | Who | Where | What they said |
| --- | --- | --- | --- |

## Reel results log

| Reel | Posted | Length | Reach | Skip rate | Avg watch | Saves | Shares | Follows | Keyword comments | Free downloads | Test (hypothesis) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| V-5 | 15 Nov | 32.4 s | 209 | 66.5% | 6.9 s | 4 | 1 |  |  |  |  |
| W-5 | 16 Nov | 49.8 s | 166 | 52% | 7.3 s | 1 | 0 |  |  |  |  |
| A-1 | 17 Nov | 58.7 s | 125 | 60% | 7.2 s | 1 | 0 |  |  |  |  |
| V-2 | 18 Nov | 28.1 s | 125 | 72% | 6.0 s | 1 | 0 |  |  |  |  |
| N-7 | 19 Nov | 30.0 s | 95 | 58.9% | 7.3 s | 1 | 0 | 0 (5 total) | 0 |  | first Reel with the frame-0 headline + real run on frame 0 (vs V-2 skip 72%). 2 h: reach 23 (flag); 48 h: 95, lowest skip of the 3 |
| P-6 | 20 Nov | 24.1 s | 22 | 64.0% | 6.5 s | 1 | 0 | 0 | 0 |  | two real answers side by side on frame 0 + giveaway counter; first talking-bust Sage. 24 h: reach 22 only (N-7 was 95 at 48 h): distribution problem, not the video (skip and watch in line) |
| W-7 | 23 Nov | 59.6 s | 106 | 73.5% | 6.6 s | 1 | 0 |  | 2 (user tests) |  | (stats 25 Nov 22:00) |
| N-8 | 24 Nov | 67.7 s | 58 | 93.8% | 5.1 s | 1 | 0 |  | 1 (user test) |  | (stats 25 Nov 22:00) |
| V-3 | 25 Nov | 76.8 s | 85 | 93.5% | 5.3 s | 1 | 0 |  | 1 (user test) |  | 2 h only; recheck at 24 h |

Finding (25 Nov): skip rate has climbed Reel after Reel since the talking-bust layout came in: N-7 58.9% (full-body
Sage, real ChatGPT chat as the main picture) → P-6 64% (first bust) → W-7 73.5% → N-8 93.8% → V-3 93.5%. The last
three open on a designed poster (big headline + dense card + big Sage bust) that looks the same every day, and two
in a row opened with "Stop ...". V-3's hook speaks to Reel creators, not the buyer pool. Samples are tiny (58-106
reach), so treat this as a hypothesis. Test for the next batch (one change): frame 0 = a real, recognisable AI
chat (the W-5/A-1/N-7 look, skip 52-60%) with the hook as the question in it; buyer-pool problem in the first words;
no "Stop" opener.

Earlier Reels (reach / avg watch): 9 Nov 344 / 12.1 s (best), 10 Nov 225 / 7.9 s, 1 Nov 186 / 9.6 s,
14 Nov 109 / 3.8 s. Account median reach about 130. Followers: 5 (16 Nov).
Finding (16 Nov): views stop after Instagram's first test group; 2 of 3 viewers leave in the first 3 s, so
the hook is the main problem. Not caused by posting from Bulgaria.
Finding (17 Nov): skip rate improved (60% and 52% vs 66-95% before), but average watch stays at ~7 s on every Reel
whatever its length (32-59 s), so viewers leave right after the hook. With 0 shares and 0-1 saves, no Reel gets past the
first test group (~100-250). Next test: short Reels (15-25 s) with the payoff in the first 5 s.

## Sales

- The Narrowing Method: 1 free claim (2 Nov, Sofia, from gumroad.com; probably the user or a friend), 2 downloads.
- All other products: 0 (16 Nov).

## Notes (18 Nov)

- V-2 rebuilt from a new script ("Stop hunting for mistakes": paste the phone-check line before watching a Claude video; proof = the two real A-1 bugs it caught). Sources: `workspace/reels/v2v/`, `workspace/reels/v2sfx/make_sheet.py`, `src/V2.tsx`.
- Caption timing: word times now come from ElevenLabs forced alignment (Composio tool ELEVENLABS_ALIGN_AUDIO_AND_TRANSCRIPT on each processed line file; `el_align.json` + `totiming_el.py`). Whisper word times ran 2-3 frames late and got pauses wrong. Use this for every new Reel. Words light 1 frame before they are spoken; caption breaks set by hand (max 3 words, by meaning).
- New V2 building blocks reusable for the next Reels: card transitions (crash zoom, fly-off, push, page turn, whip, pull back), a loop-safe camera (drift, punch-ins, impact shakes), the 8-chip pile-up from the pile-up reference.
- Sound: user wants effects clearly audible. V-2 mix used `--voice-depth normal --sfx-trim-db 9` (effects about 9 dB louder than before, ducked harder under speech); big hits as role "hit" with highpass 150. New ElevenLabs sounds in ~/sfx-library/elevenlabs: riser, impact, zoomwhoosh, cardfly, scan, stampthunk, cardpile, notif.
- DM keyword task: added the V-2 pointer (caption contains "like you're on your phone" → section 10, page 12).
- V-2 results (4 h, final): IG reach 125, skip 72%, avg watch 6.0 s, 0 likes, 1 save. TikTok 67 views, avg 2.5 s, 1.5% full watch, most left at 0:01. Shorter did not raise watch time (6-7 s at 28, 50 and 59 s): viewers decide in the first second. Frame 0 shows an abstract phone mock-up and two words ("Stop hunting"), the hook assumes the viewer already makes videos with Claude, and half the screen is empty. Next Reels: full hook as a big headline on frame 0, a real result or face on frame 0, a broader audience in the first words.

## Notes (21 Nov)

- First Idea Mining done: `scripts/idea-shortlist.md` (10 accounts, ~170 Reels, 26 outliers ≥3x, 12 relevant, 12 ideas). Picks: W-7 = idea 3 (one prompt builds a real thing + "comment PROMPT for the exact prompt"), N-8 = idea 6 (which AI for which job, as a map). Next mining ~5 Dec.
- Engagement list updated 21 Nov (schedule page too): Reach = okaashish, stm_fast, trywithmark, cracked.artificial, rubenhassid · Peers = saib.tech, ernestosoftware, adam.kelada.media · Buyers = each round reply to 2 commenters on those outliers who asked a real build/sell-with-AI question, never pitch. Dropped: growthwithhardik, ai_indiaaa, ai_prompt.s, ai.prompts.lab, ai.promptstu, nobleejohnson, emv710. Follows synced 21 Nov as theexactmethod: followed cracked.artificial, rubenhassid, saib.tech, ernestosoftware, adam.kelada.media; unfollowed the dropped 6 (ai_indiaaa gone).
- Idea mining batch 2 (21 Nov evening): 161 Reels from the 5 new accounts, 17 relevant outliers, ideas 13-18 in scripts/idea-shortlist.md. saib.tech = no idea source (PC tricks). Priority: W-7 idea 3, N-8 ideas 6+18, then 15 (tier list) and 14 (warning + 3 prompts).
- Hook mining round 1 done 22 Nov: 22 outliers → 11 hook structures in scripts/hook-bank.md. Result-first confirmed (15/22 by 1.5 s); new gap = short save-able silent loops 6-13 s (H4). W-7 hook: text "One prompt built this", frame 0 = finished pricing sheet, spoken "Look at this pricing calculator. One prompt built it. No edits."
- Pinterest idea mining round 1 done 22 Nov: scripts/pin-ideas.md (596 pins over 12 keywords + our 55). Dense cheat sheets/carousels win saves; Plain Voice topic proven on Pinterest (10K saves). 7 pin ideas P1-P7. Decided 22 Nov: test a dense cheat-sheet pin type next to the standard pins for 3 weeks. b45 already fills 23-30 Nov, so nothing new is scheduled now: the next pin batch (from 1 Dec, planned on 30 Nov) includes the cheat-sheet pins (P1-P7 in scripts/pin-ideas.md).
- Kallaway Day 4 read 22 Nov → growth-system section 13 (funnel, conversions per view). Decided 22 Nov: (1) W-7 keeps the planned DM (both prompts in the DM + $17 link, no email capture) because we're still in the setup phase; revisit the $0-product version once numbers grow; (2) email nurture is the biggest gap (Gumroad workflows locked until $100) → option: free email tool now. From W-7 on, log keyword DMs + free downloads per Reel (48 h) in the stats.
- ~~OpenReply~~ replaced 24 Nov by our own Cloudflare bot (see top). Old note: decided 22 Nov: original OpenReply (github.com/diwenne/openreply), all 4 parts on Railway (web app, worker, Postgres, Redis), no code changes. Railway: signed up 22 Nov on the free trial ($5, 30 days; nothing deployed yet so credit untouched) → upgrade to Hobby before the trial ends (by ~20 Dec), set usage limit. Meta developer sign-up blocked by Facebook's new-device lock 22 Nov → user uses Facebook normally on the laptop, **retry once on Thu 26 Nov**. Still to do: fork to nikolabrat/openreply, Resend + verify theexactmethod.com (Claude adds DNS in Cloudflare). Then Claude builds Railway + Meta app + campaigns per Reel, test DM, then switch off trig_01TXEiDaG5Eg9imrwsLbhUd3 and update CLAUDE.md.
- **Email capture plan (decided 23 Nov):** Gumroad free products force the pay-what-you-want "0" field (too many steps), so emails move to **Kit free** (up to 10k subscribers; API, tags, incentive files included; no sequences/automations on free). Flow once OpenReply is live: comment KEYWORD → instant DM asks for the email → bot adds them to Kit with a topic tag (consent line in the DM) → DM sends the guide right away. Lets any Reel offer a non-PDF freebie (prompts, skills, checklists). Still to check in the first test: whether an API-added subscriber gets the form's incentive email. User: sign up Kit with theexactmethodhq@gmail.com, then make an API key (never paste it in chat; it goes into Railway). Nurture = manual weekly broadcast until the list is ~300 or Gumroad workflows unlock; then Kit Creator ($39/mo). Kit's $20/mo promo ends 1 Dec.
- **W-7 (23 Nov):** built, audited, 115 sounds, captions on ElevenLabs forced alignment (old whisper timings were up to 8 frames late). Final files: workspace/remotion/out/W7-ig.mp4, W7-tt.mp4. Scheduled 23 Nov 20:00.
- **Instagram reconnected 23 Nov:** Meta invalidated the old Composio session (code 190) after the phone-number security change. New account instagram_caner-afore (default); DM task and CLAUDE.md updated. Old instagram_aspace-nabs still listed in Composio (dead) — remove when the user OKs.
- **W-7 stats at 2 h (23 Nov 21:50):** reach 93, views 109, skip 74.7%, avg watch 5.5 s (of 58.5 s), 0 likes, 0 comments, 1 save. Account: 5 followers, 22 posts; last 7 days reach 459 (454 non-followers). Last 12 Reels: 0-2 likes each, skip 52-79%, avg watch 3.8-7.3 s (best: W-2 9 Nov, reach 344, skip 48%, 12.1 s). P-6 (20 Nov) only 22 reach. Diagnosis + plan in chat 23 Nov: length (58 s broke the 15-25 s test), frame 0 not readable at feed size, own formats instead of remixed 5x+ outliers, topic demand. **User: check Settings → Account Status (recommendable?).**
- **NEXT BIG TASK: idea mining 4 (Fri 27 Nov, or Mon 30 Nov if usage is short), hours long, much bigger than batches 1-3.** Two runs: (1) ideas for animated explainer Reels like ours; (2) hooks only, mainly animated Reels. Mine super-viral AND weak accounts: a hook that makes small accounts go viral = works; works only for big accounts, fails on small = not for us. Why (user, 26 Nov): P-5 flopped mainly from the Meta flag, but the standing problem is weak hooks and no way to judge ideas. Full plan in memory (areas/idea-mining-4).
- **P-5 at 43 min (26 Nov 20:43):** reach 6, views 18, skip 69.2%, avg watch 11.7 s, 2 comments (user test + bot), 1 save. Same-moment numbers for older Reels not logged; final: V-3 reach 91 / skip 93% / 5.1 s, N-8 59 / 93.9% / 5.2 s, W-7 106 / 73.5% / 6.6 s. Early retention better, but reach tiny (only ~6 people, partly own tests). Plain Voice email Reels: P-6 ended at 22 reach, P-5 starts lowest. To check: Account Status in the app (recommendable?) after today's Meta "unusual activity" flag. Re-check at 24 h.
- **Engagement round 26 Nov (20:10):** comments posted from @theexactmethod (~10 s apart, all verified) on stm_fast (Dreamina Black Friday ads, DgNOUJnohVy: does localize rewrite the offer or only translate), trywithmark (AI documentary, DgNYADZSM65: what sets scene length), cracked.artificial (GitHub tier list, DgNMlb9A2AI: Supabase/Ollama ship to production), rubenhassid (Claude/Pangram, DgNl2VxQtTv: readers notice habits, real P-5 run datum). Skipped: okaashish (already commented on latest, DgKiKpLPF1G), saib.tech (caption too thin), ernestosoftware/adam.kelada.media (no fresh post). Buyers: no build/sell questions on these posts. **DM bot down: every poll since at least 18:10 Sofia fails with Meta error 5258005 "API access blocked"** (n.lazarovv_ PLAIN test on P-5 got no DM). **Fixed 26 Nov 20:20:** Meta had flagged the developer account ("Account confirmation needed"); user confirmed it, first poll after (18:20 UTC) sent the PLAIN intro, follow check passed, guide delivered. If "API access blocked" comes back: check developers.facebook.com for a confirmation request first. Account restriction of 19 Nov (links) was lifted the same day, not the cause.
- **Engagement round 24 Nov:** comments posted from @theexactmethod (~2 min apart, all verified) on trywithmark (Sjinn hour-long AI movies, DgIH3Hhyicu: character consistency question), okaashish (TSMC, DgHZo7xvBUC: who can catch up), techguyver (Suno MCP, DgFA23agOAM: grime style across takes). Skipped: cracked.artificial/rubenhassid/stm_fast (done yesterday), ernestosoftware/adam.kelada.media (no fresh post), saib.tech (caption too thin), ai__indiaaa (off-niche). Next round: check replies on these 3.
- **Engagement round 23 Nov (19:35):** comments posted from @theexactmethod on cracked.artificial (security stack, DgFcj0HA-7u), rubenhassid (Claude docs, DgFVb4jBGEe), stm_fast (10 IG checks, DgF6TPxIBKx). Skipped: okaashish/ernestosoftware/adam.kelada.media (no fresh Reel), trywithmark (already commented), saib.tech (comments off). Chrome had flipped to the personal account again; switched back before posting.
- **Idea mining batch 3 (23 Nov, wide):** 92 IG outliers + Reddit 20 subs + news → ideas 19-30 in scripts/idea-shortlist.md. Priority: 19/20 (Reels made with Claude, VIDEO, no new run), then 22, 24, N-8 as 29; 21/25/27/30 after Kit + OpenReply.
- **TikTok DM automation:** comment-to-DM isn't possible on TikTok; keyword replies to inbound DMs need a Business account (native Business Suite, free) or ManyChat. User can't switch to Business until registered as a business — revisit then (short replies under 500 chars per keyword).
- **Meta developer sign-up:** done 24 Nov (worked after removing the phone number from settings).
- 2 unread DMs on @theexactmethod (seen 21 Nov, not opened).

## Notes (20 Nov)

- Engagement round 20 Nov (Chrome, as theexactmethod, ~3 min apart): commented on stm_fast (Google History reel), okaashish (new-laptop VRAM reel), trywithmark (stickman AI video). Engagement list refreshed 21 Nov (reasons: ai_indiaaa account gone; ai_prompt.s, ai.prompts.lab, ai.promptstu post AI portrait prompts (off-topic for builders); growthwithhardik no new reels in 12 weeks; nobleejohnson and emv710 post personal content).

- P-6 rebuilt from 3 real ChatGPT runs (20 Nov, same prompt, candle-shop email): A default = 9 marks (1 emoji, 3 bold, 5 "!"); B with Plain Voice instructions + Headers & Lists/Emojis on Less = 7; C after the follow-up line "Your last answer used bold and exclamation marks. My instructions say plain paragraphs only. Rewrite the same answer following them exactly." = 0. C still has hype wording, so the Reel only claims the visible marks went to 0. ChatGPT opened its email-draft view ("Connect email") in every run.
- Build: `src/P6.tsx`. remocn used: SmashCount (7 → 0, Google-font load removed for offline render), ScanBand (from scan-fix, A → C), CrumpleToss, ScribbleCircle, InkArrow, TrimBurst, Caret. Swinging counter hang-tag, "+1" per mark, tape on cards.
- Sage is now a talking bust (reference: thomassmithai Reel): instant pose swaps with a small pop, 13 poses by content, lip sync = per-word open/close cycles scaled by voice loudness (`src/p6mouth_*.json`), drawn mouth over a painted-out patch of the original mouth (`public/sage/<pose>-patch.png`, measured mouth positions in P6.tsx). Copy this for future Sage Reels.
- Voice: extra atempo 1.08 (like N-7), ElevenLabs forced alignment for word timings. Sound: 50 cues, 47 distinct, 4 new ElevenLabs sounds (matchstrike, vertigo, numslam, puff). -14.2 LUFS.
- DM task: PLAIN + caption "candle shop" → sections 05 (p6) and 04 (p5) with the follow-up line.

## Notes (19 Nov)

- N-7 built with the frame-0 test: full hook as a headline (outside the camera layer so a push-in never moves it out of the safe zone), real ChatGPT answers re-typeset word for word in large text ("excerpt · real run" label), since 1920-wide screen recordings are unreadable on a phone. Real footage kept for the shortlist scroll. Raw runs in the laptop's Videos/Raw footage.
- Sound on everything: 50 cues, 49 distinct (library + uisfx + 6 new ElevenLabs sounds: markersq, cardfan, focussnap, coin, clocktick, emptythud). Critique flags pacing (13/10 s), accepted on purpose.
- /home/claude/dl.sh now takes the signing date from the X-Amz-Date argument (it was fixed to 18 Nov).
- DM keyword task: NARROW + caption "what should i sell online first" → section 03, page 4.
- 20:14 Instagram restricted @theexactmethod from sharing links until 19 Dec (reason: "may deceive others to take their money…"). No keyword DMs had gone out yet (only 1 test DM to the user's own account), so not a DM-volume issue. Likely trigger: an automated classifier on a 5-follower account that posted 20 Reels via API in a short time, with 'Comment X and I'll DM you a free guide' captions + 'free guides / instant PDF downloads' bio + external link. N-7 at 2 h: reach 23, 33 views, avg watch 8.0 s (best yet), skip 66.7%. Reach likely cut by the integrity flag that hit 14 min after posting (first test batch). Recheck at 24 h and check Account status → recommendations. User requested review; Instagram removed it at 20:24 ("our technology made a mistake"). DM task paused 20:15, re-enabled 20:24, back to normal.
- New skill `skills/growth-system` (from the Short Form Growth System emails): Game 5, buyer-pool relevance gate, trust = minutes × relevance × usefulness, trust metrics in the results log (follows, keyword comments, free downloads added). Updated after each email the user sends.

## TikTok keyword DMs (copy-paste by hand, until a Business account or 1,000 followers)

Open TikTok DMs once a day. Reply to each "KEYWORD" DM with the matching text. For a Reel with a specific
pointer (section/page), use the pointer line from the Instagram DM task instead of the general one.

PROMPT (W-7):
```
Here are both prompts, word for word. Run them in order, in the same chat:

1. "I want to build [what you want to build, in plain language]. Give me a numbered build plan where each number is a single, indivisible task. Anywhere a number would secretly cover two different jobs, break it into two separate numbers instead."

2. "Rewrite the plan above as direct instructions for an AI coding assistant to carry out, one number at a time, in order. Keep the one-task-per-number structure exactly as it is: nothing merged, nothing skipped, nothing reordered."

Then paste what prompt 2 gives you into a new chat or your coding tool.

If you want more prompts like that, there are 10 in the pack: https://theexactmethod.gumroad.com/l/aoyxea

Follow so you don't miss the next one.
```

NARROW:
```
Here's The Narrowing Method, free (enter $0 at checkout): https://theexactmethod.gumroad.com/l/bwydhs

The three prompts from the video are in section 03, The Three-Prompt Template (page 4), ready to copy.

I post AI workflows like this several times a week. Follow so you don't miss the next one.
```

PLAIN:
```
Here's Plain Voice, free (enter $0 at checkout): https://theexactmethod.gumroad.com/l/vxwyul

The ready-to-paste rules for ChatGPT, Claude and Gemini are in sections 05 to 07 (pages 6 to 8), and where to paste each one is in section 04 (page 5).

I post AI workflows like this several times a week. Follow so you don't miss the next one.
```

VIDEO:
```
Here's The Video Brief, free (enter $0 at checkout): https://theexactmethod.gumroad.com/l/atnqas

The brief template is in section 07 (page 9), and the eight checks for every render are in section 10 (page 12).

I post AI workflows like this several times a week. Follow so you don't miss the next one.
```

## Next week (from user, 4 Dec 22:29)
- **Breakthrough:** L-1 (The Limit Fix Reel) reached 1.4k views and 7 leads. Week goal met. 8 emails collected in total.
- Plan: Reels as usual; massive Reddit sweeps + customer searching; test Sellbird playbooks; **start sending emails** to the 8 leads (note: Gumroad email workflows need $100 earnings + a payout to publish, so find the route first).
- **Certificates:** the user plans to get AI certificates from Anthropic, OpenAI and Higgsfield, to back claims in proposals early on.
- **Future idea 1: paid community.** Convert free-guide downloaders; new AI workflows early (before they go viral), broken into steps and tested live; at least 1 post/week. Price ~$5/month or less, to discuss.
- **Future idea 2: "Claude for Business"** (working name). Top-priced product (~$500+, price TBD): a tested system that turns Claude into an employee for online businesses. Format open (PDF, vibecoded app, video sequence, other). Long-term build.
- For both ideas: break down with the marketing skills, then build the concepts from scratch (workflows, pricing, everything). Weekend off; start when usage resets.
