#!/bin/bash
# Resumable chunked render: 600-frame (10 s) silent chunks, then mux voiceover.
cd "$(dirname "$0")"
TOTAL=8685; STEP=600
for ((s=0; s<TOTAL; s+=STEP)); do
  e=$((s+STEP-1)); ((e>TOTAL-1)) && e=$((TOTAL-1))
  f=$(printf "out/chunks/c%05d.mp4" $s)
  [ -s "$f" ] && continue
  npx remotion render src/index.ts Main "$f.part.mp4" --frames=$s-$e --muted --codec=h264 --crf=16 --image-format=jpeg --jpeg-quality=95 --concurrency=4 --browser-executable=/opt/pw-browsers/chromium --log=error && mv "$f.part.mp4" "$f"
  echo "chunk $s-$e done $(date +%T)"
done
ls out/chunks/c*.mp4 | grep -v part | sed "s|^|file '$PWD/|;s|$|'|" > out/chunks/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/chunks/list.txt -i public/voiceover.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/plane_2k_60fps.mp4 && echo "ALL DONE $(date +%T)"
