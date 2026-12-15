# CoS video: shot-by-shot storyboard + sound (v1, 15 Dec)

Companion to EDIT-PLAN.md (the narration lives there; beat numbers match).
Timecodes are estimates from the narration length (Sage ≈ 2.7 words/s after atempo) and get locked to the real voice timing at build. Source in/out points are ±0.5 s, locked from frames at build.
**Runtime: ~7:20** (not 10: the speech is ~1,250 words; padding it would hurt retention). Chapters below are updated to this.

---

## A. Fixed design system

### Canvas and frame
- 1920×1080, 30 fps. Background: paper `C.paper` with the Reels dot grid (48 px pitch, 2.2 px dots in `C.rule`).
- **Screen card** (home of all footage): x 116, y 64, w 1688, h 952, radius 22, 5 px ink border, 10 px hard ink shadow down-right. Footage inside is the source cropped to **x 64, y 34, w 1856, h 1044** (removes the Ubuntu top bar + dock) and fitted to the card.
- **Chapter chip:** ink pill, top-left, overlapping the card edge at x 150, y 40. Mono 26 px, white text, coloured dot per chapter (1 red, 2 gold, 3 blue, 4 mint, 5 orange, 6 green, 7 red). Text = chapter title. Flips with a 6-frame squash on chapter change.
- **Speed chip:** small paper pill top-right inside the card (x 1660, y 90): "⏩ 6×". Fades in over 4 f when speed ≠ 1, out over 4 f.

### Camera (inside the card)
- Every zoom = eased (Easing.inOut cubic) over **18 frames** (0.6 s), hold ≥ 45 frames before the next move. Max 2.4×. Pans happen only while zoomed, same easing, 24 frames.
- **Focus rect** is written per shot as an element description; the exact source-pixel rect is measured from the frame at build.
- **Dim-the-rest highlight:** an ink-outlined rounded box (4 px, radius 12) around the element, everything else dimmed to 60% brightness, in over 8 f.

### Overlays (all in Reels style)
- **Pin:** 54 px ink circle, white number, pops in with BACK easing over 8 f, short label card to its right (Archivo 800, 30 px).
- **ScribbleCircle** (remocn): red or mint, stroke 9, 6 steps, drawn over ~10 f.
- **Stamp:** rotated −6…+6°, scales 1.6→1 over 7 f with BACK, ink-red or ink-green, Archivo 900 48–64 px.
- **Tick:** green ✓ chip popping 0→1 over 6 f.
- **Click ripple:** 2 ink rings expanding from the click point over 12 f.
- **Label card:** paper card, ink border, hard shadow, Archivo 900 34–44 px, ≤ 5 words.
- No burned subtitles (YouTube CC from the corrected narration). On-screen text = labels only.

### Sage
- **Full presenter:** talking bust (P6 system, lip-synced from the voice track), left side, bust box x 40–760, y 160–1080, standing on the bottom edge. Footage card shrinks and moves to x 800, y 220, w 1040, h 585 (same card styling). Transition 18 f, Sage slides in from the left with an 8-frame overshoot.
- **Corner bubble:** 240 px circle, paper fill, 5 px ink border, hard shadow, at x 1600, y 780 (inside the card's bottom-right). Bust cropped head-and-shoulders, lip-synced. In/out: scale 0→1 BACK over 10 f / 1→0 over 6 f.
- **Hidden:** bubble out. Rule: never covers anything being read (checked on QA sheets).

### Sound palette (all from ~/sfx-library; levels are peak dBFS before the −14 LUFS master)
| Event | Sound | Level |
|---|---|---|
| Camera zoom in | l3_card_whoosh (trimmed 0.35 s) | −26 |
| Camera zoom out / pan | l3n_card_whoosh (soft) | −30 |
| Chapter card in | f1_card_slide + tick 4 f later | −20 / −24 |
| Card / file card / label pops in | l3_paper_pop (alternate with pop, l3n_paper_pop) | −24 |
| Pin drops | tick | −24 |
| ScribbleCircle | f1_marker_scribble (cut to scribble length) | −24 |
| Stamp (normal) | f1_stamp_ink | −20 |
| BLOCKED stamp | l3_stamp_slam | −18 |
| ✓ tick | f1_confirm_click | −24 |
| Click ripple / Enter press | click (Enter: f1_keycap) | −26 |
| Speed chip appears | slide (very soft) | −30 |
| Big reveal (0 sent, diagram complete) | f1_chime | −20 |
| Burst | f1_burst | −22 |
| Split-screen panels land | l3_cardboard_thud | −22 |
| Sage enters/leaves (full) | l3n_card_whoosh | −28 |
| Corner bubble in/out | l3n_paper_pop | −28 |
Rules: no sound lands on a stressed word of Sage (shift ±3 f); max one SFX per 6 frames; no music; voice ducks nothing (SFX are quiet enough).

---

## B. Shot list

Format: **Shot · TC in–out · Source (clip, in–out, speed) · Camera · Overlays (f = frame offset from shot start) · Sage · SFX**

### Chapter 1 · What it does (chip: "What it does", red)

**S01 · 0:00.0–0:08.5 · beat 1a**
- Source: brief clip `13019c8e` 55.0–63.5 s, 1×.
- Camera: open at 1.6× on the TOP 3 block (f0, no move-in: frame 0 is already the result). Pan down to NEEDS YOU at f150 (24 f).
- Overlays: pins 1-2-3 on the three top items at f20 / f40 / f60, labels "logos" "Sam" "refund". Pin labels out at f145.
- Sage: hidden. Chapter chip visible from f0.
- SFX: tick ×3 at f20/40/60; l3n_card_whoosh at f150.

**S02 · 0:08.5–0:16.5 · beat 1b**
- Source: drafts clip `acc1e908` 60.0–67.8 s (Gmail Drafts list), 1×.
- Camera: 1.0× → 1.9× on the 3 drafts rows over f0–18.
- Overlays: highlight box on the 3 rows at f20; stamp "0 emails sent" (green, rot −4°) at f150 at card centre-right.
- Sage: hidden.
- SFX: l3_card_whoosh f0; f1_stamp_ink + f1_chime at f150.

**S03 · 0:16.5–0:30.0 · beat 2 (split screen)**
- Visual: card splits into two half cards (each w 820 h 600, y 260; left x 120, right x 980) sliding in from left/right over 12 f, a 6° tilt settling to 0.
  - Left: B01 `d05f81dd` 18.0–26.8 s (answer "I can't see your calendar…"), zoom 2.0× on the answer text. Label above: "plain Claude" (gray card).
  - Right: B14 `4154cb28` 8.0–15.6 s (answer "three quick things tonight"), zoom 2.0×. Label above: "my chief of staff" (mint card).
- Overlays: ScribbleCircle red on "I can't see your calendar" at f90; mint on "Reply to Sam" at f210.
- Sage: hidden.
- SFX: l3_cardboard_thud at f12 (both land); f1_marker_scribble f90, f210.

**S04 · 0:30.0–0:45.0 · beat 3 (title + prerequisites)**
- Visual: full paper frame, no footage. Sage full presenter left. Right side: title "Build your AI chief of staff" (Archivo 900 84 px, "chief of staff" in Newsreader italic red) types on word by word f10–40. Below: 3 icon cards (folder, envelope, calendar) pop f50/58/66. Then 3 prerequisite chips "Claude Pro" "Claude desktop app" "Gmail + Google Calendar" pop on the words (f≈ word times). Bottom line "No code · ~20 min to set up" at the word "ten".
- Sage: full presenter, enters f0.
- SFX: l3n_card_whoosh f0 (Sage in); l3_paper_pop on each card/chip (6×); f1_card_slide on the title.

### Chapter 2 · One folder, three files (chip gold)

**S05 · 0:45.0–1:06.0 · beat 4 (system map)**
- Visual: Sage full presenter. Right side becomes the **system map** (built once, reused at every chapter start):
  - f0 empty folder card "MapleInk" (centre right).
  - On "Three files": 3 file cards fly from the folder and fan out above it (business-instructions / writing-style / STATUS), each 10 f apart.
  - On "A rules file": CLAUDE.md card slams on top of the folder (stamp motion).
  - On "Gmail, Calendar": two plug icons snap to the left of the folder with ink cords.
  - On "three skills": 3 skill cards (/daily-brief /draft-replies /weekly-review) slide in to the right.
  - On "That's it": clock card "weekdays 7:49" at the top, then the whole map does one 1.04 scale pulse.
  - At shot end everything greys to 35% except the 3 file cards (= this chapter).
- SFX: l3_paper_pop per file card (3); f1_stamp_ink CLAUDE.md; click ×2 for plugs; f1_card_slide skills; tick clock; f1_chime on the pulse.

**S06 · 1:06.0–1:16.0 · beat 5 (demo business)**
- Visual: Sage moves to corner bubble (18 f). A label card centre: "Demo business: **Maple & Ink**" + small line "Alex · printable planners + design work". Behind it, the B02a frame at 0.0 s (prompt with notes), blurred 12 px, fading to sharp at f240.
- SFX: l3n_card_whoosh (Sage to corner); l3_paper_pop card in.

**S07 · 1:16.0–1:38.0 · beat 6**
- Source: B02a `2583a53d`: 0.5–3.5 s 1× (prompt + notes visible) → 3.5–26.0 s at 6× (thinking) → 26.0–44.0 s 1× (summary).
- Camera: f0 1.8× on the prompt box (the notes). f90 (Enter) back to 1.2×. During 6× stretch: 1.0×. At summary: 1.9× on "Some things I added or worked out".
- Overlays: highlight box on the pasted notes f15–f85 with label "my messy notes" (gold); click ripple + Enter at f90; speed chip "⏩ 6×" during thinking; pins on "Priya's invoice: 13 days overdue" and "Etsy restock: Thursday" when summary lands.
- Blur: device-name row in the right panel (all Claude clips, blur #1).
- Sage: corner bubble during prompt + thinking; out when the summary lands.
- SFX: f1_keycap at Enter; slide (soft) when speed chip shows; l3_card_whoosh on the summary zoom; tick ×2 pins.

**S08 · 1:38.0–1:52.0 · beat 7**
- Source: B02b `67ac180a` 5.5–23.0 s at 1.25× (file scroll).
- Camera: crop to the editor content only (hides the tab row, blur #8), 1.5×, follows the scroll.
- Overlays: highlight boxes in turn on "WHAT I SELL", "THIS QUARTER'S GOALS", the rule line with "Never send"; ScribbleCircle red on "13 days" if visible.
- Sage: hidden.
- SFX: l3_paper_pop per highlight (3); f1_marker_scribble.

**S09 · 1:52.0–2:16.0 · beat 8**
- Source: B03 `be9b9a06` 0.5–2.5 s 1× → 2.5–23.0 s 6× → 23.0–30.0 s 1× (Claude's style summary) → 33.0–53.7 s 1.4× (writing-style.txt).
- Camera: 1.8× prompt + pasted emails; 1.0× thinking; 2.0× on the bullet list (Short / Openings / Tone / Ending / Sign-off); file: content crop 1.5×.
- Overlays: on the 3 pasted emails, numbered pins 1-2-3; on summary, highlight "Hi for clients and Hey for suppliers"; on file, ScribbleCircle mint on the Sign-off rule ("Just 'Alex'"). Label card at end: "every draft follows this file".
- Sage: corner during prompt/thinking; hidden for summary + file.
- SFX: tick ×3 pins; f1_keycap Enter; slide (speed chip); l3_paper_pop highlight; f1_marker_scribble; l3_paper_pop label.

**S10 · 2:16.0–2:41.0 · beat 9**
- Source: B04 `36708f24` 0.5–2.0 s 1× → 2.0–20.0 s 6× → 20.0–30.0 s 1× (Claude's summary) → 35.0–47.8 s 1.2× (STATUS.md).
- Camera: prompt 1.8×; summary 1.8× on "Sam: the file suggests…"; file 1.5× content crop, pan down.
- Overlays: highlight in turn on **Today**, **Overdue**, **Waiting on**, **Log** headers (each 1.5 s); pin on the Sam suggestion with label "it decided this"; label card "the memory of the system" at the Log.
- Sage: hidden (corner only during the 6× part).
- SFX: f1_keycap; slide; l3_paper_pop ×4; tick; l3_paper_pop label.

**S11 · 2:41.0–3:02.0 · beat 10**
- Source: B05 `7103879d` 0.5–2.5 s 1× → 2.5–14.0 s 5× → 14.0–20.7 s 1×.
- Camera: 1.8× prompt; 2.0× on "I saved your instructions as CLAUDE.md…" and its 3 bullets.
- Overlays: highlight on the email rule bullet; mini system map in the top-right corner of the card (280 px) where the CLAUDE.md card lights up (from grey to full) at the save line.
- Sage: corner.
- SFX: f1_keycap; slide; f1_stamp_ink (CLAUDE.md lights up); l3_paper_pop highlight.

**S12 · 3:02.0–3:07.0 · beat 11 (rehook)**
- Visual: card slides out right; Sage full presenter centre-left; big label right: "Now: your **inbox**." (inbox word in red italic), an envelope icon that shakes twice (±4°).
- SFX: l3n_card_whoosh; f1_card_slide; l3_wood_block ×2 on the shake.

### Chapter 3 · Connect Gmail and Calendar safely (chip blue)

**S13 · 3:07.0–3:21.0 · beat 12**
- Opening 20 f: system map recall (full frame, 0.6 s): everything grey except the two plugs, which light up. Then cut to footage.
- Source: calendar `8305dbd8` 0.0–19.5 s at 0.75× (only the parts with no event popup open, plus the Jordan popup 2 s).
- Camera: 1.6× on Wed–Fri columns.
- Overlays: pins 1-4 on: focus block (Wed), Jordan call (Wed 15:00), Etsy deadline (Thu), Pinewood (Fri), each on its spoken word, labels "focus" "Jordan" "restock" "printer".
- Sage: hidden.
- SFX: f1_card_slide + tick (map recall); tick ×4 pins.

**S14 · 3:21.0–3:34.0 · beat 13**
- Source: inbox `6f75bc03` 0.0–6.6 s, held on last frame (freeze) to fill.
- Camera: 1.7× on the 6 rows.
- Overlays: pins on Jordan, Hannah, Dana, Sam on their words; PaperCraft row dimmed to 40% with a gray "noise" tag at "newsletter nobody needs".
- Sage: hidden.
- SFX: tick ×4; l3n_paper_drop on the noise tag.

**S15 · 3:34.0–3:47.0 · beat 14**
- Source: Gmail connect `f3824dcc` 0.0–21.0 s at 2× (+ menu → Plugins → search → Gmail page → Connect), then connected `42bf0a96` 0.0–3.0 s 1×, then calendar connected `5186c16a` 0.0–2.0 s.
- **Blur #5, #6:** + menu list blurred except the Plugins row; "Your plugins" list blurred (Composio, Semrush, Buffer, Claude in Chrome rows); search box and Gmail result sharp.
- Camera: follows the cursor at 1.4×; 2.0× on "Connected" (Gmail) then on the green "Connected to Google Calendar" toast.
- Overlays: click ripples on each click; ✓ ticks on Gmail and Calendar connected.
- Sage: corner.
- SFX: click per click (4); slide (2× chip); f1_confirm_click ×2 on ticks.

**S16 · 3:47.0–4:02.0 · beat 15**
- Source: calendar question `d5e60b00` 0.5–2.5 s 1× → 2.5–38.0 s 8× → 38.0–50.5 s 1×.
- Camera: 1.8× prompt; 1.9× on the Wed/Thu/Fri answer; pan to "Some things don't match what you told me".
- Overlays: ✓ ticks next to the 4 events in the answer (matching the 4 pins from S13, same numbers); ScribbleCircle red on "don't match".
- Sage: hidden.
- SFX: f1_keycap; slide; f1_confirm_click ×4 (fast, 5 f apart); f1_marker_scribble.

**S17 · 4:02.0–4:27.0 · beat 16 (the lock)**
- Visual: Sage full presenter left; footage card on the right (x 800, y 220, w 1040, h 585).
- Source: lock `5b806a48` 0.0–6.7 s at **0.4×** (= 16.7 s), then freeze on the Send/Reply/Forward area.
- Camera: 2.2× on the rows Forward email / Reply to email / Send email message.
- Overlays: red **BLOCKED** stamps land on Forward, Reply, Send at the words "send", "reply", "forward" (rotated −5°, 0°, +4°); then camera pans to "Create draft email · Needs approval" with a green "✓ drafts, with my OK" label. End: label card "It can't send. Physically." (Newsreader italic).
- SFX: l3n_card_whoosh (layout change); l3_stamp_slam ×3; f1_confirm_click; f1_card_slide label.

### Chapter 4 · Build the three skills (chip mint)

**S18 · 4:27.0–4:42.0 · beat 17**
- Opening 20 f: map recall, the 3 skill cards light up.
- Source: skills `a23d4578` 0.5–3.5 s 1× → 3.5–68.0 s at 8×.
- Camera: 1.9× on the prompt; the three skill names get highlight boxes one by one on their spoken word; 1.0× during 8×.
- Overlays: speed chip "⏩ 8×"; a small progress label "writing 3 skills…" bottom-left of the card.
- Sage: corner.
- SFX: map recall (f1_card_slide + tick); l3_paper_pop ×3 highlights; f1_keycap; slide.

**S19 · 4:42.0–4:50.0 · beat 18**
- Source: skills `a23d4578` 70.0–98.0 s at 3.5× (Skill proposal cards, Save clicks).
- Camera: 2.0× on the /daily-brief card's Save button, pan down to /draft-replies, /weekly-review.
- Overlays: click ripples on each Save; ✓ tick next to each card title.
- Sage: hidden.
- SFX: click ×3; f1_confirm_click ×3.

**S20 · 4:50.0–5:08.0 · beat 19**
- Source: skill-show `98ead428` 0.0–3.0 s 1× (folder with zips) → 6.0–27.4 s 1.2× (SKILL.md scroll).
- Camera: folder 1.6× with pins on the 3 zips; SKILL.md content crop 1.6×, pans down.
- Overlays: pins on 3 zips (label "shareable"); highlight boxes on "1. Read the folder", "2. Gather", "4. Reply in this format", "Rules" (never send line gets a red underline).
- Sage: hidden.
- SFX: tick ×3; l3_paper_pop ×4.

### Chapter 5 · Run it: brief and drafts (chip orange)

**S21 · 5:08.0–5:18.0 · beat 20**
- Opening 20 f: map recall, the whole map lights up (everything on) + f1_chime.
- Source: brief `13019c8e` **3.5 s** (after Allow, blur #2 by cut)–50.0 s at 5×.
- Camera: 2.0× on "Run my daily brief." then pan to the right panel "Used in this session: Skills · daily-brief" (device-name row blurred).
- Overlays: highlight on "daily-brief" in the panel, label "loads the skill by itself".
- Sage: corner.
- SFX: f1_chime (map); f1_keycap; slide; l3_paper_pop.

**S22 · 5:18.0–5:39.0 · beat 21**
- Source: brief `13019c8e` 55.0–73.7 s, 1× with freezes on each section.
- **Blur #3** on the Heads-up bullet with the email address.
- Camera: 1.8× and walks: TOP 3 (2.5 s) → TODAY/TOMORROW (2 s) → NEEDS YOU (2.5 s) → OVERDUE (2.5 s) → HEADS UP (3 s).
- Overlays: section label chips on the left edge as each is reached; ScribbleCircle on "13 days late"; ScribbleCircle orange on the Thursday-clash bullet + label "I'd have missed this".
- Sage: hidden.
- SFX: l3n_card_whoosh per pan (soft, 4); f1_marker_scribble ×2; l3_paper_pop label.

**S23 · 5:39.0–6:07.0 · beat 22**
- Source: drafts `acc1e908` 0.5–2.5 s 1× → 2.5–45.0 s 6× (incl. one approval click shown at 1×, if visible in the clip) → 45.0–60.0 s 1× ("DRAFTS READY (3)" block) → 60.0–67.8 s 1× (Gmail Drafts).
- **Blur #4** on the "Check the address" bullet.
- Camera: 2.0× on DRAFTS READY; pan Jordan → Sam → Hannah; [CHECK] markers get gold highlight pulses; then Gmail Drafts 1.9× on the 3 rows.
- Overlays: gold highlight on each [CHECK]; label "only you decide these"; grey "skipped: no question asked" tag on the Dana/Priya line; final counter stamp "3 drafts · 0 sent".
- Sage: corner only during the 6× part.
- SFX: f1_keycap; slide; click (approval); l3_paper_pop ×3 [CHECK]; f1_stamp_ink + f1_chime on the counter.

### Chapter 6 · Put it on autopilot (chip green)

**S24 · 6:07.0–6:18.0 · beat 23**
- Source: schedule `4ef3fe1e` 0.5–2.5 s 1× → 2.5–29.0 s 7× → 29.0–33.0 s 1× (task card).
- Camera: 1.8× prompt; 2.2× on the task card "Maple & Ink daily brief · Every weekday at 7:49".
- Overlays: ScribbleCircle mint on "7:49"; the map's clock card lights up (mini map, top-right).
- Sage: corner.
- SFX: f1_keycap; slide; f1_marker_scribble; tick.

**S25 · 6:18.0–6:33.0 · beat 24 (catches)**
- Visual: Sage full presenter; right: two warning cards (gold, ⚠ icon) pop on their sentences: "Laptop awake + Claude app open at 7:49" and "Open the task once: allow the folder". Behind them the schedule clip 33.0–40.4 s, blurred 10 px, dimmed.
- SFX: l3n_card_whoosh; l3_paper_pop ×2.

### Chapter 7 · Weekly review and the before/after (chip red)

**S26 · 6:33.0–6:44.0 · beat 25 · cuttable**
- Source: weekly `7bfe96a6` 0.5–2.5 s 1× → 2.5–66.0 s 10× → 66.0–76.5 s 1×.
- Camera: 1.9× on MONEY then NEXT WEEK TOP 3.
- Overlays: pin "Owed: $1,230" with label "it added this up"; pins 1-2-3 on next week's top 3.
- Sage: hidden.
- SFX: f1_keycap; slide; tick ×4.

**S27 · 6:44.0–6:59.0 · beat 26 (before/after)**
- Same split-screen layout as S03, but both sides now play from their prompt: left B01 `d05f81dd` 4.0–26.8 s at 2×, right B14 `4154cb28` 0.0–15.6 s 1×. Labels "before" (grey) / "after" (mint).
- End: mint highlight around the whole right answer, left side dims to 50%.
- SFX: l3_cardboard_thud; f1_chime at the highlight.

**S28 · 6:59.0–7:16.0 · beat 27 (outro)**
- Visual: Sage full presenter; right: the system map fully lit, then it shrinks up and 3 cards appear under it: "Everything I typed → description", "3 skills → description", "Ready-made: The Exact Lab". Last 2 s: title from S04 returns small, Sage waves (P6 pose if available, else nod).
- SFX: f1_card_slide; l3_paper_pop ×3; f1_chime on the final title.

**S29 · 7:16.0–7:19.0 · end card (YouTube end screen space)**
- Paper frame, empty right half for YouTube's end-screen elements; Sage idle left. No sound.

---

## C. Build order (for usage)
1. Style frames first (4 stills: S03 split, S05 map, S17 lock, S22 brief) → you approve the look.
2. Voice: 27 lines (Sonnet agent, same pipeline as the Reels), forced alignment → word timings lock every TC above.
3. Footage prep (agent): convert, cut segments and speed them per the source column, OCR blur sweep.
4. Composition (main model) → render → frame sheets every 2 s + SFX pass (agent) → full QA → you.
