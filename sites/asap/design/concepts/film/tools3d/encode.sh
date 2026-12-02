#!/bin/sh
# usage: encode.sh <shots…>   bl/work/shots/<shot>/f%04d.png -> concepts/film/media/o-<shot>.mp4 (1080p, 25 fps, all-intra).
# A shot rendered every 2nd or 4th frame is brought to 25 fps by blending neighbours (ffmpeg framerate filter). s1 and s2 use the
# re-lit renders (s1n, s2n) when those are complete.
S=/tmp/claude-101889/-sgoinfre-students-dlesieur-prismatica/347f4dc9-eed2-4e5f-9fc7-e7d45b48628f/scratchpad/film
F=/sgoinfre/students/dlesieur/deos/sites/asap/design/concepts/film
n_of() { case $1 in s1) echo 82;; s2) echo 78;; s3) echo 95;; s4) echo 142;; s6) echo 80;; s7) echo 102;; s9) echo 90;; *) echo 1;; esac; }
have() { d=$1; st=$2; n=$3; i=0; c=0; while [ $i -lt $n ]; do [ -s $d/$(printf 'f%04d.png' $i) ] || { echo $c; return; }; c=$((c+1)); i=$((i+st)); done; echo $c; }   # frames in a row from 0 at that step
for shot in "$@"; do
  n=$(n_of $shot); src=$S/bl/work/shots/$shot
  if [ $n = 1 ]; then docker run --rm -v $src:/i:ro -v $F/media:/o asap-tools:1 sh -c "convert /i/f0000.png -filter Lanczos -resize 1920x1080 -quality 92 /o/o-$shot.jpg; chmod a+rw /o/o-$shot.jpg"; echo "$shot still"; continue; fi
  best=; bstep=1; bcount=0; bcover=0
  for d in ${src}n $src; do [ -d $d ] || continue; for st in 1 2 4; do c=$(have $d $st $n); cover=$((c*st)); [ $cover -ge $n ] && cover=$n
    if [ $cover -gt $bcover ]; then best=$d; bstep=$st; bcount=$c; bcover=$cover; fi; done; [ $bcover -ge $n ] && break; done
  [ -n "$best" ] || { echo "$shot: no frames"; continue; }
  tmp=$S/bl/work/seq-$shot; rm -rf $tmp; mkdir -p $tmp; i=0; while [ $i -lt $bcount ]; do cp $best/$(printf 'f%04d.png' $((i*bstep))) $tmp/$(printf 'f%04d.png' $i); i=$((i+1)); done
  if [ $bstep = 1 ]; then vf="scale=1920:1080:flags=lanczos"; else vf="framerate=fps=25:interp_start=0:interp_end=255:scene=100,scale=1920:1080:flags=lanczos"; fi
  docker run --rm -v $tmp:/i:ro -v $F/media:/o asap-tools:1 sh -c "ffmpeg -v error -y -framerate 25/$bstep -i /i/f%04d.png -vf $vf,tpad=stop_mode=clone:stop_duration=6 -frames:v $((n+2)) -r 25 -c:v libx264 -g 1 -crf 15 -preset fast -pix_fmt yuv420p -movflags +faststart /o/o-$shot.mp4; chmod a+rw /o/o-$shot.mp4"
  echo "$shot: $(basename $best) step $bstep, $bcount frames rendered, covers $bcover/$n"; rm -rf $tmp
done
