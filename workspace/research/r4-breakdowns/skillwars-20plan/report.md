# How this video was made: skillwars-20plan.mp4

**In one line**: Hook: Claude just killed the token problem (villains on screen at frame 0) → … → CTA: comment GRAPH for repo + setup guide
**How it was made**: code / template render 100%

- 0:49 · vertical 9:16 · 15 shots, 3.3s each on average
- Confidence 86%, based on: tool measurements + AI assistant reviewed 15 shots
- ⚠️ 1 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **Opening 0.0–2.1s**: Hook: Claude just killed the token problem (villains on screen at frame 0)
- **Payoff at 5.1–9.0s**: Promise: one free tool makes $20 work like $100

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 15 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | 83 subtitle lines (bottom/middle/top, up to 2 rows): white text, line height 3.0%; entrance: hard in×37, type-on×13, fade in×8, scale pop×3, slide in×1; keywords change colour as they are spoken; SFX hits on: subtitle in ×16, cut ×1 | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | voice（TTS voice-over）, 15 distinct effects (27 hits) | voice: TTS voice-over; effects: add from a library at the listed times |

## Content and structure

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–2.1s | #1, #2 | grab attention | Hook: Claude just killed the token problem (villains on screen at frame 0) → The kill happens on screen in second 1 |
| 2.1–5.1s | #3 | turn | Skeptic voices the viewer's pain: $20 plan dies in two days |
| 5.1–9.0s | #4 | deliver the conclusion | Promise: one free tool makes $20 work like $100 |
| 9.0–16.4s | #5 | set the scene | Why it dies: every session re-reads the whole codebase |
| 16.4–20.1s | #6 | show evidence | Thousands of tokens burned before you ask anything |
| 20.1–22.7s | #7, #8 | turn | Rehook: what's the fix? → Reveal build-up |
| 22.7–25.4s | #9 | deliver the conclusion | Name the tool: Graphify, free and open source |
| 25.4–37.9s | #10–#12 | add information | Run it once on your codebase → It becomes a knowledge graph - 'like a map of my code?' → Next session Claude walks the graph instead of re-reading |
| 37.9–44.2s | #13, #14 | show evidence | And the savings? → Proof number: up to 71x fewer tokens; skeptic: typo? |
| 44.2–49.7s | #15 | call to action | CTA: comment GRAPH for repo + setup guide |

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

<details class="ref"><summary>all 20 lines</summary>

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.1–2.1s | Speaker 1 | Claude just killed the token problem. | measured: rate normal (3.0 words/s), wide pitch movement, higher than this speaker's other lines |
| 2.1–5.2s | Speaker 2 | Wait, my $20 plan dies in two days. | measured: rate normal (2.6 words/s), higher than this speaker's other lines |
| 5.2–6.0s | Speaker 1 | Not anymore. | measured: rate normal (2.3 words/s), wide pitch movement |
| 6.3–9.1s | Speaker 1 | One free tool makes it work like a $100 plan. | measured: rate fast (3.6 words/s), wide pitch movement |
| 9.1–10.9s | Speaker 2 | So why does it die so fast? | measured: rate fast (3.9 words/s), wide pitch movement |
| 10.9–15.3s | Speaker 1 | Every new cloud code session rereads your whole code base, every file. | measured: rate normal (2.7 words/s), wide pitch movement |
| 15.6–17.6s | Speaker 1 | Every function, thousands of tokens. | measured: rate normal (2.5 words/s), flatter than the other lines |
| 18.5–20.1s | Speaker 1 | Before you even ask a question. | measured: rate fast (3.8 words/s), wide pitch movement, 0.9s pause before |
| 20.1–22.3s | Speaker 2 | Okay, so what's the fix? | measured: rate normal (2.3 words/s), flatter than the other lines |
| 22.3–25.4s | Speaker 1 | It's called Gify free and open source, Run it once, | measured: rate normal (3.2 words/s), higher than this speaker's other lines |
| 25.4–28.8s | Speaker 1 | and it turns your whole code base into a knowledge graph. | measured: rate normal (3.2 words/s), wide pitch movement |
| 28.8–30.2s | Speaker 2 | Like a map of my code. | measured: rate fast (4.3 words/s), wide pitch movement |
| 30.2–31.0s | Speaker 1 | Exactly. | measured: rate slow (1.3 words/s), flatter than the other lines, lower than this speaker's other lines |
| 31.2–36.4s | Speaker 1 | Every file, every function, every connection Next session, cloud doesn't reread a thing. | measured: rate normal (2.5 words/s), wide pitch movement |
| 36.9–38.0s | Speaker 1 | Just walks the graph. | measured: rate fast (3.7 words/s), flatter than the other lines, lower than this speaker's other lines |
| 38.0–38.8s | Speaker 2 | And the savings. | measured: rate fast (3.4 words/s), wide pitch movement, lower than this speaker's other lines |
| 38.8–41.7s | Speaker 1 | Up to 71 times fewer tokens. | measured: rate normal (2.1 words/s), wide pitch movement |
| 41.7–43.4s | Speaker 2 | That has to be a typo. | measured: rate fast (3.6 words/s), wide pitch movement |
| 43.4–45.1s | Speaker 1 | Not a typo, drop a comment. | measured: rate fast (3.4 words/s), wide pitch movement, higher than this speaker's other lines |
| 45.9–48.7s | Speaker 2 | And we'll DMmu the repo plus the full setup guide. | measured: rate fast (3.6 words/s), 0.8s pause before |

</details>
- The “Who” column is filled from the voices separated by timbre; each one's own track is under “Sound”

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 0.6s | grab attention: Hook: Claude just killed the token problem (… | Orange cube Claude stands left, three red 'TOKEN EATER' cube… | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:00.6 · 1.5s | grab attention: The kill happens on screen in second 1 | Orange cube fires lasers, token eaters explode. Caption 'CLA… | smooth move |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.1 · 3.0s | turn: Skeptic voices the viewer's pain: $20 plan dies in two… | Glass tube with gold coins draining from a gold ring; pink c… | smooth move |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:05.1 · 3.9s | deliver the conclusion: Promise: one free tool makes $20 wor… | Scale/balance: small gold stack vs bigger stack, glowing dia… | smooth move |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:09.0 · 7.5s | set the scene: Why it dies: every session re-reads the whole… | Camera dolly down a corridor of server racks/file walls. Cap… | smooth move |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:16.4 · 3.6s | show evidence: Thousands of tokens burned before you ask any… | Huge gold token column pouring into a red-lit pedestal. Capt… | static (subject moves) |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:20.1 · 2.2s | turn: Rehook: what's the fix? | Both cubes, spotlight; pink asks 'OKAY, SO WHAT'S THE FIX?' | smooth move |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:22.3 · 0.4s | turn: Reveal build-up | Spotlight cone, spinning orange diamond/gyroscope, pink bubb… | smooth move |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:22.7 · 2.7s | deliver the conclusion: Name the tool: Graphify, free and op… | Big glowing diamond with orbit rings burst, header 'MEET GRA… | static (subject moves) |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:25.4 · 3.4s | add information: Run it once on your codebase | Wall of code-file screens behind cubes; caption 'RUN'. | static (subject moves) |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:28.8 · 5.2s | add information: It becomes a knowledge graph - 'like a map … | Orange/white node graph assembling in air (knowledge graph);… | smooth move |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:34.0 · 3.9s | add information: Next session Claude walks the graph instead… | Dense node graph fully formed, camera pushes; caption 'NEXT'… | smooth move |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:37.9 · 3.4s | show evidence: And the savings? | Two gold token bars above each cube, comparison; caption 'AN… | smooth move |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:41.3 · 2.9s | show evidence: Proof number: up to 71x fewer tokens; skeptic… | One giant gold bar vs small bar: '71x'; caption 'THAT' (has … | smooth move |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:44.2 · 5.4s | call to action: CTA: comment GRAPH for repo + setup guide | Graph above both cubes, cubes wear hats; caption 'DROP' a co… | static (subject moves) |

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 83 subtitle lines (bottom/middle/top, up to 2 rows): white text, line height 3.0%; entrance: hard in×37, type-on×13, fade in×8, scale pop×3, slide in×1; keywords change colour as they are spoken
- SFX hits on: subtitle in ×16, cut ×1

<details class="ref"><summary>text timeline (83 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.00s | subtitle | CLAUDEKILLED ⏎ THE TOKEN PROBLEM | white text, line height 2.9% (about 36px) | slide out | — |
| 0.00–0.60s | subtitle · follows an object | TOKEN | white text, grey outline, brown box, line height 4.7% (about 60px) | hard out | — |
| 0.00–0.60s | subtitle | CLAUDE JUST KILLED | orange text, brown outline, keywords highlighted in white, line height 2.9% (about 37px) | slide out | — |
| 1.00–1.60s | subtitle | THE TOKEN PROBLEM | orange text, brown outline, keywords highlighted in white, line height 3.0% (about 39px) | type-on | — |
| 2.00–2.90s | subtitle | WAIT.. | black text, line height 3.6% (about 46px) | fade in / hard out | — |
| 2.00–4.60s | subtitle | $20PLANDEAD IN2DAYS | white text, line height 3.0% (about 39px) | slide in / fade out | — |
| 2.90–3.30s | subtitle | MY $20 | orange text, black outline, keywords highlighted in white, line height 3.4% (about 43px) | hard in / hard out | — |
| 3.30–4.50s | subtitle | DIES IN TWO | white text, black outline, line height 2.9% (about 38px) | — | — |
| 4.00–5.10s | subtitle | DAY 2 | red text, black box, line height 2.4% (about 30px) | type-on / hard out | — |
| 4.50–5.00s | subtitle | DAYS | orange text, brown outline, line height 3.2% (about 41px) | hard in | — |
| 5.00–6.30s | subtitle | NOT ANYMORE | white text, line height 2.8% (about 36px) | hard out (bounces / changes colour midway) | — |
| 5.00–9.00s | subtitle | $20PLAN=$100PLAN | white text, line height 3.3% (about 42px) | hard out | — |
| 5.50–8.60s | subtitle · follows an object | $100 | orange text, keywords highlighted in brown, line height 2.8% (about 35px) | fade in / fade out (bounces / changes colour midway) | ding |
| 6.50–6.90s | subtitle | ONE FREE | orange text, brown outline, keywords highlighted in white, line height 2.8% (about 36px) | hard in / hard out | — |
| 6.90–7.10s | subtitle | MAKES | orange text, brown outline, white box, line height 3.1% (about 40px) | hard in / hard out | click |
| 7.10–8.10s | subtitle | LIKE THE $100 | white text, line height 3.2% (about 42px) | — | — |
| 8.40–9.00s | subtitle | PLAN | white text, line height 3.0% (about 38px) | hard in | — |
| 9.00–11.00s | subtitle | WHY DOESIT DIE SO FAST? | white text, line height 3.0% (about 39px) | hard in / hard out | — |
| 9.00–10.20s | subtitle | IT DIE SO | white text, line height 3.2% (about 41px) | hard in / slide out | — |
| 10.40–11.00s | subtitle | FAST | white text, line height 3.2% (about 41px) | hard in | — |
| 11.00–16.40s | subtitle | EVERYSESSIONRE-READSEVERYTHING | white text, line height 3.0% (about 38px) | hard out | — |
| 11.00–16.40s | subtitle | TOKENS USED | red text, line height 2.0% (about 26px) | pop / hard out | — |
| 11.00–11.10s | subtitle | EVERY NEW | white text, line height 3.0% (about 39px) | hard in / hard out | — |
| 11.50–12.90s | subtitle | CODE SESSION RE-READS | white text, line height 3.0% (about 39px) | type-on / hard out | — |
| 13.00–14.10s | subtitle | YOUR WHOLE CODEBASE | orange text, brown outline, keywords highlighted in white, line height 3.0% (about 38px) | type-on / hard out | pop |
| 14.50–16.10s | subtitle | EVERY FILE | orange text, black outline, keywords highlighted in white, line height 3.0% (about 38px) | slide out (bounces / changes colour midway) | — |
| 14.90–16.40s | subtitle | EVERYFILE | orange text, brown outline, line height 2.5% (about 32px) | hard in / hard out | — |
| 16.50–20.00s | subtitle | THOUSANDS OF TOKENS.GONE. | white text, line height 3.0% (about 39px) | hard in / fade out | ding |
| 16.50–17.80s | subtitle | THOUSANDS OF TOKENS | orange text, brown outline, keywords highlighted in white, line height 3.0% (about 38px) | type-on / hard out | — |
| 17.80–18.70s | subtitle | GONE | orange text, brown outline, line height 3.0% (about 38px) | shrink out | — |
| 19.00–19.60s | subtitle | ASK A QUESTION | white text, line height 3.0% (about 39px) | — | — |
| 19.50–20.10s | subtitle | BEFORE YOUR 1ST QUESTION | white text, line height 1.9% (about 25px) | hard in / hard out | — |
| 20.00–20.80s | subtitle | OKAY | white text, line height 3.1% (about 40px) | shrink out | — |
| 20.00–22.30s | subtitle | SO WHAT'S THE FIX? | white text, line height 3.0% (about 39px) | fade in / hard out | — |
| 20.80–21.10s | subtitle | SO WHAT'S | white text, black outline, line height 3.0% (about 39px) | hard in / hard out | — |
| 22.50–25.40s | subtitle | MEETGRAPHIFY | white text, line height 2.8% (about 36px) | hard in / hard out | — |
| 22.50–23.40s | subtitle | IT'S CALLED GRAPHIFY | orange text, brown outline, keywords highlighted in white, line height 3.0% (about 38px) | fade in / hard out | — |
| 23.50–23.60s | subtitle | FREE | white text, line height 3.0% (about 38px) | hard in / hard out | ding |
| 23.90–25.10s | subtitle | AND OPEN SOURCE | orange text, black outline, keywords highlighted in white, line height 2.8% (about 36px) | shrink out | — |
| 25.40–25.70s | subtitle | RUN IT ONCE | white text, black outline, line height 2.8% (about 36px) | hard in / hard out | — |
| 25.50–28.80s | subtitle | RUN ONCE->KNOWLEDGEGRAPH | white text, line height 3.0% (about 38px) | hard in / hard out | pop |
| 25.50–28.80s | subtitle | cLaude-~/my-project | grey text, black outline, line height 1.7% (about 22px) | hard in / hard out | — |
| 25.50–28.60s | subtitle | /graphifye | white text, line height 2.6% (about 33px) | type-on | — |
| 26.00–26.20s | subtitle | AND | white text, line height 3.3% (about 42px) | hard in / fade out | — |
| 26.30–27.20s | subtitle | YOUR WHOLE CODEBASE | white text, line height 3.1% (about 40px) | type-on / hard out | — |
| 27.30–28.20s | subtitle | INTO A KNOWLEDGE | white text, line height 3.0% (about 38px) | slide out | — |
| 28.40–28.80s | subtitle | GRAPH | orange text, brown outline, line height 2.9% (about 37px) | hard in / hard out | — |
| 28.50–28.60s | subtitle |  graph built : graphify-out/ | green text, line height 2.9% (about 37px) | hard in / hard out | pop |
| 29.00–30.30s | subtitle | AMAP OFYOUR CODE | white text, line height 3.0% (about 38px) | hard in / hard out | — |
| 29.00–29.90s | subtitle | Amap? | black text, line height 3.4% (about 44px) | fade in / fade out | — |
| 29.00–29.20s | subtitle | LIKE A | white text, line height 3.1% (about 40px) | hard in / hard out | — |
| 29.50–30.30s | subtitle | OF MY CODE | white text, line height 3.1% (about 39px) | type-on / hard out | — |
| 30.30–31.30s | subtitle | EXACTLY | white text, line height 3.2% (about 41px) | hard out | — |
| 30.50–34.00s | subtitle | EVERY CONNECTION.MAPPED. | white text, line height 3.0% (about 39px) | hard in / hard out | — |
| 31.40–33.20s | subtitle | EVERY FILE | white text, line height 2.8% (about 36px) | hard in / hard out | — |
| 31.50–34.00s | subtitle | FILES | white text, grey outline, line height 2.7% (about 35px) | hard in / hard out | ding |
| 33.40–34.60s | subtitle | NEXT SESSION | orange text, brown outline, keywords highlighted in black, line height 3.0% (about 38px) | type-on / fade out | — |
| 34.00–37.90s | subtitle | NORE-READING.JUSTNAVIGATE. | white text, line height 3.0% (about 38px) | hard in / hard out | — |
| 34.70–35.60s | subtitle | CLAUDE DOESN'T RE-READ | orange text, brown outline, keywords highlighted in white, line height 3.0% (about 38px) | fade out | — |
| 35.50–37.90s | subtitle | RE-READ FILES | red text, keywords highlighted in black, line height 2.1% (about 27px) | fade in / hard out | pop |
| 36.00–36.50s | subtitle | A THInG | white text, line height 3.1% (about 40px) | hard in / hard out | — |
| 36.50–37.10s | subtitle | IT JUST WALKS | white text, line height 3.0% (about 39px) | hard out | — |
| 37.00–37.90s | subtitle | WALK THE GRAPH | green text, line height 2.0% (about 25px) | hard in / hard out | pop |
| 37.50–37.90s | subtitle | THE GRAPH | orange text, brown outline, keywords highlighted in white, line height 2.8% (about 36px) | hard in / hard out | pop |
| 38.00–38.80s | subtitle | AND THE SAVINGS | white text, line height 2.8% (about 36px) | fade in / hard out | whoosh |
| 39.00–39.80s | subtitle | UP TO 71 | white text, keywords highlighted in orange, line height 3.1% (about 40px) | pop | pop |
| 39.90–41.30s | subtitle | TIMES FEWER TOKENS | orange text, brown outline, line height 2.7% (about 35px) | fade out | — |
| 41.50–44.20s | subtitle | 71x FEWER TOKENS | white text, line height 3.0% (about 39px) | hard in / hard out | pop |
| 41.50–42.10s | subtitle | THAT HAS | white text, line height 3.0% (about 39px) | type-on / hard out | — |
| 42.50–43.40s | subtitle | BE A | white text, line height 3.2% (about 41px) | type-on / hard out | — |
| 42.90–43.60s | subtitle | AtypO? | black text, line height 3.6% (about 46px) | hard in / hard out | — |
| 43.50–44.30s | subtitle |  NOT A TYPO | orange text, brown outline, keywords highlighted in white, line height 3.2% (about 41px) | type-on | ding |
| 44.50–49.10s | subtitle | COMMENT"GRAPH" | white text, line height 3.2% (about 41px) | pop / hard out | — |
| 44.50–45.50s | subtitle | Add a comment... | grey text, line height 2.7% (about 35px) | hard in / hard out | — |
| 44.50–45.30s | subtitle | COMMENT GRAPH | black text, line height 3.3% (about 42px) | fade in / fade out | — |
| 44.50–45.40s | subtitle | DROP A | white text, line height 3.1% (about 40px) | hard in / hard out | — |
| 45.50–49.67s | subtitle | GRAPH | black text, line height 2.5% (about 31px) | — | whoosh |
| 46.00–46.20s | subtitle | AND WE'LL DM | white text, line height 2.9% (about 37px) | hard in / hard out | — |
| 46.40–49.67s | subtitle | skillwars.ai | white text, line height 2.0% (about 25px) | hard in | — |
| 46.40–49.67s | subtitle | Here's the Graphify repo + setup guide | grey text, line height 2.2% (about 28px) | hard in | — |
| 46.40–46.60s | subtitle | YOU THE REPO | white text, line height 2.8% (about 36px) | hard out | — |
| 47.00–47.70s | subtitle | PLUS THE FULL | white text, line height 2.9% (about 37px) | type-on / hard out | — |
| 48.00–49.10s | subtitle | SETUP GUIDE | orange text, brown outline, keywords highlighted in white, line height 2.8% (about 36px) | hard out | — |

</details>

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Voice**

- female-leaning
- Speakers: 2 voices told apart by timbre
  - Speaker 1: 35s (71%), 7 turns, first heard at 0.0s, pitch about 140Hz (male-leaning), `stems/voice_S1.wav`
  - Speaker 2: 14s (29%), 7 turns, first heard at 2.1s, pitch about 258Hz (female-leaning), `stems/voice_S2.wav`
  - Two people with similar voices may be merged, and one person changing tone may be split; listen to the tracks when the head count matters
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Sound effects** (27 hits, 15 distinct sounds)

<details class="ref"><summary>all 15 distinct effects (with audio)</summary>

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | ding | 1 | 0.5s | cut |
| F2 | [listen](sfx/sfx_02.wav) | ding | 6 | 5.3s, 7.4s, 15.9s, 21.9s, 23.6s, 26.8s | subtitle "$100" appears; subtitle "FREE" appears |
| F3 | [listen](sfx/sfx_03.wav) | click | 1 | 6.7s | subtitle "MAKES" appears |
| F4 | [listen](sfx/sfx_04.wav) | ding | 2 | 8.7s, 33.8s | — |
| F5 | [listen](sfx/sfx_05.wav) | pop | 1 | 11.2s | — |
| F6 | [listen](sfx/sfx_06.wav) | pop | 4 | 13.1s, 36.7s, 37.2s, 37.6s | subtitle "YOUR WHOLE CODEB" appears; subtitle "WALK THE GRAPH" appears; subtitle "THE GRAPH" appears |
| F7 | [listen](sfx/sfx_07.wav) | pop | 1 | 13.7s | — |
| F8 | [listen](sfx/sfx_08.wav) | ding | 1 | 16.6s | subtitle "THOUSANDS OF TOK" appears |
| F9 | [listen](sfx/sfx_09.wav) | pop | 1 | 25.6s | subtitle "RUN ONCE->KNOWLE" appears |
| F10 | [listen](sfx/sfx_10.wav) | pop | 1 | 28.5s | subtitle " graph built : g" appears |
| F11 | [listen](sfx/sfx_11.wav) | pop | 3 | 31.5s, 32.4s, 41.6s | subtitle "FILES" appears; subtitle "71x FEWER TOKENS" appears |
| F12 | [listen](sfx/sfx_12.wav) | pop | 1 | 35.6s | subtitle "RE-READ FILES" appears |
| F13 | [listen](sfx/sfx_13.wav) | pop | 2 | 38.1s, 39.0s | subtitle "AND THE SAVINGS" appears; subtitle "UP TO 71" appears |
| F14 | [listen](sfx/sfx_14.wav) | ding | 1 | 43.5s | subtitle " NOT A TYPO" appears |
| F15 | [listen](sfx/sfx_15.wav) | whoosh | 1 | 45.4s | subtitle "GRAPH" appears |

</details>

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- Speaker 1: [stems/voice_S1.wav](stems/voice_S1.wav)
- Speaker 2: [stems/voice_S2.wav](stems/voice_S2.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -16.8 dBFS, peak -3.3 dBFS
- sound runs across cuts, laid in post as one bed (background changes 8.6dB at cuts vs 9.5dB within shots)
- Voice on 56% of the duration, pitch about 203.2Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 10 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS; 20 lines with their pace in the script table under “Sound”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
5. **Sound effects**: 27; place similar ones from a library at the times under “Sound”
6. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#15 (0.0–49.7s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–0.6s | kinetic type | Orange cube Claude stands left, three red 'TOKEN EATER' cubes with name tags, pink cube front. Header 'CLAUDE KILLED THE TOKEN PROBLEM'. Caption word 'CLAUDE'. | static frame, elements move inside it | ground #130c10 · #301e1b #5b372d #f17151 #b84230 · drawn #e85a41 #724638 #e4ae7c #f0e1e1 | GRAPHIFYSCENE 01 / CLAUDEKILLED / THE TOKEN PROBLEM |
| #2 | 0.6–2.1s | kinetic type | Orange cube fires lasers, token eaters explode. Caption 'CLAUDE JUST KILLED' (KILLED in red). | static frame, elements move inside it | ground #170d10 · #3b221e #ec7b52 #983730 #775e57 · drawn #f8a850 #f1d8d3 #bd6a5d #633f32 | WAIT... / GRAPHIFYSCENE 01 / CLAUDEKILLED / THE TOKENPROBLEM / GRAPHIFY SCENE 01 / THE TOKEN PROBLEM |
| #3 | 2.1–5.1s | kinetic type | Glass tube with gold coins draining from a gold ring; pink cube speech bubble 'WAIT...'. Header '$20 PLAN DIES IN 2 DAYS'. | static frame, elements move inside it | ground #160d12 · #2b1b1b #513530 #e87851 #8b4c3e · drawn #e3885c #794e3b #f5dccb #7acb85 | WAIT.. / GRAPHIFYSCENE 01 / $20PLANDEAD IN2DAYS / OGRAPHIFY SCENE 01 / GRAPHIFY SCENE 02 / $20PL+QH AN$JCR8Y |
| #4 | 5.1–9.0s | data chart | Scale/balance: small gold stack vs bigger stack, glowing diamond icon above. 'NOT ANYMORE' / 'ONE FREE TOOL = $100 PLAN'. | static frame, elements move inside it | red, white, orange | SAME POWER / GRAPHIFY SCENE 02 / $20PLAN=$100PLAN / $20 PLAN =$100PLAN / FREE TOOV / FREE TOOL |
| #5 | 9.0–16.4s | data chart | Camera dolly down a corridor of server racks/file walls. Caption 'SO WHY...'. | push in 3%/s, picture drifts up | red, white | GRAPHIFY SCENE 03 / WHY DOESITD8% LGR<OR< / WHY DOESIT DIE SO FAST? / GRAPHIFYSCENE 03 / EVERY SESSIONRESF?5&A K8#CD<S/HU / EVERYSESSIONRE-READSEVERYTHING |
| #6 | 16.4–20.1s | data chart | Huge gold token column pouring into a red-lit pedestal. Caption 'THOUSANDS' of tokens. | static frame, elements move inside it | ground #120c12 · #571b1d #6e5968 #321d1e #613b3b · drawn #f9ac59 #ca7876 #764b42 #f2d3d9 | BEFORE YOUR 1ST QUESTION / GRAPHIFY SCENE 04 / THOUSANDS OFTOKDC7L O?=X* / THOUSANDS OF TOKENS.GONE. / GRAPHIFYSCENE 04 / GRAPHIFYSCENE 05 |
| #7 | 20.1–22.3s | vector shapes | Both cubes, spotlight; pink asks 'OKAY, SO WHAT'S THE FIX?' | picture drifts left | ground #1f0e12 · #7f615b #634e4b #49231c #4b4040 · drawn #e77a5c #eaa9a0 #83503d #f9eaec | GRAPHIFY SCENE 05 / SO WHAT'S THE FIX? / GRAPHIFYSCENE 05 |
| #8 | 22.3–22.7s | vector shapes | Spotlight cone, spinning orange diamond/gyroscope, pink bubble 'THE FIX?' | pull out 3%/s, picture drifts right, rotates | white, red, orange | IT'S CALLED GRAPHIFY / GRAPHIFYSCENE 05 / MEETGRAPHI3V |
| #9 | 22.7–25.4s | kinetic type | Big glowing diamond with orbit rings burst, header 'MEET GRAPHIFY', caption 'IT'S CALLED GRAPHIFY' (GRAPHIFY orange). | static frame, elements move inside it | red, white, orange | GRAPHIFYSCENE 05 / MEETGRAPHIFY |
| #10 | 25.4–28.8s | kinetic type | Wall of code-file screens behind cubes; caption 'RUN'. | static frame, elements move inside it | red, orange, white |  graph built : graphify-out/ / GRAPHIFYSCENE 06 / RUN ONCE->KNOWLEDGE1BH* / RUN ONCE-KNOWLEDGEGRAPH / RUN ONCE-KNOWLEDGE GRAPH / GRAPHIFY SCENE 06 |
| #11 | 28.8–34.0s | vector shapes | Orange/white node graph assembling in air (knowledge graph); caption 'LIKE'. | static frame, elements move inside it | red, orange | Amap? / CONNECTIONS / GRAPHIFY SCENE 07 / AMAP OFYOUR CODZ / AMAP OFYOUR CODE / GRAPHIFYSCENE 07 |
| #12 | 34.0–37.9s | kinetic type | Dense node graph fully formed, camera pushes; caption 'NEXT'. | static frame, elements move inside it | red, white, orange | WALK THE GRAPH / GRAPHIFYSCENE 08 / NORE-READING.&JD5 V1A$RM2PR / NORE-READING.JUST NAVIGATE. / GRAPHIFY SCENE 08 / NO RE-READING.JUSTNAVIGATE. |
| #13 | 37.9–41.3s | kinetic type | Two gold token bars above each cube, comparison; caption 'AND'. | static frame, elements move inside it | ground #110d10 · #291a16 #462b1f #f8cd2b #ae6750 · drawn #f9cc25 #dd7a55 #684939 #eac3c5 | GRAPHIFYSCENE 09 / THE SAVIN9C/ / GRAPHIFY SCENE 09 / THE SAVINGS? / GRAPHIFYSCENE / 60 |
| #14 | 41.3–44.2s | vector shapes | One giant gold bar vs small bar: '71x'; caption 'THAT' (has to be a typo). | picture drifts right | ground #110d10 · #291f1a #423a27 #d06f58 #f7d42c · drawn #d97966 #f8c921 #514f3d #eed5d8 | NOTATYPO / GRAPHIFYSCENE 10 / 71x FEWER TOKBDH / GRAPHIFY SCENE 10 / 71x FEWER TOKENS |
| #15 | 44.2–49.7s | kinetic type | Graph above both cubes, cubes wear hats; caption 'DROP' a comment GRAPH. | static frame, elements move inside it | red, orange, white | COMMENT GRAPH / GRAPHIFYSCENE 11 / COMMENT"GRAPH" / COMMENT "GRAPH" / GRAPHIFY SCENE 11 / Add a comment... |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–0.6s · 0 events</summary>

![#1 0.0–0.6s](shots/shot_001_strip.jpg)

- Ground #130c10; other main colours #301e1b #5b372d #f17151 #b84230; drawn layer #e85a41 #724638 #e4ae7c #f0e1e1
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–0.6s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 62%–69%, y 26%–29% · #2b1c19 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 31%–38%, y 32%–35% · #352220 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 13%–16%, y 72%–76% · #b97a8c · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 28%–34%, y 94%–100% · #5f3d45 · [crop](shots/shot_001_st_04.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 0%–100%, y 0%–88%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #2 0.6–2.1s · 5 events</summary>

![#2 0.6–2.1s](shots/shot_002_strip.jpg)

- Ground #170d10; other main colours #3b221e #ec7b52 #983730 #775e57; drawn layer #f8a850 #f1d8d3 #bd6a5d #633f32
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 0.6–2.1s](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 63% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 0.63–1.90s · top (x 0%–100%, y 0%–49%) · changes, unfolds rightward (draw-on / grow / wipe), instant · #201718 · text “GRAPHIFYSCENE 01 / CLAUDEKILLED / THE TOKENPROBLEM” · [crop](shots/shot_002_el_01.jpg)
2. 0.63–0.77s · bottom (x 0%–67%, y 72%–92%) · changes, moves rightward, instant · #170c13 · text “THE TOKEN / THE TOKEN PROBLEM” · [crop](shots/shot_002_el_02.jpg)
3. 0.63–0.90s · bottom (x 40%–91%, y 85%–94%) · changes, moves rightward, ease-out · #11080e · [crop](shots/shot_002_el_03.jpg)
4. 0.63–0.70s · bottom right (x 38%–100%, y 96%–100%) · changes, instant · #08050c · [crop](shots/shot_002_el_04.jpg)
5. 1.43–1.57s · middle (x 40%–89%, y 62%–71%) · appears, slides rightward, instant · #eec520 · [crop](shots/shot_002_el_05.jpg)

</details>

<details class="ref"><summary>Motion #3 2.1–5.1s · 9 events</summary>

![#3 2.1–5.1s](shots/shot_003_strip.jpg)

- Ground #160d12; other main colours #2b1b1b #513530 #e87851 #8b4c3e; drawn layer #e3885c #794e3b #f5dccb #7acb85
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 2.1–5.1s](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 53% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 3 same-size elements, 0.97s apart, about 1.14s each (items 1, 8, 9 below)
1. 2.13–3.27s · top left (x 0%–27%, y 18%–42%) · changes, linear · #211e1c · [crop](shots/shot_003_el_01.jpg)
2. 2.13–2.80s · bottom left (x 0%–51%, y 74%–89%) · changes, moves rightward, ease-in-out · #471c18 · text “MY $20 / DIES / DIES IN TWO” · [crop](shots/shot_003_el_02.jpg)
3. 2.13–2.80s · bottom right (x 67%–100%, y 75%–89%) · changes, moves downward, linear · #130a0f · [crop](shots/shot_003_el_03.jpg)
4. 2.13–2.40s · bottom right (x 73%–96%, y 91%–100%) · changes, moves leftward, ease-in-out · #0f080f · [crop](shots/shot_003_el_04.jpg)
5. 2.27–4.73s · top left (x 0%–9%, y 0%–5%) · appears, slides leftward, ease-out · #3e3023 · [crop](shots/shot_003_el_05.jpg)
6. 2.27–4.87s · top left (x 0%–9%, y 12%–21%) · appears, slides upward, ease-in-out · #57513d · [crop](shots/shot_003_el_06.jpg)
7. 2.33–3.00s · bottom left (x 0%–27%, y 84%–90%) · changes, unfolds downward (draw-on / grow / wipe), linear · #130a0b · [crop](shots/shot_003_el_07.jpg)
8. 3.47–5.00s · bottom left (x 13%–51%, y 68%–90%) · changes, moves leftward, ease-in-out · #ba5437 · text “MY $20 / DIES / DIES IN TWO” · [crop](shots/shot_003_el_08.jpg)
9. 4.07–5.00s · top left (x 0%–29%, y 18%–41%) · changes, scales up, linear · #382923 · [crop](shots/shot_003_el_09.jpg)

</details>

<details class="ref"><summary>Motion #4 5.1–9.0s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #5 9.0–16.4s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #6 16.4–20.1s · 10 events</summary>

![#6 16.4–20.1s](shots/shot_006_strip.jpg)

- Ground #120c12; other main colours #571b1d #6e5968 #321d1e #613b3b; drawn layer #f9ac59 #ca7876 #764b42 #f2d3d9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 16.4–20.1s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 58% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 16.50–16.97s · top (x 9%–100%, y 0%–14%) · appears, slides leftward, linear · #4e2022 · text “GRAPHIFY SCENE 04 / THOUSANDS OFTOKDC7L O?=X* / THOUSANDS OF TOKENS.GONE.” · [crop](shots/shot_006_el_01.jpg)
2. 16.50–19.17s · bottom (x 42%–87%, y 76%–81%) · changes, moves rightward, ease-out · #7c4955 · text “THOUSANDS / THOUSANDS OF TOKENS / GONE” · [crop](shots/shot_006_el_02.jpg)
3. 16.57–17.83s · bottom right (x 87%–100%, y 88%–98%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #090309 · [crop](shots/shot_006_el_03.jpg)
4. 16.77–18.17s · top (x 0%–100%, y 0%–30%) · changes, moves rightward, ease-out · #5b3835 · text “GRAPHIFY SCENE 04 / THOUSANDS OFTOKDC7L O?=X* / 44,794” · [crop](shots/shot_006_el_04.jpg)
5. 18.17–18.50s · middle (x 44%–53%, y 38%–42%) · disappears, moves downward, linear · #f8b453 · [crop](shots/shot_006_el_05.jpg)
6. 18.37–19.63s · middle left (x 0%–24%, y 38%–50%) · appears, unfolds leftward (draw-on / grow / wipe), linear · #5c1719 · [crop](shots/shot_006_el_06.jpg)
7. 18.43–19.97s · top (x 2%–93%, y 0%–36%) · changes, moves downward, linear · #561b1f · text “GRAPHIFY SCENE 04 / THOUSANDS OFTOKDC7L O?=X* / 44,794” · [crop](shots/shot_006_el_07.jpg)
8. 18.50–19.17s · middle right (x 80%–100%, y 59%–64%) · disappears, unfolds leftward (draw-on / grow / wipe), linear · #461317 · [crop](shots/shot_006_el_08.jpg)
9. 18.57–19.57s · middle (x 44%–60%, y 44%–60%) · disappears, unfolds downward (draw-on / grow / wipe), linear · #f8b454 · [crop](shots/shot_006_el_09.jpg)
10. 18.63–19.97s · middle right (x 69%–93%, y 36%–57%) · changes, unfolds leftward (draw-on / grow / wipe), linear · #110a11 · [crop](shots/shot_006_el_10.jpg)

</details>

<details class="ref"><summary>Motion #7 20.1–22.3s · 7 events</summary>

![#7 20.1–22.3s](shots/shot_007_strip.jpg)

- Ground #1f0e12; other main colours #7f615b #634e4b #49231c #4b4040; drawn layer #e77a5c #eaa9a0 #83503d #f9eaec
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 20.1–22.3s](shots/shot_007_elements.jpg)

- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 78% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 20.13–20.60s · top (x 7%–76%, y 1%–10%) · changes, moves rightward, linear · #502a1c · text “GRAPHIFY SCENE 05 / SO WHAT'S THE FIX? / GRAPHIFYSCENE 05” · [crop](shots/shot_007_el_01.jpg)
2. 20.13–21.27s · bottom right (x 93%–100%, y 64%–74%) · disappears, moves upward, ease-out · #bc7284 · [crop](shots/shot_007_el_02.jpg)
3. 20.13–20.73s · bottom (x 0%–100%, y 78%–91%) · disappears, unfolds downward (draw-on / grow / wipe), ease-in-out · #220f12 · text “OKAY / SO WHAT'S” · [crop](shots/shot_007_el_03.jpg)
4. 20.20–20.93s · bottom left (x 0%–20%, y 81%–91%) · changes, unfolds downward (draw-on / grow / wipe), linear · #180608 · [crop](shots/shot_007_el_04.jpg)
5. 21.60–21.80s · middle left (x 0%–22%, y 26%–44%) · changes, moves leftward, linear · #735851 · [crop](shots/shot_007_el_05.jpg)
6. 21.67–21.73s · bottom (x 27%–69%, y 80%–86%) · disappears, instant · #180e14 · text “OKAY / SO WHAT'S” · [crop](shots/shot_007_el_06.jpg)
7. 21.87–22.20s · bottom right (x 78%–100%, y 92%–94%) · appears, slides rightward, linear · #411b16 · [crop](shots/shot_007_el_07.jpg)

</details>

<details class="ref"><summary>Motion #8 22.3–22.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #9 22.7–25.4s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #10 25.4–28.8s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #11 28.8–34.0s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #12 34.0–37.9s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #13 37.9–41.3s · 10 events</summary>

![#13 37.9–41.3s](shots/shot_013_strip.jpg)

- Ground #110d10; other main colours #291a16 #462b1f #f8cd2b #ae6750; drawn layer #f9cc25 #dd7a55 #684939 #eac3c5
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 37.9–41.3s](shots/shot_013_elements.jpg)

- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 56% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 37.97–38.70s · top left (x 0%–64%, y 0%–41%) · appears, slides leftward, ease-out · #231812 · text “GRAPHIFYSCENE 09 / THE SAVIN9C/ / GRAPHIFY SCENE 09” · [crop](shots/shot_013_el_01.jpg)
2. 37.97–38.50s · middle (x 16%–82%, y 41%–79%) · changes, moves rightward, linear · #955c1c · text “BEF9DX / BEFORE / GRAPHIFY” · [crop](shots/shot_013_el_02.jpg)
3. 37.97–38.57s · bottom right (x 91%–100%, y 66%–76%) · disappears, ease-in-out · #201112 · [crop](shots/shot_013_el_03.jpg)
4. 37.97–38.43s · bottom (x 0%–100%, y 82%–95%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #211617 · text “AND THE SAVINGS / UP TO 71 / TIMES” · [crop](shots/shot_013_el_04.jpg)
5. 38.03–40.63s · bottom left (x 0%–11%, y 86%–95%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #262125 · [crop](shots/shot_013_el_05.jpg)
6. 38.03–39.50s · bottom right (x 87%–100%, y 86%–97%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #291412 · [crop](shots/shot_013_el_06.jpg)
7. 38.97–41.23s · middle (x 16%–84%, y 39%–80%) · changes, moves rightward, ease-in · #472e19 · text “BEF9DX / BEFORE / GRAPHIFY” · [crop](shots/shot_013_el_07.jpg)
8. 39.63–40.70s · top (x 0%–93%, y 0%–35%) · changes, moves rightward, ease-in · #331e13 · text “GRAPHIFYSCENE 09 / THE SAVIN9C/ / GRAPHIFY SCENE 09” · [crop](shots/shot_013_el_08.jpg)
9. 40.17–40.70s · bottom (x 16%–84%, y 81%–95%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #2b1919 · text “AND THE SAVINGS / UP TO 71 / TIMES” · [crop](shots/shot_013_el_09.jpg)
10. 41.10–41.23s · bottom right (x 80%–100%, y 81%–82%) · appears, slides leftward, instant · #2e171b · [crop](shots/shot_013_el_10.jpg)

</details>

<details class="ref"><summary>Motion #14 41.3–44.2s · 8 events</summary>

![#14 41.3–44.2s](shots/shot_014_strip.jpg)

- Ground #110d10; other main colours #291f1a #423a27 #d06f58 #f7d42c; drawn layer #d97966 #f8c921 #514f3d #eed5d8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 41.3–44.2s](shots/shot_014_elements.jpg)

- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 45% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 41.40–42.27s · middle left (x 0%–24%, y 42%–59%) · changes, moves leftward, ease-out · #f7b916 · [crop](shots/shot_014_el_01.jpg)
2. 41.40–42.40s · middle (x 33%–100%, y 52%–66%) · changes, moves rightward, ease-in-out · #1d1517 · [crop](shots/shot_014_el_02.jpg)
3. 41.40–42.60s · bottom right (x 42%–100%, y 68%–100%) · changes, moves rightward, ease-in-out · #150e12 · text “THAT / THAT HAS / BE” · [crop](shots/shot_014_el_03.jpg)
4. 41.40–43.60s · bottom left (x 0%–9%, y 68%–73%) · disappears, unfolds downward (draw-on / grow / wipe), ease-out · #170f0e · [crop](shots/shot_014_el_04.jpg)
5. 41.40–43.93s · bottom left (x 0%–11%, y 74%–78%) · disappears, moves rightward, ease-out · #a8523b · [crop](shots/shot_014_el_05.jpg)
6. 43.13–44.07s · middle left (x 0%–24%, y 32%–64%) · changes, moves downward, ease-in-out · #ebc525 · [crop](shots/shot_014_el_06.jpg)
7. 43.20–44.20s · bottom right (x 49%–98%, y 74%–96%) · changes, moves rightward, linear · #291516 · text “THAT / THAT HAS / BE” · [crop](shots/shot_014_el_07.jpg)
8. 43.33–44.20s · bottom left (x 0%–56%, y 80%–100%) · changes, moves downward, ease-in-out · #1f181b · text “THAT / THAT HAS / BE” · [crop](shots/shot_014_el_08.jpg)

</details>

<details class="ref"><summary>Motion #15 44.2–49.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 3.3s per shot; transitions cut×8, jump cut×6

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:00.567 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Orange cube Claude stands left, three red 'TOKEN EATER' cubes with name tags, pink cube front. Header 'CLAUDE KILLED THE TOKEN PROBLEM'. Caption word 'CLAUDE'.
- Text track (text in the picture/bottom): CLAUDE / CLAUDE JUST KILLED
- Text track (text in the picture/middle): TOKEN EATER / TOKEN
- Text track (text in the picture/top): GRAPHIFYSCENE 01 / CLAUDEKILLED / THE TOKEN PROBLEM
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - Temporal noise 1.04, 35% of pixels unchanged frame to frame: sensor noise is present, consistent with live action

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#2 00:00.567–00:02.067 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Orange cube fires lasers, token eaters explode. Caption 'CLAUDE JUST KILLED' (KILLED in red).
- Text track (text in the picture/bottom): THE TOKEN / THE TOKEN PROBLEM
- Text track (text in the picture/middle): WAIT...
- Text track (text in the picture/top): GRAPHIFYSCENE 01 / CLAUDEKILLED / THE TOKENPROBLEM / GRAPHIFY SCENE 01
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#3 00:02.067–00:05.100 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Glass tube with gold coins draining from a gold ring; pink cube speech bubble 'WAIT...'. Header '$20 PLAN DIES IN 2 DAYS'.
- Text track (text in the picture/bottom): MY $20 / DIES / DIES IN TWO / DAYS
- Text track (text in the picture/middle): WAIT..
- Text track (text in the picture/middle): DAY / U / DAY 2
- Text track (text in the picture/top): GRAPHIFYSCENE 01 / $20PLANDEAD IN2DAYS / OGRAPHIFY SCENE 01 / GRAPHIFY SCENE 02
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 52%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#4 00:05.100–00:08.967 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Scale/balance: small gold stack vs bigger stack, glowing diamond icon above. 'NOT ANYMORE' / 'ONE FREE TOOL = $100 PLAN'.
- Text track (text in the picture/bottom): NOT ANYMORE / ONE FREE / MAKES / LIKE
- Text track (text in the picture/middle): $20 / $100 / $1 / PLAN
- Text track (text in the picture/middle): SAME POWER
- Text track (text in the picture/top): GRAPHIFY SCENE 02 / $20PLAN=$100PLAN / $20 PLAN =$100PLAN
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 71%, 3D render 9%, AI-generated video 7% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 67% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 1% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - A face covers 8% of the frame and appears in 67% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.10, 120 colours, 29% flat blocks
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#5 00:08.967–00:16.433 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Camera dolly down a corridor of server racks/file walls. Caption 'SO WHY...'.
- Text track (text in the picture/bottom): SO / IT / IT DIE SO / FAST
- Text track (text in the picture/middle): WHY? / Why?
- Text track (text in the picture/middle): EE / TOKENS US%6 / TOKENS USED
- Text track (text in the picture/middle): EVERY FILE / EVERYFILE / EVERYFUNCTION
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 50%, 3D render 31%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#6 00:16.433–00:20.067 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Huge gold token column pouring into a red-lit pedestal. Caption 'THOUSANDS' of tokens.
- Text track (text in the picture/bottom): THOUSANDS / THOUSANDS OF TOKENS / GONE / ASK
- Text track (text in the picture/middle): BEFORE YOUR 1ST QUESTION
- Text track (text in the picture/top): GRAPHIFY SCENE 04 / THOUSANDS OFTOKDC7L O?=X* / THOUSANDS OF TOKENS.GONE. / GRAPHIFYSCENE 04
- Text track (text in the picture/top): 44,794 / 36,780 / 28,766 / 20,752
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.11) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#7 00:20.067–00:22.300 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Both cubes, spotlight; pink asks 'OKAY, SO WHAT'S THE FIX?'
- Text track (text in the picture/bottom): OKAY / SO WHAT'S
- Text track (text in the picture/middle): THE FIX? / THEFIX?
- Text track (text in the picture/top): GRAPHIFY SCENE 05 / SO WHAT'S THE FIX? / GRAPHIFYSCENE 05
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#8 00:22.300–00:22.667 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Picture: Spotlight cone, spinning orange diamond/gyroscope, pink bubble 'THE FIX?'
- Text track (text in the picture/bottom): IT'S CALLED GRAPHIFY
- Text track (text in the picture/top): GRAPHIFYSCENE 05 / MEETGRAPHI3V
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 49%, 3D render 31%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.16, 164 colours, 17% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - Temporal noise 1.26, 32% of pixels unchanged frame to frame: sensor noise is present, consistent with live action

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#9 00:22.667–00:25.367 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Picture: Big glowing diamond with orbit rings burst, header 'MEET GRAPHIFY', caption 'IT'S CALLED GRAPHIFY' (GRAPHIFY orange).
- Text track (text in the picture/bottom): IT'S CALLED GRAPHIFY / FREE / AND / AND OPEN SOURCE
- Text track (text in the picture/middle): GRAPHIEY / GRAPHIFY
- Text track (text in the picture/middle): FREE / OPEN / SOURCE / OPEN SOURCE
- Text track (text in the picture/top): GRAPHIFYSCENE 05 / MEETGRAPHIFY
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 49%, 3D render 31%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#10 00:25.367–00:28.767 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Picture: Wall of code-file screens behind cubes; caption 'RUN'.
- Text track (text in the picture/bottom): RUN IT ONCE / AND / YOUR / YOUR WHOLE CODEBASE
- Text track (text in the picture/middle): cLaude-~/my-project / /graphi / > /graphify . / claude-~/my-project
- Text track (text in the picture/middle):  graph built : graphify-out/
- Text track (text in the picture/top): GRAPHIFYSCENE 06 / RUN ONCE->KNOWLEDGE1BH* / RUN ONCE-KNOWLEDGEGRAPH / RUN ONCE-KNOWLEDGE GRAPH
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 51%, 3D render 32%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.15) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#11 00:28.767–00:34.000 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Picture: Orange/white node graph assembling in air (knowledge graph); caption 'LIKE'.
- Text track (text in the picture/bottom): LIKE A / OF MY / OF MY CODE / EXACTLY
- Text track (text in the picture/middle): Amap?
- Text track (text in the picture/middle): FILES / FUNCTIONS
- Text track (text in the picture/middle): CONNECTIONS
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 72%, 3D render 9%, AI-generated video 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.16, 144 colours, 18% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#12 00:34.000–00:37.900 · code / template render</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Picture: Dense node graph fully formed, camera pushes; caption 'NEXT'.
- Text track (text in the picture/bottom): NEXT / NEXT SESSION / CLAUDE DOESN'T / CLAUDE DOESN'T RE-READ
- Text track (text in the picture/middle): WALK THE GRAPH
- Text track (text in the picture/top): GRAPHIFYSCENE 08 / NORE-READING.&JD5 V1A$RM2PR / NORE-READING.JUST NAVIGATE. / GRAPHIFY SCENE 08
- Text track (text in the picture/top): X / RE-READ FILES
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 73%, 3D render 9%, AI-generated video 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.17, 166 colours, 20% flat blocks
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.20) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#13 00:37.900–00:41.333 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Picture: Two gold token bars above each cube, comparison; caption 'AND'.
- Text track (text in the picture/bottom): AND THE SAVINGS / UP TO 71 / TIMES / TIMES FEWER TOKENS
- Text track (text in the picture/middle): BEF9DX / BEFORE / GRAPHIFY
- Text track (text in the picture/middle): 71* / 718
- Text track (text in the picture/middle): FEWER / TOKENS / FEWER TOKENS
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 52%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#14 00:41.333–00:44.233 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Picture: One giant gold bar vs small bar: '71x'; caption 'THAT' (has to be a typo).
- Text track (text in the picture/bottom): THAT / THAT HAS / BE / BE A
- Text track (text in the picture/middle): AtypO?
- Text track (text in the picture/middle): NOTATYPO
- Text track (text in the picture/top): GRAPHIFYSCENE 10 / 71x FEWER TOKBDH / GRAPHIFY SCENE 10 / 71x FEWER TOKENS
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 54%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 33% flat colour blocks, 95% of pixels use only 96 colours, 43% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#15 00:44.233–00:49.667 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Picture: Graph above both cubes, cubes wear hats; caption 'DROP' a comment GRAPH.
- Text track (text in the picture/bottom): DROP A / AND WE'LL DM / YOU THE REPO / PLUS
- Text track (text in the picture/middle): COMMENT GRAPH
- Text track (text in the picture/middle): skillwars.aid / Here's the Graphify repo + setup guide / skillwars.ai
- Text track (text in the picture/top): GRAPHIFYSCENE 11 / COMMENT"GRAPH" / COMMENT "GRAPH" / GRAPHIFY SCENE 11
- [AI assistant review] Three.js-style voxel scene: two cube characters (orange 'Claude', pink with bow 'skeptic') on a neon grid city at night, stable geometry, glow/bloom, HUD header 'GRAPHIFY · SCENE NN' top, one-word kinetic captions bottom

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 42%, 3D render 34%, 2D animation 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.19, 198 colours, 18% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
