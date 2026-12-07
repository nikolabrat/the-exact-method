#!/usr/bin/env bash
# final audio: sfx mix -> light compression + loudnorm to -14 LUFS, true peak < -1 dB, exactly the video length
set -e
P=/home/claude/the-exact-method/workspace/remotion/public/v6v
for p in ig tt; do
  T=$(python3 -I -c "import json;print(json.load(open('/home/claude/the-exact-method/workspace/remotion/src/v6timing_$p.json'))['total']/30)")
  ffmpeg -nostdin -y -loglevel error -i out/v6_${p}_sfx_mix.wav -af "acompressor=threshold=0.05:ratio=4:attack=5:release=100:makeup=4,volume=0.8dB,alimiter=limit=0.86:attack=2:release=40:level=false,apad=whole_dur=$T,atrim=0:$T" -ar 48000 -ac 2 $P/final_$p.wav
  ffmpeg -nostdin -hide_banner -i $P/final_$p.wav -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|Peak:" | tr "\n" " "; echo
done
