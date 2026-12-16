# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.03s |
| sync | 9.8 | 36/37 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 8.0 | 6.5 weighted events per 10 s, longest silence 4.6 s; 1 runs of typing/ticks count once (7 sounds) |
| variety | 9.3 | 34 source recordings, 33 families in 39 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.3 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -1.7 dBTP |
| loudness | 10.0 | final -16.2 LUFS (the author's own balance is kept) |
| audibility | 9.5 | 2 of 61 sounds sit more than 30 dB under the film's own sound in the mix (median -21 dB, after the ducking) |
| speech | 8.5 | 1 sound(s) in 1 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.2 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 62 sounds lose more than 6 dB |

**PASS**: lowest axis 8.0 (every axis must reach 8; a new film needs at least 3 rounds)

Nothing blocks showing it. If there is time, the cheapest polish:
1. hierarchy: 'step 4 burst' at 32.57s is 14 dB quieter (perceived level) than the other foley sounds: a thin recording, pick a fuller one (search.py --role foley --sheet) or raise it
2. sync: 'rail step 3' at 25.37s peaks -36 ms from the moment

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'hook headline pop': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   25.37s  'rail step 3': its peak sits -36 ms from the moment; also 'card swap 8' at 25.37s: a quiet recording lifted by 18 dB. Listen for: does it feel early or late against the picture? / does its noise floor come up with it (hiss)?
  3.   32.57s  'step 4 burst': sits 13 dB under its plan (a very quiet recording lifted to the +18 dB cap); the quietest by perceived loudness among the sounds that are not ticks. Listen for: is it big enough for its picture? / can it be heard at all?
  4.   35.53s  'card swap 10': the highest peak of the film (-12 dBFS before the master); also 'rail step 4' at 35.53s: pitched +6 st (its character changes). Listen for: is it big without hurting on headphones, and does the music under it pump? / is it still the same kind of sound?
  5.   55.40s  'setup chime': 1 sound(s) on top of the voice, -1.9 dB against it. Listen for: is every word still understood?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).