// Mikrodalga ve metal — PMDARWIN (Barış anlatıcı sesi). Kaynak: FDA – Microwave Oven Radiation.
// Güvenlik: "METAL KOYMA · DENEME" ekranda; yangın küçük ve sembolik, insan zarar görmez.
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "why", "heat", "electrons", "push", "tips", "sparks", "damage", "dont"];
const INKC = "#121418", ACC = "#ffd24a", CARDBG = "rgba(18,20,26,.88)", SUBC = "#e8ecf4";
const MX = 0, MY = 1.18, MZ = -2.1;   // mikrodalga (tezgâh üstü)
const LX = 40;                        // şema odası
let R = {};

function makeMicro(E) {
  const g = E.group(null, [MX, MY, MZ]), body = E.mat("#3a3e48"), inner = E.mat("#f4ecd0", { emissive: "#ffe8a0", glow: 0.35 });
  const W = 0.76, H = 0.44, D = 0.5;
  E.box(W, 0.03, D, body, [0, 0, 0], { parent: g }); E.box(W, 0.03, D, body, [0, H - 0.03, 0], { parent: g });
  E.box(0.03, H, D, body, [-W / 2 + 0.015, 0, 0], { parent: g }); E.box(0.2, H, D, body, [W / 2 - 0.1, 0, 0], { parent: g });
  E.box(W, H, 0.03, body, [0, 0, -D / 2 + 0.015], { parent: g });
  // iç yüzeyler (sıcak ışık)
  E.box(W - 0.24, 0.005, D - 0.04, inner, [-0.09, 0.031, 0], { parent: g }); E.box(W - 0.24, H - 0.07, 0.005, inner, [-0.09, 0.035, -D / 2 + 0.032], { parent: g });
  E.box(0.005, H - 0.07, D - 0.04, inner, [-W / 2 + 0.032, 0.035, 0], { parent: g }); E.box(0.005, H - 0.07, D - 0.04, inner, [W / 2 - 0.2, 0.035, 0], { parent: g });
  // kontrol paneli
  E.box(0.16, 0.06, 0.01, E.mat("#0a1a10", { emissive: "#3aff7a", glow: 0.6 }), [W / 2 - 0.1, H - 0.12, D / 2 + 0.002], { parent: g });
  for (let i = 0; i < 6; i++) E.box(0.04, 0.03, 0.01, E.mat("#8a8e98"), [W / 2 - 0.15 + (i % 3) * 0.05, H - 0.22 - Math.floor(i / 3) * 0.05, D / 2 + 0.002], { parent: g });
  g.userData.stop = E.box(0.12, 0.04, 0.012, E.mat("#e03a3a"), [W / 2 - 0.1, 0.06, D / 2 + 0.003], { parent: g });
  // kapı: çerçeve + cam (döner)
  const door = E.group(g, [-W / 2, 0, D / 2]); g.userData.door = door;
  E.box(0.56, 0.04, 0.02, body, [0.28, 0, 0], { parent: door }); E.box(0.56, 0.04, 0.02, body, [0.28, H - 0.04, 0], { parent: door });
  E.box(0.04, H, 0.02, body, [0.02, 0, 0], { parent: door }); E.box(0.04, H, 0.02, body, [0.54, 0, 0], { parent: door });
  const glass = E.box(0.5, H - 0.08, 0.008, E.mat("#202428", { transparent: true, opacity: 0.22 }), [0.28, 0.04, 0], { parent: door }); glass.userData.noink = true;
  // döner tabak + kâse + çatal
  g.userData.plate = E.cyl(0.17, 0.17, 0.012, E.mat("#f8f8f8", { transparent: true, opacity: 0.8 }), [-0.09, 0.035, 0], { parent: g, seg: 28 });
  const bowl = E.group(g, [-0.09, 0.05, 0]); g.userData.bowl = bowl;
  E.cyl(0.11, 0.07, 0.07, E.mat("#e8e0f0"), [0, 0, 0], { parent: bowl, seg: 20 }); E.cyl(0.1, 0.1, 0.01, E.mat("#e8a040"), [0, 0.06, 0], { parent: bowl, seg: 20 });
  g.userData.fork = makeFork(E, bowl, [0.02, 0.07, 0.0], 0.9);
  return g;
}
function makeFork(E, parent, pos, s = 1) {
  const g = E.group(parent, pos), m = E.mat("#d8dce4", { metal: true });
  E.box(0.02 * s, 0.006 * s, 0.14 * s, m, [0, 0, -0.07 * s], { parent: g, center: true });
  E.box(0.035 * s, 0.006 * s, 0.03 * s, m, [0, 0, 0.012 * s], { parent: g, center: true });
  g.userData.tips = [];
  for (let i = 0; i < 4; i++) { E.box(0.005 * s, 0.006 * s, 0.05 * s, m, [(-0.0135 + i * 0.009) * s, 0, 0.05 * s], { parent: g, center: true }); g.userData.tips.push([(-0.0135 + i * 0.009) * s, 0, 0.075 * s]); }
  g.rotation.set(0.2, 0.6, 0.1);
  return g;
}
function makeBolts(E, n = 6) {
  const bs = []; const m = E.flat("#e8f4ff", { fog: false }), m2 = E.flat("#9ad0ff", { fog: false });
  for (let i = 0; i < n; i++) { const segs = []; for (let j = 0; j < 5; j++) { const s = E.box(1, 1, 1, j % 2 ? m : m2, [0, -50, 0], { center: true, noShadow: true }); s.userData.noink = true; segs.push(s); } bs.push(segs); }
  return bs;
}
// a→c arası zikzak (dünya koordinatı), kalınlık th
function bolt(segs, a, c, seed, th = 0.004) {
  const pts = [a]; let s = seed * 9301 + 49297; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const L = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
  for (let j = 1; j < 5; j++) { const t = j / 5; pts.push([a[0] + (c[0] - a[0]) * t + r() * L * 0.3, a[1] + (c[1] - a[1]) * t + r() * L * 0.3, a[2] + (c[2] - a[2]) * t + r() * L * 0.3]); }
  pts.push(c);
  segs.forEach((sg, j) => { const p = pts[j], q = pts[j + 1]; const len = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); sg.visible = true; sg.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); sg.scale.set(th, th, Math.max(0.001, len)); sg.lookAt(q[0], q[1], q[2]); });
}
function makeH2O(E) { const g = E.group(null, [0, -50, 0]); E.sphere(0.16, E.mat("#e04a4a"), [0, 0, 0], { parent: g, seg: 16 }); E.sphere(0.1, E.mat("#f4f4f4"), [-0.15, -0.1, 0.03], { parent: g, seg: 12 }); E.sphere(0.1, E.mat("#f4f4f4"), [0.15, -0.1, 0.03], { parent: g, seg: 12 }); return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 7, d: 6, h: 3.2, wall: T.tiles("#f2ead8", "#e0d4b8", 8), floor: T.tiles("#c8b898", "#b8a888", 6) });
  E.ground(T.tiles("#c8b898", "#b8a888", 6), 20, 0.25, [0, -0.01, 0]);
  S.counter(MX, MZ, { w: 4 }); S.shelf(-2.4, -2.6, { seed: 5 });
  E.box(1.3, 0.04, 0.4, E.mat("#8a5a36"), [MX - 1.2, 1.95, -2.7]);
  R.micro = makeMicro(E);
  R.bolts = makeBolts(E, 8);
  R.flame = E.group(null, [0, -50, 0]); [["#ffd24a", 0.06, 0.16], ["#ff8a2a", 0.09, 0.22], ["#ff4a1a", 0.11, 0.26]].reverse().forEach(([c, r, h]) => { const m = E.cone(r, h, E.flat(c, { transparent: true, opacity: 0.9, fog: false }), [0, 0, 0], { parent: R.flame, seg: 10 }); m.userData.noink = true; });
  // şema odası (LX)
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#1a2030", "#1e2638", "dots"), floor: T.planks("#2a3040"), door: false, window: false });
  E.ground(T.planks("#2a3040"), 30, 0.3, [LX, -0.01, 0]);
  R.h2o = []; for (let i = 0; i < 6; i++) R.h2o.push(makeH2O(E));
  R.metal = E.box(2.2, 1.3, 0.5, E.mat("#9aa4b4", { metal: true, transparent: true, opacity: 0.35 }), [0, -50, 0], { center: true }); R.metal.userData.noink = true;
  R.atoms = []; for (let i = 0; i < 15; i++) R.atoms.push(E.sphere(0.13, E.mat("#7a8494"), [0, -50, 0], { seg: 12 }));
  R.elec = []; for (let i = 0; i < 24; i++) R.elec.push(E.sphere(0.045, E.mat("#3aa0ff", { emissive: "#2a80ff", glow: 0.9 }), [0, -50, 0], { seg: 8 }));
  R.bigFork = makeFork(E, null, [0, -50, 0], 14);
  E.actor("ece", { skin: "#f0c8a8", shirt: "#3aa0a0", pants: "#4a3a6a", hair: "long", hairCol: "#2a1a10", seed: 1251 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() {
  hide(R.flame, R.metal, ...R.h2o, ...R.atoms, ...R.elec); R.bigFork.position.y = -50; R.bigFork.visible = false;
  R.bolts.forEach((b) => b.forEach((s) => (s.visible = false)));
  R.micro.userData.door.rotation.y = 0; R.micro.userData.fork.visible = true;
}
const W2 = (g, v) => { const p = new R.THREE.Vector3(...v); g.localToWorld(p); return [p.x, p.y, p.z]; };
// çatal uçlarından kıvılcım (mikrodalga içinde)
function sparks(f, n = 4, rate = 1) {
  const fk = R.micro.userData.fork; fk.updateWorldMatrix(true, false);
  for (let i = 0; i < n; i++) { const ph = Math.floor(f * rate / 2 + i * 3.7); if ((ph * 7 + i) % 3 === 0) continue; const tip = W2(fk, fk.userData.tips[i % 4]); const c = [tip[0] + Math.sin(ph * 1.3 + i) * 0.07, tip[1] + 0.04 + Math.abs(Math.cos(ph * 2.1)) * 0.07, tip[2] + Math.cos(ph * 1.7 + i) * 0.05]; bolt(R.bolts[i], tip, c, ph + i * 13, 0.006); }
}
const spinPlate = (f) => { R.micro.userData.plate.rotation.y = f * 0.04; R.micro.userData.bowl.rotation.y = f * 0.04; };

// kanca: mikrodalganın ön camından içerisi — çatal kıvılcım saçıyor
const HOOK_CAM = { pos: [MX + 0.02, MY + 0.3, MZ + 1.3], look: [MX + 0.0, MY + 0.17, MZ], fov: 46 };
function hookScene(f) { spinPlate(f); sparks(f, 5, 1); }
const hookOv = (a = 1) => hookQ("MİKRODALGAYA ÇATAL", "KOYARSAN NE OLUR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  R.THREE = E.THREE;
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = sw(5) - 3; // "ve kıvılcımlar" öncesi: Ece şaşkın, sonra yakın
      hookScene(f);
      if (f < 40 || f >= B) {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [MX - 0.06, MY + 0.28, MZ + 0.9], look: [MX - 0.08, MY + 0.14, MZ], fov: 46 }], { creep: 0 });
        flash = (f % 7 < 2) ? 0.08 : 0;
      } else {
        A.push({ id: "ece", pos: [MX + 0.55, 0, MZ + 0.8], st: st(1251, { face: "shock", arms: "up", look: -0.6 }), flip: true });
        FX.push({ kind: "exclaim", pos: [MX + 0.8, 2.4, MZ + 0.8], size: 0.35 });
        cam = E.camAt(f, [{ f: 40, pos: [MX - 0.2, 1.6, MZ + 3.3], look: [MX + 0.3, 1.45, MZ], fov: 48 }, { f: B, pos: [MX - 0.15, 1.6, MZ + 3.0], look: [MX + 0.3, 1.45, MZ], fov: 48 }]);
      }
      focusPt = [MX - 0.09, MY + 0.13, MZ];
      overlay = hookOv();
      break;
    }
    case "why": {
      spinPlate(f); sparks(f, 3, 0.6);
      A.push({ id: "ece", pos: [MX + 0.55, 0, MZ + 0.8], st: st(1251, { face: "think", arms: "chin", look: -0.5 }), flip: true });
      FX.push({ kind: "question", pos: [MX + 0.8, 2.4, MZ + 0.8], size: 0.4 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.3, 1.65, MZ + 3.0], look: [MX + 0.5, 1.5, MZ], fov: 48 }, { f: sh.f1, pos: [MX + 0.35, 1.65, MZ + 2.7], look: [MX + 0.5, 1.5, MZ], fov: 48 }]);
      focusPt = [MX + 0.9, 1.6, MZ + 1.1];
      overlay = stampTxt("NEDEN?", 480, "#2a6ac8", 160, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.06);
      break;
    }
    case "heat": {
      const B = sw(2) - 3; // önce fırın, sonra su molekülleri
      if (f < B) {
        spinPlate(f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.1, MY + 0.35, MZ + 1.3], look: [MX - 0.09, MY + 0.15, MZ], fov: 46 }, { f: B, pos: [MX - 0.1, MY + 0.32, MZ + 1.1], look: [MX - 0.09, MY + 0.15, MZ], fov: 46 }]);
        focusPt = [MX, MY + 0.15, MZ];
        overlay = all(line("MİKRODALGA FIRIN", 330, "#ffffff", 115));
      } else {
        R.h2o.forEach((m, i) => { const x = LX - 0.8 + (i % 3) * 0.8, y = 1.7 + Math.floor(i / 3) * 0.7; put(m, x + 0.03 * Math.sin(f * 1.7 + i), y + 0.03 * Math.cos(f * 2.1 + i), -0.3, 0, 1.3); m.rotation.z = 0.5 * Math.sin(f * 0.9 + i * 2); });
        cam = E.camAt(f, [{ f: B, pos: [LX, 2.05, 3.2], look: [LX, 2.0, -0.3], fov: 46 }, { f: sh.f1, pos: [LX, 2.05, 2.8], look: [LX, 2.0, -0.3], fov: 46 }]);
        focusPt = [LX, 2, -0.3];
        overlay = all(waves(f, 0.5), line("SU MOLEKÜLLERİNİ", 330, "#ffffff", 110), line("TİTREŞTİRİP ISITIR", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)), card("H₂O", "Titreşim = ısı"));
      }
      break;
    }
    case "electrons": {
      const B = sw(5) + 12; // sessizlik → yakın plan
      put(R.metal, LX, 2.0, -0.4, 0, 1);
      R.atoms.forEach((a, i) => put(a, LX - 0.8 + (i % 5) * 0.4, 1.6 + Math.floor(i / 5) * 0.4, -0.4, 0, 1));
      R.elec.forEach((e, i) => { const t = f * 0.01 + i * 0.173; put(e, LX - 1.0 + pm(t + Math.sin(i) * 0.2) * 2.0, 1.45 + pm(t * 0.7 + i * 0.31) * 1.1, -0.2 + 0.1 * Math.sin(i), 0, 1); });
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [LX, 2.05, 3.4], look: [LX, 2.0, -0.4], fov: 46 }, { f: B, pos: [LX, 2.05, 3.0], look: [LX, 2.0, -0.4], fov: 46 }])
                  : E.camAt(f, [{ f: B, pos: [LX + 0.3, 2.1, 1.4], look: [LX + 0.2, 2.0, -0.4], fov: 44 }, { f: sh.f1, pos: [LX + 0.3, 2.1, 1.2], look: [LX + 0.2, 2.0, -0.4], fov: 44 }]);
      focusPt = [LX, 2, -0.3];
      overlay = all(line("AMA METALDE", 330, "#ffffff", 120), line("SERBEST ELEKTRONLAR", 450, "#5ab0ff", 105, X.span(f, sw(2) - 3, sw(2) + 6)), card("METAL", "Elektronlar atomlar arasında serbestçe dolaşır", X.span(f, sw(4), sw(4) + 6)));
      break;
    }
    case "push": {
      put(R.metal, LX, 2.0, -0.4, 0, 1);
      R.atoms.forEach((a, i) => put(a, LX - 0.8 + (i % 5) * 0.4, 1.6 + Math.floor(i / 5) * 0.4, -0.4, 0, 1));
      const sl = Math.sin(f * 0.35) * 0.75;
      R.elec.forEach((e, i) => { const bx = (pm(i * 0.173) - 0.5) * 0.7; put(e, LX + sl + bx, 1.45 + pm(i * 0.31) * 1.1, -0.2 + 0.1 * Math.sin(i), 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.05, 3.4], look: [LX, 2.0, -0.4], fov: 46 }, { f: sh.f1, pos: [LX, 2.05, 3.0], look: [LX, 2.0, -0.4], fov: 46 }]);
      focusPt = [LX, 2, -0.3];
      const arr = (g, w) => { const k = w / 1080, d = Math.sin(f * 0.35); g.save(); g.fillStyle = "#5ab0ff"; g.font = FONT(900, 120 * k); g.textAlign = "center"; g.fillText(d > 0 ? "→" : "←", 540 * k + d * 200 * k, 1480 * k); g.restore(); };
      overlay = all(waves(f, 0.6), line("DALGALAR ELEKTRONLARI", 330, "#ffffff", 95), line("İTİP ÇEKİYOR", 450, "#5ab0ff", 125, X.span(f, sw(3) - 3, sw(3) + 6)), arr);
      break;
    }
    case "tips": {
      // dev çatal ucu: elektronlar sivri uçlarda toplanır, sonra havaya sıçrar
      put(R.bigFork, LX, 1.6, -0.3, 0, 1); R.bigFork.rotation.set(-1.35, 0, 0);
      const acc = X.span(f, sh.f0, sw(4)); const B = sw(6) - 3; // "havaya sıçrıyor"
      R.bigFork.updateWorldMatrix(true, false);
      R.elec.forEach((e, i) => { const tip = W2(R.bigFork, R.bigFork.userData.tips[i % 4]); const far = [LX + (pm(i * 0.37) - 0.5) * 0.6, 1.4 + pm(i * 0.53) * 0.6, -0.1]; const q = Math.min(1, acc * 1.3 - (i % 6) * 0.05);
        put(e, far[0] + (tip[0] - far[0]) * q, far[1] + (tip[1] - far[1]) * q + (Math.floor(i / 4) * 0.03) * q, far[2] + (tip[2] - far[2]) * q + 0.05, 0, 1); });
      if (f >= B) for (let i = 0; i < 4; i++) { const tip = W2(R.bigFork, R.bigFork.userData.tips[i]); const ph = Math.floor(f / 2 + i * 3); bolt(R.bolts[i], tip, [tip[0] + Math.sin(ph) * 0.3, tip[1] + 0.4 + Math.abs(Math.cos(ph * 1.7)) * 0.3, tip[2] + 0.1], ph + i, 0.02); }
      flash = f >= B && f % 6 < 2 ? 0.1 : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.2, 2.4], look: [LX, 2.25, -0.3], fov: 46 }, { f: sh.f1, pos: [LX, 2.25, 2.1], look: [LX, 2.3, -0.3], fov: 46 }]);
      focusPt = [LX, 2.3, -0.3];
      overlay = all(line("SİVRİ UÇLARDA", 330, "#ffffff", 120), line("ELEKTRİK BİRİKİR", 450, "#5ab0ff", 115, X.span(f, sw(3) - 3, sw(3) + 6)), line("→ HAVAYA SIÇRAR", 1480, ACC, 100, X.span(f, B, B + 6)));
      break;
    }
    case "sparks": {
      const B = sw(2) + 22; // sessizlik → Ece geri çekiliyor
      spinPlate(f); sparks(f, 6, 1.2); flash = f % 5 < 2 ? 0.1 : 0;
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.05, MY + 0.22, MZ + 0.55], look: [MX - 0.09, MY + 0.12, MZ], fov: 46 }, { f: B, pos: [MX - 0.05, MY + 0.2, MZ + 0.45], look: [MX - 0.09, MY + 0.12, MZ], fov: 46 }]);
        focusPt = [MX - 0.09, MY + 0.12, MZ];
      } else {
        A.push({ id: "ece", pos: [MX + 0.55, 0, MZ + 0.85], st: st(1251, { face: "scared", arms: "up", look: -0.6 }), flip: true });
        cam = E.camAt(f, [{ f: B, pos: [MX - 0.1, 1.6, MZ + 3.3], look: [MX + 0.3, 1.45, MZ], fov: 48 }, { f: sh.f1, pos: [MX - 0.05, 1.6, MZ + 3.0], look: [MX + 0.3, 1.45, MZ], fov: 48 }]);
        focusPt = [MX + 0.5, 1.5, MZ + 0.6];
      }
      overlay = all(stampTxt("İŞTE O KIVILCIMLAR", 420, "#c0302a", 95, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.05));
      break;
    }
    case "damage": {
      spinPlate(0); sparks(f, 3, 1);
      put(R.flame, MX - 0.05, MY + 0.12, MZ + 0.02, f * 0.3, 0.45 * X.span(f, sw(4) - 4, sw(4) + 6) * (1 + 0.2 * Math.sin(f / 2)));
            cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.05, MY + 0.35, MZ + 1.2], look: [MX - 0.09, MY + 0.18, MZ], fov: 46 }, { f: sh.f1, pos: [MX - 0.05, MY + 0.32, MZ + 1.0], look: [MX - 0.09, MY + 0.18, MZ], fov: 46 }]);
      focusPt = [MX, MY + 0.15, MZ];
      overlay = all(tint("#c0302a", 0.12), line("FIRIN ZARAR GÖREBİLİR", 330, "#ffffff", 100), line("YANGIN BİLE ÇIKABİLİR", 450, "#ff6a4a", 100, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "dont": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.micro.userData.door.rotation.y = -1.2 * X.smooth(X.span(f, sh.f0, sh.f0 + 12)); R.micro.userData.fork.visible = false;
        A.push({ id: "ece", pos: [MX + 0.55, 0, MZ + 0.8], st: st(1251, { face: "determined", arms: "point", look: -0.5 }), flip: true });
        FX.push({ kind: "cross", pos: [MX - 0.1, MY + 0.55, MZ + 0.4], size: 0.4 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.15, 1.6, MZ + 3.5], look: [MX + 0.25, 1.45, MZ], fov: 48 }, { f: LOOP, pos: [MX + 0.15, 1.6, MZ + 3.3], look: [MX + 0.3, 1.45, MZ], fov: 48 }]);
        focusPt = [MX + 0.5, 1.5, MZ + 0.6];
        overlay = all(line("METAL KOYMA", 330, "#ffffff", 130), line("DENEME", 450, "#ff6a4a", 140, X.span(f, sw(2) - 3, sw(2) + 6)), bullets(["METAL KOYMA", "DENEME", "KIVILCIM → FIRINI DURDUR"], 1390, [X.span(f, sh.f0, sh.f0 + 5), X.span(f, sh.f0 + 4, sh.f0 + 9), X.span(f, sh.f0 + 8, sh.f0 + 13)]));
      } else {
        hookScene(f - (END - 1));
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [MX - 0.09, MY + 0.13, MZ];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// mikrodalga dalgaları (ekran üstünde yatay sinüs bantları)
const waves = (f, a = 0.5) => (g, w, h) => { const k = w / 1080; g.save(); g.globalAlpha = a; g.lineWidth = 8 * k; g.strokeStyle = "#ffd24a";
  for (let j = 0; j < 3; j++) { const y0 = (700 + j * 260) * k; g.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + Math.sin(x / (60 * k) - f * 0.4 + j) * 40 * k; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); };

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
