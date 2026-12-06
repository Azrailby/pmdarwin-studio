// Ténéré Ağacı — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica; Nijer Ulusal Müzesi.
// Kaza sembolik: kimse yaralanmaz, şoför kabinde görünmez. Marka/logo yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "name", "caravan", "roots", "storms", "truck", "irony", "statue"];
const INKC = "#1a120a", ACC = "#ffb03a", CARDBG = "rgba(30,20,10,.88)", SUBC = "#f6e8d0";
const TX = 0, TZ = -10;   // ağaç
const LX = 60;            // kök kesiti panosu
let R = {};

function makeAcacia(E) {
  const g = E.group(null, [TX, 0, TZ]), bark = E.mat("#6a4a2a"), leaf = [E.mat("#5a8a3a"), E.mat("#4a7a32"), E.mat("#6a9a42")];
  const t1 = E.cyl(0.18, 0.28, 3.2, bark, [0, 0, 0], { parent: g, seg: 8 }); t1.rotation.z = 0.12;
  const b1 = E.cyl(0.1, 0.14, 1.8, bark, [-0.3, 2.6, 0], { parent: g, seg: 7 }); b1.rotation.z = 0.6;
  const b2 = E.cyl(0.1, 0.14, 1.7, bark, [0.0, 2.7, 0], { parent: g, seg: 7 }); b2.rotation.z = -0.55;
  [[-1.2, 3.9, 0, 1.6], [0.9, 4.0, 0.2, 1.5], [-0.1, 4.3, -0.3, 1.4], [0.1, 3.9, 0.6, 1.2]].forEach(([x, y, z, r], i) => { E.sphere(r, leaf[i % 3], [x, y, z], { parent: g, seg: 16, scale: [1, 0.32, 0.9] }); });
  return g;
}
function makeCamel(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#c89a5a");
  E.sphere(0.55, m, [0, 1.5, 0], { parent: g, seg: 14, scale: [1.4, 0.75, 0.8] }); E.sphere(0.32, m, [0, 1.95, 0], { parent: g, seg: 12 });
  const n = E.cyl(0.12, 0.16, 0.9, m, [0.75, 1.55, 0], { parent: g, seg: 8 }); n.rotation.z = -0.7;
  E.sphere(0.2, m, [1.15, 2.3, 0], { parent: g, seg: 12, scale: [1.4, 0.8, 0.8] });
  g.userData.legs = [];
  for (const [x, z] of [[-0.5, -0.25], [-0.5, 0.25], [0.5, -0.25], [0.5, 0.25]]) { const l = E.group(g, [x, 1.35, z]); E.cyl(0.07, 0.06, 1.35, m, [0, -1.35, 0], { parent: l, seg: 6 }); g.userData.legs.push(l); }
  E.box(0.6, 0.12, 0.9, E.mat("#b83a2a"), [-0.1, 2.08, 0], { parent: g });
  return g;
}
function makeTruck(E) {
  const g = E.group(null, [0, -50, 0]), cab = E.mat("#3a6a9a"), dark = E.mat("#222428");
  E.box(1.5, 1.4, 2.0, cab, [1.6, 0.7, 0], { parent: g }); E.box(1.0, 0.8, 1.9, cab, [2.75, 0.7, 0], { parent: g });
  E.box(1.45, 0.6, 1.9, E.mat("#a8d0e8", { transparent: true, opacity: 0.8 }), [1.62, 1.45, 0], { parent: g });
  E.box(3.4, 0.5, 2.1, E.mat("#8a6a4a", { map: E.T.planks("#8a6a4a") }), [-0.9, 0.7, 0], { parent: g });
  E.box(3.4, 0.8, 0.08, E.mat("#7a5a3a"), [-0.9, 1.2, 1.02], { parent: g }); E.box(3.4, 0.8, 0.08, E.mat("#7a5a3a"), [-0.9, 1.2, -1.02], { parent: g });
  g.userData.wheels = [];
  for (const [x, z] of [[2.4, 1.05], [2.4, -1.05], [-1.6, 1.05], [-1.6, -1.05], [-0.4, 1.05], [-0.4, -1.05]]) g.userData.wheels.push(E.cyl(0.45, 0.45, 0.3, dark, [x, 0.45, z], { parent: g, seg: 14, rot: [Math.PI / 2, 0, 0], center: true }));
  E.box(0.08, 0.25, 0.3, E.mat("#ffe8a0", { emissive: "#ffd060", glow: 0.6 }), [3.26, 0.75, 0.65], { parent: g }); E.box(0.08, 0.25, 0.3, E.mat("#ffe8a0", { emissive: "#ffd060", glow: 0.6 }), [3.26, 0.75, -0.65], { parent: g });
  return g;
}
function makeSculpture(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#9aa0a8");
  E.cyl(0.08, 0.1, 3.0, m, [0, 0, 0], { parent: g, seg: 8 });
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const p = E.cyl(0.035, 0.04, 1.7, m, [0, 2.8, 0], { parent: g, seg: 6 }); p.rotation.set(Math.sin(a) * 0.8, 0, Math.cos(a) * 0.8); }
  E.cyl(0.6, 0.7, 0.25, E.mat("#8a7a6a"), [0, 0, 0], { parent: g, seg: 16 });
  return g;
}
// kök kesiti (canvas): p = köklerin inişi (0..1)
function drawRoots(c, w, h, p) {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.18); sky.addColorStop(0, "#9ad0f0"); sky.addColorStop(1, "#f0d8a0"); c.fillStyle = sky; c.fillRect(0, 0, w, h * 0.18);
  [["#e8c88a", 0.18, 0.4], ["#d8b070", 0.4, 0.62], ["#b88a50", 0.62, 0.84], ["#3a7ac8", 0.84, 1]].forEach(([col, a, b]) => { c.fillStyle = col; c.fillRect(0, h * a, w, h * (b - a)); });
  c.fillStyle = "rgba(255,255,255,.3)"; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(w * (0.15 + i * 0.15), h * 0.92, 40, 10, 0, 0, 7); c.fill(); }
  // ağaç
  c.fillStyle = "#6a4a2a"; c.fillRect(w / 2 - 14, h * 0.07, 28, h * 0.11); c.fillStyle = "#5a8a3a"; c.beginPath(); c.ellipse(w / 2, h * 0.07, 150, 34, 0, 0, 7); c.fill();
  // kökler
  c.strokeStyle = "#5a3a1a"; c.lineCap = "round";
  const roots = [[0, 1], [-0.2, 0.75], [0.25, 0.7], [-0.4, 0.45], [0.42, 0.4], [-0.08, 0.92], [0.12, 0.85]];
  roots.forEach(([dx, len], i) => { const L = Math.max(0, Math.min(1, p * 1.1 - i * 0.02)) * len; c.lineWidth = i === 0 ? 16 : 9; c.beginPath(); c.moveTo(w / 2, h * 0.18);
    for (let k = 1; k <= 20; k++) { const t = k / 20 * L; c.lineTo(w / 2 + dx * w * 0.5 * t + Math.sin(t * 14 + i) * 12, h * 0.18 + t * h * 0.68); } c.stroke(); });
  // cetvel
  c.fillStyle = "#fff"; c.fillRect(w * 0.8, h * 0.18, 10, h * 0.68 * Math.min(1, p)); c.font = "900 44px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.lineWidth = 8; c.strokeStyle = INKC;
  if (p > 0.6) { c.strokeText("30+ m", w * 0.8, h * 0.88); c.fillText("30+ m", w * 0.8, h * 0.88); }
  if (p > 0.95) { c.fillStyle = "#fff"; c.strokeText("SU", w / 2, h * 0.95); c.fillText("SU", w / 2, h * 0.95); }
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#e8c890"), 600, 0.25, [0, -0.02, 0]);
  const dune = E.mat("#e0bc80", { map: T.sand("#e0bc80") });
  let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 40 + r() * 140; const m = E.sphere(14 + r() * 18, dune, [Math.cos(a) * d, -9, TZ + Math.sin(a) * d], { seg: 18 }); m.scale.y = 0.35; m.castShadow = false; }
  S.clouds({ n: 3, y: 60, z: -180 });
  R.tree = makeAcacia(E); R.treeAlive = R.tree;
  R.camels = [0, 1, 2].map(() => makeCamel(E));
  R.truck = makeTruck(E);
  R.statue = makeSculpture(E);
  R.sand = []; for (let i = 0; i < 90; i++) R.sand.push(E.sphere(0.04 + (i % 3) * 0.02, E.mat("#e8c080"), [0, -50, 0], { seg: 5 }));
  S.signpost(TX - 1.9, TZ - 0.6, "TÉNÉRÉ", {});
  // kök panosu (LX)
  R.rootTex = canvasTex(E, 600, 1050, (c, w, h) => drawRoots(c, w, h, 0));
  R.rootPanel = E.plane(4.6, 8.0, E.flat("#ffffff", { map: R.rootTex, fog: false }), [LX, 4.0, -20], { noShadow: true }); R.rootPanel.userData.noink = true;
  E.box(4.9, 8.3, 0.2, E.mat("#4a3a2a"), [LX, -0.15, -20.12]);
  E.actor("rehber", { skin: "#a8704a", shirt: "#2a4a9a", pants: "#2a4a9a", hair: "short", hairCol: "#1a1010", hat: "turban", hatCol: "#3a5aaa", seed: 1271 });
}

const pm = (x) => ((x % 1) + 1) % 1;
let rootKey = "";
function setRoots(p) { const k = p.toFixed(3); if (k === rootKey) return; rootKey = k; const c = R.rootTex.userData.c; drawRoots(c.getContext("2d"), c.width, c.height, p); R.rootTex.needsUpdate = true; }
function reset() { hide(R.truck, R.statue, ...R.camels, ...R.sand); R.tree.visible = true; R.tree.rotation.set(0, 0, 0); R.tree.position.set(TX, 0, TZ); }
function truckAt(x, z, yaw, f, roll = true) { put(R.truck, x, 0, z, yaw, 1); if (roll) R.truck.userData.wheels.forEach((w) => (w.rotation.y = f * 0.3)); }
function camel(i, x, z, f) { const c = R.camels[i]; put(c, x, 0, z, 0, 1); c.userData.legs.forEach((l, j) => (l.rotation.z = 0.35 * Math.sin(f / 7 + j * Math.PI / 2 + i))); }

// kanca: çölün ortasında tek ağaç, uzaktan bir kamyon yaklaşıyor
const HOOK_CAM = { pos: [TX + 9, 3.2, TZ + 16], look: [TX, 2.6, TZ], fov: 50 };
function hookScene(lf) { truckAt(TX - 7.5 + 0.49 * 0.07 * lf, TZ - 20 + 0.87 * 0.07 * lf, -1.06, lf); }
const hookOv = (a = 1) => all(hookQ("400 KM'DE TEK AĞAÇ", "VE BİRİ ONA ÇARPTI", a, "#ffffff", ACC), card("SAHRA ÇÖLÜ · NİJER", "Ténéré bölgesi", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "golden", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = sw(2) - 3; // "dört yüz kilometre" → kamera yükselir
      hookScene(f);
      if (f < B) { cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [TX + 8, 3.0, TZ + 13], look: [TX, 2.6, TZ], fov: 50 }], { creep: 0 }); overlay = hookOv(); }
      else {
        const t = X.smooth(X.span(f, B, sh.f1));
        cam = E.camAt(f, [{ f: B, pos: [TX + 6, 12, TZ + 14], look: [TX, 0, TZ], fov: 54 }, { f: sh.f1, pos: [TX + 6, 70, TZ + 40], look: [TX, 0, TZ], fov: 54 }], { creep: 0 });
        const ring = (g, w, h) => { const k = w / 1080, a = X.span(f, B, B + 10); g.save(); g.globalAlpha = a; g.setLineDash([24 * k, 16 * k]); g.lineWidth = 8 * k; g.strokeStyle = "#ffffff"; g.beginPath(); g.ellipse(w / 2, h * 0.52, (120 + 300 * t) * k, (80 + 200 * t) * k, 0, 0, 7); g.stroke(); g.restore(); };
        overlay = all(ring, line("SAHRA'NIN ORTASINDA", 330, "#ffffff", 105), line("400 KM BOYUNCA TEK AĞAÇ", 450, ACC, 95, X.span(f, sw(6) - 3, sw(6) + 6)));
      }
      focusPt = [TX, 2.6, TZ];
      break;
    }
    case "name": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 3.2, 1.8, TZ + 5.5], look: [TX + 0.6, 2.2, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 2.9, 1.9, TZ + 5.0], look: [TX + 0.6, 2.3, TZ], fov: 50 }]);
      focusPt = [TX, 2, TZ];
      overlay = all(line("ADI", 330, "#ffffff", 120), stampTxt("TÉNÉRÉ AĞACI", 460, "#2a8a4a", 120, X.span(f, sw(1) - 2, sw(1) + 6), -0.05));
      break;
    }
    case "caravan": {
      const B = sw(5) + 20; // sessizlik → kervanın gözünden ağaç
      const walk = (f - sh.f0) / 30;
      for (let i = 0; i < 3; i++) camel(i, TX - 22 + walk * 1.1 - i * 3.2, TZ + 6 + i * 0.4, f);
      A.push({ id: "rehber", pos: [TX - 19.5 + walk * 1.1, 0, TZ + 6.8], st: { ...st(1271, { face: "smile", arms: f < B ? "hang" : "point", look: 0.4 }), legs: "walk", phase: f / 15 } });
      if (f < B) cam = E.camAt(f, [{ f: sh.f0, pos: [TX - 21, 2.5, TZ + 22], look: [TX - 22, 1.9, TZ + 6], fov: 50 }, { f: B, pos: [TX - 19, 2.5, TZ + 21], look: [TX - 20, 1.9, TZ + 6], fov: 50 }]);
      else cam = E.camAt(f, [{ f: B, pos: [TX - 16, 2.6, TZ + 8], look: [TX, 2.6, TZ], fov: 46 }, { f: sh.f1, pos: [TX - 15, 2.6, TZ + 7.8], look: [TX, 2.6, TZ], fov: 46 }]);
      focusPt = f < B ? [TX - 21, 1.8, TZ + 6] : [TX, 2.5, TZ];
      const pin = (g, w, h) => { if (f < B) return; const k = w / 1080, a = X.back(X.span(f, B, B + 10)), y = h * 0.47 - 40 * k * (1 - a); g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = "#e03a3a"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(w / 2, y - 80 * k, 46 * k, Math.PI, 0); g.lineTo(w / 2, y); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, y - 82 * k, 18 * k, 0, 7); g.fill(); g.restore(); };
      overlay = all(line("KERVANLARA", 330, "#ffffff", 120), line("YOL GÖSTEREN TEK İŞARET", 450, ACC, 95, X.span(f, sw(3) - 3, sw(3) + 6)), pin);
      break;
    }
    case "roots": {
      setRoots(X.smooth(X.span(f, sh.f0 + 4, sw(8))));
      const t = X.smooth(X.span(f, sh.f0, sh.f1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 5.8, -11.5], look: [LX, 5.6, -20], fov: 46 }, { f: sh.f1, pos: [LX, 3.6, -11.0], look: [LX, 3.4, -20], fov: 46 }], { creep: 0.02 });
      focusPt = [LX, 4, -20];
      overlay = all(line("KÖKLERİ 30 METREDEN", 330, "#ffffff", 100), line("DERİNE İNİP SUYA ULAŞTI", 450, "#5ab0ff", 95, X.span(f, sw(7) - 3, sw(7) + 6)));
      break;
    }
    case "storms": {
      R.sand.forEach((p, i) => { const u = pm(f * 0.03 + i * 0.111); put(p, TX - 12 + u * 24, 0.3 + ((i * 37) % 50) / 10, TZ + 2 - ((i * 13) % 40) / 10, 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 4, 2.0, TZ + 9], look: [TX, 2.6, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 3.5, 2.0, TZ + 8], look: [TX, 2.6, TZ], fov: 50 }]);
      focusPt = [TX, 2.5, TZ];
      R.tree.rotation.z = 0.02 * Math.sin(f / 4);
      const yrs = (g, w) => { const k = w / 1080, n = Math.min(5, Math.floor(X.span(f, sh.f0, sh.f1 - 10) * 6)); g.save(); for (let i = 0; i < 5; i++) { g.globalAlpha = i < n ? 1 : 0.2; g.fillStyle = "#fff"; g.font = FONT(900, 60 * k); g.textAlign = "center"; g.fillText("⌛", (220 + i * 160) * k, 1500 * k); } g.restore(); };
      overlay = all(tint("#c88a3a", 0.28), line("YÜZYILLARCA", 330, "#ffffff", 125), line("KUM FIRTINALARINA DAYANDI", 450, ACC, 92, X.span(f, sw(1) - 3, sw(1) + 6)), yrs);
      break;
    }
    case "truck": {
      const H = WF(E, 41); // "çarptı"
      const t = X.span(f, sh.f0, H);
      if (f < H) truckAt(TX + 22 - 17.6 * t, TZ + 0.2, Math.PI, f);
      else { const k = X.span(f, H, H + 20); truckAt(TX + 4.4 + 0.3 * k, TZ + 0.2, Math.PI, f, false); R.tree.rotation.z = 1.35 * X.easeIn(X.span(f, H + 2, WF(E, 43) + 8)); R.tree.position.set(TX - 0.15 * R.tree.rotation.z, 0, TZ); FX.push({ kind: "dust", pos: [TX + 1, 0.8, TZ + 1], size: 3 * X.span(f, H, H + 8), t: X.span(f, H, H + 30) }); }
      const sk = f >= H ? E.shake(f, H, 0.25, 12) : [0, 0, 0];
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 4 + sk[0], 2.2 + sk[1], TZ + 12], look: [TX + 5, 1.8, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 2 + sk[0], 2.4 + sk[1], TZ + 11], look: [TX + 1.5, 1.8, TZ], fov: 50 }], { creep: 0 });
      focusPt = [TX + 2, 1.5, TZ];
      overlay = all(line("1973", 360, "#ffffff", 150), line("BİR KAMYON ÇARPTI VE DEVİRDİ", 470, "#ff6a4a", 85, X.span(f, H - 3, H + 6)));
      break;
    }
    case "irony": {
      R.tree.rotation.z = 1.35; R.tree.position.set(TX - 0.2, 0, TZ); truckAt(TX + 4.7, TZ + 0.2, Math.PI, f, false);
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 10, 90, TZ + 60], look: [TX, 0, TZ], fov: 54 }, { f: sh.f1, pos: [TX + 6, 40, TZ + 25], look: [TX, 0, TZ], fov: 54 }]);
      focusPt = [TX, 0, TZ];
      const arrow = (g, w, h) => { const k = w / 1080, a = X.span(f, sw(3) - 3, sw(3) + 6); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = "#e03a3a"; g.strokeStyle = INKC; g.lineWidth = 8 * k; const y = h * 0.5 - 40 * k - 20 * k * Math.sin(f / 4); g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 - 50 * k, y - 70 * k); g.lineTo(w / 2 - 20 * k, y - 70 * k); g.lineTo(w / 2 - 20 * k, y - 160 * k); g.lineTo(w / 2 + 20 * k, y - 160 * k); g.lineTo(w / 2 + 20 * k, y - 70 * k); g.lineTo(w / 2 + 50 * k, y - 70 * k); g.closePath(); g.fill(); g.stroke(); g.restore(); };
      overlay = all(line("KİLOMETRELERCE BOŞ ÇÖL", 330, "#ffffff", 95), line("…VE TEK AĞACA", 450, "#ff6a4a", 120, X.span(f, sw(3) - 3, sw(3) + 6)), arrow);
      break;
    }
    case "statue": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.tree.visible = false; put(R.statue, TX, 0, TZ, f * 0.002, 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 3.5, 1.6, TZ + 6], look: [TX, 2.4, TZ], fov: 50 }, { f: LOOP, pos: [TX + 6, 2.6, TZ + 11], look: [TX, 2.6, TZ], fov: 50 }]);
        focusPt = [TX, 2.4, TZ];
        overlay = all(line("BUGÜN YERİNDE", 330, "#ffffff", 120), line("METAL BİR HEYKEL", 450, "#c8d0d8", 120, X.span(f, sw(3) - 3, sw(3) + 6)), card("TÉNÉRÉ AĞACI ANITI", "Asıl ağaç Nijer Ulusal Müzesi'nde", X.span(f, sw(4), sw(4) + 6)));
      } else {
        hookScene(f - (END - 1));
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [TX, 2.6, TZ];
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
