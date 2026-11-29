// Harrison Okene — PMDARWIN (Barış anlatıcı sesi). Hassas konu: beden/ceset yok, saygılı ton.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "map", "storm", "toilet", "pocket", "rise", "cola", "divers", "search", "hand", "end"];
const INKC = "#0a1622", ACC = "#ffd34a", CARDBG = "rgba(6,20,32,.88)", SUBC = "#cfe8ff";
const MX = 100, SX = 200, CX = 300, KX = 400, DX = 500, HX = 600, EX = 700;
let R = {}, UNDER = null, DARK = null, STORM = null;

function makeTug(E) {
  const g = E.group(null, [0, -50, 0]);
  E.box(4.2, 0.7, 1.7, E.mat("#b8322a"), [0, 0, 0], { parent: g });
  E.box(4.4, 0.65, 1.8, E.mat("#2a2f3a"), [0, 0.7, 0], { parent: g });
  const bow = E.cone(0.9, 1.0, E.mat("#2a2f3a"), [2.4, 0.7, 0], { parent: g, seg: 4 }); bow.rotation.z = -Math.PI / 2; bow.position.y = 1.0;
  E.box(1.9, 1.1, 1.3, E.mat("#f1efe8"), [-0.4, 1.35, 0], { parent: g });
  E.box(1.2, 0.7, 1.1, E.mat("#f1efe8"), [-0.2, 2.45, 0], { parent: g });
  E.box(1.25, 0.25, 1.15, E.mat("#3a4a5a"), [-0.2, 2.75, 0], { parent: g });
  E.cyl(0.18, 0.2, 0.8, E.mat("#e8a33c"), [-1.1, 2.45, 0], { parent: g, seg: 12 });
  for (let i = 0; i < 4; i++) E.sphere(0.09, E.mat("#2a3a4a"), [-1.1 + i * 0.4, 1.7, 0.66], { parent: g, seg: 10 });
  g.userData.lamp = E.sphere(0.12, E.mat("#ffe27a", { emissive: "#ffc23a", glow: 2.2 }), [-0.3, 1.2, 0.68], { parent: g, seg: 12 });
  return g;
}
function makeBottle(E) {
  const g = E.group(null, [0, -50, 0]); const gl = E.mat("#7a2a1a", { emissive: "#3a0a04", glow: 0.4, transparent: true, opacity: 0.92 });
  E.cyl(0.07, 0.08, 0.26, gl, [0, 0, 0], { parent: g, seg: 14 }); E.cone(0.07, 0.14, gl, [0, 0.26, 0], { parent: g, seg: 14 });
  E.cyl(0.025, 0.03, 0.06, gl, [0, 0.38, 0], { parent: g, seg: 10 }); E.cyl(0.032, 0.032, 0.02, E.mat("#c9c9c9"), [0, 0.44, 0], { parent: g, seg: 10 });
  return g;
}
function makeTorch(E) { // dalgıç feneri: küçük gövde + ışık konisi (mürekkepsiz)
  const g = E.group(null, [0, -50, 0]);
  const b = E.cyl(0.05, 0.06, 0.22, E.mat("#30363f"), [0, 0, 0], { parent: g, seg: 10, center: true }); b.rotation.x = Math.PI / 2;
  E.sphere(0.055, E.mat("#fff6c4", { emissive: "#ffe27a", glow: 2.5 }), [0, 0, -0.12], { parent: g, seg: 10 });
  const c = E.cone(0.7, 3.2, E.mat("#fff2b0", { emissive: "#ffe27a", glow: 0.6, transparent: true, opacity: 0.16 }), [0, 0, 0], { parent: g, seg: 20 });
  c.rotation.x = Math.PI / 2; c.position.set(0, 0, -1.72); c.userData.noink = true; c.castShadow = false;
  return g;
}
function mapTex(E) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 1024; const g = c.getContext("2d");
  g.fillStyle = "#1f5f8a"; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 3; for (let i = 0; i < 1024; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.moveTo(0, i); g.lineTo(1024, i); g.stroke(); }
  const af = [[300, 120], [520, 90], [700, 160], [760, 300], [900, 380], [800, 520], [760, 700], [640, 900], [560, 950], [520, 820], [470, 640], [420, 520], [300, 500], [180, 430], [150, 300], [210, 180]];
  g.beginPath(); af.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = "#d9c38a"; g.fill(); g.lineWidth = 10; g.strokeStyle = "#0a1622"; g.stroke();
  g.beginPath(); g.moveTo(400, 420); g.lineTo(500, 400); g.lineTo(520, 480); g.lineTo(470, 520); g.lineTo(420, 515); g.closePath(); g.fillStyle = "#5fae5a"; g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = "#0a1622"; g.font = "900 46px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.fillText("NİJERYA", 460, 470);
  g.fillStyle = "#cfe8ff"; g.font = "800 40px CizgiFont, Nunito, sans-serif"; g.fillText("ATLAS OKYANUSU", 230, 640);
  const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t;
}

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  UNDER = { ...L.day, sky: "#7fc0dc", top: "#06263e", bot: "#1d6a8a", fog: "#0f3f5a", fogNear: 5, fogFar: 30, sunI: 1.1, hemiI: 0.9, sat: 1.0, vig: 0.5 };
  DARK = { ...L.day, sky: "#8fc0d8", ground: "#3a4a5a", top: "#06182a", bot: "#0c2c44", fog: "#0a2236", fogNear: 4, fogFar: 20, sunI: 0.9, hemiI: 1.1, amb: 0.4, sat: 1.0, vig: 0.55 };
  STORM = { ...L.night, sunI: 1.2, hemiI: 1.2, amb: 0.35, top: "#0a1430", bot: "#2a3a6a", fog: "#1a2a4a", fogNear: 20, fogFar: 90 };
  E.ground(T.sand("#8aa0a0"), 600, 0.3);
  // ---- deniz dibi (x=0) ----
  R.tug = makeTug(E);
  for (let i = 0; i < 9; i++) E.sphere(0.4 + (i % 3) * 0.3, E.mat("#5a7070"), [-6 + i * 1.6, 0, -4 - (i % 3) * 2], { scale: [1.4, 0.5, 1] });
  for (let i = 0; i < 8; i++) { const w = E.cyl(0.05, 0.08, 1.2 + (i % 3) * 0.6, E.mat("#2f7a5a"), [-4 + i * 1.2, 0, 1.5 - (i % 2) * 5], { seg: 6 }); w.rotation.z = 0.2 * Math.sin(i * 3); }
  R.beam = E.cone(0.6, 3.5, E.mat("#ffe9a0", { emissive: "#ffd060", glow: 0.7, transparent: true, opacity: 0.18 }), [0, -50, 0], { seg: 16 }); R.beam.userData.noink = true; R.beam.castShadow = false;
  R.bubbles = []; for (let i = 0; i < 10; i++) { const b = E.sphere(0.05 + (i % 3) * 0.02, E.mat("#e0f6ff", { transparent: true, opacity: 0.75 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.bubbles.push(b); }
  // ---- harita (x=MX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: mapTex(E) }), [MX, 3, -2], { noShadow: true });
  R.dot = E.sphere(0.12, E.mat("#ff4a4a", { emissive: "#ff2020", glow: 1.5 }), [MX - 0.22, 2.92, -1.9], { seg: 14 });
  // ---- fırtına (x=SX) ----
  const wt = T.water("#1d3f6a").clone(); wt.needsUpdate = true; wt.repeat.set(20, 20); R.stormTex = wt;
  E.plane(120, 120, E.mat("#ffffff", { map: wt }), [SX, 0.5, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  R.wave = E.sphere(4, E.mat("#2a5a8a"), [SX + 3, 0, -10], { seg: 24, scale: [2.2, 1.0, 0.7] });
  E.sphere(0.6, E.mat("#e8f4ff"), [SX + 0.5, 2.4, -9], { seg: 12, scale: [4, 0.6, 1] });
  R.tug2 = makeTug(E);
  // ---- ters koridor (x=CX) ----
  const room = S.room({ x: CX, w: 3.2, d: 10, h: 3, wall: T.plaster("#9aa8a0"), floor: T.metal("#6a7480"), window: false, door: false, ceiling: true });
  room.rotation.z = Math.PI; room.position.set(CX, 3, -3); // ters: eski tavan artık zemin
  E.plane(3.2, 10, E.mat("#7a8478", { map: T.tiles("#7a8478", "#5a6458", 8) }), [CX, 0.02, -3], { rot: [-Math.PI / 2, 0, 0] });
  for (let i = 0; i < 3; i++) { const d = S.door(CX + 1.58, -1 - i * 3, { rotY: -Math.PI / 2, col: "#5a6a7a" }); d.rotation.z = Math.PI; d.position.y = 2.6; }
  S.door(CX - 1.58, -1.5, { rotY: Math.PI / 2, col: "#6a7a8a" });
  for (let i = 0; i < 3; i++) E.box(0.8, 0.06, 0.3, E.mat("#fff7d6", { emissive: "#ffe9a0", glow: 0.8 }), [CX, 0.05, -1 - i * 3]);
  R.cflood = E.box(3.15, 1, 9.8, E.mat("#2a8aa8", { transparent: true, opacity: 0.45 }), [CX, 0, -3]); R.cflood.userData.noink = true; R.cflood.castShadow = false;
  R.hat = E.group(null, [0, -50, 0]); E.cyl(0.14, 0.13, 0.18, E.mat("#ffffff"), [0, 0, 0], { parent: R.hat, seg: 14 }); E.sphere(0.2, E.mat("#ffffff"), [0, 0.24, 0], { parent: R.hat, seg: 14, scale: [1, 0.6, 1] });
  // ---- kamara + hava cebi (x=KX) ----
  E.box(4, 3, 0.2, E.mat("#4a5a62", { map: T.metal("#4a5a62") }), [KX, 0, -1.6]);
  E.box(0.2, 3, 4, E.mat("#3e4c54"), [KX - 1.8, 0, 0]); E.box(0.2, 3, 4, E.mat("#3e4c54"), [KX + 1.8, 0, 0]);
  E.box(4, 0.2, 4, E.mat("#3a464e"), [KX, 2.6, 0]);
  E.box(0.6, 0.3, 1.2, E.mat("#6a5a4a"), [KX - 1.2, 2.3, -1.0]); // ters ranza
  E.sphere(0.12, E.mat("#cfe8ff", { emissive: "#6aa8d0", glow: 0.6 }), [KX + 0.9, 2.0, -1.48], { seg: 12 });
  R.kwater = E.box(3.4, 1, 3.2, E.mat("#1f6a88", { transparent: true, opacity: 0.55 }), [KX, 0, 0]); R.kwater.userData.noink = true; R.kwater.castShadow = false;
  R.ksurf = E.box(3.4, 0.03, 3.2, E.mat("#9fdcf0", { transparent: true, opacity: 0.6 }), [KX, 1, 0]); R.ksurf.userData.noink = true;
  R.bottle = makeBottle(E);
  // ---- batık koridor, dalgıçlar (x=DX) ----
  E.box(3.4, 0.2, 14, E.mat("#3a4a52"), [DX, 0, -5]); E.box(3.4, 0.2, 14, E.mat("#2e3c44"), [DX, 3.0, -5]);
  E.box(0.2, 3, 14, E.mat("#34444c", { map: T.metal("#34444c") }), [DX - 1.7, 0, -5]); E.box(0.2, 3, 14, E.mat("#34444c", { map: T.metal("#34444c") }), [DX + 1.7, 0, -5]);
  for (let i = 0; i < 4; i++) E.box(3.4, 0.35, 0.2, E.mat("#26323a"), [DX, 2.65, -1 - i * 3]);
  R.torches = [makeTorch(E), makeTorch(E)];
  // ---- el (x=HX) ----
  E.box(5, 4, 0.2, E.mat("#1c3a50"), [HX, 0, -2.5]);
  R.armIn = E.group(null, [0, -50, 0]); const sk = E.mat("#8d5a3b");
  const a1 = E.cyl(0.07, 0.08, 0.8, sk, [0, 0, 0], { parent: R.armIn, seg: 12, center: true }); a1.rotation.z = Math.PI / 2; a1.position.x = -0.4;
  E.sphere(0.11, sk, [0.02, 0, 0], { parent: R.armIn, seg: 14, scale: [1.2, 0.8, 0.9] });
  for (let i = 0; i < 4; i++) { const fg = E.cyl(0.022, 0.02, 0.13, sk, [0.15, -0.045 + i * 0.03, 0], { parent: R.armIn, seg: 6, center: true }); fg.rotation.z = Math.PI / 2; }
  R.armD = E.group(null, [0, -50, 0]); const dk = E.mat("#1d2a3a");
  const b1 = E.cyl(0.09, 0.1, 0.8, dk, [0, 0, 0], { parent: R.armD, seg: 12, center: true }); b1.rotation.z = Math.PI / 2; b1.position.x = 0.4;
  E.sphere(0.12, E.mat("#2a3a4a"), [-0.02, 0, 0], { parent: R.armD, seg: 14, scale: [1.2, 0.85, 0.9] });
  // ---- kurtarma teknesi güvertesi (x=EX) ----
  const st = T.water("#3a8ac0").clone(); st.needsUpdate = true; st.repeat.set(20, 20);
  E.plane(120, 120, E.mat("#ffffff", { map: st }), [EX, 0.3, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(5, 1.0, 4, E.mat("#d8d8d0", { map: T.planks("#b8a888", 6) }), [EX, 0, -0.5]);
  for (let i = 0; i < 6; i++) E.cyl(0.03, 0.03, 0.9, E.mat("#e8e8e8"), [EX - 2.2 + i * 0.9, 1.0, 1.4], { seg: 6 });
  E.box(5, 0.05, 0.05, E.mat("#e8e8e8"), [EX, 1.9, 1.4]);
  // ---- karakterler ----
  E.actor("cook", { skin: "#8d5a3b", hair: "short", hairCol: "#1a1210", shirt: "#f4f1ea", apron: "#e9e4d8", pants: "#3b3f52", seed: 31 });
  const div = (i) => ({ skin: ["#e9c3a0", "#c98f66"][i], shirt: "#1d2a3a", pants: "#1d2a3a", shoes: "#0d1620", hat: "helmet", hatCol: "#3a4a5a", glasses: true, belt: "#e8a33c", seed: 50 + i * 9 });
  E.actor("d0", div(0)); E.actor("d1", div(1));
}

const counter = (n, a = 1, y = 330, size = 150) => line(`${n} SAAT`, y, ACC, size, a);
const depth = (p, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a;
  const x = 900 * k, y0 = 560 * k, H = 620 * k; g.fillStyle = "rgba(6,20,32,.8)"; g.beginPath(); g.roundRect(x - 40 * k, y0 - 30 * k, 110 * k, H + 60 * k, 20 * k); g.fill();
  g.fillStyle = "#3fa8e0"; g.fillRect(x, y0, 30 * k, H * p); g.strokeStyle = "#fff"; g.lineWidth = 4 * k; g.strokeRect(x, y0, 30 * k, H);
  g.fillStyle = "#fff"; g.font = `900 ${52 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 10 * k; g.strokeStyle = INKC;
  const tx = `${Math.round(30 * p)} M`; g.strokeText(tx, x + 15 * k, y0 + H + 80 * k); g.fillText(tx, x + 15 * k, y0 + H + 80 * k); g.restore(); };

function reset() {
  hide(R.tug, R.tug2, R.beam, R.bubbles, R.hat, R.bottle, R.torches, R.armIn, R.armD);
}
const HOOK_CAM = { pos: [0.6, 2.0, 11.5], look: [0, 1.5, 0], fov: 44 };
function hookScene(E, lf, FX) {
  put(R.tug, 0.2, 3.15, 0, 0.35, 1); R.tug.rotation.set(0, 0.35, Math.PI + 0.12);
  R.tug.userData.lamp.scale.setScalar(1 + 0.15 * Math.sin(lf / 6));
  put(R.beam, 0.55, 1.2, 1.3, 0, 1); R.beam.rotation.set(-1.2, 0, 0.3);
  R.bubbles.forEach((b, i) => { const q = ((((lf + i * 13) % 90) + 90) % 90) / 90; b.visible = true; b.position.set(-0.6 + (i % 5) * 0.4 + 0.1 * Math.sin(lf / 10 + i), 0.6 + q * 4.5, 1.0 + (i % 3) * 0.2); });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = UNDER, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.stormTex.offset.set(f * 0.004, f * 0.002);
  const under = (a = 0.28) => tint("#06304a", a);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.5, 1.9, 9.8], look: [0, 1.5, 0], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, 0];
      overlay = all(under(), counter(60, 1));
      break;
    }
    case "map": {
      R.dot.scale.setScalar(1 + 0.4 * Math.abs(Math.sin(f / 5)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 3, 9.5], look: [MX, 3, -2], fov: 46 }, { f: sh.f1, pos: [MX - 0.3, 3.1, 6.5], look: [MX - 0.3, 3.1, -2], fov: 46 }]);
      light = "day"; focusPt = [MX, 0, -2];
      overlay = all(line("2013", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8)), card("Nijerya açıkları", "Atlas Okyanusu · 26 Mayıs 2013"));
      FX.push({ kind: "sparkle", pos: [MX - 0.22, 3.15, -1.8], size: 0.5, t: t / 15 });
      break;
    }
    case "storm": {
      const cap = sw(2), sink = sw(5); // "alabora", "otuz"
      const dp = X.smooth(X.span(f, sink - 2, sh.f1 - 4));
      if (f < sink - 2) {
        const roll = X.smooth(X.span(f, cap, cap + 34));
        put(R.tug2, SX, 0.15 + 0.15 * Math.sin(f / 7) - 0.4 * roll, -6, 0.4, 0.8); R.tug2.rotation.set(0.1 * Math.sin(f / 9), 0.4, roll * Math.PI * 0.95);
        R.wave.position.set(SX + 3 - 2.5 * X.span(f, sh.f0, cap + 10), -1.5 + 1.2 * X.span(f, sh.f0, cap), -10);
        cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 0.6, 2.2, 1.0], look: [SX, 1.0, -6], fov: 48 }, { f: sink, pos: [SX + 0.4, 2.4, 0.6], look: [SX, 0.6, -6], fov: 48 }]);
        shake(cap - 4, 0.1, 14); light = STORM; focusPt = [SX, 0, -6];
        if (f > cap - 4 && f < cap + 10) FX.push({ kind: "puff", pos: [SX + 0.5, 1.2, -5], size: 2.2, t: X.span(f, cap - 4, cap + 10) });
        if ((f % 70) < 3) flash = 0.35;
        overlay = tint("#0a1430", 0.15);
      } else { // su altı: ters gemi dibe iner (kanca mekânı)
        put(R.tug, 0.2, X.lerp(9, 3.15, dp), 0, 0.35, 1); R.tug.rotation.set(0, 0.35, Math.PI + 0.12 * dp);
        R.bubbles.forEach((b, i) => { const q = ((f + i * 9) % 40) / 40; b.visible = true; b.position.set(-1.2 + (i % 5) * 0.6, R.tug.position.y + 0.3 + q * 3, 1.0); });
        cam = E.camAt(f, [{ f: sink - 2, pos: [0.5, 4.5, 11], look: [0, 4.5, 0], fov: 46 }, { f: sh.f1, pos: [0.5, 2.6, 10.5], look: [0, 2.2, 0], fov: 46 }]);
        light = UNDER; focusPt = [0, 0, 0];
        overlay = all(tint("#06304a", 0.3), depth(dp, 1));
      }
      break;
    }
    case "toilet": {
      const p = X.span(f, sh.f0 + 4, sh.f0 + 40);
      R.cflood.scale.y = 0.05 + 0.5 * X.span(f, sh.f0, sh.f1); R.cflood.position.y = 0;
      A.push({ id: "cook", pos: [CX - 0.4 + 0.5 * p, 0, -1.6 + 0.6 * p], st: st(31, { face: "shock", arms: "up", legs: p < 1 ? "walk" : "stand", phase: f / 20 }) });
      put(R.hat, CX + 0.6, 0.08, -0.6, 0, 1); R.hat.rotation.set(0, 0, 1.4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.3, 1.6, 3.2], look: [CX, 1.3, -2], fov: 46 }, { f: sh.f1, pos: [CX + 0.3, 1.5, 2.6], look: [CX, 1.25, -2], fov: 46 }]);
      light = "interior"; focusPt = [CX, 0, -1];
      overlay = all(tint("#0a3a50", 0.18), card("Aşçı Harrison Okene", "gemi ters döndüğünde tuvaletteydi"));
      break;
    }
    case "pocket": case "rise": case "cola": {
      let lvl = 1.4;
      if (sh.name === "rise") lvl = X.lerp(1.4, 1.62, X.smooth(X.span(f, sh.f0, sh.f1)));
      if (sh.name === "cola") lvl = 1.62;
      R.kwater.scale.y = lvl; R.kwater.position.y = 0; R.ksurf.position.y = lvl + 0.01 * Math.sin(f / 8);
      const cola = sh.name === "cola";
      A.push({ id: "cook", pos: [KX, 0, -0.4], tint: "#b8d8e8", st: st(31, { face: cola ? "think" : (sh.name === "rise" ? "scared" : "nervous"), arms: cola ? "holdR" : "hang", headTilt: 0, tilt: 0 }) });
      if (sh.name === "pocket" && (f % 50) < 20) FX.push({ kind: "puff", pos: [KX + 0.25, 2.05, -0.2], size: 0.35, t: (f % 50) / 20 });
      if (cola) { const up = X.back(X.span(f, sh.f0 + 4, sh.f0 + 16)); put(R.bottle, KX + 0.52, X.lerp(1.2, 1.62, up), -0.25, 0, 1.2); FX.push({ kind: "sparkle", pos: [KX + 0.6, 2.05, -0.15], size: 0.45, t: t / 12 }); }
      const c0 = sh.name === "pocket" ? { pos: [KX, 2.0, 3.6], look: [KX, 1.75, -0.4], fov: 46 } : { pos: [KX + 0.1, 1.9, 2.6], look: [KX + 0.1, 1.75, -0.4], fov: 44 };
      cam = E.camAt(f, [{ f: sh.f0, ...c0 }, { f: sh.f1, pos: [c0.pos[0], c0.pos[1] - 0.05, c0.pos[2] - 0.4], look: c0.look, fov: c0.fov }]);
      light = DARK; focusPt = [KX, 0, -0.4];
      if (sh.name === "pocket") overlay = all(under(0.15), card("Hava cebi", "tavana yakın, küçük bir boşluk"));
      else if (sh.name === "rise") overlay = all(under(0.18), line("SU YÜKSELİYOR", 330, "#9fdcf0", 110, X.span(f, sh.f0, sh.f0 + 10)));
      else overlay = all(under(0.15), card("Tek bir şişe kola", "yanındaki tek yiyecek"));
      break;
    }
    case "divers": {
      const n = Math.min(60, Math.floor(60 * X.easeIn(X.span(f, sh.f0, sw(2))))); // "sonra"
      const arr = X.span(f, sw(3) - 6, sh.f1); // "dalgıçlar"
      R.torches.forEach((tr, i) => { put(tr, DX - 0.5 + i * 1.0, 1.6 + 0.1 * Math.sin(f / 12 + i), X.lerp(-9, -4.5, arr) - i * 0.6, 0.15 * Math.sin(f / 20 + i), 1); tr.rotation.y = Math.PI + 0.15 * Math.sin(f / 20 + i); });
      if (arr > 0) for (let i = 0; i < 2; i++) A.push({ id: "d" + i, pos: [DX - 0.6 + i * 1.1, 0.3, X.lerp(-9.3, -4.8, arr) - i * 0.6], tint: "#9fc0d8", st: st(50 + i, { face: "determined", arms: "point", legs: "walk", phase: f / 40 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX, 1.6, 2.5], look: [DX, 1.5, -8], fov: 46 }, { f: sh.f1, pos: [DX, 1.6, 1.6], look: [DX, 1.5, -8], fov: 46 }]);
      light = DARK; focusPt = [DX, 0, -6];
      overlay = all(under(0.22), counter(n, 1));
      if (n >= 60 && f < sw(2) + 6) flash = 0.15;
      break;
    }
    case "search": {
      const p = X.span(f, sh.f0, sh.f1);
      R.torches.forEach((tr, i) => { put(tr, DX - 0.5 + i * 1.0, 1.6, X.lerp(-6.5, -4.5, p) - i * 0.6, 0, 1); tr.rotation.y = Math.PI + 0.35 * Math.sin(f / 18 + i * 2); });
      for (let i = 0; i < 2; i++) A.push({ id: "d" + i, pos: [DX - 0.6 + i * 1.1, 0.3, X.lerp(-6.8, -4.8, p) - i * 0.6], yaw: Math.PI + 0.3, tint: "#9fc0d8", st: st(50 + i, { face: "determined", arms: "point", legs: "walk", phase: f / 40 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 0.4, 1.8, -12], look: [DX, 1.4, -5], fov: 46 }, { f: sh.f1, pos: [DX + 0.3, 1.7, -10.5], look: [DX, 1.4, -4], fov: 46 }]);
      light = DARK; focusPt = [DX, 0, -6];
      overlay = all(under(0.25), card("Kurtarma değil, arama", "ekip kayıpları arıyordu"));
      break;
    }
    case "hand": {
      const reach = X.easeOut(X.span(f, sh.f0 + 2, sw(4))); // "uzandı"
      const touch = sw(4) + 4, jump = X.span(f, touch, touch + 8);
      put(R.armIn, HX - 0.75 + 0.55 * reach, 1.5, -0.3, 0, 1);
      put(R.armD, HX + 0.2 + 0.25 * jump, 1.52 + 0.08 * jump, -0.3, 0, 1);
      if (f >= touch) FX.push({ kind: "sparkle", pos: [HX + 0.02, 1.58, -0.1], size: 0.6, t: (f - touch) / 10 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX, 1.6, 2.2], look: [HX, 1.5, -0.3], fov: 42 }, { f: sh.f1, pos: [HX, 1.55, 1.7], look: [HX, 1.5, -0.3], fov: 42 }]);
      shake(touch, 0.06, 10); light = UNDER; focusPt = [HX, 0, 0];
      overlay = under(0.12);
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "cook", pos: [EX + 0.2, 1.0, 0.2], st: st(31, { face: "happy", arms: "wave", phase: f / 30 }) });
        A.push({ id: "d0", pos: [EX - 1.0, 1.0, -0.6], st: st(50, { face: "happy", arms: "hip" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [EX - 0.2, 2.6, 5.0], look: [EX - 0.2, 2.1, 0], fov: 46 }, { f: LOOP, pos: [EX - 0.2, 2.5, 4.5], look: [EX - 0.2, 2.1, 0], fov: 46 }]);
        light = "golden"; focusPt = [EX, 0, 0];
        overlay = all(line("1/12", 330, ACC, 170, X.span(f, sh.f0 + 2, sh.f0 + 10)), line("TEK KURTULAN", 470, "#ffffff", 70, X.span(f, sh.f0 + 8, sh.f0 + 16)));
      } else {
        hookScene(E, f - (END - 1), FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.5, 1.9, 9.8], look: [0, 1.5, 0], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, 0];
        overlay = all(under(), counter(60, back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman ----------
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["']?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]);
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; } return s; };
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.86 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub, 30, k, w * 0.78, 700); const sw = g.measureText(sub).width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, 112 * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = `900 ${ts * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${ss * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => { // damga: büyükten oturur
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });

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
