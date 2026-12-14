# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.10s |
| sync | 10.0 | 44/44 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 8.0 | 8.9 weighted events per 10 s, longest silence 2.3 s; 13 runs of typing/ticks count once (64 sounds) |
| variety | 8.7 | 39 source recordings, 39 families in 47 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 14.2 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -1.6 dBTP |
| loudness | 10.0 | final -16.7 LUFS (the author's own balance is kept) |
| audibility | 9.5 | 5 of 144 sounds sit more than 30 dB under the film's own sound in the mix (median -14 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 146 sounds lose more than 6 dB |

**PASS**: lowest axis 8.0 (every axis must reach 8; a new film needs at least 3 rounds)

Nothing blocks showing it. If there is time, the cheapest polish:
1. pacing: two foley sounds 100 ms apart at 0.67s smear
2. pacing: two foley sounds 33 ms apart at 3.70s smear

Listen to these 3 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.10s  'laser beam 1': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   33.70s  'model: haiku glows + scr': pitched +7 st (its character changes); also '' at 33.10s: the busiest two seconds (23 sounds). Listen for: is it still the same kind of sound? / is every sound still distinct, or does it turn to mud?
  3.   41.37s  'log pile falls': the highest peak of the film (-4 dBFS before the master). Listen for: is it big without hurting on headphones, and does the music under it pump?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).
