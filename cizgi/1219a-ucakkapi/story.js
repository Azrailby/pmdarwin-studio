// Uçak kapısı — PMDARWIN (Barış anlatıcı sesi). Kaynak: FAA; Boeing/Airbus kapı tasarımı.
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "can", "no", "pressure", "force", "plug", "strong", "landed"];
const INKC = "#0e1622", ACC = "#ffd24a", CARDBG = "rgba(14,22,34,.88)", SUBC = "#dceaff";
const SY = 200, PX = 40, GX = 80;
let R = {};

function makeDoor(E, parent) {
  const g = E.group(parent, [0, 0, 0]);
  E.box(0.06, 1.9, 0.95, E.mat("#e4e8ee"), [0, 0, 0], { parent: g });
  E.box(0.07, 0.35, 0.3, E.mat("#9ac8f0", { emissive: "#bfe4ff", glow: 0.3 }), [-0.01, 1.3, 0], { parent: g });
  const lever = E.box(0.08, 0.08, 0.42, E.mat("#d83a3a"), [-0.07, 1.0, 0.05], { parent: g }); g.userData.lever = lever;
  E.box(0.05, 0.12, 0.5, E.mat("#f4c83a"), [-0.04, 0.55, 0], { parent: g });
  return g;
}
function makePlane(E) {
  const g = E.group(null, [GX, 0, -3]), W = E.mat("#f0f2f6"), B = E.mat("#2a5ab0");
  E.cyl(1.6, 1.6, 22, W, [0, 2.6, 0], { parent: g, seg: 24, center: true, rot: [0, 0, Math.PI / 2] });
  E.box(22, 0.25, 0.05, B, [0, 2.4, 1.6], { parent: g, center: true });
  E.sphere(1.6, W, [11, 2.6, 0], { parent: g, seg: 24, scale: [1.6, 1, 1] });
  E.cone(1.6, 4, W, [-11, 2.6, 0], { parent: g, seg: 24, rot: [0, 0, Math.PI / 2] }).position.set(-12.5, 2.6, 0);
  E.box(3, 0.2, 14, W, [0, 1.8, -7], { parent: g, center: true }); E.box(2.2, 3, 0.2, B, [-12, 4.5, 0], { parent: g, center: true });
  for (let i = 0; i < 12; i++) E.box(0.35, 0.4, 0.05, E.mat("#2a3a5a"), [-6 + i * 1.1, 3.0, 1.58], { parent: g, center: true });
  for (const z of [-0.8, 0.8]) { E.cyl(0.08, 0.08, 1.2, E.mat("#3a3a3a"), [5, 0, z], { parent: g, seg: 8 }); E.cyl(0.35, 0.35, 0.3, E.mat("#1a1a1a"), [5, 0.35, z], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] }); }
  // açık kapı boşluğu + merdiven
  E.box(0.95, 1.9, 0.06, E.mat("#2a2e38"), [7.5, 1.85, 1.62], { parent: g });
  const dg = E.group(g, [7.02, 1.85, 1.63]); E.box(0.95, 1.9, 0.06, E.mat("#e4e8ee"), [0.475, 0, 0], { parent: dg }); g.userData.door = dg;
  for (let i = 0; i < 8; i++) E.box(1.1, 0.22, 0.5, E.mat("#c8ccd4"), [7.5, i * 0.23, 1.8 + (8 - i) * 0.32], { parent: g });
  E.box(1.1, 1.9, 3, E.mat("#8a94a4"), [7.5, 0, 3.2], { parent: g }).scale.set(1, 0.001, 1);
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.stone("#8a8a88"), 600, 0.2, [0, -0.02, 0]);
  // kabin (x=0): koridor z boyunca, kapı sağ duvarda (x = 1.6)
  E.box(3.4, 0.05, 14, E.mat("#5a6a8a", { map: T.carpet("#4a5a7a", "#6a7a9a") }), [0, 0, 0]);
  E.box(0.1, 2.4, 14, E.mat("#eef0f4"), [-1.7, 0, 0]); E.box(0.1, 0.5, 14, E.mat("#d8dce4"), [0, 2.35, 0]).scale.x = 34;
  for (const [z0, z1] of [[-7, -0.55], [0.55, 7]]) E.box(0.1, 2.4, z1 - z0, E.mat("#eef0f4"), [1.7, 0, (z0 + z1) / 2]);
  E.box(0.1, 0.5, 1.1, E.mat("#eef0f4"), [1.7, 1.9, 0]);
  for (let z = -6; z <= 6; z += 1.2) { if (Math.abs(z) < 1) continue; for (const x of [-1.7, 1.7]) E.box(0.12, 0.4, 0.3, E.mat("#bfe4ff", { emissive: "#bfe4ff", glow: 0.5 }), [x * 0.98, 1.3, z]); }
  for (let z = -6.5; z <= 6.5; z += 1.0) { if (Math.abs(z) < 3.6) continue; for (const x of [-1.15, -0.65, 0.65, 1.15]) { E.box(0.45, 0.45, 0.45, E.mat("#2a4a8a"), [x, 0, z]); E.box(0.45, 0.7, 0.12, E.mat("#2a4a8a"), [x, 0.45, z + 0.2]); } }
  E.box(0.3, 0.2, 14, E.mat("#d8dce4"), [-1.35, 2.0, 0]); E.box(0.3, 0.2, 14, E.mat("#d8dce4"), [1.35, 2.0, 0]).position.z = 0;
  R.doorG = E.group(null, [1.66, 0.02, 0]); R.door = makeDoor(E, R.doorG);
  E.box(0.08, 0.06, 1.1, E.mat("#8a94a4"), [1.64, 1.94, 0]); E.box(0.08, 1.95, 0.06, E.mat("#8a94a4"), [1.64, 0, -0.52]); E.box(0.08, 1.95, 0.06, E.mat("#8a94a4"), [1.64, 0, 0.52]);
  R.arrows = []; for (let i = 0; i < 6; i++) { const a = E.group(null, [0, -50, 0]); E.cyl(0.04, 0.04, 0.45, E.mat("#e03a2a"), [0, 0, 0], { parent: a, seg: 8, center: true, rot: [0, 0, -Math.PI / 2] }); E.cone(0.1, 0.18, E.mat("#e03a2a"), [0, 0, 0], { parent: a, seg: 10, rot: [0, 0, -Math.PI / 2] }).position.set(0.3, 0, 0); R.arrows.push(a); }
  // basınç kesiti (SY)
  const ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(1.6, 0.12, 12, 48), E.mat("#e8ecf2")); ring.position.set(0, SY, 0); E.add(ring);
  E.box(2.6, 0.08, 0.3, E.mat("#5a6a8a"), [0, SY - 0.8, 0]);
  R.mols = []; for (let i = 0; i < 70; i++) R.mols.push(E.sphere(0.05, E.mat(i < 56 ? "#3a8ae0" : "#9ac8f0"), [0, -50, 0], { seg: 8 }));
  // kapı tapası şeması (PX), yukarıdan bakış
  E.box(3, 0.4, 0.3, E.mat("#c8ccd4"), [PX - 2.1, 0, 0]); E.box(3, 0.4, 0.3, E.mat("#c8ccd4"), [PX + 2.1, 0, 0]);
  E.box(0.15, 0.4, 0.12, E.mat("#8a94a4"), [PX - 0.62, 0, -0.1]); E.box(0.15, 0.4, 0.12, E.mat("#8a94a4"), [PX + 0.62, 0, -0.1]);
  R.plug = E.box(1.5, 0.42, 0.18, E.mat("#e4e8ee"), [PX, 0, 0.1], {});
  E.box(8, 0.02, 3, E.mat("#2a5a9a"), [PX, -0.01, -1.6]); E.box(8, 0.02, 3, E.mat("#e8dcc0"), [PX, -0.01, 1.6]);
  // yerdeki uçak (GX)
  R.plane = makePlane(E);
  for (let i = -3; i <= 3; i++) E.box(1.2, 0.02, 0.15, E.mat("#f4e04a"), [GX + i * 3, 0.01, 6]);
  S.clouds({ n: 8, y: 30 });
  E.actor("selin", { skin: "#f2cfae", shirt: "#e05a5a", pants: "#3a3a5a", hair: "long", hairCol: "#2a1a10", seed: 1901 });
  E.actor("dev", { build: "stout", skin: "#c98f66", shirt: "#3a3a3a", pants: "#2a2a4a", hair: "short", hairCol: "#1a1a1a", beard: true, seed: 1902 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.arrows, ...R.mols); R.door.position.set(0, 0, 0); R.door.rotation.set(0, 0, 0); R.door.userData.lever.rotation.set(0, 0, 0); R.plug.position.set(PX, 0, 0.1); R.plug.rotation.set(0, 0, 0); R.plane.userData.door.rotation.y = 0; }
const alt = (a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(14,22,34,.85)"; g.beginPath(); g.roundRect(700 * k, 560 * k, 320 * k, 120 * k, 20 * k); g.fill();
  g.fillStyle = "#7ad0ff"; g.font = FONT(800, 32 * k); g.textAlign = "center"; g.fillText("İRTİFA", 860 * k, 600 * k); g.fillStyle = "#fff"; g.font = FONT(900, 52 * k); g.fillText("10.000 m", 860 * k, 655 * k); g.restore(); };

// kanca: Selin kapı koluna uzanıyor
const HOOK_CAM = { pos: [-1.55, 1.5, 0.4], look: [1.6, 1.2, 0.35], fov: 50 };
function hookScene(E, lf, A) {
  A.push({ id: "selin", pos: [1.0, 0, 0.85], st: { face: "sly", arms: "reach", look: 0.7, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  R.door.userData.lever.rotation.x = 0.08 * Math.sin(lf / 6);
}
const hookOv = (a = 1) => all(hookQ("UÇARKEN KAPIYI", "AÇABİLİR MİSİN?", a), alt(a));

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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [-1.3, 1.5, 0.4], look: [1.6, 1.2, 0.35], fov: 50 }], { creep: 0 });
      focusPt = [1.2, 1.2, 0.6];
      overlay = hookOv();
      break;
    }
    case "can": {
      A.push({ id: "selin", pos: [1.0, 0, 0.85], st: st(1901, { face: "nervous", arms: "reach", look: 0.8 }) });
      R.door.userData.lever.rotation.x = 0.15 * Math.sin(f / 4);
      FX.push({ kind: "question", pos: [1.3, 1.65, 0.3], size: 0.35 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.35, -1.1], look: [1.55, 1.05, 0.1], fov: 46 }, { f: sh.f1, pos: [0.7, 1.3, -0.9], look: [1.55, 1.05, 0.1], fov: 46 }]);
      focusPt = [1.6, 1.05, 0.05];
      overlay = all(line("AÇABİLİR MİSİN?", 330, ACC, 120));
      break;
    }
    case "no": {
      A.push({ id: "selin", pos: [1.0, 0, 0.85], st: st(1901, { face: "shock", arms: "hang", look: 0.4 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.3, 1.6, 0.6], look: [1.6, 1.3, 0.55], fov: 50 }, { f: sh.f1, pos: [-1.1, 1.6, 0.6], look: [1.6, 1.3, 0.55], fov: 50 }]);
      focusPt = [1, 1.2, 0.3];
      overlay = all(stampTxt("HAYIR", 520, "#d02a2a", 170, X.span(f, sh.f0 + 2, sh.f0 + 9), -0.08));
      break;
    }
    case "pressure": {
      const t = f / 30;
      R.mols.forEach((m, i) => { if (i < 56) { const a = i * 2.4 + t * (0.6 + (i % 3) * 0.3), r = 0.2 + ((i * 0.37) % 1) * 1.25; put(m, Math.cos(a) * r, SY + Math.sin(a * 1.3) * r * 0.9, 0.1, 0, 1); }
        else { const j = i - 56, a = j * 0.45 + t * 0.2, r = 2.1 + (j % 3) * 0.35; put(m, Math.cos(a) * r, SY + Math.sin(a) * r * 1.1, 0.1, 0, 1); } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY, 6.5], look: [0, SY, 0], fov: 50 }, { f: sh.f1, pos: [0, SY, 6.0], look: [0, SY, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      overlay = all(line("İÇERİDEKİ HAVA", 330, "#ffffff", 110), line("ÇOK DAHA BASINÇLI", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 6)), note("İÇ: YOĞUN", 1, 360, 560, "#3a8ae0", "#ffffff"), note("DIŞ: SEYREK", 1, 760, 1110, "#e8f4ff", "#2a5ab0"));
      break;
    }
    case "force": {
      const p = X.span(f, sw(2), sw(4));
      R.arrows.forEach((a, i) => { if (i / 6 > p * 1.2) return; const z = -0.35 + (i % 3) * 0.35, y = 0.6 + Math.floor(i / 3) * 0.7; put(a, 1.05 + 0.08 * Math.sin(f / 4 + i), y, z, 0, 1.1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.2, 1.5, 2.4], look: [1.4, 1.0, 0], fov: 50 }, { f: sh.f1, pos: [0.0, 1.45, 2.0], look: [1.4, 1.0, 0], fov: 50 }]);
      focusPt = [1.4, 1, 0];
      overlay = all(line("KAPIYI ÇERÇEVEYE", 330, "#ffffff", 110), line("TONLARCA KUVVET", 450, "#ff5a3a", 120, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "plug": {
      // yukarıdan: kapı çerçeveden büyük; önce içeri çekilmesi gerekir
      const a = X.smooth(X.span(f, sw(4), sw(6))), b = X.smooth(X.span(f, sw(6), sw(8)));
      R.plug.position.set(PX + b * 0.15, 0, 0.1 + a * 0.45); R.plug.rotation.y = b * 1.2;
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX, 3.4, 0.9], look: [PX, 0, 0.25], fov: 48 }, { f: sh.f1, pos: [PX, 3.1, 0.9], look: [PX, 0, 0.25], fov: 48 }], { creep: 0 });
      focusPt = [PX, 0, 0.2];
      light = "day";
      overlay = all(line("YOLCU KAPILARI", 330, "#ffffff", 110), line("ÖNCE İÇERİ AÇILIR", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 6)), note("DIŞARI", 1, 540, 640, "#bfe4ff", "#1a4a8a"), note("İÇERİ (KABİN)", 1, 540, 1140, "#fff0c8", "#6a4a1a"));
      break;
    }
    case "strong": {
      const tug = Math.sin(f / 3) * 0.04;
      A.push({ id: "dev", pos: [1.0 - tug, 0, 0.8], st: { ...st(1902, { face: "angry", arms: "reach", look: 0.8 }), sweat: 1, lean: -8 } });
      R.door.userData.lever.rotation.x = 0.1 * Math.sin(f / 3);
      FX.push({ kind: "sweat", pos: [0.85, 2.3, 0.9], size: 0.2 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.5, 1.5, 0.45], look: [1.6, 1.2, 0.4], fov: 50 }, { f: sh.f1, pos: [-1.2, 1.5, 0.45], look: [1.6, 1.2, 0.4], fov: 50 }]);
      focusPt = [1.1, 1.3, 0.3];
      overlay = all(line("EN GÜÇLÜ İNSAN BİLE", 330, "#ffffff", 105), line("OYNATAMAZ", 450, "#ff5a3a", 140, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "landed": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const op = X.smooth(X.span(f, sw(7) - 4, sw(9)));
        R.plane.userData.door.rotation.y = -op * 1.9;
        A.push({ id: "selin", pos: [GX + 7.5, 1.85, -1.15 + 0.3 * op], st: st(1901, { face: op > 0.5 ? "happy" : "neutral", arms: op > 0.5 ? "wave" : "hang" }), scale: 0.9 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [GX + 3, 2.4, 10], look: [GX + 5.5, 2.6, -1.5], fov: 50 }, { f: LOOP, pos: [GX + 6, 2.6, 6.5], look: [GX + 7.4, 2.6, -1.4], fov: 48 }]);
        focusPt = [GX + 7.5, 2.6, -1.4];
        light = "day";
        overlay = all(line("YERE İNİNCE BASINÇ EŞİT", 330, "#ffffff", 95), line("KAPI KOLAYCA AÇILIR", 450, "#5ad08a", 110, X.span(f, sw(7) - 3, sw(7) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [1.2, 1.2, 0.6];
        overlay = all(tint("#ffffff", 0.85 * (1 - back)), hookOv(back));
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
