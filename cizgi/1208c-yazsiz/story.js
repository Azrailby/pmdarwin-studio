// Yazsız yıl 1816 — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica, NASA Earth Observatory. Kıtlık sembolik.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "volcano", "ash", "nosummer", "crops", "name", "final"];
const INKC = "#121620", ACC = "#ffcf4a", CARDBG = "rgba(18,24,36,.88)", SUBC = "#dbe6f4";
const VX = 60, FX0 = -40;
let R = {};

function makeVolcano(E) {
  const g = E.group(null, [VX, 0, -14]);
  E.cone(9, 7, E.mat("#5a4a42"), [0, 0, 0], { parent: g, seg: 14 });
  E.cone(4.2, 3.4, E.mat("#6a5a50"), [0, 3.6, 0], { parent: g, seg: 12 });
  R.crater = E.cyl(1.3, 1.3, 0.2, E.mat("#ff5a1a", { emissive: "#ff3a00", glow: 1.5 }), [0, 6.9, 0], { parent: g, seg: 16 });
  for (let i = 0; i < 5; i++) E.box(0.35, 4.2 - i * 0.6, 0.12, E.mat("#ff7a2a", { emissive: "#ff4a00", glow: 1.2 }), [Math.sin(i * 2.1) * 2.2, 4.6 - i * 0.6, 2.2 + Math.cos(i * 2.1) * 0.6], { parent: g, center: true }).rotation.z = 0.5 * Math.sin(i * 3.3);
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#7a8a6a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -90, col: "#8a9a8a" }); S.mountains({ z: -170, col: "#9aa4b4" });
  // köy
  R.snowGround = E.plane(30, 20, E.mat("#f2f6fa"), [0, 0.005, -4], { rot: [-Math.PI / 2, 0, 0] }); R.snowGround.castShadow = false;
  S.building(-3.4, -4.5, { w: 3.4, d: 3, floors: 1, wall: "#d8c4a4", roof: "#6a4a3a" });
  S.building(3.6, -5.2, { w: 3.2, d: 3, floors: 2, wall: "#c8b494", roof: "#5a3a2a" });
  S.fence(-3, 3, -2.2, { col: "#8a7a6a" });
  [[-5.5, -2], [5.8, -2.6], [-1.2, -8]].forEach(([x, z], i) => S.tree(x, z, { s: 1.2 + i * 0.2, col: "#c8d8d0" }));
  for (let i = 0; i < 9; i++) E.sphere(0.12, E.mat(["#ff6a8a", "#ffd24a", "#c86aff"][i % 3]), [-1.6 + i * 0.4, 0.15, -1.2 - (i % 2) * 0.3], { seg: 8 }); // donmuş çiçekler
  // kardan adam
  R.snowman = E.group(null, [1.4, 0, -1.4]); const Wm = E.mat("#ffffff");
  E.sphere(0.42, Wm, [0, 0.38, 0], { parent: R.snowman, seg: 16 }); E.sphere(0.3, Wm, [0, 0.98, 0], { parent: R.snowman, seg: 16 }); E.sphere(0.2, Wm, [0, 1.4, 0], { parent: R.snowman, seg: 14 });
  E.cone(0.05, 0.22, E.mat("#ff8a2a"), [0.2, 1.4, 0.05], { parent: R.snowman, seg: 8, rot: [0, 0, -Math.PI / 2] });
  // kar taneleri
  R.flakes = []; for (let i = 0; i < 70; i++) { const m = E.sphere(0.035, E.flat("#ffffff"), [0, -50, 0], { seg: 6 }); m.userData.noink = true; m.castShadow = false; R.flakes.push(m); }
  // yanardağ
  R.volcano = makeVolcano(E);
  E.plane(80, 80, E.mat("#2a6aa0"), [VX, 0.02, -2], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false; // deniz
  R.ash = []; for (let i = 0; i < 18; i++) R.ash.push(E.sphere(1, E.mat(i % 2 ? "#9a9aa2" : "#b4b4bc"), [0, -50, 0], { seg: 12 }));
  R.sun = E.sphere(2.2, E.flat("#fff2a0", { fog: false }), [VX + 18, 30, -60], { seg: 20 }); R.sun.userData.noink = true;
  // tarla
  R.wheat = E.group(null, [FX0, 0, 0]);
  for (let i = 0; i < 80; i++) { const x = (i % 10) * 0.45 - 2.0, z = -Math.floor(i / 10) * 0.5 - 0.5; E.cyl(0.02, 0.02, 0.8, E.mat("#9a9a5a"), [x, 0, z], { parent: R.wheat, seg: 4 }); E.sphere(0.07, E.mat("#e8f0f4"), [x, 0.85, z], { parent: R.wheat, seg: 6, scale: [1, 2, 1] }); }
  S.building(FX0 + 2.6, -6, { w: 3, d: 3, floors: 1, wall: "#b89a7a", roof: "#5a3a2a" });
  E.actor("koylu", { skin: "#f0c8a0", shirt: "#6a4a3a", jacket: "#4a3a5a", pants: "#3a3a3a", shoes: "#2a1a10", hat: "bowler", hatCol: "#2a2a2a", hair: "short", hairCol: "#5a3a20", seed: 51 });
  E.actor("kadin", { skin: "#f6d8bc", dress: "#3a5a7a", shirt: "#3a5a7a", hair: "bun", hairCol: "#6a4a2a", seed: 57 });
}

function reset() { R.ash.forEach((a) => { a.visible = false; a.position.y = -50; }); R.flakes.forEach((m) => (m.position.y = -50)); R.sun.material.color.set("#fff2a0"); }
// kar yağışı: kamera etrafında bir kutuda
function snow(f, cx, cz, n = 70, sp = 1) { R.flakes.forEach((m, i) => { if (i >= n) return; const h = 4.5, fy = ((i * 0.618 * h + f * 0.012 * sp * (0.8 + (i % 5) * 0.1)) % h); m.position.set(cx - 2.4 + ((i * 0.37) % 1) * 4.8 + 0.15 * Math.sin(f / 20 + i), h - fy, cz - 3 + ((i * 0.71) % 1) * 4.5); }); }
function ashCloud(f, p, spread = 1) { R.ash.forEach((a, i) => { const t = Math.min(1, Math.max(0, p * 1.3 - (i / R.ash.length) * 0.3)); if (t <= 0) return; a.visible = true; const ang = i * 2.4;
  a.position.set(VX + Math.cos(ang) * (1 + 7 * t * spread) * (i % 3 ? 1 : 0.5), 7 + 3 + t * (6 + (i % 4) * 2.5), -14 + Math.sin(ang) * 3 * t); a.scale.setScalar(0.8 + 2.4 * t + 0.1 * Math.sin(f / 10 + i)); }); }

const HOOK_CAM = { pos: [0.2, 1.5, 3.6], look: [0, 1.3, -2], fov: 46 };
function hookScene(E, lf, A, FX) {
  snow(lf + 400, 0, 0);
  A.push({ id: "koylu", pos: [-0.3, 0, -0.6], st: { face: "shock", arms: "cross", look: 0.4, blink: 0, bob: 0, tilt: 0.04 * Math.sin(lf * 1.7), headTilt: 0 } });
}
const cal = (m, y, a = 1, x = 840, py = 880) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.translate(x * k, py * k); g.rotate(0.06);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(-130 * k, -140 * k, 260 * k, 280 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#d03a3a"; g.fillRect(-126 * k, -136 * k, 252 * k, 80 * k); g.fillStyle = "#ffffff"; g.font = FONT(900, 46 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(m, 0, -96 * k);
  g.fillStyle = INKC; g.font = FONT(900, 90 * k); g.fillText(y, 0, 30 * k); g.fillStyle = "#3a8ad0"; g.font = FONT(900, 50 * k); g.fillText("❄", 0, 100 * k); g.restore(); };
const thermo = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 120 * k, y0 = 1180 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x - 26 * k, y0 - 400 * k, 52 * k, 400 * k, 26 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y0 + 24 * k, 50 * k, 0, 7); g.fillStyle = "#3aa0ff"; g.fill(); g.stroke();
  g.fillStyle = "#3aa0ff"; g.fillRect(x - 15 * k, y0 - 400 * k * v, 30 * k, 400 * k * v + 10 * k); g.restore(); };
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.font = FONT(900, 54 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 26 * k, y * k - 42 * k, tw + 52 * k, 84 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const grey = (a) => tint("#8a96a8", a);

  switch (sh.name) {
    case "hook": {
      const b1 = WF(E, 9) + 18; // "görecektin." sonrası
      if (f < b1) {
        hookScene(E, f, A, FX);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: b1, pos: [0.2, 1.45, 3.0], look: [0, 1.3, -2], fov: 46 }], { creep: 0 });
        focusPt = [0, 0, -0.6];
        overlay = all(grey(0.12), hookQ("1816", "HAZİRANDA KAR!", 1, "#ffffff", ACC), cal("HAZİRAN", "1816"));
      } else { // sessiz ara: kardan adam + çiçekler, termometre düşer, kadın üşür
        snow(f, 1, -1);
        A.push({ id: "kadin", pos: [0.15, 0, -0.9], st: st(57, { face: "sad", arms: "cross", tilt: 0.04 * Math.sin(f * 1.7) }) });
        cam = E.camAt(f, [{ f: b1, pos: [1.9, 1.2, 2.2], look: [0.6, 0.8, -1.4], fov: 46 }, { f: sh.f1, pos: [1.2, 1.4, 2.6], look: [0.4, 0.9, -1.4], fov: 46 }]);
        focusPt = [1, 0, -1.4];
        overlay = all(grey(0.12), line("YAZ ORTASI", 330, "#ffffff", 120), line("DONDURUCU", 450, "#8ad0ff", 120, X.span(f, b1 + 30, b1 + 40)), thermo(0.7 - 0.55 * X.smooth(X.span(f, b1, b1 + 90))));
      }
      break;
    }
    case "volcano": {
      const boom = sw(6), p = X.span(f, boom - 2, sh.f1 + 40);
      ashCloud(f, p * 0.6);
      R.crater.material.emissiveIntensity = 1.4 + 0.6 * Math.sin(f / 2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 4, 3, 16], look: [VX, 6, -14], fov: 50 }, { f: sh.f1, pos: [VX + 2, 2.6, 13], look: [VX, 8, -14], fov: 50 }]);
      shake(boom, 0.12, 24); flash = 0.6 * Math.max(0, 1 - Math.abs(f - boom) / 5); light = "golden"; focusPt = [VX, 0, -14];
      overlay = all(line("TAMBORA", 330, "#ffffff", 130), line("1815", 450, "#ff8a4a", 120, X.span(f, sw(1) - 3, sw(1) + 5)), card("Tambora yanardağı", "Endonezya · Sumbawa adası"));
      break;
    }
    case "ash": {
      const p = X.span(f, sh.f0 - 60, sh.f1);
      ashCloud(f, 0.45 + 0.55 * p, 1.6);
      const dim = X.smooth(X.span(f, sw(7), sw(9) + 6));
      R.sun.material.color.set(dim > 0.5 ? "#8a8470" : "#fff2a0");
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX - 6, 5, 20], look: [VX + 6, 16, -30], fov: 50 }, { f: sh.f1, pos: [VX - 6, 5, 18], look: [VX + 10, 22, -40], fov: 50 }]);
      focusPt = [VX, 10, -20]; light = ["golden", "dramatic", dim];
      overlay = all(grey(0.12 + 0.3 * dim), line("KÜL BULUTU", 330, "#ffffff", 120), line("GÜNEŞİ PERDELEDİ", 450, ACC, 110, X.span(f, sw(7) - 3, sw(7) + 5)));
      break;
    }
    case "nosummer": {
      snow(f, FX0, -1.5);
      A.push({ id: "koylu", pos: [FX0 - 0.15, 0, -0.2], st: st(51, { face: "sad", arms: "cross", look: 0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [FX0 + 0.4, 1.7, 3.6], look: [FX0, 1.1, -2], fov: 46 }, { f: sh.f1, pos: [FX0 + 0.2, 1.6, 3.0], look: [FX0, 1.1, -2], fov: 46 }]);
      focusPt = [FX0, 0, -1]; light = ["day", "dramatic", 0.5];
      overlay = all(grey(0.25), tag("AVRUPA", 300, 560, "#3a6ab0", X.span(f, sw(0) - 2, sw(0) + 6)), tag("K. AMERİKA", 760, 560, "#3a8a5a", X.span(f, sw(3) - 2, sw(3) + 6)), line("YAZ GELMEDİ", 330, "#ffffff", 120, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "crops": {
      snow(f, FX0, -2, 40, 0.7);
      const fam = f > sw(2) - 3;
      A.push({ id: "koylu", pos: [FX0 + 0.45, 0, -0.6], st: st(51, { face: fam ? "sad" : "shock", arms: fam ? "hang" : "facepalm", look: -0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [FX0 - 0.6, 1.0, 2.0], look: [FX0, 0.6, -2], fov: 46 }, { f: sh.f1, pos: [FX0 + 0.2, 1.3, 2.6], look: [FX0 + 0.4, 0.9, -2], fov: 46 }]);
      focusPt = [FX0, 0, -1]; light = ["day", "dramatic", 0.6];
      overlay = all(grey(0.28), line("EKİNLER DONDU", 330, "#ffffff", 110), stampTxt("KITLIK", 560, "#b02a2a", 130, X.span(f, sw(2) - 2, sw(2) + 6)));
      break;
    }
    case "name": {
      snow(f, 0, -1, 50, 0.6);
      A.push({ id: "koylu", pos: [-0.55, 0, -0.8], st: st(51, { face: "sad", arms: "cross", look: 0.5 }) }, { id: "kadin", pos: [0.5, 0, -0.9], st: st(57, { face: "sad", arms: "cross", look: -0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 4.2], look: [0, 1.2, -1.5], fov: 46 }, { f: sh.f1, pos: [0, 1.7, 5.0], look: [0, 1.3, -1.5], fov: 46 }]);
      focusPt = [0, 0, -0.8]; light = ["day", "dramatic", 0.4];
      overlay = all(grey(0.2), line("İNSANLAR DEDİ Kİ:", 330, "#ffffff", 96), stampTxt("YAZSIZ YIL", 520, "#2a5ab0", 120, X.span(f, sw(4) - 3, sw(4) + 5)), cal("1816", "YAZ?", X.span(f, sw(4) + 10, sw(4) + 18), 540, 1060));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        ashCloud(f, 0.75 + 0.25 * X.span(f, sh.f0, LOOP), 2.2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 3, 3, 14], look: [VX, 7, -14], fov: 50 }, { f: LOOP, pos: [VX + 4, 9, 40], look: [VX, 9, -14], fov: 50 }]);
        focusPt = [VX, 0, -14]; light = "golden";
        overlay = all(grey(0.1), line("TEK BİR DAĞ", 330, "#ffffff", 120), line("TÜM GEZEGENİN HAVASI", 450, ACC, 90, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.2, 1.45, 3.0], look: [0, 1.3, -2], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.6];
        overlay = all(grey(0.12), hookQ("1816", "HAZİRANDA KAR!", back, "#ffffff", ACC), cal("HAZİRAN", "1816", back));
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
