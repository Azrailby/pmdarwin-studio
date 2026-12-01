"""Çekim başlangıçları, kontrol kareleri ve sound.json taslağı (story_ortak.js'deki buildShots ile aynı mantık).

Kullanım:
  python scripts/kare_sec.py cizgi/<ad>                    # çekim tablosu + kontrol kare listesi
  python scripts/kare_sec.py cizgi/<ad> --sound STYLE [w:kind ...]
        sound.json yazar: çekim geçişlerinde whoosh/swish, ek olarak <kelime indeksi>:<sfx> olayları.
"""
import json
import math
import os
import re
import sys

FPS = 30


def load(proj):
    w = json.load(open(os.path.join(proj, "work", "words.json"), encoding="utf-8"))
    src = open(os.path.join(proj, "story.js"), encoding="utf-8").read() if os.path.exists(os.path.join(proj, "story.js")) else ""
    m = re.search(r"const NAMES = \[([^\]]*)\]", src)
    names = re.findall(r'"([^"]+)"', m.group(1)) if m else []
    return w, names


def shots(w, names):
    n = len(names) or 99
    sh, sw = [0], [0]
    for i in range(len(w) - 1):
        if len(sh) >= n:
            break
        if re.search(r"[.?!…][\"'”]?$", w[i]["w"]):
            sh.append(round(w[i + 1]["s"] * FPS) - 3)
            sw.append(i + 1)
    end = math.ceil((w[-1]["e"] + 0.7) * FPS)
    return sh, sw, end


def cta(w):
    T = w[-1]["e"]
    best, bd = None, 1e9
    for i, x in enumerate(w):
        r = x["e"] / T
        if re.search(r"[.!?…]$", x["w"]) and 0.40 <= r <= 0.55 and abs(r - 0.47) < bd:
            best, bd = i, abs(r - 0.47)
    if best is None:  # aralıkta cümle sonu yok → en yakın cümle sonu (story.js'de BEGEN_KELIME olarak verilmeli)
        ends = [i for i, x in enumerate(w[:-1]) if re.search(r"[.!?…]$", x["w"])]
        best = min(ends, key=lambda i: abs(w[i]["e"] / T - 0.47)) if ends else int(len(w) * 0.47)
        print("UYARI: yüzde 40-55 aralığında cümle sonu yok → story.js: BEGEN_KELIME = %d" % best)
    ls = round(w[best]["e"] * FPS) + 2
    return best, ls, round(w[-1]["e"] * FPS) - round(1.8 * FPS)


def main():
    proj = sys.argv[1].rstrip("/\\")
    w, names = load(proj)
    sh, sw, end = shots(w, names)
    if "--sound" in sys.argv:
        k = sys.argv.index("--sound")
        style = sys.argv[k + 1]
        dur = round(end / FPS, 3)
        sfx = [{"t": 0.05, "kind": "whoosh", "gain_db": -10.0}]
        for j, f in enumerate(sh[1:]):
            sfx.append({"t": round(max(0.0, (f + 2) / FPS), 2), "kind": "whoosh" if j % 2 else "swish", "gain_db": -9.0})
        for a in sys.argv[k + 2:]:
            wi, kind = a.split(":")[:2]
            g = float(a.split(":")[2]) if a.count(":") >= 2 else -7.0
            sfx.append({"t": round(w[min(int(wi), len(w) - 1)]["s"], 2), "kind": kind, "gain_db": g})
        sfx.sort(key=lambda x: x["t"])
        cfg = {"voice": "work/voice.wav", "duration": dur,
               "music": {"style": style, "start": 0.0, "stop": round(dur - 0.3, 2), "sting": True, "level_db": -16.0}, "sfx": sfx}
        json.dump(cfg, open(os.path.join(proj, "sound.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("sound.json yazıldı", style, dur, "sn,", len(sfx), "sfx")
        return
    print("END", end, "kare (", round(end / FPS, 2), "sn )  kelime", len(w), " cümle çekimleri", len(sh), "/ isim", len(names))
    for j, (f, i) in enumerate(zip(sh, sw)):
        f1 = sh[j + 1] if j + 1 < len(sh) else end
        nm = names[j] if j < len(names) else "?"
        print("  %2d %-12s %4d-%4d  w%-3d %s" % (j, nm, f, f1, i, " ".join(x["w"] for x in w[i:i + 7])))
    bi, ls, fs = cta(w)
    mids = [(sh[j] + (sh[j + 1] if j + 1 < len(sh) else end)) // 2 for j in range(len(sh))]
    fr = sorted(set([0] + mids + [ls + 21, ls + 42, fs + 20, end - 12, end - 1]))
    print("BEGEN kelime", bi, "(", w[bi]["w"], ") like", ls, "kalp", ls + 21, ls + 42, " takip", fs)
    print("KARELER", ",".join(map(str, fr)))


if __name__ == "__main__":
    main()
