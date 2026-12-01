#!/usr/bin/env bash
# Copies the offline libraries and Arabic fonts into www/ and draws the icons.
set -euo pipefail
mkdir -p www/lib www/fonts
cp node_modules/xlsx/dist/xlsx.full.min.js node_modules/motion/dist/motion.js www/lib/
cp node_modules/@supabase/supabase-js/dist/umd/supabase.js www/lib/supabase.js
for w in 400 500 600; do for s in arabic latin; do
  cp node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-$s-$w-normal.woff2 www/fonts/plex-$s-$w.woff2; done; done
for w in 500 600 700; do for s in arabic latin; do
  cp node_modules/@fontsource/readex-pro/files/readex-pro-$s-$w-normal.woff2 www/fonts/readex-$s-$w.woff2; done; done
python3 -m pip install --quiet pillow
python3 scripts/icons.py
