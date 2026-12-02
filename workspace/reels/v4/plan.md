# V-4 visual plan (every frame, every sound) · 2 Dec 2026

Prototype of the first 5 s: `workspace/remotion/src/V4F0.tsx` (comp V4F0). Stills: `out/v4f0/h*.png`.
Times below are estimates (Mike ~3 words/s); the build uses ElevenLabs forced alignment.

## Grid (1080x1920, cream paper #E9E5DA, no shadows, no glows: our own Reel must pass the list it teaches)
| Zone | Where | What |
| --- | --- | --- |
| Title | y 236-400, centred | 0-3.8 s: Newsreader italic 80 "Stop typing / “make it look professional”"; after the cut: Archivo 800 62 "13 things that make / a video look AI-made" |
| Screen | x 90-990, y 420-926, 6 px ink outline, r 20 | 0-3.8 s Claude's real Run C video playing; list phase: each item's example; proof: Run C → Run B; CTA: comment box |
| Captions | left, x 30-630, y 950 | max 3 words, ONE line, 56-64 px, white + ink stroke, pink #E8175D box on the spoken word |
| List | x 44, y 1040-1440, 13 rows × 31 px | numbers from frame 0; short labels (≤ 4 words), current item 800 weight, done items 600 |
| Sage | mouth at x 830, top 905, k 1.32, waist-up | hands stay x ≥ 600, below the screen and right of the list |
| Bottom 1440-1920 | — | no key text (IG UI) |

Poses: 0-1.7 s **s-finger** (the reference's raised-hand "stop"); 1.7-3.8 s **s-think**; list phase alternates **s-check / s-finger / s-think** (every ~3 items, 3-frame pop); proof **s-check**; CTA **s-finger**. Banned while the list or captions are on screen: s-present, s-point, s-shrug (their hands reach into the list/caption zone; seen in the prototype).

## 0-3.8 s: never static (something visibly changes about every second)
| Frame | Change on screen | Sound |
| --- | --- | --- |
| 0 | Everything already there: title, Claude's candle ad playing (embers moving, flame flickering), tag "Claude, today: “make it look professional”", 13 empty numbers, Sage s-finger mouth open, caption "**Stop** typing" | none (voice starts f0-3) |
| 0-114 | whole scene eases in 1.00 → 1.035 (ease, never constant speed) | — |
| ~8 / 16 / 31 | caption chunks swap word by word | — |
| ~33-43 | red marker line **draws through "professional"** in the title (I2 change, visible at feed size) | marker swipe |
| ~51 | Sage pose → s-think (pop) | soft cloth |
| ~56-90 | 13 slot lines **draw in, top to bottom** (2-frame stagger): the list is ready to fill | quiet paper riffle (one sound, not 13) |
| ~78-96 | red circle **draws around the glow** on Claude's ad (teases the proof) | marker circle |
| 114 | **Hard cut** (like the reference's angle change): scale 1.06, title → "13 things…", screen → item 1 example, item 1 fills | low soft thump + key click |

## 3.8-~24.5 s: the list fills (13 × ~1.6 s)
Per item: key click as the label lands (like the reference); label slides in 14 px over 6 f; previous item drops to 600 weight; screen crossfades 5 f to the item's example (silent, so we don't do #12 ourselves). Each example moves (loops inside its 1.6 s), labelled "example" unless real.

| # | Label | Spoken | Example on the screen (always moving) |
| --- | --- | --- | --- |
| 1 | Shadows on boxes | Shadows on every box. | 3 feature cards slide up, each with a heavy grey drop shadow |
| 2 | Glows, dark edges | Glows and dark edges. | **REAL** Run C clip, tag "Claude, today" |
| 3 | Icon grids | Icon grids instead of an explanation. | 3×3 icon tiles ("Fast · Secure · Smart") popping in |
| 4 | Nothing moving | A screen where nothing moves. | a slide "Our mission" frozen while a timer counts 00:01 → 00:03 in the corner |
| 5 | Text parked on top | Text parked at the top. | headline stuck at the top, product spinning at the bottom |
| 6 | Flashes, black cuts | Flashes and cuts to black. | film strip sliding past, a black frame between shots marked (no real flashing on our screen) |
| 7 | Glitch transitions | Glitch transitions. | "LAUNCH" with an RGB split that slides (gentle, no strobing) |
| 8 | One-speed zooms | Zooms at one constant speed. | **REAL** Run C clip + speed chip with a flat line |
| 9 | Fake colour filters | Fake colour filters. | one photo, an orange-teal filter wipes across it |
| 10 | Tweet-screenshot reviews | Reviews as tweet screenshots. | a generic post card "@customer · This changed everything" sliding in (labelled example) |
| 11 | Two bright buttons | Two bright buttons in one frame. | "Buy now" + "Start free", both brand colour, pulsing |
| 12 | A whoosh per landing | A whoosh on every landing. | waveform with a spike under each landing tile (3 quick soft whooshes play here only) |
| 13 | Voice cut mid-word | A voice cut mid-word. | waveform sliced through "profess—" (a clipped Mike syllable plays) |

## ~24.5-32 s: proof (rehook)
- "I asked Claude to make a candle ad look professional." → screen = Run C. List items 2 and 8 get red dots.
- "Glows," → red ring around the halo · "dark edges," → red corner brackets · "a zoom at one speed." → speed chip, flat line. One marker sound each.
- "Same ad with the list pasted:" → eased wipe (12 f) to Run B (flat cream, eased moves). Soft whoosh.
- "all three gone." → the 3 tags strike off one after another, green ticks; items 2 and 8 dots turn green. 3 pen ticks.

## ~32-36.5 s: CTA + loop
- Screen = a plain comment box (our design, no Instagram logo): avatar dot, field, "VIDEO" types in letter by letter, send arrow. Line above: "Comment VIDEO · I'll send the list to paste". TikTok: DM box, "DM me VIDEO". 5 key clicks + send pop.
- Spoken: "Comment VIDEO and I'll send you the list to paste." List stays complete (worth saving).
- Last 12 f: list labels fade back to empty numbers, title crossfades back to "Stop typing…" (strike at 0), screen crossfades to Run C at the same clip frame as f0, caption returns to "Stop typing". **Last frame = frame 0, no extra tail.**

## Checks before showing anything
Frame 0 at 360 px wide (title + candle ad readable) · frame sheet every 12 f · hand-overlap check per pose · captions one line · pop-scan · loop seam · −14 LUFS · captions vs speech (forced alignment).
