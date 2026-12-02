#!/bin/sh
# usage: assemble3d.sh <tag>   shots -> clips -> timeline frames -> mp4 with sound -> review page files (page3/)
set -e
S=/tmp/claude-101889/-sgoinfre-students-dlesieur-prismatica/347f4dc9-eed2-4e5f-9fc7-e7d45b48628f/scratchpad/film
C=/sgoinfre/students/dlesieur/deos/sites/asap/design/concepts
tag=${1:-v1}
$S/bl/encode.sh s1 s2 s3 s4 s5 s6 s7 s8 s9
cd $C; rm -rf $S/frames3; mkdir -p $S/frames3
for k in 1 2 3 4; do node film/render.mjs $S/frames3 --page film/two-clicks-3d.html --part $k/4 > $S/frames3-$k.log 2>&1 & done; wait
echo "frames: $(ls $S/frames3 | wc -l)"; grep -h "page error" $S/frames3-*.log | sort | uniq -c | head -5 || true
mkdir -p $C/film/out $S/page3
docker run --rm -v $S:/s -v $C/film/out:/o asap-tools:1 sh -c "ffmpeg -v error -y -framerate 25 -i /s/frames3/f%04d.jpg -i /s/mix2.wav -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -shortest -movflags +faststart /o/asap-two-clicks-3d-$tag-1080p.mp4 && \
  ffmpeg -v error -y -i /o/asap-two-clicks-3d-$tag-1080p.mp4 -vf scale=1280:720 -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart /s/page3/two-clicks-3d.mp4 && \
  cd /s/frames3 && i=1; for f in 0050 0125 0212 0307 0365 0450 0612 0745 0830 0900 0987 1237; do convert f\$f.jpg -resize 960x540 -quality 86 /s/page3/b\$(printf %02d \$i).jpg; i=\$((i+1)); done; convert f0745.jpg -resize 1280x720 -quality 88 /s/page3/poster.jpg; \
  montage f0050.jpg f0125.jpg f0212.jpg f0307.jpg f0350.jpg f0365.jpg f0450.jpg f0612.jpg f0710.jpg f0745.jpg f0830.jpg f0900.jpg f0987.jpg f1010.jpg f1237.jpg -tile 3x -geometry 640x360+3+3 -background '#111' /s/sheet3d.jpg; chmod -R a+rwX /s/page3 /s/sheet3d.jpg /o"
python3 $S/mkpage3.py $S
cp $C/film/out/asap-two-clicks-3d-$tag-1080p.mp4 $C/film/release/
ls -la $C/film/out/asap-two-clicks-3d-$tag-1080p.mp4 $S/page3
