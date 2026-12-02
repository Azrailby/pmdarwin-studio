// Uzayda alev — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA FLEX deneyleri (Uluslararası Uzay İstasyonu).
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "notup", "earth", "nograv", "ball", "nasa", "invisible"];
const INKC = "#081020", ACC = "#ffd24a", CARDBG = "rgba(8,14,32,.88)", SUBC = "#d0e0ff";
const KX = 50; // Dünya mutfağı
let R = {};

function makeMatch(E) { const g = E.group(null, [0, -50, 0]); E.box(0.025, 0.32, 0.025, E.mat("#e8d0a0"), [0, -0.32, 0], { parent: g }); E.sphere(0.03, E.mat("#c0302a"), [0, 0.0, 0], { parent: g, seg: 10, scale: [1, 1.3, 1] }); return g; }
// Dünya alevi: uzun damla (sarı dış, turuncu iç)
function makeTallFlame(E) {
  const g = E.group(null, [0, -50, 0]);
  const o = E.cone(0.06, 0.3, E.flat("#ffc43a", { transparent: true, opacity: 0.95 }), [0, 0.02, 0], { parent: g, seg: 16 }); o.userData.noink = true;
  const b = E.sphere(0.06, E.flat("#ffc43a"), [0, 0.03, 0], { parent: g, seg: 12 }); b.userData.noink = true;
  const i = E.cone(0.03, 0.16, E.flat("#ff7a1a"), [0, 0.02, 0.01], { parent: g, seg: 12 }); i.userData.noink = true;
  const bl = E.sphere(0.03, E.flat("#4a7aff"), [0, 0.0, 0.02], { parent: g, seg: 10 }); bl.userData.noink = true;
  return g;
}
// uzay alevi: mavi küre
function makeBallFlame(E) {
  const g = E.group(null, [0, -50, 0]);
  const o = E.sphere(0.1, E.flat("#3a6aff", { transparent: true, opacity: 0.45 }), [0, 0, 0], { parent: g, seg: 20 }); o.userData.noink = true;
  const i = E.sphere(0.065, E.flat("#7ab0ff", { transparent: true, opacity: 0.8 }), [0, 0, 0], { parent: g, seg: 16 }); i.userData.noink = true;
  const c = E.sphere(0.03, E.flat("#e0f0ff"), [0, 0, 0], { parent: g, seg: 10 }); c.userData.noink = true;
  g.userData.parts = [o, i, c];
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a7a4a"), 600, 0.25, [0, -0.02, 0]);
  // istasyon modülü
  const W = E.mat("#dfe3ea", { map: T.metal("#dfe3ea") }), P = E.mat("#b8c0cc");
  E.box(6, 0.1, 8, P, [0, 0, -2]); E.box(6, 0.1, 8, P, [0, 3.2, -2]); E.box(0.1, 3.2, 8, W, [-2.6, 0, -2]); E.box(0.1, 3.2, 8, W, [2.6, 0, -2]); E.box(6, 3.2, 0.1, W, [0, 0, -5.5]);
  for (let i = 0; i < 5; i++) { E.box(0.6, 0.4, 0.06, E.mat(["#3a4a6a", "#2a6a5a", "#6a4a3a"][i % 3]), [-1.6 + i * 0.8, 2.2, -5.42]); E.box(0.06, 0.06, 7, E.mat("#e8c23a"), [-2.5, 0.9 + (i % 2) * 1.2, -2]); }
  E.box(0.9, 0.9, 0.05, E.mat("#0a1028"), [1.4, 1.2, -5.42]); R.earth = E.sphere(0.32, E.mat("#3a7ad0"), [1.4, 1.2, -5.36], { seg: 20 }); E.sphere(0.12, E.mat("#4a9a4a"), [1.5, 1.3, -5.12], { seg: 10 });
  // NASA deney odası (kutu + pencere)
  R.chamber = E.group(null, [0, -50, 0]); E.box(0.9, 0.9, 0.9, E.mat("#8a96a8", { map: T.metal("#8a96a8") }), [0, 0, 0], { parent: R.chamber });
  const win = E.box(0.5, 0.5, 0.02, E.flat("#101830"), [0, 0.45, 0.46], { parent: R.chamber, center: true }); win.userData.noink = false;
  // Dünya mutfağı
  E.box(10, 3.4, 0.2, E.mat("#f1e3c6", { map: T.plaster("#f1e3c6") }), [KX, 0, -2.5]); E.box(10, 0.05, 6, E.mat("#b9824f", { map: T.planks("#b9824f") }), [KX, 0, 0]);
  S.table(KX, -0.6, { w: 1.6, d: 0.9, col: "#8a5a36" });
  E.cyl(0.06, 0.06, 0.3, E.mat("#f4f0e0"), [KX, 0.95, -0.6], { seg: 12 });
  R.match = makeMatch(E); R.tall = makeTallFlame(E); R.ball = makeBallFlame(E);
  R.arrows = []; for (let i = 0; i < 8; i++) { const a = E.cone(0.02, 0.06, E.flat("#ff8a4a", { transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 8 }); a.userData.noink = true; R.arrows.push(a); }
  E.actor("astro", { skin: "#f2cfae", shirt: "#e8e8ec", jacket: "#f4f4f6", pants: "#e0e0e6", shoes: "#4a4a5a", hat: "helmet", hatCol: "#e8e8f0", seed: 141 });
  E.actor("astro2", { skin: "#c98f66", shirt: "#3a5a9a", jacket: "#3a5a9a", pants: "#2a3a6a", hair: "short", hairCol: "#1a1a1a", seed: 142 });
  E.actor("asci", { skin: "#e9c3a0", shirt: "#e06a3a", pants: "#3a3a4a", hair: "bun", hairCol: "#3a2414", seed: 143 });
}

function reset() { hide(R.match, R.tall, R.ball, R.chamber); R.arrows.forEach((a) => (a.position.y = -50)); R.ball.userData.parts.forEach((p) => (p.visible = true)); }
function ballAt(x, y, z, s, f, vis = 1) { put(R.ball, x, y, z, 0, s * (1 + 0.06 * Math.sin(f / 3))); R.ball.userData.parts.forEach((p, i) => (p.material.opacity = [0.45, 0.8, 1][i] * vis)); }
// sıcak hava okları: up=true yukarı, değilse yerinde döner
function arrows(f, x, y, z, up, r = 0.25) { R.arrows.forEach((a, i) => { const ph = i / R.arrows.length; if (up) { const t = (((f / 40 + ph) % 1) + 1) % 1; a.position.set(x + (i % 2 ? 1 : -1) * (0.08 + 0.04 * (i % 3)), y + 0.1 + t * 0.6, z); a.rotation.set(0, 0, 0); } else { const ang = ph * Math.PI * 2 + f / 60; a.position.set(x + r * Math.cos(ang), y + r * Math.sin(ang), z); a.rotation.set(0, 0, ang + Math.PI); } }); }

const HOOK_CAM = { pos: [0.25, 1.55, 2.1], look: [0.0, 1.45, 0], fov: 46 };
function hookScene(E, lf, A) {
  A.push({ id: "astro", pos: [-0.35, 0.25, -0.2], blob: false, st: { face: "wow", arms: "holdR", look: 0.4, blink: 0, bob: 0, tilt: 3, headTilt: 0 } });
  put(R.match, 0.28, 1.25, 0.05, 0, 1); R.match.rotation.z = -0.5; ballAt(0.36, 1.33, 0.05, 1, lf);
}
const spaceT = (a = 0.1) => tint("#0a1640", a);
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 50 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 22 * k, y * k - 40 * k, tw + 44 * k, 80 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };
// görünmez alev: kesikli daire + ısı titreşimi (ekran merkezi)
const ghost = (f, a) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.setLineDash([18 * k, 14 * k]); g.lineWidth = 7 * k; g.strokeStyle = "#9ad0ff";
  g.beginPath(); g.arc(w / 2, h * 0.46, (130 + 6 * Math.sin(f / 4)) * k, 0, 7); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 3; i++) { g.beginPath(); for (let x = -90; x <= 90; x += 10) g.lineTo(w / 2 + x * k, h * 0.46 - (200 + i * 40) * k + 8 * k * Math.sin(x / 15 + f / 4 + i)); g.strokeStyle = "rgba(200,230,255,.6)"; g.lineWidth = 5 * k; g.stroke(); }
  g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const endOf = (k) => Math.round(E.words[Math.min(k, E.words.length - 1)].e * E.fps);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B2 = endOf(4) + 8;
      if (f < B2) {
        hookScene(E, f, A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B2, pos: [0.25, 1.55, 2.3], look: [0.0, 1.45, 0], fov: 46 }], { creep: 0 });
        overlay = all(spaceT(), hookQ("UZAYDA KİBRİT", "YAKSAN NE OLUR?"));
      } else {
        A.push({ id: "astro", pos: [-0.35, 0.25, -0.2], blob: false, st: st(141, { face: "wow", arms: "holdR", look: 0.4 }) });
        put(R.match, 0.28, 1.25, 0.05, 0, 1); R.match.rotation.z = -0.5; ballAt(0.36, 1.33, 0.05, 1.1, f);
        cam = E.camAt(f, [{ f: B2, pos: [0.95, 1.42, 1.05], look: [0.3, 1.3, 0.05], fov: 40 }, { f: sh.f1, pos: [0.85, 1.4, 0.9], look: [0.36, 1.33, 0.05], fov: 40 }]);
        overlay = all(spaceT(0.08), line("MAVİ BİR TOP!", 330, "#7ab0ff", 130));
      }
      focusPt = [0.2, 1.3, 0];
      break;
    }
    case "notup": {
      const B2 = endOf(7) + 8;
      put(R.match, 0.28, 1.25, 0.05, 0, 1); R.match.rotation.z = -0.5; ballAt(0.36, 1.33, 0.05, 1, f);
      if (f < B2) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.7, 1.45, 0.55], look: [0.36, 1.38, 0.05], fov: 40 }, { f: B2, pos: [0.55, 1.5, 0.5], look: [0.36, 1.4, 0.05], fov: 40 }]);
        overlay = all(spaceT(0.08), line("ALEV YUKARI", 330, "#ffffff", 120), stampTxt("GİTMİYOR", 520, "#d02a2a", 120, X.span(f, sw(2) - 2, sw(2) + 6)));
      } else {
        A.push({ id: "astro", pos: [-0.35, 0.25 + 0.05 * Math.sin(f / 20), -0.2], blob: false, st: st(141, { face: "think", arms: "holdR", look: 0.4 }) });
        FX.push({ kind: "question", pos: [-0.1, 2.25, -0.1], size: 0.3 * X.back(X.span(f, B2, B2 + 10)) });
        cam = E.camAt(f, [{ f: B2, pos: [1.2, 1.7, 2.6], look: [0, 1.4, -0.2], fov: 50 }, { f: sh.f1, pos: [0.6, 1.6, 2.4], look: [0, 1.4, -0.2], fov: 50 }]);
        overlay = all(spaceT(0.1), line("NEDEN?", 330, ACC, 140));
      }
      focusPt = [0.3, 1.3, 0];
      break;
    }
    case "earth": {
      put(R.tall, KX, 1.27, -0.6, 0, 1 + 0.05 * Math.sin(f / 2)); R.tall.scale.y = 1.6 + 0.15 * Math.sin(f / 3);
      if (f > sw(5) - 4) arrows(f, KX, 1.35, -0.55, true);
      A.push({ id: "asci", pos: [KX - 0.9, 0, -0.3], st: st(143, { face: "happy", arms: "point", look: 0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.3, 1.5, 1.6], look: [KX - 0.2, 1.3, -0.6], fov: 46 }, { f: sh.f1, pos: [KX + 0.15, 1.45, 1.1], look: [KX - 0.05, 1.4, -0.6], fov: 46 }]);
      light = "interior"; focusPt = [KX, 1.3, -0.6];
      overlay = all(line("DÜNYA'DA: UZUN, SARI", 330, "#ffffff", 100), line("SICAK HAVA YÜKSELİR", 450, "#ff8a4a", 100, X.span(f, sw(5) - 3, sw(5) + 5)), tag("ALEVİ ÇEKER", 540, 1460, "#d0602a", X.span(f, sw(11) - 2, sw(11) + 6)));
      break;
    }
    case "nograv": {
      put(R.match, 0.28, 1.25, 0.05, 0, 1); R.match.rotation.z = -0.5; ballAt(0.36, 1.33, 0.05, 1, f); arrows(f, 0.36, 1.33, 0.07, false, 0.22);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.4, 1.1], look: [0.3, 1.33, 0.05], fov: 42 }, { f: sh.f1, pos: [0.36, 1.38, 0.85], look: [0.33, 1.33, 0.05], fov: 42 }]);
      focusPt = [0.36, 1.33, 0.05];
      overlay = all(spaceT(0.08), line("YERÇEKİMİ YOK", 330, "#ffffff", 120), line("SICAK HAVA KALIR", 450, "#7ab0ff", 110, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "ball": {
      const g = X.back(X.span(f, sh.f0, sh.f0 + 12));
      ballAt(0, 1.4, -1.0, 1.4 * g, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.45, 0.3], look: [0, 1.4, -1.0], fov: 40 }, { f: sh.f1, pos: [0.15, 1.43, 0.1], look: [0, 1.4, -1.0], fov: 40 }]);
      focusPt = [0, 1.4, -1];
      overlay = all(tint("#000818", 0.25), line("MİNİK", 330, "#ffffff", 130), line("MAVİ TOP", 450, "#7ab0ff", 140, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "nasa": {
      put(R.chamber, 0.4, 0.7, -1.4, 0, 1); ballAt(0.4, 1.15, -0.88, 0.7, f);
      A.push({ id: "astro", pos: [-0.6, 0.2, -0.9], blob: false, st: st(141, { face: "think", arms: "chin", look: 0.6 }) }, { id: "astro2", pos: [1.3, 0.3, -1.2], blob: false, st: st(142, { face: "wow", arms: "point", look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.6, 2.4], look: [0.3, 1.2, -1.2], fov: 50 }, { f: sh.f1, pos: [0.35, 1.55, 1.9], look: [0.3, 1.2, -1.2], fov: 50 }]);
      focusPt = [0.3, 1.2, -1.2];
      overlay = all(spaceT(0.08), line("İSTASYONDA DENEY", 330, "#ffffff", 110), card("NASA · FLEX deneyleri", "Uluslararası Uzay İstasyonu'nda alev testleri"));
      break;
    }
    case "invisible": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const fade = X.smooth(X.span(f, sw(3), sw(5) + 6));
        ballAt(0, 1.4, -1.0, 1.4, f, 1 - fade);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.43, 0.1], look: [0, 1.4, -1.0], fov: 40 }, { f: LOOP, pos: [0.12, 1.42, 0.2], look: [0, 1.4, -1.0], fov: 40 }]);
        focusPt = [0, 1.4, -1];
        overlay = all(tint("#000818", 0.25), ghost(f, fade), line("GÖRÜNMEZ AMA", 330, "#ffffff", 120, X.span(f, sw(3) - 3, sw(3) + 5)), line("HÂLÂ YANIYOR", 450, "#ff8a4a", 120, X.span(f, sw(6) - 3, sw(6) + 5)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.25, 1.55, 2.3], look: [0.0, 1.45, 0], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.2, 1.3, 0];
        overlay = all(spaceT(), hookQ("UZAYDA KİBRİT", "YAKSAN NE OLUR?", back));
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
