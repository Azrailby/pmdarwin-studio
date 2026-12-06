// Kemik ve beton — PMDARWIN (Barış anlatıcı sesi). Kaynak: Currey, Bones: Structure and Mechanics; Encyclopaedia of Biomaterials.
// Kırık yalnız sembolik çatlak çizgisiyle gösterildi (yara/kan yok).
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "concrete", "load", "flex", "why", "side", "fall"];
const INKC = "#14161c", ACC = "#ffcc3a", CARDBG = "rgba(18,22,30,.88)", SUBC = "#e8eef8";
const PL = -0.62, PR = 0.62;   // iki pres (beton | kemik)
const BENCH = 0.9;             // tezgâh üstü
const KX = 40;                 // buz pisti
let R = {};

function crackTex(E) { return canvasTex(E, 256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = "#1a1a1a"; c.lineWidth = 9; c.lineJoin = "round"; c.beginPath(); let x = w * 0.5; c.moveTo(x, 0); for (let y = 0; y <= h; y += 40) { x += (Math.sin(y * 0.07) * 40); c.lineTo(x, y); } c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(w * 0.5, h * 0.4); c.lineTo(w * 0.85, h * 0.55); c.moveTo(w * 0.45, h * 0.7); c.lineTo(w * 0.15, h * 0.82); c.stroke(); }); }
function makeBone(E, L = 0.9, r = 0.07) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#f2ead6");
  E.cyl(r, r * 1.1, L, m, [0, 0, 0], { parent: g, seg: 16, center: true });
  for (const s of [-1, 1]) { E.sphere(r * 1.9, m, [r * 0.9, s * L / 2, 0], { parent: g, seg: 14 }); E.sphere(r * 1.7, m, [-r * 0.9, s * L / 2 + s * 0.02, 0], { parent: g, seg: 14 }); }
  return g;
}
function makePress(E, x) {
  const g = E.group(null, [x, BENCH, 0]), st = E.mat("#4a5a6a", { map: E.T.metal("#4a5a6a") }), y = E.mat("#e8b83a");
  E.box(0.95, 0.1, 0.6, st, [0, 0, 0], { parent: g });
  for (const s of [-1, 1]) E.box(0.08, 1.7, 0.08, st, [s * 0.42, 0.1, 0], { parent: g });
  E.box(0.95, 0.16, 0.6, y, [0, 1.8, 0], { parent: g });
  const pis = E.group(g, [0, 1.8, 0]); E.cyl(0.07, 0.07, 0.6, E.mat("#c8ccd4"), [0, -0.3, 0], { parent: pis, seg: 12, center: true }); E.box(0.42, 0.08, 0.42, st, [0, -0.62, 0], { parent: pis, center: true });
  g.userData.pis = pis; return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.tiles("#d8dce2", "#c8ccd4", 8), 600, 0.3, [0, -0.03, 0]);
  S.room({ x: 0, z: -1, w: 7, d: 5, h: 3.6, wall: T.wallpaper("#dfe6ee", "#cfd8e2", "stripe"), floor: T.tiles("#d8dce2", "#c8ccd4", 8), door: false, window: false });
  E.box(3.0, BENCH, 1.0, E.mat("#5a6270", { map: T.metal("#5a6270") }), [0, 0, 0]);
  E.label(T.sign("TEST LABORATUVARI", { bg: "#2a3a5a", fg: "#ffffff", size: 110 }), 2.2, 0.4, [0, 3.0, -3.45], {});
  R.pL = makePress(E, PL); R.pR = makePress(E, PR);
  E.label(T.sign("BETON", { bg: "#8a8a8a", fg: "#ffffff", size: 160 }), 0.6, 0.22, [0, -0.18, 0.51], { parent: R.pL });
  E.label(T.sign("KEMİK", { bg: "#e8dcc0", fg: "#3a2a1a", size: 160 }), 0.6, 0.22, [0, -0.18, 0.51], { parent: R.pR });
  // beton silindir (iki yarım, çatlayınca ayrılır)
  R.conc = []; for (const s of [-1, 1]) { const h = E.box(0.16, 0.9, 0.32, E.mat("#9a9a98", { map: T.stone("#9a9a98") }), [0, 0, 0], { center: true }); h.userData.s = s; R.conc.push(h); }
  R.crack = E.plane(0.3, 0.9, E.mat("#ffffff", { map: crackTex(E), transparent: true }), [0, -50, 0], { noShadow: true, noink: true });
  R.bone = makeBone(E); R.bone2 = makeBone(E, 1.2, 0.08);
  R.crack2 = E.plane(0.2, 0.3, E.mat("#ffffff", { map: crackTex(E), transparent: true }), [0, -50, 0], { noShadow: true, noink: true });
  R.weights = []; for (let i = 0; i < 4; i++) { const w = E.group(null, [0, -50, 0]); E.cyl(0.32 - i * 0.03, 0.32 - i * 0.03, 0.14, E.mat("#3a3a44"), [0, 0, 0], { parent: w, seg: 20 }); E.label(T.sign("1 TON", { bg: "#3a3a44", fg: "#ffcc3a", size: 150, border: null }), 0.36, 0.11, [0, 0.07, 0.3 - i * 0.03], { parent: w }); R.weights.push(w); }
  R.sup = []; for (const s of [-1, 1]) R.sup.push(E.cone(0.08, 0.16, E.mat("#4a5a6a"), [0, -50, 0], { seg: 4 }));
  R.pusher = E.group(null, [0, -50, 0]); E.cyl(0.05, 0.05, 0.5, E.mat("#c8ccd4"), [0, 0.25, 0], { parent: R.pusher, seg: 10 }); E.cone(0.09, 0.16, E.mat("#e8b83a"), [0, -0.08, 0], { parent: R.pusher, seg: 4, rot: [Math.PI, 0, 0] });
  R.arrow = E.group(null, [0, -50, 0]); E.cyl(0.04, 0.04, 0.5, E.mat("#ff4a3a"), [0, 0, 0], { parent: R.arrow, seg: 8, rot: [0, 0, Math.PI / 2], center: true }); E.cone(0.1, 0.18, E.mat("#ff4a3a"), [0.32, 0, 0], { parent: R.arrow, seg: 10, rot: [0, 0, -Math.PI / 2] });
  // buz pisti
  E.box(8, 0.04, 6, E.mat("#cfe8f8", { map: T.marble("#dff0fa") }), [KX, 0, 0]);
  S.fence(KX - 4, KX + 4, -3, { col: "#e8f0f8" });
  E.actor("doktor", { skin: "#e8b890", shirt: "#ffffff", pants: "#3a4a6a", hair: "short", hairCol: "#3a2a1a", glasses: true, seed: 3021 });
  E.actor("patenci", { skin: "#f0c8a0", shirt: "#e84a6a", pants: "#3a3a5a", hair: "bun", hairCol: "#5a3a1a", hat: "beret", hatCol: "#3a8ad0", seed: 3022 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function noPress() { R.pL.visible = R.pR.visible = false; R.conc.forEach((c) => (c.visible = false)); }
function reset() { R.pL.visible = R.pR.visible = true; hide(R.crack, R.bone, R.bone2, R.crack2, ...R.weights, ...R.sup, R.pusher, R.arrow); R.conc.forEach((c) => { c.visible = true; }); concrete(0); pistons(0, 0); }
function pistons(a, b) { R.pL.userData.pis.position.y = 1.8 - a; R.pR.userData.pis.position.y = 1.8 - b; }
function concrete(br) { R.conc.forEach((c) => { const s = c.userData.s; c.visible = true; c.position.set(PL + s * (0.08 + br * 0.12), BENCH + 0.1 + 0.45 - br * 0.1, 0); c.rotation.set(0, 0, s * br * 0.35); }); }
function bonePress(sq = 0) { put(R.bone, PR, BENCH + 0.1 + 0.55, 0, 0, 1); R.bone.scale.set(1, 1 - 0.02 * sq, 1); }

const HOOK_CAM = { pos: [0, 1.75, 3.7], look: [0, 1.6, 0], fov: 50 };
const hookOv = (a = 1) => hookQ("KEMİĞİN", "BETONDAN GÜÇLÜ MÜ?", a, "#ffffff", ACC);
function hookScene(f, X, FX) {
  const t = pm(f / 90);                       // pres döngüsü
  const d = 0.08 * X.smooth(Math.min(1, t * 3));
  const br = X.smooth(Math.max(0, (t - 0.33) / 0.3));
  pistons(0.12 + d + br * 0.1, 0.12 + d); concrete(br * 0.6); bonePress(d * 10);
  if (br > 0.02) { put(R.crack, PL, BENCH + 0.55, 0.17, 0, 1); R.crack.material.opacity = Math.min(1, br * 3); }
  if (br > 0.05 && br < 0.4) FX.push({ kind: "dust", t: br * 2, pos: [PL, BENCH + 0.3, 0.3], size: 0.6 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(f, X, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, 1.7, 3.3], look: [0, 1.55, 0], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.5, 0];
      overlay = all(hookOv(), card("UYLUK KEMİĞİ", "Sandığından çok daha sağlam", X.span(f, sw(1), sw(1) + 6)));
      break;
    }
    case "concrete": {
      hookScene(f, X, FX);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.9, 4.8], look: [0, 1.6, 0], fov: 50 }, { f: sh.f1, pos: [0, 1.9, 4.4], look: [0, 1.6, 0], fov: 50 }]);
      focusPt = [0, 1.5, 0];
      const p = X.smooth(X.span(f, sw(2), sw(5) + 6));
      const bars = (g, w) => { const k = w / 1080, base = 1640 * k; g.save(); [["BETON", 0.22, "#9a9a98", 330], ["KEMİK", 0.9, "#f2ead6", 750]].forEach(([t, v, c, x]) => { const hh = 300 * k * v * p; g.fillStyle = c; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.fillRect((x - 80) * k, base - hh, 160 * k, hh); g.strokeRect((x - 80) * k, base - hh, 160 * k, hh); g.font = FONT(900, 46 * k); g.textAlign = "center"; g.fillStyle = "#fff"; g.lineWidth = 9 * k; g.strokeText(t, x * k, base + 52 * k); g.fillText(t, x * k, base + 52 * k); }); g.restore(); };
      overlay = all(line("BASINCA DAYANIKLILIKTA", 330, "#ffffff", 100), line("BETONU KAT KAT GEÇER", 450, ACC, 105, X.span(f, sw(4) - 3, sw(4) + 6)), bars);
      break;
    }
    case "load": {
      noPress();
      put(R.bone, 0, BENCH + 0.55, 0.0, 0, 1);
      const n = Math.min(4, Math.floor(X.span(f, sw(4), sw(7)) * 4.99));
      R.weights.forEach((w, i) => { if (i < n) { const drop = X.easeIn(X.span(f, sw(4) + i * 12, sw(4) + i * 12 + 6)); put(w, 0, BENCH + 1.15 + i * 0.15 + (1 - drop) * 0.8, 0, 0.3 * i, 1); } });
      if (n > 0) FX.push({ kind: "check", pos: [0.55, BENCH + 0.6, 0.3], size: 0.3 * X.back(X.span(f, sw(7) - 2, sw(7) + 8)) });
      const C = sw(7) + 22; // sessizlik: ikinci açı
      if (f < C) cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.85, 3.8], look: [0, 1.65, 0], fov: 50 }, { f: C, pos: [0.2, 1.85, 3.4], look: [0, 1.65, 0], fov: 50 }]);
      else cam = E.camAt(f, [{ f: C, pos: [1.4, 1.3, 2.6], look: [0, 1.6, 0], fov: 50 }, { f: sh.f1, pos: [1.2, 1.3, 2.4], look: [0, 1.6, 0], fov: 50 }]);
      focusPt = [0, 1.5, 0];
      overlay = all(line("UYLUK KEMİĞİ", 330, "#ffffff", 120), line("TONLARCA YÜKÜ TAŞIR", 450, ACC, 105, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "flex": {
      const B = sw(5) - 3; // "kendini onarabiliyor"
      put(R.bone2, 0.35, BENCH + 0.5, 0, 0, 1); R.bone2.rotation.z = Math.PI / 2 + 0.12 * Math.sin(f * 0.25) * (f < B ? 1 : 0.2);
      concrete(f < B ? X.smooth(X.span(f, sw(2), sw(2) + 8)) : 0.6); R.conc.forEach((c) => (c.position.x += -0.3));
      if (f >= B) { put(R.crack2, 0.35, BENCH + 0.5, 0.12, 0, 1); R.crack2.material.opacity = 1 - X.span(f, B + 6, sh.f1 - 6); FX.push({ kind: "sparkle", t: f / 30, pos: [0.35, BENCH + 0.62, 0.2], size: 0.4 }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.55, 2.6], look: [0.05, 1.45, 0], fov: 50 }, { f: sh.f1, pos: [0.25, 1.55, 2.1], look: [0.3, 1.45, 0], fov: 50 }]);
      focusPt = [0.2, 1.4, 0];
      overlay = all(line(f < B ? "BETONUN AKSİNE ESNİYOR" : "KENDİNİ ONARABİLİYOR", 330, "#ffffff", 100), line(f < B ? "BETON: ÇATLAR" : "ÇATLAK KAPANIYOR", 450, f < B ? "#c8c8c8" : "#5ad08a", 110, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "why": {
      noPress();
      A.push({ id: "doktor", pos: [-0.5, 0, 1.2], st: st(3021, { face: "think", arms: "think", look: 0.5 }) });
      put(R.bone2, 0.35, BENCH + 0.5, 0, 0, 1); R.bone2.rotation.z = Math.PI / 2;
      FX.push({ kind: "question", pos: [0.35, BENCH + 0.95, 0.2], size: 0.45 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.5, 4.0], look: [-0.05, 1.3, 0], fov: 50 }, { f: sh.f1, pos: [0.0, 1.5, 3.6], look: [-0.05, 1.3, 0], fov: 50 }]);
      focusPt = [-0.3, 1.3, 0.5];
      overlay = all(line("PEKİ KEMİKLER", 330, "#ffffff", 120), line("NEDEN KIRILIYOR?", 450, "#ff7a5a", 120, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "side": {
      noPress();
      const H = sw(1) - 2, Bd = sw(5) - 2; // "yandan", "bükülmeye"
      put(R.bone2, 0, BENCH + 0.35, 0, 0, 1); R.bone2.rotation.z = Math.PI / 2;
      R.sup.forEach((s, i) => put(s, (i ? 0.48 : -0.48), BENCH, 0, 0, 1));
      const push = X.smooth(X.span(f, Bd, Bd + 20));
      put(R.pusher, 0, BENCH + 0.5 - push * 0.04, 0, 0, 1);
      const ar = X.easeIn(X.span(f, H, H + 10));
      if (f >= H) put(R.arrow, -1.0 + ar * 0.55, BENCH + 0.35, 0.15, 0, 1);
      const bend = Math.max(X.span(f, H + 10, H + 16) * 0.5, push);
      R.bone2.rotation.z = Math.PI / 2; R.bone2.scale.set(1, 1, 1); R.bone2.position.y = BENCH + 0.35 - 0.03 * bend;
      if (bend > 0.3) { put(R.crack2, 0, BENCH + 0.36, 0.1, 0, 0.7); R.crack2.rotation.z = Math.PI / 2; }
      if (f >= H + 10 && f < H + 18) FX.push({ kind: "burst", t: 0, pos: [-0.4, BENCH + 0.38, 0.25], size: 0.4, opt: { col: "#fff3a8" } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 2.4], look: [0, 1.25, 0], fov: 50 }, { f: sh.f1, pos: [0, 1.35, 2.0], look: [0, 1.25, 0], fov: 50 }]);
      focusPt = [0, BENCH + 0.35, 0];
      overlay = all(line("ZAYIF NOKTASI:", 330, "#ffffff", 115), bullets(["YANDAN DARBE", "BÜKÜLME"], 1380, [X.span(f, H - 2, H + 5), X.span(f, Bd - 2, Bd + 5)], "#ffffff", "rgba(14,20,30,.85)", 62));
      break;
    }
    case "fall": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      const B = sw(3) - 3; // "aslında yanlış yönden"
      if (f < B) {
        light = "day";
        const t = X.span(f, sh.f0, B);
        A.push({ id: "patenci", pos: [KX - 0.6 + t * 1.2, 0.04, 0.3], roll: -0.5 * X.smooth(X.span(f, sh.f0 + 10, B - 5)), st: st(3022, { face: "shock", arms: "up", legs: "run", phase: f / 12 }), flip: true });
        FX.push({ kind: "stars", t: f / 30, pos: [KX + t * 1.2, 2.1, 0.3], size: 0.6 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.4, 3.8], look: [KX, 1.1, 0], fov: 50 }, { f: B, pos: [KX + 0.4, 1.4, 3.6], look: [KX + 0.4, 1.0, 0], fov: 50 }]);
        focusPt = [KX, 1, 0.3];
        overlay = all(line("DÜŞERKEN", 330, "#ffffff", 125), note("KUVVET YANDAN GELİR", X.span(f, sh.f0 + 10, sh.f0 + 16), 540, 1480));
      } else if (f < LOOP) {
        noPress();
        put(R.bone2, 0, BENCH + 0.35, 0, 0, 1); R.bone2.rotation.z = Math.PI / 2;
        const ar = X.easeIn(X.span(f, sw(5) - 4, sw(5) + 6));
        put(R.arrow, -1.0 + ar * 0.55, BENCH + 0.35, 0.15, 0, 1);
        if (ar > 0.95) { put(R.crack2, 0, BENCH + 0.36, 0.1, 0, 0.7); R.crack2.rotation.z = Math.PI / 2; }
        put(R.weights[0], 0, BENCH + 0.0, -0.4, 0, 0.001);
        cam = E.camAt(f, [{ f: B, pos: [0, 1.4, 2.4], look: [0, 1.25, 0], fov: 50 }, { f: LOOP, pos: [0, 1.75, 3.7], look: [0, 1.6, 0], fov: 50 }]);
        focusPt = [0, 1.3, 0];
        overlay = all(line("YANLIŞ YÖNDEN", 330, "#ffffff", 120), line("GELEN KUVVET!", 450, "#ff6a4a", 125, X.span(f, sw(4) - 3, sw(4) + 6)));
      } else {
        hookScene(0, X, FX);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.5, 0];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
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
