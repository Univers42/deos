#!/bin/sh
# flight-backdrop (live-3D "Pale to dark", 2026-11-09): the plate behind the real-time glasses, behind the machine-wide
# Blender lock. Then, from design/: python3 assets/generative/flight_scene.py --out ../site/data/flight-scene.json
# and bin/deos images optimize (ASSET_PLAN, "Signature").
set -u
cd "$(dirname "$0")/.."
t0=$(date +%s)
../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/verre.py -- \
  --scene backdrop --variant wide --res 2048x1024 --samples 36 --out raw/stills/flight-backdrop.png > raw/flight-backdrop.log 2>&1
echo "flight-backdrop: exit $? in $(( $(date +%s) - t0 ))s (includes waiting for the lock)"
