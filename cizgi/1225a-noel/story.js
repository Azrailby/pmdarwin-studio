// 1914 Noel ateşkesi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Imperial War Museums; Britannica.
// Görsel güvenlik: silah, kan, ceset YOK. Gömme sahnesi yalnız ahşap işaretler ve eğik başlarla sembolik.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "song", "xmas", "truce", "shake", "bury", "football", "orders", "never"];
const INKC = "#10141e", ACC = "#ffd24a", CARDBG = "rgba(14,20,34,.88)", SUBC = "#e8eef8";
const BXL = -2.9, GXL = 2.9, WZ = -0.6;   // İngiliz siperi (sol), Alman siperi (sağ), siper duvarı z
let R = {};

function sandbags(E, x0, x1, z) {
  const m = [E.mat("#b8a070"), E.mat("#a89060"), E.mat("#c8b080")];
  for (let row = 0; row < 3; row++) for (let x = x0; x <= x1; x += 0.62) { const s = E.sphere(0.34, m[(Math.round(x * 3) + row) % 3], [x + (row % 2) * 0.31, 0.2 + row * 0.36, z], { seg: 12 }); s.scale.set(1, 0.55, 0.7); }
  for (let x = x0; x <= x1 + 0.6; x += 0.9) E.sphere(0.32, E.mat("#f4f8fc"), [x, 1.12, z], { seg: 10 }).scale.set(1.3, 0.25, 0.8);   // kar
}
function xmasTree(E) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.04, 0.05, 0.2, E.mat("#5a3a22"), [0, 0, 0], { parent: g, seg: 6 });
  for (let i = 0; i < 3; i++) E.cone(0.32 - i * 0.08, 0.35, E.mat("#2a6a3a"), [0, 0.15 + i * 0.2, 0], { parent: g, seg: 9 });
  g.userData.lights = [];
  for (let i = 0; i < 7; i++) { const a = i * 2.4, y = 0.25 + (i % 4) * 0.15, r = 0.26 - (i % 4) * 0.06; g.userData.lights.push(E.sphere(0.025, E.mat("#ffe080", { emissive: "#ffd040", glow: 1.5 }), [Math.cos(a) * r, y, Math.sin(a) * r + 0.05], { parent: g, seg: 6 })); }
  E.sphere(0.05, E.mat("#ffd24a", { emissive: "#ffc020", glow: 1.4 }), [0, 0.82, 0], { parent: g, seg: 8 });
  return g;
}
function cross(E) { const g = E.group(null, [0, -50, 0]), m = E.mat("#7a5a3a"); E.box(0.08, 0.9, 0.06, m, [0, 0, 0], { parent: g }); E.box(0.45, 0.08, 0.06, m, [0, 0.58, 0], { parent: g }); return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#eef2f8"), 600, 0.25, [0, -0.02, 0]);
  S.clouds({ n: 5, y: 40, z: -150 });
  for (let i = 0; i < 9; i++) S.tree(-30 + i * 7.5, -40 - (i % 3) * 6, { type: "pine", s: 1.1 });
  sandbags(E, BXL - 3.2, BXL + 1.3, WZ); sandbags(E, GXL - 1.5, GXL + 3.2, WZ);
  // kazıklar (tel yok)
  for (let i = 0; i < 5; i++) E.cyl(0.04, 0.05, 0.9, E.mat("#5a4a3a"), [-1.6 + i * 0.8, 0, -4.5 - (i % 2)], { seg: 6 });
  R.tree = xmasTree(E);
  R.snow = []; for (let i = 0; i < 90; i++) R.snow.push(E.sphere(0.025 + (i % 3) * 0.01, E.flat("#ffffff", { fog: false }), [0, -50, 0], { seg: 5 }));
  R.ball = E.group(null, [0, -50, 0]); E.sphere(0.11, E.mat("#8a5a30"), [0, 0, 0], { parent: R.ball, seg: 16 }); E.box(0.225, 0.015, 0.02, E.mat("#e8d8b8"), [0, 0, 0], { parent: R.ball, center: true });
  R.gifts = [0, 1].map((i) => { const g = E.group(null, [0, -50, 0]); E.box(0.18, 0.12, 0.14, E.mat(i ? "#c83a3a" : "#3a7ac8"), [0, 0, 0], { parent: g }); E.box(0.19, 0.02, 0.02, E.mat("#ffd24a"), [0, 0.12, 0], { parent: g }); return g; });
  R.crosses = [0, 1, 2].map(() => cross(E));
  R.lantern = E.sphere(0.08, E.mat("#ffe0a0", { emissive: "#ffc060", glow: 1.4 }), [BXL + 1.2, 1.32, WZ], { seg: 10 });
  E.actor("tom", { skin: "#f0c8a8", shirt: "#8a7a4a", pants: "#7a6a40", hair: "short", hairCol: "#6a4020", hat: "helmet", hatCol: "#6a6a40", seed: 1281 });
  E.actor("jack", { skin: "#e0b088", shirt: "#8a7a4a", pants: "#7a6a40", hair: "short", hairCol: "#2a1a10", hat: "helmet", hatCol: "#6a6a40", moustache: true, seed: 1282 });
  E.actor("hans", { skin: "#f0c8a8", shirt: "#6a7472", pants: "#5a6462", hair: "short", hairCol: "#c8a050", hat: "cap", hatCol: "#5a6462", seed: 1283 });
  E.actor("karl", { skin: "#e8c0a0", shirt: "#6a7472", pants: "#5a6462", hair: "short", hairCol: "#3a2a1a", hat: "cap", hatCol: "#5a6462", beard: true, seed: 1284 });
  E.actor("sub", { skin: "#e8c0a0", shirt: "#7a6a40", pants: "#6a5a38", hair: "part", hairCol: "#2a1a10", hat: "cap", hatCol: "#6a5a38", moustache: true, seed: 1285 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.tree, R.ball, ...R.gifts, ...R.crosses); }
function snow(f, cx, cz, w = 8) { R.snow.forEach((s, i) => { const t = pm(f * 0.006 + i * 0.137); put(s, cx - w / 2 + ((i * 53) % 100) / 100 * w + 0.2 * Math.sin(f / 20 + i), 4.5 - t * 4.6, cz + 1 - ((i * 29) % 60) / 10, 0, 1); }); }
function tree(f) { put(R.tree, GXL - 0.6, 1.15, WZ, 0, 1.2); R.tree.userData.lights.forEach((l, i) => l.scale.setScalar(0.8 + 0.4 * Math.max(0, Math.sin(f / 6 + i * 1.7)))); }
const evening = (a = 1) => tint("#1a2a6a", 0.3 * a);
const notes = (f, x, y, a = 1) => (g, w) => { const k = w / 1080; g.save(); for (let i = 0; i < 5; i++) { const t = pm(f / 45 + i * 0.2); g.globalAlpha = a * Math.sin(t * Math.PI); g.font = FONT(900, (60 + i * 8) * k); g.fillStyle = "#ffe8a0"; g.strokeStyle = INKC; g.lineWidth = 6 * k; const xx = (x + Math.sin(t * 6 + i) * 50) * k, yy = (y - t * 260) * k; g.strokeText(i % 2 ? "♪" : "♫", xx, yy); g.fillText(i % 2 ? "♪" : "♫", xx, yy); } g.restore(); };

// kanca: karlı gece, İngiliz asker siperden başını uzatıyor; karşıda mumlu çam
const HOOK_CAM = { pos: [BXL + 0.6, 1.55, 2.4], look: [BXL + 0.4, 1.5, -1.1], fov: 48 };
function hookScene(lf, A) {
  A.push({ id: "tom", pos: [BXL + 0.1, 0, -1.15], st: { face: "wow", arms: "hang", look: 0.8, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  snow(lf, BXL + 0.5, -0.5, 5); tree(lf);
}
const hookOv = (a = 1) => all(evening(a), hookQ("SAVAŞIN ORTASINDA", "DÜŞMANLA FUTBOL?", a, "#ffffff", ACC));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = 80; // sessizlik → karşı siperdeki ışıklı çam
      hookScene(f, A);
      if (f < B) { cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [BXL + 0.6, 1.55, 2.0], look: [BXL + 0.4, 1.5, -1.1], fov: 48 }], { creep: 0 }); overlay = hookOv(); }
      else {
        A.push({ id: "hans", pos: [GXL + 0.4, 0, -1.15], st: st(1283, { face: "smile", arms: "hang" }) });
        cam = E.camAt(f, [{ f: B, pos: [GXL - 1.4, 1.5, 3.0], look: [GXL - 0.2, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [GXL - 1.2, 1.5, 2.6], look: [GXL - 0.2, 1.4, -1], fov: 46 }]);
        overlay = all(evening(), line("KARŞI SİPERDE", 330, "#ffffff", 120), line("IŞIKLAR YANDI", 450, ACC, 120));
      }
      focusPt = [BXL, 1.5, -1.1];
      break;
    }
    case "song": {
      tree(f); snow(f, GXL, -0.5, 5);
      A.push({ id: "hans", pos: [GXL + 0.3, 0, -1.15], st: st(1283, { face: "laugh", arms: "cheer", talk: 1 }) });
      A.push({ id: "karl", pos: [GXL + 1.3, 0, -1.3], st: st(1284, { face: "happy", arms: "hang", talk: 1 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [GXL + 0.4, 1.6, 2.6], look: [GXL + 0.6, 1.5, -1.1], fov: 48 }, { f: sh.f1, pos: [GXL + 0.4, 1.6, 2.2], look: [GXL + 0.6, 1.5, -1.1], fov: 48 }]);
      focusPt = [GXL + 0.6, 1.5, -1.1];
      overlay = all(evening(), notes(f, 640, 760), line("KARŞI TARAFTAN", 330, "#ffffff", 120), line("BİR ŞARKI YÜKSELİYOR", 450, ACC, 105, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "xmas": {
      tree(f); snow(f, 0, -0.5, 14);
      A.push({ id: "tom", pos: [BXL + 0.1, 0, -1.15], st: st(1281, { face: "smile", arms: "hang", look: 0.6 }) });
      A.push({ id: "hans", pos: [GXL + 0.3, 0, -1.15], st: st(1283, { face: "happy", arms: "hang", talk: 1 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.8, 12], look: [0, 1.1, -1], fov: 50 }, { f: sh.f1, pos: [0, 2.6, 11], look: [0, 1.1, -1], fov: 50 }]);
      focusPt = [0, 1.2, -1];
      overlay = all(evening(), line("BİRİNCİ DÜNYA SAVAŞI", 330, "#ffffff", 105), line("İLK NOEL", 450, ACC, 140, X.span(f, sw(9) - 3, sw(9) + 6)), notes(f, 760, 900, 0.7), card("ARALIK 1914 · BATI CEPHESİ", "Siperler, karlı bir gece", X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "truce": {
      const B = sw(8) + 20; // sessizlik → orta alana yürüyüş
      tree(f); snow(f, 0, -0.5, 14);
      if (f < B) {
        const up = X.smooth(X.span(f, sw(5), sw(8)));
        A.push({ id: "tom", pos: [BXL + 0.1 + up * 1.4, 0, -1.15 + up * 0.9], st: st(1281, { face: "nervous", arms: up > 0.5 ? "wave" : "hang" }) });
        A.push({ id: "hans", pos: [GXL + 0.3 - up * 1.4, 0, -1.15 + up * 0.9], st: st(1283, { face: "smile", arms: up > 0.3 ? "wave" : "hang" }), flip: true });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.3, 11], look: [0, 1.2, -1], fov: 50 }, { f: B, pos: [0, 2.2, 10], look: [0, 1.2, -1], fov: 50 }]);
      } else {
        const t = X.smooth(X.span(f, B, sh.f1));
        A.push({ id: "tom", pos: [BXL + 1.5 + t * 1.0, 0, 0], st: { ...st(1281, { face: "smile", arms: "hang" }), legs: "walk", phase: f / 15 } });
        A.push({ id: "hans", pos: [GXL - 1.5 - t * 1.0, 0, 0], st: { ...st(1283, { face: "happy", arms: "hang" }), legs: "walk", phase: f / 15 + 0.5 }, flip: true });
        cam = E.camAt(f, [{ f: B, pos: [0, 1.7, 6.5], look: [0, 1.4, 0], fov: 50 }, { f: sh.f1, pos: [0, 1.7, 5.0], look: [0, 1.4, 0], fov: 50 }]);
      }
      focusPt = [0, 1.4, 0];
      overlay = all(evening(0.7), line("ALMAN VE İNGİLİZ ASKERLER", 330, "#ffffff", 90), line("KENDİLİĞİNDEN ATEŞİ KESTİ", 450, "#5ad08a", 95, X.span(f, sw(7) - 3, sw(7) + 6)));
      break;
    }
    case "shake": {
      snow(f, 0, 0, 6);
      const B = sw(4) - 3; // "sigara ve yiyecek" → hediyeleşme
      A.push({ id: "tom", pos: [-0.42, 0, 0], st: st(1281, { face: "happy", arms: f < B ? "reach" : "present" }) });
      A.push({ id: "hans", pos: [0.42, 0, 0], st: st(1283, { face: "laugh", arms: f < B ? "reach" : "present" }), flip: true });
      if (f >= B) { const t = X.smooth(X.span(f, B, B + 14)); put(R.gifts[0], -0.25 + t * 0.5, 1.05, 0.25, 0, 1); put(R.gifts[1], 0.25 - t * 0.5, 1.1, 0.3, 0, 1); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 2.6], look: [0, 1.4, 0], fov: 48 }, { f: sh.f1, pos: [0, 1.6, 2.2], look: [0, 1.4, 0], fov: 48 }]);
      focusPt = [0, 1.4, 0];
      overlay = all(evening(0.5), line("EL SIKIŞTILAR", 330, "#ffffff", 120), line("HEDİYELEŞTİLER", 450, ACC, 120, X.span(f, B, B + 8)), card("SİGARA · YİYECEK", "Küçük paketler el değiştirdi", X.span(f, B + 4, B + 12)));
      break;
    }
    case "bury": {
      snow(f, 0, -2, 6);
      R.crosses.forEach((c, i) => put(c, -0.7 + i * 0.7, 0, -2.4, 0, 1));
      A.push({ id: "jack", pos: [-0.9, 0, -1.2], st: st(1282, { face: "sad", arms: "hang", headTilt: 12 }) });
      A.push({ id: "karl", pos: [0.9, 0, -1.2], st: st(1284, { face: "sad", arms: "hang", headTilt: -12 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 3.4], look: [0, 1.2, -1.6], fov: 48 }, { f: sh.f1, pos: [0, 1.6, 3.0], look: [0, 1.2, -1.6], fov: 48 }]);
      focusPt = [0, 1.2, -1.6];
      overlay = all(tint("#3a4a6a", 0.3), line("KAYIPLARINI", 330, "#ffffff", 120), line("BİRLİKTE TOPRAĞA VERDİLER", 450, "#c8d8f0", 90, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "football": {
      snow(f, 0, 0, 8);
      const t = (f - sh.f0) / 30, bx = 1.2 * Math.sin(t * 3.2), by = 0.11 + Math.abs(Math.sin(t * 6.4)) * 0.6;
      put(R.ball, bx, by, 0.4, 0, 1); R.ball.rotation.z = -t * 8;
      A.push({ id: "tom", pos: [-1.5 + 0.3 * Math.sin(t * 3.2), 0, 0], st: { ...st(1281, { face: "laugh", arms: "cheer" }), legs: "run", phase: f / 9 } });
      A.push({ id: "hans", pos: [1.5 + 0.3 * Math.sin(t * 3.2), 0, -0.2], st: { ...st(1283, { face: "laugh", arms: "hang" }), legs: "run", phase: f / 9 + 0.5 }, flip: true });
      A.push({ id: "karl", pos: [2.6, 0, -1.4], st: st(1284, { face: "happy", arms: "cheer" }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.8, 7.4], look: [0, 1.1, 0], fov: 50 }, { f: sh.f1, pos: [0.3, 1.7, 6.8], look: [0, 1.1, 0], fov: 50 }]);
      focusPt = [0, 1, 0];
      overlay = all(evening(0.3), line("BAZI YERLERDE", 330, "#ffffff", 120), line("TOP BİLE OYNANDI", 450, "#5ad08a", 120, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "orders": {
      light = "day";
      A.push({ id: "sub", pos: [BXL + 0.6, 0, -1.15], st: st(1285, { face: "angry", arms: "holdR", prop: { kind: "letter" } }) });
      A.push({ id: "tom", pos: [BXL - 0.5, 0, -1.4], st: st(1281, { face: "sad", arms: "hang", look: 0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BXL + 0.1, 1.6, 2.6], look: [BXL + 0.1, 1.5, -1.2], fov: 48 }, { f: sh.f1, pos: [BXL + 0.1, 1.6, 2.2], look: [BXL + 0.1, 1.5, -1.2], fov: 48 }]);
      focusPt = [BXL + 0.1, 1.5, -1.2];
      overlay = all(tint("#3a3a4a", 0.25), line("ERTESİ GÜN EMİR GELDİ:", 330, "#ffffff", 100), line("SAVAŞA DEVAM", 450, "#ff6a4a", 130, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "never": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        tree(f); snow(f, 0, -0.5, 14);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 3.2, 13], look: [0, 1.0, -1], fov: 50 }, { f: LOOP, pos: [0, 2.6, 11], look: [0, 1.0, -1], fov: 50 }]);
        focusPt = [0, 1, -1];
        overlay = all(evening(), line("BU ATEŞKES BİR DAHA", 330, "#ffffff", 105), line("HİÇ BU KADAR GENİŞ YAŞANMADI", 450, ACC, 82, X.span(f, sw(8) - 3, sw(8) + 6)));
      } else {
        hookScene(f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [BXL, 1.5, -1.1];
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
