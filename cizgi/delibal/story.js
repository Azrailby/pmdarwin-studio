// Deli Bal — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068; // null: kod %40–55'teki cümle sonunu seçer (aşağıda buildShots'ta hesaplanır)

// Çekimler cümle cümle: sınırlar words.json'daki cümle sonlarından (. ? !) hesaplanır.
const NAMES = ["hook", "name", "flower", "army", "collapse", "dawn", "market", "dizzy", "many"];
let SHOTS = null, END = 1100, SW = [], LIKE = null;
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["']?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]);
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
  LIKE = BEGEN_KELIME;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);

const AMBER = "#f0a020", GOLD = "#ffc94a";
const FX_ = 100, AX = 200, MK = 300; // çiçek, ordu kampı, pazar
let R = {};

function makeSpoon(E, col = "#c8894a") {
  const g = E.group(null, [0, -50, 0]); const m = E.mat(col, { map: E.T.wood(col) });
  const h = E.cyl(0.035, 0.05, 1.0, m, [0, 0.12, 0], { parent: g, seg: 10 });
  const bowl = E.sphere(0.17, m, [0, 0, 0], { parent: g, seg: 18 }); bowl.scale.set(1, 0.35, 1.3);
  const honey = E.sphere(0.14, E.mat(AMBER, { emissive: "#a85a00", glow: 0.45 }), [0, 0.04, 0], { parent: g, seg: 16 }); honey.scale.set(1, 0.28, 1.2);
  g.userData.honey = honey;
  return g;
}
function makeFlower(E, x, y, z, s = 1, col = "#e05aa8") {
  const g = E.group(null, [x, y, z]);
  const leaf = E.mat("#2f6b3a");
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const l = E.sphere(0.22 * s, leaf, [Math.cos(a) * 0.28 * s, -0.08 * s, Math.sin(a) * 0.28 * s], { parent: g, seg: 10 }); l.scale.set(1.6, 0.25, 0.6); l.rotation.y = -a; }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, r = i % 3 === 0 ? 0 : 0.16 * s; E.sphere(0.13 * s, E.mat(i % 2 ? col : "#f07ac0"), [Math.cos(a) * r, 0.1 * s + (i % 3) * 0.05 * s, Math.sin(a) * r], { parent: g, seg: 12 }); }
  return g;
}
function makeBee(E) {
  const g = E.group(null, [0, -50, 0]);
  const b = E.sphere(0.07, E.mat("#ffc61a"), [0, 0, 0], { parent: g, seg: 12 }); b.scale.set(1.4, 1, 1);
  for (const dx of [-0.03, 0.03]) E.box(0.025, 0.13, 0.13, E.mat("#2a1d16"), [dx, 0, 0], { parent: g, center: true });
  E.sphere(0.04, E.mat("#2a1d16"), [0.1, 0.01, 0], { parent: g, seg: 10 });
  g.userData.wings = [];
  for (const sz of [-1, 1]) { const w = E.sphere(0.06, E.mat("#e8f6ff", { transparent: true, opacity: 0.8 }), [0, 0.07, sz * 0.05], { parent: g, seg: 10 }); w.scale.set(0.6, 0.25, 1); g.userData.wings.push(w); }
  return g;
}
function makeHive(E, x, z, col = "#d9a35a") {
  const g = E.group(null, [x, 0, z]);
  E.box(0.8, 0.12, 0.7, E.mat("#6b4428"), [0, 0, 0], { parent: g });
  for (let i = 0; i < 3; i++) E.box(0.72, 0.28, 0.62, E.mat(i % 2 ? col : "#c88a48", { map: E.T.planks(i % 2 ? col : "#c88a48", 3) }), [0, 0.12 + i * 0.29, 0], { parent: g });
  E.box(0.86, 0.08, 0.76, E.mat("#8a4a2a"), [0, 0.99, 0], { parent: g });
  E.box(0.2, 0.04, 0.02, E.mat("#2a1d16"), [0, 0.18, 0.32], { parent: g });
  return g;
}
function makeJar(E, s = 1, label = null) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.2 * s, 0.2 * s, 0.42 * s, E.mat(AMBER, { emissive: "#8a4a00", glow: 0.35 }), [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.21 * s, 0.21 * s, 0.08 * s, E.mat("#c8894a", { map: E.T.wood("#c8894a") }), [0, 0.42 * s, 0], { parent: g, seg: 20 });
  if (label) { const lb = E.plane(0.36 * s, 0.13 * s, E.mat("#ffffff", { map: label }), [0, 0.22 * s, 0.205 * s], { parent: g, noShadow: true }); g.userData.label = lb; }
  return g;
}
function makeCross(E) {
  const g = E.group(null, [0, -50, 0]);
  const d = E.cyl(0.5, 0.5, 0.06, E.mat("#ffffff"), [0, 0, 0], { parent: g, seg: 32, center: true }); d.rotation.x = Math.PI / 2;
  const red = E.mat("#e0393e", { emissive: "#7a0a10", glow: 0.3 });
  E.box(0.62, 0.2, 0.08, red, [0, 0, 0.04], { parent: g, center: true }); E.box(0.2, 0.62, 0.08, red, [0, 0, 0.04], { parent: g, center: true });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5f9e4a"), 600, 0.25);
  S.mountains({ z: -170, col: "#7f9a8a" }); S.hills({ z: -80, col: "#4f8a4a" }); S.clouds({ y: 30 });
  // ---- yayla (x=0) ----
  for (let i = 0; i < 7; i++) S.tree(-14 + i * 4.5, -16 - (i % 2) * 4, { type: "pine", s: 1.6, col: "#2f6b3a" });
  R.hut = S.building(-5.5, -7.5, { w: 4, d: 3.5, floors: 1, wall: "#a8743f", roof: "#6b4a3a", brick: false, shutter: "#3f5f3a", chimney: false });
  R.hives = []; for (let i = 0; i < 4; i++) R.hives.push(makeHive(E, 1.9 + i * 1.05, -3.6 - (i % 2) * 0.5));
  for (let i = 0; i < 10; i++) makeFlower(E, -5 + i * 1.2, 0.5, -1.6 - (i % 3) * 0.8, 1.4);
  S.table(-2.6, 0.3, { w: 1.6, d: 0.9, col: "#8a5a36" });
  R.jarTex = T.sign("DELİ BAL", { bg: "#fbf3dc", fg: "#7a3a00", size: 170, w: 1024, h: 370, border: "#7a3a00" });
  R.jar = makeJar(E, 1.2, R.jarTex);
  R.spoon = makeSpoon(E);
  R.stump = E.cyl(0.32, 0.38, 0.8, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0.06, 0, 1.1], { seg: 16 });
  R.drops = []; for (let i = 0; i < 3; i++) R.drops.push(E.sphere(0.065, E.mat(AMBER, { emissive: "#a85a00", glow: 0.5 }), [0, -50, 0], { seg: 12 }));
  R.spoons = []; for (let i = 0; i < 8; i++) R.spoons.push(makeSpoon(E, ["#c8894a", "#b07038", "#d49a5a"][i % 3]));
  R.cross = makeCross(E);
  R.miniSpoon = makeSpoon(E);
  // ---- çiçek yakın planı (x=FX_) ----
  for (let i = 0; i < 7; i++) makeFlower(E, FX_ - 1.6 + (i % 4) * 1.0 + (i > 3 ? 0.5 : 0), 1.3 + (i > 3 ? -0.5 : 0) + (i % 2) * 0.2, -1.0 - (i > 3 ? 0.8 : 0), 1.6, i % 2 ? "#d04a98" : "#e86ab8");
  for (let i = 0; i < 5; i++) S.bush(FX_ - 3 + i * 1.5, -2.6, 1.3, "#2f6b3a");
  R.bees = []; for (let i = 0; i < 5; i++) R.bees.push(makeBee(E));
  // ---- antik ordu kampı (x=AX) ----
  const tentC = ["#e8dcc0", "#d9c49a", "#c9ab7a"];
  for (let i = 0; i < 7; i++) { const x = AX - 6 + i * 2.1, z = -6 - (i % 2) * 2.5; E.cone(1.2, 1.9, E.mat(tentC[i % 3]), [x, 0, z], { seg: 6 }); E.cyl(0.03, 0.03, 0.5, E.mat("#6b4428"), [x, 1.8, z], { seg: 6 }); }
  E.ground(T.dirt("#b89a6a"), 14, 0.4, [AX, 0.01, -1]);
  R.combs = []; for (let i = 0; i < 3; i++) { const c = E.box(0.5, 0.36, 0.08, E.mat(GOLD, { emissive: "#9a6000", glow: 0.3 }), [AX - 0.9 + i * 0.9, 0.55, -0.4 - (i % 2) * 0.6], { center: true }); R.combs.push(c); }
  for (let i = 0; i < 3; i++) E.sphere(0.5, E.mat("#8a8a7a"), [AX - 0.9 + i * 0.9, 0.05, -0.6 - (i % 2) * 0.6], { scale: [1, 0.55, 0.8] });
  R.sun = E.sphere(2.2, E.mat("#ffd27a", { emissive: "#ffb040", glow: 1.4 }), [AX + 3, -10, -40], { seg: 24 }); R.sun.userData.noink = true;
  // ---- pazar tezgâhı (x=MK) ----
  S.room({ x: MK, w: 7, d: 6, h: 3.4, wall: T.plaster("#f3e2c4"), floor: T.stone("#c9b89a"), window: false, door: false });
  S.counter(MK, -1.2, { w: 3.4, col: "#8a5a36" });
  const awn = E.box(4.2, 0.12, 1.6, E.mat("#d04a4a", { map: T.wallpaper("#d04a4a", "#f4efe4", "stripe") }), [MK, 2.8, -1.0]); awn.rotation.x = 0.25;
  R.mJars = []; for (let i = 0; i < 7; i++) R.mJars.push(makeJar(E, 0.55 + (i % 2) * 0.1));
  R.tag = E.label(T.sign("EN PAHALI", { bg: "#ffe9a8", fg: "#7a3a00", size: 120, w: 1024, h: 384 }), 1.2, 0.45, [MK + 0.9, 1.7, -0.6]);
  // ---- karakterler ----
  const sol = (i, o = {}) => ({ skin: ["#e9c3a0", "#f6dcc0", "#c98f66", "#e9c3a0"][i % 4], shirt: ["#b8402e", "#c9a24a", "#8a3a2a", "#a86a3a"][i % 4], jacket: ["#7a2a20", "#8a5a20", "#5a2a20", "#6a4a2a"][i % 4], pants: "#e8dcc0", shoes: "#6b4428", hat: "helmet", hatCol: ["#c08a3a", "#b07a2a", "#d09a4a"][i % 3], beard: i % 2 ? "#3a2a20" : null, seed: 20 + i * 7, ...o });
  for (let i = 0; i < 6; i++) E.actor("s" + i, sol(i));
  E.actor("sil", sol(1, { shirt: "#5a4a3a", jacket: "#3a2e24", hatCol: "#6a5a3a", skin: "#b89a7a" }));
  E.actor("me", { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#3f8fd0", pants: "#3b3f52", seed: 4 });
  E.actor("seller", { skin: "#e9c3a0", hair: "bun", hairCol: "#5a3a20", shirt: "#3f8a5a", apron: "#f4efe4", pants: "#4a3a2a", seed: 9 });
}

// ---------- 2D katman ----------
const fit = (g, txt, size, k, maxW) => { let s = size; g.font = `900 ${s * k}px CizgiFont, Nunito, sans-serif`; while (g.measureText(txt).width > maxW && s > 40) { s -= 6; g.font = `900 ${s * k}px CizgiFont, Nunito, sans-serif`; } return s; };
const line = (txt, y, col, size, a = 1) => (g, w) => {
  const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  fit(g, txt, size, k, w * 0.88); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = "#2a1200"; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore();
};
const card = (title, sub, a = 1) => (g, w) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; const tw = g.measureText(title).width; g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; const sw = g.measureText(sub).width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k);
  g.fillStyle = "rgba(40,20,4,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill(); g.fillStyle = GOLD; g.fillRect(x, y, 10 * k, 112 * k);
  g.textBaseline = "middle"; g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffe6b0"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const tint = (col, a) => (g, w, h) => { g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const fog = (a) => (g, w, h) => { g.save(); const gr = g.createLinearGradient(0, h * 0.25, 0, h * 0.7); gr.addColorStop(0, `rgba(235,240,245,${0.55 * a})`); gr.addColorStop(1, "rgba(235,240,245,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); };
const warn = (x, y, s, a = 1) => (g, w) => { // ⚠ uyarı üçgeni
  const k = w / 1080; if (a <= 0.01) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * k, s * k);
  g.beginPath(); g.moveTo(0, -60); g.lineTo(62, 50); g.lineTo(-62, 50); g.closePath(); g.fillStyle = "#ffd23f"; g.fill(); g.lineJoin = "round"; g.lineWidth = 10; g.strokeStyle = "#1b1b1b"; g.stroke();
  g.fillStyle = "#1b1b1b"; g.fillRect(-7, -25, 14, 48); g.beginPath(); g.arc(0, 36, 8, 0, 7); g.fill(); g.restore();
};
const coins = (n, a = 1) => (g, w) => { // yükselen sayaç: üst üste altın para yığını
  const k = w / 1080; if (a <= 0.01) return; g.save(); g.globalAlpha = Math.min(1, a);
  for (let c = 0; c < 5; c++) { const hgt = Math.max(0, Math.min(c + 1, n) - c) > 0 ? c + 1 : 0; for (let j = 0; j < hgt; j++) {
    const x = (330 + c * 105) * k, y = (420 - j * 26) * k; g.beginPath(); g.ellipse(x, y, 44 * k, 16 * k, 0, 0, 7); g.fillStyle = j % 2 ? "#f2c23a" : "#ffd65a"; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = "#2a1200"; g.stroke(); } }
  g.restore();
};
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));

function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.setScalar(s); o.visible = true; }
function reset() {
  [R.spoon, R.miniSpoon, R.cross, R.jar, ...R.spoons, ...R.bees, ...R.mJars, ...R.drops].forEach((o) => { o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); });
  R.combs.forEach((c) => (c.visible = true)); R.stump.visible = false; R.sun.position.y = -10;
}

// kanca kompozisyonu: kaşık + damla + sisli yayla + sendeleyen asker silüeti. ph = damla evresi (kare), amt = sendeleme şiddeti
const HOOK_CAM = { pos: [0.1, 1.65, 3.7], look: [0.05, 1.4, 0], fov: 44 };
function hookScene(E, f, ph, A, amt = 1) {
  put(R.spoon, 0.06, 1.62, 1.1, 0, 0.8);
  put(R.jar, 0.06, 0.8, 1.1, -0.25, 0.8); R.stump.visible = true; R.spoon.rotation.set(0.25, 0, -0.45);
  const P = 40, q = (((ph % P) + P) % P) / P; // damla döngüsü
  const tipX = 0.06, tipY = 1.56, tipZ = 1.14;
  const d = R.drops[0]; d.visible = true;
  if (q < 0.55) { const gr = q / 0.55; d.position.set(tipX, tipY - 0.05 * gr, tipZ); d.scale.set(0.6 + 0.6 * gr, 0.8 + 1.0 * gr, 0.6 + 0.6 * gr); }
  else { const fl = (q - 0.55) / 0.45; d.position.set(tipX, tipY - 0.05 - 0.27 * fl * fl, tipZ); d.scale.set(1.0, 1.6 - 0.4 * fl, 1.0); }
  // asker silüeti: f=0 ve son karede dik (amt ile 0'a iner)
  const sway = Math.sin((f / 45) * Math.PI * 2);
  A.push({ id: "sil", pos: [0.45, 0, -4.6], roll: 0.22 * sway * amt, tint: "#a8aab4", st: { face: "nervous", arms: "shrug", legs: "stand", blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, f, A, X.span(f, 0, 20));
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.62, 3.4], look: [0.05, 1.4, 0], fov: 43 }], { creep: 0 });
      dof = { focus: [0, 1.5, 1.2], amount: 3 }; focusPt = [0, 0, 0];
      overlay = all(fog(1), tint("#ffb040", 0.06), line("DELİ BAL", 330, GOLD, 170));
      break;
    }
    case "name": {
      put(R.jar, -2.6, 0.95, 0.3, -1.2 + X.easeOut(X.span(f, sh.f0, sh.f0 + 30)) * 1.2 + 0.05 * Math.sin(f / 20), 1);
      for (let i = 0; i < 2; i++) { const b = R.bees[i], a = f / 14 + i * 3; put(b, -3.4 + 1.6 * i + 0.4 * Math.cos(a), 1.3 + 0.2 * Math.sin(a * 1.3), -1.5, a + Math.PI / 2, 1.4); b.userData.wings.forEach((w) => (w.scale.y = 0.25 + 0.2 * Math.sin(f * 2))); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [-2.3, 1.6, 3.4], look: [-2.6, 1.15, -1], fov: 44 }, { f: sh.f1, pos: [-2.4, 1.5, 2.8], look: [-2.6, 1.15, -1], fov: 42 }]);
      dof = { focus: [-2.6, 1.1, 0.3], amount: 3 }; focusPt = [-2.6, 0, -1];
      overlay = all(fog(0.5));
      if (t < 6) flash = 0.3 * (1 - t / 6);
      break;
    }
    case "flower": {
      R.bees.forEach((b, i) => { const a = f / (16 + i * 3) + i * 1.7; put(b, FX_ - 1.1 + (i % 3) * 1.1 + 0.5 * Math.cos(a), 1.65 + 0.35 * Math.sin(a * 1.4) + (i > 2 ? -0.4 : 0), -0.4 + 0.2 * Math.sin(a), a * 2, 1.6); b.rotation.y = Math.atan2(-Math.sin(a), -Math.cos(a)); b.userData.wings.forEach((w) => (w.scale.y = 0.25 + 0.2 * Math.sin(f * 2.3 + i))); });
      FX.push({ kind: "sparkle", pos: [FX_ - 0.4, 1.9, -0.5], size: 0.9, t: t / 22 });
      FX.push({ kind: "sparkle", pos: [FX_ + 0.6, 1.3, -0.6], size: 0.6, t: t / 18 + 0.3 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [FX_ - 0.3, 1.8, 3.2], look: [FX_, 1.4, -1], fov: 44 }, { f: sh.f1, pos: [FX_ + 0.2, 1.7, 2.6], look: [FX_ + 0.1, 1.4, -1], fov: 42 }]);
      dof = { focus: [FX_, 1.5, -0.6], amount: 4 }; focusPt = [FX_, 0, -1];
      const zw = sw(2); // "zehirli"
      overlay = all(warn(800, 760, 1.1, X.back(X.span(f, zw, zw + 8))), f > sh.f0 + 25 ? card("Orman gülü", "nektarında grayanotoksin var") : null);
      break;
    }
    case "army": {
      const eat = sw(12); // "yedi"
      for (let i = 0; i < 5; i++) {
        const x = AX - 1.8 + i * 0.9, z = -0.1 - (i % 2) * 0.7, eating = f > eat - 6;
        A.push({ id: "s" + i, pos: [x, 0, z], st: st(20 + i, { face: eating ? "happy" : "wow", arms: eating ? (i % 2 ? "chin" : "whisper") : "point", legs: "stand" }) });
      }
      cam = E.camAt(f, [{ f: sh.f0, pos: [AX, 2.6, 6.5], look: [AX, 1.2, -2], fov: 46 }, { f: sh.f1, pos: [AX + 0.2, 2.1, 5.3], look: [AX, 1.1, -1], fov: 44 }]);
      focusPt = [AX, 0, -1]; light = "golden";
      overlay = all(tint("#a86a20", 0.08), line("MÖ 401", 330, GOLD, 150, X.span(f, sh.f0 + 2, sh.f0 + 10)), line("TRABZON YAKINI", 450, "#ffffff", 70, X.span(f, sh.f0 + 8, sh.f0 + 16)));
      if (t < 6) flash = 0.4 * (1 - t / 6);
      break;
    }
    case "collapse": {
      const s1 = sw(2), s2 = sw(5); // "ayakta", "sarhoş"
      for (let i = 0; i < 5; i++) {
        const x = AX - 1.8 + i * 0.9, z = -0.1 - (i % 2) * 0.7;
        const wob = Math.sin(f / 9 + i * 1.3);
        const down = X.smooth(X.span(f, s2 + i * 4, s2 + 16 + i * 4));
        const roll = (f < s1 ? 0.12 * wob : 0.28 * wob) * (1 - down) + (i % 2 ? 0.35 : -0.35) * down;
        A.push({ id: "s" + i, pos: [x + 0.1 * wob * (1 - down), 0, z], roll, st: st(20 + i, { face: down > 0.5 ? "sleep" : (i % 2 ? "nervous" : "scared"), arms: f < s1 ? "hold" : (i % 2 ? "facepalm" : "hold"), legs: down > 0.6 ? "sit" : "stand", sweat: true }) });
      }
      if (f > s1) FX.push({ kind: "stars", pos: [AX - 0.9, 2.5, 0.1], size: 0.7, t: f / 30 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [AX + 0.2, 1.9, 5.0], look: [AX, 1.0, -0.4], fov: 46 }, { f: sh.f1, pos: [AX - 0.2, 1.7, 4.4], look: [AX, 0.9, -0.4], fov: 44, roll: 0.04 }]);
      const sw2 = Math.sin(f / 11) * 0.06; cam.pos[0] += sw2; cam.roll = (cam.roll || 0) + sw2 * 0.6;
      shake(s2 + 8, 0.06, 10);
      focusPt = [AX, 0, -0.4]; light = "golden";
      overlay = tint("#6a3a8a", 0.1 + 0.05 * Math.sin(f / 8));
      break;
    }
    case "dawn": {
      const up = X.smooth(X.span(f, sh.f0 + 4, sh.f0 + 34));
      R.sun.position.set(AX + 3, X.lerp(-3, 9, up), -40);
      for (let i = 0; i < 5; i++) {
        const x = AX - 1.8 + i * 0.9, z = -0.1 - (i % 2) * 0.7, u = X.smooth(X.span(f, sh.f0 + 6 + i * 4, sh.f0 + 26 + i * 4));
        A.push({ id: "s" + i, pos: [x, 0, z], roll: (i % 2 ? 0.35 : -0.35) * (1 - u), st: st(20 + i, { face: u > 0.7 ? (i % 2 ? "think" : "neutral") : "sleep", arms: u > 0.5 ? (i % 2 ? "facepalm" : "chin") : "hang", legs: u > 0.4 ? "stand" : "sit" }) });
      }
      cam = E.camAt(f, [{ f: sh.f0, pos: [AX, 1.6, 5.4], look: [AX + 0.4, 1.6, -3], fov: 48 }, { f: sh.f1, pos: [AX, 1.7, 4.8], look: [AX + 0.3, 1.5, -2], fov: 46 }]);
      focusPt = [AX, 0, -0.4]; light = ["night", "golden", X.smooth(X.span(f, sh.f0, sh.f0 + 30)) * 0.85 + 0.15];
      overlay = card("Ertesi gün", "askerler kendine geldi", X.span(f, sh.f0 + 10, sh.f0 + 18));
      break;
    }
    case "market": {
      R.mJars.forEach((j, i) => { const pop = X.back(X.span(f, sh.f0 + 4 + i * 3, sh.f0 + 12 + i * 3)); put(j, MK - 1.35 + i * 0.45, 1.18, -1.1 + (i % 2) * 0.15, 0, Math.max(0.001, pop)); });
      A.push({ id: "seller", pos: [MK - 0.2, 0, -2.4], st: st(9, { face: "happy", arms: "present" }) });
      const up = sw(6); // "pahalı"
      R.tag.position.set(MK + 0.55, 1.7 + 0.04 * Math.sin(f / 10), -0.6); R.tag.scale.setScalar(Math.max(0.001, X.back(X.span(f, up - 4, up + 6))));
      if (f > up) FX.push({ kind: "money", pos: [MK + 0.2, 2.4, -0.4], size: 1.4, t: (f - up) / 40 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [MK, 2.4, 3.8], look: [MK, 1.5, -1.6], fov: 46 }, { f: sh.f1, pos: [MK + 0.2, 2.3, 3.3], look: [MK + 0.1, 1.5, -1.6], fov: 46 }]);
      focusPt = [MK, 0, -1.2]; light = "interior";
      const n = Math.round(X.easeOut(X.span(f, up - 4, up + 20)) * 5);
      overlay = all(coins(n, X.span(f, up - 4, up + 2)), card("Bugün de satılıyor", "dünyanın en pahalı ballarından"));
      break;
    }
    case "dizzy": {
      const hit = sw(2); // "baş"
      A.push({ id: "me", pos: [0.2, 0, 0.6], roll: f > hit ? 0.08 * Math.sin(f / 7) : 0, st: st(4, { face: f > hit ? "nervous" : "neutral", arms: "holdR", headTilt: f > hit ? 8 * Math.sin(f / 7) : 0 }) });
      put(R.miniSpoon, 0.6, 1.12, 0.75, 0, 0.55); R.miniSpoon.rotation.set(0, 0, -0.3);
      if (f > hit - 3) FX.push({ kind: "stars", pos: [0.2, 2.45, 0.75], size: 1.0, t: f / 25 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 4.6], look: [0.25, 1.5, 0.4], fov: 42 }, { f: sh.f1, pos: [0.3, 1.75, 4.0], look: [0.25, 1.55, 0.4], fov: 42 }]);
      dof = { focus: [0.2, 1.5, 0.6], amount: 4 }; focusPt = [0, 0, 0.5];
      overlay = all(fog(0.4), tint("#8a5ac9", 0.06 + 0.04 * Math.sin(f / 6)));
      break;
    }
    case "many": {
      const LOOP = END - 21; // son 0,7 sn: kanca kompozisyonuna dönüş
      const back = X.smooth(X.span(f, LOOP, END - 2));
      hookScene(E, f, f - (END - 1), A, back);
      const ring = 1 - back;
      R.spoons.forEach((s, i) => {
        const p = X.back(X.span(f, sh.f0 + 2 + i * 3, sh.f0 + 10 + i * 3)) * ring;
        const a = (i / R.spoons.length) * Math.PI * 2 + f / 60;
        put(s, 0.08 + 0.62 * Math.cos(a), 1.35 + 0.5 * Math.sin(a), 1.3, 0, Math.max(0.001, p * 0.55)); s.rotation.set(0.3, 0.2, a + Math.PI / 2);
      });
      const cr = X.back(X.span(f, sw(2) - 4, sw(2) + 6)) * ring; // "hastanelik"
      put(R.cross, 0.08, 2.35, 0.6, 0, Math.max(0.001, cr * 0.9)); R.cross.rotation.set(0, 0, 0.05 * Math.sin(f / 9));
      const far = { pos: [0.15, 1.6, 4.4], look: [0.1, 1.45, 0], fov: 46 };
      cam = E.camAt(f, [{ f: sh.f0, ...far }, { f: LOOP, pos: [0.15, 1.58, 4.1], look: [0.1, 1.42, 0], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
      dof = { focus: [0, 1.5, 1.2], amount: 3 * back }; focusPt = [0, 0, 0];
      if (f >= sw(2) - 2 && f < sw(2) + 8 && ring > 0.5) FX.push({ kind: "exclaim", pos: [0.85, 2.3, 0.5], size: 0.6 * X.back(X.span(f, sw(2) - 2, sw(2) + 4)) });
      overlay = all(fog(1), tint("#ffb040", 0.06), tint("#e0393e", 0.08 * cr), line("DELİ BAL", 330, GOLD, 170, back));
      break;
    }
  }
  const ov = overlay;
  return { cam, light, dof, actors: A, fx: FX, flash, focusPt, overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, LIKE, CTA_Y); } };
}

// ---------- CTA katmanı (scripts/cta_katmani.js — güncel sürüm) ----------
function ctaKatmani(f, E, g, w, h, BEGEN_KELIME = null, CTA_Y = 0.068) {
  const fps = E.fps || 30;
  const ws = E.words || [];
  if (!ws.length) return;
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
  const likeStart = Math.round(ws[Math.min(iLike, ws.length - 1)].e * fps) + 2;
  const likeEnd = likeStart + Math.round(3.4 * fps);
  const voiceEnd = Math.round(ws[ws.length - 1].e * fps);
  const followStart = voiceEnd - Math.round(1.8 * fps);
  const pop = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; return 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 6); };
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
    g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
    g.lineWidth = size * 0.12; g.strokeStyle = "#1b1b1b"; g.strokeText(txt, x, y);
    g.fillStyle = col; g.fillText(txt, x, y);
  };
  const cy = h * CTA_Y, ph = h * 0.055, pw = w * 0.5;
  const iconX = -w * 0.17, textX = -w * 0.115, textSize = ph * 0.5;
  if (f >= likeStart && f < likeEnd) {
    const t = (f - likeStart) / fps;
    const out = Math.max(0, (f - (likeEnd - 8)) / 8);
    const s = pop(t / 0.5) * (1 - out);
    if (s > 0.01) {
      g.save(); g.translate(w / 2, cy); g.scale(s, s);
      pill(0, 0, pw, ph, "#ffffff");
      const bump = (c) => Math.exp(-Math.pow((t - c) / 0.09, 2));
      const beat = 1 + 0.45 * bump(0.7) + 0.45 * bump(1.4) + 0.05 * Math.max(0, Math.sin(t * 6));
      heart(iconX, 0, ph * 0.5 * beat, "#e63946");
      label("Beğen", textX, ph * 0.04, textSize, "#1b1b1b");
      g.restore();
      [0.7, 1.4].forEach((c) => {
        for (let k = 0; k < 3; k++) {
          const tt = t - c - k * 0.12;
          if (tt > 0 && tt < 1.0) heart(w / 2 + iconX + (k - 1) * w * 0.035, cy - ph * 0.3 - tt * h * 0.05, ph * 0.28 * (1 - tt) * s, "#ff6b81");
        }
      });
    }
  }
  if (f >= followStart) {
    const t = (f - followStart) / fps;
    const s = pop(t / 0.5);
    g.save(); g.translate(w / 2, cy); g.scale(s, s);
    pill(0, 0, pw, ph, "#e63946");
    bell(iconX, 0, ph * 0.5, Math.sin(t * 14) * 0.35 * Math.exp(-t * 1.5));
    label("Takip et", textX, ph * 0.04, textSize, "#ffffff");
    g.restore();
  }
}
