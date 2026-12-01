// Titanik'in suyu — PMDARWIN (Barış anlatıcı sesi). Kaynak: Encyclopedia Titanica, NOAA. Beden gösterilmez; kayıp = sönen ışıklar.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "fall", "minutes", "temp", "shock", "numb", "lost", "boats", "final"];
const INKC = "#06101e", ACC = "#ffd24a", CARDBG = "rgba(6,16,34,.88)", SUBC = "#d0e4ff";
let R = {};

function makeShip(E) {
  const g = E.group(null, [0, 0, -40]);
  E.box(46, 5, 5.5, E.mat("#14141a"), [0, -2, 0], { parent: g });
  E.box(46.2, 1.2, 5.6, E.mat("#8a2a1a"), [0, -2.6, 0], { parent: g });
  E.box(36, 2.2, 5, E.mat("#f0ece2"), [-1, 3, 0], { parent: g });
  E.box(30, 1.4, 4.6, E.mat("#f0ece2"), [-2, 5.2, 0], { parent: g });
  const win = E.mat("#ffe08a", { emissive: "#ffc040", glow: 1.4 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 30; i++) E.box(0.5, 0.35, 0.05, win, [-20 + i * 1.35, 0.4 + r * 1.3 + (r > 1 ? 1.4 : 0), 2.8 + (r > 1 ? -0.5 : 0)], { parent: g });
  for (let i = 0; i < 4; i++) { E.cyl(1.0, 1.1, 5.5, E.mat("#d8a24a"), [-10 + i * 6, 6.6, 0], { parent: g }); E.cyl(1.02, 1.02, 1.1, E.mat("#14141a"), [-10 + i * 6, 11.0, 0], { parent: g }); }
  R.shipLight = new E.THREE.PointLight(0xffc870, 30, 60, 1.5); R.shipLight.position.set(0, 6, 10); g.add(R.shipLight);
  return g;
}
function makeIce(E, x, z, s) { const g = E.group(null, [x, 0, z]); const m = E.mat("#e8f4ff"); E.cone(3 * s, 7 * s, m, [0, -1, 0], { parent: g, seg: 6 }); E.cone(2 * s, 5 * s, E.mat("#d0e6f8"), [2 * s, -1, 1 * s], { parent: g, seg: 5 }); E.sphere(2.5 * s, m, [-1.5 * s, 0, 0.5 * s], { parent: g, seg: 8, scale: [1.2, 0.6, 1] }); return g; }
function makeLifeboat(E) {
  const g = E.group(null, [0, -50, 0]), W = E.mat("#f4f0e6"), Wd = E.mat("#a8743f", { map: E.T.planks("#a8743f") });
  E.box(3.4, 0.7, 1.4, W, [0, -0.35, 0], { parent: g }); E.cone(0.7, 0.9, W, [1.95, -0.35, 0], { parent: g, seg: 4, rot: [0, 0, -Math.PI / 2] });
  E.box(3.2, 0.06, 1.2, Wd, [0, 0.0, 0], { parent: g });
  for (let i = 0; i < 4; i++) E.box(0.18, 0.3, 1.2, Wd, [-1.2 + i * 0.8, 0.0, 0], { parent: g });
  g.userData.seats = []; for (let i = 0; i < 8; i++) { const m = E.cyl(0.14, 0.14, 0.04, E.mat("#4aff8a", { emissive: "#2aff6a", glow: 1.2 }), [-1.2 + (i % 4) * 0.8, 0.32, i < 4 ? -0.35 : 0.35], { parent: g, seg: 14 }); g.userData.seats.push(m); }
  g.userData.lamp = E.sphere(0.1, E.mat("#ffe08a", { emissive: "#ffc040", glow: 2 }), [1.5, 0.9, 0], { parent: g, seg: 10 }); E.cyl(0.02, 0.02, 0.8, E.mat("#3a3a3a"), [1.5, 0.05, 0], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#02040c"); gr.addColorStop(0.5, "#0a1430"); gr.addColorStop(1, "#0a1430"); c.fillStyle = gr; c.fillRect(0, 0, w, h); let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; c.fillRect(r() * w, r() * h * 0.5, 1 + r() * 2, 1 + r() * 2); } });
  const sky = E.sphere(150, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [0, 0, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  R.sea = S.water({ size: 300, y: 0, col: "#16345a" });
  R.ship = makeShip(E); R.ship.rotation.z = -0.08;
  makeIce(E, 30, -60, 1.6); makeIce(E, -24, -30, 0.5); makeIce(E, 6, -10, 0.25); makeIce(E, -3, -6, 0.15);
  R.boat = makeLifeboat(E); R.boat2 = makeLifeboat(E);
  R.lights = []; for (let i = 0; i < 14; i++) R.lights.push(E.sphere(0.06, E.mat("#ffe08a", { emissive: "#ffc040", glow: 2 }), [-3 + (i % 7) * 1.0 + (i > 6 ? 0.5 : 0), 0.08, -3 - Math.floor(i / 7) * 2.5 - (i % 3) * 0.4], { seg: 8 }));
  E.actor("sen", { skin: "#f2cfae", shirt: "#e8e4da", jacket: "#2a2a3a", pants: "#2a2a3a", hair: "part", hairCol: "#5a3a20", seed: 19 });
  for (let i = 0; i < 3; i++) E.actor("p" + i, { skin: ["#f6dcc0", "#e9c3a0", "#f2cfae"][i], hair: ["bun", "short", "long"][i], hairCol: ["#5a3a20", "#2a1d16", "#8a6a3a"][i], shirt: ["#6a2a3a", "#2a3a5a", "#3a5a3a"][i], dress: i !== 1 ? ["#6a2a3a", "", "#3a5a3a"][i] : null, hat: i === 1 ? "bowler" : null, pants: "#2a2a34", seed: 60 + i * 7 });
}

function reset() { hide(R.boat, R.boat2); R.lights.forEach((l) => { l.visible = false; }); R.ship.visible = true; R.ship.position.set(0, 0, -40); R.ship.rotation.set(0, 0, -0.08); }

const HOOK_CAM = { pos: [0.3, 1.0, 4.4], look: [0, 1.25, -10], fov: 50 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0.15, -1.0, 1.6], blob: false, st: { face: "scared", arms: "up", look: -0.4, blink: 0, bob: 6 * Math.sin(lf / 8), tilt: 0, headTilt: 0 } });
  
}
const nightTint = (a = 0.18) => tint("#0a1a3a", a);
const timer = (txt, sub, a = 1, col = "#ffffff") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; const x = w / 2, y = 560 * k;
  g.fillStyle = "rgba(6,16,34,.85)"; g.strokeStyle = col; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(x - 230 * k, y - 95 * k, 460 * k, 190 * k, 30 * k); g.fill(); g.stroke();
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, 110 * k); g.fillText(txt, x, y - 15 * k); g.font = FONT(800, 36 * k); g.fillStyle = SUBC; g.fillText(sub, x, y + 62 * k); g.restore(); };
const thermo = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 860 * k, y0 = 1180 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(x - 34 * k, y0 - 520 * k, 68 * k, 520 * k, 34 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y0 + 30 * k, 64 * k, 0, 7); g.fillStyle = "#3aa0ff"; g.fill(); g.stroke();
  g.fillStyle = "#3aa0ff"; g.fillRect(x - 20 * k, y0 - 520 * k * v, 40 * k, 520 * k * v + 10 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  if (R.sea.userData.water) R.sea.userData.water.offset.set(f * 0.0008, f * 0.0005);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.0, 4.0], look: [0, 1.2, -10], fov: 50 }], { creep: 0 });
      focusPt = [0, 0, 0];
      overlay = all(nightTint(), hookQ("SUYA DÜŞSEN", "KAÇ DAKİKA?"));
      break;
    }
    case "fall": {
      const p = X.span(f, sw(1), sw(4)), y = p < 1 ? 6 - 7.0 * p * p : -1.0;
      R.ship.position.set(0, 0, -22); R.ship.rotation.z = -0.1;
      A.push({ id: "sen", pos: [1.0, y, -16.5], scale: 1.4, blob: false, st: st(19, { face: "scared", arms: "up", legs: "run", phase: f / 6 }) });
      if (p >= 1) FX.push({ kind: "puff", pos: [1.0, 0.5, -16.3], size: 2.2, t: Math.min(1, (f - sw(4)) / 15) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.2, 1.6, -7], look: [1.0, 3.0, -18], fov: 50 }, { f: sh.f1, pos: [2.0, 1.2, -8], look: [1.0, 1.4, -18], fov: 50 }]);
      shake(sw(4), 0.06, 10); focusPt = [1, 0, -16];
      overlay = all(nightTint(), line("BUZ GİBİ SU", 330, "#ffffff", 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "minutes": {
      A.push({ id: "sen", pos: [0, -1.0, 0.3], blob: false, st: st(19, { face: "nervous", arms: "up", bob: 6 * Math.sin(f / 8) }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 0.9, 3.4], look: [0, 0.75, -3], fov: 46 }, { f: sh.f1, pos: [0.2, 0.85, 3.0], look: [0, 0.75, -3], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(nightTint(), line("KAÇ DAKİKAN VAR?", 330, ACC, 110), timer("?:??", "geri sayım", X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "temp": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1, 1.4, 1.5], look: [-2.5, 0.2, -6], fov: 46 }, { f: sh.f1, pos: [-1.2, 1.2, 0.8], look: [-2.8, 0.2, -6], fov: 46 }]);
      focusPt = [-3, 0, -6];
      const v = 1 - 0.85 * X.smooth(X.span(f, sh.f0, sw(2)));
      overlay = all(nightTint(), line("−2 °C", 400, "#7ad0ff", 200, X.span(f, sw(1) - 3, sw(1) + 5)), thermo(v), card("Su eksi iki dereceydi", "tuzlu deniz suyu 0 °C'nin altında donmaz"));
      break;
    }
    case "shock": {
      const gasp = f > sw(3) - 3 && f < sw(6);
      A.push({ id: "sen", pos: [0, -0.95, 0.6], blob: false, st: st(19, { face: gasp ? "shock" : "scared", arms: "up", talk: gasp ? 0.9 : 0, bob: 8 * Math.sin(f / 5) }) });
      FX.push({ kind: "sweat", pos: [0.45, 1.05, 0.7], size: 0.18, t: (f % 20) / 20 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 0.95, 3.6], look: [0, 0.85, -2], fov: 46 }, { f: sh.f1, pos: [0.1, 0.9, 3.2], look: [0, 0.85, -2], fov: 46 }]);
      shake(sw(3), 0.03, 14); focusPt = [0, 0, 0];
      overlay = all(nightTint(), line("SOĞUK ŞOK", 330, "#7ad0ff", 130, X.span(f, sw(2) - 3, sw(2) + 5)), timer("1. dk", "nefes kesilir, su yutulur", X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "numb": {
      A.push({ id: "sen", pos: [0, -1.0, 0.4], blob: false, tint: "#9ac0ff", st: st(19, { face: "sad", arms: [[60, 20], [60, 20]], bob: 3 * Math.sin(f / 14) }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.1, 3.6], look: [0, 0.8, -2], fov: 46 }, { f: sh.f1, pos: [0.3, 1.0, 3.2], look: [0, 0.8, -2], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(nightTint(0.25), tint("#7ab0ff", 0.1), line("KOLLAR VE BACAKLAR", 330, "#ffffff", 90), line("UYUŞUR", 450, "#7ad0ff", 120, X.span(f, sw(4) - 3, sw(4) + 5)), timer("~10 dk", "kaslar güç kaybeder", X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "lost": {
      const p = X.span(f, sh.f0, sh.f1);
      R.ship.visible = false;
      R.lights.forEach((l, i) => { l.visible = p < 0.25 + (i / R.lights.length) * 0.7; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.2, 4.5], look: [0, 0.2, -4], fov: 46 }, { f: sh.f1, pos: [0, 2.6, 4.5], look: [0, 0.2, -4], fov: 46 }]);
      focusPt = [0, 0, -4];
      const m = Math.round(15 + 15 * X.smooth(X.span(f, sw(3), sw(6))));
      overlay = all(nightTint(0.22), timer(`${m} dk`, "15–30 dakika", X.span(f, sh.f0, sh.f0 + 6), "#ffb0a0"), card("Hipotermi", "vücut ısısı tehlikeli şekilde düşer"));
      break;
    }
    case "boats": {
      put(R.boat, 0.2, 0.05, -1.2, -0.3, 1); R.boat.position.y = 0.1 + 0.05 * Math.sin(f / 12); R.boat.rotation.z = 0.03 * Math.sin(f / 15);
      R.boat.userData.seats.forEach((m, i) => { m.visible = i !== 1 && i !== 6; m.scale.setScalar(1 + 0.15 * Math.sin(f / 5 + i)); });
      A.push({ id: "p0", pos: [-0.75, 0.0, -1.4], scale: 0.75, st: st(60, { face: "sad", arms: "hang", legs: "sit" }) });
      A.push({ id: "p1", pos: [0.95, 0.0, -0.85], scale: 0.75, st: st(67, { face: "nervous", arms: "hang", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 3.4, 4.0], look: [0.2, 0.4, -1.2], fov: 46 }, { f: sh.f1, pos: [0.5, 3.2, 3.6], look: [0.2, 0.4, -1.2], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = all(nightTint(0.15), line("BOŞ YERLER VARDI", 330, "#4aff8a", 110, X.span(f, sw(1) - 3, sw(1) + 5)), card("Filikalar", "birçoğu yarı boş indirildi"));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const p = X.span(f, sh.f0, LOOP);
        put(R.boat2, 0.5 - p * 1.2, 0.1, -4 + p * 1.5, Math.PI - 0.2 + p * 0.6, 1);
        R.boat2.userData.seats.forEach((m) => (m.visible = false)); R.boat2.userData.lamp.scale.setScalar(1.5 + 0.3 * Math.sin(f / 3));
        R.lights.forEach((l, i) => (l.visible = i % 4 === 0));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.0, 3.6], look: [0, 0.4, -4], fov: 46 }, { f: LOOP, pos: [0.3, 1.4, 3.0], look: [0, 1.2, -8], fov: 48 }]);
        focusPt = [0, 0, -3];
        overlay = all(nightTint(0.2), line("GERİ DÖNEN", 330, "#ffffff", 110), line("SADECE 1 FİLİKA", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 5)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.3, 1.0, 4.0], look: [0, 1.2, -10], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, 0];
        overlay = all(nightTint(), hookQ("SUYA DÜŞSEN", "KAÇ DAKİKA?", back));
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
