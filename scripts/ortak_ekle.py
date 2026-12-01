"""story.js'nin sonuna ortak yardımcıları (scripts/story_ortak.js) ve GÜNCEL CTA katmanını (scripts/cta_katmani.js) ekler.

Kullanım: python scripts/ortak_ekle.py cizgi/<ad>
story.js içindeki "// ---------- ortak:" satırından sonrası silinip yeniden yazılır (tekrar çalıştırmak güvenli).
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARK = "// ---------- ortak:"


def main():
    proj = sys.argv[1].rstrip("/\\")
    p = os.path.join(proj, "story.js")
    src = open(p, encoding="utf-8").read()
    i = src.find(MARK)
    head = (src[:i] if i >= 0 else src).rstrip() + "\n\n"
    tail = open(os.path.join(ROOT, "scripts", "story_ortak.js"), encoding="utf-8").read()
    cta = open(os.path.join(ROOT, "scripts", "cta_katmani.js"), encoding="utf-8").read()
    open(p, "w", encoding="utf-8", newline="\n").write(head + tail.rstrip() + "\n\n" + cta.rstrip() + "\n")
    print("ok", p)


if __name__ == "__main__":
    main()
