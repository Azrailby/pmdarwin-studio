// Pompeii'nin son saatleri — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica; Pompeii Arkeoloji Parkı.
// HASSAS KONU: beden/ceset gösterilmez; ölüm sembolik (sönen ışıklar, boş sokak, gri bulut).
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "noon", "erupt", "ash", "roofs", "stay", "morning", "flow", "hours", "mistake"];
const INKC = "#1a1210", ACC = "#ff9a3a", CARDBG = "rgba(30,18,14,.88)", SUBC = "#f6e2d0";
const VZ = -70; // Vezüv (z)
let R = {};

function makeColumn(E) {
  const g = E.group(null, [0, -50, 0]), M = [E.mat("#6a625c"), E.mat("#7a716a"), E.mat("#5a524c")];
  g.userData.puffs = [];
  for (let i = 0; i < 14; i++) { const y = i * 2.6, r = 3 + i * 0.25; const s = E.sphere(r, M[i % 3], [Math.sin(i * 1.7) * 1.2, y, Math.cos(i * 2.1) * 1.0], { seg: 14 }); g.add(s); s.castShadow = false; g.userData.puffs.push(s); }
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const s = E.sphere(6 + (i % 3), M[i % 3], [Math.cos(a) * 11, 36 + (i % 2) * 2, Math.sin(a) * 6], { seg: 14 }); g.add(s); s.castShadow = false; g.userData.puffs.push(s); }
  E.sphere(9, M[1], [0, 38, 0], { parent: g, seg: 14 }).castShadow = false;
  return g;
}
function makeFlow(E) {
  const g = E.group(null, [0, -50, 0]), M = [E.mat("#8a807a"), E.mat("#a09690"), E.mat("#706660")];
  for (let i = 0; i < 34; i++) { const x = -30 + (i % 12) * 5.5, row = Math.floor(i / 12); const s = E.sphere(4 + (i % 4), M[i % 3], [x, 3 + row * 5 + (i % 3), -row * 4], { seg: 12 }); s.castShadow = false; g.add(s); }
  return g;
}
function romanHouse(E, x, z, w, wall, o = {}) {
  const g = E.group(null, [x, 0, z]); const T = E.T;
  E.box(w, 3.4, 5, E.mat(wall, { map: T.plaster(wall) }), [0, 0, 0], { parent: g });
  E.box(w + 0.3, 0.25, 5.3, E.mat("#d8c8a8"), [0, 3.35, 0], { parent: g });
  const roof = E.box(w + 0.4, 0.3, 5.6, E.mat("#b85a3a", { map: T.roof("#b85a3a") }), [0, 3.6, 0], { parent: g }); roof.rotation.x = 0.12;
  E.box(1.1, 2.1, 0.08, E.mat("#5a3a22", { map: T.wood("#5a3a22") }), [o.door ?? -w * 0.2, 0, 2.52], { parent: g });
  const wins = []; for (const wx of [w * 0.15, w * 0.35]) wins.push(E.box(0.6, 0.6, 0.06, E.mat("#2a2018", { emissive: "#ffb040", glow: 0 }).clone(), [wx, 1.9, 2.52], { parent: g }));
  g.userData.roof = roof; g.userData.wins = wins;
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.cobble("#b8a88a"), 600, 0.3, [0, -0.02, 0]);
  E.ground(T.dirt("#8a7a5a"), 300, 0.1, [0, -0.05, -60]);
  // Vezüv
  E.cone(48, 30, E.mat("#6a5a4a"), [0, -1, VZ], { seg: 24 }).castShadow = false;
  E.cone(36, 30, E.mat("#7a6a52"), [-55, -1, VZ - 30], { seg: 9 }).castShadow = false;
  E.cone(40, 24, E.mat("#76664e"), [55, -1, VZ - 20], { seg: 9 }).castShadow = false;
  for (let i = 0; i < 14; i++) S.tree(-26 + i * 4, -22 - (i % 3) * 3, { type: "pine", s: 1.2 });
  S.clouds({ n: 5, y: 50, z: -140 });
  R.col = makeColumn(E); R.flow = makeFlow(E);
  // şehir: ön sıra evler (z = -8), arka sıra (z = -16)
  R.houses = [romanHouse(E, -8, -8, 5, "#e8c89a"), romanHouse(E, -2, -8, 5.5, "#d89a6a", { door: -1.6 }), romanHouse(E, 4.2, -8, 5.5, "#e8d8b8"), romanHouse(E, 10.2, -8, 5, "#c88a5a")];
  for (let i = 0; i < 5; i++) romanHouse(E, -12 + i * 6, -16, 5.4, ["#d8b088", "#e8d0a8", "#c8906a", "#e0c090", "#d0a070"][i]);
  // sütunlu kapı (şehir çıkışı, x = 18)
  for (const z of [-1.4, 1.4]) E.cyl(0.3, 0.34, 4.2, E.mat("#efe6d4", { map: T.marble("#efe6d4") }), [18, 0, z], { seg: 14 });
  E.box(0.9, 0.6, 3.6, E.mat("#e6dcc6"), [18, 4.2, 0]);
  // taş/kül parçaları
  R.ash = []; for (let i = 0; i < 70; i++) R.ash.push(E.sphere(i % 5 ? 0.04 : 0.09, E.mat(i % 5 ? "#9a948e" : "#d8d0c4"), [0, -50, 0], { seg: 6 }));
  R.ashLayer = E.box(30, 0.08, 14, E.mat("#a8a29a"), [0, -50, 0]);
  E.actor("marcus", { skin: "#d8a880", shirt: "#e8dcc0", pants: "#b8a888", belt: "#8a4a2a", hair: "short", hairCol: "#2a1a10", seed: 791 });
  E.actor("julia", { skin: "#e9c3a0", shirt: "#b84a4a", dress: true, pants: "#b84a4a", hair: "bun", hairCol: "#3a2014", seed: 792 });
  E.actor("tullus", { skin: "#c98f66", shirt: "#6a8a5a", pants: "#8a7a5a", hair: "short", hairCol: "#1a1a1a", beard: true, seed: 793 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() {
  hide(R.col, R.flow, R.ashLayer); R.ash.forEach((a) => (a.position.y = -50));
  R.houses.forEach((h) => { h.userData.roof.rotation.x = 0.12; h.userData.roof.position.y = 3.6 + 0.15; h.userData.wins.forEach((w) => (w.material.emissiveIntensity = 0)); });
}
function column(grow, f) { put(R.col, 0, 29, VZ, f * 0.002, 0.62); R.col.userData.puffs.forEach((p, i) => { const on = Math.max(0, Math.min(1, grow * 24 - i * 0.9)); p.scale.setScalar(Math.max(0.001, on * (1 + 0.04 * Math.sin(f / 9 + i)))); }); }
function ashFall(f, cx, cz, n = 70, sp = 0.09) { R.ash.forEach((a, i) => { if (i >= n) return; const t = pm(f * sp / 6 + i * 0.137); a.position.set(cx - 4 + ((i * 53) % 80) / 10, 6 - t * 6.2, cz - 2 + ((i * 29) % 50) / 10); }); }

// kanca: sokakta Marcus, arkada Vezüv ve yükselen bulut (lf < 0 → bulut biraz daha küçük)
const HOOK_CAM = { pos: [0.4, 1.5, 8.5], look: [0, 9.5, -40], fov: 54 };
function hookScene(E, lf, A) {
  column(0.55 + lf * 0.002, lf);
  A.push({ id: "marcus", pos: [0.85, 0, 5.1], flip: true, st: { face: "shock", arms: "point", look: -0.4, blink: 0, bob: 0, tilt: 0, headTilt: -4 } });
}
const clock = (hr, a = 1, x = 860, y = 760, lab = "") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k);
  g.fillStyle = "#fff8ea"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.arc(0, 0, 105 * k, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(Math.sin(an) * 82 * k, -Math.cos(an) * 82 * k); g.lineTo(Math.sin(an) * 96 * k, -Math.cos(an) * 96 * k); g.stroke(); }
  const ha = (hr % 12) / 12 * Math.PI * 2, ma = (hr % 1) * Math.PI * 2; g.lineCap = "round";
  g.lineWidth = 12 * k; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ha) * 52 * k, -Math.cos(ha) * 52 * k); g.stroke();
  g.lineWidth = 8 * k; g.strokeStyle = "#c0302a"; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ma) * 80 * k, -Math.cos(ma) * 80 * k); g.stroke();
  if (lab) { g.font = FONT(900, 46 * k); g.textAlign = "center"; g.fillStyle = "#fff"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.strokeText(lab, 0, 160 * k); g.fillText(lab, 0, 160 * k); }
  g.restore(); };
// zaman çizgisi: patlama → saatler → sabah gaz bulutu
const timeline = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; const x0 = 120 * k, x1 = 960 * k, y = 700 * k;
  g.fillStyle = "rgba(20,14,10,.8)"; g.beginPath(); g.roundRect(70 * k, 560 * k, 940 * k, 290 * k, 26 * k); g.fill();
  g.lineWidth = 16 * k; g.strokeStyle = "#5a5048"; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.strokeStyle = "#5ad08a"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * 0.82 * p, y); g.stroke();
  g.fillStyle = "#c0302a"; g.beginPath(); g.arc(x1 - 60 * k, y, 22 * k, 0, 7); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "center"; g.fillStyle = "#fff"; g.fillText("ÖĞLE: PATLAMA", x0 + 120 * k, y - 50 * k); g.fillText("SABAH: GAZ", x1 - 110 * k, y - 50 * k);
  g.fillStyle = "#5ad08a"; g.font = FONT(900, 52 * k); g.fillText("KAÇMAK İÇİN SAATLER", w / 2, y + 90 * k); g.restore(); };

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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.4, 1.6, 7.8], look: [0, 9.8, -40], fov: 54 }], { creep: 0 });
      focusPt = [0, 9.5, -40];
      overlay = all(hookQ("POMPEİİ'DE OLSAYDIN", "KAÇ SAATİN VARDI?"), card("MS 79 · POMPEİİ", "Vezüv yanardağının eteğinde"));
      break;
    }
    case "noon": {
      column(0.55 + (f - sh.f0) * 0.005, f);
      A.push({ id: "julia", pos: [1.2, 0, 1.2], st: st(792, { face: "wow", arms: "point", look: -0.3 }), flip: true });
      A.push({ id: "marcus", pos: [-1.0, 0, 0.8], st: st(791, { face: "shock", arms: "hang", look: 0.3 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 6.5], look: [0, 8, -30], fov: 50 }, { f: sh.f1, pos: [0, 1.5, 5.2], look: [0, 10, -30], fov: 50 }]);
      focusPt = [0, 3, 0];
      overlay = all(line("ÖĞLE VAKTİ", 330, "#ffffff", 120), line("DEV BİR BULUT", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)), clock(12, X.span(f, sh.f0, sh.f0 + 8), 850, 790));
      break;
    }
    case "erupt": {
      column(1, f); const sk = E.shake(f, sh.f0 + 4, 0.5, 20);
      flash = 0.6 * (1 - X.span(f, sh.f0 + 3, sh.f0 + 14));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0 + sk[0], 6 + sk[1], -8], look: [0, 40, VZ], fov: 54 }, { f: sh.f1, pos: [0 + sk[0], 6 + sk[1], -12], look: [0, 42, VZ], fov: 54 }], { creep: 0 });
      focusPt = [0, 40, VZ];
      FX.push({ kind: "burst", pos: [0, 32, VZ + 10], size: 22 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)), opt: { col: "#ffb040" } });
      overlay = all(stampTxt("VEZÜV PATLADI!", 380, "#c0302a", 110, X.span(f, sh.f0 + 3, sh.f0 + 10), -0.06));
      light = "dramatic";
      break;
    }
    case "ash": {
      column(1, f); ashFall(f, 0, 0.5);
      put(R.ashLayer, 0, 0.0 + 0.0, -2, 0, 1); R.ashLayer.scale.y = 0.2 + X.span(f, sh.f0, sh.f1) * 1.2;
      A.push({ id: "julia", pos: [-0.6, 0, 1.0], st: st(792, { face: "scared", arms: "up", look: 0.2 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.7, 5.2], look: [0, 2.6, -6], fov: 50 }, { f: sh.f1, pos: [0.9, 1.9, 4.4], look: [0, 2.8, -6], fov: 50 }]);
      focusPt = [-0.6, 1.4, 1];
      light = "dramatic";
      overlay = all(tint("#3a3430", 0.25), line("SAATLERCE", 330, "#ffffff", 120), line("TAŞ VE KÜL YAĞDI", 450, "#c8c0b8", 110, X.span(f, sw(3) - 3, sw(3) + 6)), clock(13 + 4 * X.span(f, sh.f0, sh.f1), 1, 860, 800));
      break;
    }
    case "roofs": {
      // dam çöker, insanlar kapıya doğru kaçar
      const B = sw(2) - 4, h = R.houses[1];
      ashFall(f, -2, -4);
      const c = X.easeIn(X.span(f, sh.f0 + 4, sh.f0 + 18)); h.userData.roof.rotation.x = 0.12 + c * 0.5; h.userData.roof.position.y = 3.75 - c * 1.8;
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [-1.5, 2.6, 2.5], look: [-2, 3.2, -8], fov: 48 }, { f: B, pos: [-1.6, 2.5, 2.0], look: [-2, 3.0, -8], fov: 48 }], { creep: 0 });
        FX.push({ kind: "dust", pos: [-2, 3.0, -5.2], size: 4 * X.span(f, sh.f0 + 10, sh.f0 + 22), t: X.span(f, sh.f0 + 10, sh.f0 + 30) });
      } else {
        const run = (f - B) / 30;
        A.push({ id: "marcus", pos: [10 + run * 2.6, 0, 1.0], yaw: Math.PI / 2 * 0, st: { ...st(791, { face: "scared", arms: "reach" }), legs: "run", phase: f / 14 }, flip: true });
        A.push({ id: "julia", pos: [8.8 + run * 2.6, 0, 0.2], st: { ...st(792, { face: "scared", arms: "reach" }), legs: "run", phase: f / 14 + 0.5 }, flip: true });
        A.push({ id: "tullus", pos: [7.6 + run * 2.5, 0, 1.6], st: { ...st(793, { face: "nervous", arms: "hold", prop: { kind: "bag" } }), legs: "run", phase: f / 15 + 0.2 }, flip: true });
        cam = E.camAt(f, [{ f: B, pos: [13, 1.7, 7.5], look: [12, 1.6, 0], fov: 50 }, { f: sh.f1, pos: [15.5, 1.7, 7.0], look: [15, 1.6, 0], fov: 50 }]);
        focusPt = [12, 1.3, 1];
      }
      light = "dramatic";
      overlay = all(tint("#3a3430", 0.2), line("DAMLAR ÇÖKTÜ", 330, "#ffffff", 120), line("ÇOĞU KAÇTI", 450, "#5ad08a", 130, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "stay": {
      ashFall(f, 4, -3);
      const h = R.houses[2]; h.userData.wins.forEach((w) => (w.material.emissiveIntensity = 1.2));
      const walk = X.span(f, sh.f0, sh.f1 - 10);
      A.push({ id: "tullus", pos: [3.1 + walk * 0.0, 0, -2.8 - walk * 1.2], st: { ...st(793, { face: "nervous", arms: "hang" }), legs: "walk", phase: f / 16 }, scale: 1 - walk * 0.15 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [5.2, 1.8, 3.2], look: [3.6, 1.7, -5], fov: 48 }, { f: sh.f1, pos: [5.0, 1.8, 2.5], look: [3.6, 1.7, -5], fov: 48 }]);
      focusPt = [3.4, 1.4, -4.5];
      light = "dramatic";
      overlay = all(tint("#3a3430", 0.25), line("KALANLAR", 330, "#ffffff", 120), line("EVLERİNE SIĞINDI", 450, ACC, 110, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "morning": {
      column(1, f); put(R.ashLayer, 0, 0, -2, 0, 1); R.ashLayer.scale.y = 1.5;
      R.houses[2].userData.wins.forEach((w) => (w.material.emissiveIntensity = 1.2));
      cam = E.camAt(f, [{ f: sh.f0, pos: [6, 2.0, 7], look: [2, 6, -30], fov: 50 }, { f: sh.f1, pos: [5, 2.0, 6], look: [1, 7, -30], fov: 50 }]);
      focusPt = [2, 3, -8];
      light = "golden";
      overlay = all(tint("#3a2a20", 0.2), line("ASIL TEHLİKE", 330, "#ffffff", 110), line("ERTESİ SABAH", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 6)), clock(7, 1, 860, 800, "SABAH"));
      break;
    }
    case "flow": {
      const t = X.span(f, sh.f0, sh.f1); put(R.flow, 0, 0, -50 + t * 50, 0, 1.5 + t * 0.5);
      put(R.ashLayer, 0, 0, -2, 0, 1); R.ashLayer.scale.y = 1.5;
      const off = X.span(f, sw(6), sw(9)); R.houses.forEach((h, i) => h.userData.wins.forEach((w) => (w.material.emissiveIntensity = i === 2 ? 1.2 * (1 - off) : 0)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [5, 2.2, 8], look: [0, 6, -30], fov: 52 }, { f: sh.f1, pos: [5.5, 2.4, 9.5], look: [0, 4, -20], fov: 52 }]);
      focusPt = [0, 4, -20];
      light = ["golden", "dramatic", t];
      overlay = all(tint("#2a2220", 0.15 + t * 0.3), line("YÜZLERCE DERECE", 330, "#ffb070", 110), line("GAZ VE KÜL BULUTU", 450, "#ffffff", 100, X.span(f, sw(2) - 3, sw(2) + 6)), note("DAKİKALAR İÇİNDE", X.span(f, sw(6), sw(6) + 6), 700, 600, "#ffd0a0", "#8a1a10"));
      break;
    }
    case "hours": {
      // hayatta kalanlar yolda; üstte zaman çizgisi
      const run = (f - sh.f0) / 30;
      A.push({ id: "marcus", pos: [24 + run * 1.2, 0, 1.0], st: { ...st(791, { face: "determined", arms: "hang" }), legs: "walk", phase: f / 16 } , flip: true });
      A.push({ id: "julia", pos: [23 + run * 1.2, 0, 0.2], st: { ...st(792, { face: "sad", arms: "hang" }), legs: "walk", phase: f / 16 + 0.5 }, flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [26, 1.6, 6.5], look: [23.5, 1.8, -2], fov: 50 }, { f: sh.f1, pos: [27, 1.6, 6.0], look: [24.5, 1.8, -2], fov: 50 }]);
      focusPt = [24, 1.4, 0.6];
      overlay = all(line("KAÇMAK İÇİN", 330, "#ffffff", 120), line("SAATLER VARDI", 450, "#5ad08a", 120), timeline(X.smooth(X.span(f, sh.f0, sh.f1 - 6)), X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "mistake": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.ashLayer, 0, 0, -2, 0, 1); R.ashLayer.scale.y = 1.5;
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.8, 3.5], look: [-2, 2.0, -8], fov: 48 }, { f: LOOP, pos: [0.4, 1.5, 8.5], look: [0, 9.5, -40], fov: 54 }]);
        focusPt = [-2, 2, -8];
        light = "dramatic";
        overlay = all(tint("#2a2220", 0.35), stampTxt("KALMAK HATAYDI", 420, "#c0302a", 110, X.span(f, sh.f0 + 2, sh.f0 + 10), -0.05));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.4, 1.5, 8.5], look: [0, 9.5, -40], fov: 54 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 9.5, -40];
        light = ["dramatic", "day", back];
        overlay = all(tint("#2a2220", 0.35 * (1 - back)), hookQ("POMPEİİ'DE OLSAYDIN", "KAÇ SAATİN VARDI?", back), card("MS 79 · POMPEİİ", "Vezüv yanardağının eteğinde", back));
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
