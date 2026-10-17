#!/usr/bin/env bash
#
# Build a cPanel deployment archive for LoxaMail.
#
# The archive contains ONLY source files needed to install and build the app on
# the server. It deliberately does NOT contain:
#   - any .env file (secrets stay in the cPanel Environment Variables UI)
#   - node_modules/ (installed on the server with `npm ci`)
#   - .next/ and generated/ (produced on the server during the build)
#   - .git/, screenshots, test output and other development artefacts
#
# Usage (from the repository root):
#   bash scripts/cpanel/package.sh
#
# The archive is written to dist/. Re-run it after committing changes so the
# archive matches a known revision.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$ROOT"

STAMP="$(date +%Y%m%d-%H%M%S)"
OUT_DIR="dist"
ARCHIVE="${OUT_DIR}/loxamail-cpanel-${STAMP}.tar.gz"

# Explicit allow-list: nothing is packaged unless it is listed here.
INCLUDE=(
  app.js
  app.cjs
  package.json
  package-lock.json
  next.config.ts
  tsconfig.json
  next-env.d.ts
  postcss.config.mjs
  prisma7.config.ts
  auth.ts
  .env.example
  app
  components
  lib
  content
  types
  modules
  prisma
  scripts
  public
  README.md
  AGENTS.md
  LOXAMAIL_MASTER_SPEC.md
)

EXISTING=()
for entry in "${INCLUDE[@]}"; do
  if [[ -e "$entry" ]]; then
    EXISTING+=("$entry")
  else
    echo "warning: '$entry' not found, skipping" >&2
  fi
done

if [[ ${#EXISTING[@]} -eq 0 ]]; then
  echo "error: nothing to package" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"

COPYFILE_DISABLE=1 tar \
  --exclude='*/.DS_Store' \
  --exclude='*/node_modules' \
  --exclude='*/.next' \
  --exclude='*/generated' \
  --exclude='*.tsbuildinfo' \
  -czf "$ARCHIVE" \
  "${EXISTING[@]}"

# Hard guarantee: never ship a real env file.
if tar -tzf "$ARCHIVE" | grep -qE '(^|/)\.env$'; then
  echo "error: a .env file was included; removing archive" >&2
  rm -f "$ARCHIVE"
  exit 1
fi

ENTRIES="$(tar -tzf "$ARCHIVE" | wc -l | tr -d ' ')"
SIZE="$(du -h "$ARCHIVE" | cut -f1)"

echo "Created $ARCHIVE ($SIZE, $ENTRIES entries)"
echo
echo "Top-level contents:"
tar -tzf "$ARCHIVE" | awk -F/ '{print $1}' | sort -u | sed 's/^/  /'
