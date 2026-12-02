// Ölünce tırnaklar uzar mı? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Scientific American; BMJ 2007 (tıp efsaneleri).
// HASSAS: beden/ceset yok. Anlatım, vitrindeki plastik model el ve şemalarla yapılır.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "true", "no", "cells", "nogrow", "why", "water", "skin", "visible", "beard", "nothing"];
const INKC = "#141018", ACC = "#ffd24a", CARDBG = "rgba(20,16,24,.88)", SUBC = "#f0e8ff";
const FX0 = 0, FY = 1.25, FZ = -0.6; // model el işaret parmağı ucu civarı
const CX = 40; // kamp ateşi
let R = {};

function makeHand(E) {
  const g = E.group(null, [FX0, 0, FZ]), sk = E.mat("#f0c8a8");
  E.cyl(0.25, 0.3, 0.12, E.mat("#3a3a48"), [0, 0, 0], { parent: g, seg: 20 }); E.cyl(0.035, 0.035, 0.55, E.mat("#8a8a98"), [0, 0.1, 0], { parent: g, seg: 8 });
  E.box(0.34, 0.36, 0.12, sk, [0, 0.62, 0], { parent: g });
  [[-0.12, 0.26], [-0.04, 0.32], [0.04, 0.3], [0.12, 0.24]].forEach(([x, L], i) => { E.cyl(0.04, 0.042, L, sk, [x, 0.98, 0], { parent: g, seg: 12 }); E.sphere(0.04, sk, [x, 0.98 + L, 0], { parent: g, seg: 12 }); });
  const th = E.cyl(0.042, 0.045, 0.2, sk, [0.2, 0.7, 0.02], { parent: g, seg: 12 }); th.rotation.z = -0.7;
  // işaret parmağı ucu tırnağı (x = -0.04): tırnak plakası + çekilen deri (kütikül)
  const nail = E.box(0.062, 0.12, 0.014, E.mat("#ffc8d4"), [-0.04, 1.22, 0.037], { parent: g }); E.box(0.064, 0.02, 0.016, E.mat("#ffffff"), [0, 0.05, 0], { parent: nail, center: true }); g.userData.nail = nail;
  const cut = E.box(0.07, 0.05, 0.022, E.mat("#e8b090"), [-0.04, 1.19, 0.039], { parent: g }); g.userData.cut = cut;
  return g;
}
function rulerTex(E) { return canvasTex(E, 128, 512, (g, w, h) => { g.fillStyle = "#f4e8a0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a2a2a"; for (let i = 0; i <= 40; i++) { g.lineWidth = i % 10 ? 2 : 5; g.beginPath(); g.moveTo(0, h - i * h / 40); g.lineTo(i % 10 ? 40 : 80, h - i * h / 40); g.stroke(); } }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3a5a34"), 600, 0.25, [0, -0.02, 0]);
  // müze/laboratuvar vitrini
  S.room({ w: 8, d: 6, h: 3.4, wall: T.wallpaper("#d8e4ec", "#ccd8e2"), floor: T.planks("#7a5a3a"), door: false });
  E.box(1.2, 0.9, 0.8, E.mat("#5a4a3a", { map: T.wood("#5a4a3a") }), [FX0, 0, FZ - 0.05]);
  R.hand = makeHand(E); R.hand.position.y = 0.9 - 0.0;
  R.ruler = E.label(rulerTex(E), 0.05, 0.22, [FX0 + 0.06, 0.9 + 1.22, FZ + 0.05], { lit: false });
  E.sphere(0.6, E.mat("#e8f4ff", { transparent: true, opacity: 0.12 }), [FX0, 0.9 + 1.0, FZ], { seg: 24, scale: [1, 1.4, 1] }).userData.noink = true;
  // hücre şeması (z = -2.9 duvarı önü, x = 3)
  R.cells = []; for (let i = 0; i < 16; i++) { const m = E.mat("#f4a0b8", { emissive: "#ff6080", glow: 0.2 }).clone(); const c = E.group(null, [0, -50, 0]); const a = E.sphere(0.12, m, [0, 0, 0], { parent: c, seg: 14 }); const b = E.sphere(0.12, m, [0, 0, 0], { parent: c, seg: 14 }); E.sphere(0.04, E.mat("#8a2a4a"), [0, 0, 0.1], { parent: c, seg: 8 }); c.userData = { a, b, m }; R.cells.push(c); }
  // sakal şeması: deri katmanı + kıllar
  R.slab = E.box(1.2, 0.3, 0.5, E.mat("#e8b898"), [0, -50, 0], {}); R.hairs = []; for (let i = 0; i < 24; i++) R.hairs.push(E.cyl(0.012, 0.012, 0.5, E.mat("#3a2414"), [0, -50, 0], { seg: 5 }));
  R.drops = []; for (let i = 0; i < 10; i++) R.drops.push(E.sphere(0.009, E.mat("#7ac8ff", { emissive: "#3a90e0", glow: 0.3 }), [0, -50, 0], { seg: 8, scale: [1, 1.3, 1] }));
  // kamp ateşi (CX)
  for (let i = 0; i < 6; i++) { const l = E.cyl(0.08, 0.08, 0.9, E.mat("#5a3a22"), [CX, 0.1, 0], { seg: 8, center: true }); l.rotation.set(Math.PI / 2, i, 0.3); }
  R.fire = []; for (let i = 0; i < 5; i++) R.fire.push(E.cone(0.18 - i * 0.02, 0.6, E.mat(i % 2 ? "#ffb030" : "#ff6a20", { emissive: i % 2 ? "#ffb030" : "#ff6a20", glow: 1.2 }), [CX + Math.cos(i * 1.3) * 0.12, 0.1, Math.sin(i * 1.3) * 0.12], { seg: 8 }));
  for (let i = 0; i < 6; i++) S.tree(CX - 8 + i * 3, -6 - (i % 2) * 2, { type: "pine", s: 1.2 });
  E.actor("dede", { skin: "#e9c3a0", shirt: "#8a5a3a", jacket: "#5a4a3a", pants: "#3a3a3a", hair: "part", hairCol: "#d8d8d8", beard: true, seed: 2201 });
  E.actor("kiz", { build: "kid", skin: "#f2cfae", shirt: "#e05a8a", pants: "#3a3a6a", hair: "long", hairCol: "#3a2014", seed: 2202 });
  E.actor("oglan", { build: "kid", skin: "#c98f66", shirt: "#3a8ae0", pants: "#3a3a3a", hair: "short", hairCol: "#1a1a1a", seed: 2203 });
  E.actor("doktor", { skin: "#f2cfae", shirt: "#ffffff", jacket: "#f4f8fa", pants: "#4a6a8a", hair: "short", hairCol: "#5a3a20", glasses: true, seed: 2204 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.cells, R.slab, ...R.hairs, ...R.drops); nailState(0); }
// s: deri çekilme oranı 0..1 → görünen tırnak artar
function nailState(s) { const n = R.hand.userData.nail, c = R.hand.userData.cut; c.position.y = 1.19 - s * 0.045 - 0.025; c.scale.y = 1; n.position.y = 1.22 - 0.06 - s * 0.012; }
const CAMF = (d = 0.55, dy = 0) => ({ pos: [FX0 - 0.08, 0.9 + 1.25 + dy, FZ + d], look: [FX0 - 0.04, 0.9 + 1.2, FZ], fov: 40 });
const arrowUp = (txt, a = 1, col = "#ffd24a") => note(txt, a, 800, 1060, "#ffffff", "#2a2a2a");

// kanca: vitrindeki model el, tırnağın yanında cetvel; "uzar mı?"
const HOOK_CAM = { pos: [FX0 - 0.2, 2.15, FZ + 1.15], look: [FX0 - 0.02, 1.95, FZ], fov: 44 };
function hookScene(E, lf) { nailState(0.5 + 0.5 * Math.sin(lf / 12)); }
const hookOv = (a = 1) => all(hookQ("ÖLÜNCE TIRNAKLAR", "UZAR MI?", a), card("TIP EFSANESİ", "doğru mu, yanlış mı?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const fire = () => R.fire.forEach((c, i) => c.scale.set(1, 1 + 0.25 * Math.sin(f / 3 + i * 2), 1));

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      FX.push({ kind: "question", pos: [FX0 + 0.18, 2.32, FZ + 0.05], size: 0.12 });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [FX0 - 0.18, 2.17, FZ + 0.95], look: [FX0 - 0.02, 2.0, FZ], fov: 44 }], { creep: 0 });
      focusPt = [FX0, 2.1, FZ];
      overlay = hookOv();
      break;
    }
    case "true": {
      fire();
      A.push({ id: "dede", pos: [CX - 0.9, 0, -0.9], st: st(2201, { face: "sly", arms: "present", talk: E.talk(f), look: 0.5 }) });
      A.push({ id: "kiz", pos: [CX + 0.6, 0, 0.3], st: st(2202, { face: "scared", arms: "hang", look: -0.5 }) });
      A.push({ id: "oglan", pos: [CX + 1.2, 0, -0.2], st: st(2203, { face: "wow", arms: "hang", look: -0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX, 1.3, 3.2], look: [CX, 1.0, -0.3], fov: 50 }, { f: sh.f1, pos: [CX, 1.3, 2.9], look: [CX, 1.0, -0.3], fov: 50 }]);
      focusPt = [CX, 1, -0.3];
      light = "dramatic";
      overlay = all(tint("#1a0a20", 0.25), line("DERLER… DOĞRU MU?", 330, "#ffffff", 110));
      break;
    }
    case "no": {
      fire();
      A.push({ id: "doktor", pos: [CX + 0.9, 0, 0.4], st: st(2204, { face: "smug", arms: "hip" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.6, 1.5, 3.0], look: [CX + 0.6, 1.3, 0], fov: 50 }, { f: sh.f1, pos: [CX + 0.6, 1.5, 2.8], look: [CX + 0.6, 1.3, 0], fov: 50 }]);
      focusPt = [CX + 0.9, 1.3, 0.4];
      light = "dramatic";
      overlay = all(stampTxt("EFSANE", 520, "#d02a2a", 170, X.span(f, sh.f0 + 2, sh.f0 + 9), -0.08));
      break;
    }
    case "cells": {
      const stop = X.span(f, sw(3), sw(4) + 8);
      R.cells.forEach((c, i) => { const x = 2.0 + (i % 4) * 0.35, y = 1.0 + Math.floor(i / 4) * 0.35; put(c, x, y, -2.6, 0, 1); const d = stop < 1 ? 0.07 * Math.max(0, Math.sin(f / 8 + i)) * (1 - stop) : 0; c.userData.a.position.x = -d; c.userData.b.position.x = d; c.userData.m.color.set(stop > 0.5 ? "#9a9aa4" : "#f4a0b8"); c.userData.m.emissiveIntensity = 0.2 * (1 - stop); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.5, 1.5, -0.6], look: [2.5, 1.5, -2.6], fov: 48 }, { f: sh.f1, pos: [2.5, 1.5, -0.9], look: [2.5, 1.5, -2.6], fov: 48 }]);
      focusPt = [2.5, 1.5, -2.6];
      overlay = all(line("HÜCRELER", 330, "#ffffff", 120), line("BÖLÜNMEYİ BIRAKIR", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "nogrow": {
      cam = E.camAt(f, [{ f: sh.f0, ...CAMF(0.7, 0.05) }, { f: sh.f1, ...CAMF(0.55, 0.02) }]);
      focusPt = [FX0 - 0.04, 2.1, FZ];
      FX.push({ kind: "cross", pos: [FX0 + 0.12, 2.25, FZ + 0.08], size: 0.12 * X.back(X.span(f, sw(4), sw(4) + 8)) });
      overlay = all(line("TIRNAK DA SAÇ DA", 330, "#ffffff", 110), line("UZAMAZ", 450, "#ff6a5a", 140, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "why": {
      FX.push({ kind: "question", pos: [FX0 + 0.15, 2.3, FZ + 0.05], size: 0.14 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, ...CAMF(0.8, 0.1) }, { f: sh.f1, ...CAMF(0.7, 0.08) }]);
      focusPt = [FX0 - 0.04, 2.1, FZ];
      overlay = all(line("PEKİ NEDEN UZAMIŞ", 330, "#ffffff", 110), line("GİBİ GÖRÜNÜYOR?", 450, ACC, 110));
      break;
    }
    case "water": {
      R.drops.forEach((d, i) => { const p = pm(f / 40 + i / 10); put(d, FX0 - 0.04 + Math.sin(i * 2.3) * 0.05, 2.12 + p * 0.25, FZ + 0.06 + Math.cos(i) * 0.02, 0, 1 - p * 0.7); });
      cam = E.camAt(f, [{ f: sh.f0, ...CAMF(0.6, 0.06) }, { f: sh.f1, ...CAMF(0.5, 0.05) }]);
      focusPt = [FX0 - 0.04, 2.15, FZ];
      overlay = all(line("ÇÜNKÜ VÜCUT", 330, "#ffffff", 120), line("SU KAYBEDER", 450, "#7ac8ff", 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "skin": {
      nailState(X.smooth(X.span(f, sw(2), sw(5))));
      cam = E.camAt(f, [{ f: sh.f0, ...CAMF(0.45, 0.03) }, { f: sh.f1, ...CAMF(0.38, 0.02) }]);
      focusPt = [FX0 - 0.04, 2.12, FZ];
      overlay = all(line("DERİ KURUYUP", 330, "#ffffff", 120), line("GERİ ÇEKİLİR", 450, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "visible": {
      nailState(1);
      const B = sw(3) + 14;
      cam = f < B ? E.camAt(f, [{ f: sh.f0, ...CAMF(0.4, 0.02) }, { f: B, ...CAMF(0.36, 0.02) }]) : E.camAt(f, [{ f: B, pos: [FX0 + 0.35, 2.15, FZ + 0.35], look: [FX0 - 0.02, 2.1, FZ], fov: 40 }, { f: sh.f1, pos: [FX0 + 0.3, 2.15, FZ + 0.3], look: [FX0 - 0.02, 2.1, FZ], fov: 40 }]);
      focusPt = [FX0 - 0.04, 2.12, FZ];
      overlay = all(line("GÖRÜNEN TIRNAK", 330, "#ffffff", 120), line("ARTAR", 450, ACC, 150, X.span(f, sw(3) - 3, sw(3) + 6)), arrowUp("BOY AYNI", X.span(f, B, B + 6)));
      break;
    }
    case "beard": {
      const s = X.smooth(X.span(f, sw(2), sw(4)));
      put(R.slab, 3.0, 1.0 - s * 0.12, -2.4, 0, 1); R.hairs.forEach((h, i) => put(h, 2.5 + (i % 8) * 0.14, 1.05, -2.3 - Math.floor(i / 8) * 0.12, 0, 1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [3.0, 1.55, -0.9], look: [3.0, 1.25, -2.4], fov: 46 }, { f: sh.f1, pos: [3.0, 1.5, -1.1], look: [3.0, 1.25, -2.4], fov: 46 }]);
      focusPt = [3.0, 1.3, -2.4];
      overlay = all(line("ÇENE DERİSİ ÇEKİLİNCE", 330, "#ffffff", 100), line("SAKAL UZAMIŞ SANILIR", 450, ACC, 105, X.span(f, sw(5) - 3, sw(5) + 6)), card("ŞEMA", "deri inince kıllar daha uzun görünür"));
      break;
    }
    case "nothing": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        nailState(1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [FX0 + 0.3, 2.3, FZ + 1.2], look: [FX0, 2.0, FZ], fov: 46 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [FX0, 2.1, FZ];
        overlay = all(line("UZAYAN BİR ŞEY YOK", 330, "#ffffff", 110), bullets(["UZAYAN: YOK", "GERİ ÇEKİLEN: DERİ"], 560, [X.span(f, sw(0), sw(0) + 8), X.span(f, sw(6) - 3, sw(6) + 6)], "#ffffff", "rgba(30,20,40,.88)", 62));
      } else {
        hookScene(E, f - (END - 1));
        FX.push({ kind: "question", pos: [FX0 + 0.18, 2.32, FZ + 0.05], size: 0.12 * back });
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [FX0, 2.1, FZ];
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
