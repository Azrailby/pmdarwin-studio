// Paradoks soyunma — PMDARWIN (Barış anlatıcı sesi). Kaynak: Rothschild & Schneider 1995 (Forensic Science International).
// HASSAS KONU: beden gösterilmez; karakter hep giyinik (yalnız mont/atkı/bere çıkar), damar şeması sembolik.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "odd", "often", "constrict", "relax", "rush", "feel", "final"];
const INKC = "#0a1020", ACC = "#ffd24a", CARDBG = "rgba(10,18,36,.88)", SUBC = "#d8e6ff";
const DX = 60; // damar şeması sahnesi
let R = {};

// yerde duran mont / atkı / bere
function makeJacket(E, col) {
  const g = E.group(null, [0, -50, 0]), M = E.mat(col), D = E.mat("#2a2a30");
  E.box(0.75, 0.08, 0.55, M, [0, 0, 0], { parent: g });
  for (const s of [-1, 1]) { const a = E.box(0.5, 0.07, 0.16, M, [s * 0.52, 0, 0.12], { parent: g }); a.rotation.y = s * 0.5; }
  E.box(0.04, 0.09, 0.5, D, [0, 0.0, 0], { parent: g });
  return g;
}
function makeScarf(E) { const g = E.group(null, [0, -50, 0]); E.box(0.9, 0.04, 0.14, E.mat("#e8c23a"), [0, 0, 0], { parent: g }); E.box(0.14, 0.04, 0.5, E.mat("#e8c23a"), [0.38, 0, 0.2], { parent: g }); return g; }
function makeBeanie(E) { const g = E.group(null, [0, -50, 0]); E.sphere(0.16, E.mat("#3a7ad0"), [0, 0.06, 0], { parent: g, scale: [1, 0.7, 1] }); E.sphere(0.06, E.mat("#ffffff"), [0, 0.19, 0], { parent: g }); return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#eef3f8"), 600, 0.25, [0, -0.02, 0]);
  S.mountains({ z: -140, col: "#dfe8f4" }); S.hills({ z: -70, col: "#e8eef6" });
  for (let i = 0; i < 14; i++) { const x = (i % 2 ? 1 : -1) * (3 + (i * 1.7) % 6), z = -4 - i * 2.2; E.cone(0.9, 2.6, E.mat("#1f4a3a"), [x, 0, z], { seg: 8 }); E.cone(0.45, 0.8, E.mat("#f4f8fc"), [x, 1.9, z], { seg: 8 }); }
  // damar şeması (DX)
  E.box(8, 6, 0.3, E.mat("#2a1a2a"), [DX, 0, -2.5]);
  R.skin = E.box(3.2, 0.5, 1.4, E.mat("#f2c8a8"), [DX, 1.75, 0], { center: true });
  R.skinHot = E.box(3.22, 0.52, 1.42, E.mat("#ff7a4a", { transparent: true, opacity: 0.0 }), [DX, 1.75, 0], { center: true }); R.skinHot.userData.noink = true;
  E.box(3.2, 1.0, 1.4, E.mat("#c8605a"), [DX, 0.2, -0.2], {}); // derin doku
  R.vessel = E.cyl(0.22, 0.22, 3.4, E.mat("#d02a3a"), [DX, 1.2, 0.55], { seg: 20, center: true }); R.vessel.rotation.z = Math.PI / 2;
  R.drops = []; for (let i = 0; i < 18; i++) { const d = E.sphere(0.06, E.flat("#ff5a4a"), [0, -50, 0], { seg: 8 }); d.userData.noink = true; R.drops.push(d); }
  // eşyalar
  R.jacket = makeJacket(E, "#d03a2a"); R.jacket2 = makeJacket(E, "#3a8a5a"); R.jacket3 = makeJacket(E, "#5a5ad0");
  R.scarf = makeScarf(E); R.beanie = makeBeanie(E);
  R.snow = []; for (let i = 0; i < 80; i++) { const s = E.sphere(0.025, E.flat("#ffffff"), [0, -50, 0], { seg: 6 }); s.userData.noink = true; s.castShadow = false; R.snow.push(s); }
  R.torch = E.cone(0.9, 4, E.flat("#fff2a0", { transparent: true, opacity: 0.18 }), [0, -50, 0], { seg: 16 }); R.torch.userData.noink = true; R.torch.castShadow = false;
  E.actor("dagci", { skin: "#f2cfae", shirt: "#c8c0b0", jacket: "#d03a2a", pants: "#2a3a5a", shoes: "#3a2a20", hair: "short", hairCol: "#4a2c18", seed: 141 });
  E.actor("dagci2", { skin: "#f2cfae", shirt: "#c8c0b0", pants: "#2a3a5a", shoes: "#3a2a20", hair: "short", hairCol: "#4a2c18", seed: 141 });
  E.actor("kurtarici", { skin: "#e9c3a0", shirt: "#f08a1a", jacket: "#f08a1a", pants: "#2a2a3a", hat: "helmet", hatCol: "#f0c020", seed: 77 });
  E.actor("kurtarici2", { skin: "#c98f66", shirt: "#f08a1a", jacket: "#f08a1a", pants: "#2a2a3a", hat: "helmet", hatCol: "#f0c020", seed: 78 });
}

function reset() { hide(R.jacket, R.jacket2, R.jacket3, R.scarf, R.beanie, R.torch); R.drops.forEach((d) => (d.position.y = -50)); R.snow.forEach((s) => (s.position.y = -50)); R.skinHot.material.opacity = 0; R.vessel.scale.set(1, 1, 1); }
function snow(f, cx, cz, n = 80) { R.snow.forEach((s, i) => { if (i >= n) return; const h = 5, y = h - ((((i * 0.618 * h + f * 0.03) % h) + h) % h); s.position.set(cx - 3 + ((i * 0.37) % 1) * 6 + 0.2 * Math.sin(f / 20 + i), y, cz - 3 + ((i * 0.71) % 1) * 5); }); }
// damar kalınlığı (1 = normal)
function vessel(r) { R.vessel.scale.set(r, 1, r); }
function drops(f, p) { R.drops.forEach((d, i) => { const t = (((f / 18 + i / R.drops.length) % 1) + 1) % 1; const x = DX - 1.4 + ((i * 0.53) % 1) * 2.8; d.position.set(x, 1.2 + t * 0.6 * p, 0.75 + ((i * 0.31) % 1) * 0.1); d.visible = p > 0.05; }); }

const HOOK_CAM = { pos: [0.9, 1.45, 4.3], look: [0.15, 1.0, 0], fov: 50 };
function hookScene(E, lf, A) {
  put(R.jacket, 0.55, 0.02, 0.9, 0.4, 1); put(R.beanie, -0.5, 0.02, 1.2, 0, 1); put(R.scarf, 0.9, 0.02, -0.4, 1.2, 1); snow(lf + 400, 0.3, 1);
  A.push({ id: "dagci2", pos: [0, 0, 0], st: { face: "nervous", arms: "hang", look: 0.3, blink: 0, bob: 0, tilt: 4 * Math.sin(lf / 9), headTilt: -6, sweat: 1 } });
}
const cold = (a = 0.22) => tint("#0a1a40", a);
const warm = (a) => tint("#ff6a2a", a);
// termometre (sağ kenar)
const thermo = (val, a = 1, hot = false) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 950 * k, y0 = 640 * k, y1 = 1120 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(255,255,255,.92)"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x - 26 * k, y0, 52 * k, y1 - y0, 26 * k); g.fill(); g.stroke();
  g.beginPath(); g.arc(x, y1 + 20 * k, 44 * k, 0, 7); g.fill(); g.stroke(); const col = hot ? "#ff5a2a" : "#3a8ad0"; const p = (val - 25) / 14;
  g.fillStyle = col; g.fillRect(x - 14 * k, y1 - (y1 - y0 - 20 * k) * Math.max(0.05, Math.min(1, p)), 28 * k, (y1 - y0 - 20 * k) * Math.max(0.05, Math.min(1, p)) + 10 * k); g.beginPath(); g.arc(x, y1 + 20 * k, 32 * k, 0, 7); g.fill();
  g.font = FONT(900, 50 * k); g.textAlign = "center"; g.lineWidth = 10 * k; g.strokeText(Math.round(val) + "°C", x - 10 * k, y0 - 40 * k); g.fillStyle = "#ffffff"; g.fillText(Math.round(val) + "°C", x - 10 * k, y0 - 40 * k); g.restore(); };
// küçük etiket
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 48 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 22 * k, y * k - 38 * k, tw + 44 * k, 76 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.8, 1.45, 3.8], look: [0.15, 1.0, 0], fov: 50 }], { creep: 0 });
      focusPt = [0, 1, 0];
      overlay = all(cold(), hookQ("DONAN İNSAN", "NEDEN SOYUNUR?"));
      break;
    }
    case "odd": {
      snow(f, 0, 1);
      A.push({ id: "dagci", pos: [0, 0, 0], st: st(141, { face: "scared", arms: "cross", look: 0.2, tilt: 2 * Math.sin(f * 1.7) }) });
      FX.push({ kind: "question", pos: [0.5, 2.2, 0.1], size: 0.35 * X.back(X.span(f, sh.f0 + 3, sh.f0 + 12)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 2.6], look: [0, 1.6, 0], fov: 46 }, { f: sh.f1, pos: [0.25, 1.7, 2.2], look: [0, 1.6, 0], fov: 46 }]);
      focusPt = [0, 1.5, 0];
      overlay = all(cold(), line("MANTIKSIZ", 330, "#ffffff", 130), line("DEĞİL Mİ?", 450, ACC, 120, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "often": {
      snow(f, 0, 0);
      put(R.jacket, -1.2, 0.02, -0.5, 0.3, 1); put(R.jacket2, 1.0, 0.02, -2.5, -0.6, 1); put(R.jacket3, -0.3, 0.02, -5, 1.0, 1); put(R.beanie, 0.6, 0.02, 0.6, 0, 1); put(R.scarf, 1.6, 0.02, -1, 0.4, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 3.4, 5.5], look: [0, 0, -2], fov: 50 }, { f: sh.f1, pos: [0.6, 3.0, 4.8], look: [0, 0, -2], fov: 50 }]);
      focusPt = [0, 0, -2];
      overlay = all(cold(0.18), line("ÇOK SIK", 330, "#ffffff", 130, X.span(f, sw(2) - 3, sw(2) + 5)), line("GÖRÜLÜYOR", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)), card("Paradoks soyunma", "ağır hipotermi vakalarında sık rastlanır"));
      break;
    }
    case "constrict": {
      const p = X.smooth(X.span(f, sw(4), sw(8)));
      vessel(1 - 0.6 * p);
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 0.5, 2.0, 7.0], look: [DX, 1.3, 0], fov: 46 }, { f: sh.f1, pos: [DX + 0.2, 1.9, 6.2], look: [DX, 1.3, 0], fov: 46 }]);
      light = "interior"; focusPt = [DX, 1.3, 0];
      overlay = all(cold(0.2), line("DAMARLAR", 330, "#ffffff", 130), line("KASILIR", 450, "#7ac0ff", 130, X.span(f, sw(8) - 3, sw(8) + 5)), thermo(37 - 7 * X.span(f, sh.f0, sw(4))), tag("DERİ", 220, 720, "#c08060"), tag("DAMAR", 220, 1140, "#c02a3a"));
      break;
    }
    case "relax": {
      const g = X.back(X.span(f, sw(6) - 2, sw(6) + 8));
      vessel(0.4 + 1.0 * g);
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX - 1.2, 1.6, 5.4], look: [DX, 1.25, 0.3], fov: 46 }, { f: sh.f1, pos: [DX - 0.9, 1.5, 4.8], look: [DX, 1.25, 0.3], fov: 46 }]);
      light = "interior"; focusPt = [DX, 1.2, 0]; if (f >= sw(6)) shake(sw(6), 0.05, 10);
      overlay = all(cold(0.15), line("KASLAR YORULUR", 330, "#ffffff", 110), stampTxt("BİRDEN GEVŞER!", 560, "#d02a2a", 110, X.span(f, sw(6) - 2, sw(6) + 6)), thermo(30, 1));
      break;
    }
    case "rush": {
      const p = X.span(f, sh.f0, sh.f0 + 30);
      vessel(1.4); drops(f, 1); R.skinHot.material.opacity = 0.75 * p;
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 1.0, 2.0, 5.6], look: [DX, 1.45, 0.3], fov: 46 }, { f: sh.f1, pos: [DX + 0.7, 1.9, 5.0], look: [DX, 1.45, 0.3], fov: 46 }]);
      light = "interior"; focusPt = [DX, 1.5, 0];
      overlay = all(warm(0.12 * p), line("SICAK KAN", 330, "#ff8a5a", 130), line("DERİYE HÜCUM", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)), tag("ŞEMA", 900, 1460, "#3a4a6a"));
      break;
    }
    case "feel": {
      const off = X.smooth(X.span(f, sw(6) - 6, sw(6) + 10)), heat = 0.5 + 0.5 * Math.sin(f / 5);
      snow(f, 0, 1);
      A.push({ id: off < 0.5 ? "dagci" : "dagci2", pos: [0, 0, 0], st: st(141, { face: "scared", arms: off < 0.5 ? "up" : "hang", sweat: 1, look: 0.2 }) });
      if (off > 0.01) put(R.jacket, 0.2 + 0.4 * off, 1.3 * (1 - off) + 0.02, 0.2 + 0.7 * off, 0.4 * off, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.6, 3.4], look: [0.1, 1.1, 0], fov: 48 }, { f: sh.f1, pos: [0.8, 1.5, 3.8], look: [0.15, 1.0, 0], fov: 48 }]);
      focusPt = [0, 1, 0];
      overlay = all(cold(0.15), warm(0.1 + 0.08 * heat), line("DONARKEN", 330, "#7ac0ff", 120), line("YANDIĞINI SANIR", 450, "#ff8a5a", 120, X.span(f, sw(3) - 3, sw(3) + 5)), tag("HİS: SICAK", 280, 1460, "#d0502a"), tag("GERÇEK: SOĞUK", 790, 1460, "#2a6ac0", X.span(f, sw(2) - 2, sw(2) + 6)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        snow(f, 0, 0);
        put(R.jacket, 0.4, 0.02, -0.4, 0.4, 1); put(R.beanie, -0.5, 0.02, 0.2, 0, 1);
        put(R.torch, -0.4, 1.0, 0.5, 0, 0.6); R.torch.rotation.set(0, 0, -1.2);
        A.push({ id: "kurtarici", pos: [-1.0, 0, 0.9], st: st(77, { face: "determined", arms: "point", look: 0.5 }) }, { id: "kurtarici2", pos: [-1.7, 0, 0.1], st: st(78, { face: "think", arms: "hold" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.8, 2.0, 6.2], look: [-0.5, 0.9, 0], fov: 50 }, { f: LOOP, pos: [0.8, 1.7, 5.2], look: [-0.3, 0.9, 0], fov: 50 }]);
        focusPt = [-0.5, 0.8, 0];
        overlay = all(cold(0.2), line("KIYAFETE ALDANMA", 330, "#ffffff", 110), bullets(["HİPOTERMİ İŞARETİ", "SICAK TUT · 112"], 1380, [X.span(f, sw(2), sw(2) + 8), X.span(f, sw(4), sw(4) + 8)]));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [1.0, 1.5, 4.0], look: [0.15, 1.0, 0], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, 0];
        overlay = all(cold(), hookQ("DONAN İNSAN", "NEDEN SOYUNUR?", back));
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
