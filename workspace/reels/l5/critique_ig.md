# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.03s |
| sync | 9.8 | 40/41 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | not measured (pass --moments) |
| pacing | 7.4 | 9.5 weighted events per 10 s, longest silence 2.1 s; 2 runs of typing/ticks count once (14 sounds) |
| variety | 10.0 | 26 source recordings, 26 families in 27 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 16.2 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -1.8 dBTP |
| loudness | 10.0 | final -16.8 LUFS (the author's own balance is kept) |
| audibility | 8.6 | 5 of 51 sounds sit more than 30 dB under the film's own sound in the mix (median -20 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.0 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 52 sounds lose more than 6 dB |

**FIX**: lowest axis 7.4 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. sync: 'task sticky 2' at 7.90s arrives -90 ms from the moment
2. pacing: 9.5 sounds per 10 s is too busy; drop the weakest
3. pacing: two ui sounds 67 ms apart at 0.20s smear

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'thinking bubble pop': brought 6 dB down to the perceived level of its role; the first sound of the film: the hook. Listen for: a sound brought down that far can get lost: does it still carry its moment? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    7.90s  'task sticky 2': its arrival sits -90 ms from the moment; also 'task sticky 3' at 8.10s: the highest peak of the film (-10 dBFS before the master). Listen for: does it feel early or late against the picture? / is it big without hurting on headphones, and does the music under it pump?
  3.    9.97s  the busiest two seconds (10 sounds). Listen for: is every sound still distinct, or does it turn to mud?
  4.   23.60s  'footstep 1': the quietest by perceived loudness among the sounds that are not ticks. Listen for: can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).