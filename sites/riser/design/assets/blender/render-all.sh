#!/bin/sh
# Every RISER asset in ASSET_PLAN.md, in order: the model, the live HDRI, then each still
# (render -> compose on the page colour with the contact shadow -> AVIF/WebP widths).
# One Blender at a time: each render goes through wait-and-run.sh.
# Usage: blender/render-all.sh [id ...]   (no id = everything; "export" = the GLB only)
set -u
cd "$(dirname "$0")/.."                       # sites/riser/design/assets
repo=$(cd ../../../.. && pwd)
site=../..                                    # sites/riser
page="#eef0f3"                                # --color-surface-page
hdri=raw/hdri/riser-studio-cool-2k.hdr
mkdir -p raw/stills raw/web raw/logs "$site/public/hdri" "$site/public/img"

# id | riser.py arguments
stills='poster-steel-walnut|--shot hero --finish steel --wood walnut --res 1600x1600 --samples 64
poster-steel-ash|--shot hero --finish steel --wood ash --res 1600x1600 --samples 40
poster-graphite-walnut|--shot hero --finish graphite --wood walnut --res 1600x1600 --samples 40
poster-graphite-ash|--shot hero --finish graphite --wood ash --res 1600x1600 --samples 40
brew-150|--shot hero --coffee 150 --res 1600x1600 --samples 48
exploded-steel-walnut|--shot exploded --finish steel --wood walnut --res 1600x1600 --samples 40
exploded-steel-ash|--shot exploded --finish steel --wood ash --res 1600x1600 --samples 32
exploded-graphite-walnut|--shot exploded --finish graphite --wood walnut --res 1600x1600 --samples 32
exploded-graphite-ash|--shot exploded --finish graphite --wood ash --res 1600x1600 --samples 32
detail-glass|--shot glass --coffee 120 --res 1600x1000 --samples 48
detail-handle|--shot handle --res 1600x1000 --samples 48
section|--shot section --res 1600x1600 --samples 40'

wanted() { [ $# -eq 0 ] && return 0; for w; do [ "$w" = "$id" ] && return 0; done; return 1; }

id=export
if wanted "$@"; then
  ./blender/wait-and-run.sh raw/logs/export.log -- --mode export --out "$site/public/models/riser.glb" || exit 1
  cp raw/hdri/riser-studio-1k.hdr "$site/public/hdri/"
fi
[ "$*" = export ] && exit 0

echo "$stills" | while IFS='|' read -r id args; do
  wanted "$@" || continue
  # shellcheck disable=SC2086  # args is a word list on purpose
  ./blender/wait-and-run.sh "raw/logs/$id.log" -- --mode still --hdri "$hdri" --page "$page" $args \
    --out "raw/stills/$id.png" || { echo "FAIL $id (raw/logs/$id.log)"; continue; }
  python3 -I blender/compose.py "raw/stills/$id.png" --page "$page" --shadow-opacity 0.6 --out "raw/web/$id.png" &&
    "$repo/bin/deos" images optimize "raw/web/$id.png" --out "$site/public/img" --widths 640,1080,1440,1920 |
    tail -2
done
