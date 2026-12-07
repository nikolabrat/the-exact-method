# V-6 QA (7 Dec)
Files: workspace/remotion/out/V6-ig.mp4 (1390 f, 46.33 s), V6-tt.mp4 (1391 f), V6-cover.jpg. 1080x1920, 30 fps.
Audio: -14.0 LUFS, true peak -1.2 dBFS (both). Stereo SFX mix (mono downmix loses 3 dB). 171 SFX cues.
Checks done: frame sheet every 12 f (/home/claude/v6qa/sheet_ig.jpg), pop-scan, loop seam (first vs last frame ~ codec noise), overlaps/clipping, caption vs speech, beats within +-3 f, no flat stretch >= 2.5 s.
Fixed: wordmark clipped + frame-1 pop; hidden bubble tag; comment box over frame grid; style-cover cuts and Sage pose pops (4 f crossfades); flat moments (render command, red circles, green checks, playhead, 12/12 pill); scribble drawn on frame 0; 276K badge moved off Sage/phone edge.
Open: real-sfx critique low on sync/pacing/variety/speech/low_end (dense sheet, limited library), audibility 9.6. TT version only lightly checked. Surprised pose = s-shrug/s-sigh stand-in. "276K VIEWS" badge from repo notes. Nothing committed.
Round 2 (coordinator QA): removed false "REELS MADE 3" counter (label now plain "ai-video"); captions swap instantly (no crossfade); CTA panel + DM reply card from f1260, larger; objection-1 phone 1.25x centred, slides left when the skill card arrives; 276K badge kept (verified). Re-rendered IG+TT+cover, -14.0 LUFS / -1.2 dBFS.
