// Uzayda tuvalet — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA – Universal Waste Management System.
// Görsel: tuvalet ve geri dönüşüm şematik; iğrenç detay yok (damlalar renk kodlu simge).
export const meta = { fps: 30 };
const BEGEN_KELIME = 30, CTA_Y = 0.068;

const NAMES = ["hook", "nograv", "float", "how", "air", "vacuum", "hooks", "weird", "recycle", "coffee"];
const INKC = "#0c1220", ACC = "#7ad0ff", CARDBG = "rgba(12,18,32,.88)", SUBC = "#d8ecff";
const TT = [1.2, 0, -1.6]; // tuvalet yeri
let R = {};

function earthTex(E) { return canvasTex(E, 512, 512, (g, w, h) => { g.fillStyle = "#050818"; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = "#ffffff"; g.fillRect((i * 97) % w, (i * 53) % h, 2, 2); }
  g.fillStyle = "#2a6ad0"; g.beginPath(); g.arc(w * 0.5, h * 1.05, w * 0.62, 0, 7); g.fill(); g.fillStyle = "#4aa04a"; g.beginPath(); g.ellipse(w * 0.35, h * 0.66, 70, 34, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * 0.66, h * 0.72, 60, 28, -0.2, 0, 7); g.fill();
  g.strokeStyle = "rgba(160,210,255,.6)"; g.lineWidth = 10; g.beginPath(); g.arc(w * 0.5, h * 1.05, w * 0.63, 0, 7); g.stroke(); }); }
function makeToilet(E) { const g = E.group(null, TT);
  E.box(0.9, 0.55, 0.7, E.mat("#d8dce4", { map: E.T.metal("#d8dce4") }), [0, 0, 0], { parent: g });
  const seat = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.22, 0.05, 10, 24), E.mat("#f4f6f8")); seat.rotation.x = Math.PI / 2; seat.position.set(0, 0.58, 0); E.add(seat, g);
  E.cyl(0.18, 0.18, 0.02, E.mat("#1a1e26"), [0, 0.57, 0], { parent: g, seg: 20 });
  E.box(0.5, 1.1, 0.35, E.mat("#b8c0cc"), [0.65, 0, -0.1], { parent: g });
  const hose = E.cyl(0.04, 0.04, 0.7, E.mat("#e8c83a"), [0.5, 0.75, 0.2], { parent: g, seg: 10, center: true }); hose.rotation.z = 0.9;
  E.cone(0.09, 0.18, E.mat("#e8c83a"), [0.2, 0.98, 0.2], { parent: g, seg: 12 }).rotation.z = 2.4;
  for (const s of [-1, 1]) { const hk = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.09, 0.02, 8, 16, Math.PI), E.mat("#3a8ae0")); hk.position.set(s * 0.18, 0.06, 0.5); E.add(hk, g); }
  E.box(0.3, 0.06, 0.04, E.mat("#e04a3a"), [-0.2, 0.42, 0.36], { parent: g });
  return g; }
function makeRecycler(E, x, z) { const g = E.group(null, [x, 0, z]);
  E.box(1.0, 1.6, 0.6, E.mat("#c8d0dc", { map: E.T.metal("#c8d0dc") }), [-1.1, 0, 0], { parent: g }); E.box(1.0, 1.6, 0.6, E.mat("#c8d0dc", { map: E.T.metal("#c8d0dc") }), [1.1, 0, 0], { parent: g });
  E.cyl(0.18, 0.18, 1.2, E.mat("#e8eef4", { transparent: true, opacity: 0.5 }), [0, 0.6, 0.1], { parent: g, seg: 16 });
  E.cyl(0.04, 0.04, 2.2, E.mat("#8a94a4"), [0, 1.3, 0.1], { parent: g, seg: 8, center: true, rot: [0, 0, Math.PI / 2] });
  E.box(0.6, 0.08, 0.3, E.mat("#2a3a4a"), [-1.1, 1.3, 0.31], { parent: g }); E.box(0.6, 0.08, 0.3, E.mat("#2a3a4a"), [1.1, 1.3, 0.31], { parent: g });
  return g; }
function labTex(E, txt, col) { return canvasTex(E, 512, 140, (g, w, h) => { g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 10; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 26); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = FONT(900, 66); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + 4); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.metal("#9aa4b0"), 600, 0.25, [0, -0.02, 0]);
  // istasyon modülü
  const wall = E.mat("#f4f8fc");
  E.box(8, 3.2, 0.1, wall, [0, 0, -3]); E.box(0.1, 3.2, 6, wall, [-4, 0, 0]); E.box(0.1, 3.2, 6, wall, [4, 0, 0]); E.box(8, 0.1, 6, wall, [0, 3.2, 0]);
  E.box(8, 0.05, 6, E.mat("#c8d0da", { map: T.tiles("#c8d0da", "#b8c2ce", 6) }), [0, 0, 0]);
  for (let i = 0; i < 5; i++) { E.box(0.6, 0.4, 0.06, E.mat(["#3a8ae0", "#e0b03a", "#5ac06a", "#e05a5a", "#a05ae0"][i]), [-3.2 + i * 0.9, 2.3, -2.93]); E.box(0.12, 0.12, 0.06, E.mat("#2a2a3a"), [-3.2 + i * 0.9, 1.8, -2.93]); }
  for (let i = 0; i < 6; i++) E.box(0.05, 3.0, 0.08, E.mat("#b8c2ce"), [-3.5 + i * 1.4, 0.1, -2.9]);
  E.label(earthTex(E), 1.3, 1.3, [-2.0, 1.6, -2.93], { lit: false }); E.box(1.45, 1.45, 0.05, E.mat("#8a94a4"), [-2.0, 0.875, -2.96]);
  R.toilet = makeToilet(E);
  R.rec = makeRecycler(E, 20, -2.4); E.box(6, 3.2, 0.1, E.mat("#f4f8fc"), [20, 0, -3]); E.box(6, 0.05, 4, E.mat("#c8d0da"), [20, 0, -1]);
  R.lab1 = E.label(labTex(E, "ATIK SU", "#c8a030"), 0.9, 0.25, [18.9, 1.85, -2.05], { lit: false }); R.lab2 = E.label(labTex(E, "İÇME SUYU", "#2a8ad0"), 0.9, 0.25, [21.1, 1.85, -2.05], { lit: false });
  // süzülen nesneler
  R.items = [];
  const pen = E.group(null, [0, -50, 0]); E.cyl(0.015, 0.015, 0.25, E.mat("#e04a3a"), [0, 0, 0], { parent: pen, seg: 8, center: true }); R.items.push(pen);
  const cup = E.group(null, [0, -50, 0]); E.cyl(0.07, 0.06, 0.14, E.mat("#f4f4f4"), [0, 0, 0], { parent: cup, seg: 14 }); R.items.push(cup);
  const book = E.box(0.25, 0.04, 0.18, E.mat("#3a6ad0"), [0, -50, 0], { center: true }); R.items.push(book);
  const sock = E.box(0.08, 0.2, 0.06, E.mat("#e0b03a"), [0, -50, 0], { center: true }); R.items.push(sock);
  R.dropM = E.mat("#7ac8ff", { emissive: "#3a90e0", glow: 0.3 }); R.drops = []; for (let i = 0; i < 12; i++) R.drops.push(E.sphere(0.05, R.dropM, [0, -50, 0], { seg: 10 }));
  R.bits = []; for (let i = 0; i < 14; i++) R.bits.push(E.box(0.06, 0.06, 0.01, E.mat("#ffffff"), [0, -50, 0], { center: true }));
  R.air = []; for (let i = 0; i < 16; i++) { const a = E.cyl(0.008, 0.008, 0.18, E.flat("#bfe8ff"), [0, -50, 0], { seg: 4, center: true }); a.userData.noink = true; R.air.push(a); }
  R.pouch = E.group(null, [0, -50, 0]); E.box(0.14, 0.2, 0.05, E.mat("#8a5a36"), [0, 0, 0], { parent: R.pouch, center: true }); E.cyl(0.012, 0.012, 0.08, E.mat("#f4f4f4"), [0, 0.13, 0], { parent: R.pouch, seg: 6, center: true });
  E.actor("ece", { skin: "#f2cfae", shirt: "#e8eef4", pants: "#3a5a8a", hair: "bun", hairCol: "#3a2014", belt: "#3a5a8a", seed: 2021 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.pouch, ...R.items, ...R.drops, ...R.bits, ...R.air); R.drops.forEach((d) => (d.material = R.dropM)); }
function floatItems(f, cx, cy, cz, r = 1, sc = 1.4) { R.items.forEach((it, i) => { const a = i * 1.6 + f / 90; put(it, cx + Math.cos(a) * r * (0.5 + i * 0.08), cy + Math.sin(a * 1.3 + i) * 0.4 * r, cz + Math.sin(a) * 0.3 * r, 0, sc); it.rotation.set(f / 40 + i, f / 55 + i * 2, f / 70); }); }
function floatDrops(f, cx, cy, cz) { R.drops.forEach((d, i) => put(d, cx + Math.sin(f / 50 + i * 2.1) * 0.9, cy + Math.cos(f / 60 + i * 1.3) * 0.5, cz + Math.sin(i * 0.7) * 0.4, 0, 0.7 + (i % 3) * 0.3)); }
function airflow(f, n = 16) { const c = [TT[0] + 0.2, TT[1] + 0.98, TT[2] + 0.2]; R.air.forEach((a, i) => { if (i >= n) return; const p = pm(f / 22 + i / 16), an = i * 2.4, r = 0.6 * (1 - p) + 0.05; put(a, c[0] + Math.cos(an) * r - 0.3 * (1 - p), c[1] + Math.sin(an) * r * 0.6 + 0.2 * (1 - p), c[2] + 0.1, 0, 1); a.rotation.z = an + Math.PI / 2; }); }

// kanca: süzülen astronot, tuvalete bakıyor, etrafta süzülen eşyalar
const HOOK_CAM = { pos: [0.45, 1.5, 3.0], look: [0.6, 1.2, -1.5], fov: 50 };
function hookScene(E, lf, A) {
  A.push({ id: "ece", pos: [-0.05, 0.35 + 0.08 * Math.sin(lf / 20), -0.9], roll: 0.18 * Math.sin(lf / 30), blob: false, st: { face: "nervous", arms: "cheer", look: 0.7, legs: "walk", phase: 0.15, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  floatItems(lf, 0.95, 2.05, -1.3, 0.55, 1.3);
}
const hookOv = (a = 1) => all(hookQ("UZAYDA TUVALET", "NASIL ÇALIŞIR?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.45, 1.5, 2.7], look: [0.6, 1.2, -1.5], fov: 50 }], { creep: 0 });
      focusPt = [0.2, 1.2, -1];
      overlay = hookOv();
      break;
    }
    case "nograv": {
      const t = (f - sh.f0) / 30;
      A.push({ id: "ece", pos: [0, 0.4 + t * 0.15, -0.9], roll: t * 0.5, blob: false, st: st(2021, { face: "wow", arms: "cheer", legs: "walk", phase: t * 0.3 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 2.8], look: [0, 1.5, -1], fov: 50 }, { f: sh.f1, pos: [0, 1.6, 2.4], look: [0, 1.5, -1], fov: 50 }]);
      focusPt = [0, 1.5, -0.9];
      overlay = all(line("YERÇEKİMİ", 330, "#ffffff", 130), line("YOK", 450, ACC, 160, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "float": {
      floatItems(f, 0, 1.5, -0.4, 0.8, 1.4); floatDrops(f, 0.1, 1.45, 0.0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.5, 1.6], look: [0, 1.45, -0.6], fov: 48 }, { f: sh.f1, pos: [0.1, 1.5, 1.3], look: [0, 1.45, -0.6], fov: 48 }]);
      focusPt = [0, 1.45, -0.6];
      overlay = all(line("HER ŞEY", 330, "#ffffff", 120), line("HAVADA SÜZÜLÜR", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "how": {
      A.push({ id: "ece", pos: [-0.3, 0.35, -0.9], blob: false, st: st(2021, { face: "think", arms: "chin", legs: "walk", phase: 0.15, look: 0.7 }) });
      FX.push({ kind: "question", pos: [0.15, 2.65, -0.85], size: 0.4 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.5, 2.4], look: [0.6, 1.2, -1.5], fov: 50 }, { f: sh.f1, pos: [0.4, 1.5, 2.1], look: [0.6, 1.2, -1.5], fov: 50 }]);
      focusPt = [0.3, 1.3, -1];
      overlay = all(line("PEKİ NASIL?", 330, ACC, 140));
      break;
    }
    case "air": {
      airflow(f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [TT[0] - 0.3, 1.4, TT[2] + 2.0], look: [TT[0] + 0.15, 0.75, TT[2]], fov: 46 }, { f: sh.f1, pos: [TT[0] - 0.2, 1.35, TT[2] + 1.7], look: [TT[0] + 0.15, 0.75, TT[2]], fov: 46 }]);
      focusPt = [TT[0] + 0.15, 0.8, TT[2]];
      overlay = all(line("SUYLA DEĞİL", 330, "#ff7a6a", 120), line("HAVA AKIMIYLA", 450, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "vacuum": {
      // vakum etraftaki kâğıt parçalarını çeker (3,5 sn sessizlik → ikinci açı)
      const B = sw(5) + 14, c = [TT[0] + 0.2, TT[1] + 0.98, TT[2] + 0.2];
      airflow(f + 7);
      R.bits.forEach((b, i) => { const p = pm(f / 40 + i / 14), an = i * 2.4; const r = 1.0 * (1 - p) + 0.02; put(b, c[0] + Math.cos(an + p * 3) * r, c[1] + Math.sin(an + p * 3) * r * 0.6, c[2] + Math.sin(an) * r * 0.3, 0, Math.max(0.05, 1 - p * 0.8)); b.rotation.set(f / 7 + i, f / 9, 0); });
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [TT[0] - 0.6, 1.5, TT[2] + 2.4], look: [TT[0] + 0.2, 0.9, TT[2]], fov: 48 }, { f: B, pos: [TT[0] - 0.5, 1.45, TT[2] + 2.0], look: [TT[0] + 0.2, 0.9, TT[2]], fov: 48 }])
        : E.camAt(f, [{ f: B, pos: [TT[0] + 1.4, 1.3, TT[2] + 1.4], look: [TT[0] + 0.2, 1.0, TT[2] + 0.2], fov: 46 }, { f: sh.f1, pos: [TT[0] + 1.2, 1.25, TT[2] + 1.1], look: [TT[0] + 0.2, 1.0, TT[2] + 0.2], fov: 46 }]);
      focusPt = c;
      FX.push({ kind: "lines", pos: [c[0] - 0.3, c[1] + 0.3, c[2]], size: 0.6, t: f / 30 });
      overlay = all(line("BİR VAKUM", 330, "#ffffff", 120), line("HER ŞEYİ İÇERİ ÇEKER", 450, ACC, 105, X.span(f, sw(4) - 3, sw(4) + 6)), card("FAN + HAVA AKIŞI", "yerçekimi yerine"));
      break;
    }
    case "hooks": {
      const B = sw(4) + 16;
      A.push({ id: "ece", pos: [TT[0] - 0.05, 0.3, TT[2] + 0.15], blob: false, st: st(2021, { face: "determined", arms: "hip", legs: "sit", look: 0 }) });
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [TT[0] - 0.2, 1.5, TT[2] + 2.8], look: [TT[0], 1.0, TT[2]], fov: 50 }, { f: B, pos: [TT[0] - 0.2, 1.45, TT[2] + 2.4], look: [TT[0], 1.0, TT[2]], fov: 50 }])
        : E.camAt(f, [{ f: B, pos: [TT[0] + 0.1, 0.45, TT[2] + 1.6], look: [TT[0], 0.2, TT[2] + 0.5], fov: 44 }, { f: sh.f1, pos: [TT[0] + 0.1, 0.42, TT[2] + 1.3], look: [TT[0], 0.2, TT[2] + 0.5], fov: 44 }]);
      focusPt = [TT[0], 0.6, TT[2] + 0.4];
      overlay = all(line("AYAKLAR KANCAYA", 330, "#ffffff", 120), line("SÜZÜLMEMEK İÇİN", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "weird": {
      const B = sw(5) + 14;
      A.push({ id: "ece", pos: [0, 0.35, -0.9], blob: false, st: st(2021, { face: f < B ? "sly" : "grin", arms: "whisper", legs: "walk", phase: 0.15, look: 0.2 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 2.6], look: [0, 1.55, -0.9], fov: 50 }, { f: sh.f1, pos: [0, 1.75, 1.1], look: [0, 1.75, -0.9], fov: 46 }]);
      focusPt = [0, 1.7, -0.9];
      overlay = all(line("İŞİN EN TUHAF", 330, "#ffffff", 120), line("KISMI ŞU…", 450, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 6)), note("HAZIR MISIN?", X.span(f, B, B + 6), 760, 1080));
      break;
    }
    case "recycle": {
      // sarı damlalar filtreden geçip maviye dönüşür
      R.drops.forEach((d, i) => { const p = pm(f / 45 + i / 12); const x = 18.9 + p * 2.2; put(d, x, 1.3 + 0.02 * Math.sin(i), -2.2, 0, 1.8); d.material = p < 0.5 ? R.yel || (R.yel = E.mat("#e8c83a", { emissive: "#c0a020", glow: 0.3 })) : R.blu || (R.blu = E.mat("#7ac8ff", { emissive: "#3a90e0", glow: 0.3 })); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [20, 1.5, 1.2], look: [20, 1.2, -2.4], fov: 50 }, { f: sh.f1, pos: [20, 1.5, 0.9], look: [20, 1.2, -2.4], fov: 50 }]);
      focusPt = [20, 1.2, -2.4];
      overlay = all(line("ATIK SU ARITILIR", 330, "#ffffff", 110), line("İÇME SUYU OLUR", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)), card("SU GERİ KAZANIMI", "NASA"));
      break;
    }
    case "coffee": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "ece", pos: [0.1, 0.35, -0.9], blob: false, st: st(2021, { face: "happy", arms: "holdR", legs: "walk", phase: 0.15, look: 0.3 }) });
        put(R.pouch, 0.55, 1.25 + 0.03 * Math.sin(f / 10), -0.75, 0.2, 1.5);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.6, 2.2], look: [0.25, 1.5, -1], fov: 48 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [0.2, 1.4, -0.9];
        overlay = all(line("DÜNKÜ KAHVE", 330, "#ffffff", 120), line("BUGÜN TEKRAR!", 450, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.2, 1.2, -1];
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
