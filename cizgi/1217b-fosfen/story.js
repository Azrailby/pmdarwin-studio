// Göz ovunca renkler (fosfen) — PMDARWIN (Barış anlatıcı sesi). Kaynak: optometri literatürü; Scientific American.
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "nolight", "where", "retina", "brain", "result", "name", "inside"];
const INKC = "#0c0a1e", ACC = "#ff7ae0", CARDBG = "rgba(14,10,34,.88)", SUBC = "#e8dcff";
const EX = 40; // dev göz şeması
let R = {};

// fosfen deseni: dönen renkli halkalar + noktalar (ekran katmanı, "lighter")
const phos = (a, t, cx = 540, cy = 900, sc = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalCompositeOperation = "lighter";
  const cols = ["#ff3aa0", "#3ad0ff", "#ffe03a", "#7aff5a", "#a05aff"];
  for (let i = 0; i < 7; i++) { const r = (60 + i * 70 + 30 * Math.sin(t * 1.5 + i)) * k * sc; g.globalAlpha = a * (0.32 - i * 0.03); g.strokeStyle = cols[i % 5]; g.lineWidth = (26 - i * 2) * k; g.setLineDash([22 * k, 18 * k]); g.lineDashOffset = t * 60 * (i % 2 ? 1 : -1); g.beginPath(); g.ellipse(cx * k, cy * k, r, r * 0.85, t * 0.3 + i, 0, 7); g.stroke(); }
  g.setLineDash([]);
  for (let i = 0; i < 40; i++) { const an = i * 2.4 + t * 0.6, rr = (80 + (i * 37) % 380) * k * sc; g.globalAlpha = a * 0.5; g.fillStyle = cols[i % 5]; g.beginPath(); g.arc(cx * k + Math.cos(an) * rr, cy * k + Math.sin(an) * rr * 0.85, (8 + (i % 4) * 5) * k, 0, 7); g.fill(); }
  g.restore(); };
const dark = (a) => tint("#05041a", a);

function seg(E, a, b, r, mat) { const T = E.THREE, A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 12), mat); m.position.copy(A.clone().add(B).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); E.add(m); return m; }
const NERVE = [[EX - 1.0, 2.0, 0], [EX - 1.8, 2.15, 0], [EX - 2.6, 2.5, 0], [EX - 3.1, 2.75, 0]];
function nerveAt(p) { const n = NERVE.length - 1, q = Math.max(0, Math.min(0.999, p)) * n, i = Math.floor(q), t = q - i; return NERVE[i].map((v, k) => v + (NERVE[i + 1][k] - v) * t); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3a5a3a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 8, d: 6, h: 3.2, wall: T.wallpaper("#2a3460", "#26305a", "dots"), floor: T.planks("#4a3a30"), door: false, night: true });
  E.box(2.2, 0.45, 1.3, E.mat("#5a4a6a"), [0.2, 0, -1.9]); E.box(2.1, 0.15, 1.25, E.mat("#e8e4f4"), [0.2, 0.45, -1.9]); E.box(1.3, 0.14, 1.3, E.mat("#4a6ab0"), [0.6, 0.55, -1.88]); E.box(0.5, 0.16, 0.8, E.mat("#ffffff"), [-0.6, 0.6, -2.1]);
  E.box(0.5, 0.55, 0.45, E.mat("#6a4a3a"), [1.75, 0, -2.3]);
  R.lampM = E.mat("#f4e8c8", { emissive: "#ffd070", glow: 0 }).clone();
  E.cyl(0.03, 0.06, 0.35, E.mat("#3a3a4a"), [1.75, 0.55, -2.3], { seg: 10 }); E.cone(0.17, 0.2, R.lampM, [1.75, 0.88, -2.3], { seg: 14 });
  // göz şeması (EX): karanlık oda
  S.room({ x: EX, w: 12, d: 8, h: 5, wall: T.wallpaper("#14102a", "#18143a", "dots"), floor: T.planks("#2a2440"), door: false, window: false });
  E.ground(T.stone("#2a2440"), 30, 0.3, [EX, -0.03, 0]);
  R.eye = E.group(null, [EX, 2, 0]);
  E.sphere(1, E.mat("#ffffff", { transparent: true, opacity: 0.28 }), [0, 0, 0], { parent: R.eye, seg: 32 });
  const iris = E.cyl(0.42, 0.42, 0.06, E.mat("#3a8ad8"), [0.97, 0, 0], { parent: R.eye, seg: 28, center: true }); iris.rotation.z = Math.PI / 2;
  const pup = E.cyl(0.2, 0.2, 0.07, E.mat("#0a0a12"), [0.99, 0, 0], { parent: R.eye, seg: 24, center: true }); pup.rotation.z = Math.PI / 2;
  E.sphere(0.45, E.mat("#d8ecff", { transparent: true, opacity: 0.4 }), [0.72, 0, 0], { parent: R.eye, seg: 20, scale: [0.5, 1, 1] });
  R.cells = [];
  for (let i = 0; i < 13; i++) { const a = Math.PI + (i - 6) * 0.17; const m = E.mat("#c86a8a", { emissive: "#ffe040", glow: 0 }).clone();
    const c = E.cyl(0.05, 0.05, 0.22, m, [Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0], { parent: R.eye, seg: 10, center: true }); c.rotation.z = a + Math.PI / 2; R.cells.push(c); }
  const nm = E.mat("#f0c050", { emissive: "#ffa020", glow: 0.25 });
  for (let i = 1; i < NERVE.length; i++) seg(E, NERVE[i - 1], NERVE[i], 0.12, nm);
  R.brain = []; R.brainMat = E.mat("#f0a0b8", { emissive: "#fff080", glow: 0 }).clone();
  for (let i = 0; i < 9; i++) R.brain.push(E.sphere(0.42, R.brainMat, [EX - 3.9 + (i % 3) * 0.45, 2.75 + Math.floor(i / 3) * 0.3 - 0.3, (i % 2) * 0.2 - 0.1], { seg: 16 }));
  R.finger = E.group(null, [0, -50, 0]); E.cyl(0.22, 0.24, 1.6, E.mat("#f2c8a0"), [0, 0, 0], { parent: R.finger, seg: 16 }); E.sphere(0.22, E.mat("#f2c8a0"), [0, 0, 0], { parent: R.finger, seg: 16 }); E.sphere(0.12, E.mat("#ffe8e0"), [0.05, 0.05, 0.18], { parent: R.finger, seg: 10, scale: [1, 1.4, 0.3] });
  R.sig = []; for (let i = 0; i < 8; i++) R.sig.push(E.sphere(0.07, E.mat("#ffffa0", { emissive: "#ffff60", glow: 1 }), [0, -50, 0], { seg: 10 }));
  E.actor("deniz", { build: "kid", skin: "#f2cfae", shirt: "#e05a8a", pants: "#3a3a6a", hair: "spiky", hairCol: "#2a1a10", seed: 1717 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.finger, ...R.sig); R.cells.forEach((c) => (c.material.emissiveIntensity = 0)); R.brainMat.emissiveIntensity = 0; R.eye.scale.set(1, 1, 1); R.lampM.emissiveIntensity = 0; }
function press(p) { put(R.finger, EX + 1.25 + 0.3 * (1 - p), 2.0 + 0.9 * (1 - p) + 0.75, 0, 0, 1); R.finger.rotation.z = 0.55; R.eye.scale.set(1 - 0.08 * p, 1 + 0.03 * p, 1 + 0.03 * p); }
function signals(p0, f) { R.sig.forEach((s, i) => { const p = pm(f / 45 + i / 8); if (p0 <= 0) return; const q = nerveAt(p); put(s, q[0], q[1], q[2] + 0.02, 0, 1); }); }

// kanca: karanlık odada yatakta gözlerini ovan çocuk + fosfen deseni
const HOOK_CAM = { pos: [0.05, 1.3, 0.0], look: [0.0, 1.22, -1.5], fov: 48 };
function hookScene(E, lf, A) { A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: { face: "sleep", arms: "facepalm", legs: "sit", blink: 0, bob: 2 * Math.sin(lf / 5), tilt: 0, headTilt: 3 * Math.sin(lf / 7) } }); }
const hookOv = (lf, a = 1) => all(dark(0.4 * a), phos(a, lf / 30, 540, 700, 1.0), hookQ("GÖZÜNÜ OVUNCA", "BU RENKLER NE?", a));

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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.05, 1.3, -0.15], look: [0.0, 1.22, -1.5], fov: 48 }], { creep: 0 });
      focusPt = [0, 1.2, -1.45];
      overlay = hookOv(f);
      break;
    }
    case "nolight": {
      // lamba kapalı, pencere karanlık: ışık yok
      A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: st(1717, { face: "sleep", arms: "facepalm", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.2, 1.1, -0.6], look: [1.75, 0.85, -2.3], fov: 46 }, { f: sh.f1, pos: [1.3, 1.05, -0.9], look: [1.75, 0.85, -2.3], fov: 46 }]);
      focusPt = [1.75, 0.85, -2.3];
      FX.push({ kind: "cross", pos: [1.75, 1.35, -2.2], size: 0.4 * X.back(X.span(f, sw(1), sw(1) + 8)) });
      overlay = all(dark(0.45), line("ORTADA", 330, "#ffffff", 110), line("IŞIK YOK", 450, "#ffe03a", 140, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "where": {
      A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: st(1717, { face: "think", arms: "chin", legs: "sit", look: 0.5 }) });
      FX.push({ kind: "question", pos: [0.45, 1.95, -1.4], size: 0.4 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.3, 1.2], look: [0.05, 1.3, -1.5], fov: 46 }, { f: sh.f1, pos: [0.2, 1.3, 0.9], look: [0.05, 1.3, -1.5], fov: 46 }]);
      focusPt = [0, 1.3, -1.45];
      overlay = all(dark(0.35), phos(0.5, f / 30, 540, 700, 0.8), line("PEKİ BU RENKLER", 330, "#ffffff", 110), line("NEREDEN GELİYOR?", 450, ACC, 110));
      break;
    }
    case "retina": {
      const p = X.smooth(X.span(f, sh.f0, sw(1) + 4)), lit = X.span(f, sw(4) - 2, sw(4) + 8);
      press(p); R.cells.forEach((c, i) => (c.material.emissiveIntensity = lit * (0.6 + 0.4 * Math.sin(f / 3 + i))));
      signals(X.span(f, sw(6), sw(6) + 2), f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [EX + 0.3, 2.5, 7.2], look: [EX + 0.1, 2.3, 0], fov: 48 }, { f: sh.f1, pos: [EX - 0.4, 2.3, 6.0], look: [EX - 0.6, 2.2, 0], fov: 48 }]);
      focusPt = [EX, 2, 0];
      light = "day";
      overlay = all(tint("#0a0820", 0.2), line("RETİNA HÜCRELERİ", 330, "#ffffff", 110), line(f < sw(6) ? "SIKIŞIR" : "SİNYAL GÖNDERİR", 450, "#ffe03a", 120, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "brain": {
      press(1); R.cells.forEach((c, i) => (c.material.emissiveIntensity = 0.6 + 0.4 * Math.sin(f / 3 + i))); signals(1, f);
      R.brainMat.emissiveIntensity = 0.8 * X.span(f, sw(3), sw(3) + 8) * (0.75 + 0.25 * Math.sin(f / 2.5));
      cam = E.camAt(f, [{ f: sh.f0, pos: [EX - 1.9, 2.6, 5.6], look: [EX - 2.3, 2.5, 0], fov: 48 }, { f: sh.f1, pos: [EX - 3.0, 2.7, 5.0], look: [EX - 3.4, 2.6, 0], fov: 48 }]);
      focusPt = [EX - 3, 2.6, 0];
      light = "day";
      FX.push({ kind: "idea", pos: [EX - 3.4, 3.9, 0.3], size: 0.8 * X.back(X.span(f, sw(3), sw(3) + 8)) });
      overlay = all(tint("#0a0820", 0.2), line("BEYİN HER SİNYALİ", 330, "#ffffff", 100), line("IŞIK SANIYOR", 450, "#ffe03a", 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "result": {
      A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: st(1717, { face: "wow", arms: "facepalm", legs: "sit", look: 0 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.3, 0.4], look: [0.0, 1.22, -1.5], fov: 46 }, { f: sh.f1, pos: [0.0, 1.3, 0.1], look: [0.0, 1.22, -1.5], fov: 46 }]);
      focusPt = [0, 1.2, -1.45];
      overlay = all(dark(0.5), phos(1, f / 30, 540, 760, 1.3), line("HİÇ OLMAYAN", 330, "#ffffff", 120), line("RENKLİ IŞIKLAR", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "name": {
      A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: st(1717, { face: "happy", arms: "hang", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.3, 1.6], look: [0.0, 1.2, -1.5], fov: 48 }, { f: sh.f1, pos: [0.3, 1.3, 1.9], look: [0.0, 1.2, -1.5], fov: 48 }]);
      focusPt = [0, 1.2, -1.45];
      overlay = all(dark(0.45), phos(0.9, f / 30, 540, 900, 1.6), stampTxt("FOSFEN", 520, "#a03ad0", 160, X.span(f, sw(1) - 2, sw(1) + 7), -0.08));
      break;
    }
    case "inside": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2)), B = sw(5) + 2;
      if (f < B) {
        A.push({ id: "deniz", pos: [0.0, 0.45, -1.45], st: st(1717, { face: "neutral", arms: "hang", legs: "sit" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-1.6, 1.6, 1.4], look: [1.5, 1.4, -2.6], fov: 50 }, { f: B, pos: [-1.3, 1.6, 1.0], look: [1.5, 1.4, -2.6], fov: 50 }]);
        focusPt = [0, 1.2, -1.45];
        overlay = all(dark(0.2), line("DIŞARIDAKİ DÜNYA", 330, "#ffffff", 110), stampTxt("DEĞİL", 520, "#d02a4a", 120, X.span(f, sw(7) - 2, sw(7) + 6), -0.06));
      } else if (f < LOOP) {
        press(1); R.cells.forEach((c, i) => (c.material.emissiveIntensity = 0.6 + 0.4 * Math.sin(f / 3 + i))); signals(1, f);
        cam = E.camAt(f, [{ f: B, pos: [EX - 0.4, 2.1, 4.2], look: [EX - 0.5, 2.0, 0], fov: 46 }, { f: LOOP, pos: [EX - 0.5, 2.05, 3.5], look: [EX - 0.6, 2.0, 0], fov: 46 }]);
        focusPt = [EX - 0.85, 2, 0];
        light = "day";
        overlay = all(tint("#0a0820", 0.2), line("GÖZÜNÜN İÇİNDEKİ", 330, "#ffffff", 110), line("ELEKTRİK", 460, "#ffe03a", 150, X.span(f, sw(10) - 3, sw(10) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.2, -1.45];
        overlay = all(tint("#ffffff", 0.85 * (1 - back)), hookOv(f - (END - 1), back));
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
