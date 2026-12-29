#!/usr/bin/env bash
# DEADSTEEL // TITAN PROTOCOL — one-shot start: install, build, declare dist, serve in foreground.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd)"
export PORT="${PORT:-3000}"

now_ms() { local t="${EPOCHREALTIME/./}"; echo $((10#$t / 1000)); }
run_step() {
  local label="$1"; shift
  local t0 t1 rc
  t0="$(now_ms)"
  echo "[start] ▶ ${label}"
  set +e
  "$@"
  rc=$?
  set -e
  t1="$(now_ms)"
  if [ "$rc" -ne 0 ]; then
    echo "[start] ✖ ${label} failed (exit ${rc}) after $((t1 - t0))ms"
    exit "$rc"
  fi
  echo "[start] ✔ ${label} completed in $((t1 - t0))ms"
}

START_T0="$(now_ms)"
run_step "npm install" npm install --no-audit --no-fund --prefer-offline
run_step "vite build (static dist/)" npm run build

# Declare the absolute static output directory for the runtime / preview harness.
t0="$(now_ms)"
mkdir -p "${ROOT}/dist"
node -e '
const { mkdirSync, writeFileSync } = require("node:fs");
const { join, resolve } = require("node:path");
const root = resolve(process.argv[1]);
const out = { project: root, directory: join(root, "dist"), port: Number(process.env.PORT || 3000), builtAt: new Date().toISOString() };
const text = JSON.stringify(out, null, 2) + "\n";
writeFileSync(join(root, "deployment-output.json"), text);
if (process.env.OPENCODE_WEB_DIR) { try { mkdirSync(process.env.OPENCODE_WEB_DIR, { recursive: true }); writeFileSync(join(process.env.OPENCODE_WEB_DIR, "deployment-output.json"), text); } catch {} }
console.log("[start] wrote deployment-output.json ->", out.directory);
' "$ROOT"
echo "[start] ✔ declare static output in $(( $(now_ms) - t0 ))ms"
echo "[start] build phase total: $(( $(now_ms) - START_T0 ))ms"

echo "[start] ▶ serve dist on port ${PORT} (foreground)"
exec node server.mjs
