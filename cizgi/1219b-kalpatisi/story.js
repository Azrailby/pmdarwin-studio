// Kalp atışı sayısı — PMDARWIN (Barış anlatıcı sesi). Kaynak: American Heart Association; Harvard Health.
// Görsel güvenlik: kan çizilmez; hacim varil/havuz simgeleriyle anlatılır, kalp çizgi film simgesi.
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "life", "minute", "day", "billion", "nonstop", "liters", "lifetime", "fist"];
const INKC = "#1e0e14", ACC = "#ff5a7a", CARDBG = "rgba(30,14,20,.88)", SUBC = "#ffe0e8";
const OX = 40; // dış mekân (variller, havuz)
let R = {};

function makeHeart(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#e8304a", { emissive: "#ff2040", glow: 0.25 });
  E.sphere(0.5, m, [-0.32, 0.25, 0], { parent: g, seg: 20 }); E.sphere(0.5, m, [0.32, 0.25, 0], { parent: g, seg: 20 });
  const c = E.cone(0.72, 1.05, m, [0, 0, 0], { parent: g, seg: 24 }); c.rotation.z = Math.PI; c.position.set(0, -0.32, 0); c.scale.z = 0.7;
  E.sphere(0.12, E.mat("#ffffff", { transparent: true, opacity: 0.6 }), [-0.42, 0.48, 0.38], { parent: g, seg: 10 });
  return g;
}
const beat = (f, bpm = 70) => { const p = ((((f / 30) * bpm / 60) % 1) + 1) % 1; return 1 + 0.12 * Math.exp(-p * 14) + 0.06 * Math.exp(-Math.max(0, p - 0.18) * 14) * (p > 0.18 ? 1 : 0); };

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 9, d: 6, h: 3.2, wall: T.wallpaper("#f0dcc8", "#e8d0b8"), floor: T.planks("#9a6a4a") });
  const sofa = E.group(null, [0, 0, -2.1]); E.box(2.6, 0.45, 0.9, E.mat("#5a7ab0"), [0, 0, 0], { parent: sofa }); E.box(2.6, 0.8, 0.25, E.mat("#4a6aa0"), [0, 0.4, -0.35], { parent: sofa }); for (const x of [-1.3, 1.3]) E.box(0.25, 0.7, 0.9, E.mat("#4a6aa0"), [x, 0, 0], { parent: sofa });
  E.box(2.0, 0.45, 1.1, E.mat("#6a4a3a"), [3.0, 0, -2.2]); E.box(1.9, 0.15, 1.05, E.mat("#f4f0e6"), [3.0, 0.45, -2.2]); E.box(0.45, 0.14, 0.7, E.mat("#ffffff"), [3.75, 0.6, -2.2]);
  S.shelf(-3.2, -2.7); S.rug(0, -0.8, 3, 2, "#c84a5a");
  // dış mekân (OX): variller + havuz
  R.barrels = []; for (let i = 0; i < 37; i++) { const g = E.group(null, [0, -50, 0]); E.cyl(0.28, 0.28, 0.85, E.mat(["#3a7ac8", "#2a6ab8", "#4a8ad8"][i % 3]), [0, 0, 0], { parent: g, seg: 14 }); E.cyl(0.29, 0.29, 0.05, E.mat("#1a3a6a"), [0, 0.2, 0], { parent: g, seg: 14 }); E.cyl(0.29, 0.29, 0.05, E.mat("#1a3a6a"), [0, 0.62, 0], { parent: g, seg: 14 }); R.barrels.push(g); }
  E.box(26, 0.4, 14, E.mat("#e8eef4"), [OX + 30, 0, -14]); R.pool = E.box(25, 0.05, 13, E.mat("#3ab0e8", { emissive: "#2a80c0", glow: 0.15 }), [OX + 30, 0.4, -14]);
  for (let i = 0; i < 8; i++) E.box(0.08, 0.06, 13, E.mat("#ffffff"), [OX + 18.5 + i * 3.2, 0.44, -14]);
  S.clouds({ n: 6 }); for (let i = 0; i < 6; i++) S.tree(OX - 8 + i * 3.4, -8 - (i % 2) * 2, { s: 1.1 });
  R.heart = makeHeart(E); R.heart2 = makeHeart(E);
  R.fist = E.group(null, [0, -50, 0]); const sk = E.mat("#f0c8a0"); E.sphere(0.42, sk, [0, 0, 0], { parent: R.fist, seg: 18, scale: [1.1, 0.95, 0.9] }); for (let i = 0; i < 4; i++) E.sphere(0.13, sk, [-0.3 + i * 0.2, 0.25, 0.32], { parent: R.fist, seg: 10 }); E.sphere(0.14, sk, [0.42, -0.05, 0.25], { parent: R.fist, seg: 10, scale: [0.8, 1.3, 0.8] });
  E.actor("mert", { skin: "#e9c3a0", shirt: "#3a9a6a", pants: "#3a3a4a", hair: "short", hairCol: "#3a2414", seed: 1911 });
  E.actor("cocuk", { build: "kid", skin: "#e9c3a0", shirt: "#3a9a6a", pants: "#3a5a8a", hair: "short", hairCol: "#3a2414", seed: 1912 });
  E.actor("yasli", { skin: "#e9c3a0", shirt: "#3a9a6a", pants: "#5a5a5a", hair: "part", hairCol: "#d8d8d8", glasses: true, seed: 1913 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.heart, R.heart2, R.fist, ...R.barrels); }
const big = (txt, y, col, size, a = 1) => line(txt, y, col, size, a);
const counter = (n, unit, a = 1, y = 760) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.font = FONT(900, 150 * k); g.lineWidth = 20 * k; g.strokeStyle = INKC; g.strokeText(n, w / 2, y * k); g.fillStyle = "#ffffff"; g.fillText(n, w / 2, y * k);
  g.font = FONT(900, 60 * k); g.lineWidth = 12 * k; g.strokeText(unit, w / 2, (y + 110) * k); g.fillStyle = ACC; g.fillText(unit, w / 2, (y + 110) * k); g.restore(); };
const fmt = (n) => Math.round(n).toLocaleString("tr-TR");

// kanca: kanepede telefon izleyen Mert, göğsünde atan kalp
const HOOK_CAM = { pos: [0.1, 1.25, 1.6], look: [0.0, 1.15, -1.8], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "mert", pos: [0, 0.45, -1.85], st: { face: "neutral", arms: "holdR", prop: { kind: "phone" }, legs: "sit", look: 0.3, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  put(R.heart, 0.02, 1.0, -1.5, 0, 0.13 * beat(lf));
}
const hookOv = (lf, a = 1) => all(hookQ("KALBİN HAYATIN BOYUNCA", "KAÇ KEZ ATAR?", a), note("♥ " + Math.max(0, Math.floor(30 + lf / 26)), a, 830, 1100, "#ffffff", "#e8304a"));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.25, 1.3], look: [0.0, 1.15, -1.8], fov: 48 }], { creep: 0 });
      focusPt = [0, 1.2, -1.8];
      overlay = all(hookQ("KALBİN HAYATIN BOYUNCA", "KAÇ KEZ ATAR?"), line("30+ ATIŞ", 1100, "#ffffff", 90, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "life": {
      const people = [["cocuk", -1.2], ["mert", 0], ["yasli", 1.2]];
      people.forEach(([id, x], i) => A.push({ id, pos: [x, 0, -1.2], st: st(1911 + i, { face: i === 2 ? "happy" : "neutral", arms: "hang", look: 0 }) }));
      put(R.heart, 0, 2.75, -1.2, 0, 0.3 * beat(f));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.5, 4.6], look: [0, 1.5, -1.2], fov: 50 }, { f: sh.f1, pos: [0, 1.5, 4.2], look: [0, 1.5, -1.2], fov: 50 }]);
      focusPt = [0, 1.3, -1.2];
      overlay = all(line("PEKİ BÜTÜN", 330, "#ffffff", 120), line("HAYATIN BOYUNCA?", 450, ACC, 120));
      break;
    }
    case "minute": {
      put(R.heart, 0, 1.15, -1.0, 0.15 * Math.sin(f / 20), 0.6 * beat(f));
      const n = Math.min(70, Math.floor(70 * X.span(f, sh.f0, sw(5))));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 2.4], look: [0, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [0, 1.4, 2.0], look: [0, 1.4, -1], fov: 46 }]);
      focusPt = [0, 1.4, -1];
      overlay = all(line("DAKİKADA", 330, "#ffffff", 120), counter(String(n), "ATIŞ (ORTALAMA)", 1, 600));
      break;
    }
    case "day": {
      put(R.heart, 0, 1.4, -1.0, 0.15 * Math.sin(f / 20), 0.6 * beat(f, 140));
      const n = 100000 * X.smooth(X.span(f, sh.f0, sw(3)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 2.8], look: [0, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [0, 1.4, 3.2], look: [0, 1.4, -1], fov: 46 }]);
      focusPt = [0, 1.4, -1];
      overlay = all(tint("#1a1040", 0.25 * (0.5 + 0.5 * Math.sin(f / 6))), line("GÜNDE", 330, "#ffffff", 120), counter(fmt(n) + "+", "ATIŞ", 1, 600));
      break;
    }
    case "billion": {
      put(R.heart, 0, 1.4, -1.0, f * 0.01, 0.45 * beat(f, 200));
      const n = 3 * X.smooth(X.span(f, sh.f0, sw(4)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 3.4], look: [0, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [0, 1.5, 4.4], look: [0, 1.4, -1], fov: 46 }]);
      focusPt = [0, 1.4, -1];
      FX.push({ kind: "sparkle", pos: [0.6, 2.1, -0.9], size: 0.7, t: f / 30 });
      overlay = all(line("BİR ÖMÜRDE", 330, "#ffffff", 120), counter("~" + n.toFixed(1).replace(".", ",") + " MİLYAR", "ATIŞ", 1, 600));
      break;
    }
    case "nonstop": {
      // uyurken + koşarken bile atıyor (cümle sonrası 2,9 sn sessizlik)
      const B = sw(4) + 18;
      if (f < B) {
        A.push({ id: "mert", pos: [2.75, 0.62, -1.75], roll: Math.PI / 2, yaw: 0, blob: false, st: { face: "sleep", arms: "hang", blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
        put(R.heart, 2.9, 1.35, -1.6, 0, 0.22 * beat(f, 60));
        FX.push({ kind: "zzz", pos: [3.6, 1.4, -1.8], size: 0.5, t: f / 30 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [2.9, 1.8, 1.7], look: [2.9, 0.9, -2.0], fov: 55 }, { f: B, pos: [2.9, 1.75, 1.4], look: [2.9, 0.9, -2.0], fov: 55 }]);
        focusPt = [2.9, 0.9, -2.0];
        overlay = all(tint("#0a0a30", 0.3), line("HİÇ DURMADAN", 330, "#ffffff", 120), line("HİÇ DİNLENMEDEN", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)));
      } else {
        const run = (f - B) / 30;
        A.push({ id: "mert", pos: [OX - 3 + run * 2.2, 0, 0], st: { ...st(1911, { face: "determined", arms: "hang" }), legs: "run", phase: f / 10 }, flip: true });
        put(R.heart, OX - 3 + run * 2.2 + 0.05, 1.45, 0.25, 0, 0.18 * beat(f, 150));
        cam = E.camAt(f, [{ f: B, pos: [OX - 2.5, 1.5, 3.0], look: [OX - 2.0, 1.3, 0], fov: 50 }, { f: sh.f1, pos: [OX + 0.5, 1.5, 3.0], look: [OX + 1.0, 1.3, 0], fov: 50 }]);
        focusPt = [OX - 1.5, 1.2, 0];
        light = "day";
        overlay = all(line("UYURKEN DE", 330, "#ffffff", 120), line("KOŞARKEN DE", 450, ACC, 120));
      }
      break;
    }
    case "liters": {
      const n = Math.floor(37 * X.span(f, sh.f0 + 4, sw(9)));
      R.barrels.forEach((b, i) => { if (i >= n) return; const row = i < 10 ? 0 : i < 19 ? 1 : i < 27 ? 2 : i < 33 ? 3 : 4, start = [0, 10, 19, 27, 33][row], cnt = [10, 9, 8, 6, 4][row]; const x = OX + (i - start - (cnt - 1) / 2) * 0.6, y = row * 0.86; put(b, x, y, -1.5 + row * 0.02, 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX, 2.4, 5.0], look: [OX, 1.6, -1.5], fov: 50 }, { f: sh.f1, pos: [OX, 2.6, 5.6], look: [OX, 1.7, -1.5], fov: 50 }]);
      focusPt = [OX, 1.5, -1.5];
      light = "day";
      overlay = all(line("HER GÜN", 330, "#ffffff", 120), counter(fmt(7500 * X.smooth(X.span(f, sh.f0, sw(8)))), "LİTRE POMPALAR", 1, 600), card("≈ 37 VARİL", "200 litrelik"));
      break;
    }
    case "lifetime": {
      R.barrels.forEach((b, i) => { const row = i < 10 ? 0 : i < 19 ? 1 : i < 27 ? 2 : i < 33 ? 3 : 4, start = [0, 10, 19, 27, 33][row], cnt = [10, 9, 8, 6, 4][row]; put(b, OX + (i - start - (cnt - 1) / 2) * 0.6, row * 0.86, -1.5, 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX, 3.0, 5.6], look: [OX, 1.7, -1.5], fov: 50 }, { f: sh.f1, pos: [OX + 16, 30, 30], look: [OX + 22, 0, -12], fov: 50 }]);
      focusPt = [OX + 20, 0, -12];
      light = "day";
      overlay = all(line("BİR ÖMÜRDE", 330, "#ffffff", 120), counter("200 MİLYON+", "LİTRE", X.span(f, sw(3) - 3, sw(3) + 6), 600));
      break;
    }
    case "fist": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.heart, -0.55, 1.4, -1.0, 0.2, 0.5 * beat(f));
        put(R.fist, 0.6, 1.4, -1.0, -0.3, X.back(X.span(f, sw(2) - 4, sw(2) + 6)));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.45, 2.4], look: [0, 1.4, -1], fov: 46 }, { f: LOOP, pos: [0.1, 1.25, 1.3], look: [0.0, 1.15, -1.8], fov: 48 }]);
        focusPt = [0, 1.4, -1];
        overlay = all(line("YUMRUK", 330, "#ffffff", 120), line("BÜYÜKLÜĞÜNDE BİR KAS", 450, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, 1.25, 1.3], look: [0.0, 1.15, -1.8], fov: 48 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.2, -1.8];
        overlay = all(hookQ("KALBİN HAYATIN BOYUNCA", "KAÇ KEZ ATAR?", back));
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
