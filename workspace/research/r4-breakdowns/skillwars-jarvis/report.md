# How this video was made: skillwars-jarvis.mp4

**In one line**: Hook: Claude just killed the billion dollar Jarvis → … → FOMO line before CTA
**How it was made**: code / template render 100%

- 0:52 · vertical 9:16 · 18 shots, 2.9s each on average
- Confidence 88%, based on: tool measurements + AI assistant reviewed 18 shots
- ⚠️ 1 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **Opening 0.0–2.5s**: Hook: Claude just killed the billion dollar Jarvis
- **Payoff at 4.8–7.7s**: Yep, now it's free

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 18 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | 60 subtitle lines (bottom/middle/top, up to 3 rows): white text, line height 2.8%; entrance: hard in×36, fade in×8, slide in×3, type-on×1; keywords change colour as they are spoken; SFX hits on: subtitle in ×18 | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | voice（TTS voice-over）, 17 distinct effects (27 hits) | voice: TTS voice-over; effects: add from a library at the listed times |

## Content and structure

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–2.5s | #1, #2 | grab attention | Hook: Claude just killed the billion dollar Jarvis → The kill on screen in second 1 |
| 2.5–4.8s | #3 | turn | Skeptic: Tony Stark's Jarvis? |
| 4.8–7.7s | #4 | deliver the conclusion | Yep, now it's free |
| 7.7–11.1s | #5 | show evidence | Open Jarvis, Stanford, open source |
| 11.1–13.2s | #6 | turn | Objection: I'm not a coder |
| 13.2–25.6s | #7–#10 | add information | Step 1: paste link into Claude Code, say install this → Step of the setup |
| 25.6–29.3s | #11 | show evidence | Tomorrow morning: 40 unread emails already read |
| 29.3–39.2s | #12–#14 | add information | Step of the setup |
| 39.2–42.4s | #15 | show evidence | Cost: nothing, runs on your computer |
| 42.4–45.8s | #16 | deliver the conclusion | Stark needed a billion, you need one link |
| 45.8–52.3s | #17, #18 | call to action | FOMO line before CTA → Comment JARVIS for link + setup |

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

<details class="ref"><summary>all 17 lines</summary>

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.2–3.2s | Speaker 1 | Wd just healed the billion dollar Jarvis, wait. | measured: rate normal (2.7 words/s), flatter than the other lines, higher than this speaker's other lines |
| 3.2–4.8s | Speaker 2 | Tony Starks Jarvis? | measured: rate slow (1.9 words/s), wide pitch movement |
| 4.8–6.0s | Speaker 1 | Yep, now it's free, | measured: rate normal (3.1 words/s), wide pitch movement, higher than this speaker's other lines |
| 6.0–10.8s | Speaker 1 | it's called open Javis built by Stanford researchers open source on Gi. | measured: rate normal (2.5 words/s), wide pitch movement, higher than this speaker's other lines |
| 10.8–14.2s | Speaker 2 | Okay, but I'm not a coder, you don't need to be. | measured: rate normal (3.3 words/s), wide pitch movement |
| 14.6–15.2s | Speaker 1 | Step  one. | measured: rate fast (3.4 words/s), flatter than the other lines, higher than this speaker's other lines |
| 15.6–16.3s | Speaker 1 | Copy the link, | measured: rate fast (3.8 words/s), wide pitch movement, higher than this speaker's other lines |
| 16.3–22.8s | Speaker 1 | paste it into cloud code and say install this for me Claude downloads it and sets everything up by itself step two. | measured: rate fast (3.4 words/s), wide pitch movement |
| 23.2–29.3s | Speaker 1 | Connect your Gmail and calendar And then what tomorrowrow morning, you open your laptop to 40 unread emails. | measured: rate normal (2.9 words/s), wide pitch movement |
| 29.3–33.0s | Speaker 1 | Jarvis has already read them and tells you what actually matters. | measured: rate normal (3.0 words/s), wide pitch movement |
| 33.0–33.4s | Speaker 1 | Step 3. | measured: rate fast (5.0 words/s) |
| 33.8–35.2s | Speaker 1 | Turn on the spoken briefing. | measured: rate fast (3.8 words/s), wide pitch movement |
| 35.6–36.4s | Speaker 1 | You stop reading. | measured: rate fast (3.7 words/s), wide pitch movement |
| 36.7–39.7s | Speaker 2 | It talks to you and what does it cost every month? | measured: rate fast (3.7 words/s), wide pitch movement |
| 40.0–45.9s | Speaker 1 | It runs on your own computer, no subscription Stark needed a billion dollars You just need one link. | measured: rate normal (3.0 words/s), wide pitch movement |
| 45.9–48.4s | Speaker 3 | Don't be the last one reading emails by hand. | measured: rate fast (3.6 words/s), wide pitch movement |
| 48.4–51.4s | Speaker 1 | Comment Jarvis and I'll send you the link and the setup steps. | measured: rate fast (4.1 words/s), wide pitch movement |

</details>
- The “Who” column is filled from the voices separated by timbre; each one's own track is under “Sound”

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 0.3s | grab attention: Hook: Claude just killed the billion dollar … | Red Claude cube aims at a blue holographic '$1B JARVIS' figu… | static (subject moves) |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:00.3 · 2.2s | grab attention: The kill on screen in second 1 | Laser hits the hologram, it shatters into pixels. | smooth move |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.5 · 2.3s | turn: Skeptic: Tony Stark's Jarvis? | Pink cube close-up, bubble 'WAIT...' | static (subject moves) |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:04.8 · 2.9s | deliver the conclusion: Yep, now it's free | Blue ring portal between cubes; caption 'YEP' | smooth move |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:07.7 · 3.4s | show evidence: Open Jarvis, Stanford, open source | Glowing orb with orbit rings; 'BUILT' by Stanford researcher… | smooth move |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:11.1 · 2.2s | turn: Objection: I'm not a coder | Pink cube close-up 'OKAY' (but I'm not a coder) | smooth move |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:13.2 · 6.2s | add information: Step 1: paste link into Claude Code, say in… | Desk with Claude Code monitor; 'YOU' don't need to be | smooth move |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:19.4 · 2.6s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | static (subject moves) |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:22.1 · 2.7s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | smooth move |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:24.7 · 0.9s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | smooth move |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:25.6 · 3.7s | show evidence: Tomorrow morning: 40 unread emails already re… | Desk monitor 'good morning'; 'TOMORROW' | smooth move |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:29.3 · 3.3s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | smooth move |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:32.6 · 4.8s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | smooth move |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:37.5 · 1.7s | add information: Step of the setup | Voxel cubes on grid city; glowing orb (Jarvis) / props per b… | smooth move |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:39.2 · 3.2s | show evidence: Cost: nothing, runs on your computer | Price tag 'FREE / $29/mo' sign; 'NOTHING' | smooth move |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:42.4 · 3.5s | deliver the conclusion: Stark needed a billion, you need one… | Balance scale gold stack vs nothing; 'STARK' | smooth move |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:45.8 · 0.4s | call to action: FOMO line before CTA | Two small cubes with orbs; 'DON'T' be the last one reading e… | smooth move |
| 18 | ![#18](shots/shot_018_first.jpg) | 0:46.2 · 6.1s | call to action: Comment JARVIS for link + setup | Dark end card with orange round logo | static |

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 60 subtitle lines (bottom/middle/top, up to 3 rows): white text, line height 2.8%; entrance: hard in×36, fade in×8, slide in×3, type-on×1; keywords change colour as they are spoken
- SFX hits on: subtitle in ×18

<details class="ref"><summary>text timeline (60 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.50s | subtitle | CLAUDEKILLED ⏎ THE$1BJARVIS | white text, black box, line height 3.0% (about 39px) | hard out | pop |
| 2.50–2.60s | subtitle | WaIt... | grey text, white outline, keywords highlighted in orange, line height 4.1% (about 53px) | hard in / hard out | — |
| 2.50–4.80s | subtitle | TONY STARK'S JARVIS? | white text, black outline, line height 3.0% (about 39px) | hard out | — |
| 3.40–3.60s | subtitle | $1,000,000,000 | grey text, keywords highlighted in brown, line height 5.9% (about 76px) | hard in / hard out | — |
| 3.50–4.80s | subtitle | JARVIS PRICEE | grey text, grey outline, line height 2.3% (about 29px) | fade in / hard out | — |
| 4.00–4.10s | subtitle | $937,500,000 | white text, line height 6.4% (about 82px) | hard in / hard out | ding |
| 4.50–4.60s | subtitle | $0 | white text, line height 4.8% (about 61px) | hard in / hard out | — |
| 5.00–6.50s | subtitle | NOWIT'SFREE | white text, black outline, line height 2.8% (about 36px) | hard in / slide out | — |
| 5.50–7.60s | subtitle · follows an object | FREE | white text, blue outline, line height 4.9% (about 63px) | fade in / hard out (bounces / changes colour midway) | — |
| 6.50–6.60s | subtitle | IT'SCA*622OXM*F&J+OP | white text, line height 3.0% (about 38px) | hard in / hard out | — |
| 7.00–7.10s | subtitle | IT'S CALLED OPENJARVIS | white text, line height 3.0% (about 39px) | hard in / hard out | — |
| 7.50–7.70s | subtitle | STAN&MA90%$6EX ⏎ ZMQ/3EFCA3 | white text, line height 3.2% (about 40px) | hard in / hard out | — |
| 7.80–11.00s | subtitle | STANFORD-BUILT ⏎ OPEN SOURCE | white text, black outline, line height 2.8% (about 36px) | hard in / slide out | ding |
| 8.00–8.60s | subtitle · follows an object | STANFORD | white text, red outline, line height 2.6% (about 33px) | fade in / hard out | — |
| 9.00–9.10s | subtitle | STANFORD | white text, red outline, line height 3.2% (about 41px) | hard in / hard out | — |
| 9.50–10.60s | subtitle · follows an object | ANFORD | white text, red outline, line height 2.6% (about 33px) | fade in / fade out (bounces / changes colour midway) | ding |
| 10.50–10.60s | subtitle | JRCE | white text, bold, line height 2.4% (about 31px) | hard in / hard out | ding |
| 10.50–10.60s | subtitle | FHUB | white text, green outline, line height 3.0% (about 38px) | hard in / hard out | — |
| 11.00–11.10s | subtitle | I'MNY3%QSA>= | white text, black outline, black box, line height 3.3% (about 42px) | hard out | — |
| 11.50–12.60s | subtitle | I'MNOT A CODER | white text, line height 2.8% (about 36px) | hard in / hard out | — |
| 13.00–17.00s | subtitle | CLAUDE CODE | orange text, line height 2.3% (about 30px) | slide in (bounces / changes colour midway) | — |
| 13.50–19.40s | subtitle | STEP1PASTETHELINK | white text, black outline, grey box, line height 3.0% (about 38px) | fade in / hard out | ding |
| 17.00–19.10s | subtitle | github.com/ ⏎ open-jarvis | orange text, black outline, line height 2.6% (about 34px) | — | other |
| 17.00–19.40s | subtitle | github.com/ ⏎ open-jarvis | orange text, black outline, line height 2.8% (about 35px) | hard out | — |
| 17.50–19.40s | subtitle · follows an object | install this for me | white text, line height 3.7% (about 47px) | hard out | — |
| 19.50–22.00s | subtitle | CLAUDE SETSIT ALL UP | white text, black outline, line height 3.0% (about 38px) | hard in / shrink out | — |
| 22.00–24.70s | subtitle | STEP2GMAIL+CALENDAR | white text, line height 3.0% (about 38px) | hard out | — |
| 25.00–25.10s | subtitle | AND THEN? | white text, black outline, line height 3.0% (about 39px) | hard in / hard out | — |
| 25.50–29.30s | subtitle | TOMORROW ⏎ 40UNREADEMAILS | white text, line height 3.0% (about 38px) | hard out | — |
| 25.90–26.10s | subtitle | burunow poob | white text, grey outline, line height 2.5% (about 32px) | hard in / hard out | pop |
| 26.20–27.50s | subtitle |  good morning | white text, grey outline, line height 2.5% (about 32px) | — | — |
| 26.50–28.60s | subtitle | UNREAD | white text, line height 2.3% (about 30px) | slide in / fade out | — |
| 28.00–28.10s | subtitle | INeO | white text, line height 2.2% (about 28px) | hard in / hard out | — |
| 29.00–29.10s | subtitle | OX | white text, line height 2.0% (about 26px) | hard in / hard out | — |
| 29.40–32.50s | subtitle | JARVISREADS THEMFIRST | white text, black outline, line height 3.0% (about 38px) | hard in / slide out | pop |
| 30.50–32.60s | subtitle | Invoice due today ⏎  Sam is waiting on y | white text, black outline, line height 2.5% (about 33px) | type-on / hard out | — |
| 30.50–30.60s | subtitle | Meeting moved to 4PM | grey text, line height 2.6% (about 33px) | hard in / hard out | — |
| 32.50–32.60s | subtitle | STEPYZQSA>=Y$K=9R7W | white text, line height 3.5% (about 45px) | hard in / hard out | — |
| 33.00–37.10s | subtitle | STEP3SPOKEN BRIEFING | white text, black outline, line height 3.0% (about 38px) | hard in / hard out | pop |
| 35.50–37.50s | subtitle | "Good morning. Three emails need you | white text, line height 2.9% (about 37px) | hard out | ding |
| 36.00–37.50s | subtitle | NO MORE READING | blue text, keywords highlighted in grey, line height 2.1% (about 27px) | fade in / hard out | — |
| 37.50–38.60s | subtitle | THE COST? | white text, brown outline, line height 3.3% (about 42px) | slide out | ding |
| 39.00–39.10s | subtitle | SENE14 | orange text, keywords highlighted in brown, line height 2.2% (about 28px) | hard in / hard out | — |
| 39.00–39.10s | subtitle | FRFQUN?F8 ⏎ 704BDHBX7M#KR8 | white text, line height 3.3% (about 42px) | hard in / hard out | — |
| 39.30–42.40s | subtitle | FREE-LOCAL ⏎ NO SUBSCRIPTION | white text, black box, line height 3.0% (about 39px) | hard in / hard out | whoosh |
| 40.50–42.40s | subtitle | RUNS ON YOUR PC | orange text, line height 2.3% (about 29px) | fade in / hard out (bounces / changes colour midway) | — |
| 42.50–45.80s | subtitle | $1BILLION vs ONE LINK | white text, line height 3.0% (about 39px) | hard in / hard out | ding |
| 43.00–45.80s | subtitle | $1,000,000,000 | yellow text, line height 2.3% (about 29px) | fade in / hard out | ding |
| 45.00–45.80s | subtitle | 1 LINK | orange text, black box, line height 2.4% (about 30px) | slide in / hard out | ding |
| 47.50–49.80s | subtitle | Reels | white text, line height 2.4% (about 31px) | hard in / hard out | — |
| 47.50–48.10s | subtitle | CLAUDEKILLED | grey text, black outline, line height 1.9% (about 25px) | hard in / hard out | — |
| 47.50–50.60s | subtitle | THE$1BJARVIS | white text, black outline, line height 2.0% (about 26px) | hard in / shrink out (bounces / changes colour midway) | — |
| 47.50–47.90s | subtitle | Claude just killed the $1B Jarvis..comme | white text, line height 1.7% (about 22px) | hard in / hard out | — |
| 48.00–49.00s | subtitle | Post | blue text, line height 1.9% (about 25px) | hard in / fade out | — |
| 48.50–49.80s | subtitle | CLAUDEKILLED | grey text, line height 1.9% (about 25px) | hard out | whoosh |
| 49.00–50.10s | subtitle | Add a comment.... | white text, line height 1.9% (about 25px) | hard in | — |
| 50.00–52.10s | subtitle | skillwars.ai | white text, black outline, line height 1.6% (about 20px) | hard in / shrink out (bounces / changes colour midway) | ding |
| 50.00–52.10s | subtitle | Here's OpenJarvis + the setup steps | white text, black outline, line height 1.9% (about 24px) | hard in (bounces / changes colour midway) | — |
| 50.50–52.30s | subtitle | Claude just killed the $1B Jarvis... com | white text, line height 1.7% (about 22px) | hard in | — |
| 52.00–52.10s | subtitle | IHE$IBJAKVIS | grey text, keywords highlighted in black, line height 1.6% (about 20px) | hard in | — |

</details>

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Voice**

- Speakers: 2 voices told apart by timbre, plus 1 heard for a few seconds only
  - Speaker 1: 41s (80%), 5 turns, first heard at 0.0s, pitch about 140Hz (male-leaning), `stems/voice_S1.wav`
  - Speaker 2: 8s (15%), 3 turns, first heard at 3.2s, pitch about 225Hz (female-leaning), `stems/voice_S2.wav`
  - Speaker 3: 3s (5%), 1 turns, first heard at 45.9s, pitch about 180Hz (gender unclear), `stems/voice_S3.wav`
  - Two people with similar voices may be merged, and one person changing tone may be split; listen to the tracks when the head count matters
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Sound effects** (27 hits, 17 distinct sounds)

<details class="ref"><summary>all 17 distinct effects (with audio)</summary>

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | pop | 1 | 0.1s | subtitle "CLAUDEKILLED THE" appears |
| F2 | [listen](sfx/sfx_02.wav) | ding | 1 | 3.9s | subtitle "$937,500,000" appears |
| F3 | [listen](sfx/sfx_03.wav) | pop | 7 | 6.0s, 7.8s, 25.8s, 33.7s, 37.5s, 39.3s, 46.8s | subtitle "STANFORD-BUILT O" appears; subtitle "burunow poob" appears; subtitle "THE COST?" appears |
| F4 | [listen](sfx/sfx_04.wav) | ding | 1 | 9.6s | subtitle "ANFORD" appears |
| F5 | [listen](sfx/sfx_05.wav) | ding | 1 | 10.6s | subtitle "JRCE" appears |
| F6 | [listen](sfx/sfx_06.wav) | ding | 2 | 13.4s, 42.6s | subtitle "STEP1PASTETHELIN" appears; subtitle "$1BILLION vs ONE" appears |
| F7 | [listen](sfx/sfx_07.wav) | pop | 1 | 15.5s | — |
| F8 | [listen](sfx/sfx_08.wav) | other | 2 | 17.1s, 50.8s | subtitle "github.com/ open" appears |
| F9 | [listen](sfx/sfx_09.wav) | whoosh | 1 | 18.5s | — |
| F10 | [listen](sfx/sfx_10.wav) | pop | 1 | 21.4s | — |
| F11 | [listen](sfx/sfx_11.wav) | whoosh | 1 | 23.5s | — |
| F12 | [listen](sfx/sfx_12.wav) | pop | 1 | 29.6s | subtitle "JARVISREADS THEM" appears |
| F13 | [listen](sfx/sfx_13.wav) | ding | 1 | 30.7s | — |
| F14 | [listen](sfx/sfx_14.wav) | pop | 1 | 32.9s | subtitle "STEP3SPOKEN BRIE" appears |
| F15 | [listen](sfx/sfx_15.wav) | ding | 3 | 35.6s, 43.2s, 45.1s | subtitle ""Good morning. T" appears; subtitle "$1,000,000,000" appears; subtitle "1 LINK" appears |
| F16 | [listen](sfx/sfx_16.wav) | whoosh | 1 | 48.5s | subtitle "CLAUDEKILLED" appears |
| F17 | [listen](sfx/sfx_17.wav) | ding | 1 | 49.9s | subtitle "skillwars.ai" appears |

</details>

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- Speaker 1: [stems/voice_S1.wav](stems/voice_S1.wav)
- Speaker 2: [stems/voice_S2.wav](stems/voice_S2.wav)
- Speaker 3: [stems/voice_S3.wav](stems/voice_S3.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -16.9 dBFS, peak -3.6 dBFS
- sound runs across cuts, laid in post as one bed (background changes 5.6dB at cuts vs 6.4dB within shots)
- Voice on 57% of the duration, pitch about 183.8Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 11 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS; 17 lines with their pace in the script table under “Sound”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
5. **Sound effects**: 27; place similar ones from a library at the times under “Sound”
6. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#18 (0.0–52.3s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–0.3s | kinetic type | Red Claude cube aims at a blue holographic '$1B JARVIS' figure. Header 'CLAUDE KILLED THE $1B JARVIS'. | static frame, elements move inside it | blue, cyan, red | CLAUDE / $1B JARVIS / OPENJARVIS / SCENE 01 / CLAUDE KILLED / THE $1B JARVIS |
| #2 | 0.3–2.5s | vector shapes | Laser hits the hologram, it shatters into pixels. | static frame, elements move inside it | ground #0d0a11 · #221d22 #403031 #8f2222 #685143 · drawn #d5dfde #69352c #37667c #c85d3d | OPENJARVIS SCENE01 / CLAUDEKILLED / THE$1BJARVIS / OPENJARVIS SCENE 01 |
| #3 | 2.5–4.8s | kinetic type | Pink cube close-up, bubble 'WAIT...' | static frame, elements move inside it | ground #08080f · #605657 #474245 #df8a99 #aa7272 · drawn #d78794 #f3d6e1 #8b6965 #150d12 | OPENJARVISSCENE 02 / TONYSTARKEY 9DY4U2/ / OPENJARVIS SCENE 02 / TONY STARK'S JARVIS? / JARVIS PRICE / JARVIS PRICEE |
| #4 | 4.8–7.7s | kinetic type | Blue ring portal between cubes; caption 'YEP' | picture drifts right | blue, red, white | OPENJARVISSCENE 03 / NOWIT'SFREE / OPENJARVIS SCENE 03 / IT'SCA*622OXM*F&J+OP / IT'S CALLED OPENJARVIS / OPENJARVISSCENE 04 |
| #5 | 7.7–11.1s | kinetic type | Glowing orb with orbit rings; 'BUILT' by Stanford researchers | static frame, elements move inside it | ground #0f0d13 · #21222b #3c3a42 #cbe1e8 #5e6771 · drawn #853f3c #eee6ec #c3858b #63d4e7 | OPENJARVIS SCENE 04 / STANFORD-BUILT / OPEN SOURCE / OPENJARVISSCENE 04 / OPENSOURCE / OPENJARVISSCENE 05 |
| #6 | 11.1–13.2s | vector shapes | Pink cube close-up 'OKAY' (but I'm not a coder) | picture drifts left | ground #4d4141 · #0a060c #7e6058 #605150 #c97e86 · drawn #d48a99 #a96652 #f9d7e2 #1b1013 | OPENJARVIS SCENE 05 / I'MNOT A CODER / OPENJARVISSCENE 05 |
| #7 | 13.2–19.4s | kinetic type | Desk with Claude Code monitor; 'YOU' don't need to be | static frame, elements move inside it | ground #100a10 · #261b20 #482f2d #6d4d44 #b23229 · drawn #624238 #b9807e #b93228 #f0ced9 | OPENJARVIS SCENE 06 / STEP1.PASTE THE LINK / OPENJARVISSCENE 06 / STEP1PASTE THELINK / STEP1PASTETHELINK / CLAUDE CODE |
| #8 | 19.4–22.1s | data chart | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | static frame, elements move inside it | red, white, blue | OPENJARVIS SCENE 07 / CLAUDESETS1JD5V1 / CLAUDE SETSIT ALLUP / CLAUDE SETSIT ALL UP / OPENJARVIS  SCENE 08 / STEP2AAN$JC8Y1#1G1B |
| #9 | 22.1–24.7s | vector shapes | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | static frame, elements move inside it | ground #151117 · #282228 #413d43 #e9f2f6 #b0b0be · drawn #883e37 #c48a8d #f0ecf2 #72d1e8 | 14 / OPENJARVIS SCENE 08 / STEP2GMAIL+CALENDAR / OPENJARVISSCENE 08 |
| #10 | 24.7–25.6s | vector shapes | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | push in 5%/s, picture drifts left | ground #0a070f · #5c3120 #412116 #be7e8d #e895aa · drawn #d78d9e #b16a51 #f9e0e8 #5f3f34 | THEN WHAT? / OPENJARVIS SCENE 09 / AND THEN? / OPENJARVIS SCENE 10 / TOMORROO / $6 X$ZMQ/3EFCA3 |
| #11 | 25.6–29.3s | data chart | Desk monitor 'good morning'; 'TOMORROW' | static frame, elements move inside it | ground #100e14 · #281e22 #483837 #c7a3a7 #87706f · drawn #634137 #b7888b #eed9e0 #c1342d | OPENJARVISSCENE 10 / TOMORROW / 40 UNREAD EMAILS / OPENJARVIS SCENE 10 / 40 UNREADEMAILS / 40UNREAD EMAILS |
| #12 | 29.3–32.6s | kinetic type | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | static frame, elements move inside it | white, red | OPENJARVIS SCENE 11 / JARVISREADS THEMFI3L+ / JARVIS READS THEMFIRST / OPENJARVISSCENE 11 / JARVISREADS THEMFIRST / JARVIS READS THEM FIRST |
| #13 | 32.6–37.5s | kinetic type | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | static frame, elements move inside it | blue, red, white | OPENJARVISSCENE 12 / STEP3.SPOKEN BRIEFING / STEP3SPOKEN BRIEFING / OPENJARVIS SCENE 12 / STEP3SPOKENBRIEFING / JARVISSPOKEN BRIEFING |
| #14 | 37.5–39.2s | vector shapes | Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom | push in 4%/s, picture drifts left, rotates | ground #0b070d · #542b1c #7a5b54 #534242 #c57676 · drawn #d78e9f #a96a52 #f9e1e8 #301d1b | COST? / OPENJARVIS SCENE 13 / THEC<SAS / OPENJARVISSCENE 13 / THE COST? / mo |
| #15 | 39.2–42.4s | kinetic type | Price tag 'FREE / $29/mo' sign; 'NOTHING' | picture drifts right | ground #130f15 · #281e22 #463a3d #776c6b #cb8f99 · drawn #b08d8e #564542 #c23f34 #dbd8e0 | OPENJARVIS SCENE 14 / FREE-LOCAL / NO SUBSCRIPTION / FREELOCAL / OPENJARVIS  SCENE 14 / OPENJARVISSCENE 14 |
| #16 | 42.4–45.8s | vector shapes | Balance scale gold stack vs nothing; 'STARK' | static frame, elements move inside it | ground #110d10 · #291e1e #493833 #c0786c #963126 · drawn #753c34 #b3767d #e8ced5 #f5af39 | OPENJARVIS SCENE 15 / $1BILLIONvs ONE<OR< / $1BILLION vs ONE LINK / $1 BILLION vs ONE LINK / $1BILLION vS ONE LINK / OPENJARVIS  SCENE 15 |
| #17 | 45.8–46.2s | vector shapes | Two small cubes with orbs; 'DON'T' be the last one reading emails by hand | push in 11%/s, picture drifts left | ground #0e0c12 · #241e24 #3f363a #7f8488 #735855 · drawn #7c8081 #dcdce5 #593b34 #de8590 | — |
| #18 | 46.2–52.3s | data chart | Dark end card with orange round logo | static | red, white, orange | @skillwars.ai / @skillwars.aid |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–0.3s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #2 0.3–2.5s (flash cut: the picture opens bright and settles in 0.8s) · 7 events</summary>

![#2 0.3–2.5s (flash cut: the picture opens bright and settles in 0.8s)](shots/shot_002_strip.jpg)

- Ground #0d0a11; other main colours #221d22 #403031 #8f2222 #685143; drawn layer #d5dfde #69352c #37667c #c85d3d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 0.3–2.5s (flash cut: the picture opens bright and settles in 0.8s)](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 60% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 0.33–2.40s · top (x 0%–100%, y 0%–45%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #100f16 · text “OPENJARVIS SCENE01 / CLAUDEKILLED / THE$1BJARVIS” · [crop](shots/shot_002_el_01.jpg)
2. 0.33–0.87s · middle left (x 0%–58%, y 61%–67%) · changes, moves leftward, linear · #100d17 · [crop](shots/shot_002_el_02.jpg)
3. 0.33–1.13s · bottom left (x 0%–40%, y 70%–82%) · appears, slides leftward, linear · #0b080e · [crop](shots/shot_002_el_03.jpg)
4. 0.73–1.07s · bottom left (x 0%–29%, y 70%–81%) · changes, moves downward, linear · #130a12 · [crop](shots/shot_002_el_04.jpg)
5. 0.93–1.27s · bottom left (x 0%–33%, y 85%–100%) · changes, moves downward, linear · #411f1b · [crop](shots/shot_002_el_05.jpg)
6. 0.93–1.27s · bottom right (x 76%–100%, y 86%–100%) · changes, moves downward, linear · #060308 · [crop](shots/shot_002_el_06.jpg)
7. 2.07–2.40s · bottom (x 38%–96%, y 91%–100%) · appears, slides leftward, ease-in · #2e2a2e · [crop](shots/shot_002_el_07.jpg)

</details>

<details class="ref"><summary>Motion #3 2.5–4.8s · 6 events</summary>

![#3 2.5–4.8s](shots/shot_003_strip.jpg)

- Ground #08080f; other main colours #605657 #474245 #df8a99 #aa7272; drawn layer #d78794 #f3d6e1 #8b6965 #150d12
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 2.5–4.8s](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 75% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 2.57–2.63s · bottom (x 0%–100%, y 76%–79%) · disappears, instant · #331917 · [crop](shots/shot_003_el_01.jpg)
2. 2.57–3.03s · bottom (x 38%–44%, y 85%–98%) · disappears, moves downward, ease-in · #3e1e19 · [crop](shots/shot_003_el_02.jpg)
3. 3.70–4.70s · top left (x 0%–27%, y 0%–20%) · changes, moves downward, ease-in-out · #141219 · [crop](shots/shot_003_el_03.jpg)
4. 3.97–4.57s · bottom right (x 49%–100%, y 82%–100%) · changes, moves rightward, linear · #442522 · text “TONY STARK'S / TONY STARK'S JARVIS” · [crop](shots/shot_003_el_04.jpg)
5. 3.97–4.17s · bottom left (x 16%–29%, y 82%–85%) · appears, linear · #372d34 · [crop](shots/shot_003_el_05.jpg)
6. 4.03–4.10s · middle left (x 0%–9%, y 41%–47%) · disappears, instant · #562b19 · [crop](shots/shot_003_el_06.jpg)

</details>

<details class="ref"><summary>Motion #4 4.8–7.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #5 7.7–11.1s · 8 events</summary>

![#5 7.7–11.1s](shots/shot_005_strip.jpg)

- Ground #0f0d13; other main colours #21222b #3c3a42 #cbe1e8 #5e6771; drawn layer #853f3c #eee6ec #c3858b #63d4e7
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 7.7–11.1s](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 48% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 7.73–8.67s · middle right (x 49%–100%, y 38%–66%) · changes, moves upward, ease-out · #2c3642 · text “STANFORD / FHUB” · [crop](shots/shot_005_el_01.jpg)
2. 7.73–8.33s · middle left (x 0%–42%, y 42%–68%) · changes, moves rightward, ease-in-out · #292f37 · [crop](shots/shot_005_el_02.jpg)
3. 7.73–8.07s · middle (x 40%–60%, y 60%–61%) · disappears, linear · #4fd5e3 · [crop](shots/shot_005_el_03.jpg)
4. 7.73–8.27s · bottom right (x 91%–100%, y 68%–76%) · disappears, moves leftward, ease-in-out · #392021 · [crop](shots/shot_005_el_04.jpg)
5. 7.73–7.80s · bottom left (x 0%–51%, y 86%–89%) · changes, instant · #0d0a12 · [crop](shots/shot_005_el_05.jpg)
6. 7.73–7.80s · bottom right (x 69%–100%, y 88%–89%) · disappears, instant · #2d1614 · [crop](shots/shot_005_el_06.jpg)
7. 10.07–11.00s · middle right (x 62%–100%, y 36%–66%) · changes, moves leftward, ease-in · #3a4048 · text “STANFORD / FHUB / JRCE” · [crop](shots/shot_005_el_07.jpg)
8. 10.67–11.00s · middle left (x 0%–38%, y 42%–68%) · changes, moves upward, ease-in · #3d363b · [crop](shots/shot_005_el_08.jpg)

</details>

<details class="ref"><summary>Motion #6 11.1–13.2s · 8 events</summary>

![#6 11.1–13.2s](shots/shot_006_strip.jpg)

- Ground #4d4141; other main colours #0a060c #7e6058 #605150 #c97e86; drawn layer #d48a99 #a96652 #f9d7e2 #1b1013
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 11.1–13.2s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 73% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 11.13–11.33s · bottom right (x 69%–100%, y 76%–79%) · disappears, moves leftward, linear · #3b1a18 · [crop](shots/shot_006_el_01.jpg)
2. 11.67–12.13s · bottom left (x 0%–27%, y 80%–81%) · appears, slides leftward, linear · #250f10 · [crop](shots/shot_006_el_02.jpg)
3. 12.53–13.20s · top left (x 0%–27%, y 0%–12%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in · #110e13 · [crop](shots/shot_006_el_03.jpg)
4. 12.53–13.20s · bottom left (x 0%–58%, y 72%–79%) · changes, moves rightward, linear · #433d41 · [crop](shots/shot_006_el_04.jpg)
5. 12.60–13.07s · top left (x 0%–18%, y 25%–36%) · changes, moves leftward, ease-out · #70544d · [crop](shots/shot_006_el_05.jpg)
6. 12.73–13.20s · bottom right (x 64%–100%, y 82%–84%) · appears, slides rightward, linear · #291513 · [crop](shots/shot_006_el_06.jpg)
7. 13.00–13.20s · bottom left (x 0%–40%, y 84%–85%) · appears, slides rightward, linear · #381f1d · [crop](shots/shot_006_el_07.jpg)
8. 13.07–13.20s · bottom right (x 53%–100%, y 84%–85%) · appears, slides rightward, instant · #332422 · [crop](shots/shot_006_el_08.jpg)

</details>

<details class="ref"><summary>Motion #7 13.2–19.4s · 3 events</summary>

![#7 13.2–19.4s](shots/shot_007_strip.jpg)

- Ground #100a10; other main colours #261b20 #482f2d #6d4d44 #b23229; drawn layer #624238 #b9807e #b93228 #f0ced9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 13.2–19.4s](shots/shot_007_elements.jpg)

- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 37% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 13.30–17.10s · top right (x 82%–100%, y 0%–1%) · disappears, moves rightward, ease-out · #39382e · [crop](shots/shot_007_el_01.jpg)
2. 13.30–13.37s · bottom right (x 76%–100%, y 81%–84%) · disappears, instant · #361814 · [crop](shots/shot_007_el_02.jpg)
3. 13.43–14.30s · bottom left (x 0%–11%, y 84%–90%) · appears, unfolds downward (draw-on / grow / wipe), linear · #2a1312 · [crop](shots/shot_007_el_03.jpg)

</details>

<details class="ref"><summary>Motion #8 19.4–22.1s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #9 22.1–24.7s · 2 events</summary>

![#9 22.1–24.7s](shots/shot_009_strip.jpg)

- Ground #151117; other main colours #282228 #413d43 #e9f2f6 #b0b0be; drawn layer #883e37 #c48a8d #f0ecf2 #72d1e8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 22.1–24.7s](shots/shot_009_elements.jpg)

- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 54% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 22.13–22.80s · bottom (x 47%–62%, y 66%–74%) · disappears, moves downward, ease-out · #321e23 · [crop](shots/shot_009_el_01.jpg)
2. 22.13–22.93s · bottom left (x 0%–51%, y 81%–87%) · changes, unfolds downward (draw-on / grow / wipe), linear · #39241d · text “STEP TWO: / YOUR GMAIL / CALENDAR” · [crop](shots/shot_009_el_02.jpg)

</details>

<details class="ref"><summary>Motion #10 24.7–25.6s · 0 events</summary>

![#10 24.7–25.6s](shots/shot_010_strip.jpg)

- Ground #0a070f; other main colours #5c3120 #412116 #be7e8d #e895aa; drawn layer #d78d9e #b16a51 #f9e0e8 #5f3f34
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 24.7–25.6s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 71%–82%, y 1%–16% · #0f0e17 · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 1%–4%, y 31%–35% · #562a19 · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: shape / text block · x 0%–11%, y 41%–44% · #582b18 · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 0%–27%, y 42%–57% · #5f311d · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 40%–49%, y 64%–69% · #df859d · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 71%–73%, y 64%–69% · #da7f92 · [crop](shots/shot_010_st_06.jpg)
- S7. never moves: shape / text block · x 0%–44%, y 85%–100% · #040207 · [crop](shots/shot_010_st_07.jpg)
- S8. never moves: shape / text block · x 51%–100%, y 85%–100% · #040308 · [crop](shots/shot_010_st_08.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 4%–100%, y 0%–98%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #11 25.6–29.3s · 8 events</summary>

![#11 25.6–29.3s](shots/shot_011_strip.jpg)

- Ground #100e14; other main colours #281e22 #483837 #c7a3a7 #87706f; drawn layer #634137 #b7888b #eed9e0 #c1342d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 25.6–29.3s](shots/shot_011_elements.jpg)

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 50% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 25.67–26.13s · top (x 0%–82%, y 0%–15%) · appears, slides leftward, linear · #342a2e · text “OPENJARVISSCENE 10 / TOMORROW / 40 UNREAD EMAILS” · [crop](shots/shot_011_el_01.jpg)
2. 25.67–26.07s · bottom left (x 0%–18%, y 80%–88%) · disappears, moves downward, ease-out · #301514 · [crop](shots/shot_011_el_02.jpg)
3. 25.67–28.40s · bottom (x 40%–76%, y 84%–89%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #22141b · text “TOMORROW MORNING / YOU OPEN / LAPTOP” · [crop](shots/shot_011_el_03.jpg)
4. 27.87–29.27s · middle (x 0%–67%, y 34%–48%) · changes, moves leftward, linear · #5a443f · text “ good morning / 40 UNREAD / 40 UNRcAD” · [crop](shots/shot_011_el_04.jpg)
5. 28.07–29.27s · middle (x 29%–100%, y 49%–63%) · appears, slides leftward, linear · #726569 · [crop](shots/shot_011_el_05.jpg)
6. 28.20–29.13s · middle left (x 11%–22%, y 52%–56%) · appears, slides leftward, ease-in-out · #342c31 · [crop](shots/shot_011_el_06.jpg)
7. 28.20–29.27s · middle left (x 0%–20%, y 57%–62%) · appears, slides rightward, linear · #a09195 · [crop](shots/shot_011_el_07.jpg)
8. 28.87–29.13s · middle left (x 0%–20%, y 52%–56%) · appears, slides leftward, linear · #33282d · [crop](shots/shot_011_el_08.jpg)

</details>

<details class="ref"><summary>Motion #12 29.3–32.6s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #13 32.6–37.5s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #14 37.5–39.2s · 4 events</summary>

![#14 37.5–39.2s](shots/shot_014_strip.jpg)

- Ground #0b070d; other main colours #542b1c #7a5b54 #534242 #c57676; drawn layer #d78e9f #a96a52 #f9e1e8 #301d1b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 37.5–39.2s](shots/shot_014_elements.jpg)

- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 69% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 38.33–39.13s · bottom left (x 0%–60%, y 82%–100%) · changes, moves leftward, ease-in · #2d1a18 · text “AND WHAT / IT / IT EVERY” · [crop](shots/shot_014_el_01.jpg)
2. 38.47–39.13s · bottom left (x 0%–47%, y 71%–79%) · changes, moves leftward, ease-in · #59423e · [crop](shots/shot_014_el_02.jpg)
3. 38.53–39.00s · middle left (x 0%–24%, y 35%–56%) · changes, moves upward, ease-in · #785b51 · [crop](shots/shot_014_el_03.jpg)
4. 38.80–39.13s · bottom right (x 69%–100%, y 82%–84%) · appears, slides rightward, ease-in · #371814 · [crop](shots/shot_014_el_04.jpg)

</details>

<details class="ref"><summary>Motion #15 39.2–42.4s · 4 events</summary>

![#15 39.2–42.4s](shots/shot_015_strip.jpg)

- Ground #130f15; other main colours #281e22 #463a3d #776c6b #cb8f99; drawn layer #b08d8e #564542 #c23f34 #dbd8e0
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#15 39.2–42.4s](shots/shot_015_elements.jpg)

- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 42% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 39.27–40.67s · middle left (x 0%–24%, y 25%–42%) · changes, linear · #13111a · [crop](shots/shot_015_el_01.jpg)
2. 39.27–41.80s · bottom (x 36%–84%, y 78%–81%) · changes, ease-in-out · #4e434c · text “NOTHING / IT RUNS / YOUR OWN” · [crop](shots/shot_015_el_02.jpg)
3. 40.73–41.07s · middle right (x 60%–100%, y 56%–66%) · changes, moves rightward, ease-in-out · #28171f · [crop](shots/shot_015_el_03.jpg)
4. 41.00–41.80s · bottom (x 0%–100%, y 84%–95%) · changes, moves leftward, ease-out · #1c171c · text “NOTHING / IT RUNS / YOUR OWN” · [crop](shots/shot_015_el_04.jpg)

</details>

<details class="ref"><summary>Motion #16 42.4–45.8s · 7 events</summary>

![#16 42.4–45.8s](shots/shot_016_strip.jpg)

- Ground #110d10; other main colours #291e1e #493833 #c0786c #963126; drawn layer #753c34 #b3767d #e8ced5 #f5af39
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#16 42.4–45.8s](shots/shot_016_elements.jpg)

- [crop L1](shots/shot_016_ly_01.jpg) [crop L2](shots/shot_016_ly_02.jpg) · Continuous layer: 42% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 42.43–43.50s · middle (x 20%–87%, y 39%–60%) · changes, moves rightward, linear · #2e1e1b · [crop](shots/shot_016_el_01.jpg)
2. 42.43–42.90s · bottom (x 36%–51%, y 76%–80%) · disappears, moves rightward, ease-out · #272021 · [crop](shots/shot_016_el_02.jpg)
3. 42.43–43.37s · bottom (x 0%–100%, y 85%–100%) · changes, unfolds downward (draw-on / grow / wipe), linear · #2f1f1f · [crop](shots/shot_016_el_03.jpg)
4. 42.43–45.70s · bottom right (x 67%–84%, y 98%–100%) · appears, scales up, ease-in · #2e2623 · [crop](shots/shot_016_el_04.jpg)
5. 42.50–44.57s · bottom right (x 76%–100%, y 90%–96%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #262222 · [crop](shots/shot_016_el_05.jpg)
6. 44.37–45.70s · bottom (x 0%–98%, y 84%–99%) · changes, moves leftward, ease-in-out · #100a10 · text “STARK NEEDED / STARK NEEDED A / BILLION DOLLARS” · [crop](shots/shot_016_el_06.jpg)
7. 44.70–45.77s · middle (x 27%–100%, y 38%–59%) · changes, moves rightward, ease-in · #362b2b · [crop](shots/shot_016_el_07.jpg)

</details>

<details class="ref"><summary>Motion #17 45.8–46.2s · 2 events</summary>

![#17 45.8–46.2s](shots/shot_017_strip.jpg)

- Ground #0e0c12; other main colours #241e24 #3f363a #7f8488 #735855; drawn layer #7c8081 #dcdce5 #593b34 #de8590
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#17 45.8–46.2s](shots/shot_017_elements.jpg)

- S1. never moves: shape / text block · x 96%–100%, y 33%–37% · #18202a · [crop](shots/shot_017_st_01.jpg)
- S2. never moves: shape / text block · x 39%–49%, y 52%–53% · #2e1a1c · [crop](shots/shot_017_st_02.jpg)
- S3. never moves: horizontal line · x 66%–80%, y 52%–53% · #311d27 · [crop](shots/shot_017_st_03.jpg)
- S4. never moves: shape / text block · x 51%–56%, y 63%–68% · #29181f · [crop](shots/shot_017_st_04.jpg)
- S5. never moves: shape / text block · x 64%–69%, y 71%–74% · #fd9bb7 · [crop](shots/shot_017_st_05.jpg)
- S6. never moves: shape / text block · x 56%–62%, y 74%–76% · #e98ca3 · [crop](shots/shot_017_st_06.jpg)
- S7. never moves: shape / text block · x 69%–76%, y 74%–76% · #e0879d · [crop](shots/shot_017_st_07.jpg)
- S8. never moves: shape / text block · x 58%–72%, y 91%–100% · #422a31 · [crop](shots/shot_017_st_08.jpg)
- [crop L1](shots/shot_017_ly_01.jpg) [crop L2](shots/shot_017_ly_02.jpg) · Continuous layer: 24% of the frame moves through the whole shot (x 0%–100%, y 0%–91%), e.g. drifting gradients, particle flow, breathing glow
1. 45.90–46.17s · bottom (x 0%–100%, y 62%–88%) · changes, moves upward, ease-out · #47292d · [crop](shots/shot_017_el_01.jpg)
2. 45.90–46.17s · bottom (x 0%–100%, y 89%–100%) · changes, moves rightward, ease-in · #341a19 · [crop](shots/shot_017_el_02.jpg)

</details>

<details class="ref"><summary>Motion #18 46.2–52.3s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 2.9s per shot; transitions cut×13, flash cut×1, jump cut×3

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 0.3–1.0s | #2 | flash cut, 0.8s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:00.267 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Red Claude cube aims at a blue holographic '$1B JARVIS' figure. Header 'CLAUDE KILLED THE $1B JARVIS'.
- Text track (text in the picture/bottom): CLAUDE
- Text track (text in the picture/middle): $1B JARVIS
- Text track (text in the picture/top): OPENJARVIS / SCENE 01 / CLAUDE KILLED / THE $1B JARVIS
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 9%, AI-generated video 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 52% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 4% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - A face covers 10% of the frame and appears in 100% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.10, 162 colours, 31% flat blocks
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#2 00:00.267–00:02.500 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Laser hits the hologram, it shatters into pixels.
- Text track (text in the picture/bottom): CLAUDE JUST KILLED / THE BILLION-DOLLAR / JARVIS
- Text track (text in the picture/top): OPENJARVIS SCENE01 / CLAUDEKILLED / THE$1BJARVIS / OPENJARVIS SCENE 01
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 61%, 3D render 25%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 40% flat colour blocks, 95% of pixels use only 114 colours, 52% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#3 00:02.500–00:04.767 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Pink cube close-up, bubble 'WAIT...'
- Text track (text in the picture/bottom): TONY STARK'S / TONY STARK'S JARVIS
- Text track (text in the picture/middle): WaIt...
- Text track (text in the picture/middle): $1,000,000,000 / STARKEDITION / $937,500,000 / $0
- Text track (text in the picture/top): OPENJARVISSCENE 02 / TONYSTARKEY 9DY4U2/ / OPENJARVIS SCENE 02 / TONY STARK'S JARVIS?
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 29% flat colour blocks, 95% of pixels use only 107 colours, 49% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.12) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#4 00:04.767–00:07.667 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Blue ring portal between cubes; caption 'YEP'
- Text track (text in the picture/bottom): YEP / NOW IT'S FREE / IT'S CALLED OPENJARVIS / BUILT
- Text track (text in the picture/middle): FREE / OPENJARVISE / OPENJARVIS
- Text track (text in the picture/top): OPENJARVISSCENE 03 / NOWIT'SFREE / OPENJARVIS SCENE 03 / IT'SCA*622OXM*F&J+OP
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 49%, 3D render 32%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#5 00:07.667–00:11.067 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Glowing orb with orbit rings; 'BUILT' by Stanford researchers
- Text track (text in the picture/bottom): BUILT BY STANFORD / RESEARCHERS / OPEN SOURCE / ON
- Text track (text in the picture/middle): STANFORD / ANFORD / FHUB / JRCE
- Text track (text in the picture/top): OPENJARVIS SCENE 04 / STANFORD-BUILT / OPEN SOURCE / OPENJARVISSCENE 04
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.09) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#6 00:11.067–00:13.233 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Pink cube close-up 'OKAY' (but I'm not a coder)
- Text track (text in the picture/bottom): OKAY / BUT I'M / A CODER
- Text track (text in the picture/middle): NOT A CODER! / CLAUDE CODE
- Text track (text in the picture/top): OPENJARVIS SCENE 05 / I'MNOT A CODER / OPENJARVISSCENE 05
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 55%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 34% flat colour blocks, 95% of pixels use only 86 colours, 56% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.12) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#7 00:13.233–00:19.433 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Desk with Claude Code monitor; 'YOU' don't need to be
- Text track (text in the picture/bottom): TO BE / STEP ONE: / STEP ONE: COPY / THE LINK
- Text track (text in the picture/middle): CLAUDE CODE / github.com/ / open-jarvis / R
- Text track (text in the picture/middle): github.com/open-jarvis/0penJarvis / github.com/open-jarvis/openJarvis / github.com/open-jarvis/OpenJarvis / install|
- Text track (text in the picture/top): OPENJARVIS SCENE 06 / STEP1.PASTE THE LINK / OPENJARVISSCENE 06 / STEP1PASTE THELINK
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 54%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 33% flat colour blocks, 95% of pixels use only 125 colours, 53% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#8 00:19.433–00:22.067 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): CLAUDE DOWNLOADS / CLAUDE DOWNLOADS IT / AND SETS / UP
- Text track (text in the picture/middle): jarvis init / pulling / local model. / connecting
- Text track (text in the picture/top): OPENJARVIS SCENE 07 / CLAUDESETS1JD5V1 / CLAUDE SETSIT ALLUP / CLAUDE SETSIT ALL UP
- Text track (text in the picture/top): INSTALLING JARVIS / 17% / 66% / 97%
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 51%, 3D render 32%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.09) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#9 00:22.067–00:24.733 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): STEP TWO: / YOUR GMAIL / CALENDAR
- Text track (text in the picture/middle): 14
- Text track (text in the picture/top): OPENJARVIS SCENE 08 / STEP2GMAIL+CALENDAR / OPENJARVISSCENE 08
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 53%, 3D render 32%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#10 00:24.733–00:25.600 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): AND / TOMORROW
- Text track (text in the picture/middle): THEN WHAT?
- Text track (text in the picture/top): OPENJARVIS SCENE 09 / AND THEN? / OPENJARVIS SCENE 10 / TOMORROO
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 56%, 3D render 30%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 89 colours, 56% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#11 00:25.600–00:29.300 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Picture: Desk monitor 'good morning'; 'TOMORROW'
- Text track (text in the picture/bottom): TOMORROW MORNING / YOU OPEN / LAPTOP / LAPTOP TO FORTY
- Text track (text in the picture/middle): burunow poob /  good morning / 40 UNREAD / INeO
- Text track (text in the picture/middle): UNREAD / 5 / 29 / 40
- Text track (text in the picture/top): OPENJARVISSCENE 10 / TOMORROW / 40 UNREAD EMAILS / OPENJARVIS SCENE 10
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 54%, 3D render 31%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 33% flat colour blocks, 95% of pixels use only 126 colours, 48% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#12 00:29.300–00:32.633 · code / template render</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): JARVIS HAS / READ / AND / AND TELLS YOU
- Text track (text in the picture/middle): Samis waiting on you / 3DAYS / Meeting moved to 4PM /  Sam is waiting on you
- Text track (text in the picture/top): OPENJARVIS SCENE 11 / JARVISREADS THEMFI3L+ / JARVIS READS THEMFIRST / OPENJARVISSCENE 11
- Text track (text in the picture/top): JARVIS:THESE MATTER / Invoice duetoday /  Invoice due today / TODAY
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, 3D render 10%, AI-generated video 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.17, 202 colours, 18% flat blocks
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.07) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#13 00:32.633–00:37.467 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): STEP THREE: / ON THE SPOKEN / BRIEFING / YOU STOP
- Text track (text in the picture/middle): Go / "Good morning / "Good morning.Three em / "Good morning. Three emails need
- Text track (text in the picture/top): OPENJARVISSCENE 12 / STEP3.SPOKEN BRIEFING / STEP3SPOKEN BRIEFING / OPENJARVIS SCENE 12
- Text track (text in the picture/top): JARVISSPOKEN BRIEFING
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 52%, 3D render 30%, 2D animation 5% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#14 00:37.467–00:39.200 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Picture: Voxel cubes on grid city; glowing orb (Jarvis) / props per beat; one-word caption bottom
- Text track (text in the picture/bottom): AND WHAT / IT / IT EVERY / NOTHING
- Text track (text in the picture/middle): COST?
- Text track (text in the picture/top): OPENJARVIS SCENE 13 / THEC<SAS / OPENJARVISSCENE 13 / THE COST?
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 56%, 3D render 31%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 40% flat colour blocks, 95% of pixels use only 90 colours, 56% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#15 00:39.200–00:42.367 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Picture: Price tag 'FREE / $29/mo' sign; 'NOTHING'
- Text track (text in the picture/bottom): NOTHING / IT RUNS / YOUR OWN / YOUR OWN COMPUTER
- Text track (text in the picture/middle): Imo / $29
- Text track (text in the picture/middle): RUUF AN / RUNS ON YOUR PC
- Text track (text in the picture/top): OPENJARVIS SCENE 14 / FREE-LOCAL / NO SUBSCRIPTION / FREELOCAL
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 55%, 3D render 31%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 35% flat colour blocks, 95% of pixels use only 162 colours, 48% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#16 00:42.367–00:45.833 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Picture: Balance scale gold stack vs nothing; 'STARK'
- Text track (text in the picture/bottom): STARK NEEDED / STARK NEEDED A / BILLION DOLLARS / YOU
- Text track (text in the picture/middle): $1,EX$ZMQ/U3EF / $1,000,000,000 / 1 LI37 / 1 LINK
- Text track (text in the picture/top): OPENJARVIS SCENE 15 / $1BILLIONvs ONE<OR< / $1BILLION vs ONE LINK / $1 BILLION vs ONE LINK
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 57%, 3D render 28%, 2D animation 4% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#17 00:45.833–00:46.200 · code / template render</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- Picture: Two small cubes with orbs; 'DON'T' be the last one reading emails by hand
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 56%, 3D render 29%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 122 colours, 44% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#18 00:46.200–00:52.333 · code / template render</summary>

![shot_018](shots/shot_018.jpg)

**Visible on screen** (check against the frames)
- Picture: Dark end card with orange round logo
- Text track (text in the picture/bottom): skillwars.ai / Follow / Claude just killed the $1B Jarvis... com / Share
- Text track (text in the picture/bottom): Claude just killed the $1B Jarvis..comme / Post / JARV / sl
- Text track (text in the picture/bottom): 1FOLLOW / @skillwars.ai / 1. / FOLLOW
- Text track (text in the picture/middle): @skillwars.ai / AI VIDEO SKILLS  CLAUDE WORKFLOWS / 81 / Comments
- Motion beats within the shot: 49.80s
- [AI assistant review] Same Three.js voxel template as skillwars-20plan: red cube Claude + pink cube skeptic with bow on neon grid city, HUD header 'OPENJARVIS · SCENE NN', one-word captions

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 9%, AI-generated video 7% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 72% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 1% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - OCR reads 5 lines of small text: the frame holds a UI / document screenshot
  - Photographic texture: noise σ=0.09, 85 colours, 26% flat blocks
  - 67% of sampled frames show a frontal face on a fixed camera, voice on the audio track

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
