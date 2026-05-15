#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/public/downloads"
TMP_DIR="$ROOT_DIR/.tmp-pet-install"

rm -rf "$TMP_DIR"
mkdir -p "$TMP_DIR/hoop" "$OUT_DIR"

cp "$ROOT_DIR/pet/hoop/pet.json" "$TMP_DIR/hoop/pet.json"
cp "$ROOT_DIR/pet/hoop/spritesheet.webp" "$TMP_DIR/hoop/spritesheet.webp"

cat > "$TMP_DIR/README.txt" <<'EOF'
Hoop Codex Pet

Copy the hoop folder into:
~/.codex/pets/

Restart Codex Desktop and choose Hoop in the pet settings.
EOF

(
  cd "$TMP_DIR"
  zip -r -X "$OUT_DIR/hoop-pet-install.zip" README.txt hoop >/dev/null
)

rm -rf "$TMP_DIR"
echo "Wrote $OUT_DIR/hoop-pet-install.zip"
