#!/usr/bin/env bash
# Rebuilds public/resources/the-bridge-plan.pdf from scripts/bridge-plan/plan.html.
# Needs Google Chrome or Chromium. Check afterwards that the PDF is one A4 page.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=10000 \
  --print-to-pdf="public/resources/the-bridge-plan.pdf" \
  "file://$PWD/scripts/bridge-plan/plan.html"
