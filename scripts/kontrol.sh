#!/usr/bin/env bash
# Kare kontrolü: çekim tablosu + kontrol kareleri render + sheet.  Kullanım: bash scripts/kontrol.sh <ad> [kare,listesi]
set -e
cd "$(dirname "$0")/.."
PY=/c/Users/baris/AppData/Local/Programs/Python/Python312/python.exe
export PYTHONIOENCODING=utf-8
D="cizgi/$1"
if [ -n "$2" ]; then KL="$2"; else
  $PY scripts/kare_sec.py "$D"
  KL=$($PY scripts/kare_sec.py "$D" | grep '^KARELER' | cut -d' ' -f2)
fi
cd "$D"; rm -rf stills
$PY tools/render.py . stills "$KL" 2>&1 | grep -iv "^kare:\|tamam\|/.*kare" | tail -5
$PY tools/sheet.py stills stills/sheet.jpg 2>&1 | tail -1
