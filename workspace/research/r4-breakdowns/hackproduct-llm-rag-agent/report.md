# How this video was made: hackproduct-llm-rag-agent.mp4

**In one line**: Whole answer in one frame: four terms, one diagram
**How it was made**: code / template render 100%

- 0:14 · vertical 9:16 · 1 shots, 14.1s each on average
- Confidence 92%, based on: tool measurements + AI assistant reviewed 1 shots
- ⚠️ 2 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **Opening 0.0–14.1s**: Whole answer in one frame: four terms, one diagram
- **Payoff at 0.0–14.1s**: Whole answer in one frame: four terms, one diagram

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 1 shot (100%); includes real material in 1 shot (100%) | screen recording / motion graphics in code |
| **Packaging** | 4 subtitle lines (top, up to 1 rows): grey text, line height 1.7%; entrance: hard in×2 | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | music (96 BPM, to confirm), 1 sound effects | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; no spoken dialogue or overlaid subtitles

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–14.1s | #1 | deliver the conclusion | Whole answer in one frame: four terms, one diagram |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 14.1s | deliver the conclusion: Whole answer in one frame: four term… | Dark navy card 'LLM vs RAG vs Agent vs Agentic', yellow tag … | static |

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 4 subtitle lines (top, up to 1 rows): grey text, line height 1.7%; entrance: hard in×2

<details class="ref"><summary>text timeline (4 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 1.50–3.30s | subtitle | 1/4 the model on its own | grey text, line height 1.9% (about 24px) | hard out | — |
| 3.50–7.10s | subtitle | 2/4 add retrieval | grey text, gradient, line height 1.7% (about 22px) | — | — |
| 9.00–11.70s | subtitle | 4/4 add coordination | grey text, line height 1.7% (about 22px) | hard in / hard out | — |
| 12.00–13.60s | subtitle | model + retrieval + tools + coordination | cyan text, line height 1.5% (about 19px) | hard in / hard out | — |

</details>

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Music**

- Tempo: 96 BPM; F major; ending: cut off hard
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (1)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | pop | 1 | 11.7s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.4 dBFS, peak -2.5 dBFS
- tempo may also be 47.9/191.4 BPM; music on 96% of the duration (0.0–13.5s); section changes at 5.5s
- Music source: to confirm (stock library music 63%, well-known song 23%, AI-generated music 13%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The music is hard-cut at the end (still at full level when the video stops): typical of a trimmed existing track
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (63%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 1 steps as the original (narrative line under “Content and structure”)
2. **Collect material**: the real material in the picture (UI screenshot) needs the original files, listed under “What to prepare”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 96 BPM, F major)
6. **Sound effects**: 1; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### What to prepare

- Real files shown in the picture (screenshots, photos, recordings; get the originals):
  - **UI screenshot** (part of the frame x7% y22% w86% h55%): shots #1, 14.1s in all

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1 (0.0–14.1s)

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
| #1 | 0.0–14.1s | particles / point cloud | Dark navy card 'LLM vs RAG vs Agent vs Agentic', yellow tag 'each one is the last one plus one capability'. Four rows (LLM, RAG + retrieval, AI Agent + tools in a loop, Agentic AI + coordination), each a flow input -> pixel mascot -> output, animated dotted lines; 14 s loop built for saves/rewatches. | static | ground #0a0d15 · #131621 #24252e #373c47 #59534f · drawn #3c434c #7c7777 #e5af40 #cfcdd8 | HackProduct@hackproduct / research / LLM vs RAG vs Agent vs Agentic. / each one is the last one plus one capability / 1/4 the model on its own |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–14.1s | #0c0d12 | #3e392e, centre (0.33, 0.23), radius 0.22 | #3b464c #a17562 #638496 | 45 | 0.07 0.25 0.93 0.74 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–14.1s · 3 events</summary>

![#1 0.0–14.1s](shots/shot_001_strip.jpg)

- Ground #0a0d15; other main colours #131621 #24252e #373c47 #59534f; drawn layer #3c434c #7c7777 #e5af40 #cfcdd8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–14.1s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 43%–88%, y 13%–19% · #e1e1e9 · text “LLM vs RAG vs Agent vs Agentic.” · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 7%–43%, y 14%–17% · #dddde5 · text “each one is the last one plus one capability” · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 74%–84%, y 34%–35% · #4f515b · text “knows only its training data / knows only its training data.” · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 29%–38%, y 45%–47% · #5a5c66 · text “your docs” · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 26%–35%, y 51%–53% · #373637 · text “Al Agent + tools in a Loop / Al Agent + tools in a loop” · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 72%–78%, y 76%–77% · #5b5d67 · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 34%–48%, y 79%–80% · #4e4e55 · text “HackProduct@hackproduct” · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 49%–64%, y 79%–81% · #4b4b53 · text “HackProduct@hackproduct” · [crop](shots/shot_001_st_08.jpg)
1. 0.07–0.13s · top left (x 7%–58%, y 16%–20%) · changes, instant · #f3bc3a · text “LLM vs RAG vs Agent vs Agentic. / each one is the last one plus one capability / 1/4 the model on its own” · [crop](shots/shot_001_el_01.jpg)
2. 11.93–12.00s · top (x 7%–93%, y 20%–39%) · changes, instant · #293b52 · text “each one is the last one plus one capability / LLM the model / prompt” · [crop](shots/shot_001_el_02.jpg)
3. 11.93–14.00s · middle (x 7%–93%, y 41%–64%) · changes, unfolds upward (draw-on / grow / wipe), instant · #474134 · text “prompt / answer / your docs” · [crop](shots/shot_001_el_03.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 14.1s per shot

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:14.133 · code / template render; brings in real material (UI screenshot)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Dark navy card 'LLM vs RAG vs Agent vs Agentic', yellow tag 'each one is the last one plus one capability'. Four rows (LLM, RAG + retrieval, AI Agent + tools in a loop, Agentic AI + coordination), each a flow input -> pixel mascot -> output, animated dotted lines; 14 s loop built for saves/rewatches.
- Text on objects in the scene (not subtitles): answer, task, code
- Text track (text in the picture/bottom): build / shipped / orchestrator / review
- Text track (text in the picture/bottom): HackProduct@hackproduct
- Text track (text in the picture/middle): LLM the model / prompt / answer
- Text track (text in the picture/middle): knows only its training data / RAG + retrieval / knows only its training data.
- [AI assistant review] Single dark-mode diagram card, monospace labels, four stacked rows; only pixel mascot and flow dots move; no voice, music only

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 88%, screen recording / screenshot 2%, 2D animation 2% (fused_agent)
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 23 text items (23 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - 94% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - On a dark ground the lit part is almost all fine dots / thin lines (only 22% of lit pixels shade gently, 22 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
  - OCR reads 8 lines of small text: the frame holds a UI / document screenshot
  - Rendered texture: 70% flat colour blocks, 95% of pixels use only 37 colours, 55% axis-aligned edges
  - Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document
  - 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed; real material the user must supply: UI screenshot (part of the frame x7% y22% w86% h55%)

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
