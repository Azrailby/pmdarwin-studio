// Uykuda örümcek yutmak efsanesi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Scientific American; Burke Müzesi (Washington Üniv.).
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "myth", "danger", "vibe", "trap", "nosource", "sleep", "maybe"];
const INKC = "#0e0c18", ACC = "#ffd24a", CARDBG = "rgba(14,14,30,.88)", SUBC = "#e6e6ff";
const BZ = -1.5;        // yatak
const SLX = 0, SLY = -0.14, SLZ = -2.3; // uyuyan kartı: battaniyeden yalnız baş çıkar
const HX = 0, HY = 1.32; // baş konumu (yaklaşık)
const LX = 40;          // kütüphane
let R = {};

function makeSpider(E) {
  const g = E.group(null, [0, -50, 0]), b = E.mat("#1e1a22"), b2 = E.mat("#2e2834");
  E.sphere(0.06, b, [0, 0, -0.05], { parent: g, seg: 12, scale: [1, 0.85, 1.2] });
  E.sphere(0.04, b2, [0, 0, 0.04], { parent: g, seg: 10 });
  for (const s of [-1, 1]) { E.sphere(0.015, E.mat("#ffffff"), [s * 0.016, 0.02, 0.075], { parent: g, seg: 6 }); E.sphere(0.008, E.mat("#000000"), [s * 0.016, 0.022, 0.087], { parent: g, seg: 6 }); }
  g.userData.legs = [];
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const lg = E.group(g, [s * 0.03, 0, 0.03 - i * 0.025]); const l1 = E.cyl(0.005, 0.005, 0.08, b, [s * 0.04, 0.02, 0], { parent: lg, seg: 4, center: true }); l1.rotation.z = s * -1.0; const l2 = E.cyl(0.004, 0.004, 0.08, b, [s * 0.085, -0.02, 0], { parent: lg, seg: 4, center: true }); l2.rotation.z = s * 0.5; lg.rotation.y = s * (i - 1.5) * 0.35; lg.userData = { s, i }; g.userData.legs.push(lg); }
  return g;
}
function wiggle(sp, f, k = 1) { sp.userData.legs.forEach((lg) => { const { s, i } = lg.userData; lg.rotation.z = k * 0.25 * Math.sin(f * 0.8 + i * 1.7 + (s > 0 ? 1 : 0)); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.planks("#6a4a3a"), 600, 0.3, [0, -0.03, 0]);
  // ---- yatak odası (gece) ---- yatak z ekseninde, başucu arkada; kamera ayak ucundan bakar
  S.room({ x: 0.3, z: -1, w: 6, d: 4.6, h: 3.2, wall: T.wallpaper("#3a4a72", "#34426a", "dots"), floor: T.planks("#6a4a3a"), door: false, window: true, night: true });
  const wd = E.mat("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.6, 0.45, 2.4, wd, [0, 0, -1.5]);
  E.box(1.6, 1.3, 0.12, wd, [0, 0, -2.72]);
  E.box(1.5, 0.2, 2.3, E.mat("#e8e4f0"), [0, 0.45, -1.5]);
  E.box(1.0, 0.3, 0.4, E.mat("#f4f0f8"), [0, 0.62, -2.45]);
  E.box(1.56, 0.32, 1.95, E.mat("#5a8ad0"), [0, 0.62, -1.32]);
  E.box(1.56, 0.06, 0.12, E.mat("#f0f0f8"), [0, 0.92, -2.24]);
  E.box(0.5, 0.6, 0.45, E.mat("#8a6242", { map: T.wood("#8a6242") }), [1.2, 0, -2.3]);
  const lamp = E.group(null, [1.2, 0.6, -2.35]); E.cyl(0.05, 0.08, 0.3, E.mat("#d8c8a0"), [0, 0, 0], { parent: lamp, seg: 10 }); E.cone(0.16, 0.18, E.mat("#f4e0b0", { emissive: "#806a30", glow: 0.4 }), [0, 0.3, 0], { parent: lamp, seg: 12 });
  S.rug(0, 0.6, 3, 2, "#6a3a5a");
  E.actor("uyuyan", { skin: "#f0c8a0", shirt: "#e8a0b0", pants: "#5a6a9a", hair: "short", hairCol: "#3a2414", seed: 2911 });
  R.sp = []; for (let i = 0; i < 4; i++) R.sp.push(makeSpider(E));
  R.thread = E.cyl(0.003, 0.003, 1, E.flat("#e8e8f0"), [0, -50, 0], { seg: 4 }); R.thread.userData.noink = true;
  R.rings = []; for (let i = 0; i < 3; i++) { const r = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.3, 0.012, 6, 40), E.flat("#9ad8ff", { transparent: true, opacity: 0.8 })); r.userData.noink = true; E.add(r); R.rings.push(r); }
  // ---- kütüphane ----
  S.room({ x: LX, z: -1, w: 7, d: 5, h: 3.4, wall: T.wallpaper("#e8d8b8", "#dcc8a0", "stripe"), floor: T.planks("#8a5a36"), door: false, window: false });
  for (let i = 0; i < 4; i++) S.shelf(LX - 2.4 + i * 1.65, -3.2, { seed: 30 + i });
  S.desk(LX, -1.4, { col: "#6b4428" });
  for (let i = 0; i < 5; i++) E.box(0.42, 0.08, 0.3, E.mat(["#b8262e", "#2f5fb0", "#3f8a4a", "#e8a33c", "#6a4a8a"][i]), [LX - 0.6, 0.95 + i * 0.08, -1.3], { rot: [0, i * 0.2, 0] });
  E.actor("arastirmaci", { skin: "#e8b890", shirt: "#f4f0e8", pants: "#3a4a6a", hair: "bun", hairCol: "#2a1a10", glasses: true, seed: 2912 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.sp, R.thread, ...R.rings); }
const sleeper = (A, f, st, o = {}) => A.push({ id: "uyuyan", pos: [SLX, SLY, SLZ], blob: false, st: st(2911, { face: "sleep", headTilt: 4, ...o }) });
function hang(i, x, y, z, f, top = 3.1) { put(R.sp[i], x, y, z, 0.3 * Math.sin(f / 20), 1); R.sp[i].rotation.x = -Math.PI / 2 + 0.3; wiggle(R.sp[i], f, 0.6); const L = top - y; put(R.thread, x, y + 0.04, z, 0, [1, L, 1]); R.thread.position.y = y + 0.04; }

const HOOK_CAM = { pos: [0.25, 1.55, 0.2], look: [0.05, 1.38, -2.3], fov: 50 };
const hookOv = (a = 1) => hookQ("UYKUNDA YILDA 8 ÖRÜMCEK", "YUTUYOR MUSUN?", a, "#ffffff", ACC);
const night = (a = 0.22) => tint("#1a2a6a", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (yy) => { sleeper(A, f, st); hang(0, HX + 0.05, yy + 0.2, SLZ + 0.35, f); FX.push({ kind: "zzz", t: f / 30, pos: [HX + 0.45, 1.5, SLZ], size: 0.35 }); };

  switch (sh.name) {
    case "hook": {
      const yy = 1.6 - 0.2 * X.smooth(X.span(f, 0, sh.f1));
      hookScene(yy);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.22, 1.5, -0.1], look: [0.05, 1.3, -2.3], fov: 50 }], { creep: 0 });
      focusPt = [HX, 1.1, SLZ];
      const cnt = (g, w) => { const k = w / 1080, n = Math.min(8, Math.floor(X.span(f, sw(2), sw(3)) * 8.99)); if (f < sw(2)) return; g.save(); g.font = FONT(900, 70 * k); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.fillStyle = ACC; const t = "ÖRÜMCEK × " + n; g.strokeText(t, 540 * k, 1420 * k); g.fillText(t, 540 * k, 1420 * k); g.restore(); };
      overlay = all(night(), hookOv(), cnt);
      break;
    }
    case "myth": {
      const M = sw(4) - 2; // "efsane"
      const up = X.easeIn(X.span(f, M, sh.f1));
      sleeper(A, f, st); hang(0, HX + 0.05, 1.35 + up * 1.4, SLZ + 0.35, f);
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.55, 0.6], look: [0.05, 1.2, -2.3], fov: 50 }]);
      focusPt = [HX, 1.1, SLZ];
      overlay = all(night(), line("MERAK ETME…", 330, "#ffffff", 120), stampTxt("EFSANE!", 520, "#c0302a", 170, X.span(f, M, M + 8), -0.1));
      break;
    }
    case "danger": {
      sleeper(A, f, st);
      put(R.sp[1], 1.15, 0.62, -2.15, -1.6 + 0.2 * Math.sin(f / 10), 2.2); wiggle(R.sp[1], f, 0.8);
      if (f > sw(4) - 3) FX.push({ kind: "exclaim", pos: [1.15, 0.95, -2.1], size: 0.25 * X.back(X.span(f, sw(4) - 3, sw(4) + 5)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.75, 0.8, -1.3], look: [0.2, 0.95, -2.3], fov: 52 }, { f: sh.f1, pos: [1.7, 0.82, -1.45], look: [0.2, 0.95, -2.3], fov: 52 }]);
      focusPt = [1.15, 0.7, -2.15];
      overlay = all(night(0.18), line("ÖRÜMCEĞE GÖRE", 330, "#ffffff", 115), line("UYUYAN İNSAN = TEHLİKE", 450, "#ff6a5a", 95, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "vibe": {
      const B1 = sw(1) - 2, B2 = sw(4) - 2; // "kalp atışın", "horlaman"
      sleeper(A, f, st, { face: f >= B2 ? "laugh" : "sleep" });
      FX.push({ kind: "puff", t: pm(f / 40), pos: [HX + 0.12, 0.98, SLZ + 0.4], size: 0.3 });
      if (f >= B1) FX.push({ kind: "hearts", t: pm(f / 30), pos: [-0.35, 1.15, -1.2], size: 0.45 * (1 + 0.15 * Math.sin(f / 3)) });
      if (f >= B2) { FX.push({ kind: "zzz", t: f / 30, pos: [HX + 0.5, 1.45, SLZ], size: 0.45 }); R.rings.forEach((r, i) => { const u = pm(f * 0.03 + i / 3); r.visible = true; r.position.set(HX, 1.0, SLZ + 0.3); r.scale.setScalar(0.5 + u * 5); r.material.opacity = 0.8 * (1 - u); }); }
      const go = X.span(f, sw(6), sh.f1);
      [[-1.3, 0.05, -0.6], [1.6, 0.05, -0.5], [1.9, 1.6, -3.25]].forEach(([x, y, z], i) => { put(R.sp[i + 1], x + (x > 0 ? 1 : -1) * go * 1.2, y, z + go * 0.5, x > 0 ? -1.2 : 1.2, 2.2); wiggle(R.sp[i + 1], f, 1); });
      const stage = f < B1 ? 0 : f < B2 ? 1 : 2;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.6, 2.3], look: [0.05, 0.85, -1.6], fov: 52 }, { f: sh.f1, pos: [0.1, 1.65, 2.8], look: [0.05, 0.85, -1.6], fov: 52 }]);
      focusPt = [0, 0.9, -1.8];
      overlay = all(night(0.2), line(["NEFESİN", "KALP ATIŞIN", "HORLAMAN"][stage], 330, ["#ffffff", "#ff7a8a", "#9ad8ff"][stage], 125), line("TİTREŞİM = UZAK DUR!", 450, ACC, 105, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "trap": {
      sleeper(A, f, st, { face: "sleep" });
      put(R.sp[0], HX + 0.3, 1.0, SLZ + 0.45, 0.6, 1.2); wiggle(R.sp[0], f, 0.4);
      if (f > sw(10)) FX.push({ kind: "cross", pos: [HX + 0.32, 1.12, SLZ + 0.5], size: 0.18 * X.back(X.span(f, sw(10), sw(10) + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.2, 1.3, -1.0], look: [HX + 0.08, 1.1, SLZ], fov: 50 }, { f: sh.f1, pos: [HX + 0.18, 1.28, -1.2], look: [HX + 0.08, 1.1, SLZ], fov: 50 }]);
      focusPt = [HX, 0.9, SLZ];
      overlay = all(night(0.18), line("AÇIK AĞIZ ONLAR İÇİN", 330, "#ffffff", 100), bullets(["SICAK", "NEMLİ", "TUZAK!"], 1380, [X.span(f, sw(6) - 3, sw(6) + 4), X.span(f, sw(8) - 3, sw(8) + 4), X.span(f, sw(10) - 3, sw(10) + 4)]));
      break;
    }
    case "nosource": {
      light = "interior";
      A.push({ id: "arastirmaci", pos: [LX + 0.45, 0, -0.8], st: st(2912, { face: f > sw(5) ? "shock" : "think", arms: "holdR", prop: { kind: "magnifier" }, look: -0.5 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.1, 1.45, 3.0], look: [LX, 1.25, -1.2], fov: 50 }, { f: sh.f1, pos: [LX + 0.1, 1.45, 2.6], look: [LX, 1.25, -1.2], fov: 50 }]);
      focusPt = [LX, 1.3, -1];
      overlay = all(line("BİLİMSEL KAYNAK?", 330, "#ffffff", 120), stampTxt("YOK!", 500, "#c0302a", 170, X.span(f, sw(5) - 2, sw(5) + 6), -0.1), card("ARAŞTIRILDI", "İddiayı destekleyen çalışma yok"));
      break;
    }
    case "sleep": {
      sleeper(A, f, st, { face: "sleep" });
      FX.push({ kind: "zzz", t: f / 30, pos: [HX + 0.45, 1.5, SLZ], size: 0.4 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.6, 1.8], look: [0.05, 0.9, -1.8], fov: 52 }, { f: sh.f1, pos: [0.2, 1.55, 1.2], look: [0.05, 0.95, -1.9], fov: 52 }]);
      focusPt = [0, 1, SLZ];
      overlay = all(night(0.2), line("BU GECE", 330, "#ffffff", 125), line("RAHAT UYUYABİLİRSİN", 450, "#9ad8ff", 105, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "maybe": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        sleeper(A, f, st, { face: "nervous" });
        put(R.sp[2], 0.62, 1.32, -2.62, -0.2, 2.0); wiggle(R.sp[2], f, 0.3);
        FX.push({ kind: "question", pos: [0.68, 1.62, -2.55], size: 0.2 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 1.35, -0.6], look: [0.3, 1.1, -2.4], fov: 50 }, { f: LOOP, pos: [0.33, 1.33, -0.8], look: [0.3, 1.1, -2.4], fov: 50 }]);
        focusPt = [0.3, 1.1, -2.4];
        overlay = all(night(0.2), line("BÜYÜK İHTİMALLE…", 340, ACC, 120));
      } else {
        hookScene(1.6);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [HX, 1.1, SLZ];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), night(0.22 * back), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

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
