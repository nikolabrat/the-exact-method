#!/usr/bin/env bash
set -e
P=/home/claude/the-exact-method/workspace/remotion/public/i1v
cd /home/claude/the-exact-method/workspace/reels/i1
for p in ig tt; do
  T=$(python3 -I -c "import json;print(json.load(open('/home/claude/the-exact-method/workspace/remotion/src/i1timing_$p.json'))['total']/30)")
  N=$(python3 -I -c "print(round($T*48000))")
  ffmpeg -nostdin -y -loglevel error -i out/i1_${p}_sfx_mix_mix.wav -af "acompressor=threshold=0.05:ratio=4:attack=5:release=100:makeup=3,loudnorm=I=-14:TP=-1.5:LRA=7:linear=true,aresample=48000,apad=pad_dur=2,atrim=end_sample=$N,asetpts=N/SR/TB" -ar 48000 -ac 2 $P/final_$p.wav
  echo $p $T $(ffprobe -v error -show_entries format=duration -of csv=p=0 $P/final_$p.wav) $(ffmpeg -nostdin -hide_banner -i $P/final_$p.wav -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|Peak:" | tr -s ' ' | tr "\n" " ")
done
