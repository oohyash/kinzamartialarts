#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: ./tools/optimize-images.sh <input-image> <slug>"
  echo "Example: ./tools/optimize-images.sh \"media/photos/originals/belt-exam-2026.jpeg\" belt-exam-2026"
  exit 1
fi

INPUT="$1"
SLUG="$2"
OUT_DIR="media/photos/web"
mkdir -p "$OUT_DIR"

if command -v cwebp >/dev/null 2>&1; then
  cwebp -q 72 -m 6 "$INPUT" -o "$OUT_DIR/$SLUG.webp"
  cwebp -q 65 -m 6 -resize 600 0 "$INPUT" -o "$OUT_DIR/$SLUG-sm.webp"
  echo "Created $OUT_DIR/$SLUG.webp and $OUT_DIR/$SLUG-sm.webp"
else
  sips -s format jpeg -s formatOptions 75 "$INPUT" --out "$OUT_DIR/$SLUG.jpg" >/dev/null
  sips -s format jpeg -s formatOptions 70 --resampleWidth 600 "$INPUT" --out "$OUT_DIR/$SLUG-sm.jpg" >/dev/null
  echo "cwebp not found; created JPEG copies in $OUT_DIR/"
fi
