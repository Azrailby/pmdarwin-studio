// Venüs'e insen — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA.
// PLAN:
// hook — turuncu Venüs yüzeyinde terleyen astronot, "VENÜS'E İNSEN KAÇ SANİYE YAŞARSIN?"
// heat — kurşun blok erir, termometre 460 °C'ye fırlar
// press — dört yandan basınç okları, teneke kutu ezilir, "DENİZİN 1 KM ALTI GİBİ EZİLİRSİN"
// acid — sarı sülfürik asit bulutları altında astronot, "SÜLFÜRİK ASİT BULUTU"
// probe — Sovyet iniş robotu, sayaç 2 saate kadar sayar, ışığı söner
// you — "SEN VENÜS'E GİDER MİYDİN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 22, CTA_Y = 0.068;

const NAMES = ["hook", "heat", "press", "acid", "probe", "you", "cta"];
const INKC = "#1a0e08", ACC = "#ffd24a", CARDBG = "rgba(30,14,8,.88)", SUBC = "#ffe8d8";
const VY = 200;   // Venüs yüzeyi
let R = {};

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6aa84a"), 600, 0.25, [0, -0.02, 0]);
  E.box(160, 1, 160, E.mat("#ffffff", { map: T.dirt("#b86a32") }), [0, VY - 1, 0]);
  for (let i = 0; i < 26; i++) E.sphere(0.2 + hsh(i, 1) * 0.6, E.mat(hsh(i, 2) < 0.5 ? "#8a4a2a" : "#6a3a22"), [-12 + hsh(i, 3) * 24, VY, -2 - hsh(i, 4) * 24], { seg: 7, scale: [1.3, 0.55, 1] });
  for (let i = 0; i < 5; i++) { const c = E.cone(6 + hsh(i, 5) * 6, 5 + hsh(i, 6) * 6, E.mat("#9a5a32"), [-50 + i * 25, VY - 1, -70 - hsh(i, 7) * 20], { seg: 7 }); c.castShadow = false; }
  R.clouds = []; for (let i = 0; i < 6; i++) { const c = E.cloud(-30 + i * 12, VY + 18 + hsh(i, 8) * 6, -50, 1.4, i + 2); c.material.color.set("#f0d060"); R.clouds.push(c); }
  E.actor("astro", { skin: "#f0c8a0", shirt: "#f4f4f6", jacket: "#e8e8ee", pants: "#e8e8ee", shoes: "#8a8a92", hat: "helmet", hatCol: "#f4f4f8", seed: 1091 });
  // kurşun külçe + birikinti
  R.lead = E.group(null, [0, -50, 0]); E.box(0.5, 0.25, 0.3, E.mat("#8a8e98", { map: T.metal("#8a8e98") }), [0, 0, 0], { parent: R.lead });
  E.label(T.sign("Pb", { bg: "#8a8e98", fg: "#ffffff", size: 220, border: null }), 0.2, 0.12, [0, 0.13, 0.152], { parent: R.lead });
  R.puddle = E.cyl(1, 1, 0.02, E.mat("#b8bcc8"), [0, -50, 0], { seg: 24 });
  // kutu (basınç)
  R.can = E.group(null, [0, -50, 0]); E.cyl(0.18, 0.18, 0.55, E.mat("#d03a3a"), [0, 0, 0], { parent: R.can, seg: 18 }); E.cyl(0.17, 0.17, 0.03, E.mat("#c8c8d0"), [0, 0.55, 0], { parent: R.can, seg: 18 });
  // iniş robotu
  R.probe = E.group(null, [0, -50, 0]);
  const pm1 = E.mat("#c8c8d0", { map: T.metal("#c8c8d0") });
  E.cyl(0.55, 0.55, 0.7, pm1, [0, 0.35, 0], { parent: R.probe, seg: 20 }); E.cyl(0.85, 0.85, 0.08, E.mat("#9a9aa2"), [0, 0.3, 0], { parent: R.probe, seg: 24 });
  E.cone(0.35, 0.4, pm1, [0, 1.05, 0], { parent: R.probe, seg: 16 }); E.cyl(0.03, 0.03, 0.6, E.mat("#6a6a72"), [0, 1.4, 0], { parent: R.probe, seg: 6 });
  for (let i = 0; i < 3; i++) { const a = i * 2.094; const l = E.cyl(0.04, 0.04, 0.6, E.mat("#6a6a72"), [Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65], { parent: R.probe, seg: 6 }); l.rotation.z = Math.cos(a) * 0.4; l.rotation.x = -Math.sin(a) * 0.4; }
  R.led = E.sphere(0.07, E.flat("#3aff6a", { fog: false }), [0, 0.75, 0.56], { parent: R.probe, seg: 8 }); R.led.userData.noink = true;
}

const VEN = (X) => ({ ...X.LIGHTS.golden, sun: "#ffd0a0", sunI: 1.2, az: -40, el: 35, sky: "#ffc890", ground: "#6a3a22", hemiI: 0.9, amb: 0.3, top: "#b8582a", bot: "#f0a860", fog: "#d88a48", fogNear: 12, fogFar: 90, card: "#ffe0c8", sat: 1.1, warm: 0.08, con: 1.06, vig: 0.42 });
function reset() { hide(R.lead, R.puddle, R.can, R.probe); R.led.material.color.set("#3aff6a"); }
const astro = (A, st, o = {}, x = 0) => A.push({ id: "astro", pos: [x, VY, -1.3], st: st(1091, o) });
// termometre (sağda): lv 0..1
const thermo = (lv, txt, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 900 * k, y0 = 560 * k, H = 620 * k; g.save(); g.globalAlpha = a; g.lineWidth = 8 * k; g.strokeStyle = INKC; g.fillStyle = "#ffffff";
  g.beginPath(); g.roundRect(x - 34 * k, y0, 68 * k, H, 34 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y0 + H + 30 * k, 60 * k, 0, 7); g.fillStyle = "#e8302a"; g.fill(); g.stroke();
  g.fillStyle = "#e8302a"; const hh = (H - 30 * k) * lv; g.fillRect(x - 20 * k, y0 + H - hh, 40 * k, hh + 10 * k);
  g.font = FONT(900, 64 * k); g.textAlign = "right"; g.textBaseline = "middle"; g.lineWidth = 12 * k; g.strokeText(txt, x - 60 * k, y0 + H - hh); g.fillStyle = "#ffffff"; g.fillText(txt, x - 60 * k, y0 + H - hh); g.restore(); };

const HOOK_CAM = { pos: [0.35, VY + 1.65, 2.6], look: [0.2, VY + 1.45, -1.3], fov: 50 };
const hookOv = (a = 1) => hookQ("VENÜS'E İNSEN", "KAÇ SANİYE YAŞARSIN?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = VEN(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => { astro(A, stz, { face: "scared", arms: "up", tilt: 3 * Math.sin(t * 0.9) }); FX.push({ kind: "sweat", pos: [0.45, VY + 2.0, -1.3], size: 0.25 }); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, VY + 1.6, 2.2], look: [0.2, VY + 1.45, -1.3], fov: 50 }], { creep: 0 });
      focusPt = [0, VY + 1.4, -1.3];
      overlay = all(tint("#ff8a2a", 0.1), hookOv(), line("BİRKAÇ SANİYE BİLE…", 1520, "#ffffff", 70, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "heat": {
      const K = sw(6) - 3; // "kurşunu"
      const lv = X.smooth(X.span(f, sh.f0, sw(5))), m = X.smooth(X.span(f, K, sh.f1 - 4));
      put(R.lead, 0, VY + 0.125 * (1 - m * 0.9), -0.4, 0.3, [1, Math.max(0.05, 1 - m * 0.9), 1]); R.lead.position.y = VY;
      put(R.puddle, 0, VY + 0.005, -0.4, 0, [0.2 + 0.5 * m, 1, 0.15 + 0.35 * m]);
      FX.push({ kind: "puff", t: pm(f / 30), pos: [0.1, VY + 0.6, -0.4], size: 0.4 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, VY + 1.2, 1.6], look: [0.1, VY + 0.5, -0.4], fov: 50 }, { f: sh.f1, pos: [0.25, VY + 1.0, 1.2], look: [0.1, VY + 0.4, -0.4], fov: 50 }]);
      focusPt = [0, VY + 0.2, -0.4];
      overlay = all(tint("#ff5a1a", 0.12 + 0.1 * lv), line("YÜZEY", 330, "#ffffff", 120), thermo(lv, Math.round(460 * lv) + "°C"), line("KURŞUN ERİR!", 1400, "#ffd0a0", 90, X.span(f, K, K + 6)));
      break;
    }
    case "press": {
      const D = sw(5) - 3; // "denizin"
      const c = X.smooth(X.span(f, sh.f0 + 6, D));
      put(R.can, 0, VY, -0.6, 0.2, [1 - 0.45 * c, 1 - 0.55 * c, 1 - 0.45 * c]);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, VY + 0.9, 1.3], look: [0.05, VY + 0.35, -0.6], fov: 50 }, { f: sh.f1, pos: [0.2, VY + 0.85, 1.0], look: [0.05, VY + 0.3, -0.6], fov: 50 }]);
      focusPt = [0, VY + 0.3, -0.6];
      const arr = all(...[-1, 1].map((s) => arrow2d(540 + s * 300, 520, 540 + s * 150, 820, "#ffffff", 1, 20)), arrow2d(540, 460, 540, 700, "#ffffff", 1, 22));
      overlay = f < D ? all(tint("#ff6a2a", 0.1), line("HAVA BASINCI", 330, "#ffffff", 115), arr, bigNum("90 KAT", 1400, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 5)))
        : all(tint("#1a4a8a", 0.35 * X.span(f, D, D + 10)), line("DENİZİN 1 KM ALTI", 330, "#9ad8ff", 105), arr, line("GİBİ EZİLİRSİN", 1400, "#ffffff", 95, X.span(f, sw(10) - 3, sw(10) + 5)));
      break;
    }
    case "acid": {
      R.clouds.forEach((c, i) => { c.position.x = -30 + i * 12 + 3 * Math.sin(f / 60 + i); });
      astro(A, st, { face: "nervous", arms: "up", look: -0.5 }, -0.3);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, VY + 1.2, 3.6], look: [0, VY + 5, -30], fov: 52 }, { f: sh.f1, pos: [0.4, VY + 1.3, 3.2], look: [0, VY + 7, -30], fov: 52 }]);
      focusPt = [0, VY + 1.2, -1.3];
      overlay = all(tint("#e8c83a", 0.14), line("GÖKYÜZÜNDE", 330, "#ffffff", 120), line("SÜLFÜRİK ASİT BULUTU", 450, "#f0e05a", 95, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "probe": {
      const T2 = sw(8) - 3; // "iki saat"
      const run = X.span(f, sh.f0 + 6, sh.f1 - 10), dead = run >= 1;
      put(R.probe, 0, VY + 0.3, -1.0, 0.5 + 0.2 * Math.sin(f / 50), 1);
      R.led.material.color.set(dead ? "#3a2a2a" : (Math.floor(f / 8) % 2 ? "#3aff6a" : "#1a8a3a"));
      if (dead) FX.push({ kind: "puff", t: pm(f / 20), pos: [0.3, VY + 1.5, -0.8], size: 0.5 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, VY + 1.6, 3.4], look: [0, VY + 0.9, -1.0], fov: 50 }, { f: sh.f1, pos: [0.4, VY + 1.4, 2.6], look: [0, VY + 0.8, -1.0], fov: 50 }]);
      focusPt = [0, VY + 0.8, -1.0];
      const mins = Math.round(127 * run);
      overlay = all(tint("#ff8a2a", 0.08), line("EN DAYANIKLI ROBOT", 330, "#ffffff", 105), bigNum(`${Math.floor(mins / 60)} SA ${String(mins % 60).padStart(2, "0")} DK`, 1390, dead ? "#ff6a5a" : "#ffffff", 100, X.span(f, sh.f0, sh.f0 + 6)), card("VENERA 13", "Yüzeyde 127 dakika dayandı", X.span(f, T2, T2 + 6)));
      break;
    }
    case "you": {
      astro(A, st, { face: "think", arms: "shrug" }, 0.1);
      FX.push({ kind: "question", pos: [0.65, VY + 2.4, -1.3], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, VY + 1.65, 2.2], look: [0.15, VY + 1.4, -1.3], fov: 50 }, { f: sh.f1, pos: [0.2, VY + 1.65, 1.8], look: [0.15, VY + 1.4, -1.3], fov: 50 }]);
      focusPt = [0.1, VY + 1.4, -1.3];
      overlay = all(tint("#ff8a2a", 0.06), line("SEN VENÜS'E", 330, "#ffffff", 125), line("GİDER MİYDİN?", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        astro(A, st, { face: "smileOpen", arms: "wave", phase: f / 12 }, 0.1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, VY + 1.65, 1.8], look: [0.15, VY + 1.4, -1.3], fov: 50 }, { f: LOOP, pos: [0.2, VY + 1.65, 1.6], look: [0.15, VY + 1.4, -1.3], fov: 50 }]);
        focusPt = [0.1, VY + 1.4, -1.3];
        overlay = all(tint("#ff8a2a", 0.06), bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, VY + 1.4, -1.3];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), tint("#ff8a2a", 0.1), hookOv(back));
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
