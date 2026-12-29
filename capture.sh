#!/usr/bin/env bash
# DEADSTEEL capture — fresh final-desktop.png + final-mobile.png, browser closed, app left running.
#   CAPTURE_URL  default http://localhost:${PORT:-3000}
#   CAPTURE_DIR  default ${TMPDIR:-/tmp}/deadsteel-capture   (written OUTSIDE the project source)
#   CAPTURE_MODE final (png deliverables) | check (jpeg self-check)
# Exit: 0 success · 75 transient browser/navigation failure · 1 script/render defect
set -uo pipefail
cd "$(dirname "$0")"
export CAPTURE_URL="${CAPTURE_URL:-http://localhost:${PORT:-3000}}"
export CAPTURE_DIR="${CAPTURE_DIR:-${TMPDIR:-/tmp}/deadsteel-capture}"
mkdir -p "$CAPTURE_DIR"
echo "[capture] url=${CAPTURE_URL} dir=${CAPTURE_DIR} mode=${CAPTURE_MODE:-final}"
now_ms() { local t="${EPOCHREALTIME/./}"; echo $((10#$t / 1000)); }
T0="$(now_ms)"
node scripts/capture.mjs
RC=$?
T1="$(now_ms)"
echo "[capture] finished in $((T1 - T0))ms with exit ${RC}"
exit "$RC"
