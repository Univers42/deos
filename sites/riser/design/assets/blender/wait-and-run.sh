#!/bin/sh
# One riser.py job through the machine-wide Blender lock (bin/blender-exclusive: flock, then no other Blender),
# at nice 10, failing on any Python error. Usage: blender/wait-and-run.sh <log> -- <riser.py args>
set -u
log="$1"; shift; [ "$1" = "--" ] && shift
cd "$(dirname "$0")/.."
t0=$(date +%s)
../../../../bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P blender/riser.py -- "$@" > "$log" 2>&1
rc=$?
echo "exit $rc in $(( $(date +%s) - t0 ))s (incl. queue): $*" | tee -a "$log"
exit $rc
