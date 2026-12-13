#!/usr/bin/env bash
set -eu
: "${CHROME_PATH:?Set CHROME_PATH to your local Chrome or Chromium executable}"
out=${1:-qa-results}
mkdir -p "$out"
for n in 1 2 3; do
 for mode in mobile desktop; do
  options=()
  if [ "$mode" = desktop ]; then options=(--preset=desktop); fi
  echo "$mode $n"
  qa/node_modules/.bin/lighthouse "${URL:-http://localhost:4190/}" --quiet --chrome-flags="--headless --disable-dev-shm-usage ${CHROME_FLAGS:-}" --only-categories=performance,accessibility,best-practices,seo "${options[@]}" --output=json --output-path="$out/$mode$n.json"
 done
done
