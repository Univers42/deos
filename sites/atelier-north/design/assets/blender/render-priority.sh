#!/bin/sh
# Round-2 stills in priority order (2026-11-09): the three detail cameras first (the site cannot build without them),
# then the stills whose light changed (chapel blade, study grazing light), then the rest. Same settings as render-all.sh.
set -u
cd "$(dirname "$0")/.."
B="../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/scenes.py --"
mkdir -p raw/stills
one() { # scene variant res samples [extra]
  t0=$(date +%s); $B --scene "$1" --variant "$2" --res "$3" --samples "$4" ${5:-} --out "raw/stills/$1-$2.png" > "raw/stills/$1-$2.log" 2>&1
  echo "still $1 $2: exit $? in $(( $(date +%s) - t0 ))s"
}
for s in pavilion chapel terraces; do one "$s" detail 1440x1800 40; done
one chapel wide 1920x1200 40; one chapel tall 1440x2160 40
one study wide 1920x1200 40; one study tall 1440x2160 40
one pavilion tall 1440x2160 40
one terraces wide 1920x1200 40; one terraces tall 1440x2160 40
