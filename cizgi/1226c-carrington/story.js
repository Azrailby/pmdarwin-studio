// Carrington olayı 1859 — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA; NOAA Space Weather Prediction Center.
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "flare", "aurora", "operator", "battery", "today", "watch"];
const INKC = "#120e1a", ACC = "#ffb43a", CARDBG = "rgba(16,14,30,.88)", SUBC = "#e8e4ff";
const BX = -40;   // Karayip sahili
const OX = 40;    // 1859 telgraf ofisi
const CX = 90;    // bugünkü şehir / şebeke
const MX = 130;   // kontrol odası
const SY = 200;   // uzay
let R = {};

function canvasT(E, w, h, draw) { return canvasTex(E, w, h, draw); }
function auroraTex(E) {
  return canvasT(E, 1024, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const x = (i / 160) * w + 6 * Math.sin(i * 0.7), top = 20 + 50 * Math.abs(Math.sin(i * 0.13)), len = h - top - 30 - 30 * Math.abs(Math.sin(i * 0.31));
      const gr = c.createLinearGradient(0, top, 0, top + len);
      gr.addColorStop(0, "rgba(255,60,90,0)"); gr.addColorStop(0.25, "rgba(255,70,110,.55)"); gr.addColorStop(0.6, "rgba(120,255,160,.55)"); gr.addColorStop(1, "rgba(80,255,150,0)");
      c.fillStyle = gr; c.fillRect(x, top, 7, len);
    }
  });
}
function earthTex(E) {
  return canvasT(E, 512, 256, (c, w, h) => {
    c.fillStyle = "#2a6ad0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#4aa04a"; [[80, 90, 60, 40], [150, 160, 40, 50], [300, 80, 80, 45], [330, 170, 40, 35], [430, 120, 50, 30]].forEach(([x, y, rx, ry]) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0.4, 0, 7); c.fill(); });
    c.fillStyle = "#c8a060"; c.beginPath(); c.ellipse(320, 110, 30, 18, 0, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 18, w, 18);
  });
}
function sunTex(E) {
  return canvasT(E, 512, 256, (c, w, h) => {
    c.fillStyle = "#ff9a1a"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { c.fillStyle = i % 2 ? "rgba(255,210,80,.5)" : "rgba(230,90,10,.35)"; c.beginPath(); c.arc((i * 137) % w, (i * 71) % h, 6 + (i % 5) * 3, 0, 7); c.fill(); }
    c.fillStyle = "#5a2a08"; [[180, 120], [196, 128], [330, 100]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); });
  });
}
function screenTex(E) {
  return canvasT(E, 768, 512, (c, w, h) => {
    c.fillStyle = "#0a1020"; c.fillRect(0, 0, w, h);
    const gr = c.createRadialGradient(250, 256, 20, 250, 256, 200); gr.addColorStop(0, "#fff0a0"); gr.addColorStop(0.6, "#ff9a1a"); gr.addColorStop(1, "#c04a08"); c.fillStyle = gr; c.beginPath(); c.arc(250, 256, 190, 0, 7); c.fill();
    c.fillStyle = "#5a2a08"; c.beginPath(); c.arc(200, 220, 14, 0, 7); c.fill(); c.beginPath(); c.arc(300, 300, 10, 0, 7); c.fill();
    c.strokeStyle = "#5af08a"; c.lineWidth = 6; c.beginPath(); for (let x = 480; x < 740; x += 8) { const y = 380 - 40 * Math.sin(x / 30) - (x > 640 ? (x - 640) * 1.8 : 0); x === 480 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.fillStyle = "#e8f0ff"; c.font = "900 40px CizgiFont, Nunito, sans-serif"; c.fillText("GÜNEŞ", 500, 90); c.font = "700 28px CizgiFont, Nunito, sans-serif"; c.fillText("CANLI", 500, 140); c.fillStyle = "#ff3a3a"; c.beginPath(); c.arc(612, 130, 10, 0, 7); c.fill();
  });
}
function makePole(E, x, z) {
  const g = E.group(null, [x, 0, z]), wd = E.mat("#5a3e28", { map: E.T.wood("#5a3e28") });
  E.cyl(0.12, 0.16, 6.2, wd, [0, 0, 0], { parent: g, seg: 10 });
  E.box(0.12, 0.12, 1.5, wd, [0, 5.6, 0], { parent: g });
  for (const dz of [-0.6, 0, 0.6]) E.sphere(0.08, E.mat("#7ab8c8"), [0, 5.82, dz], { parent: g, seg: 8 });
  return g;
}
function makeSat(E) {
  const g = E.group(null, [0, -50, 0]);
  E.box(0.6, 0.6, 0.8, E.mat("#e0b040"), [0, 0, 0], { parent: g, center: true });
  for (const s of [-1, 1]) { E.box(1.3, 0.04, 0.6, E.mat("#2a4aa0"), [s * 1.0, 0, 0], { parent: g, center: true }); E.box(0.3, 0.05, 0.05, E.mat("#aaaaaa"), [s * 0.4, 0, 0], { parent: g, center: true }); }
  E.cone(0.25, 0.3, E.mat("#dddddd"), [0, 0.3, 0], { parent: g, seg: 12 });
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.dirt("#5a5040"), 600, 0.25, [0, -0.03, 0]);
  // aurora perdeleri (gece gökyüzü)
  R.aur = []; for (let i = 0; i < 2; i++) { const m = E.plane(260, 70, E.flat("#ffffff", { map: auroraTex(E), transparent: true, fog: false, side: THREE.DoubleSide }), [-20 + i * 30, 40 + i * 6, -110 - i * 15], { noink: true, noShadow: true }); m.material.depthWrite = false; R.aur.push(m); }
  S.hills({ z: -70, col: "#2a3040", n: 7 });
  // telgraf direkleri (kanca)
  for (let x = -24; x <= 24; x += 12) makePole(E, x, -3);
  const wm = E.mat("#1a1a1a");
  for (const dz of [-0.6, 0, 0.6]) E.cyl(0.015, 0.015, 52, wm, [0, 5.84, -3 + dz], { rot: [0, 0, Math.PI / 2], center: true, seg: 4 });
  S.signpost(-3.5, -1.2, "TELGRAF\nHATTI", { h: 1.6, w: 1.4, bg: "#e8d8b0", size: 110 });
  // sahil
  E.ground(T.sand("#d8c08a"), 40, 0.25, [BX, -0.01, 8]);
  const wt = T.water("#1a3a6a").clone(); wt.needsUpdate = true; wt.repeat.set(20, 10);
  E.plane(160, 70, E.mat("#ffffff", { map: wt }), [BX, -0.02, -47], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (const [dx, dz, s] of [[-3.5, -3, 1], [3.8, -4.5, 1.2], [-6, -9, 0.9]]) S.tree(BX + dx, dz, { type: "palm", s, col: "#2a6a3a" });
  // telgraf ofisi
  S.room({ x: OX, z: -1, w: 7, d: 5, h: 3.6, wall: T.wallpaper("#d8c090", "#c8ac78", "stripe"), floor: T.planks("#6a4a2a"), door: true, window: false });
  E.ground(T.planks("#6a4a2a"), 30, 0.3, [OX, -0.015, 0]);
  S.desk(OX, -1.9, { col: "#5a3a20" });
  const dev = E.group(null, [OX - 0.3, 0.95, -1.75]); R.dev = dev;
  E.box(0.5, 0.08, 0.3, E.mat("#6a3a1a"), [0, 0, 0], { parent: dev });
  for (const dx of [-0.12, 0.0]) E.cyl(0.05, 0.05, 0.16, E.mat("#b87a3a"), [dx, 0.08, -0.05], { parent: dev, seg: 12 });
  R.key = E.box(0.3, 0.025, 0.04, E.mat("#d8a840"), [0.08, 0.16, 0.06], { parent: dev, center: true });
  E.sphere(0.035, E.mat("#2a2a2a"), [0.22, 0.19, 0.06], { parent: dev, seg: 10 });
  R.tape = E.cyl(0.08, 0.08, 0.06, E.mat("#f4ecd8"), [0.35, 0.08, -0.05], { parent: dev, seg: 16, rot: [Math.PI / 2, 0, 0], center: true });
  R.jars = E.group(null, [OX + 0.45, 0.95, -1.75]);
  for (let i = 0; i < 3; i++) { E.cyl(0.075, 0.075, 0.22, E.mat("#9ad0e0", { transparent: true, opacity: 0.75 }), [i * 0.18, 0, 0], { parent: R.jars, seg: 12 }); E.cyl(0.06, 0.06, 0.03, E.mat("#2a2a2a"), [i * 0.18, 0.22, 0], { parent: R.jars, seg: 10 }); }
  E.label(T.sign("PİL", { bg: "#f4e8c8", size: 200 }), 0.3, 0.12, [OX + 0.63, 1.03, -1.62], {});
  R.wire = E.cyl(0.01, 0.01, 0.5, E.mat("#b03a2a"), [OX + 0.12, 1.12, -1.7], { rot: [0, 0, Math.PI / 2], center: true, seg: 4 });
  E.cyl(0.01, 0.01, 2.4, E.mat("#1a1a1a"), [OX - 0.55, 1.0, -3.4], { seg: 4 });
  S.frame(OX - 2, 2.2, -3.45, { kind: "landscape" });
  // bugünkü şehir
  E.ground(T.cobble("#4a4a52"), 40, 0.25, [CX, -0.01, 0]);
  S.row(CX - 18, CX + 18, -12, { seed: 6, walls: ["#5a6a8a", "#6a5a7a", "#4a5a6a", "#7a6a5a"], roofs: ["#2a2a3a", "#3a2a2a"] });
  const pyl = E.group(null, [CX + 1.4, 0, -4]), st = E.mat("#8a909a");
  for (const s of [-1, 1]) { const l = E.box(0.12, 9, 0.12, st, [s * 0.9, 0, 0], { parent: pyl }); l.rotation.z = s * 0.08; }
  for (let i = 0; i < 4; i++) E.box(2.2 - i * 0.3, 0.1, 0.1, st, [0, 2 + i * 2, 0], { parent: pyl });
  E.box(4, 0.12, 0.12, st, [0, 8.2, 0], { parent: pyl });
  for (const dx of [-1.8, 0, 1.8]) E.cyl(0.02, 0.02, 60, E.mat("#1a1a1a"), [CX + 1.4 + dx, 8.0, -4], { rot: [Math.PI / 2, 0, 0], center: true, seg: 4 });
  R.trafo = E.box(1.4, 1.6, 1.0, E.mat("#6a7a6a"), [CX - 1.2, 0, -2.5]);
  E.label(T.sign("⚡ TRAFO", { bg: "#f4d84a", size: 120 }), 0.9, 0.34, [CX - 1.2, 1.05, -1.98], {});
  // kontrol odası
  S.room({ x: MX, z: -1, w: 8, d: 5, h: 3.8, wall: T.wallpaper("#2a3a50", "#324462", "stripe"), floor: T.tiles("#3a4250", "#4a5262", 8), door: false, window: false });
  E.ground(T.tiles("#3a4250", "#4a5262", 8), 30, 0.3, [MX, -0.015, 0]);
  E.box(2.9, 1.95, 0.08, E.mat("#1a1a22"), [MX, 1.0, -3.42]);
  E.plane(2.7, 1.8, E.flat("#ffffff", { map: screenTex(E) }), [MX, 1.97, -3.36], { noShadow: true });
  S.desk(MX - 0.6, -1.6, { col: "#3a3a44" });
  E.box(0.6, 0.4, 0.05, E.mat("#1a1a22"), [MX - 0.9, 0.95, -1.9]);
  // uzay
  const sky = E.flat("#ffffff", { fog: false });
  for (let i = 0; i < 180; i++) { const a = i * 2.399, el = Math.acos(1 - 2 * ((i + 0.5) / 180)), r = 70; const s = E.sphere(0.12 + (i % 3) * 0.05, sky, [Math.sin(el) * Math.cos(a) * r, SY + Math.cos(el) * r, Math.sin(el) * Math.sin(a) * r - 10], { seg: 6 }); s.userData.noink = true; s.castShadow = false; }
  R.sun = E.sphere(4.2, E.flat("#ffffff", { map: sunTex(E), fog: false }), [0, SY + 7.2, -6], { seg: 40 });
  R.flare = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.28, 10, 32, Math.PI), E.flat("#ffd04a", { fog: false })); E.add(R.flare); R.flare.userData.noink = true;
  R.earth = E.sphere(1.3, E.mat("#ffffff", { map: earthTex(E) }), [0, SY - 4.6, 0], { seg: 36 });
  R.ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 8, 28), E.flat("#5aff9a", { fog: false })); R.ring.rotation.x = Math.PI / 2; E.add(R.ring); R.ring.userData.noink = true;
  R.parts = []; for (let i = 0; i < 40; i++) { const p = E.sphere(0.09, E.flat(i % 3 ? "#ffe07a" : "#ff8a3a", { fog: false }), [0, -50, 0], { seg: 6 }); p.userData.noink = true; R.parts.push(p); }
  R.sat = makeSat(E);
  // karakterler
  E.actor("telgrafci", { skin: "#f0c8a0", shirt: "#f4f0e4", jacket: "#3a2a20", pants: "#2a2a30", hair: "part", hairCol: "#4a2a18", moustache: "#4a2a18", seed: 2621 });
  E.actor("ada1", { skin: "#8d5a3b", shirt: "#e8c84a", pants: "#f0ead8", hair: "short", hairCol: "#1a1010", seed: 2622 });
  E.actor("ada2", { skin: "#a8704a", shirt: "#e06a5a", dress: "#e06a5a", hair: "bun", hairCol: "#1a1010", seed: 2623 });
  E.actor("bilimci", { skin: "#f0c8a8", shirt: "#ffffff", pants: "#3a4a6a", hair: "long", hairCol: "#2a1a10", glasses: true, seed: 2624 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { R.aur.forEach((m) => (m.visible = true)); hide(...R.parts, R.sat); R.flare.visible = false; R.ring.visible = false; R.wire.visible = true; R.earth.rotation.set(0, 0, 0); }

const NIGHT = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.9, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.3, top: "#050820", bot: "#3a2a5a", fog: "#1c1c38", fogNear: 70, fogFar: 260, card: "#dcdcff", sat: 1.12, warm: -0.02, con: 1.08, vig: 0.42 });
const SPACE = (X) => ({ ...X.LIGHTS.day, sun: "#fff2d0", sunI: 1.8, az: 0, el: 60, sky: "#8090c0", ground: "#101020", hemiI: 0.5, amb: 0.25, top: "#02030c", bot: "#0a1028", fog: "#02030c", fogNear: 400, fogFar: 600, card: "#ffffff", sat: 1.15, warm: 0.0, con: 1.08, vig: 0.4 });

const HOOK_CAM = { pos: [1.1, 4.4, 0.7], look: [0, 5.5, -3], fov: 52 };
const hookOv = (a = 1) => all(hookQ("1859 GÜNEŞ FIRTINASI", "TELGRAFLARI YAKTI", a, "#ffffff", ACC), line("BUGÜN OLSA?", 570, "#ff7a6a", 92, a));
function sparks(f, FX, k = 1) {
  [[-0.6], [0], [0.6]].forEach(([dz], i) => {
    for (const x of [0, 12, -12]) {
      const u = pm(f * 0.07 + i * 0.31 + x * 0.05);
      if (u < 0.45) FX.push({ kind: "burst", t: 0, pos: [x, 5.86, -3 + dz + 0.05], size: k * (0.35 + 0.25 * Math.sin(u * 7)), opt: { col: i % 2 ? "#fff3a8" : "#9ad8ff" }, rot: f * 0.3 + i });
    }
  });
}
function auroraSway(f) { R.aur.forEach((m, i) => { m.position.x = (-20 + i * 30) + 6 * Math.sin(f / 50 + i); m.material.opacity = 0.75 + 0.25 * Math.sin(f / 13 + i * 2); }); }
function stream(f, f0, from, to, n = 40, spd = 0.03) { // parçacık akışı
  R.parts.forEach((p, i) => { if (i >= n) return; const t = pm((f - f0) * spd + i / n); const sp = (1 - t) * 0.9; put(p, from[0] + (to[0] - from[0]) * t + Math.sin(i * 1.7 + f * 0.1) * sp, from[1] + (to[1] - from[1]) * t + Math.cos(i * 2.3) * sp * 0.4, from[2] + (to[2] - from[2]) * t + Math.cos(i * 1.3 + f * 0.1) * sp, 0, 1); });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = NIGHT(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset(); auroraSway(f);

  switch (sh.name) {
    case "hook": {
      const B = sw(8) - 3; // "telgraf tellerinden" → yakın plan kıvılcım
      if (f < B) {
        sparks(f, FX, 1.7);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [1.0, 4.45, 0.4], look: [0, 5.55, -3], fov: 52 }], { creep: 0 });
        focusPt = [0, 4.5, -3];
        overlay = all(tint("#5aff9a", 0.04), hookOv());
      } else {
        sparks(f, FX, 1.4);
        flash = pm(f * 0.07) < 0.1 ? 0.15 : 0;
        cam = E.camAt(f, [{ f: B, pos: [1.6, 5.2, -0.6], look: [0, 5.8, -3], fov: 50 }, { f: sh.f1, pos: [1.4, 5.3, -1.0], look: [0, 5.85, -3], fov: 50 }]);
        focusPt = [0, 5.8, -3];
        overlay = all(line("TELGRAF TELLERİNDEN", 330, "#ffffff", 100), line("KIVILCIMLAR!", 450, "#ffd04a", 130, X.span(f, sw(10) - 3, sw(10) + 6)), card("1859 · CARRINGTON OLAYI", "Güneş fırtınası Dünya'yı vurdu"));
      }
      break;
    }
    case "flare": {
      light = SPACE(X);
      const B = sw(5) - 3; // "ve elektrik yüklü parçacıklar" → akış
      R.sun.rotation.y = f * 0.004;
      const fl = X.back(X.span(f, sw(3) - 4, sw(3) + 10));
      if (fl > 0.01) { R.flare.visible = true; R.flare.position.set(0.8, SY + 3.2, -3.5); R.flare.rotation.set(0, 0, Math.PI + 0.2); R.flare.scale.setScalar(0.3 + 0.9 * fl); }
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, SY + 2.5, 9], look: [0, SY + 5.5, -6], fov: 50 }, { f: B, pos: [0.5, SY + 2.6, 7.5], look: [0, SY + 5.5, -6], fov: 50 }]);
        flash = 0.5 * (1 - X.span(f, sw(3), sw(3) + 8)) * (f >= sw(3) ? 1 : 0);
        overlay = all(line("GÜNEŞTE", 330, "#ffffff", 120), line("DEV BİR PATLAMA", 450, "#ffb43a", 120, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        stream(f, B, [0, SY + 3.2, -4], [0, SY - 3.4, 0.2], 40, 0.035);
        const hit = f >= sw(9);
        if (hit) { R.ring.visible = true; R.ring.position.set(0, SY - 3.38, 0); R.ring.scale.setScalar(1 + 0.15 * Math.sin(f / 3)); FX.push({ kind: "sparkle", t: f / 30, pos: [0.3, SY - 3.2, 1.4], size: 1.6 }); }
        R.earth.rotation.y = f * 0.01;
        cam = E.camAt(f, [{ f: B, pos: [0.4, SY, 15], look: [0, SY, -1], fov: 50 }, { f: sh.f1, pos: [0.4, SY - 0.5, 13.5], look: [0, SY - 0.5, -1], fov: 50 }]);
        overlay = all(line("ELEKTRİK YÜKLÜ", 330, "#ffffff", 110), line("PARÇACIKLAR → DÜNYA", 450, "#ffd04a", 100, X.span(f, sw(7) - 3, sw(7) + 6)));
      }
      focusPt = [0, SY, 0];
      break;
    }
    case "aurora": {
      A.push({ id: "ada1", pos: [BX - 0.38, 0, 3.5], st: st(2622, { face: "wow", arms: "point", look: 0.3, headTilt: -8 }) });
      A.push({ id: "ada2", pos: [BX + 0.5, 0, 3.3], st: st(2623, { face: "shock", arms: "up", look: -0.3 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.1, 0.8, 6.6], look: [BX, 3.6, -10], fov: 52 }, { f: sh.f1, pos: [BX + 0.1, 0.85, 6.2], look: [BX, 4.0, -10], fov: 52 }]);
      focusPt = [BX, 1.2, 2.9];
      overlay = all(tint("#ff3a6a", 0.05), line("KUTUP IŞIKLARI", 330, "#ffffff", 120), line("KARAYİPLER'DEN BİLE", 450, "#7affb0", 105, X.span(f, sw(2) - 3, sw(2) + 6)), card("KARAYİPLER · TROPİKLER", "Normalde kutuplarda görülür"));
      break;
    }
    case "operator": {
      light = "interior";
      R.aur.forEach((m) => (m.visible = false));
      const Z = sw(3) - 2; // "çarpıldı"
      const zap = f >= Z;
      A.push({ id: "telgrafci", pos: [OX - 0.75, 0, -1.05], st: st(2621, { face: zap ? "shock" : "talk", talk: zap ? 0 : 0.4, arms: zap ? "up" : "holdR", look: 0.4, bob: zap ? 10 * Math.sin(f * 2) : 0 }) });
      R.key.rotation.z = 0.08 * (pm(f * 0.15) < 0.5 ? 1 : 0);
      if (zap) { FX.push({ kind: "burst", t: 0, pos: [OX - 0.25, 1.25, -1.5], size: 0.7 * X.back(X.span(f, Z, Z + 6)), opt: { col: "#9ad8ff" }, rot: f * 0.4 }); FX.push({ kind: "lines", t: 0, pos: [OX - 1.25, 2.0, -1.0], size: 0.6 }); }
      else FX.push({ kind: "sparkle", t: f / 30, pos: [OX - 0.25, 1.2, -1.5], size: 0.5 });
      flash = zap ? 0.45 * (1 - X.span(f, Z, Z + 6)) : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX - 0.1, 1.25, 3.0], look: [OX - 0.3, 1.25, -1.5], fov: 50 }, { f: sh.f1, pos: [OX - 0.1, 1.25, 2.6], look: [OX - 0.3, 1.25, -1.5], fov: 50 }]);
      cam.pos = cam.pos.map((v, i) => v + E.shake(f, Z, 0.06, 10)[i]);
      focusPt = [OX - 0.4, 1.3, -1.3];
      overlay = all(line("TELGRAF OPERATÖRLERİ", 330, "#ffffff", 100), stampTxt("ÇARPILDI!", 470, "#2a7ad0", 120, X.span(f, Z, Z + 8), -0.08));
      break;
    }
    case "battery": {
      light = "interior";
      R.aur.forEach((m) => (m.visible = false));
      const U = sw(2) - 3; // "pil" → kablo çıkarılır
      if (f >= U) R.wire.visible = false;
      A.push({ id: "telgrafci", pos: [OX - 0.75, 0, -1.05], st: st(2621, { face: f >= sw(4) ? "wow" : "think", arms: "holdR", look: 0.5 }) });
      R.key.rotation.z = 0.08 * (pm(f * 0.12) < 0.5 ? 1 : 0);
      R.tape.rotation.z = f * 0.1;
      if (f >= U) FX.push({ kind: "cross", pos: [OX + 0.63, 1.35, -1.5], size: 0.4 * X.back(X.span(f, U, U + 8)) });
      if (f >= sw(4) - 2) FX.push({ kind: "check", pos: [OX - 0.25, 1.45, -1.5], size: 0.4 * X.back(X.span(f, sw(4) - 2, sw(4) + 6)) });
      FX.push({ kind: "sparkle", t: f / 30, pos: [OX - 0.3, 1.18, -1.55], size: 0.35 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX + 0.35, 1.6, 1.4], look: [OX + 0.1, 1.05, -1.7], fov: 50 }, { f: sh.f1, pos: [OX + 0.3, 1.55, 1.15], look: [OX + 0.1, 1.05, -1.7], fov: 50 }]);
      focusPt = [OX + 0.1, 1.05, -1.7];
      overlay = all(line("PİL BAĞLI DEĞİL", 330, "#ffffff", 115), line("HAT YİNE ÇALIŞTI!", 450, "#5ad08a", 110, X.span(f, sw(4) - 3, sw(4) + 6)), card("FIRTINANIN AKIMI", "Akımı fırtına sağladı"));
      break;
    }
    case "today": {
      const B = sw(6) - 3; // "uydular"
      if (f < B) {
        light = NIGHT(X);
        const out = f >= sw(4);
        if (out) FX.push({ kind: "burst", t: 0, pos: [CX - 1.2, 1.9, -1.7], size: 0.9 + 0.3 * Math.sin(f), opt: { col: "#9ad8ff" }, rot: f * 0.3 });
        if (out && pm(f * 0.09) < 0.4) FX.push({ kind: "burst", t: 0, pos: [CX + 1.4, 8.1, -3.6], size: 0.7, opt: { col: "#fff3a8" } });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.6, 2.2, 8.5], look: [CX, 4.2, -5], fov: 52 }, { f: B, pos: [CX + 0.5, 2.2, 7.5], look: [CX, 4.2, -5], fov: 52 }]);
        focusPt = [CX, 2, -3];
        const dark = out ? 0.35 + 0.12 * Math.sin(f * 0.9) : 0;
        overlay = all(tint("#000010", dark), line("BUGÜN OLSA?", 330, "#ffffff", 120), bullets(["ELEKTRİK ŞEBEKELERİ"], 1380, [X.span(f, sw(4) - 3, sw(4) + 5)], "#ffffff", "rgba(14,20,30,.85)", 60));
      } else {
        light = SPACE(X);
        stream(f, B, [-5, SY + 4, -2], [1.2, SY - 1.4, 1.6], 40, 0.05);
        const hit = X.span(f, B + 8, sh.f1);
        put(R.sat, 1.2, SY - 1.4, 1.6, 0.4 + hit * 2.5, 1); R.sat.rotation.z = hit * 1.6;
        R.earth.rotation.y = f * 0.01;
        FX.push({ kind: "burst", t: 0, pos: [1.2, SY - 1.2, 2.3], size: 0.5 + 0.2 * Math.sin(f * 1.3), opt: { col: "#fff3a8" }, rot: f * 0.2 });
        cam = E.camAt(f, [{ f: B, pos: [1.8, SY - 0.6, 7.5], look: [1.0, SY - 1.8, 0], fov: 50 }, { f: sh.f1, pos: [1.7, SY - 0.6, 6.8], look: [1.0, SY - 1.8, 0], fov: 50 }]);
        focusPt = [1.2, SY - 1.4, 1.6];
        overlay = all(line("BUGÜN OLSA?", 330, "#ffffff", 120), bullets(["ELEKTRİK ŞEBEKELERİ", "UYDULAR"], 1380, [1, X.span(f, B, B + 6)], "#ffffff", "rgba(14,20,30,.85)", 60), line("ZARAR GÖREBİLİRDİ", 460, "#ff6a5a", 100, X.span(f, sw(7) - 3, sw(7) + 6)));
      }
      break;
    }
    case "watch": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = "interior"; R.aur.forEach((m) => (m.visible = false));
        A.push({ id: "bilimci", pos: [MX + 0.75, 0, -1.2], st: st(2624, { face: "think", arms: "point", look: -0.6 }), flip: true });
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.3, 1.35, 3.6], look: [MX, 1.75, -3], fov: 50 }, { f: LOOP, pos: [MX + 0.3, 1.35, 3.0], look: [MX, 1.75, -3], fov: 50 }]);
        focusPt = [MX, 1.8, -2];
        overlay = all(line("GÜNEŞ SÜREKLİ", 330, "#ffffff", 120), line("İZLENİYOR", 450, "#ffb43a", 130, X.span(f, sw(6) - 3, sw(6) + 6)), card("UZAY HAVA DURUMU", "NASA · NOAA nöbette"));
      } else {
        sparks(f, FX, 1.7);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 4.5, -3];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), tint("#5aff9a", 0.04 * back), hookOv(back));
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
