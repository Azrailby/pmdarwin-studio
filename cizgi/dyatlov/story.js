// Dyatlov Geçidi — PMDARWIN. Hassas: bedenler gösterilmez; saygılı, gizemli ton.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "map", "camp", "rescue", "cut", "shoeless", "rumors", "study", "end"];
const INKC = "#0a1424", ACC = "#dff0ff", CARDBG = "rgba(10,20,36,.88)", SUBC = "#cfe4ff";
const MX = 100, SX = 200;
let R = {}, SNOWN = null;

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function makeTent(E) {
  const g = E.group(null, [0, 0, 0]); const sh = new E.THREE.Shape(); sh.moveTo(-0.9, 0); sh.lineTo(0.9, 0); sh.lineTo(0, 1.2); sh.lineTo(-0.9, 0);
  const geo = new E.THREE.ExtrudeGeometry(sh, { depth: 3.6, bevelEnabled: false }); geo.translate(0, 0, -1.8);
  const m = new E.THREE.Mesh(geo, [E.mat("#8a7a5a"), E.mat("#d8c8a0")]); m.rotation.y = Math.PI / 2; E.add(m, g);
  const ridge = E.cyl(0.035, 0.035, 3.9, E.mat("#4a3a2a"), [0, 1.22, 0], { parent: g, seg: 6, center: true }); ridge.rotation.z = Math.PI / 2;
  for (const sx of [-1.95, 1.95]) E.cyl(0.03, 0.03, 1.3, E.mat("#4a3a2a"), [sx, 0, 0], { parent: g, seg: 6 });
  // içeriden yırtık (kamera tarafındaki eğik yüzde)
  const rip = E.box(2.2, 0.08, 0.02, E.mat("#0a0a14"), [0.1, 0.62, 0.46], { parent: g, center: true }); rip.rotation.x = -0.92;
  const flap = E.box(2.0, 0.25, 0.02, E.mat("#b8a880"), [0.1, 0.5, 0.62], { parent: g, center: true }); flap.rotation.x = -0.4;
  return g;
}

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  SNOWN = { ...L.night, sunI: 1.1, hemiI: 1.3, amb: 0.45, sky: "#8aa8e0", ground: "#5a6a8a", top: "#0a1430", bot: "#3a5080", fog: "#2a3a60", fogNear: 10, fogFar: 60, sat: 0.95 };
  const snow = E.mat("#eef4fc");
  E.plane(400, 400, snow, [0, 0, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  S.mountains({ z: -90, col: "#8a9ab8" });
  // ---- yamaç + çadır (x=0) ----
  R.tent = makeTent(E); R.tent.position.set(0, 0, -1.5);
  R.prints = []; for (let i = 0; i < 16; i++) { const p = E.sphere(0.08, E.mat("#9aaac8"), [0.4 * Math.sin(i * 0.4) + (i % 2 ? 0.12 : -0.12), 0.01, -0.6 + i * 0.55], { seg: 8 }); p.scale.set(0.8, 0.1, 1.5); R.prints.push(p); }
  R.lamp = E.sphere(0.08, E.mat("#ffe08a", { emissive: "#ffb040", glow: 3 }), [-1.4, 0.35, -0.8], { seg: 10 }); E.cyl(0.06, 0.07, 0.2, E.mat("#3a2a1a"), [-1.4, 0.15, -0.8], { seg: 8 });
  const pl = new E.THREE.PointLight(0xffc070, 4, 6, 2); pl.position.set(-1.3, 0.6, -0.5); E.scene.add(pl);
  R.boots = []; for (let i = 0; i < 4; i++) R.boots.push(E.box(0.14, 0.18, 0.3, E.mat("#3a2a1a"), [-0.9 + i * 0.32, 0, 0.0 + (i % 2) * 0.15]));
  R.flakes = []; for (let i = 0; i < 40; i++) { const fl = E.sphere(0.025, E.flat("#ffffff"), [0, -50, 0], { seg: 6 }); fl.userData.noink = true; R.flakes.push(fl); }
  for (let i = 0; i < 6; i++) S.tree(-8 + i * 3.3, -9 - (i % 2) * 3, { type: "pine", s: 1.2, col: "#2a4a4a" });
  // ---- harita (x=MX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#2a4a7a"; g.fillRect(0, 0, w, h); g.fillStyle = "#d8d0b8"; g.strokeStyle = INKC; g.lineWidth = 8;
    g.beginPath(); [[0, 260], [220, 200], [520, 180], [820, 160], [1024, 200], [1024, 760], [700, 800], [380, 820], [120, 780], [0, 700]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "#8a6a4a"; g.lineWidth = 22; g.beginPath(); g.moveTo(420, 220); g.lineTo(400, 400); g.lineTo(430, 560); g.lineTo(410, 760); g.stroke();
    g.fillStyle = INKC; g.font = "900 70px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.fillText("RUSYA", 640, 420); g.font = "900 40px CizgiFont, Nunito, sans-serif"; g.fillText("URAL DAĞLARI", 610, 640);
  }) }), [MX, 3, -2], { noShadow: true });
  R.dot = E.sphere(0.12, E.mat("#ff5a4a", { emissive: "#ff2a1a", glow: 1.5 }), [MX - 0.62, 4.6, -1.9], { seg: 12 });
  // ---- bilimsel kesit (x=SX) ----
  E.box(8, 6, 0.2, E.mat("#1a2a44"), [SX, 0, -1.5]);
  const slope = E.box(6, 0.4, 0.4, E.mat("#eef4fc"), [SX, 2.0, -1.2], { center: true }); slope.rotation.z = -0.4;
  const mass = E.box(7, 3, 0.3, E.mat("#b8c8de"), [SX - 0.66, 0.43, -1.32], { center: true }); mass.rotation.z = -0.4;
  for (let i = 0; i < 40; i++) { const st = E.sphere(0.025 + (i % 3) * 0.01, E.flat("#ffffff"), [SX - 3.5 + (i * 1.37) % 7, 2.6 + (i * 0.73) % 2.9, -1.38], { seg: 6 }); st.userData.noink = true; }
  const t2 = makeTent(E); t2.scale.setScalar(0.35); t2.position.set(SX + 0.2, 2.1, -1.1); t2.rotation.y = 0;
  R.slab = E.box(0.9, 0.18, 0.42, E.mat("#ffffff", { emissive: "#cfe0ff", glow: 0.3 }), [SX - 1.6, 2.9, -1.1], { center: true }); R.slab.rotation.z = -0.4;
  // ---- karakterler ----
  const cl = (i) => ({ skin: ["#f6dcc0", "#f0d0b0", "#e9c3a0"][i % 3], shirt: ["#5a6a8a", "#8a4a3a", "#4a6a4a", "#6a5a8a"][i % 4], jacket: ["#3a4a6a", "#6a3a2a", "#3a5a3a", "#4a3a6a"][i % 4], pants: "#2a2a3a", hat: "beret", hatCol: ["#c84a3a", "#3a6ac8", "#e8c45a"][i % 3], hair: "short", hairCol: "#3a2a20", seed: 20 + i * 5 });
  for (let i = 0; i < 9; i++) E.actor("c" + i, cl(i));
  for (let i = 0; i < 3; i++) E.actor("r" + i, { ...cl(i + 3), jacket: "#6a6a5a", hat: "cap", hatCol: "#5a5a4a", moustache: "#3a2a20", seed: 70 + i });
}

const thermo = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(900 * k, 440 * k);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(-30 * k, -200 * k, 60 * k, 240 * k, 30 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 60 * k, 50 * k, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#3a8ad0"; g.beginPath(); g.arc(0, 60 * k, 36 * k, 0, 7); g.fill(); g.fillRect(-14 * k, -40 * k, 28 * k, 100 * k);
  g.font = `900 ${64 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 12 * k; g.strokeText("-30°C", 0, 180 * k); g.fillStyle = "#bfe4ff"; g.fillText("-30°C", 0, 180 * k); g.restore(); };
const candles = (f, f0) => (g, w) => { const k = w / 1080; g.save();
  for (let i = 0; i < 9; i++) { const x = (180 + i * 90) * k, y = 1100 * k, o = 1 - Math.min(1, Math.max(0, (f - f0 - i * 4) / 10));
    g.fillStyle = "#f4ead0"; g.fillRect(x - 14 * k, y, 28 * k, 70 * k); if (o > 0.02) { g.globalAlpha = o; g.fillStyle = "#ffc84a"; g.beginPath(); g.ellipse(x, y - 16 * k, 11 * k, 20 * k, 0, 0, 7); g.fill(); g.globalAlpha = 1; } }
  g.restore(); };
const rumors = (f, f0) => (g, w) => { const k = w / 1080; g.save();
  const items = [[300, 620, "ufo"], [780, 560, "yeti"], [540, 900, "rocket"]];
  items.forEach(([x, y, kind], i) => { const a = Math.min(1, Math.max(0, (f - f0 - i * 10) / 8)); if (a <= 0) return; const blur = 0.6 + 0.4 * Math.sin(f / 6 + i);
    g.globalAlpha = a * blur; g.fillStyle = "rgba(255,255,255,.9)"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.ellipse(x * k, y * k, 150 * k, 110 * k, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#3a4a6a"; g.save(); g.translate(x * k, y * k);
    if (kind === "ufo") { g.beginPath(); g.ellipse(0, 10 * k, 90 * k, 26 * k, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, -10 * k, 40 * k, 30 * k, 0, Math.PI, 0); g.fill(); }
    else if (kind === "yeti") { g.beginPath(); g.ellipse(0, 20 * k, 45 * k, 60 * k, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -55 * k, 28 * k, 0, 7); g.fill(); }
    else { g.beginPath(); g.moveTo(0, -80 * k); g.lineTo(25 * k, -30 * k); g.lineTo(25 * k, 50 * k); g.lineTo(-25 * k, 50 * k); g.lineTo(-25 * k, -30 * k); g.closePath(); g.fill(); g.fillStyle = "#ff8a3a"; g.beginPath(); g.moveTo(-18 * k, 52 * k); g.lineTo(0, 95 * k); g.lineTo(18 * k, 52 * k); g.fill(); }
    g.restore(); g.fillStyle = "#e8c84a"; g.font = `900 ${70 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.fillText("?", (x + 120) * k, (y - 70) * k); });
  g.restore(); };
const ripArrow = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = "#ff5a4a"; g.fillStyle = "#ff5a4a"; g.lineWidth = 18 * k; g.lineCap = "round";
  g.beginPath(); g.moveTo(540 * k, 760 * k); g.lineTo(540 * k, 1000 * k); g.stroke(); g.beginPath(); g.moveTo(490 * k, 970 * k); g.lineTo(540 * k, 1050 * k); g.lineTo(590 * k, 970 * k); g.fill();
  g.font = `900 ${58 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 10 * k; g.strokeStyle = INKC; g.strokeText("İÇERİDEN", 540 * k, 700 * k); g.fillText("İÇERİDEN", 540 * k, 700 * k); g.restore(); };

function snowfall(f, cx, cz) { R.flakes.forEach((fl, i) => { const q = ((f * 0.015 + i * 0.113) % 1); fl.visible = true; fl.position.set(cx - 2 + (i * 0.37) % 4 + 0.3 * Math.sin(f / 20 + i), 3.2 - q * 3.2, cz + 1 - (i % 5) * 0.8); }); }
function reset() { hide(R.flakes); R.prints.forEach((p) => (p.visible = true)); R.boots.forEach((b) => (b.visible = false)); R.slab.position.set(SX - 1.6, 2.9, -1.1); }

const HOOK_CAM = { pos: [2.6, 2.4, 5.2], look: [0.4, 0.6, -1.4], fov: 46 };
function hookScene(E, lf) { snowfall(lf, 0, 0); R.lamp.scale.setScalar(1 + 0.1 * Math.sin(lf / 5)); }

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = SNOWN, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [2.4, 2.3, 4.7], look: [0.4, 0.6, -1.4], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -1];
      overlay = all(tint("#0a1430", 0.12), line("9 KİŞİ", 330, ACC, 170));
      break;
    }
    case "map": {
      R.dot.scale.setScalar(1 + 0.4 * Math.abs(Math.sin(f / 6)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.1, 3, 5.0], look: [MX + 0.1, 3, -2], fov: 46 }, { f: sh.f1, pos: [MX + 0.1, 3.2, 4.5], look: [MX + 0.1, 3.2, -2], fov: 46 }]);
      light = "day"; focusPt = [MX, 0, -2];
      overlay = all(line("ŞUBAT 1959", 330, ACC, 140, X.span(f, sh.f0, sh.f0 + 8)), card("Ural Dağları", "9 deneyimli dağcı"));
      break;
    }
    case "camp": {
      snowfall(f, 0, 0);
      R.prints.forEach((p) => (p.visible = false));
      for (let i = 0; i < 9; i++) A.push({ id: "c" + i, pos: [-2.2 + (i % 5) * 1.1, 0, -0.2 - Math.floor(i / 5) * 2.8], st: st(20 + i * 5, { face: i % 3 ? "determined" : "happy", arms: i % 2 ? "reach" : "hold", legs: "stand" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 2.2, 5.5], look: [0, 1.0, -1.5], fov: 50 }, { f: sh.f1, pos: [0.2, 2.0, 4.8], look: [0, 1.0, -1.5], fov: 50 }]);
      light = ["day", SNOWN, 0.5]; focusPt = [0, 0, -1];
      overlay = all(thermo(X.span(f, sw(1) - 4, sw(1) + 4)), card("Kamp kuruldu", "eksi otuz derece")); // "eksi"
      break;
    }
    case "rescue": {
      const p = X.span(f, sh.f0, sh.f1);
      for (let i = 0; i < 3; i++) A.push({ id: "r" + i, pos: [-2.6 + i * 0.7 + 1.2 * p, 0, 2.0 - i * 0.6 - 1.0 * p], st: st(70 + i, { face: "determined", arms: "point", legs: "walk", phase: f / 20 + i }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 2.0, 5.4], look: [-0.6, 0.8, -0.8], fov: 50 }, { f: sh.f1, pos: [0.8, 1.9, 4.9], look: [-0.55, 0.8, -0.8], fov: 50 }]);
      light = "day"; focusPt = [0, 0, -0.5];
      overlay = card("Haftalar sonra", "kurtarıcılar çadırı buldu");
      break;
    }
    case "cut": {
      snowfall(f, 0, 0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.4, 1.6], look: [0.1, 0.6, -1.0], fov: 44 }, { f: sh.f1, pos: [0.8, 1.3, 1.3], look: [0.1, 0.6, -1.0], fov: 44 }]);
      light = "day"; focusPt = [0, 0, -1];
      overlay = ripArrow(X.span(f, sh.f0 + 2, sh.f0 + 10));
      break;
    }
    case "shoeless": {
      R.boots.forEach((b) => (b.visible = true));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.5, 3.4], look: [-0.2, 0.3, -0.4], fov: 46 }, { f: sh.f1, pos: [0.0, 1.4, 3.0], look: [-0.2, 0.3, -0.4], fov: 46 }]);
      light = ["day", SNOWN, 0.6]; focusPt = [0, 0, -0.4];
      overlay = all(line("AYAKKABISIZ", 330, ACC, 130, X.span(f, sw(2) - 4, sw(2) + 4)), candles(f, sw(4))); // "hiçbiri"
      break;
    }
    case "rumors": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.6, 2.4, 5.4], look: [0.0, 0.8, -1.2], fov: 48 }, { f: sh.f1, pos: [2.4, 2.3, 4.9], look: [0.0, 0.8, -1.2], fov: 48 }]);
      focusPt = [0, 0, -1];
      overlay = all(tint("#0a1430", 0.3), rumors(f, sh.f0), line("SÖYLENTİLER", 330, ACC, 130, X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "study": {
      const sl = X.smooth(X.span(f, sw(10), sw(12) + 6)); // "kar kütlesinin kaymış"
      R.slab.position.set(SX - 1.6 + 1.6 * sl, 2.9 - 0.65 * sl, -1.1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX - 0.2, 2.1, 3.9], look: [SX - 0.2, 1.9, -1.2], fov: 46 }, { f: sh.f1, pos: [SX - 0.1, 2.1, 3.4], look: [SX - 0.1, 1.9, -1.2], fov: 46 }]);
      light = "day"; focusPt = [SX, 0, -1.2];
      if (sl > 0.95) FX.push({ kind: "exclaim", pos: [SX + 0.8, 3.0, -0.9], size: 0.4 });
      overlay = all(line("2021", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8)), card("Küçük bir kar levhası", "Gaume & Puzrin, 2021 — olası açıklama"));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      hookScene(E, f - (END - 1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.8, 2.8, 6.0], look: [0.0, 1.0, -1.2], fov: 48 }, { f: LOOP, pos: [2.6, 2.5, 5.6], look: [0.4, 0.7, -1.4], fov: 47 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
      focusPt = [0, 0, -1];
      overlay = all(tint("#0a1430", 0.12), line("?", 600, ACC, 300, 1 - back), line("GİZEM SÜRÜYOR", 330, ACC, 120, X.span(f, sh.f0, sh.f0 + 8) * (1 - back)), line("9 KİŞİ", 330, ACC, 170, back));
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
