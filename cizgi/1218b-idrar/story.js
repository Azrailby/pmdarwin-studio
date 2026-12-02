// Çölde idrar içmek — PMDARWIN (Barış anlatıcı sesi). Kaynak: ABD Ordusu Hayatta Kalma Kılavuzu FM 21-76.
// Güvenlik konusu: doğru davranış ekranda madde madde. Organlar yalnız sembolik şema.
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "movie", "drink", "dont", "salts", "kidney", "faster", "right"];
const INKC = "#1e1408", ACC = "#ffcf3a", CARDBG = "rgba(34,22,10,.88)", SUBC = "#fff0d0";
const LX = 50; // şema odası
let R = {};

function makeBottle(E) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.07, 0.07, 0.24, E.mat("#e8f4ff", { transparent: true, opacity: 0.45 }), [0, 0, 0], { parent: g, seg: 14 });
  E.cyl(0.062, 0.062, 0.15, E.mat("#e8d040"), [0, 0.01, 0], { parent: g, seg: 14 });
  E.cyl(0.03, 0.05, 0.06, E.mat("#e8f4ff", { transparent: true, opacity: 0.5 }), [0, 0.24, 0], { parent: g, seg: 12 });
  E.cyl(0.033, 0.033, 0.03, E.mat("#3a6ad0"), [0, 0.3, 0], { parent: g, seg: 12 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#e9cf94"), 600, 0.2, [0, -0.02, 0]);
  for (let i = 0; i < 12; i++) { const a = i * 1.9, r = 14 + (i % 4) * 9; const d = E.sphere(8 + (i % 3) * 4, E.mat(["#e8c888", "#dfbe7a", "#f0d49a"][i % 3]), [Math.cos(a) * r, -3.5, -12 - Math.abs(Math.sin(a)) * r], { seg: 20 }); d.scale.y = 0.45; d.castShadow = false; }
  R.sun = E.sphere(5, E.flat("#fff4c0", { fog: false }), [-25, 45, -120], { seg: 20 });
  // kaya çıkıntısı (gölge)
  E.box(3.2, 2.4, 1.4, E.mat("#b87a4a"), [2.2, 0, -2.6]);
  E.box(3.4, 0.5, 2.6, E.mat("#a86a3a"), [2.0, 2.3, -1.6]);
  E.box(1.0, 2.3, 1.0, E.mat("#b87a4a"), [3.6, 0, -0.8]);
  for (let i = 0; i < 6; i++) E.sphere(0.25 + (i % 3) * 0.15, E.mat("#a8744a"), [-3 + i * 1.3, 0.05, -1.5 - (i % 2) * 2], { seg: 10, scale: [1.3, 0.6, 1] });
  // kaktüs
  for (const [x, z] of [[-2.8, -4], [5.5, -6]]) { E.cyl(0.22, 0.24, 2.2, E.mat("#4a8a3a"), [x, 0, z], { seg: 12 }); E.cyl(0.12, 0.12, 0.8, E.mat("#4a8a3a"), [x + 0.38, 0.9, z], { seg: 10 }); E.cyl(0.12, 0.12, 0.3, E.mat("#4a8a3a"), [x + 0.22, 0.95, z], { seg: 10, rot: [0, 0, Math.PI / 2] }); }
  R.bottle = makeBottle(E);
  // şema odası (LX)
  S.room({ x: LX, w: 8, d: 6, h: 4, wall: T.wallpaper("#f4ead6", "#ecdcc0"), floor: T.planks("#b8946a"), door: false, window: false });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [LX, -0.03, 0]);
  R.jar = [E.cyl(0.55, 0.55, 1.5, E.mat("#e8f4ff", { transparent: true, opacity: 0.25 }), [LX, 0.6, -0.6], { seg: 32 })];
  R.liquid = E.cyl(0.52, 0.52, 1.2, E.mat("#f0d850", { transparent: true, opacity: 0.45 }), [LX, 0.62, -0.6], { seg: 32 }); R.jar.push(R.liquid);
  R.jar.push(E.box(1.6, 0.6, 1.2, E.mat("#7a5a3a", { map: T.wood("#7a5a3a") }), [LX, 0, -0.6]));
  R.salts = []; for (let i = 0; i < 16; i++) R.salts.push(E.box(0.13, 0.13, 0.13, E.mat(i % 3 ? "#ffffff" : "#8a6a3a"), [0, -50, 0], { center: true }));
  R.kid = []; for (const s of [-1, 1]) { const k = E.sphere(0.42, E.mat("#b04a4a"), [LX + s * 0.75, 2.0, -1.8], { seg: 24, scale: [0.62, 1, 0.45] }); k.rotation.z = s * 0.25; R.kid.push(k); E.cyl(0.04, 0.04, 1.0, E.mat("#e0d8c0"), [LX + s * 0.45, 0.7, -1.8], { seg: 8 }); }
  R.drops = []; for (let i = 0; i < 14; i++) R.drops.push(E.sphere(0.07, E.mat("#4aa8ff", { emissive: "#2a70d0", glow: 0.3 }), [0, -50, 0], { seg: 10, scale: [1, 1.3, 1] }));
  E.actor("kerem", { skin: "#e9c3a0", shirt: "#d8c8a0", jacket: "#b8a070", pants: "#8a7a5a", hat: "fedora", hatCol: "#c8a870", hair: "short", hairCol: "#3a2414", seed: 1821 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.bottle, ...R.salts, ...R.drops); R.jar.forEach((j) => (j.visible = true)); R.kid.forEach((k) => (k.visible = true)); }
const heat = (a = 1) => tint("#ff9a30", 0.1 * a);
// su göstergesi (sağ kenar)
const meter = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 940 * k, y0 = 640 * k, H = 520 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(255,255,255,.85)"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(x - 40 * k, y0, 80 * k, H, 30 * k); g.fill(); g.stroke();
  g.fillStyle = v < 0.3 ? "#e04a3a" : "#3a9ae0"; const hh = (H - 16 * k) * Math.max(0, v); g.beginPath(); g.roundRect(x - 32 * k, y0 + H - 8 * k - hh, 64 * k, hh, 24 * k); g.fill();
  g.font = FONT(900, 44 * k); g.textAlign = "center"; g.fillStyle = "#fff"; g.lineWidth = 10 * k; g.strokeText("SU", x, y0 - 30 * k); g.fillText("SU", x, y0 - 30 * k); g.restore(); };
const film = (a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "#14100c"; g.fillRect(0, 0, 90 * k, h); g.fillRect(w - 90 * k, 0, 90 * k, h); g.fillStyle = "#f4ecd8";
  for (let y = 20; y < 1920; y += 90) { g.fillRect(28 * k, y * k, 34 * k, 50 * k); g.fillRect(w - 62 * k, y * k, 34 * k, 50 * k); } g.globalAlpha = a * 0.18; g.fillStyle = "#a87a3a"; g.fillRect(0, 0, w, h); g.restore(); };

// kanca: güneş altında terleyen Kerem, elinde sarı şişe
const HOOK_CAM = { pos: [0.1, 1.7, 2.4], look: [-0.1, 1.6, -1.0], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "kerem", pos: [-0.35, 0, -0.9], st: { face: "nervous", arms: "holdR", look: 0.7, sweat: 1, blink: 0, bob: 0, tilt: 0, headTilt: 2 * Math.sin(lf / 9) } });
  put(R.bottle, 0.42, 1.25, -0.7, lf * 0.01, 1.3);
}
const hookOv = (a = 1) => all(heat(a), hookQ("ÇÖLDE SUSUZ KALDIN", "İDRARINI İÇER MİSİN?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      FX.push({ kind: "sweat", pos: [-0.05, 2.1, -0.8], size: 0.18 });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.7, 2.1], look: [-0.1, 1.6, -1.0], fov: 48 }], { creep: 0 });
      focusPt = [0, 1.5, -0.8];
      overlay = hookOv();
      break;
    }
    case "movie": {
      A.push({ id: "kerem", pos: [-0.2, 0, -0.9], st: st(1821, { face: "think", arms: "holdR", look: 0.7, sweat: 1 }) });
      put(R.bottle, 0.55, 1.25, -0.7, f * 0.02, 1.3);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.4, 1.5, 2.2], look: [0.1, 1.5, -0.8], fov: 48 }, { f: sh.f1, pos: [-1.0, 1.5, 1.8], look: [0.1, 1.5, -0.8], fov: 48 }]);
      focusPt = [0.1, 1.4, -0.8];
      overlay = all(film(1), line("FİLMLERDEKİ", 330, "#ffffff", 120), line("O ÇÖZÜM?", 450, ACC, 140, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "drink": {
      A.push({ id: "kerem", pos: [-0.2, 0, -0.9], st: st(1821, { face: "nervous", arms: "holdR", look: 0.7, sweat: 1 }) });
      put(R.bottle, 0.45, 1.3 + 0.2 * X.span(f, sh.f0, sh.f1), -0.6, 0, 1.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.5, 0.7], look: [0.35, 1.45, -0.7], fov: 46 }, { f: sh.f1, pos: [0.32, 1.52, 0.45], look: [0.35, 1.5, -0.7], fov: 46 }]);
      focusPt = [0.45, 1.45, -0.6];
      overlay = all(heat(), line("KENDİ İDRARINI", 330, "#ffffff", 120), line("İÇMEK?", 450, ACC, 150, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "dont": {
      A.push({ id: "kerem", pos: [-0.2, 0, -0.9], st: st(1821, { face: "shock", arms: "hang", look: 0.4 }) });
      put(R.bottle, 0.5, 0.05, -0.4, 0, 1.3); R.bottle.rotation.z = Math.PI / 2;
      FX.push({ kind: "cross", pos: [0.5, 0.35, -0.35], size: 0.55 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.4, 2.0], look: [0.1, 1.0, -0.8], fov: 48 }, { f: sh.f1, pos: [0.15, 1.4, 1.8], look: [0.1, 1.0, -0.8], fov: 48 }]);
      focusPt = [0.1, 1.0, -0.8];
      overlay = all(heat(), stampTxt("YAPMA!", 420, "#d02a2a", 170, X.span(f, sh.f0 + 2, sh.f0 + 9), -0.08));
      break;
    }
    case "salts": {
      const t = (f - sh.f0) / 30; R.kid.forEach((k) => (k.visible = false));
      R.salts.forEach((s, i) => { const a = i * 2.4 + t * (0.4 + (i % 3) * 0.2); put(s, LX + Math.cos(a) * (0.15 + (i % 4) * 0.08), 0.75 + ((i * 0.31 + t * 0.15) % 1) * 1.0, -0.6 + Math.sin(a) * 0.2 + 0.1, a, 1); s.rotation.set(a, a * 1.3, 0); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.2, 1.5, 3.6], look: [LX, 1.1, -0.6], fov: 48 }, { f: sh.f1, pos: [LX + 0.1, 1.45, 3.1], look: [LX, 1.25, -0.6], fov: 48 }]);
      focusPt = [LX, 1.2, -0.6];
      overlay = all(line("İDRAR = VÜCUDUN ATIĞI", 330, "#ffffff", 100), line("TUZ + ATIK", 450, ACC, 140, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "kidney": {
      const t = (f - sh.f0) / 30, use = X.span(f, sw(9), sw(12)); R.jar.forEach((j) => (j.visible = false));
      R.kid.forEach((k, i) => k.scale.set(0.62 * (1 + 0.04 * Math.sin(f / 4 + i)), 1, 0.45));
      R.drops.forEach((d, i) => { const p = pm(t * 0.7 + i / 14); const s = i % 2 ? 1 : -1; put(d, LX + s * 0.75 + s * 0.1 * Math.sin(i), 1.7 - p * 1.4, -1.6 + 0.1 * (i % 3), 0, Math.max(0.2, 1 - p * 0.3) * (i < 4 + 10 * use ? 1 : 0.001)); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 1.8, 3.4], look: [LX, 1.5, -1.8], fov: 50 }, { f: sh.f1, pos: [LX, 1.75, 2.9], look: [LX, 1.45, -1.8], fov: 50 }]);
      focusPt = [LX, 1.6, -1.8];
      overlay = all(line("BÖBREKLER TUZU ATMAK İÇİN", 330, "#ffffff", 90), line("DAHA ÇOK SU HARCAR", 450, "#4aa8ff", 110, X.span(f, sw(9) - 3, sw(9) + 6)), meter(0.6 - 0.3 * use, 1));
      break;
    }
    case "faster": {
      A.push({ id: "kerem", pos: [-0.2, 0, -0.9], st: st(1821, { face: "sad", arms: "holdR", look: 0.7, sweat: 1, lean: 6 }) });
      const sip = Math.floor(X.span(f, sh.f0, sh.f1) * 3);
      put(R.bottle, 0.45, 1.3, -0.6, 0, 1.3);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.6, 2.2], look: [0.0, 1.4, -0.8], fov: 48 }, { f: sh.f1, pos: [0.0, 1.55, 1.8], look: [0.0, 1.35, -0.8], fov: 48 }]);
      focusPt = [0, 1.3, -0.8];
      overlay = all(heat(1.5), line("HER YUDUMDA", 330, "#ffffff", 120), line("DAHA ÇABUK SUSUZ", 450, "#ff6a4a", 110, X.span(f, sw(4) - 3, sw(4) + 6)), meter(0.35 - sip * 0.1 - 0.05 * X.span(f, sh.f0, sh.f1), 1));
      break;
    }
    case "right": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "kerem", pos: [2.1, 0, -1.4], st: st(1821, { face: "determined", arms: "hang", legs: "sit", look: 0 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.6, 1.4, 2.6], look: [2.0, 1.1, -1.4], fov: 50 }, { f: LOOP, pos: [1.0, 1.55, 2.4], look: [0.6, 1.4, -1.0], fov: 50 }]);
        focusPt = [2.0, 1.0, -1.4];
        overlay = all(line("DOĞRUSU:", 330, "#5ad08a", 130), bullets(["GÖLGEDE KAL", "GÜNDÜZ HAREKET ETME", "TERİNİ KORU"], 560, [X.span(f, sw(1) - 3, sw(1) + 6), X.span(f, sw(3) - 3, sw(3) + 6), X.span(f, sw(7) - 3, sw(7) + 6)], "#ffffff", "rgba(14,40,20,.88)", 64));
      } else {
        hookScene(E, f - (END - 1), A);
        FX.push({ kind: "sweat", pos: [-0.05, 2.1, -0.8], size: 0.18 * back });
        cam = E.camAt(f, [{ f: LOOP, pos: [1.0, 1.55, 2.4], look: [0.6, 1.4, -1.0], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.5, -0.8];
        overlay = hookOv(back);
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
