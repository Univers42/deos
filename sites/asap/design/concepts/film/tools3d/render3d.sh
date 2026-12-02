#!/bin/sh
# usage: [STEP=2] render3d.sh <stream name> <shots…>   renders each shot's frames at 1280x720 into bl/work/shots/<shot>/ (finished frames are skipped)
S=/tmp/claude-101889/-sgoinfre-students-dlesieur-prismatica/347f4dc9-eed2-4e5f-9fc7-e7d45b48628f/scratchpad/film
D=/sgoinfre/students/dlesieur/deos/sites/asap/design/assets
name=$1; shift
for shot in "$@"; do
  docker run --rm --name asap3d-$name-$shot$SUF -e HOME=/h -v $S/bl/home:/h -v $S/bl/work:/w -v $D/src:/src:ro -v $D/raw/fonts:/fonts:ro asap-tools:1 sh -c "blender -b -t 8 -P /src/office_scene.py -- --shot $shot --step ${STEP:-1} --res 1280x720 --samples 14 --bounces 4 --out /w/shots/$shot$SUF --screen /w/screen-engines.png --font /fonts/schibsted-700.ttf 2>&1 | grep --line-buffered -E '^FRAME|Error|Traceback|line [0-9]+'; chmod -R a+rwX /w/shots" >> $S/bl/render-$name.log 2>&1
  echo "DONE $shot $(ls $S/bl/work/shots/$shot | wc -l) frames" >> $S/bl/render-$name.log
done
