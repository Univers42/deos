#!/bin/sh
# Phone set of the signature sequence, queued behind the machine-wide Blender lock (bin/blender-exclusive).
# Resumable: --skip-existing keeps frames already written.
set -u
cd "$(dirname "$0")/.."
mkdir -p raw/seq-tall
t0=$(date +%s)
../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/verre.py -- \
  --scene flight --variant tall --seq --frames 60 --res 720x1080 --samples 20 --skip-existing --out raw/seq-tall > raw/seq-tall.log 2>&1
echo "seq-tall: exit $? in $(( $(date +%s) - t0 ))s (includes waiting for the lock); frames: $(ls raw/seq-tall/*.png 2>/dev/null | wc -l)"
