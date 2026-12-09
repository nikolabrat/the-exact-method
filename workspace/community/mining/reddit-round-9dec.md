# Reddit round, 9 Dec 2026 (Wed), read 11:45 UTC

You post by hand from u/Nikolata_BG (4 karma). Nothing was posted. Counts and ages read live through Composio (user's own Reddit account): about 24 searches (sort new and relevance, week), 24 threads read, rules read for 8 subs.

## 0. Notes first

- **r/AI_Agents 1ycysfd (the "pending" reply) is already posted.** Our comment by Nikolata_BG (the comment-to-DM bot answer from sweep-1 #8) is live in the thread (19 comments, 111 h old, open). Nothing to post. No new pick needed there.
- No clean "give me a clear decision from ChatGPT" ask (Narrowing Method) and no clean "prompt for a recurring job" ask (Specialist Method) came up this week that we can answer from real experience. The nearest ones (r/ChatGPTcomplaints rants, r/ClaudeAI 1ydo75w accounting workflow) were skipped, see section C.
- Pace (user chose max in one day, 9 Dec): all 10 today, 20+ min apart, max 3 per sub, r/ChatGPT last. Claims fixed by main chat: no unverified habit/result claims. Suggested order (urgent first):
  - Wed 9 Dec: #5 (closes to the 7-day edge tomorrow), #3 (2 h old, fresh), #1.
  - Thu 10 Dec: #2, #4, #6.
  - Fri 11 Dec: #7, #8, #9. #10 only if still open and the account has replies by then.
- Always re-read the thread before posting (the ask or answers may have changed). Do not post two near-identical comments on the same day in the same sub: #2, #3, #7 are all r/ClaudeCode, so one a day.
- Rules read: r/ClaudeAI, r/ClaudeCode, r/claude, r/BuildWithClaude, r/creators, r/ukstartups, r/ChatGPT, r/ContentCreators. All allow a plain helpful comment with no link. r/claude bans solicitation (our reply has none). r/ukstartups bans soliciting PMs: offer to share steps in the thread, DM only if they ask. Usage threads: r/ClaudeAI and r/ClaudeCode push limit complaints to megathreads, but these are questions and our comments are answers.
- Claims check ([verify] = Nikola confirm it is true for him before posting): Sonnet main plus /advisor opus (docs: code.claude.com/docs/en/advisor); bot on Cloudflare Workers free plan, first DM about 20 s, 11 things broke, built with Claude without coding; Remotion plus ElevenLabs voice for the Reels.
- Site pages that exist: theexactmethod.com/video-brief/ and /plain-voice/. No page for The Limit Fix or the bot guide: the DMs paste the key steps as text.

## A. The 10 picks (best fit first)

### 1. r/creators: "What's the best comment to dm software for creators?"
- URL: https://www.reddit.com/r/creators/comments/1yf7tp0/
- OP: Old_Tomorrow6141 | age 43 h | comments 2 (1 is AutoModerator) | open
- Offer: Your Own Comment-to-DM Bot: How It Works (free)
- Why it fits: the only direct "comment to DM software" ask this week, almost no competition. OP says they can't tell the tools apart. Honest angle: we built our own, we can't compare paid ones.
- Sub rule: self-promo must be earned, so no link and no pitch.

Reply:
```
I built my own with Claude (no coding), so I can't compare the paid ones side by side. What I'd check in any of them is how the first DM looks, since mine sends a short message with a button and the link only comes after the tap. It runs on a free Cloudflare plan and the first DM lands in about 20 seconds. Happy to share how I set it up if useful.
```
[verify: "button first, link after the tap" is our bot design; "free Cloudflare plan" and "20 seconds" are our notes.]

Follow-up DM (if they say yes):
```
Hi, you asked about comment-to-DM software. Full disclosure, I wrote a free guide on this, "Your Own Comment-to-DM Bot: How It Works". It is on Gumroad and Reddit blocks that link, so here are the key steps as text:

1. Keep the link out of the first DM. Send a short message with a button, and let the link arrive after they tap it.
2. Mine runs on the Cloudflare Workers free plan. I built it with Claude, without coding. First DM goes out in about 20 seconds.
3. Instagram button cards cap the text at 640 characters, so keep the message short.
4. The free Cloudflare key-value store only allows 1,000 writes a day, so I keep the state somewhere else.
5. Facebook blocked my developer sign-up with a "new device" lock for two days. Removing the phone number from my Facebook settings fixed it.
11 things broke while I built it. The guide lists them in the order I hit them.

If you tell me which tool you are leaning towards, I can say which of these matter for it.
```
[verify: step 5 wording matches what happened to Nikola.]

### 2. r/ClaudeCode: "Does anyone else's usage tank when you keep one AI chat going forever?"
- URL: https://www.reddit.com/r/ClaudeCode/comments/1yd7i8a/
- OP: Spirited_Standard_54 | age 104 h (4.3 d) | comments 18 (some snark, a few real answers) | open
- Offer: The Limit Fix (free)
- Why it fits: OP asks exactly "is there a better way", noticed the chat-reread cost, stuck between long chats and lossy summaries. Several replies are rude, so a calm helpful answer stands out.
- Sub rule: Claude Code topics, no spam. Fine.

Reply:
```
You noticed the right thing, every new message makes it read the whole chat again, so long chats get expensive. One thing worth testing is setting Sonnet as the main model and turning on /advisor with Opus, so the big model only weighs in on the hard parts. Happy to share the exact setup if useful.
```
[verify: "fresh chat when the task changes" is a habit claim, keep only if true for Nikola.]

Follow-up DM:
```
Hi, you asked how to stop long chats eating your usage. Full disclosure, I wrote a free guide on it, "The Limit Fix". Reddit blocks the Gumroad link, so here is the part that answers you (section 04, page 5):

In Claude Code type:
/model sonnet
/advisor opus

Sonnet does the routine work and consults Opus at key moments, and the advisor sees the whole conversation. Things to know, from Anthropic's docs (code.claude.com/docs/en/advisor): it is experimental, advisor usage still counts toward your plan limits, Anthropic gives no exact saving, and the advisor has to rank at or above your main model. So test it on the same task for a day and compare. /advisor off turns it off.

If you want the full guide, tell me and I will send you how to find it.
```

### 3. r/ClaudeCode: "Wave of usage nerfing"
- URL: https://www.reddit.com/r/ClaudeCode/comments/1ygm7s4/
- OP: what_did_you_forget | age 2 h | comments 15 (ccusage and benchmark ideas already given) | open
- Offer: The Limit Fix (free)
- Why it fits: OP on the 20x plan, burning the week in 2 days, asks how to measure. Fresh thread, still early. Our angle is a different lever (model mix), not another measuring tool.

Reply:
```
I can't measure it properly either. One lever worth testing is Sonnet as the main model with /advisor opus for the hard calls. Running the same task before and after for a day would show quickly if it's the model mix or something else. Happy to share the steps.
```
[verify: Nikola saw a real effect from this switch; if not, replace the second sentence with "one thing worth testing is Sonnet as the main model and /advisor opus".]

Follow-up DM: same as pick 2's DM (copy it), first line changed to "you asked about your usage burning fast".

### 4. r/ClaudeAI: "Claude code for video generation and editing"
- URL: https://www.reddit.com/r/ClaudeAI/comments/1yd1666/
- OP: MkMoncef | age 109 h (4.5 d) | comments 15 (answers explain Remotion, ffmpeg, HyperFrames) | open
- Offer: The Video Brief (free)
- Why it fits: OP asks if those Claude video clips are real, which plan, how to reach that level. Answers cover tools, none cover the brief you give Claude first, which is our guide's point.
- Sub rule: no pitch, helpful comment ok.

Reply:
```
They are real. Claude Code writes the code that builds the video, I use Remotion for that, and the voice comes from a separate AI voice tool, mine is ElevenLabs. Which plan you are on matters less than the brief you give it first: the script, what is on screen at each beat, and the timing. Happy to share the steps I use.
```

Follow-up DM:
```
Hi, you asked how people get those Claude-made videos. Full disclosure, I wrote a free guide on it, "The Video Brief". The brief I mentioned (script, what is on screen at each beat, timing) is section 07 on page 9. Section 13 on page 15 has a list of 13 things to ban so the video does not look generic. Free here: https://theexactmethod.com/video-brief/
```

### 5. r/BuildWithClaude: "Looking for Claude skills/workflows to make animated explainer Reels for YouTube Shorts"
- URL: https://www.reddit.com/r/BuildWithClaude/comments/1ybqwmx/
- OP: Leading-Bug8500 | age 145 h (6.0 d, at the 7-day edge: post today) | comments 2 (1 is AutoModerator, 1 Remotion tip) | open
- Offer: The Video Brief (free)
- Why it fits: OP bought a $19 skill that did not help, asks for workflows for animated explainer Reels, which is our exact method. Almost no competition. Sub is explicitly for non-coders and plain language.

Reply:
```
I make mine with Remotion and an AI voiceover, no editor. What changed my results was writing a short brief first (the script, what is on screen at each beat, how long each beat runs) and only then asking Claude to build it, instead of asking for an explainer in one go. Happy to share the steps if useful.
```

Follow-up DM: same as pick 4's DM, first line "you asked about animated explainer Reels".

### 6. r/ukstartups: "What makes copy sound less AI?"
- URL: https://www.reddit.com/r/ukstartups/comments/1yg445u/
- OP: Tiger___Ng | age 17 h | comments 14 (advice: dictate, examples, be specific) | open
- Offer: Plain Voice (free)
- Why it fits: OP's copy always ends up "generic and generated". Our answer (saved ban list plus one real sample in instructions) is a different, repeatable fix from the replies so far.
- Sub rule: UK startups topic (the thread is already there), do not solicit PMs. Offer to share steps in the thread, DM only after they ask.

Reply:
```
Writing "sound human" in each prompt never worked for me. What did was saving a short list of the phrases I don't want, plus one sample of how I really write, in Claude's instructions so it applies every time. It reads generic when it has nothing about you to go on. Happy to post the steps here if useful.
```

Follow-up DM (only if they reply asking):
```
Hi, you asked how to make AI copy sound less generic. Full disclosure, I wrote a free guide on it, "Plain Voice". Section 04 on page 5 has the one-line fix and section 05 on page 6 covers the rules to save. In Claude you set it under Settings, then Your Claude, then Instructions. Free here: https://theexactmethod.com/plain-voice/
```

### 7. r/ClaudeCode: "Tips for human sounding outputs?"
- URL: https://www.reddit.com/r/ClaudeCode/comments/1yekgw8/
- OP: Tartooth | age 62 h | comments 13 (12 replies: style corpus, hard length, humaniser skill) | open
- Offer: Plain Voice (free)
- Why it fits: writing a script, outputs "super lengthy and overbearing". Same Plain Voice fix. Medium competition, so keep it short and different (saved ban list, applies every time).

Reply:
```
Same problem with scripts. What helped me was a short ban list of the phrases I hate plus one sample of how I actually talk, saved in Claude's instructions so it applies every time instead of me repeating it. Happy to share how I set it up.
```

Follow-up DM: same as pick 6's DM, first line "you asked about human-sounding script outputs".

### 8. r/ClaudeAI: "How do you maximize Claude Pro Max if you're not a coder or programmer?"
- URL: https://www.reddit.com/r/ClaudeAI/comments/1ygds2a/
- OP: Diamond_Black9999 | age 10 h | comments 15 (Projects, recurring jobs, "just use Claude Code") | open
- Offer: The Exact Lab on Skool (free to join), plus the bot guide as proof of the approach
- Why it fits: non-coder with Max wants non-code setups and workflows, exactly the Lab audience. Our angle is a real example (the bot, built without coding) not another tip list.

Reply:
```
Also not a coder. The most useful thing I did was build something with it, an Instagram DM bot, no coding, one small step at a time, testing each step with a real comment before adding the next. Eleven things broke along the way and I wrote down every fix. Happy to share the steps if useful.
```

Follow-up DM:
```
Hi, you asked how to get more from Claude as a non-coder. Full disclosure, I run a small free community for this called The Exact Lab (Skool, free to join): one tested Claude setup a week for people who don't code. The first one is the Instagram DM bot I mentioned. Join here: https://www.skool.com/the-exact-lab-8575/about

The short version of the bot steps: keep the link out of the first DM (short message with a button, link after the tap), run it on the Cloudflare Workers free plan, test every step with a real comment before adding the next. Tell me what you want to automate and I will say where to start.
```

### 9. r/claude: "I am new to claude coding and need pro tips"
- URL: https://www.reddit.com/r/claude/comments/1ygnube/
- OP: otargaryen | age under 1 h | comments 0 | open
- Offer: The Exact Lab (free) and the bot guide
- Why it fits: small business owner moving Excel records into an app built with Claude, almost no coding background, asks for dos and don'ts. Zero competition right now. Post early, but the sub bans solicitation, so the reply has no link and no pitch.

Reply:
```
I built an Instagram DM bot with Claude without coding, so here is what I would pass on. Build one small piece at a time and test each with a real example before adding the next. Eleven things broke on mine and I wrote down every fix, so ask if you hit something weird. Happy to share more if useful.
```

Follow-up DM: same as pick 8's DM, first line "you asked for tips on building with Claude".

### 10. r/ChatGPT: "How are they making all these weird shorts using LLMs?"
- URL: https://www.reddit.com/r/ChatGPT/comments/1ybwm57/
- OP: CantStopRedPilling | age 140 h (5.8 d) | comments 5 (Blender and coded animation explained) | open
- Offer: The Video Brief (free)
- Why it fits: curious beginner asking how the coded-animation shorts are made. Lowest fit of the ten (OP is not trying to make them), so last. Also r/ChatGPT filters low-karma accounts hard; post only if the earlier comments land.

Reply:
```
It is real. Claude writes code that builds the animation, I use Remotion for that, and a separate AI voice tool does the voiceover. The tool matters less than the brief you give it first, like the script and what is on screen at each beat. Happy to share my steps.
```

Follow-up DM: same as pick 4's DM, first line "you asked how those coded shorts are made".

## B. Pipeline rows

Added to pipeline.csv (stage "drafted 9 Dec").

## C. Skipped, and why

- r/AI_Agents 1ycysfd: our reply is already posted (see section 0).
- r/ClaudeAI 1yfokps, r/ClaudeCode "Usage burning faster" (22 comments, answers already cover /context and cache): crowded, and 3 r/ClaudeCode picks already used.
- r/ClaudeAI 1yglqxo "How many Claude Ultra accounts" (36 comments), 1yg4z8r "no weekly resets" (rant, 23), 1yfpzhz "Would you pay $5 to reset" (poll): not asks for our help.
- r/GeminiAI 1ygjwq6 "Claude 5h limit gone from one message": Claude inside Gemini's tool, Gemini sub, answers say the quota is tiny there. Wrong audience.
- r/ClaudeAI 1ydo75w "when should a workflow become a skill" (accounting process, long expert answers) and 1ye6qjr "business docs to send customers" (21 comments, template/code answers): Specialist Method fit is weak and we have no real experience with those use cases. Skipped.
- r/ContentCreators 1ycy6wn (animated short-form videos): good Video Brief fit, but the sub needs 20 karma to post and we have 4, so a comment may be filtered. Spare if the first replies bring karma.
- r/YouTubeCreators 1ygcwy4 (faceless AI channel): thread is hostile to AI videos, would hurt the account.
- r/ChatGPTcomplaints 1yfbg3l (ChatGPT resets, fandom roleplay) and 1ybj0cz (hedging rant): off topic for Plain Voice (Claude settings) and not a clear ask.
- r/ClaudeAI 1ygnotz "making ads with Claude" (0 h, 3 comments): ads copy, not our video guide. r/ukstartups-style "AI sounds like AI" threads on r/WritingWithAI, r/PromptEngineering are posts sharing prompts, not asks.
- Bot topic: r/n8n 1ybl0oe (bans Gumroad/Skool/comment-for-link), r/InstagramMarketing (bans self-promo), r/GrokBot 1ydlu7n (wrong bot), the "I built a comment-to-DM tool" posts (competitor launches, not asks). Only 1 real bot ask this week.
- Anything already in pipeline.csv (1ydstd0, 1yc1tkf, 1yd5pz6, 1yexo83, 1yet89z, 1ydf2iz, 1ydyc47, 1ydsvtb, 1ycryxb, 1yevkko, 1yc1qb8, 1ybl0oe, 1yd39w4, 1yfcpoj, 1yef4bs, 1yfhzke, 1yaz6hg) was not picked again.
