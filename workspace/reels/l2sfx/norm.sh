#!/usr/bin/env bash
# final audio: sfx+voice mix -> light compression + loudnorm to -14 LUFS (TP < -1 dB), stereo, exactly the video length
set -e
P=/home/claude/the-exact-method/workspace/remotion/public/l2v
for p in ig tt; do
  T=$(python3 -I -c "import json;print(json.load(open('/home/claude/the-exact-method/workspace/remotion/src/l2timing_$p.json'))['total']/30)")
  ffmpeg -nostdin -y -loglevel error -i out/l2_${p}_sfx_mix.wav -af "acompressor=threshold=0.05:ratio=4:attack=5:release=100:makeup=3,loudnorm=I=-14:TP=-1.5:LRA=7:linear=true,apad=pad_dur=3,atrim=0:$T,asetpts=N/SR/TB" -ar 48000 -ac 2 $P/final_$p.wav
  echo $p $(ffmpeg -nostdin -hide_banner -i $P/final_$p.wav -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|Peak:" | tr -s ' ' | tr "\n" " ")
done
