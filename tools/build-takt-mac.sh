#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .tmp/takt.iconset
sips -s format png build/takt.svg --out .tmp/takt.png >/dev/null
for size in 16 32 128 256 512; do
  sips -z "$size" "$size" .tmp/takt.png --out ".tmp/takt.iconset/icon_${size}x${size}.png" >/dev/null
  sips -z "$((size*2))" "$((size*2))" .tmp/takt.png --out ".tmp/takt.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns .tmp/takt.iconset -o .tmp/takt.icns
npm run electron:build
npm run buildFrontend:prod:es6
node_modules/.bin/electron-builder --mac --dir --publish never --config electron-builder.takt.yaml
