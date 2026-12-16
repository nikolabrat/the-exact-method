# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.03s |
| sync | 10.0 | 43/43 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 8.0 | 5.2 weighted events per 10 s, longest silence 3.9 s; 1 runs of typing/ticks count once (7 sounds) |
| variety | 8.1 | 27 source recordings, 27 families in 34 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 12.9 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -1.7 dBTP |
| loudness | 10.0 | final -16.5 LUFS (the author's own balance is kept) |
| audibility | 8.8 | 5 of 58 sounds sit more than 30 dB under the film's own sound in the mix (median -19 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.2 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 59 sounds lose more than 6 dB |

**PASS**: lowest axis 8.0 (every axis must reach 8; a new film needs at least 3 rounds)

Nothing blocks showing it. If there is time, the cheapest polish:
1. hierarchy: 'title 18' at 1:09.43 is 19 dB quieter (perceived level) than the other foley sounds: a thin recording, pick a fuller one (search.py --role foley --sheet) or raise it
2. pacing: two foley sounds 34 ms apart at 0.03s smear

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'hook headline pop': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   39.57s  'rail step 4': pitched +6 st (its character changes). Listen for: is it still the same kind of sound?
  3.   42.37s  'daily brief stamp': the highest peak of the film (-14 dBFS before the master). Listen for: is it big without hurting on headphones, and does the music under it pump?
  4.   45.60s  'card swap 7': a quiet recording lifted by 16 dB. Listen for: does its noise floor come up with it (hiss)?
  5.  1:09.43  'title 18': sits 19 dB under its plan (a very quiet recording lifted to the +18 dB cap); also '' at 1:08.93: the busiest two seconds (8 sounds). Listen for: is it big enough for its picture? / is every sound still distinct, or does it turn to mud?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).