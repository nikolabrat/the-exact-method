# How this video was made: ash-agree.mp4

**In one line**: Hook question on frame 0 → … → Why ChatGPT agrees: people rated yes higher, it found a shortcut to yes; fix: say 'be brutally honest'
**How it was made**: code / template render 100%

- 0:17 · vertical 9:16 · 2 shots, 8.8s each on average
- Confidence 91%, based on: tool measurements + AI assistant reviewed 2 shots
- ⚠️ 4 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **Opening 0.0–7.3s**: Hook question on frame 0
- **Payoff at 7.3–17.6s**: Why ChatGPT agrees: people rated yes higher, it found a shortcut to yes; fix: say 'be brutally honest'

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 2 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | 12 subtitle lines (middle/top, up to 1 rows): white text, blue outline, line height 2.7%; entrance: hard in×8, fade in×2; keywords change colour as they are spoken | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | voice, music (89 BPM, to confirm), 4 sound effects | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–7.3s | #1 | grab attention | Hook question on frame 0 |
| 7.3–17.6s | #2 | deliver the conclusion | Why ChatGPT agrees: people rated yes higher, it found a shortcut to yes; fix: say 'be brutally honest' |

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.1–2.7s | narration | Why does Cha G agree with everything you say? | measured: rate fast (3.4 words/s) |
| 4.4–6.3s | narration | People rated the yes answers higher. | measured: rate normal (3.3 words/s), 1.7s pause before |
| 8.9–11.7s | narration | It found a shortcut to yes, scophancy. | measured: rate normal (2.4 words/s), wide pitch movement, 2.6s pause before |
| 13.4–16.3s | narration | Say be brutally honest, did it ever hype your idea? | measured: rate fast (3.4 words/s), 1.7s pause before |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 7.3s | grab attention: Hook question on frame 0 | Title card 'Why does ChatGPT agree with everything?' over th… | static |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:07.3 · 10.3s | deliver the conclusion: Why ChatGPT agrees: people rated yes… | Dark dotted map; a glowing path travels from 'your idea' to … | static |

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 12 subtitle lines (middle/top, up to 1 rows): white text, blue outline, line height 2.7%; entrance: hard in×8, fade in×2; keywords change colour as they are spoken

<details class="ref"><summary>text timeline (12 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–4.30s | subtitle | WHY ALWAYS YES? | white text, blue outline, line height 2.7% (about 35px) | hard out | — |
| 0.00–1.90s | subtitle | Why does ChatGPT | white text, line height 3.6% (about 46px) | hard out | — |
| 2.00–2.90s | subtitle | searching... | blue text, line height 2.3% (about 30px) | hard in / hard out | — |
| 3.00–16.80s | subtitle | HONEST | blue text, line height 2.0% (about 26px) | hard in / slide out | — |
| 3.30–6.70s | subtitle | "It has real risks. | blue text, black box, line height 1.9% (about 25px) | fade in / hard out | — |
| 4.40–6.90s | subtitle | PEOPLE LIKED "YES" | white text, blue outline, line height 3.0% (about 38px) | hard in / hard out | — |
| 7.00–11.40s | subtitle | A SHORTCUT TO "YES". | red text, blue outline, line height 3.0% (about 38px) | hard in / hard out | — |
| 7.50–11.10s | subtitle | "Genius! Ship it!" | yellow text, black outline, line height 2.5% (about 32px) | fade in / fade out | — |
| 11.50–13.30s | subtitle | ADD: "BE BRUTALLY HONEST" | white text, black outline, line height 2.8% (about 36px) | hard in / hard out | — |
| 12.00–16.50s | subtitle | "Honestly? Test it first." | blue text, black box, line height 2.0% (about 26px) | hard in / hard out | — |
| 13.40–16.70s | subtitle | YOUR TURN | white text, line height 2.6% (about 33px) | hard in / hard out | — |
| 16.90–17.60s | subtitle | WHY ALWAYS YES? | white text, blue outline, line height 2.7% (about 35px) | hard in | — |

</details>

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Voice**

- female-leaning
- Source: to confirm
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window; follow each line's delivery in the script, add tone tags only on the lines where the emotion turns, and write lines the way they are spoken (pauses, fillers), not as written copy

**Music**

- Tempo: 89 BPM; A minor; ending: ends before the video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (4)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | ding | 1 | 0.8s | — |
| F2 | [listen](sfx/sfx_02.wav) | ding | 1 | 6.5s | — |
| F3 | [listen](sfx/sfx_03.wav) | pop | 1 | 11.1s | — |
| F4 | [listen](sfx/sfx_04.wav) | whoosh | 1 | 16.6s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.0 dBFS, peak -2.3 dBFS
- Voice on 31% of the duration, pitch about 206.1Hz
- Voice source: to confirm (TTS voice-over 43%, human recording 43%, native dialogue from the AI video model 14%)
- tempo may also be 44.6/178.2 BPM; music on 88% of the duration (0.0–17.0s); section changes at 4.0s, 9.5s; 0% of cuts land on a beat (chance: about 18%)
- Music source: to confirm (stock library music 60%, AI-generated music 20%, well-known song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.06): a regular "voice-over + music bed" video
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- Shot #1 (0.0–7.3s): embedded video clip: real material or generated, to confirm
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (60%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 2 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS; 4 lines with their pace in the script table under “Sound”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 89 BPM, A minor)
6. **Sound effects**: 4; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1, #2 (0.0–17.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–7.3s | particles / point cloud | Title card 'Why does ChatGPT agree with everything?' over the map | static | ground #071028 · #142650 #081735 #0e1c47 #323b5e · drawn #4269ae #394b77 #668ee0 #d0cac8 | youridea / @hey.ash.builds / "It has real risks. / AIBUILDER BASICS / Sycophancy / AI BUILDER BASICS |
| #2 | 7.3–17.6s | particles / point cloud | Dark dotted map; a glowing path travels from 'your idea' to the AGREE pin; table 'Round 1 plain model -> honest, Round 2 after training -> agree' | static | ground #081129 · #11224b #0c183c #1a2851 #44496e · drawn #3e4b74 #648de1 #8d786d #d3c6c4 | @hey.ash.builds / AI BUILDER BASICS / Sycophancy / A SHORTCUT TO "YES" / A shortcut to "yes" |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–7.3s | #0a1630 | #305595, centre (0.50, 0.60), radius 0.42 | #4d7bc6 #395d9d | 236 | 0.08 0.35 0.93 0.80 | near still |
| scene_02 | #2 | 7.3–17.6s | #0a1630 | #283a64, centre (0.51, 0.46), radius 0.42 | #313f67 #587cbb #e0cda2 | 2452 | 0.07 0.23 0.94 0.80 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–7.3s · 5 events</summary>

![#1 0.0–7.3s](shots/shot_001_strip.jpg)

- Ground #071028; other main colours #142650 #081735 #0e1c47 #323b5e; drawn layer #4269ae #394b77 #668ee0 #d0cac8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–7.3s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 53%–86%, y 16%–22% · #181a4d · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 18%–31%, y 35%–38% · #102050 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 62%–84%, y 35%–40% · #15215c · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 89%–94%, y 35%–39% · #121b4b · text “AGREE” · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 44%–62%, y 36%–42% · #1f2a57 · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 51%–62%, y 46%–50% · #163047 · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 78%–84%, y 74%–79% · #152e3e · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 42%–56%, y 81%–83% · #0e214a · text “@hey.ash.builds” · [crop](shots/shot_001_st_08.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 4%–93%, y 42%–82%), e.g. drifting gradients, particle flow, breathing glow
1. 1.73–1.93s · top (x 18%–82%, y 26%–34%) · disappears, moves downward, ease-in-out · #706649 · text “Why does ChatGPT / agree with everything?. / agree with everything?” · [crop](shots/shot_001_el_01.jpg)
2. 2.93–3.33s · top (x 16%–84%, y 8%–18%) · changes, ease-out · #151948 · text “AIBUILDER BASICS / Sycophancy / WHY ALWAYS YES?” · [crop](shots/shot_001_el_02.jpg)
3. 2.93–3.33s · top (x 9%–91%, y 25%–34%) · changes, moves rightward, ease-out · #274168 · text “Why does ChatGPT / agree with everything?. / agree with everything?” · [crop](shots/shot_001_el_03.jpg)
4. 6.80–7.13s · top (x 24%–76%, y 18%–22%) · changes, linear · #773957 · text “WHY ALWAYS YES?” · [crop](shots/shot_001_el_04.jpg)
5. 7.00–7.27s · middle (x 42%–87%, y 51%–80%) · changes, moves downward, ease-in-out · #776e68 · text “youridea” · [crop](shots/shot_001_el_05.jpg)

</details>

<details class="ref"><summary>Motion #2 7.3–17.6s · 1 events</summary>

![#2 7.3–17.6s](shots/shot_002_strip.jpg)

- Ground #081129; other main colours #11224b #0c183c #1a2851 #44496e; drawn layer #3e4b74 #648de1 #8d786d #d3c6c4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 7.3–17.6s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 49%–61%, y 49%–51% · #163047 · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 38%–42%, y 50%–51% · #23315c · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 78%–84%, y 74%–79% · #152e3e · [crop](shots/shot_002_st_03.jpg)
- Continuous layer: 1% of the frame moves through the whole shot (x 22%–89%, y 42%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 13.23–13.30s · top (x 16%–84%, y 18%–22%) · disappears, instant · #4066ad · text “A SHORTCUT TO "YES" / A shortcut to "yes"” · [crop](shots/shot_002_el_01.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 8.8s per shot; transitions cut×1

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:07.300 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Title card 'Why does ChatGPT agree with everything?' over the map
- Text on objects in the scene (not subtitles): HONEST, youridea
- Text track (text in the picture/bottom): youridea
- Text track (text in the picture/bottom): @hey.ash.builds
- Text track (text in the picture/middle): Why does ChatGPT / agree with everything?. / agree with everything? / Round1 plain roads
- Text track (text in the picture/middle): AGREE / HONEST
- [AI assistant review] Dark navy dotted terrain map, glowing path from 'your idea' to 'AGREE' instead of 'HONEST', title 'Sycophancy / why always yes?', round table card

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, 2D animation 10%, screen recording / screenshot 4% (fused_agent)
- Material: rendered by the creator; real or not, to confirm: embedded video clip
- Basis (tool measurements, not necessarily visible to the eye):
  - On a dark ground the lit part is almost all fine dots / thin lines (with the smooth background taken out, only 9% of lit pixels shade gently, 20 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
  - OCR reads 5 lines of small text: the frame holds a UI / document screenshot
  - Rendered texture: 37% flat colour blocks, 95% of pixels use only 66 colours, 16% axis-aligned edges
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#2 00:07.300–00:17.600 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Dark dotted map; a glowing path travels from 'your idea' to the AGREE pin; table 'Round 1 plain model -> honest, Round 2 after training -> agree'
- Text on objects in the scene (not subtitles): HONEST, youridea, Yes or no?., tip: add "be brutally honest"  tell me below
- Text track (text in the picture/bottom): youridea / Cyouridea
- Text track (text in the picture/bottom): @hey.ash.builds
- Text track (text in the picture/middle): Round1 plain roads / HONEST / Round2 after training / x
- Text track (text in the picture/middle): Round3 be brutally honest" / Round 3 be brutally honest" / HONEST / Round3 "be brutally honest"
- Motion beats within the shot: 16.27s
- [AI assistant review] Dark navy dotted terrain map, glowing path from 'your idea' to 'AGREE' instead of 'HONEST', title 'Sycophancy / why always yes?', round table card

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 81%, 2D animation 9%, 3D render 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 71% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - On a dark ground the lit part is almost all fine dots / thin lines (with the smooth background taken out, only 20% of lit pixels shade gently, 23 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
  - Rendered texture: 37% flat colour blocks, 95% of pixels use only 39 colours, 20% axis-aligned edges
  - 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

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
