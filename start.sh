#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
METADATA_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"

run_timed() {
  /usr/bin/time -p "$@"
}

run_timed test -f "$PROJECT_DIR/app/index.html"
run_timed test -f "$PROJECT_DIR/app/game.js"
run_timed mkdir -p "$DIST_DIR" "$METADATA_DIR"
# This is a dependency-free static project; copying app/ is its build step.
run_timed cp "$PROJECT_DIR/app/index.html" "$PROJECT_DIR/app/game.js" "$DIST_DIR/"
run_timed node -e 'const fs=require("fs");const p=process.argv[1],o={project:process.argv[2],directory:process.argv[3]};fs.writeFileSync(p,JSON.stringify(o)+"\n")' "$METADATA_DIR/deployment-output.json" "$PROJECT_DIR" "$DIST_DIR"
run_timed test -f "$DIST_DIR/index.html"
run_timed test -f "$DIST_DIR/game.js"

printf 'Serving %s on port %s\n' "$DIST_DIR" "$PORT"
exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIST_DIR"
