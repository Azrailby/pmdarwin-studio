// Okyanusun en dibi — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA Ocean Explorer – Challenger Deep. Ezilme yalnız sembolik nesneyle.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "q", "pressure", "elephant", "crush", "sub", "moon", "final"];
const INKC = "#06101c", ACC = "#ffd24a", CARDBG = "rgba(4,14,30,.88)", SUBC = "#cfe4ff";
const EX = 40, MX = 100, SY = 200;
let R = {};

function makeElephant(E) {
  const g = E.group(null, [0, -50, 0]), M = E.mat("#9a9aa6");
  E.sphere(0.8, M, [0, 1.3, 0], { parent: g, seg: 20, scale: [1.3, 1, 1] });
  E.sphere(0.5, M, [0.95, 1.6, 0], { parent: g, seg: 18 });
  for (const s of [-1, 1]) { E.sphere(0.42, E.mat("#b0aab4"), [0.75, 1.65, s * 0.45], { parent: g, seg: 14, scale: [0.35, 1, 1] }); E.sphere(0.06, E.mat("#111"), [1.3, 1.75, s * 0.2], { parent: g, seg: 8 }); }
  const tr = E.cyl(0.12, 0.08, 0.8, M, [1.35, 0.9, 0], { parent: g, seg: 10 }); tr.rotation.z = 0.25;
  for (const [x, z] of [[0.6, 0.4], [0.6, -0.4], [-0.6, 0.4], [-0.6, -0.4]]) E.cyl(0.2, 0.2, 0.75, M, [x, 0, z], { parent: g, seg: 12 });
  return g;
}
function makeSub(E) {
  const g = E.group(null, [0, -50, 0]), St = E.mat("#e8e4dc"), Or = E.mat("#e8782a");
  E.sphere(1, St, [0, 0, 0], { parent: g, seg: 24 });
  E.box(2.6, 0.9, 1.4, Or, [0, 0.9, 0], { parent: g, center: true });
  E.cyl(0.32, 0.32, 0.12, E.mat("#4ac0ff", { emissive: "#1a6aa0", glow: 0.8 }), [0, 0, 1.0], { parent: g, seg: 20, center: true }).rotation.x = Math.PI / 2;
  g.userData.lamps = [-0.6, 0.6].map((x) => E.sphere(0.12, E.mat("#fff6c0", { emissive: "#fff0a0", glow: 2 }), [x, -0.55, 0.8], { parent: g, seg: 10 }));
  for (const s of [-1, 1]) E.cyl(0.05, 0.05, 0.9, E.mat("#5a5a62"), [s * 0.7, -1.4, 0], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#4a4a52"), 600, 0.4);
  // derin su kutusu (x=0)
  E.box(60, 40, 0.4, E.flat("#06203a", { fog: false }), [0, -2, -14]);
  E.box(0.4, 40, 30, E.flat("#06203a"), [-18, -2, 0]); E.box(0.4, 40, 30, E.flat("#06203a"), [18, -2, 0]);
  E.plane(60, 40, E.flat("#0a2a4a", { side: E.THREE.DoubleSide }), [0, 30, 0], { rot: [Math.PI / 2, 0, 0] });
  const rnd = (i) => { const x = Math.sin(i * 77.3) * 43758.5; return x - Math.floor(x); };
  R.snow = []; for (let i = 0; i < 60; i++) { const m = E.sphere(0.02, E.flat("#cfe8ff"), [-4 + rnd(i) * 8, rnd(i + 9) * 28, -6 + rnd(i + 3) * 7], { seg: 5 }); m.userData.noink = true; R.snow.push(m); }
  for (let i = 0; i < 10; i++) { const r = E.sphere(0.4 + rnd(i + 40) * 0.7, E.mat("#3a3a44"), [-6 + rnd(i + 20) * 12, 0, -9 + rnd(i + 30) * 5], { seg: 10 }); r.scale.y = 0.5; }
  R.sub = makeSub(E);
  R.balloon = E.sphere(0.35, E.mat("#e84a5a"), [0, -50, 0], { seg: 18 });
  R.cup = E.cyl(0.25, 0.18, 0.5, E.mat("#f4f0e6"), [0, -50, 0], { seg: 16 });
  // fil stüdyosu
  S.room({ x: EX, w: 8, d: 6, h: 5, wall: T.wallpaper("#f6e4c4", "#ecd6ae", "dots"), floor: T.planks("#b07a4a"), window: false, door: false });
  R.thumb = E.group(null, [EX, 0, -1]);
  E.cyl(0.7, 0.75, 2.2, E.mat("#f2c8a0"), [0, 0, 0], { parent: R.thumb, seg: 24 });
  E.sphere(0.7, E.mat("#f2c8a0"), [0, 2.2, 0], { parent: R.thumb, seg: 24 });
  E.sphere(0.45, E.mat("#ffe4e0"), [0, 2.35, 0.42], { parent: R.thumb, seg: 16, scale: [1, 0.3, 0.8] });
  R.ele = makeElephant(E);
  // Ay
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { c.fillStyle = "#04060f"; c.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
  const sky = E.sphere(70, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [MX, SY, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  R.moon = E.sphere(4, E.mat("#cfcfd4", { map: T.dirt("#bcbcc4") }), [MX, SY, -10], { seg: 40 });
  R.earthS = E.sphere(1.0, E.mat("#2a6ac8"), [MX + 5, SY + 5, -20], { seg: 24 });
  E.actor("sen", { skin: "#f2cfae", shirt: "#e8a030", pants: "#2a3a5a", shoes: "#2a2a2a", hair: "short", hairCol: "#3a2414", seed: 111 });
}

function reset() { hide(R.ele, R.sub, R.balloon, R.cup); }
const deep = (a = 0.3) => tint("#02101e", a);
const gauge = (txt, a = 1, col = "#6ad0ff") => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 540 * k, y = 1470 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(2,10,20,.85)"; g.strokeStyle = col; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x - 170 * k, y - 70 * k, 340 * k, 140 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = col; g.font = FONT(900, 62 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 4 * k); g.restore(); };
const dial = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 540 * k, y = 820 * k, r = 230 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#f4f0e6"; g.strokeStyle = INKC; g.lineWidth = 12 * k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i <= 10; i++) { const an = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); g.lineTo(x + Math.cos(an) * r * 0.92, y + Math.sin(an) * r * 0.92); g.stroke(); }
  g.fillStyle = "#e83a2a"; g.beginPath(); g.arc(x, y, r * 0.92, Math.PI * 0.75 + Math.PI * 1.5 * 0.85, Math.PI * 0.75 + Math.PI * 1.5); g.arc(x, y, r * 0.78, Math.PI * 0.75 + Math.PI * 1.5, Math.PI * 0.75 + Math.PI * 1.5 * 0.85, true); g.fill();
  const an = Math.PI * 0.75 + Math.PI * 1.5 * v; g.strokeStyle = "#c0201a"; g.lineWidth = 12 * k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * r * 0.75, y + Math.sin(an) * r * 0.75); g.stroke();
  g.fillStyle = INKC; g.beginPath(); g.arc(x, y, 22 * k, 0, 7); g.fill(); g.font = FONT(900, 70 * k); g.textAlign = "center"; g.fillText(`${Math.round(1 + 999 * v * v)}×`, x, y + 150 * k); g.restore(); };
const squeeze = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "#6ad0ff";
  [[0, -1], [0, 1], [-1, 0], [1, 0], [-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(([dx, dy]) => { const d = (340 - 60 * ((p * 3) % 1)) * k, x = 540 * k + dx * d, y = 880 * k + dy * d, an = Math.atan2(-dy, -dx);
    g.save(); g.translate(x, y); g.rotate(an); g.beginPath(); g.moveTo(40 * k, 0); g.lineTo(-20 * k, -30 * k); g.lineTo(-20 * k, 30 * k); g.fill(); g.fillRect(-70 * k, -10 * k, 55 * k, 20 * k); g.restore(); }); g.restore(); };
const people = (n, a = 1, col = "#ffffff") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = col;
  for (let i = 0; i < n; i++) { const x = (230 + (i % 6) * 125) * k, y = (1020 + Math.floor(i / 6) * 180) * k; g.beginPath(); g.arc(x, y - 50 * k, 26 * k, 0, 7); g.fill(); g.beginPath(); g.roundRect(x - 28 * k, y - 20 * k, 56 * k, 80 * k, 20 * k); g.fill(); } g.restore(); };

const HOOK_CAM = { pos: [0.3, 2.4, 3.6], look: [0, 1.9, -1], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0, 1.0 + 0.1 * Math.sin(lf / 15), -1], blob: false, roll: 0.08 * Math.sin(lf / 22), st: { face: "scared", arms: "up", look: 0, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.snow.forEach((m, i) => (m.position.y = (((i * 0.47 * 28) - f * 0.01) % 28 + 28) % 28));

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 2.3, 3.0], look: [0, 1.85, -1], fov: 46 }], { creep: 0 });
      focusPt = [0, 1, -1];
      overlay = all(deep(), hookQ("OKYANUSUN DİBİ", "VÜCUDUNA NE OLUR?"), gauge("−11.000 m"));
      break;
    }
    case "q": {
      A.push({ id: "sen", pos: [0, 1.0, -1], blob: false, st: st(111, { face: "nervous", arms: "cross" }) });
      FX.push({ kind: "question", pos: [0.55, 2.7, -0.9], size: 0.4 * X.back(X.span(f, sh.f0 + 3, sh.f0 + 12)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 2.3, 2.4], look: [0, 2.1, -1], fov: 46 }, { f: sh.f1, pos: [0.15, 2.25, 2.0], look: [0, 2.1, -1], fov: 46 }]);
      focusPt = [0, 1, -1];
      overlay = all(deep(0.35), line("NE OLUR?", 330, ACC, 140), squeeze(f / 30, 0.8));
      break;
    }
    case "pressure": {
      cam = { pos: [0, 3, 6], look: [0, 3, -5], fov: 50 }; focusPt = [0, 3, -5];
      overlay = all(deep(0.5), line("MARİANA ÇUKURU", 330, "#ffffff", 110), dial(X.smooth(X.span(f, sw(4), sw(8))), X.span(f, sh.f0, sh.f0 + 8)), card("Basınç", "yüzeydekinin yaklaşık 1.000 katı"));
      break;
    }
    case "elephant": {
      const drop = X.span(f, sh.f0, sh.f0 + 18), y = 2.9 + 3 * (1 - drop) * (1 - drop);
      put(R.ele, EX - 0.2, y, -1, -0.3, 0.75);
      cam = E.camAt(f, [{ f: sh.f0, pos: [EX + 0.4, 3.0, 6.6], look: [EX, 3.2, -1], fov: 50 }, { f: sh.f1, pos: [EX + 0.2, 3.0, 6.0], look: [EX, 3.2, -1], fov: 50 }]);
      shake(sh.f0 + 18, 0.05, 12); light = "interior"; focusPt = [EX, 2, -1];
      overlay = all(line("BAŞPARMAĞINDA", 330, "#ffffff", 120), line("BİR FİL!", 450, ACC, 140, X.span(f, sh.f0 + 14, sh.f0 + 22)));
      break;
    }
    case "crush": {
      const p = X.smooth(X.span(f, sw(2) - 4, sw(2) + 10));
      put(R.balloon, -0.6, 2.0, -1, 0, [1 - 0.7 * p, 1 - 0.75 * p, 1 - 0.7 * p]);
      put(R.cup, 0.6, 1.7, -1, 0, [1 - 0.5 * p, 1 - 0.8 * p, 1 - 0.5 * p]);
      cam = { pos: [0, 2.1, 3.2], look: [0, 2.0, -1], fov: 46 }; focusPt = [0, 2, -1];
      shake(sw(2), 0.03, 10);
      overlay = all(deep(0.3), line("AKCİĞER VE KULAK", 330, "#ffffff", 100), line("ANINDA EZİLİRDİ", 450, "#ff8a6a", 110, X.span(f, sw(2) - 3, sw(2) + 5)), squeeze(f / 20, 0.9), card("Sembolik", "balon ve köpük bardak bile büzülür"));
      break;
    }
    case "sub": {
      const p = X.span(f, sh.f0, sh.f1);
      put(R.sub, 0, 4.5 - 2.2 * p, -2, 0.3, 1);
      R.sub.userData.lamps.forEach((l) => l.scale.setScalar(1 + 0.2 * Math.sin(f / 3)));
      FX.push({ kind: "sparkle", pos: [0, 3.0 - 2.2 * p, -0.9], size: 0.4, t: (f % 24) / 24 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.2, 4.0, 5.0], look: [0, 3.6, -2], fov: 46 }, { f: sh.f1, pos: [1.0, 2.6, 4.4], look: [0, 2.4, -2], fov: 46 }]);
      focusPt = [0, 3, -2];
      overlay = all(deep(0.25), line("SADECE", 330, "#ffffff", 120), line("ÇELİK DENİZALTI", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "moon": {
      R.moon.rotation.y = f * 0.002;
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX, SY + 1, 8], look: [MX, SY, -10], fov: 50 }, { f: sh.f1, pos: [MX, SY + 0.6, 5], look: [MX, SY, -10], fov: 50 }]);
      focusPt = [MX, SY, -10];
      overlay = all(line("AY'A GİDEN", 330, "#ffffff", 120), line("12 KİŞİ", 450, ACC, 140, X.span(f, sw(5) - 3, sw(5) + 5)), people(Math.round(12 * X.span(f, sw(5) - 2, sw(5) + 20)), 1));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.sub, 0.2, 1.3, -2, 0.5, 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.4, 2.4, 6.2], look: [0.2, 1.5, -2], fov: 46 }, { f: LOOP, pos: [0.4, 2.3, 3.4], look: [0, 1.9, -1], fov: 46 }]);
        focusPt = [0, 1, -2];
        overlay = all(deep(0.3), line("OKYANUSUN DİBİ", 330, "#ffffff", 110), line("BİRKAÇ DÜZİNE", 450, "#6ad0ff", 120, X.span(f, sw(5) - 3, sw(5) + 5)), gauge("−11.000 m"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.3, 2.3, 3.0], look: [0, 1.85, -1], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -1];
        overlay = all(deep(), hookQ("OKYANUSUN DİBİ", "VÜCUDUNA NE OLUR?", back), gauge("−11.000 m"));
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
