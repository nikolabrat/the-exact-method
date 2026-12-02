# How this video was made: aiconstantly-architects.mp4

**In one line**: Hook: Claude just killed architects (finished floor plan on frame 0) → … → CTA: comment HOUSE for setup
**How it was made**: Mixed production: code / template render 98% + still image + pan/zoom 2%

- 1:12 · vertical 9:16 · 32 shots, 2.2s each on average
- Confidence 82%, based on: tool measurements + AI assistant reviewed 32 shots
- ⚠️ 6 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **Opening 0.0–2.9s**: Hook: Claude just killed architects (finished floor plan on frame 0)

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 31 shots (98%), still image + pan/zoom 1 shot (2%); includes real material in 5 shots (20%) | screen recording / motion graphics in code; a single image held or moved |
| **Packaging** | 66 subtitle lines (middle/top, up to 2 rows): black text, line height 3.1%; entrance: hard in×26, type-on×16, scale pop×7, fade in×1; keywords change colour as they are spoken; text label ×1 (1 of them follow an object): "Every shot of " | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | voice（TTS voice-over）, music (77 BPM, to confirm), 1 sound effects | voice: TTS voice-over; music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–2.9s | #1 | grab attention | Hook: Claude just killed architects (finished floor plan on frame 0) |
| 2.9–3.6s | #2 | set the scene | Takes your wishlist |
| 3.6–4.7s | #3 | add information | — |
| 4.7–5.3s | #4 | show evidence | Builds it in Blender |
| 5.3–7.2s | #5, #6 | add information | — |
| 7.2–9.4s | #7 | show evidence | Walks you through it |
| 9.4–27.1s | #8–#12 | add information | Step 1: connect Claude to Blender (free official connector) → Step 2: don't ask for a house, ask for a plan (wishlist in metres + checklist) |
| 27.1–27.6s | #13 | turn | Step 3: let it build |
| 27.6–29.2s | #14 | add information | — |
| 29.2–37.0s | #15, #16 | show evidence | Floors, walls, glass, roof, 175 furniture pieces → It checked its own renders and fixed what was wrong |
| 37.0–39.3s | #17, #18 | add information | — |
| 39.3–43.2s | #19 | turn | Rehook: but step 4 is what makes it work |
| 43.2–43.7s | #20 | add information | — |
| 43.7–47.0s | #21 | show evidence | Step 4: change anything in one sentence (night, lift roof, add pool) |
| 47.0–53.1s | #22–#24 | add information | — |
| 53.1–54.3s | #25 | show evidence | Every shot is a real render, not AI video |
| 54.3–66.5s | #26–#30 | add information | — |
| 66.5–72.0s | #31, #32 | call to action | CTA: comment HOUSE for setup → CTA |

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

<details class="ref"><summary>all 26 lines</summary>

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.2–1.6s | narration | Pa just killed architects. | measured: rate normal (2.8 words/s) |
| 2.0–5.8s | narration | Claude can now take your wish list, design the whole house and build it in blender. | measured: rate fast (4.2 words/s) |
| 6.2–8.2s | narration | Then walk you through it, here's exactly how. | measured: rate fast (4.1 words/s) |
| 9.3–10.1s | narration | Step1. | measured: rate slow (1.3 words/s), 1.1s pause before |
| 10.5–11.9s | narration | Connect Claude to blender. | measured: rate normal (2.9 words/s) |
| 12.8–14.8s | narration | Slenda's own team makes the free connector. | measured: rate fast (3.4 words/s), 0.8s pause before |
| 15.1–16.3s | narration | Add it and switch it on. | measured: rate fast (5.0 words/s) |
| 17.1–17.8s | narration | Step 2. | measured: rate normal (2.9 words/s), more pitch movement than the other lines, 0.8s pause before |
| 18.3–20.4s | narration | Don't ask for a house, ask for a plan. | measured: rate fast (4.2 words/s) |
| 21.2–23.9s | narration | Your wish list in exact meters plus one line. | measured: rate fast (3.4 words/s), 0.8s pause before |
| 24.8–26.6s | narration | Write yourself a checklist first. | measured: rate normal (2.8 words/s), 0.9s pause before |
| 27.0–28.6s | narration | Step three, let it build. | measured: rate normal (3.0 words/s), quieter than the other lines |
| 29.2–31.5s | narration | Floors, walls, glass. | measured: rate slow (1.3 words/s) |
| 31.9–33.2s | narration | A roof with deep eaves. | measured: rate fast (3.6 words/s) |
| 33.6–39.4s | narration | Then the garden and 175 pieces of furniture, it checked its own renders and fixed what was wrong. | measured: rate normal (3.1 words/s) |
| 40.0–42.6s | narration | But step four is the part that actually makes it work. | measured: rate fast (4.2 words/s), more pitch movement than the other lines, 0.7s pause before |
| 43.1–43.9s | narration | Step 4. | measured: rate normal (2.8 words/s) |
| 44.2–48.8s | narration | Change anything in one sentence, Take it from afternoon to with the lights coming on, | measured: rate normal (3.3 words/s) |
| 48.8–52.5s | narration | lift the roof off so I can see inside, add a lap pool to the garden. | measured: rate fast (4.3 words/s) |
| 53.1–55.8s | narration | Every shot of this house is a real render of the real model. | measured: rate fast (4.8 words/s) |
| 56.0–57.2s | narration | Not an AI video. | measured: rate fast (3.4 words/s) |
| 58.0–60.9s | narration | And Bnder's own camera walks you from the front door to the garden. | measured: rate fast (4.5 words/s), 0.8s pause before |
| 61.5–62.6s | narration | Archiects aren't dead. | measured: rate normal (2.7 words/s) |
| 62.9–65.9s | narration | It's a concept, not building plans, so take it to yours. | measured: rate fast (3.7 words/s) |
| 66.4–68.4s | narration | Comment house and I'll send you the full setup. | measured: rate fast (4.5 words/s) |
| 69.3–69.8s | narration | It？ | measured: rate normal (2.5 words/s), flat pitch, lower than this speaker's other lines, quieter than the other lines, 0.9s pause before |

</details>

## Shot list

| # | Frame | Time | What it says | Picture | Camera | Made with |
|---|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 2.9s | grab attention: Hook: Claude just killed architects (finishe… | Header 'Claude just killed'; floor-plan card from top view (… | static (subject moves) | code / template render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:02.9 · 0.7s | set the scene: Takes your wishlist | Wishlist card '16x34 m block, single storey, 3 bedrooms...' | static | code / template render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:03.6 · 1.1s | add information | Grey page; numbered step rail top; card with real Blender wi… | smooth move | code / template render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:04.7 · 0.6s | show evidence: Builds it in Blender | Real Blender window 'speed up' building the model | static | code / template render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:05.3 · 0.7s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:06.0 · 1.2s | add information | Grey page; numbered step rail top; card with real Blender wi… | static (subject moves) | code / template render |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:07.2 · 2.2s | show evidence: Walks you through it | Photoreal render of finished house with deck | static | code / template render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:09.4 · 0.5s | add information | Grey page; numbered step rail top; card with real Blender wi… | smooth move | code / template render |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:09.9 · 2.7s | add information: Step 1: connect Claude to Blender (free off… | Step rail ① 'Connect Claude to Blender', connector settings … | smooth move | code / template render |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:12.7 · 4.5s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:17.2 · 3.2s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:20.4 · 6.8s | add information: Step 2: don't ask for a house, ask for a pl… | Step ② 'Ask for a plan', prompt card | static | code / template render |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:27.1 · 0.5s | turn: Step 3: let it build | Big ③ circle on rail (step transition) | handheld shake | code / template render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:27.6 · 1.6s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:29.2 · 7.2s | show evidence: Floors, walls, glass, roof, 175 furniture pie… | Floor plan build replay | static (subject moves) | code / template render |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:36.4 · 0.6s | show evidence: It checked its own renders and fixed what was… | 'Claude's own self-check renders' cards | smooth move | code / template render |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:37.0 · 0.6s | add information | Grey page; numbered step rail top; card with real Blender wi… | smooth move | code / template render |
| 18 | ![#18](shots/shot_018_first.jpg) | 0:37.6 · 1.6s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 19 | ![#19](shots/shot_019_first.jpg) | 0:39.3 · 4.0s | turn: Rehook: but step 4 is what makes it work | Empty page, word 'But' | static | code / template render |
| 20 | ![#20](shots/shot_020_first.jpg) | 0:43.2 · 0.5s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 21 | ![#21](shots/shot_021_first.jpg) | 0:43.7 · 3.3s | show evidence: Step 4: change anything in one sentence (nigh… | Render + prompt chip 'Take it from afternoon...' then night … | static | code / template render |
| 22 | ![#22](shots/shot_022_first.jpg) | 0:47.0 · 1.6s | add information | Grey page; numbered step rail top; card with real Blender wi… | static | code / template render |
| 23 | ![#23](shots/shot_023_first.jpg) | 0:48.6 · 2.1s | add information | Grey page; numbered step rail top; card with real Blender wi… | smooth move | code / template render |
| 24 | ![#24](shots/shot_024_first.jpg) | 0:50.7 · 2.4s | add information | Grey page; numbered step rail top; card with real Blender wi… | smooth move | code / template render |
| 25 | ![#25](shots/shot_025_first.jpg) | 0:53.1 · 1.2s | show evidence: Every shot is a real render, not AI video | Slow push on real Cycles render cards, label 'REAL RENDER · … | whole-frame zoom / pan | still image + pan/zoom |
| 26 | ![#26](shots/shot_026_first.jpg) | 0:54.3 · 0.9s | add information | Grey page; numbered step rail top; card with real Blender wi… | whole-frame zoom / pan | code / template render |
| 27 | ![#27](shots/shot_027_first.jpg) | 0:55.2 · 0.5s | add information | Grey page; numbered step rail top; card with real Blender wi… | whole-frame zoom / pan | code / template render |
| 28 | ![#28](shots/shot_028_first.jpg) | 0:55.7 · 1.0s | add information | Grey page; numbered step rail top; card with real Blender wi… | whole-frame zoom / pan | code / template render |
| 29 | ![#29](shots/shot_029_first.jpg) | 0:56.7 · 1.2s | add information | Grey page; numbered step rail top; card with real Blender wi… | handheld shake | code / template render |
| 30 | ![#30](shots/shot_030_first.jpg) | 0:57.9 · 8.7s | add information | Grey page; numbered step rail top; card with real Blender wi… | static (subject moves) | code / template render |
| 31 | ![#31](shots/shot_031_first.jpg) | 1:06.5 · 2.1s | call to action: CTA: comment HOUSE for setup | 'Comment' heavy italic word | static | code / template render |
| 32 | ![#32](shots/shot_032_first.jpg) | 1:08.6 · 3.4s | call to action: CTA | End card | static | code / template render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading)

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 66 subtitle lines (middle/top, up to 2 rows): black text, line height 3.1%; entrance: hard in×26, type-on×16, scale pop×7, fade in×1; keywords change colour as they are spoken
- text label ×1 (1 of them follow an object): "Every shot of "

<details class="ref"><summary>text timeline (67 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.60s | subtitle | REPLAYREAL BUILD ORDER | white text, keywords highlighted in grey, line height 1.6% (about 20px) | slide out | — |
| 2.90–3.50s | subtitle | OUR WISH LIST | grey text, line height 1.8% (about 23px) | hard out | — |
| 2.90–3.50s | subtitle | : 16  34 m block, street to the south | black text, line height 2.4% (about 31px) | hard in | — |
| 2.90–3.50s | subtitle | : 3 bedrooms, 2 small studies | black text, line height 2.1% (about 27px) | hard in / hard out | — |
| 4.80–6.00s | subtitle | REAL BLENDER WINDOWSPED UP | white text, black outline, line height 1.3% (about 17px) | hard in / hard out | — |
| 9.90–17.20s | subtitle | Connect Claude to Blender | black text, line height 2.0% (about 26px) | hard in / hard out | — |
| 10.30–11.20s | subtitle | Task House design in Blender  | grey text, line height 1.2% (about 16px) | hard in / hard out | — |
| 10.30–12.70s | subtitle | Loaded tools, used blender> | grey text, line height 1.6% (about 20px) | hard in / hard out | — |
| 10.50–11.30s | subtitle · follows an object | Connect Claude | black text, line height 2.9% (about 38px) | type-on / slide out | — |
| 11.50–13.10s | subtitle · follows an object | to Blender. | black text, line height 3.2% (about 41px) | hard in (bounces / changes colour midway) | — |
| 11.50–12.50s | subtitle | anutenme ue Dienucrversic | black text, line height 1.0% (about 13px) | fade in / fade out | — |
| 12.50–17.20s | subtitle | REAL BLENDER WINDOW | white text, line height 1.5% (about 19px) | hard out | — |
| 13.50–14.10s | subtitle · follows an object | makes the free | black text, line height 3.4% (about 43px) | hard out | — |
| 14.40–14.90s | subtitle | makes the free connector. | black text, line height 3.2% (about 41px) | hard in / hard out | — |
| 15.00–17.10s | subtitle · follows an object | and switch it on. | black text, line height 3.3% (about 42px) | type-on / hard out | — |
| 16.90–17.20s | subtitle | 2 | grey text, keywords highlighted in black, line height 5.2% (about 66px) | hard in / hard out | — |
| 17.50–27.10s | subtitle | Ask for a plan | black text, line height 2.3% (about 30px) | pop / hard out | — |
| 17.80–19.30s | subtitle | a house. | black text, line height 6.9% (about 88px) | hard in / hard out | — |
| 18.40–19.40s | subtitle · follows an object | Don't ask for a house. | black text, line height 3.6% (about 46px) | type-on / hard out | — |
| 19.50–20.30s | subtitle · follows an object | Ask for a plan. | black text, line height 3.7% (about 47px) | type-on / hard out | — |
| 20.30–21.40s | subtitle | Your wish list, | black text, line height 3.0% (about 38px) | hard out | — |
| 20.50–22.60s | subtitle | THE PROMPT | grey text, line height 1.7% (about 22px) | pop / shrink out (bounces / changes colour midway) | — |
| 20.50–22.60s | subtitle | The brief: [our wish list] | grey text, white outline, line height 2.0% (about 26px) | pop / shrink out (bounces / changes colour midway) | — |
| 21.50–22.70s | subtitle · follows an object | in exact metres, | black text, line height 2.9% (about 36px) | type-on | — |
| 22.70–23.40s | subtitle | plus one | black text, line height 3.4% (about 44px) | hard in / slide out | — |
| 23.50–25.50s | subtitle | house for this family, then build it for | white text, line height 2.3% (about 29px) | hard out | — |
| 24.00–27.00s | subtitle · follows an object | write yourself a checklist first. | black text, line height 3.4% (about 44px) | type-on / hard out | — |
| 25.50–26.60s | subtitle | CHECKLIST.MDWRITTEN BY CLAUDE | grey text, line height 1.6% (about 20px) | fade out (bounces / changes colour midway) | — |
| 27.00–27.10s | subtitle | 3 | grey text, white outline, line height 5.5% (about 70px) | hard in / hard out | — |
| 27.50–39.20s | subtitle | Let it build | black text, line height 2.3% (about 30px) | hard in / hard out | — |
| 27.50–28.90s | subtitle | REAL BLENDER WINDOWSPED UP | white text, line height 1.5% (about 19px) | pop / hard out | — |
| 28.00–29.20s | subtitle | Let it build. | black text, line height 3.1% (about 40px) | type-on / hard out | — |
| 29.00–29.60s | subtitle | PARKING | grey text, line height 1.1% (about 14px) | hard in / hard out | — |
| 29.30–29.90s | subtitle | Floors. | black text, line height 3.5% (about 45px) | hard in / hard out | — |
| 29.90–30.50s | subtitle | Walls. | black text, line height 3.8% (about 48px) | hard in / hard out | — |
| 30.50–30.60s | subtitle | Glass. | black text, line height 3.8% (about 48px) | hard in / hard out | — |
| 31.00–32.10s | subtitle · follows an object | A roof with deep | black text, line height 3.0% (about 39px) | hard out (bounces / changes colour midway) | — |
| 32.10–32.60s | subtitle | A roof with deep eaves. | black text, line height 3.4% (about 44px) | hard in / hard out | — |
| 34.40–35.10s | subtitle · follows an object | and 175 pieces | black text, line height 3.6% (about 46px) | type-on / hard out | — |
| 35.50–36.40s | subtitle | and 175 pieces of furniture. | black text, line height 3.5% (about 45px) | hard out | — |
| 36.50–37.60s | subtitle · follows an object | It checked its own renders, | black text, line height 3.2% (about 41px) | type-on | — |
| 36.50–38.50s | subtitle | CLAUDE'S OWN SELF-CHECK RENDERS | white text, black box, line height 1.4% (about 18px) | hard in | — |
| 37.80–38.70s | subtitle · follows an object | and fixed what was wrong. | black text, line height 3.6% (about 46px) | hard out | — |
| 38.50–39.20s | subtitle | FIXEDFINAL RENDER | white text, line height 1.6% (about 20px) | hard in / hard out | — |
| 40.50–43.30s | subtitle · follows an object | is the part that | black text, line height 3.9% (about 50px) | type-on / hard out (bounces / changes colour midway) | — |
| 43.50–52.60s | subtitle | Change anything | black text, line height 2.8% (about 36px) | pop | — |
| 44.00–52.60s | subtitle | BLENDER RENDERONE PROMPT EACH | white text, black box, line height 1.6% (about 20px) | pop / hard out | — |
| 44.50–44.90s | subtitle | Change anything, | black text, line height 4.1% (about 52px) | hard in / hard out | — |
| 45.00–46.40s | subtitle | in one sentence. | black text, line height 3.3% (about 42px) | type-on / hard out | — |
| 46.40–47.60s | subtitle · follows an object | Take it from afternoon to night, with | black text, line height 2.5% (about 32px) | hard out | — |
| 47.90–48.40s | subtitle | Take it from afternoon to night, with th | black text, line height 2.7% (about 35px) | hard in / shrink out | — |
| 48.50–50.10s | subtitle · follows an object | Lift the roof off so I can see | black text, line height 2.4% (about 30px) | slide out | — |
| 50.80–53.10s | subtitle · follows an object | Add a lap pool to the garden. | black text, line height 2.7% (about 35px) | type-on / hard out | — |
| 53.00–54.30s | text label · follows an object | Every shot of this house | grey text, black outline, line height 3.8% (about 49px) | slide out | — |
| 53.00–57.90s | subtitle | REAL RENDERCYCLES | white text, black outline, line height 1.6% (about 20px) | hard out | — |
| 54.50–55.60s | subtitle · follows an object | of the real | black text, line height 3.2% (about 41px) | type-on (bounces / changes colour midway) | — |
| 55.80–57.90s | subtitle · follows an object | not an Al video. | black text, line height 3.3% (about 42px) | hard out | — |
| 58.00–58.60s | subtitle · follows an object | And Blender's own | black text, line height 3.5% (about 45px) | type-on / hard out | — |
| 58.00–66.50s | subtitle | BLENDER'S OWN CAMERAEEVEE | white text, grey box, line height 1.6% (about 20px) | hard in / hard out | — |
| 59.00–59.70s | subtitle · follows an object | walks you from | black text, line height 3.6% (about 46px) | hard out | — |
| 59.70–60.20s | subtitle | walks you from the front | black text, line height 3.5% (about 45px) | hard in / hard out | — |
| 60.50–61.10s | subtitle · follows an object | to the garden. | black text, line height 3.2% (about 41px) | hard in / hard out | — |
| 63.00–63.60s | subtitle · follows an object | It's a concept, not | black text, line height 3.8% (about 48px) | type-on / hard out | — |
| 63.80–64.50s | subtitle | It's a concept, not building plans | black text, line height 3.8% (about 49px) | hard in / hard out | — |
| 64.50–66.40s | subtitle · follows an object | so take it to yours. | black text, line height 3.4% (about 44px) | hard out | — |
| 67.00–68.10s | subtitle · follows an object |  and I'll send you | black text, line height 3.2% (about 41px) | type-on | — |
| 67.50–68.70s | subtitle | the full | black text, line height 3.0% (about 38px) | pop / fade out | — |

</details>

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Voice**

- sung
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Music**

- Tempo: 77 BPM; F major; ending: ends before the video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (1)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | ding | 1 | 39.9s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.6 dBFS, peak -1.8 dBFS
- sound runs across cuts, laid in post as one bed (background changes 5.6dB at cuts vs 5.1dB within shots)
- Voice on 65% of the duration, pitch about 158.6Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- tempo may also be 38.6/154.3 BPM; music on 42% of the duration (0.0–68.0s); section changes at 5.5s, 10.5s, 17.0s, 21.5s, 32.0s, 67.5s; 3% of cuts land on a beat (chance: about 8%)
- Music source: to confirm (stock library music 60%, AI-generated music 20%, well-known song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- Shot #7 (7.2–9.4s): embedded video clip: real material or generated, to confirm
- Shot #26 (54.3–55.2s): embedded video clip: real material or generated, to confirm
- Shot #27 (55.2–55.7s): photo / image: real material or generated, to confirm
- Shot #28 (55.7–56.7s): embedded video clip: real material or generated, to confirm
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (60%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 18 steps as the original (narrative line under “Content and structure”)
2. **Collect material**: the real material in the picture (screen recording) needs the original files, listed under “What to prepare”
3. **Voice**: the original is TTS voice-over; record it yourself or use TTS; 26 lines with their pace in the script table under “Sound”
4. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
5. **Stills with moves**: swap in your images; the agent moves them the way the original does
6. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
7. **Music**: find a track at the same tempo and mood (source: to confirm, about 77 BPM, F major)
8. **Sound effects**: 1; place similar ones from a library at the times under “Sound”
9. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### What to prepare

- Real files shown in the picture (screenshots, photos, recordings; get the originals):
  - **screen recording** (part of the frame x7% y31% w86% h40%): shots #1, 2.9s in all
  - **screen recording** (part of the frame x7% y31% w85% h40%): shots #2, #3, 1.8s in all
  - **screen recording** (part of the frame x3% y33% w93% h17%): shots #9, 2.7s in all
  - **screen recording** (part of the frame x5% y33% w90% h40%): shots #12, 6.8s in all

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#24 (0.0–53.1s)
- Part 2: shots #26–#32 (54.3–72.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–2.9s | UI / document | Header 'Claude just killed'; floor-plan card from top view (the result at frame 0) | static frame, elements move inside it | ground #b8b3b0 · #babdc2 #5f6a77 #92969d #717b6a · drawn #d6d7dc #5a674c #677188 #242324 | 73.512.95.7 / Claude just killed / architects. |
| #2 | 2.9–3.6s | UI / document | Wishlist card '16x34 m block, single storey, 3 bedrooms...' | static | ground #b8b3b0 · #fafbfc #bdbab9 #a09ea1 #dfe0e1 · drawn #fdfbfd #524d4c #415598 #7f8294 | STUDY1 / Claude just killed / architects. |
| #3 | 3.6–4.7s | kinetic type | Grey page; numbered step rail top; card with real Blender window / render; caption line | pull out 2%/s | ground #b9b4b1 · #faf9fb #e5e0db #d0ccb9 #a7a5a5 · drawn #fbf8f8 #415599 #757683 #3b3431 | Claude just killed / architects. |
| #4 | 4.7–5.3s | kinetic type | Real Blender window 'speed up' building the model | static | ground #b8b3b0 · #47474a #9c9b9f #323132 #666364 · drawn #464345 #211e1f #405598 | Claude just killed / architects. |
| #5 | 5.3–6.0s | kinetic type | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | ground #b8b3b0 · #5d6051 #474849 #353530 #4d503e · drawn #1f1d1c #353430 #4d4b49 #506097 | Claude just killed / architects. |
| #6 | 6.0–7.2s | kinetic type | Grey page; numbered step rail top; card with real Blender window / render; caption line | static frame, elements move inside it | ground #b8b3b0 · #b2bdca #aba8a7 #cdd0d8 #8a8e9b · drawn #6a6564 #7c818d #16171a #3f5599 | Claude just killed / architects. |
| #7 | 7.2–9.4s | kinetic type | Photoreal render of finished house with deck | static | white | Claude just killed / architects. |
| #8 | 9.4–9.9s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | pull out 20%/s, picture drifts up | ground #b8b3b0 · #bab5b3 #bcb9b8 #bebbba · drawn #211b19 #8a8583 #655f5d #3b3633 | — |
| #9 | 9.9–12.7s | kinetic type | Step rail ① 'Connect Claude to Blender', connector settings card | push in 1%/s | ground #b8b3b0 · #bcb8b5 #f8f9fb #d8d6d9 #aaa5a0 · drawn #fcfafc #4c4644 | 1 / Connect Claude to Blender |
| #10 | 12.7–17.2s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | ground #b8b3b0 · #4d573b #606854 #282729 #8a8988 · drawn #41413d #211f20 #fbf9fb | REAL BLENDER WINDOW / 2 / 1 / Connect Claude to Blender |
| #11 | 17.2–20.4s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | ground #b8b3b0 · #bcb9b8 #cfd1d7 #bdc5c3 #9ea19c · drawn #5a5e54 #d5d6db #282220 #838288 | 2 /  Ask for a plan / Ask for a plan |
| #12 | 20.4–27.1s | UI / document | Step ② 'Ask for a plan', prompt card | static | ground #b8b3b0 · #fcfafc #bbb8b7 #aba8a7 #dddcde · drawn #fdfbfc #4c4747 | your own work... 5. Render.... / 2 / Ask for a plan |
| #13 | 27.1–27.6s | vector shapes | Big ③ circle on rail (step transition) | pull out 80%/s, picture drifts up | ground #b8b3b0 · #bab5b3 #bdb9b6 #bbb7b4 #bfbbb8 · drawn #231e1b #97918f #45403d #6f6a68 | REAL BLENDER WINDOWSPED UP / 3 / Let it build |
| #14 | 27.6–29.2s | UI / document | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | ground #b8b3b0 · #575e48 #484940 #353735 #2b292a · drawn #353333 #201e1e #4f4c4b | DECK (1.5 m eave above) / Let it build. / 3 / Let it build |
| #15 | 29.2–36.4s | vector shapes | Floor plan build replay | static frame, elements move inside it | ground #b7b5b5 · #9b8175 #dce5ef #35472c #a29895 · drawn #e0e2e7 #575c4b #2a2a24 #6d7376 | DECK (1.5 m eave above / 175 pieces of furniture / 3 / Let it build |
| #16 | 36.4–37.0s | vector shapes | 'Claude's own self-check renders' cards | push in 18%/s, picture drifts up, rotates | white | CLAUDE'S OWN SELF-CHECK RENDERS / 3 / Let it build |
| #17 | 37.0–37.6s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 11%/s, picture drifts up, rotates | white | It checked its own renders, / CLAUDE'S OWN SELF-CHECK RENDERS / 3 / Let it build |
| #18 | 37.6–39.3s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | white | 3 / Let it build |
| #19 | 39.3–43.2s | kinetic type | Empty page, word 'But' | static | ground #bab5b3 · #a6a3a1 #87868a #68625c #494132 · drawn #342f23 #3e559c #73747a #d3785d | But |
| #20 | 43.2–43.7s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | ground #b8b3b0 · #bab5b3 #bcb8b5 #bdbab9 · drawn #26211f #706b69 #4b4644 #908a88 | 4 / Change anythi |
| #21 | 43.7–47.0s | vector shapes | Render + prompt chip 'Take it from afternoon...' then night version | static | white | 4 / Change anything / THE PROMPT |
| #22 | 47.0–48.6s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static | white, blue | 4 / Change anything / THE PROMPT |
| #23 | 48.6–50.7s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 9%/s, picture drifts up, rotates | white | BLENDER RENDERONE PROMPT EACH / 4 / Change anything / THE PROMPT |
| #24 | 50.7–53.1s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 4%/s | white, green | 4 / Change anything / THE PROMPT / Every |
| #26 | 54.3–55.2s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 4%/s | white | REAL RENDERCYCLES / is a real / of |
| #27 | 55.2–55.7s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 4%/s | white, orange | REAL RENDERCYCLES / of the real |
| #28 | 55.7–56.7s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | push in 3%/s | white, orange | REAL RENDERCYCLES / not / not an Al video. |
| #29 | 56.7–57.9s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | picture drifts up, rotates | white | not an Al video. |
| #30 | 57.9–66.5s | vector shapes | Grey page; numbered step rail top; card with real Blender window / render; caption line | static frame, elements move inside it | ground #b9b4b1 · #e0e4ec #304127 #f5f7fb #43553a · drawn #efeff4 #54564b #263026 #837a70 | And Blender's / And Blender's own / walks / walks you from / walks you from the front / to |
| #31 | 66.5–68.6s | kinetic type | 'Comment' heavy italic word | static | white | Comment / "HOUSE" / setup. |
| #32 | 68.6–72.0s | kinetic type | End card | static | ground #b8b3b0 · #bbb7b4 #bebab7 · drawn #221c1a #4f4a48 #7c7675 #3e559e | @aiconstantly |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #2 | 2.9–3.6s | #b8b5b1 | #f9f9f9, centre (0.52, 0.51), radius 0.43 | #fdfdfd #fcfcf9 | 1 | 0.08 0.31 0.92 0.71 | — |
| scene_02 | #4 | 4.7–5.3s | #b8b5b1 | #4c4c4b, centre (0.50, 0.51), radius 0.45 | #494848 #1c1c1c #363636 | 120 | 0.08 0.32 0.92 0.71 | near still |
| scene_03 | #5 | 5.3–6.0s | #b8b5b1 | #4c503f, centre (0.48, 0.51), radius 0.45 | #1e1f1b #36372f #4f5149 | 260 | 0.08 0.32 0.92 0.70 | near still |
| scene_04 | #8 | 9.4–9.9s | #b8b5b1 | #bebbb8, centre (0.52, 0.36), radius 0.32 | #211d1a #908c89 | 6 | 0.17 0.40 0.98 0.44 | — |
| scene_05 | #9 | 9.9–12.7s | #b8b5b0 | #f3f3f2, centre (0.52, 0.41), radius 0.30 | #fdfdfc #46423f #777470 | 12 | 0.25 0.15 0.96 0.50 | zoom out 3%/s, pans (+0.6%, -0.3%)/s |
| scene_06 | #11 | 17.2–20.4s | #b8b5b1 | #a7a3a0, centre (0.27, 0.41), radius 0.12 | #777370 #4a4643 #484441 | 1 | 0.40 0.15 0.88 0.15 | zoom in 2%/s, pans (-0.0%, +0.7%)/s |
| scene_07 | #12 | 20.4–25.6s | #b8b5b1 | #f8f8f8, centre (0.51, 0.54), radius 0.45 | #fdfdfc | 3 | 0.06 0.15 0.94 0.73 | — |
| scene_08 | #12 | 25.6–27.1s | #b8b5b0 | #fafafa, centre (0.53, 0.50), radius 0.41 | #fdfdfd | 6 | 0.06 0.15 0.94 0.65 | morphs in from the last scene, zoom out 2%/s, turns clockwise 0.6°/s, pans (+0.0%, -0.5%)/s |
| scene_09 | #13 | 27.1–27.6s | #b8b5b0 | — | #26221f #8a8683 #5e5a57 | 11 | 0.16 0.33 0.97 0.43 | — |
| scene_10 | #14 | 27.6–29.2s | #b8b4b1 | #53544e, centre (0.54, 0.49), radius 0.42 | #343434 #1c1c1b #55534f | 19 | 0.04 0.15 0.96 0.64 | near still |
| scene_11 | #19 | 39.3–43.2s | #b8b5b1 | #9b9eae, centre (0.49, 0.42), radius 0.17 | — | — | — | near still |
| scene_12 | #20 | 43.2–43.7s | #b8b5b1 | #bebbb7, centre (0.51, 0.36), radius 0.34 | — | — | — | — |
| scene_13 | #32 | 68.6–72.0s | #b8b5b1 | #a4a19f, centre (0.53, 0.47), radius 0.18 | — | — | — | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–2.9s · 5 events</summary>

![#1 0.0–2.9s](shots/shot_001_strip.jpg)

- Ground #b8b3b0; other main colours #babdc2 #5f6a77 #92969d #717b6a; drawn layer #d6d7dc #5a674c #677188 #242324
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–2.9s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #605a58 · text “Claude just killed” · [crop](shots/shot_001_st_01.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 32% of the frame moves through the whole shot (x 7%–93%, y 31%–71%), e.g. drifting gradients, particle flow, breathing glow
1. 0.80–0.93s · top (x 7%–67%, y 19%–25%) · appears, slides leftward, instant · #616ea0 · text “architects.” · [crop](shots/shot_001_el_01.jpg)
2. 1.67–2.87s · middle right (x 76%–93%, y 35%–62%) · changes, moves upward, ease-in-out · #babcc2 · [crop](shots/shot_001_el_02.jpg)
3. 2.00–2.07s · bottom left (x 11%–27%, y 75%–79%) · appears, instant · #7a7470 · text “Claude” · [crop](shots/shot_001_el_03.jpg)
4. 2.33–2.87s · bottom (x 27%–69%, y 75%–79%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in-out · #837d7a · text “Claude can now take” · [crop](shots/shot_001_el_04.jpg)
5. 2.60–2.87s · bottom (x 27%–64%, y 68%–71%) · appears, slides leftward, linear · #969a9f · text “LIVING / DINING / 73.512.95.7” · [crop](shots/shot_001_el_05.jpg)

</details>

<details class="ref"><summary>Motion #2 2.9–3.6s · 3 events</summary>

![#2 2.9–3.6s](shots/shot_002_strip.jpg)

- Ground #b8b3b0; other main colours #fafbfc #bdbab9 #a09ea1 #dfe0e1; drawn layer #fdfbfd #524d4c #415598 #7f8294
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 2.9–3.6s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #605a58 · text “Claude just killed” · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 8%–67%, y 18%–25% · #3d539c · text “architects.” · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 7%–93%, y 31%–72% · #fdfbfe · text “OUR WISH LIST / : 16  34 m block, street to the south / : Single storey” · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 16%–22%, y 45%–46% · #fdfbfe · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 18%–24%, y 48%–49% · #fdfbfe · text “: Lots of daylight.” · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: horizontal line · x 11%–58%, y 75%–78% · #4d4743 · text “Claude can now take your wish / design” · [crop](shots/shot_002_st_06.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 11%–82%, y 34%–55%), e.g. drifting gradients, particle flow, breathing glow
1. 2.97–3.50s · middle (x 11%–67%, y 36%–40%) · changes, moves rightward, ease-in-out · #d2d0d3 · text “: 16  34 m block, street to the south / : Single storey / LAWN” · [crop](shots/shot_002_el_01.jpg)
2. 2.97–3.50s · middle (x 27%–80%, y 52%–55%) · changes, moves rightward, ease-in-out · #cac8cb · text “: Calm, warm, modern: timber, concrete, plants / PANTRY / COURTYARD” · [crop](shots/shot_002_el_02.jpg)
3. 2.97–3.37s · bottom right (x 58%–89%, y 75%–79%) · appears, unfolds rightward (draw-on / grow / wipe), ease-out · #746e6a · [crop](shots/shot_002_el_03.jpg)

</details>

<details class="ref"><summary>Motion #3 3.6–4.7s · 0 events</summary>

![#3 3.6–4.7s](shots/shot_003_strip.jpg)

- Ground #b9b4b1; other main colours #faf9fb #e5e0db #d0ccb9 #a7a5a5; drawn layer #fbf8f8 #415599 #757683 #3b3431
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 3.6–4.7s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #605a58 · text “Claude just killed” · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 8%–67%, y 18%–25% · #3d539c · text “architects.” · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 7%–24%, y 31%–72% · #fdfbfe · text “Claude Opus 5.5” · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 78%–93%, y 31%–72% · #fdfbfe · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 29%–31%, y 49%–53% · #e8e0d6 · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: shape / text block · x 29%–31%, y 54%–58% · #e8e1d6 · [crop](shots/shot_003_st_06.jpg)
- S7. never moves: shape / text block · x 29%–31%, y 61%–66% · #e9e0d8 · [crop](shots/shot_003_st_07.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 31%–71%, y 31%–70%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #4 4.7–5.3s · 3 events</summary>

![#4 4.7–5.3s](shots/shot_004_strip.jpg)

- Ground #b8b3b0; other main colours #47474a #9c9b9f #323132 #666364; drawn layer #464345 #211e1f #405598
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 4.7–5.3s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #5e5856 · text “Claude just killed” · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 8%–67%, y 18%–25% · #3c539d · text “architects.” · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 7%–93%, y 31%–72% · #484649 · text “der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP / Claude Opus 5.5/Blender” · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 25%–33%, y 76%–78% · #5c5654 · [crop](shots/shot_004_st_04.jpg)
1. 4.77–4.83s · middle left (x 9%–56%, y 32%–35%) · appears, instant · #2a2726 · text “der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP” · [crop](shots/shot_004_el_01.jpg)
2. 4.77–5.23s · bottom left (x 9%–56%, y 72%–79%) · changes, moves rightward, ease-in-out · #8c8683 · text “Claude Opus 5.5/Blender / and build it in” · [crop](shots/shot_004_el_02.jpg)
3. 4.97–5.17s · middle (x 24%–58%, y 41%–60%) · changes, ease-in-out · #797072 · [crop](shots/shot_004_el_03.jpg)

</details>

<details class="ref"><summary>Motion #5 5.3–6.0s · 2 events</summary>

![#5 5.3–6.0s](shots/shot_005_strip.jpg)

- Ground #b8b3b0; other main colours #5d6051 #474849 #353530 #4d503e; drawn layer #1f1d1c #353430 #4d4b49 #506097
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 5.3–6.0s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #5e5856 · text “Claude just killed” · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 8%–67%, y 18%–25% · #3c539d · text “architects.” · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: horizontal line · x 7%–93%, y 31%–35% · #19171a · text “der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP” · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: horizontal line · x 7%–93%, y 68%–72% · #1e1c1f · text “Claude Opus 5.5 /Blender” · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 8%–29%, y 72%–75% · #86807d · text “Claude Opus 5.5 /Blender” · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: shape / text block · x 32%–42%, y 72%–74% · #857f7b · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: shape / text block · x 25%–55%, y 76%–78% · #595351 · text “and build it in Blender.” · [crop](shots/shot_005_st_07.jpg)
1. 5.37–5.43s · bottom (x 56%–73%, y 75%–79%) · appears, instant · #7a7472 · [crop](shots/shot_005_el_01.jpg)
2. 5.43–5.83s · middle (x 7%–93%, y 34%–68%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #666b55 · text “der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP” · [crop](shots/shot_005_el_02.jpg)

</details>

<details class="ref"><summary>Motion #6 6.0–7.2s · 1 events</summary>

![#6 6.0–7.2s](shots/shot_006_strip.jpg)

- Ground #b8b3b0; other main colours #b2bdca #aba8a7 #cdd0d8 #8a8e9b; drawn layer #6a6564 #7c818d #16171a #3f5599
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 6.0–7.2s](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 8%–40%, y 15%–18% · #605a58 · text “Claude just killed” · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 8%–67%, y 18%–25% · #3c539d · text “architects.” · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 44%–56%, y 71%–72% · #a09892 · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 8%–29%, y 72%–75% · #86807c · text “Claude Opus 5.5/Blender / Claude Opus 5.5 /Blender” · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 32%–42%, y 72%–74% · #857f7b · [crop](shots/shot_006_st_05.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 34% of the frame moves through the whole shot (x 7%–93%, y 31%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 6.07–6.13s · bottom left (x 22%–36%, y 75%–79%) · appears, instant · #857f7d · text “Claude Opus 5.5/Blender / Thenwalk / Claude Opus 5.5 /Blender” · [crop](shots/shot_006_el_01.jpg)

</details>

<details class="ref"><summary>Motion #7 7.2–9.4s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #8 9.4–9.9s (dissolve in) · 3 events</summary>

![#8 9.4–9.9s (dissolve in)](shots/shot_008_strip.jpg)

- Ground #b8b3b0; other main colours #bab5b3 #bcb9b8 #bebbba; drawn layer #211b19 #8a8583 #655f5d #3b3633
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 9.4–9.9s (dissolve in)](shots/shot_008_elements.jpg)

1. 9.47–9.53s · top (x 7%–67%, y 16%–25%) · disappears, instant · #8a8ba4 · [crop](shots/shot_008_el_01.jpg)
2. 9.47–9.73s · middle (x 7%–93%, y 30%–75%) · disappears, moves upward, ease-out · #545855 · text “Connect” · [crop](shots/shot_008_el_02.jpg)
3. 9.80–9.87s · top (x 7%–93%, y 12%–21%) · appears, instant · #797371 · [crop](shots/shot_008_el_03.jpg)

</details>

<details class="ref"><summary>Motion #9 9.9–12.7s (dissolve in) · 3 events</summary>

![#9 9.9–12.7s (dissolve in)](shots/shot_009_strip.jpg)

- Ground #b8b3b0; other main colours #bcb8b5 #f8f9fb #d8d6d9 #aaa5a0; drawn layer #fcfafc #4c4644
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 9.9–12.7s (dissolve in)](shots/shot_009_elements.jpg)

- S1. never moves: horizontal line · x 7%–93%, y 13%–18% · #77716f · text “Connect Claude to Blender” · [crop](shots/shot_009_st_01.jpg)
- S2. never moves: shape / text block · x 17%–40%, y 16%–19% · #6a6462 · text “Connect Claude to Blender” · [crop](shots/shot_009_st_02.jpg)
- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 8% of the frame moves through the whole shot (x 4%–96%, y 22%–54%), e.g. drifting gradients, particle flow, breathing glow
1. 10.00–10.20s · top (x 40%–56%, y 16%–19%) · appears, unfolds rightward (draw-on / grow / wipe), linear · #7e7876 · [crop](shots/shot_009_el_01.jpg)
2. 10.00–10.07s · middle (x 2%–98%, y 34%–51%) · changes, instant · #fdfbfe · text “Task House design in Blender  / Is Blender connected? Check through the Blender tools and tell me the Blender version, in one / short line. Don't change anything in the scene yet.” · [crop](shots/shot_009_el_02.jpg)
3. 12.20–12.60s · middle (x 2%–98%, y 32%–64%) · changes, moves rightward, ease-in · #ebe9ec · text “Task House design in Blender  / Is Blender connected? Check through the Blender tools and tell me the Blender version, in one / short line. Don't change anything in the scene yet.” · [crop](shots/shot_009_el_03.jpg)

</details>

<details class="ref"><summary>Motion #10 12.7–17.2s · 3 events</summary>

![#10 12.7–17.2s](shots/shot_010_strip.jpg)

- Ground #b8b3b0; other main colours #4d573b #606854 #282729 #8a8988; drawn layer #41413d #211f20 #fbf9fb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 12.7–17.2s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 7%–36%, y 13%–18% · #807a78 · text “Connect Claude to Blender” · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: horizontal line · x 64%–93%, y 14%–16% · #7f7a77 · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: horizontal line · x 38%–62%, y 15%–16% · #827c7a · text “Connect Claude to Blender” · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 17%–34%, y 17%–19% · #736d6b · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 36%–39%, y 17%–19% · #7c7674 · text “Connect Claude to Blender” · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 41%–54%, y 17%–19% · #76706e · [crop](shots/shot_010_st_06.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 2%–80%, y 24%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 12.73–12.80s · middle (x 2%–98%, y 32%–65%) · changes, instant · #525944 · text “REAL BLENDER WINDOW” · [crop](shots/shot_010_el_01.jpg)
2. 15.13–15.27s · bottom (x 7%–82%, y 66%–71%) · changes, moves rightward, instant · #fcfafc · text “Made by Blender Lab / Claude app - Customize  Connectors  Blender” · [crop](shots/shot_010_el_02.jpg)
3. 15.67–15.80s · bottom (x 9%–62%, y 71%–77%) · appears, slides rightward, instant · #fdfafd · text “ Free - works on any Claude plan / BlenderAdd-onsMCPStart” · [crop](shots/shot_010_el_03.jpg)

</details>

<details class="ref"><summary>Motion #11 17.2–20.4s (dissolve in) · 6 events</summary>

![#11 17.2–20.4s (dissolve in)](shots/shot_011_strip.jpg)

- Ground #b8b3b0; other main colours #bcb9b8 #cfd1d7 #bdc5c3 #9ea19c; drawn layer #5a5e54 #d5d6db #282220 #838288
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 17.2–20.4s (dissolve in)](shots/shot_011_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 9%–49%, y 22%–43%), e.g. drifting gradients, particle flow, breathing glow
1. 17.23–17.30s · top (x 38%–56%, y 16%–17%) · disappears, instant · #938d8b · [crop](shots/shot_011_el_01.jpg)
2. 17.23–17.30s · middle (x 2%–98%, y 32%–78%) · disappears, instant · #6d6f61 · text “a house. / a plan.” · [crop](shots/shot_011_el_02.jpg)
3. 17.50–17.57s · top (x 11%–100%, y 21%–30%) · changes, instant · #bdb8b6 · text “Don't ask / Don't ask for a house. / Ask for” · [crop](shots/shot_011_el_03.jpg)
4. 17.57–17.70s · top (x 7%–93%, y 12%–19%) · appears, slides leftward, instant · #77716f · text “ Ask for a plan / Ask for a plan” · [crop](shots/shot_011_el_04.jpg)
5. 19.43–19.77s · bottom (x 27%–73%, y 48%–94%) · appears, slides downward, ease-out · #c2c5c5 · [crop](shots/shot_011_el_05.jpg)
6. 19.83–20.30s · middle (x 9%–91%, y 35%–92%) · changes, unfolds upward (draw-on / grow / wipe), ease-in · #c9c4c4 · text “a house. / a plan.” · [crop](shots/shot_011_el_06.jpg)

</details>

<details class="ref"><summary>Motion #12 20.4–27.1s (dissolve in) · 4 events</summary>

![#12 20.4–27.1s (dissolve in)](shots/shot_012_strip.jpg)

- Ground #b8b3b0; other main colours #fcfafc #bbb8b7 #aba8a7 #dddcde; drawn layer #fdfbfc #4c4747
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 20.4–27.1s (dissolve in)](shots/shot_012_elements.jpg)

- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 9%–96%, y 24%–64%), e.g. drifting gradients, particle flow, breathing glow
1. 20.43–20.50s · bottom (x 27%–73%, y 74%–93%) · disappears, instant · #c3c5c2 · [crop](shots/shot_012_el_01.jpg)
2. 21.43–27.03s · top (x 31%–49%, y 22%–26%) · disappears, scales up, ease-out · #6e6866 · text “Your wish / Your wish list, / in exact” · [crop](shots/shot_012_el_02.jpg)
3. 25.37–27.10s · middle (x 4%–96%, y 31%–80%) · changes, moves leftward, ease-in-out · #dddad9 · text “THEPROMPT / You're a senior residential architect and a Blender expert. Design a / house for this family, then build it for real in the Blender file that's” · [crop](shots/shot_012_el_03.jpg)
4. 27.03–27.10s · top (x 7%–93%, y 12%–19%) · disappears, instant · #77716f · text “Ask for a plan” · [crop](shots/shot_012_el_04.jpg)

</details>

<details class="ref"><summary>Motion #13 27.1–27.6s (dissolve in) · 2 events</summary>

![#13 27.1–27.6s (dissolve in)](shots/shot_013_strip.jpg)

- Ground #b8b3b0; other main colours #bab5b3 #bdb9b6 #bbb7b4 #bfbbb8; drawn layer #231e1b #97918f #45403d #6f6a68
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 27.1–27.6s (dissolve in)](shots/shot_013_elements.jpg)

1. 27.20–27.33s · middle (x 4%–96%, y 31%–65%) · changes, moves leftward, instant · #bdb7b5 · text “REAL BLENDER WINDOWSPED UP” · [crop](shots/shot_013_el_01.jpg)
2. 27.47–27.53s · top (x 7%–93%, y 12%–19%) · appears, instant · #787370 · text “Let it build” · [crop](shots/shot_013_el_02.jpg)

</details>

<details class="ref"><summary>Motion #14 27.6–29.2s (blur in) · 3 events</summary>

![#14 27.6–29.2s (blur in)](shots/shot_014_strip.jpg)

- Ground #b8b3b0; other main colours #575e48 #484940 #353735 #2b292a; drawn layer #353333 #201e1e #4f4c4b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 27.6–29.2s (blur in)](shots/shot_014_elements.jpg)

- S1. never moves: horizontal line · x 7%–93%, y 13%–18% · #76716e · text “Let it build” · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 17%–32%, y 17%–19% · #696361 · text “Let it build” · [crop](shots/shot_014_st_02.jpg)
- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 2%–96%, y 22%–64%), e.g. drifting gradients, particle flow, breathing glow
1. 27.67–27.73s · middle (x 2%–98%, y 32%–65%) · changes, instant · #484649 · text “REAL BLENDER WINDOWSPED UP / REAL BLENDER WINDOWSPEDUP / PARKING” · [crop](shots/shot_014_el_01.jpg)
2. 27.73–28.13s · top (x 38%–53%, y 22%–26%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in-out · #726c6a · text “Let it build.” · [crop](shots/shot_014_el_02.jpg)
3. 28.80–28.93s · middle (x 2%–98%, y 35%–64%) · changes, instant · #686b54 · text “REAL BLENDER WINDOWSPED UP / REAL BLENDER WINDOWSPEDUP / PARKING” · [crop](shots/shot_014_el_03.jpg)

</details>

<details class="ref"><summary>Motion #15 29.2–36.4s · 2 events</summary>

![#15 29.2–36.4s](shots/shot_015_strip.jpg)

- Ground #b7b5b5; other main colours #9b8175 #dce5ef #35472c #a29895; drawn layer #e0e2e7 #575c4b #2a2a24 #6d7376
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#15 29.2–36.4s](shots/shot_015_elements.jpg)

- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 71% of the frame moves through the whole shot (x 0%–100%, y 24%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 34.63–34.70s · top (x 29%–38%, y 22%–26%) · appears, instant · #847e7c · text “A roof with / Then / and 175” · [crop](shots/shot_015_el_01.jpg)
2. 35.37–35.63s · top right (x 56%–80%, y 22%–26%) · appears, slides rightward, ease-in · #817b79 · [crop](shots/shot_015_el_02.jpg)

</details>

<details class="ref"><summary>Motion #16 36.4–37.0s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #17 37.0–37.6s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #18 37.6–39.3s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #19 39.3–43.2s (dissolve in) · 7 events</summary>

![#19 39.3–43.2s (dissolve in)](shots/shot_019_strip.jpg)

- Ground #bab5b3; other main colours #a6a3a1 #87868a #68625c #494132; drawn layer #342f23 #3e559c #73747a #d3785d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#19 39.3–43.2s (dissolve in)](shots/shot_019_elements.jpg)

- In sequence: 3 same-size elements, 1.00s apart, about 0.13s each (items 2, 4, 5 below)
1. 39.33–39.40s · middle (x 4%–96%, y 30%–60%) · changes, instant · #beb8b6 · text “But / step4 / step 4” · [crop](shots/shot_019_el_01.jpg)
2. 40.20–40.33s · middle (x 22%–78%, y 35%–48%) · appears, slides leftward, instant · #4254a1 · text “step4 / step 4 / is” · [crop](shots/shot_019_el_02.jpg)
3. 41.47–41.73s · middle (x 27%–62%, y 51%–59%) · appears, slides leftward, ease-in-out · #655f5d · text “actually / makes / makes it work.” · [crop](shots/shot_019_el_03.jpg)
4. 41.60–41.80s · bottom left (x 11%–47%, y 65%–81%) · appears, slides downward, ease-in-out · #4e4132 · [crop](shots/shot_019_el_04.jpg)
5. 42.20–42.33s · bottom right (x 47%–91%, y 65%–81%) · appears, slides downward, instant · #a5a39e · [crop](shots/shot_019_el_05.jpg)
6. 43.20–43.27s · middle (x 16%–96%, y 30%–59%) · changes, instant · #9a96a6 · text “But / step4 / step 4” · [crop](shots/shot_019_el_06.jpg)
7. 43.20–43.27s · bottom (x 9%–91%, y 65%–80%) · changes, instant · #3c392c · [crop](shots/shot_019_el_07.jpg)

</details>

<details class="ref"><summary>Motion #20 43.2–43.7s (dissolve in) · 5 events</summary>

![#20 43.2–43.7s (dissolve in)](shots/shot_020_strip.jpg)

- Ground #b8b3b0; other main colours #bab5b3 #bcb8b5 #bdbab9; drawn layer #26211f #706b69 #4b4644 #908a88
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#20 43.2–43.7s (dissolve in)](shots/shot_020_elements.jpg)

1. 43.30–43.37s · top (x 44%–56%, y 29%–34%) · disappears, instant · #8e8986 · [crop](shots/shot_020_el_01.jpg)
2. 43.30–43.57s · middle (x 16%–78%, y 35%–59%) · disappears, moves leftward, ease-out · #8584a0 · [crop](shots/shot_020_el_02.jpg)
3. 43.30–43.37s · bottom (x 9%–91%, y 65%–81%) · disappears, instant · #7b756e · [crop](shots/shot_020_el_03.jpg)
4. 43.57–43.63s · top left (x 11%–40%, y 24%–34%) · changes, instant · #bdb8b6 · [crop](shots/shot_020_el_04.jpg)
5. 43.63–43.70s · top (x 7%–93%, y 12%–19%) · appears, instant · #787270 · text “Change anythi” · [crop](shots/shot_020_el_05.jpg)

</details>

<details class="ref"><summary>Motion #21 43.7–47.0s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #22 47.0–48.6s (dissolve in) · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #23 48.6–50.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #24 50.7–53.1s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #26 54.3–55.2s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #27 55.2–55.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #28 55.7–56.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #29 56.7–57.9s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #30 57.9–66.5s · 2 events</summary>

![#30 57.9–66.5s](shots/shot_030_strip.jpg)

- Ground #b9b4b1; other main colours #e0e4ec #304127 #f5f7fb #43553a; drawn layer #efeff4 #54564b #263026 #837a70
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#30 57.9–66.5s](shots/shot_030_elements.jpg)

- [crop L1](shots/shot_030_ly_01.jpg) [crop L2](shots/shot_030_ly_02.jpg) · Continuous layer: 58% of the frame moves through the whole shot (x 4%–96%, y 19%–95%), e.g. drifting gradients, particle flow, breathing glow
1. 64.20–66.47s · bottom (x 22%–67%, y 84%–95%) · changes, moves rightward, ease-in-out · #69765b · text “Concept design - not building plans. / Concept design : not building plans. / Concept design  not building plans.” · [crop](shots/shot_030_el_01.jpg)
2. 66.27–66.47s · bottom (x 20%–69%, y 89%–93%) · changes, unfolds upward (draw-on / grow / wipe), ease-in · #dfdedf · text “Concept design - not building plans. / Concept design : not building plans. / Concept design  not building plans.” · [crop](shots/shot_030_el_02.jpg)

</details>

<details class="ref"><summary>Motion #31 66.5–68.6s (blur in) · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #32 68.6–72.0s (dissolve in) · 8 events</summary>

![#32 68.6–72.0s (dissolve in)](shots/shot_032_strip.jpg)

- Ground #b8b3b0; other main colours #bbb7b4 #bebab7; drawn layer #221c1a #4f4a48 #7c7675 #3e559e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#32 68.6–72.0s (dissolve in)](shots/shot_032_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 16%–80%, y 44%–50%), e.g. drifting gradients, particle flow, breathing glow
1. 68.67–68.73s · top left (x 9%–56%, y 29%–34%) · disappears, instant · #716c69 · [crop](shots/shot_032_el_01.jpg)
2. 68.67–68.73s · middle (x 11%–56%, y 35%–41%) · disappears, instant · #898eaa · [crop](shots/shot_032_el_02.jpg)
3. 68.67–68.73s · middle left (x 9%–40%, y 51%–59%) · disappears, instant · #756f6d · [crop](shots/shot_032_el_03.jpg)
4. 68.67–68.73s · bottom (x 9%–91%, y 64%–96%) · disappears, instant · #7b817c · [crop](shots/shot_032_el_04.jpg)
5. 69.60–70.20s · middle (x 51%–78%, y 44%–46%) · appears, slides rightward, linear · #3a3533 · text “AIC / Al Constantly” · [crop](shots/shot_032_el_05.jpg)
6. 69.73–71.73s · middle right (x 62%–87%, y 44%–51%) · appears, unfolds rightward (draw-on / grow / wipe), ease-out · #241e1c · [crop](shots/shot_032_el_06.jpg)
7. 69.73–70.20s · middle left (x 13%–42%, y 44%–50%) · appears, slides leftward, ease-in · #282220 · [crop](shots/shot_032_el_07.jpg)
8. 70.80–70.87s · middle (x 38%–62%, y 52%–55%) · appears, instant · #86807e · text “@aiconstantly” · [crop](shots/shot_032_el_08.jpg)

</details>

### Local rebuild

- #25 still image + pan/zoom 1.2s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 2.2s per shot; transitions blur transition×2, cut×14, dissolve×9, jump cut×6

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 9.4–9.5s | #8 | dissolve, 0.1s |
| 9.9–10.0s | #9 | dissolve, a few frames |
| 17.2–17.3s | #11 | dissolve, 0.1s |
| 20.3–20.4s | #12 | dissolve, 0.1s |
| 27.0–27.2s | #13 | dissolve, 0.1s |
| 27.4–27.6s | #14 | blur transition, 0.3s |
| 39.2–39.3s | #19 | dissolve, 0.1s |
| 43.2–43.3s | #20 | dissolve, 0.1s |
| 46.6–47.5s | #22 | dissolve, 0.9s |
| 66.5–66.9s | #31 | blur transition, 0.4s |
| 68.6–68.7s | #32 | dissolve, 0.1s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:02.900 · code / template render; brings in real material (screen recording)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Header 'Claude just killed'; floor-plan card from top view (the result at frame 0)
- Text track (text in the picture/bottom): 73.512.95.7
- Text track (text in the picture/bottom): Claude / Claude can now take
- Text track (text in the picture/middle): REPLAYREAL BUILD ORDER / WALKINROBE / STUDY 1 / MASTER BEDROOM
- Text track (text in the picture/middle): STUDY2 / HALL
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 58%, screen recording / screenshot 20%, 3D render 6% (fused_agent)
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 19 text items (18 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - OCR reads 6 lines of small text: the frame holds a UI / document screenshot
  - Rendered texture: 14% flat colour blocks, 95% of pixels use only 22 colours, 56% axis-aligned edges
  - Duplicate frames follow a 24→30 pattern (15%, period 6): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: screen recording (part of the frame x7% y31% w86% h40%)

</details>

<details class="ref"><summary>#2 00:02.900–00:03.567 · code / template render; brings in real material (screen recording)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Wishlist card '16x34 m block, single storey, 3 bedrooms...'
- Text track (text in the picture/bottom): Claude can now take your wish / design
- Text track (text in the picture/bottom): STUDY1
- Text track (text in the picture/middle): OUR WISH LIST / : 16  34 m block, street to the south / LAWN
- Text track (text in the picture/middle): : Single storey / : 3 bedrooms, 2 small studies / KITCHEN / DINING
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 70%, screen recording / screenshot 17%, 2D animation 3% (fused_agent)
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 17 text items (17 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - OCR reads 6 lines of small text: the frame holds a UI / document screenshot
  - Rendered texture: 25% flat colour blocks, 95% of pixels use only 8 colours, 36% axis-aligned edges
  - 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: screen recording (part of the frame x7% y31% w85% h40%)

</details>

<details class="ref"><summary>#3 00:03.567–00:04.700 · code / template render; brings in real material (screen recording)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom): design the whole / Claude Opus 5.5 / and
- Text track (text in the picture/middle): DECK (15m  / KITCHEN / DINING / LIVING
- Text track (text in the picture/middle): PANTRY / 4.5 m / GALLERY / COURTYARD
- Text track (text in the picture/middle): SATHROOM / BEDROOM2 / 122 / HALL
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 67%, screen recording / screenshot 10%, 3D render 9% (fused_agent)
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 21 text items (20 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 12% flat colour blocks, 95% of pixels use only 25 colours, 60% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.04) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: screen recording (part of the frame x7% y31% w85% h40%)

</details>

<details class="ref"><summary>#4 00:04.700–00:05.300 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Real Blender window 'speed up' building the model
- Text track (text in the picture/bottom): Claude Opus 5.5/Blender / and build it in
- Text track (text in the picture/middle): der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP
- Text track (text in the picture/top): Claude just killed / architects.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 79%, screen recording / screenshot 5%, 3D render 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 69% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#5 00:05.300–00:06.000 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom): Claude Opus 5.5 /Blender / and build it in Blender.
- Text track (text in the picture/middle): der 5.2.3 LTS / REAL BLENDER WINDOWSPED UP
- Text track (text in the picture/top): Claude just killed / architects.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, screen recording / screenshot 5%, AI-generated video 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 75% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#6 00:06.000–00:07.200 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom): Claude Opus 5.5/Blender / Thenwalk / Claude Opus 5.5 /Blender / Then walk you through
- Text track (text in the picture/top): Claude just killed / architects.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 70%, 3D render 10%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 12% flat colour blocks, 95% of pixels use only 24 colours, 47% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#7 00:07.200–00:09.400 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Photoreal render of finished house with deck
- Text track (text in the picture/bottom): Claude Opus 5.5 /Blender / Here's exactly / Here's exactly how.
- Text track (text in the picture/top): Claude just killed / architects.
- Motion beats within the shot: 8.13s
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 76%, AI-generated video 6%, screen recording / screenshot 5% (fused_agent)
- Material: rendered by the creator; real or not, to confirm: embedded video clip
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.84, 92 colours, 2% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#8 00:09.400–00:09.933 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): 7 / Connect
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 78%, 3D render 5%, screen recording / screenshot 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 18% flat colour blocks, 95% of pixels use only 3 colours, 54% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#9 00:09.933–00:12.667 · code / template render; brings in real material (screen recording)</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Picture: Step rail ① 'Connect Claude to Blender', connector settings card
- Text track (text in the picture/middle): Connect / Connect Claude / to Blender. / Blender's
- Text track (text in the picture/middle): Task House design in Blender  / Is Blender connected? Check through the  / short line. Don't change anything in the / lask House aesignin bienaer 
- Text track (text in the picture/middle): Context> / Loaded tools, used blender> / Loaded tools,used blender> / Loaded tools,used blender >
- Text track (text in the picture/middle): Blender is connected. Its running versio / it, so the scene is unchanged. / Blender is connected.Its running version / Blender is connected. It's running versi
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 71%, screen recording / screenshot 8%, AI-generated video 5% (fused_agent)
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 7 text items (7 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: screen recording (part of the frame x3% y33% w93% h17%)

</details>

<details class="ref"><summary>#10 00:12.667–00:17.167 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom):  Free - works on any Claude plan / BlenderAdd-onsMCPStart
- Text track (text in the picture/middle): Blender's own / makes / makes the free / makes the free connector.
- Text track (text in the picture/middle): REAL BLENDER WINDOW
- Text track (text in the picture/middle): Made by Blender Lab / Claude app - Customize  Connectors  Blen
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 10%, 2D animation 6% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#11 00:17.167–00:20.367 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): a house. / a plan.
- Text track (text in the picture/middle): Don't ask / Don't ask for a house. / Ask for / Ask for a plan.
- Text track (text in the picture/top): 2 /  Ask for a plan / Ask for a plan
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 78%, screen recording / screenshot 5%, 3D render 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 52% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#12 00:20.367–00:27.133 · code / template render; brings in real material (screen recording)</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Picture: Step ② 'Ask for a plan', prompt card
- Text on objects in the scene (not subtitles): checklist first.
- Text track (text in the picture/bottom): checklist first.
- Text track (text in the picture/middle): Your wish / Your wish list, / in exact / in exact metres,
- Text track (text in the picture/middle): THEPROMPT / You're a senior residential architect an / house for this family, then build it for / THE PROMPT
- Text track (text in the picture/middle): open. / The brief: [our wish list] / 1.Plan first.Write the design as exact n / 1. Pian first.Write the design as exact 
- Motion beats within the shot: 22.17s, 24.63s
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, screen recording / screenshot 6%, 3D render 5% (fused_agent)
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 12 text items (12 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 18% flat colour blocks, 95% of pixels use only 8 colours, 33% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
  - Nearly colourless frame (saturation 0.04) with only 8 colours: a flat UI / document picture, not a shaded 3D render

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: screen recording (part of the frame x5% y33% w90% h40%)

</details>

<details class="ref"><summary>#13 00:27.133–00:27.600 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Picture: Big ③ circle on rail (step transition)
- Text track (text in the picture/middle): REAL BLENDER WINDOWSPED UP
- Text track (text in the picture/top): 3 / Let it build
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 79%, screen recording / screenshot 5%, 3D render 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 16% flat colour blocks, 95% of pixels use only 3 colours, 56% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#14 00:27.600–00:29.233 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom): 34.0 m ste / COURTYARD / 27 0 m
- Text track (text in the picture/bottom): LIVING / DINING / KITCHEN / 73.5 m12.9 5.7
- Text track (text in the picture/bottom): DECK (1.5 m eave above)
- Text track (text in the picture/middle): Let it build.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 79%, screen recording / screenshot 5%, 3D render 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 82% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - OCR reads 7 lines of small text: the frame holds a UI / document screenshot
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#15 00:29.233–00:36.433 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Picture: Floor plan build replay
- Text track (text in the picture/bottom): DECK (1.5 m eave above
- Text track (text in the picture/bottom): 175 pieces of furniture
- Text track (text in the picture/middle): Floors. / Walls. / Glass. / A
- Text track (text in the picture/middle): REPLAYREAL BUILD ORDERBLENDER / PARKING
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 10%, screen recording / screenshot 7% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#16 00:36.433–00:37.033 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Picture: 'Claude's own self-check renders' cards
- Text track (text in the picture/middle): It checked / It checked its own
- Text track (text in the picture/middle): CLAUDE'S OWN SELF-CHECK RENDERS
- Text track (text in the picture/top): 3 / Let it build
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 63%, 3D render 12%, 2D animation 7% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#17 00:37.033–00:37.633 · code / template render</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): It checked its own renders,
- Text track (text in the picture/middle): CLAUDE'S OWN SELF-CHECK RENDERS
- Text track (text in the picture/top): 3 / Let it build
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 66%, 3D render 10%, 2D animation 6% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#18 00:37.633–00:39.267 · code / template render</summary>

![shot_018](shots/shot_018.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): and fixed / and fixed what was wrong.
- Text track (text in the picture/middle): CLAUDE'S OWN SELF-CHECK RENDERS / FIXEDFINAL RENDER / But
- Text track (text in the picture/top): 3 / Let it build
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 11%, 2D animation 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.14) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#19 00:39.267–00:43.233 · code / template render</summary>

![shot_019](shots/shot_019.jpg)

**Visible on screen** (check against the frames)
- Picture: Empty page, word 'But'
- Text track (text in the picture/middle): But
- Text track (text in the picture/middle): step4 / step 4 / Step4
- Text track (text in the picture/middle): is / is the part that / actually /  is the part that
- Text track (text in the picture/middle): makes / makes it work.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 79%, screen recording / screenshot 5%, 3D render 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 76% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#20 00:43.233–00:43.733 · code / template render</summary>

![shot_020](shots/shot_020.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/top): 4 / Change anythi
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, screen recording / screenshot 5%, 3D render 5% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#21 00:43.733–00:47.000 · code / template render</summary>

![shot_021](shots/shot_021.jpg)

**Visible on screen** (check against the frames)
- Picture: Render + prompt chip 'Take it from afternoon...' then night version
- Text track (text in the picture/middle): BLENDER RENDERONE PROMPT EACH / BLENDER RENDER ONE PROMPT EACH / BLENDER RENDER-ONE PROMPT EACH
- Text track (text in the picture/middle): Change anything, / in one sentence. / Take it from
- Text track (text in the picture/top): 4 / Change anything / THE PROMPT
- Motion beats within the shot: 46.37s
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, AI-generated video 5%, screen recording / screenshot 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.61, 79 colours, 12% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#22 00:47.000–00:48.567 · code / template render</summary>

![shot_022](shots/shot_022.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): Take it from afternoon to / Take it from afternoon to night, with / Take it from afternoon to night, with th / Lift
- Text track (text in the picture/middle): BLENDER RENDER ONE PROMPT EACH / BLENDER RENDERONE PROMPT EACH
- Text track (text in the picture/top): 4 / Change anything / THE PROMPT
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, AI-generated video 6%, screen recording / screenshot 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.39, 115 colours, 12% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#23 00:48.567–00:50.700 · code / template render</summary>

![shot_023](shots/shot_023.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): Lift the roof / Lift the roof off soI / Lift the roof off so I can see
- Text track (text in the picture/middle): BLENDER RENDERONE PROMPT EACH
- Text track (text in the picture/top): 4 / Change anything / THE PROMPT
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, screen recording / screenshot 5%, AI-generated video 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.47, 92 colours, 7% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#24 00:50.700–00:53.133 · code / template render</summary>

![shot_024](shots/shot_024.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle):  Add a lap /  Add a lap pool to the / Add a lap pool to the garden. / Add a lap pool to the garden..
- Text track (text in the picture/middle): BLENDER RENDERONE PROMPT EACH / REAL RENDERCYCLES
- Text track (text in the picture/top): 4 / Change anything / THE PROMPT / Every
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 73%, AI-generated video 6%, screen recording / screenshot 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.47, 95 colours, 14% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#25 00:53.133–00:54.300 · still image + pan/zoom (designed / rendered graphic) + code / editor overlays (text labels, title)</summary>

![shot_025](shots/shot_025.jpg)

**Visible on screen** (check against the frames)
- Picture: Slow push on real Cycles render cards, label 'REAL RENDER · CYCLES'
- Text track (text/middle): REAL RENDERCYCLES
- Text track (title/top): Every shot of / Every shot of this house
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: still image + pan/zoom 86%, 2D animation 4%, AI-generated video 3% (fused_agent)
- Still source: graphic
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (100% inliers, 0.07px residual, no local motion) → pan/zoom on a still image: zoom +2.6%/s, pan 5px/s

- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details class="ref"><summary>#26 00:54.300–00:55.167 · code / template render</summary>

![shot_026](shots/shot_026.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): REAL RENDERCYCLES
- Text track (text in the picture/top): is a real / of
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 65%, screen recording / screenshot 12%, still image + pan/zoom 11% (fused_agent)
- Material: rendered by the creator; real or not, to confirm: embedded video clip
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (100% inliers, 0.06px residual, no local motion) → pan/zoom on a still image: zoom +3.6%/s, pan 7px/s

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#27 00:55.167–00:55.700 · code / template render</summary>

![shot_027](shots/shot_027.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): REAL RENDERCYCLES
- Text track (text in the picture/top): of the real
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 64%, screen recording / screenshot 12%, still image + pan/zoom 12% (fused_agent)
- Material: rendered by the creator; real or not, to confirm: photo / image
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (99% inliers, 0.05px residual, no local motion) → pan/zoom on a still image: zoom +3.7%/s, pan 7px/s

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#28 00:55.700–00:56.667 · code / template render</summary>

![shot_028](shots/shot_028.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): REAL RENDERCYCLES
- Text track (text in the picture/top): not / not an Al video.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 64%, screen recording / screenshot 13%, still image + pan/zoom 11% (fused_agent)
- Material: rendered by the creator; real or not, to confirm: embedded video clip
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (99% inliers, 0.08px residual, no local motion) → pan/zoom on a still image: zoom +3.1%/s, pan 4px/s

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#29 00:56.667–00:57.867 · code / template render</summary>

![shot_029](shots/shot_029.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/middle): REAL RENDERCYCLES / REAL RENDER CYCLES
- Text track (text in the picture/top): not an Al video.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 73%, AI-generated video 6%, screen recording / screenshot 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.65, 96 colours, 11% flat blocks
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.45) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#30 00:57.867–01:06.533 · code / template render</summary>

![shot_030](shots/shot_030.jpg)

**Visible on screen** (check against the frames)
- Picture: Grey page; numbered step rail top; card with real Blender window / render; caption line
- Text track (text in the picture/bottom): Concept design - not building plans. / Concept design : not building plans. / Concept design  not building plans.
- Text track (text in the picture/middle): BLENDER'S OWN CAMERAEEVEE / BLENDER'S OWN CAMERA EEVEE / Comment
- Text track (text in the picture/top): And Blender's / And Blender's own / walks / walks you from
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 69%, 3D render 11%, 2D animation 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.05) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#31 01:06.533–01:08.600 · code / template render</summary>

![shot_031](shots/shot_031.jpg)

**Visible on screen** (check against the frames)
- Picture: 'Comment' heavy italic word
- Text track (text in the picture/middle): Comment
- Text track (text in the picture/middle): "HOUSE"
- Text track (text in the picture/middle):  and I'll! /  and I'll send you / the full / AI
- Text track (text in the picture/middle): setup.
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, AI-generated video 5%, screen recording / screenshot 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.70, 64 colours, 2% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#32 01:08.600–01:12.000 · code / template render</summary>

![shot_032](shots/shot_032.jpg)

**Visible on screen** (check against the frames)
- Picture: End card
- Text track (text in the picture/middle): Al / AIC / Al Constantly
- Text track (text in the picture/middle): @aiconstantly
- [AI assistant review] Warm-grey page, small serif header 'Claude just killed / architects.' (blue), numbered step rail '① Connect Claude to Blender' with arrow line, white cards holding real Blender screen recordings and Cycles renders, one-line captions; renders are real 3D (Blender Cycles) embedded as footage

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 78%, screen recording / screenshot 5%, AI-generated video 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 75% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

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
