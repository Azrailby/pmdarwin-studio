// Kokular ve anılar — PMDARWIN (Barış anlatıcı sesi). Kaynak: Herz 2004 (Chemical Senses); Harvard Gazette.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "why", "relay", "skip", "direct", "vivid", "cake"];
const INKC = "#1c1218", ACC = "#ffc24a", CARDBG = "rgba(30,18,24,.88)", SUBC = "#fbe8f0";
const MX = 40;               // anı mutfağı (yıllar önce)
const BRX = 80, BRY = 2.4;   // beyin şeması
const BS = 0.62;             // beyin ölçeği
let R = {};

function makeCake(E, s = 1) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.32 * s, 0.32 * s, 0.22 * s, E.mat("#b8743a"), [0, 0, 0], { parent: g, seg: 24 });
  E.cyl(0.33 * s, 0.33 * s, 0.05 * s, E.mat("#fff4e8"), [0, 0.22 * s, 0], { parent: g, seg: 24 });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; E.sphere(0.04 * s, E.mat("#d8283a"), [Math.cos(a) * 0.22 * s, 0.29 * s, Math.sin(a) * 0.22 * s], { parent: g, seg: 8 }); }
  E.cyl(0.4 * s, 0.4 * s, 0.03 * s, E.mat("#e8e8f0"), [0, -0.03 * s, 0], { parent: g, seg: 24 });
  return g;
}
const L = (p) => [BRX + p[0] * BS, BRY + p[1] * BS, p[2] * BS]; // beyin yerelinden dünyaya
const NODES = { eye: [-3.4, 0.35, 0.9], ear: [-2.9, 1.5, 0.6], nose: [-3.4, -0.75, 0.4], bulb: [-1.9, -0.8, 0.3], thal: [0.1, 0.05, 0.3], amy: [-0.7, -1.0, 0.7], hip: [0.45, -0.95, 0.7], vis: [2.0, 0.4, 0.4], aud: [0.6, 1.3, 0.5] };
function pathAt(pts, u) { const n = pts.length - 1, t = Math.min(0.9999, Math.max(0, u)) * n, i = Math.floor(t), k = t - i; return pts[i].map((v, j) => v + (pts[i + 1][j] - v) * k); }

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.planks("#9a6a42"), 600, 0.3, [0, -0.03, 0]);
  // ---- bugünkü mutfak ----
  S.room({ x: 0, z: -1, w: 7, d: 5, h: 3.6, wall: T.tiles("#f4f0e8", "#dfe8e4", 10), floor: T.tiles("#d8d0c4", "#c4bcb0", 6), door: false, window: true });
  S.counter(0.3, -2.4, { w: 4, col: "#5a7a8a", top: "#f0ece4" });
  R.cake = makeCake(E, 1);
  E.actor("ela", { skin: "#f0c8a8", shirt: "#3a9a9a", pants: "#3a3a5a", hair: "long", hairCol: "#6a3a1a", seed: 2811 });
  // ---- anı mutfağı (eski) ----
  S.room({ x: MX, z: -1, w: 7, d: 5, h: 3.4, wall: T.wallpaper("#f2d8a8", "#e8c490", "diamond"), floor: T.planks("#8a5a32"), door: true, window: true });
  S.table(MX, -0.6, { w: 1.8, d: 1.0, col: "#8a5a36", cloth: "#e8f0f4" });
  R.cake2 = makeCake(E, 1);
  S.chair(MX - 0.5, 0.3, { col: "#a85a3a", rot: 0 }); S.frame(MX + 1.6, 2.1, -3.45, { kind: "portrait" }); S.shelf(MX - 2.4, -3.2, { seed: 9 });
  E.actor("ninem", { skin: "#f0d0b0", shirt: "#b85a6a", apron: "#f4f0e4", pants: "#5a4a4a", dress: "#b85a6a", hair: "bun", hairCol: "#d8d4d0", glasses: true, seed: 2812 });
  E.actor("kucukela", { build: "kid", skin: "#f0c8a8", shirt: "#f0c84a", pants: "#4a6aa0", hair: "long", hairCol: "#6a3a1a", seed: 2813 });
  // koku izleri
  R.scent = []; for (let i = 0; i < 24; i++) { const s = E.sphere(0.05, E.mat("#fff6e8", { transparent: true, opacity: 0.8 }), [0, -50, 0], { seg: 8 }); s.castShadow = false; R.scent.push(s); }
  // ---- beyin şeması ----
  S.room({ x: BRX, z: -1, w: 9, d: 6, h: 6, wall: T.wallpaper("#1e2034", "#24283e", "dots"), floor: T.planks("#2a2a3a"), door: false, window: false });
  const G = E.group(null, [BRX, BRY, 0]); G.scale.setScalar(BS); R.G = G;
  const bm = E.mat("#f4a0b4", { transparent: true, opacity: 0.3 }); bm.depthWrite = false;
  const br = E.sphere(2.2, bm, [0, 0.2, 0], { parent: G, seg: 32, scale: [1.3, 0.95, 0.85] }); br.renderOrder = 3; br.castShadow = false;
  const cb = E.sphere(0.9, bm, [1.9, -1.2, 0], { parent: G, seg: 20, scale: [1, 0.7, 0.8] }); cb.renderOrder = 3;
  E.cyl(0.3, 0.4, 1.2, E.mat("#e890a8", { transparent: true, opacity: 0.45 }), [1.0, -2.4, -0.8], { parent: G, seg: 14 });
  const node = (p, col, r) => E.sphere(r, E.mat(col, { emissive: col, glow: 0.25 }), p, { parent: G, seg: 18 });
  R.thal = node(NODES.thal, "#ffd84a", 0.38); R.amy = node(NODES.amy, "#ff4a5a", 0.3); R.vis = node(NODES.vis, "#ffe8a0", 0.25); R.aud = node(NODES.aud, "#9ad0ff", 0.25);
  R.hip = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.13, 10, 24, Math.PI * 1.3), E.mat("#a86ad8", { emissive: "#a86ad8", glow: 0.25 })); R.hip.position.set(...NODES.hip); R.hip.rotation.z = 0.4; E.add(R.hip, G);
  R.bulb = node(NODES.bulb, "#5ad07a", 0.22); E.cyl(0.06, 0.06, 1.4, E.mat("#5ad07a"), [-2.6, -0.78, 0.35], { parent: G, rot: [0, 0, Math.PI / 2], center: true, seg: 8 });
  // göz, kulak, burun
  E.sphere(0.4, E.mat("#ffffff"), NODES.eye, { parent: G, seg: 18 }); E.sphere(0.2, E.mat("#3a7ad0"), [NODES.eye[0] - 0.24, NODES.eye[1], NODES.eye[2] + 0.12], { parent: G, seg: 12 });
  const ear = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.12, 8, 20, Math.PI * 1.5), E.mat("#f0c0a0")); ear.position.set(...NODES.ear); ear.rotation.z = -1.2; E.add(ear, G);
  E.cone(0.35, 0.8, E.mat("#f0c0a0"), [NODES.nose[0] - 0.1, NODES.nose[1] - 0.4, NODES.nose[2]], { parent: G, seg: 14, rot: [0, 0, 0.5] });
  // durak tabelası (aktarma merkezi)
  R.stop = E.group(G, [0.1, 0.75, 0.9]);
  E.cyl(0.04, 0.04, 0.7, E.mat("#5a5a6a"), [0, 0, 0], { parent: R.stop, seg: 6 });
  E.label(T.sign("DURAK", { bg: "#2a6ad0", fg: "#ffffff", size: 170 }), 0.9, 0.34, [0, 0.85, 0], { parent: R.stop });
  const lab = (t, p, bg, w = 1.5) => E.label(T.sign(t, { bg, fg: "#ffffff", size: 150, border: null }), w, w * 0.3, p, { parent: G });
  lab("DUYGU", [-1.15, -1.55, 1.2], "#d83a4a", 1.2); lab("ANI", [0.85, -1.55, 1.2], "#8a4ac8", 0.9);
  R.sig = []; for (let i = 0; i < 24; i++) { const s = E.sphere(0.13, E.flat("#ffffff", { fog: false }), [0, -50, 0], { parent: G, seg: 10 }); s.userData.noink = true; R.sig.push(s); }
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.cake, R.cake2, ...R.scent, ...R.sig); [R.amy, R.hip, R.thal].forEach((m) => m.scale.setScalar(1)); }
function scent(f, from, to, k = 1) { // kekten buruna dalgalı koku izleri
  R.scent.forEach((s, i) => { const tr = i % 3, u = pm(f * 0.02 + Math.floor(i / 3) / 8); const x = from[0] + (to[0] - from[0]) * u, y = from[1] + (to[1] - from[1]) * u + Math.sin(u * 9 + tr * 2 + f * 0.05) * 0.12, z = from[2] + (to[2] - from[2]) * u + (tr - 1) * 0.08 + Math.cos(u * 7 + tr) * 0.08; put(s, x, y, z, 0, (0.6 + 0.6 * Math.sin(u * Math.PI)) * k); s.material.opacity = 0.85 * Math.sin(u * Math.PI); });
}
function signals(f, sets) { // sets: [{pts, col, n, sp, off}]
  let j = 0;
  for (const s of sets) for (let i = 0; i < s.n && j < R.sig.length; i++, j++) { const m = R.sig[j], u = pm(f * s.sp + i / s.n + (s.off || 0)); const p = pathAt(s.pts, u); m.visible = true; m.position.set(...p); m.scale.setScalar(1); m.material.color.set(s.col); }
}
const P = (k) => NODES[k];
const lift = (a, b, h) => { const m = a.map((v, i) => (v + b[i]) / 2); m[1] += h; return m; };

const HOOK_CAM = { pos: [0.15, 1.75, 2.6], look: [0.2, 1.45, -2.0], fov: 50 };
const hookOv = (a = 1) => hookQ("BİR KOKU SENİ", "ÇOCUKLUĞUNA GÖTÜRÜR", a, "#ffffff", ACC);
function hookScene(f, A, st) {
  put(R.cake, 0.7, 1.18, -2.3, 0, 1);
  A.push({ id: "ela", pos: [-0.15, 0, -1.55], st: st(2811, { face: "laugh", arms: "chin", headTilt: 6, look: 0.6 }) });
  scent(f, [0.7, 1.5, -2.3], [0.1, 1.95, -1.4], 1);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const memory = (vivid = 0) => {
    put(R.cake2, MX + 0.1, 0.95, -0.6, 0, 1);
    A.push({ id: "ninem", pos: [MX + 0.55, 0, -1.3], st: st(2812, { face: "happy", arms: "present", look: -0.5 }), flip: true });
    A.push({ id: "kucukela", pos: [MX - 0.5, 0.6, 0.3], st: st(2813, { face: vivid ? "laugh" : "wow", arms: vivid ? "cheer" : "reach", look: 0.4 }) });
    scent(f, [MX + 0.1, 1.3, -0.6], [MX - 0.4, 1.45, 0.6], 0.8);
  };

  switch (sh.name) {
    case "hook": {
      const B = sw(6) - 3; // "yıllar önceki bir güne" → anı
      if (f < B) {
        hookScene(f, A, st);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [0.15, 1.75, 2.2], look: [0.2, 1.45, -2.0], fov: 50 }], { creep: 0 });
        focusPt = [0, 1.6, -1.6];
        overlay = all(hookOv(), card("BİR KOKU ALDIN…", "ve bir anda yıllar önceye", X.span(f, sw(2), sw(2) + 6)));
      } else {
        light = "golden";
        memory(0);
        const sw2 = X.span(f, B, B + 10);
        cam = E.camAt(f, [{ f: B, pos: [MX - 0.1, 1.2, 3.8], look: [MX - 0.1, 1.3, -0.6], fov: 50 }, { f: sh.f1, pos: [MX - 0.1, 1.2, 3.4], look: [MX - 0.1, 1.3, -0.6], fov: 50 }]);
        focusPt = [MX, 1.1, -0.6];
        overlay = all(tint("#c89a5a", 0.28), tint("#ffffff", 0.7 * (1 - sw2)), line("YILLAR ÖNCEKİ", 330, "#ffffff", 120), line("BİR GÜNE!", 450, ACC, 130, X.span(f, sw(9) - 3, sw(9) + 6)));
        FX.push({ kind: "sparkle", t: f / 30, pos: [MX - 0.2, 2.2, 0], size: 1.0 });
      }
      break;
    }
    case "why": {
      put(R.cake, 0.7, 1.18, -2.3, 0, 1);
      A.push({ id: "ela", pos: [-0.15, 0, -1.55], st: st(2811, { face: "think", arms: "think", look: 0.4 }) });
      FX.push({ kind: "question", pos: [0.35, 2.55, -1.5], size: 0.55 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.6, 2.4], look: [0.0, 1.7, -2.0], fov: 50 }, { f: sh.f1, pos: [0.1, 1.6, 2.1], look: [0.0, 1.7, -2.0], fov: 50 }]);
      focusPt = [0, 1.7, -1.5];
      overlay = line("NEDEN?", 360, ACC, 170, X.back(X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "relay": {
      const eyePath = [P("eye"), lift(P("eye"), P("thal"), 0.2), P("thal"), lift(P("thal"), P("vis"), 0.4), P("vis")];
      const earPath = [P("ear"), P("thal"), P("aud")];
      signals(f, [{ pts: eyePath, col: "#ffe87a", n: 6, sp: 0.018 }, { pts: earPath, col: "#8ad0ff", n: 5, sp: 0.022, off: 0.3 }]);
      R.thal.scale.setScalar(1 + 0.12 * Math.sin(f / 4));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BRX - 0.35, BRY + 0.2, 7.6], look: [BRX - 0.35, BRY - 0.15, 0], fov: 50 }, { f: sh.f1, pos: [BRX - 0.2, BRY + 0.2, 6.6], look: [BRX - 0.2, BRY - 0.15, 0], fov: 50 }]);
      focusPt = [BRX, BRY, 0];
      overlay = all(line("GÖRME VE İŞİTME", 330, "#ffffff", 115), line("ÖNCE AKTARMA MERKEZİ", 450, "#ffd84a", 100, X.span(f, sw(7) - 3, sw(7) + 6)), card("AKTARMA DURAĞI: TALAMUS", "Göz ve kulak sinyali önce buradan geçer", X.span(f, sw(7), sw(7) + 6)));
      break;
    }
    case "skip": {
      const smell = [P("nose"), P("bulb"), lift(P("bulb"), P("amy"), -0.1), P("amy")];
      signals(f, [{ pts: smell, col: "#7aff9a", n: 7, sp: 0.03 }]);
      const s1 = L(NODES.thal);
      if (f > sw(4) - 3) FX.push({ kind: "cross", pos: [s1[0] + 0.05, s1[1] + 0.95, 1.2], size: 0.45 * X.back(X.span(f, sw(4) - 3, sw(4) + 5)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BRX - 1.1, BRY - 0.2, 5.4], look: [BRX - 0.8, BRY - 0.25, 0], fov: 50 }, { f: sh.f1, pos: [BRX - 1.0, BRY - 0.2, 5.0], look: [BRX - 0.7, BRY - 0.25, 0], fov: 50 }]);
      focusPt = [BRX - 0.8, BRY - 0.3, 0];
      overlay = all(line("KOKU İSE", 330, "#ffffff", 125), line("BU DURAĞI ATLIYOR!", 450, "#7aff9a", 110, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "direct": {
      const toAmy = [P("nose"), P("bulb"), P("amy")], toHip = [P("nose"), P("bulb"), lift(P("amy"), P("hip"), -0.2), P("hip")];
      const B = sw(4) - 3; // "ve anıları saklayan hipokampüse"
      signals(f, [{ pts: toAmy, col: "#ff8a9a", n: 6, sp: 0.03 }, ...(f >= B ? [{ pts: toHip, col: "#c89aff", n: 6, sp: 0.03, off: 0.5 }] : [])]);
      R.amy.scale.setScalar(1 + 0.25 * Math.abs(Math.sin(f / 5)) * X.span(f, sw(3) - 4, sw(3) + 4));
      R.hip.scale.setScalar(1 + 0.25 * Math.abs(Math.sin(f / 5)) * X.span(f, sw(7) - 4, sw(7) + 4));
      const fp = f < B ? L(NODES.amy) : L(NODES.hip);
      cam = E.camAt(f, [{ f: sh.f0, pos: [BRX - 0.6, BRY - 0.2, 5.8], look: [BRX - 0.45, BRY - 0.45, 0], fov: 50 }, { f: B, pos: [BRX - 0.4, BRY - 0.25, 5.2], look: [BRX - 0.3, BRY - 0.5, 0], fov: 50 }, { f: sh.f1, pos: [BRX - 0.1, BRY - 0.25, 5.2], look: [BRX - 0.1, BRY - 0.5, 0], fov: 50 }]);
      focusPt = fp;
      overlay = f < B ? all(line("DOĞRUDAN", 330, "#ffffff", 125), line("DUYGU MERKEZİ: AMİGDALA", 450, "#ff6a7a", 90, X.span(f, sw(3) - 3, sw(3) + 6)))
        : all(line("VE ANI MERKEZİ:", 330, "#ffffff", 115), line("HİPOKAMPÜS", 450, "#c89aff", 125, X.span(f, sw(7) - 3, sw(7) + 6)));
      break;
    }
    case "vivid": {
      light = "golden";
      memory(1);
      const v = X.smooth(X.span(f, sw(5) - 3, sw(6) + 4));
      FX.push({ kind: "hearts", t: pm(f / 40), pos: [MX + 0.1, 2.3, -0.4], size: 0.9 * v });
      FX.push({ kind: "sparkle", t: f / 30, pos: [MX - 0.6, 2.0, 0.1], size: 0.8 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.5, 1.2, 3.8], look: [MX - 0.1, 1.3, -0.6], fov: 50 }, { f: sh.f1, pos: [MX + 0.2, 1.2, 3.4], look: [MX - 0.1, 1.3, -0.6], fov: 50 }]);
      focusPt = [MX, 1.1, -0.6];
      overlay = all(tint("#c89a5a", 0.28 * (1 - v)), line("DAHA CANLI", 330, "#ffffff", 130, X.span(f, sw(5) - 3, sw(5) + 6)), line("DAHA DUYGUSAL", 450, "#ff7a9a", 125, X.span(f, sw(8) - 3, sw(8) + 6)), card("KOKUYLA GELEN ANILAR", "Beyindeki kısa yol sayesinde"));
      break;
    }
    case "cake": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        hookScene(f, A, st);
        const tp = f >= sw(6) - 3;
        if (tp) { FX.push({ kind: "stars", t: f / 30, pos: [-0.15, 1.6, -1.2], size: 1.3 }); FX.push({ kind: "sparkle", t: f / 30, pos: [0.2, 1.2, -1.2], size: 1.1 }); }
        flash = tp ? 0.3 * (1 - X.span(f, sw(6) - 3, sw(6) + 6)) : 0;
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.3, 1.55, 1.4], look: [0.3, 1.4, -2.0], fov: 50 }, { f: sw(3), pos: [1.2, 1.55, 1.2], look: [0.3, 1.4, -2.0], fov: 50 }, { f: LOOP, pos: [0.2, 1.7, 2.3], look: [0.2, 1.45, -2.0], fov: 50 }]);
        focusPt = [0.6, 1.3, -2.3];
        overlay = all(line("BİR KEK KOKUSU BİLE", 330, "#ffffff", 105), line("SENİ IŞINLAYABİLİR", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        hookScene(f, A, st);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.6, -1.6];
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
