// Düşen karınca: gökdelenden düşse ölür mü? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Haldane, On Being the Right Size (1926).
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "die", "no", "drag", "terminal", "slow", "walk", "big", "small"];
const INKC = "#141018", ACC = "#ffcf3a", CARDBG = "rgba(20,16,24,.88)", SUBC = "#eee8f6";
const BZ = 5;             // cephe ön yüzü (z)
const AZ = BZ + 0.45;     // karıncanın düştüğü düzlem
const Y0 = 62;            // kanca yüksekliği
const CX = 60;            // boyut karşılaştırma sahnesi
const AS = 0.16;          // karınca ölçeği
let R = {};

function makeAnt(E) {
  const g = E.group(null, [0, -50, 0]), b = E.group(g, [0, 0, 0]), c = E.mat("#7a2a1a"), d = E.mat("#5a1a10");
  E.sphere(0.5, c, [-0.75, 0.05, 0], { parent: b, seg: 16, scale: [1.3, 1, 1] });
  E.sphere(0.28, d, [0, 0, 0], { parent: b, seg: 12, scale: [1.3, 1, 1] });
  E.sphere(0.4, c, [0.62, 0.1, 0], { parent: b, seg: 16 });
  for (const s of [-1, 1]) { E.sphere(0.15, E.mat("#ffffff"), [0.88, 0.24, s * 0.18], { parent: b, seg: 10 }); E.sphere(0.08, E.mat("#111111"), [0.99, 0.25, s * 0.2], { parent: b, seg: 8 }); }
  for (const s of [-1, 1]) { const a = E.cyl(0.025, 0.025, 0.6, d, [0.8, 0.6, s * 0.15], { parent: b, seg: 5, center: true }); a.rotation.set(s * 0.4, 0, -0.5); E.sphere(0.05, d, [0.95, 0.88, s * 0.27], { parent: b, seg: 6 }); }
  g.userData.legs = [];
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lg = E.group(b, [-0.15 + i * 0.18, -0.05, s * 0.2]); const l = E.cyl(0.03, 0.025, 0.7, d, [0, -0.25, s * 0.2], { parent: lg, seg: 5, center: true }); l.rotation.x = s * 0.7; lg.userData = { s, i }; g.userData.legs.push(lg); }
  g.userData.body = b;
  return g;
}
function legs(ant, f, mode) { // mode: walk | flail | spread | stand
  ant.userData.legs.forEach((lg) => { const { s, i } = lg.userData; const ph = f * 0.5 + i * 2.1 + (s > 0 ? Math.PI : 0);
    if (mode === "walk") lg.rotation.set(0, 0.45 * Math.sin(ph), 0);
    else if (mode === "flail") lg.rotation.set(s * 0.5 * Math.sin(f * 0.9 + i), 0.5 * Math.sin(f * 0.7 + i * 2), 0);
    else if (mode === "spread") lg.rotation.set(s * 0.9, (i - 1) * 0.5, 0);
    else lg.rotation.set(0, 0, 0); });
}
function makeAnimal(E, kind) {
  const g = E.group(null, [0, -50, 0]);
  if (kind === "fare") { const m = E.mat("#9a9aa8"); E.sphere(0.25, m, [0, 0.22, 0], { parent: g, seg: 14, scale: [1.4, 0.9, 1] }); E.sphere(0.14, m, [0.32, 0.3, 0], { parent: g, seg: 12 }); for (const s of [-1, 1]) E.sphere(0.08, E.mat("#e8a0b0"), [0.3, 0.45, s * 0.1], { parent: g, seg: 8 }); E.cyl(0.015, 0.015, 0.5, m, [-0.55, 0.2, 0], { parent: g, rot: [0, 0, 1.3], center: true, seg: 5 }); }
  if (kind === "kedi") { const m = E.mat("#e8903a"); E.sphere(0.45, m, [0, 0.55, 0], { parent: g, seg: 16, scale: [1.5, 0.85, 0.9] }); E.sphere(0.3, m, [0.65, 0.85, 0], { parent: g, seg: 14 }); for (const s of [-1, 1]) E.cone(0.1, 0.18, m, [0.65, 1.08, s * 0.15], { parent: g, seg: 6 }); for (const x of [-0.4, 0.4]) for (const s of [-1, 1]) E.cyl(0.07, 0.07, 0.4, m, [x, 0, s * 0.22], { parent: g, seg: 6 }); E.cyl(0.05, 0.05, 0.7, m, [-0.8, 0.85, 0], { parent: g, rot: [0, 0, 0.6], center: true, seg: 6 }); }
  if (kind === "fil") { const m = E.mat("#8a8a96"); E.sphere(1.3, m, [0, 2.2, 0], { parent: g, seg: 18, scale: [1.4, 1, 1] }); E.sphere(0.8, m, [1.9, 2.6, 0], { parent: g, seg: 16 }); for (const s of [-1, 1]) E.sphere(0.6, m, [1.7, 2.7, s * 0.75], { parent: g, seg: 12, scale: [0.3, 1, 1] }); E.cyl(0.18, 0.12, 1.6, m, [2.5, 1.8, 0], { parent: g, rot: [0, 0, -0.25], center: true, seg: 8 }); for (const x of [-0.9, 0.9]) for (const s of [-1, 1]) E.cyl(0.32, 0.32, 1.4, m, [x, 0, s * 0.6], { parent: g, seg: 10 }); }
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6aa04a"), 600, 0.25, [0, -0.03, 0]);
  // gökdelen
  const fac = T.facade({ wall: "#9aa8b8", win: "#8ac8f0", shutter: null, floors: 4, cols: 3, door: false }).clone(); fac.needsUpdate = true; fac.repeat.set(1, 22);
  const side = fac.clone(); side.needsUpdate = true;
  E.box(10, 90, 10, [E.mat("#ffffff", { map: side }), E.mat("#ffffff", { map: side }), E.mat("#8a96a6"), E.mat("#8a96a6"), E.mat("#ffffff", { map: fac }), E.mat("#ffffff", { map: fac })], [0, 0, 0]);
  E.label(T.sign("100. KAT", { bg: "#ffcf3a", size: 170 }), 0.62, 0.23, [0.22, Y0 - 0.33, BZ + 0.03], {});
  S.row(-40, -8, -2, { seed: 4 }); S.row(8, 40, -2, { seed: 7 });
  E.box(40, 0.18, 6, E.mat("#ffffff", { map: (() => { const t = T.stone("#c8c0b0").clone(); t.needsUpdate = true; t.repeat.set(12, 2); return t; })() }), [0, 0, BZ + 3]);
  S.clouds({ n: 6, y: 50, z: -120 });
  R.ant = makeAnt(E); R.ant.scale.setScalar(AS);
  R.arrUp = []; for (let i = 0; i < 3; i++) { const a = E.group(null, [0, -50, 0]); E.cyl(0.03, 0.03, 0.5, E.mat("#3a9aff"), [0, 0, 0], { parent: a, seg: 8 }); E.cone(0.09, 0.18, E.mat("#3a9aff"), [0, 0.5, 0], { parent: a, seg: 10 }); R.arrUp.push(a); }
  R.arrDn = E.group(null, [0, -50, 0]); E.cyl(0.02, 0.02, 0.22, E.mat("#ff5a3a"), [0, -0.22, 0], { parent: R.arrDn, seg: 8 }); E.cone(0.06, 0.12, E.mat("#ff5a3a"), [0, -0.34, 0], { parent: R.arrDn, seg: 10, rot: [Math.PI, 0, 0] });
  R.wind = []; for (let i = 0; i < 14; i++) { const w = E.box(0.012, 0.5, 0.012, E.flat("#ffffff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { center: true, noShadow: true }); w.userData.noink = true; R.wind.push(w); }
  R.feather = E.group(null, [0, -50, 0]); E.sphere(0.12, E.mat("#f4f0f8"), [0, 0, 0], { parent: R.feather, seg: 10, scale: [2.2, 0.25, 0.8] }); E.cyl(0.006, 0.006, 0.5, E.mat("#c8b8a0"), [0, 0, 0], { parent: R.feather, rot: [0, 0, Math.PI / 2], center: true, seg: 4 });
  // karşılaştırma sahnesi
  E.box(14, 0.3, 4, E.mat("#d8d0c0", { map: T.stone("#d8d0c0") }), [CX, 0, 0]);
  R.fare = makeAnimal(E, "fare"); R.kedi = makeAnimal(E, "kedi"); R.fil = makeAnimal(E, "fil");
  R.ant2 = makeAnt(E); R.ant2.scale.setScalar(AS);
  R.bars = []; for (let i = 0; i < 4; i++) R.bars.push(E.box(0.5, 1, 0.3, E.mat(["#5ad07a", "#c8d84a", "#ffa03a", "#ff4a3a"][i], { emissive: ["#2a8040", "#808020", "#a05010", "#a02010"][i], glow: 0.25 }), [0, -50, 0], { center: true }));
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.ant, R.ant2, ...R.arrUp, R.arrDn, ...R.wind, R.feather, R.fare, R.kedi, R.fil, ...R.bars); R.ant.scale.setScalar(AS); R.ant2.scale.setScalar(AS); }
// düşen karınca: y konumunda, karın aşağı, yüzü kameraya dönük
function antAt(f, y, mode = "flail", spin = 0) {
  put(R.ant, 0.0, y, AZ, -Math.PI / 2 + 0.5 + spin, AS); R.ant.rotation.x = 0; R.ant.rotation.z = 0.15 * Math.sin(f * 0.2);
  legs(R.ant, f, mode);
}
function wind(f, y, sp = 1) { R.wind.forEach((w, i) => { const u = pm(f * 0.06 * sp + i / R.wind.length); put(w, -0.5 + (i * 0.137 % 1), y - 0.8 + u * 1.8, AZ + 0.1 + (i % 3) * 0.12, 0, 1); }); }
const fallCam = (y, d = 1.3, dx = 0.35) => ({ pos: [dx, y + 0.15, AZ + d], look: [0, y, AZ], fov: 50 });

const HOOK_CAM = fallCam(Y0, 1.25, 0.35);
const hookOv = (a = 1) => hookQ("KARINCA 100. KATTAN", "DÜŞERSE ÖLÜR MÜ?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const y = Y0 - (f - 0) * 0.06;
      antAt(f, y, "flail"); wind(f, y, 1.4);
      const B = sw(3) - 3; // "kattan aşağı" → geniş plan: gökdelen
      if (f < B) { cam = { ...fallCam(y, 1.25 - X.span(f, 0, B) * 0.1, 0.35) }; overlay = all(hookOv()); }
      else { cam = E.camAt(f, [{ f: B, pos: [9, Y0 - 12, BZ + 26], look: [0, Y0 - 20, BZ], fov: 52 }, { f: sh.f1, pos: [9, Y0 - 14, BZ + 24], look: [0, Y0 - 22, BZ], fov: 52 }]);
        const tip = (g, w) => { const k = w / 1080; g.save(); g.strokeStyle = "#ff4a3a"; g.lineWidth = 10 * k; g.beginPath(); g.arc(470 * k, 760 * k, 40 * k, 0, 7); g.stroke(); g.font = FONT(900, 46 * k); g.fillStyle = "#fff"; g.lineWidth = 9 * k; g.strokeStyle = INKC; g.strokeText("KARINCA", 520 * k, 700 * k); g.fillText("KARINCA", 520 * k, 700 * k); g.restore(); };
        overlay = all(line("YÜZÜNCÜ KATTAN", 330, "#ffffff", 120), line("AŞAĞI!", 450, "#ff6a4a", 140), tip); }
      focusPt = [0, y, AZ];
      break;
    }
    case "die": {
      const y = Y0 - 20;
      antAt(f, y, "flail", 0.4); wind(f, y, 1.4);
      FX.push({ kind: "question", pos: [0.12, y + 0.22, AZ + 0.1], size: 0.22 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, ...fallCam(y, 0.95, 0.2) }, { f: sh.f1, ...fallCam(y, 0.85, 0.2) }], { creep: 0.02 });
      focusPt = [0, y, AZ];
      overlay = line("ÖLÜR MÜ?", 360, "#ff6a4a", 160, X.back(X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "no": {
      const y = Y0 - 22;
      antAt(f, y, "spread", 0.4); wind(f, y, 0.8);
      FX.push({ kind: "check", pos: [0.14, y + 0.2, AZ + 0.12], size: 0.2 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, ...fallCam(y, 1.0, -0.2) }, { f: sh.f1, ...fallCam(y, 0.95, -0.2) }], { creep: 0.02 });
      focusPt = [0, y, AZ];
      overlay = stampTxt("HAYIR!", 380, "#2a9a4a", 170, X.span(f, sh.f0, sh.f0 + 8), -0.08);
      break;
    }
    case "drag": {
      const C = sw(9) + 12; // sessizlik: paraşüt gibi süzülme, ikinci açı
      const y = Y0 - 25 - (f - sh.f0) * 0.012;
      antAt(f, y, f < C ? "flail" : "spread"); wind(f, y, f < C ? 1.0 : 0.5);
      const up = X.easeOut(X.span(f, sw(5) - 2, sw(5) + 10));
      R.arrUp.forEach((a, i) => { put(a, -0.09 + i * 0.09, y - 0.42 + 0.02 * Math.sin(f / 4 + i), AZ + 0.05, 0, Math.max(0.001, up * 0.45)); });
      put(R.arrDn, 0.17, y - 0.02, AZ + 0.05, 0, 0.6);
      if (f < C) cam = E.camAt(f, [{ f: sh.f0, ...fallCam(y, 1.5, 0.3) }, { f: C, ...fallCam(y, 1.35, 0.3) }], { creep: 0.02 });
      else cam = E.camAt(f, [{ f: C, pos: [-0.7, y - 0.5, AZ + 1.2], look: [0, y - 0.1, AZ], fov: 50 }, { f: sh.f1, pos: [-0.6, y - 0.5, AZ + 1.1], look: [0, y - 0.1, AZ], fov: 50 }]);
      focusPt = [0, y, AZ];
      const lbl = (g, w) => { const k = w / 1080; g.save(); g.font = FONT(900, 54 * k); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; if (up > 0.5) { g.fillStyle = "#5ab8ff"; g.strokeText("HAVA DİRENCİ ↑", 540 * k, 1430 * k); g.fillText("HAVA DİRENCİ ↑", 540 * k, 1430 * k); } g.fillStyle = "#ff7a5a"; g.font = FONT(900, 40 * k); g.strokeText("AĞIRLIK ↓ (çok az)", 540 * k, 1510 * k); g.fillText("AĞIRLIK ↓ (çok az)", 540 * k, 1510 * k); g.restore(); };
      overlay = all(line("O KADAR HAFİF Kİ", 330, "#ffffff", 115), line("HAVA FRENLİYOR", 450, "#5ab8ff", 120, X.span(f, sw(5) - 3, sw(5) + 6)), lbl);
      break;
    }
    case "terminal": {
      const y = Y0 - 30 - (f - sh.f0) * 0.012;
      antAt(f, y, "spread"); wind(f, y, 0.7);
      cam = E.camAt(f, [{ f: sh.f0, ...fallCam(y - 0.3, 1.6, 0.4) }, { f: sh.f1, ...fallCam(y - 0.3, 1.5, 0.4) }], { creep: 0.02 });
      focusPt = [0, y, AZ];
      const p = X.span(f, sh.f0, sh.f1 - 10);
      const graph = (g, w) => { const k = w / 1080, x0 = 170 * k, y0 = 1560 * k, W = 740 * k, H = 300 * k; g.save(); g.fillStyle = "rgba(14,18,30,.82)"; g.beginPath(); g.roundRect(x0 - 50 * k, y0 - H - 70 * k, W + 100 * k, H + 130 * k, 24 * k); g.fill();
        g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(x0, y0 - H); g.lineTo(x0, y0); g.lineTo(x0 + W, y0); g.stroke();
        g.strokeStyle = ACC; g.lineWidth = 12 * k; g.lineCap = "round"; g.beginPath(); for (let i = 0; i <= 60 * p; i++) { const t = i / 60, v = 1 - Math.exp(-t * 6); const xx = x0 + t * W, yy = y0 - v * H * 0.85; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
        g.font = FONT(900, 34 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText("HIZ", x0 + 14 * k, y0 - H - 24 * k); g.textAlign = "right"; g.fillText("ZAMAN →", x0 + W, y0 + 44 * k);
        if (p > 0.6) { g.setLineDash([14 * k, 12 * k]); g.strokeStyle = "#ff6a5a"; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(x0, y0 - H * 0.85); g.lineTo(x0 + W, y0 - H * 0.85); g.stroke(); g.setLineDash([]); g.fillStyle = "#ff8a7a"; g.textAlign = "left"; g.fillText("SON HIZ", x0 + W * 0.55, y0 - H * 0.85 - 18 * k); }
        g.restore(); };
      overlay = all(line("BELLİ BİR HIZDAN SONRA", 330, "#ffffff", 100), line("HIZLANAMIYOR", 450, ACC, 125, X.span(f, sw(6) - 3, sw(6) + 6)), graph);
      break;
    }
    case "slow": {
      const y = 6 - (f - sh.f0) * 0.01;
      antAt(f, y, "spread");
      put(R.feather, 0.42, y + 0.05 + 0.04 * Math.sin(f / 9), AZ - 0.1, 0.4, 0.55); R.feather.rotation.z = 0.3 * Math.sin(f / 12);
      cam = E.camAt(f, [{ f: sh.f0, ...fallCam(y, 1.5, 0.5) }, { f: sh.f1, ...fallCam(y, 1.4, 0.5) }], { creep: 0.02 });
      cam.look[0] = 0.22;
      focusPt = [0.2, y, AZ];
      overlay = all(line("BU SON HIZ", 330, "#ffffff", 125), line("ÇOK DÜŞÜK", 450, "#5ad08a", 135, X.span(f, sw(6) - 3, sw(6) + 6)), card("TÜY GİBİ SÜZÜLÜYOR", "Karınca için son hız çok düşük"));
      break;
    }
    case "walk": {
      const L = sw(2) - 2; // "değiyor"
      const tL = X.span(f, sh.f0, L);
      if (f < L) { antAt(f, 0.18 + 1.2 * (1 - tL), "spread"); R.ant.position.z = BZ + 1.6; }
      else { const wx = (f - L) * 0.005; put(R.ant, wx, 0.18 + 0.05 * 0, BZ + 1.6, -0.25, AS); legs(R.ant, f, "walk"); if (f < L + 12) FX.push({ kind: "dust", t: X.span(f, L, L + 12), pos: [0, 0.22, BZ + 1.7], size: 0.35 }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 0.45, BZ + 2.6], look: [0.05, 0.4, BZ + 1.6], fov: 50 }, { f: sh.f1, pos: [0.45, 0.42, BZ + 2.5], look: [0.25, 0.32, BZ + 1.6], fov: 50 }]);
      if (f >= L) { const wx = (f - L) * 0.005; cam.pos[0] += wx; cam.look[0] += wx; }
      focusPt = [0.1, 0.2, BZ + 1.6];
      overlay = all(line("YERE HAFİFÇE DEĞİYOR", 330, "#ffffff", 105), line("YÜRÜMEYE DEVAM!", 450, "#5ad08a", 120, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "big": {
      put(R.ant2, CX - 3.2, 0.32, 0.6, -0.4, 0.5); legs(R.ant2, f, "stand");
      put(R.fare, CX - 2.0, 0.3, 0.4, -0.3, 1.3); put(R.kedi, CX - 0.5, 0.3, 0.3, -0.3, 1.1); put(R.fil, CX + 1.9, 0.3, -0.4, -0.5, 0.62);
      const p = X.smooth(X.span(f, sh.f0 + 4, sw(7) + 6));
      [[CX - 3.2, 0.15], [CX - 2.0, 0.4], [CX - 0.5, 0.7], [CX + 1.9, 1.0]].forEach(([x, h], i) => { const hh = Math.max(0.05, 3.6 * h * p); put(R.bars[i], x, 0.3 + hh / 2, -1.7, 0, [1.4, hh, 1]); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX - 0.65, 1.0, 13.5], look: [CX - 0.65, 0.6, 0], fov: 50 }, { f: sh.f1, pos: [CX - 0.65, 1.0, 13.0], look: [CX - 0.65, 0.6, 0], fov: 50 }]);
      focusPt = [CX, 2, 0];
      overlay = all(line("NE KADAR BÜYÜKSEN", 330, "#ffffff", 110), line("O KADAR TEHLİKELİ", 450, "#ff5a3a", 115, X.span(f, sw(5) - 3, sw(5) + 6)), note("YÜKSEKTEN ATLAMA!", X.span(f, sw(7), sw(7) + 6), 540, 1520));
      break;
    }
    case "small": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.ant, 0.0, 0.18, BZ + 1.6, -0.6 + 0.1 * Math.sin(f / 8), AS); legs(R.ant, f, "stand");
        FX.push({ kind: "stars", t: f / 30, pos: [0.0, 0.42, BZ + 1.65], size: 0.35 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 0.35, BZ + 2.4], look: [0.0, 0.3, BZ + 1.6], fov: 50 }, { f: LOOP, pos: [0.25, 0.35, BZ + 2.2], look: [0.0, 0.3, BZ + 1.6], fov: 50 }]);
        focusPt = [0, 0.2, BZ + 1.6];
        overlay = all(line("KÜÇÜK OLMANIN DA", 330, "#ffffff", 115), line("AVANTAJLARI VAR", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        antAt(f, Y0, "flail"); wind(f, Y0, 1.4);
        cam = { ...HOOK_CAM };
        focusPt = [0, Y0, AZ];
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
