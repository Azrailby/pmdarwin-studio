// Uçakta Kabin Basıncı Düşse Kaç Saniyen Var? — PMDARWIN (Barış anlatıcı sesi). Kaynak: ABD Federal Havacılık İdaresi (FAA).
// PLAN:
// hook — kabin sise boğulur, oksijen maskeleri iner, yolcu ve yanındaki çocuk şaşkın; kronometre; "UÇAKTA KABİN BASINCI DÜŞSE KAÇ SANİYEN VAR?"
// oxygen — 2D: irtifa göstergesi "11 KM", seyrek O₂ baloncukları → kronometre "30–60 SANİYE" geri sayar
// rule — yolcu önce kendi maskesini takar, sonra çocuğa takar; maddeler "1. ÖNCE KENDİ MASKEN · 2. SONRA YANINDAKİ"
// faint — maskesiz sersemleyen yolcu (yıldızlar), çocuk korkmuş "BAYILIRSAN YARDIM EDEMEZSİN"
// you — düşünen yolcu "SEN OLSAN NE YAPARDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "oxygen", "rule", "faint", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
let R = {};

function mask(E) { const g = E.group(null, [0, -50, 0]); E.cyl(0.006, 0.006, 0.6, E.mat("#e8e8e8"), [0, 0, 0], { parent: g, seg: 4 }); E.cyl(0.08, 0.055, 0.09, E.mat("#ffd23a"), [0, -0.05, 0], { parent: g, seg: 12 }); return g; }
export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.carpet ? T.carpet("#3a4a6a") : T.planks("#3a4a6a"), 600, 0.25, [0, -0.02, 0]);
  const wall = E.mat("#e8eaee"), seatM = E.mat("#2a4a8a"), seatB = E.mat("#1a3060");
  E.box(0.1, 2.4, 30, wall, [-2.0, 0, -12]); E.box(0.1, 2.4, 30, wall, [2.0, 0, -12]); E.box(4.2, 0.1, 30, E.mat("#f4f4f6"), [0, 2.4, -12]);
  for (const s of [-1, 1]) E.box(0.9, 0.4, 30, E.mat("#dcdee4"), [s * 1.55, 1.95, -12]);
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { const w = E.plane(0.3, 0.42, E.flat("#9ac8f0"), [s * 1.94, 1.35, 2 - i * 2.0], { rot: [0, -s * Math.PI / 2, 0], noShadow: true }); w.userData.noink = true; }
  for (let r = 0; r < 12; r++) for (const x of [-1.45, -0.85, 0.85, 1.45]) { const z = 1.2 - r * 2.0; E.box(0.5, 0.45, 0.5, seatM, [x, 0.0, z]); E.box(0.5, 0.75, 0.12, seatB, [x, 0.45, z - 0.25]); }
  R.masks = []; for (let i = 0; i < 6; i++) R.masks.push(mask(E));
  R.m1 = mask(E); R.m2 = mask(E);
  E.actor("yolcu", { skin: "#e8b890", shirt: "#3a8a6a", pants: "#3a3a4a", hair: "short", hairCol: "#2a1a10", beard: true, seed: 1181 });
  E.actor("cocuk", { skin: "#f0c8a0", shirt: "#e8c030", pants: "#3a5ab0", hair: "bun", hairCol: "#6a3a1a", build: "kid", seed: 1182 });
}

function reset() { hide(R.masks, R.m1, R.m2); }
const HOOK_CAM = { pos: [0.7, 1.4, 4.4], look: [1.12, 0.95, 0.5], fov: 50 };
const hookOv = (a = 1) => all(line("UÇAKTA KABİN BASINCI", 300, "#ffffff", 92, a), line("DÜŞSE", 410, "#ff8a5a", 110, a), line("KAÇ SANİYEN VAR?", 520, ACC, 104, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const pax = (o, stz = st) => A.push({ id: "yolcu", pos: [0.85, 0.0, 1.35], st: stz(1181, { legs: "sit", ...o }) });
  const kid = (o, stz = st) => A.push({ id: "cocuk", pos: [1.45, 0.15, 1.35], st: stz(1182, { legs: "sit", ...o }) });
  const masks = (q) => R.masks.forEach((m, i) => put(m, [-1.45, -0.85, 0.85, 1.45, 0.85, -0.85][i], 2.35 - 0.55 * Math.min(1, q) + 0.03 * Math.sin(f / 5 + i), [0.9, 0.9, -0.2, -0.2, -1.1, -1.1][i], 0, 1));
  const onFace = (m, x, y) => put(m, x, y, 1.62, 0, 1.8);
  const hookScene = (t, stz) => { pax({ face: "shock", arms: "up" }, stz); kid({ face: "scared", arms: "hang" }, stz); masks(0.3 + Math.min(0.7, t / 40)); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.75, 1.4, 4.0], look: [1.12, 0.95, 0.5], fov: 50 }], { creep: 0 });
      cam.pos[0] += 0.02 * Math.sin(f * 2.3); focusPt = [1.1, 1.2, 1.35];
      overlay = all(fog(0.28 + 0.06 * Math.sin(f / 9)), hookOv(1), watch(f, 1450, 1, null));
      break;
    }
    case "oxygen": {
      const S2 = sw(8) - 3, q = X.span(f, S2, sh.f1);
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, ...HOOK_CAM }]);
      overlay = all(tint("#0e1830", 0.95), f < S2 ? alt(f, X.span(f, sh.f0, sh.f0 + 8)) : watch(f, 960, X.span(f, S2, S2 + 6), 60 - 30 * q, 1.6), line("YÜKSEK İRTİFADA", 300, "#ffffff", 100, X.span(f, sh.f0, sh.f0 + 6) * (f < S2 ? 1 : 0)), line("OKSİJEN ÇOK AZ", 412, "#8ac8ff", 104, X.span(f, sw(3) - 3, sw(3) + 5) * (f < S2 ? 1 : 0)),
        f >= S2 ? line("BİLİNCİN GİDEBİLİR", 300, "#ffffff", 100, X.span(f, S2, S2 + 6)) : null, f >= S2 ? line("30–60 SANİYEDE", 412, "#ff6a5a", 110, X.span(f, sw(9) - 3, sw(9) + 5)) : null);
      break;
    }
    case "rule": {
      const t1 = sw(4) - 3, t2 = sw(8) - 3;
      pax({ face: "determined", arms: f > t2 ? "reach" : f > t1 ? "chin" : "up" }); kid({ face: f > t2 + 15 ? "happy" : "scared", arms: "hang" });
      masks(1);
      if (f > t1) onFace(R.m1, 0.85, 1.12 + 0.5 * (1 - X.span(f, t1, t1 + 12))); if (f > t2) onFace(R.m2, 1.45, 0.9 + 0.6 * (1 - X.span(f, t2, t2 + 14)));
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, pos: [0.8, 1.4, 3.8], look: [1.12, 0.95, 0.5], fov: 50 }]);
      focusPt = [1.1, 1.2, 1.35];
      overlay = all(line("KURAL NET", 300, "#ffffff", 120, X.span(f, sh.f0, sh.f0 + 6)), bullets(["1. ÖNCE KENDİ MASKEN", "2. SONRA YANINDAKİ"], 1380, [X.span(f, t1, t1 + 6), X.span(f, t2, t2 + 6)], "#ffffff", "rgba(26,110,60,.92)", 60));
      break;
    }
    case "faint": {
      pax({ face: "sleep", arms: "hang", headTilt: 14, blink: 0 }); kid({ face: "scared", arms: "hang" }); masks(1);
      FX.push({ kind: "stars", t: pm(f / 30), pos: [0.85, 2.0, 1.4], size: 0.45 });
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, pos: [0.8, 1.4, 3.9], look: [1.12, 0.95, 0.5], fov: 50 }]);
      focusPt = [1.1, 1.2, 1.35];
      overlay = all(tint("#1a1a2a", 0.15 + 0.1 * Math.sin(f / 6)), line("SEN BAYILIRSAN", 300, "#ffffff", 110, X.span(f, sh.f0, sh.f0 + 6)), line("KİMSEYE YARDIM EDEMEZSİN", 412, "#ff6a5a", 80, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "you": {
      pax({ face: "think", arms: "chin" }); kid({ face: "neutral", arms: "hang" });
      FX.push({ kind: "question", pos: [0.6, 2.0, 1.4], size: 0.3 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, pos: [0.75, 1.4, 4.0], look: [1.12, 0.95, 0.5], fov: 50 }]);
      focusPt = [1.1, 1.2, 1.35];
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 116), line("NE YAPARDIN?", 415, ACC, 116, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        pax({ face: "happy", arms: "wave", phase: f / 12 }); kid({ face: "happy", arms: "wave", phase: f / 10 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.75, 1.4, 4.0], look: [1.12, 0.95, 0.5], fov: 50 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [1.1, 1.2, 1.35];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [1.1, 1.2, 1.35];
        overlay = all(fog(0.28), tint("#ffffff", 0.4 * (1 - back)), hookOv(back), watch(0, 1450, back, null));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
const fog = (a) => (g, w, h) => { g.save(); g.fillStyle = `rgba(235,240,248,${a})`; g.fillRect(0, 0, w, h); g.restore(); };
// kronometre: sec null → "?"
const watch = (f, y, a, sec, sc = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080 * sc, cx = 540 * (w / 1080), cy = y * (w / 1080), r = 120 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 12 * k; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = INKC; g.fillRect(cx - 20 * k, cy - r - 36 * k, 40 * k, 30 * k);
  const an = sec == null ? f / 6 : -Math.PI / 2 + (sec / 60) * Math.PI * 2; if (sec != null) { g.fillStyle = "rgba(255,80,60,.35)"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * 0.9, -Math.PI / 2, an); g.closePath(); g.fill(); }
  g.strokeStyle = "#e0302a"; g.lineWidth = 9 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(sec == null ? an : an) * r * 0.8, cy + Math.sin(an) * r * 0.8); g.stroke();
  g.fillStyle = INKC; g.font = FONT(900, 54 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(sec == null ? "?" : Math.round(sec) + " sn", cx, cy + r * 0.45); g.restore(); };
// irtifa: dağ + uçak + seyrek O₂
const alt = (f, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "#3a4a6a"; g.beginPath(); g.moveTo(0, 1500 * k); g.lineTo(380 * k, 1150 * k); g.lineTo(560 * k, 1320 * k); g.lineTo(820 * k, 1050 * k); g.lineTo(1080 * k, 1500 * k); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,.5)"; g.setLineDash([16 * k, 12 * k]); g.lineWidth = 5 * k; g.beginPath(); g.moveTo(140 * k, 640 * k); g.lineTo(140 * k, 1500 * k); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#ffffff"; g.font = FONT(900, 70 * k); g.textAlign = "left"; g.fillText("11 KM", 170 * k, 660 * k);
  g.save(); g.translate(560 * k, 640 * k); g.fillStyle = "#e8ecf4"; g.beginPath(); g.ellipse(0, 0, 160 * k, 36 * k, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-20 * k, 0); g.lineTo(-90 * k, 110 * k); g.lineTo(-40 * k, 110 * k); g.lineTo(40 * k, 0); g.fill(); g.restore();
  for (let i = 0; i < 6; i++) { const x = (200 + hsh(i, 1) * 700) * k, y = (780 + hsh(i, 2) * 260 + 20 * Math.sin(f / 15 + i)) * k; g.fillStyle = "#8ac8ff"; g.beginPath(); g.arc(x, y, 34 * k, 0, 7); g.fill(); g.fillStyle = INKC; g.font = FONT(900, 30 * k); g.textAlign = "center"; g.fillText("O₂", x, y + 10 * k); }
  g.restore(); };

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
