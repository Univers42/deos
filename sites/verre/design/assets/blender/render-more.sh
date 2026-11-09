#!/bin/sh
# VERRE follow-up renders, queued behind the machine-wide Blender lock (bin/blender-exclusive): the window-tall
# re-render (first attempt OOM-killed while two Blender jobs shared the RAM) and a low-res test of the edge scene.
set -u
cd "$(dirname "$0")/.."
X="../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/verre.py --"
run() { name=$1; shift; t0=$(date +%s); $X "$@" > "raw/$name.log" 2>&1; echo "$name: exit $? in $(( $(date +%s) - t0 ))s (includes waiting for the lock)"; }
mkdir -p raw/stills raw/test
[ -f raw/stills/window-tall.png ] || run window-tall --scene window --variant tall --res 1440x2160 --samples 64 --out raw/stills/window-tall.png
run edge-test-wide --scene edge --variant wide --res 640x400 --samples 16 --out raw/test/edge-wide.png
run edge-test-tall --scene edge --variant tall --res 400x600 --samples 16 --out raw/test/edge-tall.png
