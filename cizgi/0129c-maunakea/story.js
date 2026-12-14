// Everest'ten Daha Yüksek Dağ Okyanusta mı? — PMDARWIN (Barış anlatıcı sesi). Kaynak: USGS, NOAA.
// PLAN (kesit görünüm: solda kara + Everest, sağda yarı saydam okyanus + tabandan yükselen Mauna Kea; 1 birim = 1 km):
// hook — geniş kesit: Everest zirvesinde bayraklı dağcı, okyanusta suyun altında dev karanlık dağ + '?'; 'ama sadece'de deniz seviyesi çizgisi + Everest cetveli '8.849 m'
// mauna — Mauna Kea'nın sudan çıkan tepesi 'HAWAII · MAUNA KEA'; 'okyanus tabanındaki'de kamera su altında eteğe iner 'OKYANUS TABANI'; geri çekilir, tabandan tepeye cetvel + sayaç '10.200 m'
// more — iki çubuk karşılaştırma: EVEREST 8.849 m vs MAUNA KEA ~10.200 m; 'fazla'da '+1.000 m'DEN FAZLA' damgası
// under — su altında dağın eteği boyunca yükselen kamera 'BÜYÜK KISMI SUYUN ALTINDA'; 'çoğu insan'da dağcı omuz silker 'ÇOĞU İNSAN BİLMEZ!'
// you — geniş kesit, iki seçenek etiketi 'EVEREST?' / 'MAUNA KEA?'; 'SEN HANGİSİNİ EN YÜKSEK SAYARSIN?'
// cta — dağcı el sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kesitine döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "mauna", "more", "under", "you", "cta"];
const INKC = "#14182a", ACC = "#ffd24a", CARDBG = "rgba(14,22,40,.88)", SUBC = "#e6ecff";
const EVX = -1.4, EVH = 8.85, MKX = 4.2, MKB = -6, MKH = 4.2, SHORE = 1.2;
let R = {};

export function build(E) {
  const { S, T, THREE } = E;
  // kara bloğu (kesit) + üst yüzey
  E.box(SHORE + 60, 6, 26, [E.mat("#8a6a4a"), E.mat("#8a6a4a"), E.mat("#7a8a5a"), E.mat("#6a4a34"), E.mat("#ffffff", { map: strata(E) }), E.mat("#6a4a34")], [(SHORE - 60) / 2, -6, -7]);
  // okyanus tabanı + su
  E.box(70, 0.6, 26, E.mat("#5a4a3a", { map: T.sand("#7a6a50") }), [SHORE + 35, -6.6, -7]);
  R.water = E.box(60, 6, 26, E.mat("#2f78b8", { transparent: true, opacity: 0.3 }), [SHORE + 30, -6, -7]); R.water.userData.noink = true; R.water.castShadow = false; R.water.receiveShadow = false;
  R.surf = E.plane(60, 26, E.mat("#4a90c8", { transparent: true, opacity: 0.55, side: THREE.DoubleSide }), [SHORE + 30, 0.01, -7], { rot: [-Math.PI / 2, 0, 0], noink: true }); R.surf.castShadow = false;
  // Everest + Himalaya
  E.cone(2.5, EVH, E.mat("#8a8e98", { map: T.stone("#8a8e98") }), [EVX, 0, 0], { seg: 9 });
  E.cone(0.95, EVH * 0.36, E.mat("#f6f8ff"), [EVX, EVH * 0.64 + 0.01, 0], { seg: 9 });
  for (let i = 0; i < 5; i++) { const h = 4 + hsh(i, 1) * 3, x = EVX - 3 - i * 2.2, z = -4 - hsh(i, 2) * 4; E.cone(2.2, h, E.mat("#9a9ea8"), [x, 0, z], { seg: 8 }); E.cone(0.8, h * 0.3, E.mat("#f2f4fc"), [x, h * 0.7, z], { seg: 8 }); }
  // Mauna Kea (kalkan volkan) + küçük kar başlığı + komşu ada
  E.cone(5.5, MKH - MKB, E.mat("#6a4636", { map: T.stone("#6a4636") }), [MKX, MKB, 0], { seg: 22 });
  E.cone(0.65, 0.5, E.mat("#f6f8ff"), [MKX, MKH - 0.49, 0], { seg: 12 });
  E.cone(4.0, 7.0, E.mat("#5e4232"), [MKX + 7, MKB, -6], { seg: 16 });
  for (let i = 0; i < 6; i++) E.cloud(-20 + i * 9, 13 + hsh(i, 3) * 3, -30 - hsh(i, 4) * 10, 1.6, i + 2);
  // bayrak
  R.flag = E.group(null, [EVX + 0.25, EVH - 0.15, 0.1]); E.cyl(0.03, 0.03, 0.9, "#e8e8e8", [0, 0, 0], { parent: R.flag, seg: 6 });
  R.cloth = E.plane(0.5, 0.32, E.mat("#ffcf3a", { side: THREE.DoubleSide }), [0.26, 0.72, 0], { parent: R.flag });
  E.actor("dagci", { skin: "#e9c3a0", shirt: "#e8622a", jacket: "#e8622a", pants: "#2a3a5a", hat: "cap", hatCol: "#2a6ab0", hair: "short", hairCol: "#3a2a20", beard: "#3a2a20", seed: 1293 });
}
function strata(E) { return canvasTex(E, 512, 512, (g, w, h) => { const C = ["#7a5a3a", "#8a6a44", "#6a4a30", "#9a7a50", "#5a3e2a"]; for (let i = 0; i < 10; i++) { g.fillStyle = C[i % 5]; g.fillRect(0, i * h / 10, w, h / 10 + 1); } g.globalAlpha = 0.25; g.fillStyle = "#000"; for (let i = 0; i < 300; i++) g.fillRect(hsh(i, 9) * w, hsh(i, 8) * h, 4, 3); }); }

function reset() {}
const WIDE = { pos: [1.5, 4.5, 39], look: [1.5, 4.5, 0], fov: 30 };
const CLOSE = (z = 4.0) => ({ pos: [EVX + 0.6, 9.55, z], look: [EVX + 0.15, 9.2, 0], fov: 46 });
const hookOv = (a = 1) => all(line("EVEREST'TEN DAHA YÜKSEK", 300, "#ffffff", 92, a), line("DAĞ OKYANUSTA MI?", 415, ACC, 112, a));
// 3D → ekran (1080x1920 tabanlı px)
function proj(cam, p) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const fw = nrm(sub(cam.look, cam.pos)), rt = nrm(cr(fw, [0, 1, 0])), up = cr(rt, fw), v = sub(p, cam.pos);
  const z = dot(v, fw), th = Math.tan(((cam.fov || 46) * Math.PI) / 360);
  return [540 + (dot(v, rt) / (z * th * (1080 / 1920))) * 540, 960 - (dot(v, up) / (z * th)) * 960];
}
// cetvel: ekranda p0→p1, prog oranında; etiket üstte
const ruler = (cam, p0, p1, prog, col, label, a = 1, side = 1) => (g, w) => {
  if (a <= 0.01 || prog <= 0.001) return; const k = w / 1080; const [x0, y0] = proj(cam, p0), [x1, y1] = proj(cam, p1); const xe = x0 + (x1 - x0) * prog, ye = y0 + (y1 - y0) * prog;
  g.save(); g.globalAlpha = Math.min(1, a); g.lineCap = "round";
  for (const [lw, c] of [[20, INKC], [10, col]]) { g.strokeStyle = c; g.lineWidth = lw * k; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo(xe * k, ye * k); g.stroke(); }
  for (let i = 0; i <= 10; i++) { const t = i / 10; if (t > prog) break; const yy = y0 + (y1 - y0) * t; g.strokeStyle = INKC; g.lineWidth = 5 * k; g.beginPath(); g.moveTo((x0 - 14) * k, yy * k); g.lineTo((x0 + 14) * k, yy * k); g.stroke(); }
  for (const yy of [y0, ye]) { g.strokeStyle = col; g.lineWidth = 8 * k; g.beginPath(); g.moveTo((x0 - 34) * k, yy * k); g.lineTo((x0 + 34) * k, yy * k); g.stroke(); }
  if (label) { g.font = FONT(900, 54 * k); const tw = g.measureText(label).width; const lx = x0 * k + side * (40 * k + tw / 2); g.fillStyle = CARDBG; g.beginPath(); g.roundRect(lx - tw / 2 - 20 * k, ye * k - 40 * k, tw + 40 * k, 80 * k, 18 * k); g.fill();
    g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, lx, ye * k + 3 * k); }
  g.restore(); };
// 3D noktaya etiket
const tag = (cam, p, txt, a = 1, bg = "#fff27a", fg = "#1a1410", size = 46) => (g, w) => { if (a <= 0.01) return; const [x, y] = proj(cam, p); const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  g.font = FONT(900, size * k); const tw = g.measureText(txt).width; g.fillStyle = bg; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-tw / 2 - 26 * k, -size * 0.85 * k, tw + 52 * k, size * 1.7 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 3 * k); g.restore(); };
// büyük ? (3D noktada)
const qmark = (cam, p, a, f) => (g, w) => { if (a <= 0.01) return; const [x, y] = proj(cam, p); const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(1 + 0.06 * Math.sin(f / 5), 1 + 0.06 * Math.sin(f / 5));
  g.font = FONT(900, 230 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 20 * k; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("?", 0, 0); g.fillStyle = ACC; g.fillText("?", 0, 0); g.restore(); };
// deniz seviyesi kesik çizgisi
const seaLine = (cam, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; const [x0, y0] = proj(cam, [-12, 0, 0]), [x1, y1] = proj(cam, [20, 0, 0]); g.save(); g.globalAlpha = a; g.setLineDash([26 * k, 16 * k]); g.lineWidth = 8 * k; g.strokeStyle = "#ffffff"; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo(x1 * k, y1 * k); g.stroke(); g.restore(); };
// iki çubuk karşılaştırma
const bars = (p, a, diff) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, base = 1150, sc = 0.065; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(110 * k, 400 * k, 860 * k, 830 * k, 30 * k); g.fill();
  const B = [["EVEREST", 8849, "#cfd6e6", 330], ["MAUNA KEA", 10200, "#ff9a5a", 750]];
  B.forEach(([n, v, c, x], i) => { const hh = v * sc * Math.min(1, p * (i ? 1 : 1.15)); g.fillStyle = c; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect((x - 110) * k, (base - hh) * k, 220 * k, hh * k, 14 * k); g.fill(); g.stroke();
    g.font = FONT(900, 46 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, x * k, (base + 40) * k);
    g.font = FONT(900, 52 * k); g.fillStyle = ACC; g.fillText((i ? "~" : "") + Math.round(v * Math.min(1, p * (i ? 1 : 1.15))).toLocaleString("tr-TR") + " m", x * k, (base - hh - 44) * k); });
  if (diff > 0.01) { const y1 = base - 8849 * sc, y2 = base - 10200 * sc; g.globalAlpha = Math.min(1, a) * diff; g.strokeStyle = "#ff5a4a"; g.lineWidth = 8 * k; g.setLineDash([16 * k, 10 * k]); g.beginPath(); g.moveTo(220 * k, y1 * k); g.lineTo(870 * k, y1 * k); g.stroke(); g.setLineDash([]); }
  g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = { ...X.LIGHTS.day, fogNear: 60, fogFar: 260 }, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [1.5, 0, 0];
  reset();
  R.cloth.rotation.y = 0.25 * Math.sin(f / 4);
  const climber = (o = {}, ff = f, sc = 0.75) => A.push({ id: "dagci", pos: [EVX - 0.1, EVH - 0.12, 0.05], scale: sc, st: { blink: ff < 3 && ff > -3 ? 0 : E.blink(ff, 1293), ...E.idle(ff, 1293), face: "happy", arms: "cheer", ...o } });
  const UW = { ...X.LIGHTS.day, fog: "#2a6a9a", fogNear: 4, fogFar: 40, top: "#4a8ab8", bot: "#2a5a80", sat: 1.05, warm: -0.04 };

  switch (sh.name) {
    case "hook": {
      const M = sw(5) - 4; // ama
      climber({ face: f < M ? "happy" : "smug", arms: f < M ? "cheer" : "point" });
      if (f < M) {
        cam = E.camAt(f, [{ f: 0, ...WIDE }, { f: M, pos: [1.3, 4.5, 36], look: [1.3, 4.5, 0], fov: 30 }], { creep: 0 });
        overlay = all(hookOv(), qmark(cam, [MKX, -2.6, 2], 1, f), tag(cam, [EVX + 1.6, EVH + 0.6, 0], "ZİRVE!", X.back(X.span(f, 10, 18))));
      } else {
        cam = E.camAt(f, [{ f: M, pos: [1.3, 4.5, 36], look: [1.3, 4.5, 0], fov: 30 }, { f: sh.f1, pos: [-0.8, 5.4, 26], look: [-0.8, 5.6, 0], fov: 30 }]);
        const D = sw(7) - 3;
        overlay = all(line("EVEREST", 300, "#ffffff", 120), seaLine(cam, X.span(f, D, D + 8)), tag(cam, [-5.8, 0.55, 0], "DENİZ SEVİYESİ", X.span(f, D, D + 8), "#ffffff", "#1f5f9a", 38),
          ruler(cam, [EVX, 0, 0], [EVX, EVH, 0], X.smooth(X.span(f, D + 6, sh.f1 - 6)), ACC, "8.849 m", 1, -1));
      }
      break;
    }
    case "mauna": {
      const O = sw(3) - 4, L = sw(6) - 3, N = sw(7) - 3; // okyanus, ölçersen, on bin
      if (f < O) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [3.6, 6.0, 16], look: [4.2, 3.4, 0], fov: 30 }, { f: O, pos: [4.0, 5.4, 14], look: [4.2, 3.1, 0], fov: 30 }]);
        overlay = all(line("HAWAII", 300, "#ffffff", 110), line("MAUNA KEA", 415, ACC, 130, X.span(f, sw(1) - 3, sw(1) + 5)), tag(cam, [MKX, MKH + 0.9, 0], "SUDAN GÖRÜNEN KISIM", X.span(f, sw(1), sw(1) + 8), "#ffffff", "#1f5f9a", 36));
      } else if (f < L) {
        const t = X.smooth(X.span(f, O, L));
        cam = E.camAt(f, [{ f: O, pos: [4.0, 5.4, 14], look: [4.2, 3.1, 0], fov: 30 }, { f: L, pos: [4.6, -2.2, 22], look: [4.4, -3.2, 0], fov: 30 }]);
        overlay = all(line("OKYANUS TABANI", 300, "#ffffff", 104, X.span(f, sw(4) - 3, sw(4) + 5)), tag(cam, [MKX + 2.2, MKB + 0.6, 5.4], "ETEK", X.span(f, sw(5) - 3, sw(5) + 5)));
      } else {
        cam = E.camAt(f, [{ f: L, pos: [4.6, -2.2, 22], look: [4.4, -3.2, 0], fov: 30 }, { f: L + 20, pos: [2.8, -0.4, 38], look: [2.8, -0.4, 0], fov: 30 }, { f: sh.f1, pos: [2.8, -0.4, 36], look: [2.8, -0.4, 0], fov: 30 }]);
        const p = X.smooth(X.span(f, L + 4, N + 14));
        overlay = all(seaLine(cam, X.span(f, L + 10, L + 20)), ruler(cam, [MKX, MKB, 0], [MKX, MKH, 0], p, "#ff9a5a", Math.round(10200 * p).toLocaleString("tr-TR") + " m", 1, -1),
          line("TABANDAN TEPEYE", 300, "#ffffff", 96), line("10.000 m+", 415, ACC, 130, X.span(f, N, N + 6)));
      }
      break;
    }
    case "more": {
      cam = E.camAt(f, [{ f: sh.f0, ...WIDE }, { f: sh.f1, pos: [1.5, 4.5, 42], look: [1.5, 4.5, 0], fov: 30 }]);
      climber({ face: "shock", arms: "up" });
      const F = sw(4) - 3;
      overlay = all(tint("#0e1424", 0.35), line("YANİ EVEREST'TEN", 300, "#ffffff", 96), bars(X.smooth(X.span(f, sh.f0 + 4, sw(2) + 6)), X.span(f, sh.f0, sh.f0 + 8), X.span(f, F, F + 8)),
        stampTxt("+1.000 m'DEN FAZLA!", 1430, "#c0302a", 84, X.span(f, F, F + 7), -0.05));
      break;
    }
    case "under": {
      const C = sw(7) - 3; // çoğu
      if (f < C) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [7.5, -4.0, 22], look: [4.6, -3.5, 0], fov: 30 }, { f: C, pos: [6.0, 1.5, 24], look: [4.2, 0.5, 0], fov: 30 }]);
        const lv = X.smooth(X.span(f, sw(3) - 3, sw(3) + 20));
        overlay = all(line("BÜYÜK KISMI", 300, "#ffffff", 110), line("SUYUN ALTINDA", 415, "#8fd0ff", 120, X.span(f, sw(3) - 3, sw(3) + 5)),
          meter("SUYUN ALTINDAKİ KISIM", lv * 0.59, X.span(f, sw(3), sw(3) + 6), "~6.000 m", ["#3a90d0", "#3a90d0", "#3a90d0"]));
      } else {
        climber({ face: "nervous", arms: "shrug" }, f, 0.5);
        cam = E.camAt(f, [{ f: C, ...CLOSE(4.4) }, { f: sh.f1, ...CLOSE(3.8) }]); focusPt = [EVX, EVH, 0];
        overlay = all(line("ÇOĞU İNSAN", 300, "#ffffff", 120), line("BUNU BİLMEZ!", 415, ACC, 120, X.span(f, sw(9) - 3, sw(9) + 5)));
      }
      break;
    }
    case "you": {
      climber({ face: "think", arms: "chin" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.5, 4.6, 42], look: [1.5, 4.6, 0], fov: 30 }, { f: sh.f1, pos: [1.5, 4.5, 39.5], look: [1.5, 4.5, 0], fov: 30 }]);
      const H = sw(1) - 3;
      overlay = all(line("SEN HANGİSİNİ", 300, "#ffffff", 104), line("EN YÜKSEK SAYARSIN?", 415, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 5)),
        tag(cam, [EVX - 1.7, EVH - 1.2, 0], "EVEREST?", X.back(X.span(f, H, H + 8)), "#ffffff", "#1a1410", 50), tag(cam, [MKX + 0.6, MKH + 1.4, 0], "MAUNA KEA?", X.back(X.span(f, H + 8, H + 16)), "#ff9a5a", "#1a1410", 50));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        climber({ face: "smileOpen", arms: "wave", phase: f / 12 }, f, 0.5);
        cam = E.camAt(f, [{ f: sh.f0, ...CLOSE(3.8) }, { f: LOOP, ...CLOSE(4.3) }]); focusPt = [EVX, EVH, 0];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 430));
      } else {
        climber({ face: "happy", arms: "cheer" }, f - END);
        R.cloth.rotation.y = 0.25 * Math.sin((f - END) / 4);
        cam = E.camAt(f, [{ f: 0, ...WIDE }, { f: 1, ...WIDE }], { creep: 0 });
        overlay = all(tint("#ffffff", 0.45 * (1 - back)), hookOv(back), qmark(cam, [MKX, -2.6, 2], back, f - END), tag(cam, [EVX + 1.6, EVH + 0.6, 0], "ZİRVE!", back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

// ---------- ortak: çekim zamanlaması + 2D katman (scripts/story_ortak.js — scripts/ortak_ekle.py ile eklenir) ----------
// story.js'de tanımlı olmalı: NAMES (cümle başına çekim adı), INKC, ACC, CARDBG, SUBC.
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["'”]?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) { SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]); SW.push(SW[SW.length - 1]); }
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = FONT(wt, s * k); while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = FONT(wt, s * k); } return s; };
// büyük başlık satırı (y: 1080 genişliğe göre px; üst kenar ≥ 230 olmalı)
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.88 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// alt bilgi kartı (y≈1390)
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub || " ", 30, k, w * 0.78, 700); const sw = g.measureText(sub || " ").width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k), ph = sub ? 112 : 80;
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, ph * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, ph * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = FONT(900, ts * k); g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + (sub ? 40 : 40) * k);
  if (sub) { g.font = FONT(700, ss * k); g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); } g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
// damga: büyükten oturur (p 0..1)
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => {
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.82)"; g.fillRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
// madde listesi (güvenlik adımları): items sırayla görünür; ps = her maddenin görünme oranı (0..1)
const bullets = (items, y0, ps, col = "#ffffff", bg = "rgba(14,20,30,.85)", size = 54) => (g, w) => {
  const k = w / 1080; g.save(); items.forEach((it, i) => { const p = Math.max(0, Math.min(1, ps[i] ?? 0)); if (p <= 0.01) return; const y = (y0 + i * size * 1.6) * k;
    g.globalAlpha = p; const s = fit(g, it, size, k, w * 0.74); const tw = g.measureText(it).width, x = w / 2 - tw / 2 - 40 * k + (1 - p) * 80 * k;
    g.fillStyle = bg; g.beginPath(); g.roundRect(x - 20 * k, y - s * k * 0.7, tw + 100 * k, s * k * 1.4, 18 * k); g.fill(); g.fillStyle = ACC; g.beginPath(); g.arc(x + 12 * k, y, 10 * k, 0, 7); g.fill();
    g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(it, x + 40 * k, y + 2 * k); }); g.restore();
};
// küçük köşe notu (ör. "BUNU DENEME")
const note = (txt, a, x = 790, y = 300, bg = "#fff27a", fg = "#c0202a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.rotate(0.05);
  g.font = FONT(900, 40 * k); const tw = g.measureText(txt).width; g.fillStyle = bg; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-tw / 2 - 30 * k, -42 * k, tw + 60 * k, 84 * k, 10 * k); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 3 * k); g.restore(); };
// iki satırlık kanca sorusu (kare 0)
const hookQ = (l1, l2, a = 1, c1 = "#ffffff", c2 = null, y = 330) => all(line(l1, y, c1, 96, a), line(l2, y + 115, c2 || ACC, 110, a));
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { if (!o) return; o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.userData = { c, draw }; return t; }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });
// döngü sonu: son kısımda kare 0'a dönüş oranı (0..1); LOOPF = başlangıç karesi
const loopStart = () => END - 21;

// CTA katmanı (beğen + takip et hatırlatması) — her story.js'ye kopyalanır.
// Kanal sahibinin isteği (28.11): videoda beğeni ve takip etmeyi hatırlatan hareketli öğeler, SES YOK, video uzamaz.
// Güncelleme (28.11 akşam, dongu_begen görevi): Beğen rozeti Takip et ile AYNI boyutta, en az 3 sn ekranda,
//   kalp 2 kez belirgin atar, girişte pop; iki rozet de daha yukarıda (başlık yazılarına binmez).
//   amip/mermi/einstein'daki eski kopyalar BİLEREK değiştirilmedi; bu sürüm sonraki videolar içindir.
//
// Kullanım (story.js içinde):
//   1) Bu dosyadaki ctaKatmani fonksiyonunu story.js'nin sonuna kopyala.
//   2) frame() dönüşünde overlay'i sar:
//        const ov = ...mevcut overlay ya da null...;
//        return { ..., overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } };
//   3) story.js'nin başında: const BEGEN_KELIME = <cümle sonu kelime indeksi>, CTA_Y = <0..1>;
//
// Zamanlama:
//   - BEĞEN: videonun ~%40–55'inde, bir cümle BİTTİKTEN hemen sonra; 3,4 sn ekranda.
//     BEGEN_KELIME = o cümlenin son kelimesinin indeksi (noktalı kelime). null verilirse kod
//     %40–55 aralığındaki, %47'ye en yakın cümle sonunu kendisi seçer.
//   - TAKİP ET: son cümle okunurken, sesin bitişinden 1,8 sn önce başlar, video sonuna kadar.
// Boyut: iki rozet de aynı hap (genişlik w*0.5, yükseklik h*0.055), aynı yazı boyu.
// Yerleşim: varsayılan CTA_Y = 0.068 → 1920'lik karede rozet ≈ 78–183 px (pop taşmasıyla ≈ 190 px'e kadar).
//   Overlay başlıklarının ÜST kenarı en az 230 px'te olmalı (120 punto başlık için taban çizgisi y ≥ 300).
//   Daha büyük (170+ punto) başlık/yıl varsa başlığı aşağı kaydır ya da CTA_Y'yi 0.06'ya indir.
//   Altyazı (%65), YouTube'un sağdaki butonları ve alttaki başlık alanı boş kalır.
// Marka logosu YOK: kalp ve zil simgesi kodla çizilir, YouTube logosu kullanılmaz.

function ctaKatmani(f, E, g, w, h, BEGEN_KELIME = null, CTA_Y = 0.068) {
  const fps = E.fps || 30;
  const ws = E.words || [];
  if (!ws.length) return;

  // BEĞEN kelimesi: verilmediyse %40–55 aralığında %47'ye en yakın cümle sonu
  let iLike = BEGEN_KELIME;
  if (iLike == null) {
    const T = ws[ws.length - 1].e;
    let best = null, bestD = 1e9;
    ws.forEach((wd, i) => {
      const r = wd.e / T;
      if (/[.!?…]$/.test(wd.w || "") && r >= 0.40 && r <= 0.55 && Math.abs(r - 0.47) < bestD) { best = i; bestD = Math.abs(r - 0.47); }
    });
    iLike = best != null ? best : Math.floor(ws.length * 0.47);
  }
  const likeStart = Math.round(ws[Math.min(iLike, ws.length - 1)].e * fps) + 2; // cümle bittikten hemen sonra
  const likeEnd = likeStart + Math.round(3.4 * fps); // en az 3 sn
  const voiceEnd = Math.round(ws[ws.length - 1].e * fps);
  const followStart = voiceEnd - Math.round(1.8 * fps);

  const pop = (t) => { // 0..1 → hafif taşan yay etkili ölçek (≈%9 büyüyüp oturur)
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 6);
  };
  const pill = (cx, cy, pw, ph, fill) => {
    const r = ph / 2;
    g.beginPath();
    g.moveTo(cx - pw / 2 + r, cy - ph / 2);
    g.arcTo(cx + pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2, r);
    g.arcTo(cx + pw / 2, cy + ph / 2, cx - pw / 2, cy + ph / 2, r);
    g.arcTo(cx - pw / 2, cy + ph / 2, cx - pw / 2, cy - ph / 2, r);
    g.arcTo(cx - pw / 2, cy - ph / 2, cx + pw / 2, cy - ph / 2, r);
    g.closePath();
    g.fillStyle = fill; g.fill();
    g.lineWidth = ph * 0.07; g.strokeStyle = "#1b1b1b"; g.stroke();
  };
  const heart = (x, y, s, col) => {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath();
    g.moveTo(0, 0.35);
    g.bezierCurveTo(-0.9, -0.25, -0.45, -0.95, 0, -0.45);
    g.bezierCurveTo(0.45, -0.95, 0.9, -0.25, 0, 0.35);
    g.fillStyle = col; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.restore();
  };
  const bell = (x, y, s, ang) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.beginPath();
    g.moveTo(-0.5, 0.35); g.quadraticCurveTo(-0.45, -0.55, 0, -0.6);
    g.quadraticCurveTo(0.45, -0.55, 0.5, 0.35); g.closePath();
    g.fillStyle = "#ffd23f"; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.beginPath(); g.arc(0, 0.45, 0.13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.restore();
  };
  const label = (txt, x, y, size, col) => {
    // motor Nunito'yu "CizgiFont" adıyla yükler
    g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
    g.lineWidth = size * 0.12; g.strokeStyle = "#1b1b1b"; g.strokeText(txt, x, y);
    g.fillStyle = col; g.fillText(txt, x, y);
  };

  // İki rozet için ORTAK ölçüler
  const cy = h * CTA_Y, ph = h * 0.055, pw = w * 0.5;
  const iconX = -w * 0.17, textX = -w * 0.115, textSize = ph * 0.5;

  // BEĞEN — Takip et ile aynı boyut
  if (f >= likeStart && f < likeEnd) {
    const t = (f - likeStart) / fps;
    const out = Math.max(0, (f - (likeEnd - 8)) / 8); // son 8 karede küçülerek çık
    const s = pop(t / 0.5) * (1 - out);
    if (s > 0.01) {
      g.save(); g.translate(w / 2, cy); g.scale(s, s);
      pill(0, 0, pw, ph, "#ffffff");
      // kalp 2 kez belirgin atar (0,7 sn ve 1,4 sn), sonra hafif nabız
      const bump = (c) => Math.exp(-Math.pow((t - c) / 0.09, 2));
      const beat = 1 + 0.45 * bump(0.7) + 0.45 * bump(1.4) + 0.05 * Math.max(0, Math.sin(t * 6));
      heart(iconX, 0, ph * 0.5 * beat, "#e63946");
      label("Beğen", textX, ph * 0.04, textSize, "#1b1b1b");
      g.restore();
      // her atışta kalpten yükselen küçük kalpler
      [0.7, 1.4].forEach((c) => {
        for (let k = 0; k < 3; k++) {
          const tt = t - c - k * 0.12;
          if (tt > 0 && tt < 1.0) heart(w / 2 + iconX + (k - 1) * w * 0.035, cy - ph * 0.3 - tt * h * 0.05, ph * 0.28 * (1 - tt) * s, "#ff6b81");
        }
      });
    }
  }

  // TAKİP ET
  if (f >= followStart) {
    const t = (f - followStart) / fps;
    const s = pop(t / 0.5);
    g.save(); g.translate(w / 2, cy); g.scale(s, s);
    pill(0, 0, pw, ph, "#e63946");
    bell(iconX, 0, ph * 0.5, Math.sin(t * 14) * 0.35 * Math.exp(-t * 1.5)); // zil sallanır
    label("Takip et", textX, ph * 0.04, textSize, "#ffffff");
    g.restore();
  }
}
