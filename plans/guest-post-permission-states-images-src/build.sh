#!/bin/sh
# Renders cover.html (1920x1080) and thumb.html (1600x1266) to PNG with headless
# Brave, then converts them to WebP with sharp. Output goes to /tmp/psc/out;
# nothing under public/ is written here on purpose. Files are copied by hand
# after a visual check, and a new image always gets a NEW file name (AGENTS.md
# image cache rule).
#
#   sh plans/guest-post-permission-states-images-src/build.sh
set -e

BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
SRC="$(cd "$(dirname "$0")" && pwd)"
OUT=/tmp/psc/out
mkdir -p "$OUT"
URLBASE="file://$(printf '%s' "$SRC" | sed 's/ /%20/g')"

# name width height
LIST="cover 1920 1080
thumb 1600 1266"

echo "$LIST" | while read -r NAME W H; do
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=1 --window-size="$W,$H" \
    --virtual-time-budget=5000 \
    --screenshot="$OUT/$NAME.png" "$URLBASE/$NAME.html" >/dev/null 2>&1
  node -e "
    const sharp = require('sharp');
    sharp('$OUT/$NAME.png')
      .webp({ quality: 88, effort: 6 })
      .toFile('$OUT/$NAME.webp')
      .then((i) => console.log('$NAME', i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB'));
  "
done
