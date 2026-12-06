// Everest'te kaynayan su — PMDARWIN (Barış anlatıcı sesi). Kaynak: Fizik; NOAA atmosfer basıncı.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "why", "pressure", "sea", "thin", "seventy", "tea", "cooker", "need"];
const INKC = "#121820", ACC = "#ffcc3a", CARDBG = "rgba(14,22,34,.88)", SUBC = "#e6f0fa";
const TOP = 25;            // zirve yüksekliği
const BX = 80;             // deniz kenarı
const LX = 150;            // basınç deney odası
let R = {};

function makePot(E, col = "#8a8a94") {
  const g = E.group(null, [0, -50, 0]), m = E.mat(col);
  E.cyl(0.16, 0.14, 0.18, m, [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.15, 0.15, 0.01, E.mat("#6ab8f0"), [0, 0.16, 0], { parent: g, seg: 20 });
  E.box(0.18, 0.02, 0.03, E.mat("#2a2a2a"), [0.24, 0.15, 0], { parent: g, center: true });
  return g;
}
function makeStove(E) { const g = E.group(null, [0, -50, 0]); E.cyl(0.12, 0.14, 0.1, E.mat("#3a3a44"), [0, 0, 0], { parent: g, seg: 14 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; E.cone(0.025, 0.07, E.mat("#4a8aff", { emissive: "#2a6aff", glow: 1.1 }), [Math.cos(a) * 0.07, 0.1, Math.sin(a) * 0.07], { parent: g, seg: 5 }); } return g; }
function makeCooker(E) { const g = E.group(null, [0, -50, 0]); const m = E.mat("#c8ccd4", { map: E.T.metal("#c8ccd4") }); E.cyl(0.17, 0.16, 0.22, m, [0, 0, 0], { parent: g, seg: 20 }); E.cyl(0.18, 0.18, 0.04, E.mat("#8a8e96"), [0, 0.22, 0], { parent: g, seg: 20 }); E.cyl(0.025, 0.025, 0.08, E.mat("#2a2a2a"), [0, 0.26, 0], { parent: g, seg: 8 }); E.box(0.3, 0.025, 0.04, E.mat("#2a2a2a"), [0, 0.27, 0], { parent: g, center: true }); return g; }

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.sand("#dfe6ee"), 600, 0.2, [0, -0.03, 0]);
  const snow = E.mat("#f2f6fb", { map: T.sand("#eef2f8") }), rock = E.mat("#6a6e78");
  // dağ + zirve platosu
  E.cyl(2.6, 30, TOP, snow, [0, 0, 0], { seg: 9 });
  for (let i = 0; i < 9; i++) { const a = i * 0.7; const c = E.cone(1.2 + (i % 3) * 0.6, 3 + (i % 2) * 2, rock, [Math.cos(a) * (8 + i * 1.5), TOP * (0.55 - i * 0.03), Math.sin(a) * (8 + i * 1.5)], { seg: 5 }); c.castShadow = false; }
  for (let i = 0; i < 7; i++) { const x = -150 + i * 50, z = -110 - (i % 2) * 25; const h = 18 + (i % 4) * 6; E.cone(18 + (i % 3) * 6, h, i % 2 ? snow : rock, [x, 0, z], { seg: 7 }); E.cone(6, h * 0.35, snow, [x, h * 0.65, z], { seg: 7 }); }
  for (let i = 0; i < 26; i++) { const c = E.cloud(-120 + (i % 9) * 30, 8 + (i % 3) * 2, -40 - Math.floor(i / 9) * 30 + 40, 1.6, i + 1); }
  // zirve: dua bayrakları, çadır
  const fl = ["#3a6ad0", "#ffffff", "#d83a3a", "#3ab04a", "#f0c83a"];
  for (let i = 0; i < 10; i++) E.plane(0.22, 0.16, E.mat(fl[i % 5], { side: THREE.DoubleSide }), [-1.9 + i * 0.3, TOP + 1.7 - Math.sin(i / 9 * Math.PI) * 0.25, -1.6], { noShadow: true });
  E.cyl(0.03, 0.03, 2.0, E.mat("#5a4030"), [-2.05, TOP, -1.6], { seg: 6 }); E.cyl(0.03, 0.03, 2.0, E.mat("#5a4030"), [1.1, TOP, -1.6], { seg: 6 });
  const tent = E.cone(0.9, 1.1, E.mat("#f07a2a"), [1.4, TOP, -1.2], { seg: 4 }); tent.rotation.y = 0.8;
  E.box(0.8, 0.35, 0.5, rock, [-0.1, TOP, -0.35]);
  R.pot = makePot(E); R.stove = makeStove(E); R.cooker = makeCooker(E);
  R.steam = []; for (let i = 0; i < 12; i++) { const s = E.sphere(0.05, E.mat("#ffffff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }); s.castShadow = false; R.steam.push(s); }
  R.bub = []; for (let i = 0; i < 10; i++) R.bub.push(E.sphere(0.015, E.mat("#eaf6ff"), [0, -50, 0], { seg: 6 }));
  R.cup = E.group(null, [0, -50, 0]); E.cyl(0.05, 0.04, 0.09, E.mat("#ffffff"), [0, 0, 0], { parent: R.cup, seg: 14 }); R.tea = E.cyl(0.045, 0.045, 0.01, E.mat("#c8a060"), [0, 0.085, 0], { parent: R.cup, seg: 14 });
  R.pasta = E.group(null, [0, -50, 0]); for (let i = 0; i < 9; i++) E.cyl(0.006, 0.006, 0.26, E.mat("#f0d070"), [-0.04 + (i % 3) * 0.04, 0.05, -0.04 + Math.floor(i / 3) * 0.04], { parent: R.pasta, seg: 4, rot: [0.3 * (i % 2 ? 1 : -1), 0, 0.4], center: true });
  E.actor("dagci", { skin: "#e0a880", shirt: "#e8402a", jacket: "#d8302a", pants: "#2a3a5a", hat: "beret", hatCol: "#2a5ad0", glasses: true, seed: 3031 });
  // deniz kenarı
  E.ground(T.sand("#e8d098"), 50, 0.25, [BX, -0.01, 0]);
  E.plane(120, 60, E.mat("#ffffff", { map: (() => { const t = T.water("#3a8ad0").clone(); t.needsUpdate = true; t.repeat.set(15, 8); return t; })() }), [BX, -0.005, -36], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  S.table(BX, -0.5, { w: 1.4, d: 0.8, col: "#8a6a42" }); S.tree(BX - 3.5, -4, { type: "palm", s: 1 }); S.tree(BX + 3.2, -5, { type: "palm", s: 1.1 });
  R.pot2 = makePot(E); R.stove2 = makeStove(E);
  // hava parçacıkları (dağ çevresinde yoğunluk yükseklikle azalır)
  R.air = []; let s = 5; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 260; i++) { const y = Math.pow(rnd(), 2.4) * (TOP + 4); const a = rnd() * 6.283, r = 3 + rnd() * 26 * (1 - y / 40); const m = E.sphere(0.35, E.flat("#7ab8ff", { fog: false }), [Math.cos(a) * r, y + 0.5, Math.sin(a) * r * 0.4 + 12], { seg: 6 }); m.userData.noink = true; m.castShadow = false; R.air.push(m); }
  // basınç deney odası
  S.room({ x: LX, z: -1, w: 7, d: 5, h: 4.5, wall: T.wallpaper("#20283a", "#263048", "dots"), floor: T.planks("#2a3040"), door: false, window: false });
  E.box(1.6, 0.9, 1.0, E.mat("#4a5268"), [LX, 0, -0.5]);
  const gl = E.mat("#cfe8ff", { transparent: true, opacity: 0.3 }); gl.depthWrite = false;
  E.cyl(0.42, 0.42, 1.0, gl, [LX, 0.9, -0.5], { seg: 28 }); R.water = E.cyl(0.4, 0.4, 0.55, E.mat("#4aa0e8", { transparent: true, opacity: 0.8 }), [LX, 0.9, -0.5], { seg: 28 });
  R.mol = []; for (let i = 0; i < 24; i++) { const m = E.sphere(0.06, E.mat("#9ad0ff", { emissive: "#3a7ad0", glow: 0.3 }), [0, -50, 0], { seg: 8 }); R.mol.push(m); }
  R.arr = []; for (let i = 0; i < 3; i++) { const a = E.group(null, [0, -50, 0]); E.cyl(0.025, 0.025, 0.35, E.mat("#ff5a3a"), [0, 0.12, 0], { parent: a, seg: 8 }); E.cone(0.07, 0.14, E.mat("#ff5a3a"), [0, -0.08, 0], { parent: a, seg: 10, rot: [Math.PI, 0, 0] }); R.arr.push(a); }
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.pot, R.stove, R.cooker, ...R.steam, ...R.bub, R.cup, R.pasta, R.pot2, R.stove2, ...R.mol, ...R.arr); R.air.forEach((m) => (m.visible = false)); }
function cook(x, y, z, f, k = 1, pot = R.pot, stove = R.stove) { // ocak + tencere + buhar
  put(stove, x, y, z, 0, 1); put(pot, x, y + 0.1, z, 0, 1);
  R.steam.forEach((s, i) => { const u = pm(f * 0.02 * (0.6 + k) + i / R.steam.length); put(s, x + Math.sin(u * 7 + i) * 0.06, y + 0.3 + u * 0.6 * (0.5 + k), z + Math.cos(i) * 0.05, 0, (0.5 + u) * (0.4 + k * 0.8)); s.material.opacity = 0.7 * (1 - u) * Math.min(1, 0.3 + k); });
  R.bub.forEach((b, i) => { const u = pm(f * 0.05 * (0.3 + k) + i / R.bub.length); put(b, x + Math.cos(i * 2.3) * 0.1, y + 0.27 + 0.01 * Math.sin(u * 6), z + Math.sin(i * 2.3) * 0.1, 0, k > 0.4 ? 1 + u : 0.5); });
}
const therm = (val, a = 1, x0 = 930) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, y0 = 640 * k, hh = 520 * k, p = Math.min(1, val / 110); g.save(); g.globalAlpha = a; g.fillStyle = "#f4f0e8"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x0 * k - 32 * k, y0, 64 * k, hh, 32 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x0 * k, y0 + hh + 34 * k, 56 * k, 0, 7); g.fillStyle = "#e0402a"; g.fill(); g.stroke(); g.fillStyle = "#e0402a"; g.fillRect(x0 * k - 17 * k, y0 + hh * (1 - p * 0.92), 34 * k, hh * p * 0.92 + 30 * k);
  g.font = FONT(900, 64 * k); g.textAlign = "right"; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.fillStyle = "#fff"; const t = Math.round(val) + " °C"; g.strokeText(t, x0 * k - 56 * k, y0 + hh * (1 - p * 0.92) + 20 * k); g.fillText(t, x0 * k - 56 * k, y0 + hh * (1 - p * 0.92) + 20 * k); g.restore(); };

const HOOK_CAM = { pos: [0.15, TOP + 1.5, 3.5], look: [-0.15, TOP + 1.2, -0.3], fov: 52 };
const hookOv = (a = 1) => hookQ("EVEREST'TE SU", "NEDEN 70 °C'DE KAYNAR?", a, "#ffffff", ACC);
const climber = (A, f, st, o = {}) => A.push({ id: "dagci", pos: [-0.55, TOP, 0.25], st: st(3031, { face: "think", arms: "hold", look: 0.6, ...o }) });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const cold = tint("#9ac8ff", 0.1);

  switch (sh.name) {
    case "hook": {
      climber(A, f, st, f >= sw(5) - 2 ? { face: "sad", arms: "shrug" } : { face: "happy" });
      cook(0.1, TOP + 0.35, -0.35, f, 0.45);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, TOP + 1.45, 3.1], look: [-0.15, TOP + 1.2, -0.3], fov: 52 }], { creep: 0 });
      focusPt = [0, TOP + 0.6, -0.2];
      overlay = all(cold, hookOv(), card("ZİRVEDE ÇAY", "Su yeterince ısınmıyor", X.span(f, sw(4), sw(4) + 6)), therm(70 * X.smooth(X.span(f, sw(5), sw(7))), X.span(f, sw(5), sw(5) + 6)));
      break;
    }
    case "why": {
      climber(A, f, st, { face: "think", arms: "think" });
      cook(0.1, TOP + 0.35, -0.35, f, 0.45);
      FX.push({ kind: "question", pos: [-0.25, TOP + 2.25, 0.25], size: 0.5 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, TOP + 1.2, 2.9], look: [-0.35, TOP + 1.15, 0], fov: 50 }, { f: sh.f1, pos: [-0.3, TOP + 1.2, 2.6], look: [-0.35, TOP + 1.15, 0], fov: 50 }]);
      focusPt = [-0.5, TOP + 1.2, 0.25];
      overlay = all(cold, line("NEDEN?", 360, ACC, 170, X.back(X.span(f, sh.f0, sh.f0 + 8))));
      break;
    }
    case "pressure": {
      light = "interior";
      R.mol.forEach((m, i) => { const u = pm(f * 0.015 + i / R.mol.length); put(m, LX + Math.cos(i * 2.4) * 0.35, 1.5 + (1 - u) * 1.4, -0.5 + Math.sin(i * 2.4) * 0.35, 0, 1); });
      R.arr.forEach((a, i) => put(a, LX - 0.25 + i * 0.25, 1.62 + 0.05 * Math.sin(f / 6 + i), -0.3, 0, 1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.2, 1.75, 3.0], look: [LX, 1.55, -0.5], fov: 50 }, { f: sh.f1, pos: [LX + 0.2, 1.75, 2.6], look: [LX, 1.55, -0.5], fov: 50 }]);
      focusPt = [LX, 1.4, -0.5];
      overlay = all(line("KAYNAMA NOKTASI", 330, "#ffffff", 115), line("HAVA BASINCINA BAĞLI", 450, ACC, 105, X.span(f, sw(2) - 3, sw(2) + 6)), card("HAVA SUYU BASTIRIR", "Basınç ↑ → kaynama sıcaklığı ↑"));
      break;
    }
    case "sea": {
      cook(BX, 0.95, -0.45, f, 1.2, R.pot2, R.stove2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.3, 1.5, 1.8], look: [BX, 1.15, -0.45], fov: 50 }, { f: sh.f1, pos: [BX + 0.25, 1.45, 1.5], look: [BX, 1.15, -0.45], fov: 50 }]);
      focusPt = [BX, 1.1, -0.45];
      overlay = all(line("DENİZ SEVİYESİNDE", 330, "#ffffff", 110), line("100 °C'DE KAYNAR", 450, "#ff7a5a", 115, X.span(f, sw(3) - 3, sw(3) + 6)), therm(100 * X.smooth(X.span(f, sh.f0 + 4, sw(4) + 4))));
      break;
    }
    case "thin": {
      R.air.forEach((m) => (m.visible = true));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 3, 58], look: [0, 4, 0], fov: 52 }, { f: sh.f1, pos: [0, 22, 46], look: [0, TOP - 2, 0], fov: 52 }]);
      focusPt = [0, 10, 0];
      const bar = (g, w) => { const k = w / 1080, x = 110 * k, y0 = 1650 * k, y1 = 560 * k; g.save(); const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "#3a7ad0"); gr.addColorStop(1, "rgba(58,122,208,.1)"); g.fillStyle = gr; g.fillRect(x - 24 * k, y1, 48 * k, y0 - y1); g.strokeStyle = INKC; g.lineWidth = 6 * k; g.strokeRect(x - 24 * k, y1, 48 * k, y0 - y1); g.font = FONT(900, 36 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.lineWidth = 8 * k; g.strokeText("YOĞUN", x + 40 * k, y0 - 20 * k); g.fillText("YOĞUN", x + 40 * k, y0 - 20 * k); g.strokeText("SEYREK", x + 40 * k, y1 + 30 * k); g.fillText("SEYREK", x + 40 * k, y1 + 30 * k); g.restore(); };
      overlay = all(line("YÜKSELDİKÇE HAVA İNCELİR", 330, "#ffffff", 95), line("BASINÇ AZALIR ↓", 450, "#5ab8ff", 120, X.span(f, sw(5) - 3, sw(5) + 6)), bar);
      break;
    }
    case "seventy": {
      climber(A, f, st, { face: "shock", arms: "hang" });
      cook(0.1, TOP + 0.35, -0.35, f, 0.9);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, TOP + 0.85, 1.0], look: [0.1, TOP + 0.55, -0.35], fov: 50 }, { f: sh.f1, pos: [0.22, TOP + 0.8, 0.85], look: [0.1, TOP + 0.55, -0.35], fov: 50 }]);
      focusPt = [0.1, TOP + 0.5, -0.35];
      overlay = all(cold, line("EVEREST'İN TEPESİNDE", 330, "#ffffff", 105), line("≈ 70 °C'DE KAYNIYOR", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 6)), therm(70 * X.smooth(X.span(f, sh.f0, sw(4) + 4))));
      break;
    }
    case "tea": {
      const M = sw(3) - 3; // "makarna"
      climber(A, f, st, { face: "sad", arms: "holdR", prop: { kind: "cup" } });
      put(R.cup, 0.1, TOP + 0.35, 0.0, 0, 1.4); R.tea.material.color.set("#d8c08a");
      if (f >= M) put(R.pasta, 0.45, TOP + 0.35, 0.0, 0, 1.4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, TOP + 1.1, 2.2], look: [-0.1, TOP + 0.85, 0], fov: 50 }, { f: sh.f1, pos: [0.0, TOP + 1.1, 1.9], look: [-0.1, TOP + 0.85, 0], fov: 50 }]);
      focusPt = [0, TOP + 0.7, 0];
      if (f > sw(2)) FX.push({ kind: "cross", pos: [0.12, TOP + 0.65, 0.1], size: 0.22 * X.back(X.span(f, sw(2), sw(2) + 8)) });
      if (f > sw(4)) FX.push({ kind: "cross", pos: [0.47, TOP + 0.65, 0.1], size: 0.22 * X.back(X.span(f, sw(4), sw(4) + 8)) });
      overlay = all(cold, bullets(["ÇAY TAM DEMLENMİYOR", "MAKARNA PİŞMİYOR"], 330, [X.span(f, sh.f0, sh.f0 + 6), X.span(f, M, M + 6)], "#ffffff", "rgba(14,20,30,.85)", 62));
      break;
    }
    case "cooker": {
      climber(A, f, st, { face: "happy", arms: "present" });
      put(R.stove, 0.1, TOP + 0.35, -0.35, 0, 1); put(R.cooker, 0.1, TOP + 0.45, -0.35, 0, 1);
      R.steam.forEach((s, i) => { const u = pm(f * 0.06 + i / R.steam.length); put(s, 0.1 + u * 0.05, TOP + 0.78 + u * 0.9, -0.35, 0, 0.6 + u * 1.2); s.material.opacity = 0.8 * (1 - u); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.1, TOP + 1.2, 2.6], look: [-0.15, TOP + 0.9, -0.2], fov: 50 }, { f: sh.f1, pos: [-0.1, TOP + 1.2, 2.2], look: [-0.15, TOP + 0.9, -0.2], fov: 50 }]);
      focusPt = [0, TOP + 0.7, -0.2];
      overlay = all(cold, line("DAĞCILARIN ÇÖZÜMÜ:", 330, "#ffffff", 110), line("DÜDÜKLÜ TENCERE", 450, ACC, 125, X.span(f, sw(3) - 3, sw(3) + 6)), card("BASINCI ARTIRIR", "Su daha yüksek sıcaklıkta kaynar"));
      break;
    }
    case "need": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        climber(A, f, st, { face: "laugh", arms: "holdR", prop: { kind: "cup", col: "#ffffff" } });
        put(R.cup, 0.1, TOP + 0.35, 0.0, 0, 1.4); R.tea.material.color.set("#7a3a12");
        FX.push({ kind: "hearts", t: pm(f / 40), pos: [-0.3, TOP + 2.2, 0.25], size: 0.5 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, TOP + 2.4, 5.5], look: [0, TOP + 1.0, 0], fov: 52 }, { f: LOOP, pos: [0.15, TOP + 1.5, 3.5], look: [-0.15, TOP + 1.2, -0.3], fov: 52 }]);
        focusPt = [0, TOP + 0.8, 0];
        overlay = all(cold, line("İYİ BİR ÇAY İÇİN", 330, "#ffffff", 115), line("BASINÇ LAZIM!", 450, ACC, 130, X.span(f, sw(8) - 3, sw(8) + 6)));
      } else {
        climber(A, f, st, { face: "happy" });
        cook(0.1, TOP + 0.35, -0.35, f, 0.45);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, TOP + 0.6, -0.2];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), cold, hookOv(back));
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
