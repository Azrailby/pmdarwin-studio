// 1919 Boston melas seli — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian Magazine; Britannica.
// Hassas konu: kayıplar sembolik (mum, anıt levhası); beden/yara gösterilmez.
export const meta = { fps: 30 };
const BEGEN_KELIME = 19, CTA_Y = 0.068;

const NAMES = ["hook", "notwater", "tank", "flow", "stuck", "loss", "clean", "smell"];
const INKC = "#1a120a", ACC = "#ffb84a", CARDBG = "rgba(34,22,12,.88)", SUBC = "#f4e6d0";
const TX = 70;      // tank (liman ucu)
const GOO = "#4a2410";
let R = {};

function makeWave(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat(GOO), m2 = E.mat("#6a3a18"), m3 = E.mat("#8a5428");
  E.cyl(4, 4, 15, m, [0, 4, 0], { parent: g, rot: [Math.PI / 2, 0, 0], center: true, seg: 28 });
  E.box(40, 6.5, 15, m, [21, 0, 0], { parent: g });
  for (let i = 0; i < 16; i++) E.sphere(0.9 + (i % 3) * 0.4, i % 2 ? m2 : m3, [-0.5 + (i % 4) * 1.2, 6.8 + (i % 3) * 0.6, -6.5 + i * 0.85], { parent: g, seg: 10 });
  for (let i = 0; i < 10; i++) E.sphere(0.5, m3, [-3.7, 1 + (i % 5) * 1.3, -6 + i * 1.3], { parent: g, seg: 8 });
  return g;
}
function makeHorse(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#8a5a32"), d = E.mat("#3a2414");
  E.sphere(0.6, m, [0, 1.5, 0], { parent: g, seg: 14, scale: [1.6, 0.8, 0.7] });
  const nk = E.cyl(0.22, 0.3, 0.9, m, [0.9, 1.9, 0], { parent: g, seg: 10, center: true }); nk.rotation.z = -0.6;
  E.sphere(0.28, m, [1.3, 2.3, 0], { parent: g, seg: 12, scale: [1.5, 0.8, 0.7] });
  E.box(0.6, 0.12, 0.06, d, [0.8, 2.3, 0], { parent: g, center: true, rot: [0, 0, -0.5] });
  for (const x of [-0.6, 0.6]) for (const z of [-0.2, 0.2]) E.cyl(0.09, 0.08, 1.2, m, [x, 0, z], { parent: g, seg: 8 });
  E.sphere(0.06, E.mat("#111"), [1.55, 2.42, 0.17], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.cobble("#9a9080"), 600, 0.25, [0, -0.03, 0]);
  S.street({ len: 200, width: 9, z: 0, x: 20, col: "#a89a84" });
  S.row(-40, 60, -9, { seed: 19, walls: ["#a85a45", "#b8705a", "#8a4a3a", "#c8a080"], roofs: ["#3a3a44", "#4a3a3a"], d: 8 });
  S.row(-40, 60, 9, { seed: 23, walls: ["#a85a45", "#9a6a50", "#c89a78", "#8a4a3a"], roofs: ["#3a3a44"], rot: Math.PI, d: 8 });
  for (let x = -30; x < 60; x += 12) S.lamp(x, -5.2);
  S.clouds({ n: 5, y: 45, z: -150 });
  // liman + tank
  S.water({ y: -0.2, col: "#3a5a7a" });
  E.box(30, 0.3, 30, E.mat("#8a8070", { map: T.stone("#8a8070") }), [TX, -0.1, 0]);
  R.panels = []; const pm_ = E.mat("#5a6068", { map: T.metal("#5a6068") });
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const p = E.box(4.9, 15, 0.4, pm_, [0, 0, 0]); p.userData = { a }; R.panels.push(p); }
  R.tankTop = E.cone(8.2, 2, E.mat("#4a5058"), [TX, 15, 0], { seg: 20 });
  R.blob = E.sphere(1, E.mat(GOO), [0, -50, 0], { seg: 24 });
  R.wave = makeWave(E);
  R.gooFloor = E.box(80, 0.8, 9, E.mat(GOO), [20, -50, 0]);
  R.horse = makeHorse(E);
  R.cart = E.group(null, [0, -50, 0]); E.box(2.2, 0.6, 1.4, E.mat("#6a4a2a", { map: T.planks("#6a4a2a") }), [0, 0.6, 0], { parent: R.cart }); for (const x of [-0.7, 0.7]) for (const z of [-0.75, 0.75]) E.cyl(0.45, 0.45, 0.08, E.mat("#3a2a1a"), [x, 0.45, z], { parent: R.cart, rot: [Math.PI / 2, 0, 0], center: true, seg: 14 });
  // anıt + mumlar
  R.memo = E.group(null, [0, -50, 0]);
  E.box(2.8, 1.4, 0.3, E.mat("#5a4a3a", { map: T.stone("#5a4a3a") }), [0, 0, 0], { parent: R.memo });
  E.label(T.sign("1919\nANISINA", { bg: "#c8a860", fg: "#2a1a0a", size: 110 }), 2.2, 0.9, [0, 0.75, 0.16], { parent: R.memo });
  R.candles = []; for (let i = 0; i < 21; i++) { const c = E.group(null, [0, -50, 0]); E.cyl(0.04, 0.04, 0.18, E.mat("#f4ecd8"), [0, 0, 0], { parent: c, seg: 8 }); E.sphere(0.035, E.mat("#ffd86a", { emissive: "#ffb020", glow: 1.4 }), [0, 0.22, 0], { parent: c, seg: 8 }); R.candles.push(c); }
  R.drops = []; for (let i = 0; i < 18; i++) { const d = E.sphere(0.08, E.mat("#8ac8ff", { emissive: "#3a8ad0", glow: 0.3 }), [0, -50, 0], { seg: 6 }); R.drops.push(d); }
  R.scent = []; for (let i = 0; i < 12; i++) { const s = E.sphere(0.06, E.mat("#c8904a", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }); s.castShadow = false; R.scent.push(s); }
  const sp = (shirt, seed, o = {}) => ({ skin: "#f0c8a0", shirt, pants: "#3a3a40", shoes: "#2a1a10", hair: "short", hairCol: "#3a2414", seed, ...o });
  E.actor("adam", sp("#e8e0d0", 2831, { jacket: "#4a3a2a", hat: "fedora", hatCol: "#3a2a1a" }));
  E.actor("kadin", sp("#5a7a9a", 2832, { dress: "#5a7a9a", hair: "bun", hat: "beret", hatCol: "#8a3a3a" }));
  E.actor("cocuk", sp("#c8a040", 2833, { build: "kid", hat: "cap", hatCol: "#5a5a6a" }));
  E.actor("isci1", sp("#4a5a8a", 2834, { hat: "helmet", hatCol: "#c8a040" }));
  E.actor("isci2", sp("#5a6a4a", 2835, { hat: "cap", hatCol: "#3a3a3a", skin: "#c98f66" }));
  E.actor("yasli", sp("#d8d0c0", 2836, { jacket: "#6a5a4a", hair: "short", hairCol: "#e0e0e0", moustache: "#e0e0e0", glasses: true }));
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.blob, R.wave, R.gooFloor, R.horse, R.cart, R.memo, ...R.candles, ...R.drops, ...R.scent); tank(0); }
function tank(b) { // b: patlama oranı 0..1
  R.panels.forEach((p) => { const a = p.userData.a, r = 8 + b * 14; p.visible = true; p.position.set(TX + Math.cos(a) * r, 7.5 + b * 6 * Math.sin(a * 3 + 1), Math.sin(a) * r); p.rotation.set(b * 1.2 * Math.sin(a * 2), -a + Math.PI / 2, b * 1.5 * Math.cos(a)); });
  R.tankTop.position.set(TX, 15 + b * 14, 0); R.tankTop.rotation.set(b * 0.8, 0, b * 0.5);
}
function wave(x, s = 1) { put(R.wave, x, 0, 0, 0, s); }
const runner = (A, f, st, id, seed, x, z, face = "scared") => A.push({ id, pos: [x, 0, z], st: st(seed, { face, legs: "run", phase: f / 11 + seed, arms: "up" }) });

const HOOK_CAM = { pos: [-16, 1.6, 2.2], look: [0, 4.2, -0.5], fov: 54 };
const hookOv = (a = 1) => hookQ("1919 BOSTON", "8 METRELİK MELAS DALGASI", a, "#ffffff", ACC);
function hookScene(f, A, st, t) {
  wave(16 - t * 0.12);
  runner(A, f, st, "adam", 2831, -6 - t * 0.07, 0.8); runner(A, f, st, "kadin", 2832, -4.6 - t * 0.07, -1.2); runner(A, f, st, "cocuk", 2833, -8 - t * 0.07, -0.2);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = ["day", "golden", 0.3], dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B1 = sw(7) - 3, B2 = sw(11) + 14, B3 = B2 + 60; // "sekiz metrelik", sessizlik: iki ek açı
      if (f < B1) {
        hookScene(f, A, st, f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B1, pos: [-15, 1.6, 2.0], look: [0, 4.2, -0.5], fov: 54 }], { creep: 0 });
        focusPt = [-5, 1.5, 0];
        overlay = all(hookOv(), card("BOSTON · 1919", "Sokaklara bir dalga geldi", X.span(f, sw(5), sw(5) + 6)));
      } else if (f < B2) {
        wave(16 - f * 0.12);
        A.push({ id: "adam", pos: [16 - f * 0.12 - 12, 0, 1.8], st: st(2831, { face: "shock", arms: "up" }) });
        cam = E.camAt(f, [{ f: B1, pos: [16 - B1 * 0.12 - 17, 1.8, 3.6], look: [16 - B1 * 0.12 - 2, 4.2, 0], fov: 54 }, { f: B2, pos: [16 - B2 * 0.12 - 16, 1.8, 3.4], look: [16 - B2 * 0.12 - 2, 4.2, 0], fov: 54 }]);
        focusPt = [16 - f * 0.12, 3, 0];
        const ruler = (g, w) => { const k = w / 1080, x = 860 * k, y0 = 1190 * k, y1 = 560 * k, p = X.smooth(X.span(f, B1, B1 + 18)); const yy = y0 + (y1 - y0) * p; g.save(); g.strokeStyle = ACC; g.lineWidth = 10 * k; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, yy); g.stroke(); for (const y of [y0, yy]) { g.beginPath(); g.moveTo(x - 30 * k, y); g.lineTo(x + 30 * k, y); g.stroke(); } g.font = FONT(900, 70 * k); g.textAlign = "right"; g.lineWidth = 14 * k; g.strokeStyle = INKC; g.fillStyle = ACC; if (p > 0.6) { g.strokeText("8 m", x - 40 * k, (y0 + y1) / 2); g.fillText("8 m", x - 40 * k, (y0 + y1) / 2); } g.restore(); };
        overlay = all(line("SEKİZ METRELİK", 330, "#ffffff", 120), line("BİR DALGA!", 450, ACC, 130, X.span(f, sw(10) - 3, sw(10) + 6)), ruler);
      } else if (f < B3) {
        wave(16 - f * 0.12);
        runner(A, f, st, "kadin", 2832, 16 - f * 0.12 - 6, 1.5);
        cam = E.camAt(f, [{ f: B2, pos: [16 - B2 * 0.12 - 16, 24, 2], look: [16 - B2 * 0.12 - 2, 2, 0], fov: 52 }, { f: B3, pos: [16 - B3 * 0.12 - 15, 23, 2], look: [16 - B3 * 0.12 - 2, 2, 0], fov: 52 }]);
        focusPt = [16 - f * 0.12, 2, 0];
        overlay = all(line("1919 · BOSTON", 330, "#ffffff", 120), card("KAHVERENGİ BİR SEL", "Sokak sokak ilerliyor"));
      } else {
        wave(16 - f * 0.12);
        cam = E.camAt(f, [{ f: B3, pos: [16 - B3 * 0.12 - 12, 0.6, 3.6], look: [16 - B3 * 0.12, 5.5, 0], fov: 56 }, { f: sh.f1, pos: [16 - sh.f1 * 0.12 - 11, 0.6, 3.4], look: [16 - sh.f1 * 0.12, 5.5, 0], fov: 56 }]);
        focusPt = [16 - f * 0.12, 4, 0];
        overlay = all(line("BU NE?", 340, "#ffffff", 150));
      }
      break;
    }
    case "notwater": {
      const M = sw(2) - 2; // "melas"
      R.blob.visible = true; put(R.blob, -2, 0.4, 0, 0, [2.2, 0.5, 2.2]);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.2, 1.4, 2.8], look: [-2, 0.6, 0], fov: 50 }, { f: sh.f1, pos: [-1.3, 1.3, 2.5], look: [-2, 0.6, 0], fov: 50 }]);
      focusPt = [-2, 0.5, 0];
      const drip = (g, w) => { const k = w / 1080; g.save(); g.fillStyle = GOO; for (let i = 0; i < 9; i++) { const x = (60 + i * 120) * k, L = (60 + 60 * Math.abs(Math.sin(i * 1.7)) + (f - sh.f0) * 3) * k; g.beginPath(); g.moveTo(x - 30 * k, 0); g.lineTo(x + 30 * k, 0); g.lineTo(x + 18 * k, L); g.arc(x, L, 18 * k, 0, Math.PI); g.closePath(); g.fill(); } g.restore(); };
      overlay = all(drip, line("SU DEĞİL…", 360, "#ffffff", 130, X.span(f, sh.f0, sh.f0 + 4)), stampTxt("MELAS!", 520, "#6a3a18", 170, X.span(f, M, M + 8), -0.08), card("MELAS = KOYU ŞEKER ŞURUBU", "Koyu, yapışkan bir şurup", X.span(f, M + 4, M + 10)));
      break;
    }
    case "tank": {
      const P = sw(4) - 3; // "patladı"
      const b = X.easeOut(X.span(f, P, sh.f1));
      tank(b);
      if (f >= P) { put(R.blob, TX, 3, 0, 0, [8 + b * 14, 6 * (1 - 0.5 * b) + 0.5, 8 + b * 14]); FX.push({ kind: "burst", t: 0, pos: [TX - 10, 9, 8], size: 10 * X.easeOut(X.span(f, P, P + 8)) * (1 - X.span(f, P + 10, P + 20)), opt: { col: "#fff3a8" } }); }
      flash = f >= P ? 0.5 * (1 - X.span(f, P, P + 8)) : 0;
      const C = sw(4) + 25; // sessizlik: ikinci açı (yukarıdan)
      if (f < C) cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 26, 5, 30], look: [TX, 9, 0], fov: 52 }, { f: C, pos: [TX + 24, 5, 28], look: [TX, 9, 0], fov: 52 }]);
      else cam = E.camAt(f, [{ f: C, pos: [TX + 20, 45, 34], look: [TX - 6, 0, 0], fov: 52 }, { f: sh.f1, pos: [TX + 20, 43, 32], look: [TX - 8, 0, 0], fov: 52 }]);
      cam.pos = cam.pos.map((v, i) => v + E.shake(f, P, 0.5, 14)[i]);
      focusPt = [TX, 6, 0];
      overlay = all(line("LİMANDAKİ DEV TANK", 330, "#ffffff", 110), stampTxt("PATLADI!", 470, "#c0302a", 140, X.span(f, P, P + 8), -0.08));
      break;
    }
    case "flow": {
      const wx = 40 - (f - sh.f0) * 0.25;
      wave(wx);
      const B = sw(5) - 3; // "saatte 56 km"
      if (f < B) cam = E.camAt(f, [{ f: sh.f0, pos: [wx - 26, 22, 2], look: [wx - 3, 2, 0], fov: 52 }, { f: B, pos: [wx - 24, 20, 2], look: [wx - 3, 2, 0], fov: 52 }]);
      else cam = E.camAt(f, [{ f: B, pos: [wx - 14, 1.2, 3], look: [wx, 4, 0], fov: 54 }, { f: sh.f1, pos: [wx - 12, 1.2, 2.8], look: [wx, 4, 0], fov: 54 }]);
      focusPt = [wx, 3, 0];
      const n = Math.round(56 * X.smooth(X.span(f, B, sw(8) + 4)));
      const spd = (g, w) => { if (f < B) return; const k = w / 1080; g.save(); g.font = FONT(900, 150 * k); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 20 * k; g.strokeStyle = INKC; g.fillStyle = ACC; g.strokeText(n + " km/sa", 540 * k, 480 * k); g.fillText(n + " km/sa", 540 * k, 480 * k); g.restore(); };
      overlay = f < B ? all(line("MİLYONLARCA LİTRE", 330, "#ffffff", 110), line("KOYU ŞEKER ŞURUBU", 450, "#e0a060", 110, X.span(f, sw(3) - 3, sw(3) + 6)), card("≈ 8,7 MİLYON LİTRE", "Melas sokaklara aktı"))
        : all(line("SAATTE", 330, "#ffffff", 110), spd, card("SOKAKLARA AKTI", "Saatte 56 km hızla"));
      break;
    }
    case "stuck": {
      R.gooFloor.visible = true; R.gooFloor.position.set(20, 0, 0); R.gooFloor.scale.set(1, 1, 1);
      put(R.horse, 1.5, -0.45, -1.0, 0.3, 1); put(R.cart, -1.0, -0.3, -1.8, 0.3, 1);
      A.push({ id: "adam", pos: [-0.35, -0.35, 0.8], st: st(2831, { face: "nervous", arms: "reach", tilt: 6 * Math.sin(f / 9), sweat: true }) });
      A.push({ id: "kadin", pos: [0.55, -0.35, 1.4], st: st(2832, { face: "scared", arms: "up", tilt: -5 * Math.sin(f / 8) }), flip: true });
      const B = sw(2) - 3; // "atlar"
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.45, 6.4], look: [0.1, 0.85, 0], fov: 50 }, { f: B, pos: [0.4, 1.5, 6.0], look: [0.5, 0.85, -0.4], fov: 50 }, { f: sh.f1, pos: [1.0, 1.6, 5.6], look: [1.1, 0.9, -0.6], fov: 50 }]);
      focusPt = [0, 1, 0];
      overlay = all(line("İNSANLAR VE ATLAR", 330, "#ffffff", 110), line("YAPIŞIP KALDI", 450, "#e0a060", 125, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "loss": {
      light = "dramatic";
      put(R.memo, 0, 0.0, -1.2, 0, 1);
      R.candles.forEach((c, i) => { const row = Math.floor(i / 7), col = i % 7; const on = X.span(f, sh.f0 + i * 1.2, sh.f0 + i * 1.2 + 4); put(c, -0.9 + col * 0.3, 0.0, -0.6 + row * 0.25, 0, Math.max(0.001, on)); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.0, 3.4], look: [0, 0.6, -0.8], fov: 50 }, { f: sh.f1, pos: [0, 0.95, 3.0], look: [0, 0.6, -0.8], fov: 50 }]);
      focusPt = [0, 0.5, -0.8];
      overlay = all(tint("#0a0a1a", 0.25), line("21 KİŞİ", 330, "#ffffff", 140), line("HAYATINI KAYBETTİ", 450, "#d8d0c0", 105, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "clean": {
      R.gooFloor.visible = true; R.gooFloor.position.set(20, 0, 0); R.gooFloor.scale.set(1, 0.4 + 0.6 * (1 - X.span(f, sh.f0, sh.f1)), 1);
      A.push({ id: "isci1", pos: [-1.0, 0, 1.0], st: st(2834, { face: "determined", arms: "hold" }) });
      A.push({ id: "isci2", pos: [1.0, 0, 0.6], st: st(2835, { face: "nervous", arms: "hold" }), flip: true });
      R.drops.forEach((d, i) => { const u = pm(f * 0.05 + i / R.drops.length), s = i % 2 ? 1 : -1; put(d, (s < 0 ? -0.6 : 0.6) - s * u * 0.9, 1.0 + Math.sin(u * Math.PI) * 0.25 - u * 0.95, 1.2, 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 5.4], look: [0, 1.2, 0], fov: 50 }, { f: sh.f1, pos: [0, 1.6, 5.0], look: [0, 1.2, 0], fov: 50 }]);
      focusPt = [0, 1, 0.8];
      const cal = (g, w) => { const k = w / 1080, n = 1 + Math.floor(X.span(f, sh.f0, sh.f1) * 3.99); g.save(); g.fillStyle = "#fff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(350 * k, 1380 * k, 380 * k, 220 * k, 18 * k); g.fill(); g.stroke(); g.fillStyle = "#c0302a"; g.fillRect(350 * k, 1380 * k, 380 * k, 60 * k); g.fillStyle = INKC; g.font = FONT(900, 66 * k); g.textAlign = "center"; g.fillText(n + ". HAFTA", 540 * k, 1540 * k); g.restore(); };
      overlay = all(line("TEMİZLİK", 330, "#ffffff", 130), line("HAFTALAR SÜRDÜ", 450, ACC, 120, X.span(f, sw(1) - 3, sw(1) + 6)), cal);
      break;
    }
    case "smell": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = "golden";
        A.push({ id: "yasli", pos: [0.0, 0, 0.6], st: st(2836, { face: f > sw(5) ? "smug" : "think", arms: "chin", headTilt: 5, look: 0.4 }) });
        R.scent.forEach((s, i) => { const u = pm(f * 0.02 + i / R.scent.length); put(s, 1.6 - u * 1.7, 0.4 + u * 1.4 + Math.sin(u * 8 + i) * 0.1, 0.4 + Math.cos(u * 6 + i) * 0.1, 0, 0.6 + Math.sin(u * Math.PI)); s.material.opacity = 0.75 * Math.sin(u * Math.PI); });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.55, 4.0], look: [0.2, 1.15, 0], fov: 50 }, { f: LOOP, pos: [0.3, 1.55, 3.4], look: [0.1, 1.15, 0], fov: 50 }]);
        focusPt = [0, 1.6, 0.6];
        overlay = all(tint("#ffb04a", 0.08), line("SICAK GÜNLERDE", 330, "#ffffff", 120), line("HÂLÂ MELAS KOKUSU", 450, "#e0a060", 110, X.span(f, sw(5) - 3, sw(5) + 6)), card("YAŞLI BOSTONLULAR", "Yıllar sonra bile söylüyordu"));
      } else {
        hookScene(f, A, st, 0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [-5, 1.5, 0];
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
