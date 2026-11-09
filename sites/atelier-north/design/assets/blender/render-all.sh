#!/bin/sh
# ATELIER NORTH final renders (sequential: 8 cores, 6 GB RAM, no GPU). Outputs go to ../raw (gitignored, reproducible).
# Round 2 (review-20261109-002226Z-verify): the sequence became a live 3D sun study (no frames; see --export-model);
# the chapel and the study show the sun their captions name; every project gets a second camera (detail).
set -u
cd "$(dirname "$0")/.."
# bin/blender-exclusive: one Blender at a time on this machine (renders are RAM-bound; two at once got a job OOM-killed).
# Every call below is one short job, so other sites' renders interleave between them.
B="../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/scenes.py --"
mkdir -p raw/stills

# The live sun study's model (2026-11-09: it replaces the 72-frame sequence): the pavilion's site cut as JSON, no render.
t0=$(date +%s); $B --scene pavilion --seq --export-model --out ../../public/models/hald.json > raw/hald-model.log 2>&1
echo "model hald.json: exit $? in $(( $(date +%s) - t0 ))s"

# Stills: 64 samples for the home hero, 40 elsewhere (OIDN denoises; the difference is invisible at web sizes).
for s in pavilion chapel terraces study; do
  # The home hero sets its headline in the sky: the pavilion still lifts the frame (lens shift 0.15, horizon level).
  shift=""; spp=40; [ "$s" = pavilion ] && shift="--shift 0.15" && spp=64
  t0=$(date +%s); $B --scene "$s" --variant wide --res 1920x1200 --samples "$spp" $shift --out "raw/stills/$s-wide.png" > "raw/stills/$s-wide.log" 2>&1
  echo "still $s wide: exit $? in $(( $(date +%s) - t0 ))s"
  # 1440 px wide: portrait heroes on DPR-2 tablets need it (a 720 px frame × 2).
  t0=$(date +%s); $B --scene "$s" --variant tall --res 1440x2160 --samples 40 --out "raw/stills/$s-tall.png" > "raw/stills/$s-tall.log" 2>&1
  echo "still $s tall: exit $? in $(( $(date +%s) - t0 ))s"
  # The project page's second image: another camera, never the hero again (4:5, 1440 wide).
  if [ "$s" != study ]; then
    t0=$(date +%s); $B --scene "$s" --variant detail --res 1440x1800 --samples 40 --out "raw/stills/$s-detail.png" > "raw/stills/$s-detail.log" 2>&1
    echo "still $s detail: exit $? in $(( $(date +%s) - t0 ))s"
  fi
done
