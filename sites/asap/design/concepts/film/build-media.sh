#!/bin/sh
# Builds concepts/film/media for film.html: every clip all-intra (-g 1) so that seeking to any frame is exact and fast.
#   product clips: trimmed from ../motion/media at the in-points chosen for the film (clip time 0 = in-point)
#   journey chapters: encoded from the PNG frames written by render-journey.mjs
# Usage, from sites/asap/design/concepts:  sh film/build-media.sh <journey frames dir, holding j-open/ j-tools/ j-speed/ j-mark/>
set -eu
FR=${1:?journey frames dir}
mkdir -p film/media
run() { docker run --rm -v "$PWD":/c -v "$FR":/fr -w /c asap-tools:1 "$@"; }
intra="-c:v libx264 -preset medium -crf 15 -g 1 -pix_fmt yuv420p -an -movflags +faststart"
# name  in-point(s)  length(s)
for spec in "engines 15.4 6.5" "page 9.0 7" "assistant 1.5 7" "governance 0.0 7" "whiteboard 13.5 7" "calendar 3.5 7"; do
  set -- $spec
  run ffmpeg -v error -y -ss "$2" -i "motion/media/$1.mp4" -t "$3" $intra "film/media/p-$1.mp4"
done
for seg in open tools speed mark; do
  [ -d "$FR/j-$seg" ] || { echo "missing $FR/j-$seg"; continue; }
  run ffmpeg -v error -y -framerate 25 -i "/fr/j-$seg/f%04d.png" $intra "film/media/j-$seg.mp4"
done
ls -la film/media
