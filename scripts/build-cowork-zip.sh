#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/dist"
OUT_FILE="$OUT_DIR/hoop-cowork-web-deploy.zip"

mkdir -p "$OUT_DIR"
rm -f "$OUT_FILE"

(
  cd "$ROOT_DIR"
  zip -r -X "$OUT_FILE" . \
    -x '.git/*' \
    -x 'node_modules/*' \
    -x 'dist/*' \
    -x '.DS_Store' \
    -x '._*' \
    -x 'qa-*.png' >/dev/null
)

echo "Wrote $OUT_FILE"
