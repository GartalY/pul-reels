#!/bin/sh
# shotsheet.sh out.png t1 t2 … -> tiles of exact times, 3 columns (render, then tile)
cd "$(dirname "$0")/../film"; export CHROME_PATH=/home/claude/bin/chrome-nosandbox; o=$1; shift; rm -rf out/stills
node engine/render.js stills "$@" >/dev/null 2>&1; sh ../tools/tile.sh $o out/stills/*.png
