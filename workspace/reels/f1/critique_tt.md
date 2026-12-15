# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.03s |
| sync | 10.0 | 47/47 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 8.0 | 7.5 weighted events per 10 s, longest silence 3.4 s; 12 runs of typing/ticks count once (60 sounds) |
| variety | 8.3 | 28 source recordings, 27 families in 34 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 14.3 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -1.7 dBTP |
| loudness | 10.0 | final -16.5 LUFS (the author's own balance is kept) |
| audibility | 9.3 | 6 of 114 sounds sit more than 30 dB under the film's own sound in the mix (median -20 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.0 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 115 sounds lose more than 6 dB |

**PASS**: lowest axis 8.0 (every axis must reach 8; a new film needs at least 3 rounds)

Nothing blocks showing it. If there is time, the cheapest polish:
1. hierarchy: 'Sonnet coin clink' at 25.80s is 9 dB quieter (perceived level) than the other foley sounds: a thin recording, pick a fuller one (search.py --role foley --sheet) or raise it
2. pacing: two ui sounds 100 ms apart at 0.10s smear

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'hook dial pop': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   26.87s  the busiest two seconds (21 sounds); also 'Sonnet coin clink' at 25.80s: the quietest by perceived loudness among the sounds that are not ticks. Listen for: is every sound still distinct, or does it turn to mud? / can it be heard at all?
  3.   29.87s  'Shift+Tab keycap': a quiet recording lifted by 18 dB; the highest peak of the film (-10 dBFS before the master). Listen for: does its noise floor come up with it (hiss)? / is it big without hurting on headphones, and does the music under it pump?
  4.   33.70s  'Approved button': sits 11 dB under its plan (a very quiet recording lifted to the +18 dB cap). Listen for: is it big enough for its picture?
  5.   42.20s  'green burst sparkle': pitched +7 st (its character changes). Listen for: is it still the same kind of sound?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).