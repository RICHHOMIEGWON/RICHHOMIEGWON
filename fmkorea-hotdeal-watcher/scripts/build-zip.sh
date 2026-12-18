#!/usr/bin/env bash
set -euo pipefail

OUT_DIR="dist"
ZIP_NAME="POORHOMIEGWON-extension.zip"

mkdir -p "$OUT_DIR"
rm -f "$OUT_DIR/$ZIP_NAME"

zip -r "$OUT_DIR/$ZIP_NAME"   manifest.json   background.js   offscreen.html   offscreen.js   popup.html   popup.js   icons/

echo "Built $OUT_DIR/$ZIP_NAME"
