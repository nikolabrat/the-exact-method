# V-4 real runs (2 Dec 2026, claude.ai incognito, Opus 5.5 Medium, no memory)

## Run A: vague prompt
Prompt: "Make me a 15-second animated promo video for my candle shop Ember & Oak, as one HTML file."
Output: claude-promo.html (unedited). Frames: frames/sheet.jpg (t = 0.5 … 14.9 s, rendered headless).

Counted against the Video Brief section 13 banned list (honest, code + frames):
- #1 drop shadow on a box: YES (`.base` box-shadow 0 8px 18px)
- #2 glows / round gradients / dark frame edges / coloured world bg: YES (`.glow`, `#ambient` radial gradients, `#vignette`, #0b0705 bg) — dominant look in every frame
- #8 constant-speed movement: YES (`scale(1+.05*t/D)` linear push-in for all 15 s); overshoot: back() on the flame (not a UI element, so not counted)
- #4 slide-like screen: borderline (text panels are static slides with only embers moving); NOT counted
- #3 #5 #6 #7 #9 #10 #11: NO. #12 #13: n/a (no audio)
Result: 3 clear items of 11 applicable. So the claim is NOT "it broke all 13". Claim allowed: "a plain ask gets the default look: glow, dark edges, a shadow, a constant zoom".

## Run B: same prompt + the 13-item list pasted (section 13, p15, verbatim)
Output: claude-promo-list.html (unedited; Google Fonts blocked offline so fallback serif in frames). Frames: frames_list/sheet.jpg.
- #1: no box shadows; only the button has depth (allowed by the item's own wording)
- #2: flat paper background, no glow, no vignette, no gradient
- #4: something moves in every scene (pour, match, label scents roll)
- #8: camera push is eased (sine), no overshoot
- One CTA button. No text parked at the top. No flashes or cuts.
Result: the 3 items Run A showed are gone; no other item appears. Claude itself said it "left out sound and voiceover entirely".
Placeholders: Claude flagged its own copy/scents/URL as made up in both runs.

## Run C: vague prompt + "Make it look professional." (the hook's exact words)
Output: claude-promo-pro.html (unedited). Frames: frames_pro/sheet.jpg (clock stepped at 30 fps, headless).
- #2: YES, the whole look: radial "world" background (#24150d→#060403), warm glow + halo + bloom on the flame, 20 bokeh circles, text-shadow glow on the logo, vignette
- #8: YES, `scale(1 + t*.0035)` linear zoom for all 15 s
- #9: arguable (film-grain overlay faking a look); NOT claimed
- #1: no (only a blurred shadow under the jar, not a box). #6: fade from/to black at start/end only, not between shots: not claimed
Spoken claim allowed: "glows, dark edges and a zoom at one speed". Run B (list pasted) has none of these.
