# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.03s |
| sync | 10.0 | 54/54 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 8.0 | 8.6 weighted events per 10 s, longest silence 3.4 s; 7 runs of typing/ticks count once (43 sounds) |
| variety | 8.4 | 37 source recordings, 36 families in 45 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 17.4 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -2.2 dBTP |
| loudness | 7.0 | final -17.4 LUFS (the author's own balance is kept) |
| audibility | 8.5 | 12 of 111 sounds sit more than 30 dB under the film's own sound in the mix (median -20 dB, after the ducking) |
| speech | 8.5 | 1 sound(s) in 1 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 112 sounds lose more than 6 dB |

**FIX**: lowest axis 7.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. hierarchy: 'red burst' at 4.73s is 12 dB quieter (perceived level) than the other foley sounds: a thin recording, pick a fuller one (search.py --role foley --sheet) or raise it
2. speech: 1 sound(s) around 56.27s ('DM card lands' -0.2 dB vs the voice); lower them, shorten them, move into a pause (--voice-depth deep ducks by about 24 dB in speech: check the LUFS of *_sfx_ducked.wav before you use it)
3. pacing: two foley sounds 100 ms apart at 0.80s smear

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'hook tile pop': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    4.73s  'red burst': sits 11 dB under its plan (a very quiet recording lifted to the +18 dB cap); the quietest by perceived loudness among the sounds that are not ticks. Listen for: is it big enough for its picture? / can it be heard at all?
  3.   11.77s  'conversation card': the highest peak of the film (-10 dBFS before the master); also 'question pill 6' at 10.40s: pitched +5 st (its character changes). Listen for: is it big without hurting on headphones, and does the music under it pump? / is it still the same kind of sound?
  4.   38.20s  'F keycap': a quiet recording lifted by 18 dB. Listen for: does its noise floor come up with it (hiss)?
  5.   56.27s  'DM card lands': 1 sound(s) on top of the voice, -0.2 dB against it. Listen for: is every word still understood?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).