#!/bin/sh
# VERRE final renders: sequential (8 cores, 6 GB RAM, no GPU), niced, resumable.
# Outputs go to ../raw (gitignored, reproducible). Each line logs its exit code and wall time.
set -u
cd "$(dirname "$0")/.."
B="nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/verre.py --"
mkdir -p raw/stills raw/seq-wide raw/seq-tall
run() { name=$1; shift; t0=$(date +%s); $B "$@" > "raw/$name.log" 2>&1; echo "$name: exit $? in $(( $(date +%s) - t0 ))s"; }
blender -b --factory-startup --python-exit-code 1 -P blender/verre.py -- --facts facts.json > /dev/null 2>&1 && echo "facts.json written"
[ -f raw/stills/counter-wide.png ] || run counter-wide --scene counter --variant wide --res 1920x1200 --samples 64 --out raw/stills/counter-wide.png
# 1440 px wide portrait: a DPR-2 tablet needs 1536 px × 0.9 = 1382 px
[ -f raw/stills/counter-tall.png ] || run counter-tall --scene counter --variant tall --res 1440x2160 --samples 64 --out raw/stills/counter-tall.png
[ -f raw/stills/window-wide.png ] || run window-wide --scene window --variant wide --res 1920x1200 --samples 64 --out raw/stills/window-wide.png
[ -f raw/stills/window-tall.png ] || run window-tall --scene window --variant tall --res 1440x2160 --samples 64 --out raw/stills/window-tall.png
# Signature sequence: 60 frames. Desktop full bleed at 1440 × 900 needs ≥ 1296 px (0.9 × 1440); 1600 × 1000 matches the 16:10 stage.
run seq-wide --scene flight --variant wide --seq --frames 60 --res 1600x1000 --samples 20 --skip-existing --out raw/seq-wide
# Phones: a 2:3 portrait plate ≤ 400 CSS px wide at DPR 2 needs ≥ 720 px; 720 × 1080, composed for portrait.
run seq-tall --scene flight --variant tall --seq --frames 60 --res 720x1080 --samples 20 --skip-existing --out raw/seq-tall
echo "frames: wide $(ls raw/seq-wide/*.png 2>/dev/null | wc -l), tall $(ls raw/seq-tall/*.png 2>/dev/null | wc -l)"
# 2026-11-09: from here on every Blender call goes through bin/blender-exclusive (machine-wide lock). The seq-tall
# step above was not started by this script: it was queued separately through the lock (see render-seq-tall.sh).
