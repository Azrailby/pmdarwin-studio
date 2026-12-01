#!/usr/bin/env bash
# READY + Durum satırı + commit + push.  Kullanım: bash scripts/teslim.sh <ad>
set -e
cd "$(dirname "$0")/.."
AD="$1"; D="cizgi/$AD"
touch "$D/READY"
SAAT=$(date +"%d.%m %H:%M")
python - "$AD" "$SAAT" <<'EOF'
import sys
ad, saat = sys.argv[1], sys.argv[2]
p = "CLAUDE_CODE_GOREV.md"; s = open(p, encoding="utf-8").read()
if f"- {ad}: hazır" not in s:
    i = s.index("\n## Dosya düzeni")
    s = s[:i].rstrip("\n") + f"\n- {ad}: hazır ({saat})\n" + s[i:]
    open(p, "w", encoding="utf-8", newline="\n").write(s)
EOF
git add CLAUDE_CODE_GOREV.md "$D/story.js" "$D/sound.json" "$D/meta.json" "$D/PLAN.md" "$D/READY" "$D/work/words.json" "$D/work/phrases.json" "$D/work/timing.txt"
git commit -qm "$AD: story.js, sound.json, READY

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git pull -q --rebase || true
git push -q
git log --oneline -1
