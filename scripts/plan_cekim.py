"""PLAN.md çekim tablosunun "Çekim" sütununu doldurur.
Kullanım: python scripts/plan_cekim.py cizgi/<ad> "çekim 1" "çekim 2" ...   (cümle sırasıyla; tablo satır sayısı kadar)
"""
import os
import sys


def main():
    proj, descs = sys.argv[1].rstrip("/\\"), sys.argv[2:]
    p = os.path.join(proj, "PLAN.md")
    lines = open(p, encoding="utf-8").read().split("\n")
    i, k = 0, 0
    while i < len(lines) and not lines[i].startswith("| Söz"):
        i += 1
    i += 2
    while i < len(lines) and lines[i].startswith("|") and k < len(descs):
        söz = lines[i].split("|")[1]
        lines[i] = "|%s| %s |" % (söz, descs[k].replace("|", "/"))
        i += 1
        k += 1
    open(p, "w", encoding="utf-8", newline="\n").write("\n".join(lines))
    print("PLAN.md:", k, "satır")


if __name__ == "__main__":
    main()
