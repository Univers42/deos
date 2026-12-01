#!/bin/sh
# Brand film, step 2: frames (renders/film/ad/f%04d.png, 24 fps) -> the files the concept page loads.
#   hero-film*      clean picture, fades at both ends so it can loop behind live HTML captions
#   asap-film*      the same picture with captions and the end card burned in, for sharing and for the video gallery
# Run after src/ad_card.py:  docker run --rm -v "$PWD/..":/d -w /d/assets asap-tools:1 sh src/ad_encode.sh [seconds]
set -eu
IN=renders/film/ad/f%04d.png; OUT=../concepts/site/media; D=${1:-20}; mkdir -p "$OUT"
B=raw/fonts/schibsted-700.ttf
FADE="fade=t=in:st=0:d=0.6,fade=t=out:st=$(awk "BEGIN{print $D-0.7}"):d=0.7"
cap() {  # text start end
  echo "drawtext=fontfile=$B:text='$1':fontsize=46:fontcolor=white:x=(w-text_w)/2:y=h-150:shadowcolor=black@0.6:shadowx=0:shadowy=2:alpha='if(lt(t,$2),0,if(lt(t,$2+0.45),(t-$2)/0.45,if(lt(t,$3-0.45),1,if(lt(t,$3),($3-t)/0.45,0))))'"
}
CAPS="$(cap 'Your company runs on many tools.' 0.7 3.8),$(cap 'ASAP connects them.' 4.5 7.7),$(cap 'One place for the everyday.' 8.7 12.4),$(cap 'Built to think in milliseconds.' 13.2 16.6)"
ff() { ffmpeg -hide_banner -loglevel error -y -framerate 24 -i "$IN" "$@"; }
x264="-c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart -an"
vp9="-c:v libvpx-vp9 -b:v 0 -row-mt 1 -pix_fmt yuv420p -an"
ff -t "$D" -vf "$FADE,scale=1600:1000:flags=lanczos" $x264 -crf 22 "$OUT/hero-film.mp4"
ff -t "$D" -vf "$FADE,scale=960:600:flags=lanczos"  $x264 -crf 23 "$OUT/hero-film-960.mp4"
ff -t "$D" -vf "$FADE,scale=1600:1000:flags=lanczos" $vp9 -crf 34 "$OUT/hero-film.webm"
ff -t "$D" -vf "$FADE,scale=960:600:flags=lanczos"  $vp9 -crf 35 "$OUT/hero-film-960.webm"
# captions, then the footage dims and the end card comes up over it
E0=$(awk "BEGIN{print $D-3.0}")
ffmpeg -hide_banner -loglevel error -y -framerate 24 -i "$IN" -loop 1 -framerate 24 -i renders/film/endcard.png -f lavfi -i "color=black:s=1280x800:r=24" -filter_complex \
  "[2:v]format=rgba,colorchannelmixer=aa=0.86,fade=t=in:st=$E0:d=0.9:alpha=1[dim];[1:v]format=rgba,fade=t=in:st=$(awk "BEGIN{print $E0+0.5}"):d=0.8:alpha=1[card];[0:v]$CAPS[v];[v][dim]overlay=shortest=1[v2];[v2][card]overlay=shortest=1,fade=t=in:st=0:d=0.6,fade=t=out:st=$(awk "BEGIN{print $D-0.5}"):d=0.5,split[a][b]" \
  -map "[a]" -t "$D" $x264 -crf 21 "$OUT/asap-film.mp4" -map "[b]" -t "$D" $vp9 -crf 33 "$OUT/asap-film.webm"
ls -la "$OUT"
