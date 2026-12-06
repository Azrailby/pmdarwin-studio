// Patlamış mısır: tane neden patlar? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Virot & Ponomarenko 2015, J. R. Soc. Interface.
export const meta = { fps: 30 };
const BEGEN_KELIME = 24, CTA_Y = 0.068;

const NAMES = ["hook", "why", "water", "steam", "pressure", "burst", "foam", "pat"];
const INKC = "#1a1208", ACC = "#ffc93a", CARDBG = "rgba(30,20,10,.88)", SUBC = "#f6ead0";
const KX = 0, KZ = 0;        // mutfak: tava ocağın üstünde
const PY = 1.12;             // tava tabanı yüksekliği
const LX = 40, LY = 0;       // dev tane stüdyosu
let R = {};

function makeKernel(E, s = 1) { // küçük mısır tanesi (damla biçimli)
  const g = E.group(null, [0, -50, 0]), in1 = E.group(g, [0, 0, 0]);
  E.sphere(0.035 * s, E.mat("#f0a828"), [0, 0.035 * s, 0], { parent: in1, seg: 12, scale: [1, 1.15, 0.75] });
  E.cone(0.022 * s, 0.03 * s, E.mat("#c87a20"), [0, -0.005 * s, 0], { parent: in1, seg: 8, rot: [Math.PI, 0, 0] });
  E.sphere(0.012 * s, E.mat("#fff0b0"), [0, 0.05 * s, 0.022 * s], { parent: in1, seg: 8 });
  return g;
}
function makePop(E, s = 1) { // patlamış mısır
  const g = E.group(null, [0, -50, 0]), w = [E.mat("#fff8e8"), E.mat("#f6ecd0")];
  [[0, 0.05, 0, 0.045], [0.04, 0.07, 0.01, 0.035], [-0.035, 0.075, -0.01, 0.038], [0.01, 0.1, 0.02, 0.033], [0.0, 0.06, 0.035, 0.03], [-0.02, 0.04, -0.03, 0.03]]
    .forEach(([x, y, z, r], i) => E.sphere(r * s, w[i % 2], [x * s, y * s, z * s], { parent: g, seg: 10 }));
  E.sphere(0.02 * s, E.mat("#f0a828"), [0.0, 0.02 * s, -0.02 * s], { parent: g, seg: 8 });
  return g;
}
function halfSphere(E, mat, phi0, phiLen) { const m = new E.THREE.Mesh(new E.THREE.SphereGeometry(1, 32, 24, phi0, phiLen), mat); return m; }

export function build(E) {
  const { S, T, THREE } = E;
  // ---- mutfak ----
  S.room({ x: KX, z: KZ - 1, w: 7, d: 5, h: 3.6, wall: T.tiles("#f4efe4", "#e2d8c4", 10), floor: T.tiles("#c8b89a", "#a89878", 6), door: false, window: true });
  E.ground(T.tiles("#c8b89a", "#a89878", 6), 60, 0.3, [KX, -0.02, KZ]);
  S.counter(KX, KZ - 0.2, { w: 4, col: "#6a4a32", top: "#e8e0d0" });
  E.box(0.9, 0.05, 0.7, E.mat("#2a2a30"), [KX, 1.18, KZ - 0.2]); // ocak plakası
  R.flames = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; R.flames.push(E.cone(0.03, 0.07, E.mat("#4a8aff", { emissive: "#2a6aff", glow: 1.2 }), [KX + Math.cos(a) * 0.37, 1.2, KZ - 0.2 + Math.sin(a) * 0.37], { seg: 6 })); }
  const pan = E.group(null, [KX, PY + 0.1, KZ - 0.2]);
  E.cyl(0.36, 0.33, 0.03, E.mat("#2e2e34"), [0, 0, 0], { parent: pan, seg: 32 });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.12, 32, 1, true), E.mat("#3a3a42", { side: THREE.DoubleSide })); wall.position.y = 0.06; E.add(wall, pan);
  E.box(0.5, 0.04, 0.06, E.mat("#1a1a1e"), [0.6, 0.08, 0], { parent: pan, center: true });
  R.panY = PY + 0.13;
  S.window(KX + 1.6, 1.6, KZ - 3.45, {});
  E.box(0.8, 0.5, 0.35, E.mat("#d8a040"), [KX - 1.3, 1.18, KZ - 0.4]); // mısır kesesi
  E.label(T.sign("MISIR", { bg: "#f6e2a0", size: 120 }), 0.6, 0.22, [KX - 1.3, 1.43, KZ - 0.22]);
  R.kernels = []; R.pops = [];
  for (let i = 0; i < 14; i++) { R.kernels.push(makeKernel(E, 1.4)); R.pops.push(makePop(E, 1.3)); }
  R.bowl = E.group(null, [0, -50, 0]);
  const bw = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), E.mat("#d84a3a", { side: THREE.DoubleSide })); bw.position.y = 0.3; E.add(bw, R.bowl);
  for (let i = 0; i < 16; i++) { const p = makePop(E, 1.6); const a = i * 2.4, r = 0.06 + (i % 4) * 0.05; p.position.set(Math.cos(a) * r, 0.28 + (i % 3) * 0.04, Math.sin(a) * r); R.bowl.add(p); }
  R.stool = E.box(0.55, 0.42, 0.45, E.mat("#c8803a", { map: T.wood("#c8803a") }), [KX - 0.5, 0, KZ + 0.62]);
  E.actor("cocuk", { build: "kid", skin: "#f0c8a0", shirt: "#3a8ad0", pants: "#3a3f5a", hair: "spiky", hairCol: "#5a3a20", seed: 2611 });

  // ---- dev tane stüdyosu ----
  S.room({ x: LX, z: -1, w: 9, d: 6, h: 6, wall: T.wallpaper("#2a2238", "#322a44", "dots"), floor: T.planks("#3a3040"), door: false, window: false });
  E.ground(T.planks("#3a3040"), 40, 0.3, [LX, -0.02, 0]);
  E.cyl(1.9, 1.7, 0.18, E.mat("#2e2e34"), [LX, 0.55, 0], { seg: 40 }); // dev tava
  E.cyl(1.2, 1.3, 0.55, E.mat("#1e1e24"), [LX, 0, 0], { seg: 24 });    // ocak gövdesi
  R.bigFlames = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; R.bigFlames.push(E.cone(0.12, 0.35, E.mat("#ff8a2a", { emissive: "#ff5a10", glow: 1.3 }), [LX + Math.cos(a) * 1.35, 0.25, Math.sin(a) * 1.35 + 0.1], { seg: 6 })); }
  // kesitli tane (kabuk arka yarısı + kesit yüzü)
  const K = E.group(null, [LX, 1.95, 0]); R.K = K;
  const shellM = E.mat("#e8901e", { side: THREE.DoubleSide });
  const back = halfSphere(E, shellM, Math.PI, Math.PI); back.scale.set(1, 1.25, 0.8); E.add(back, K);
  R.rim = E.cyl(1, 1, 0.05, E.mat("#d07a14"), [0, 0, 0], { parent: K, seg: 48, rot: [Math.PI / 2, 0, 0], center: true }); R.rim.scale.set(1.0, 1, 1.25);
  R.face = E.cyl(0.86, 0.86, 0.06, E.mat("#f6ecd2"), [0, 0, 0.01], { parent: K, seg: 48, rot: [Math.PI / 2, 0, 0], center: true }); R.face.scale.set(1, 1, 1.25);
  E.cone(0.32, 0.45, E.mat("#b8701a"), [0, -1.42, 0], { parent: K, seg: 16, rot: [Math.PI, 0, 0] });
  R.drops = []; for (let i = 0; i < 9; i++) R.drops.push(E.sphere(0.1, E.mat("#4aa8ff", { emissive: "#1a6ad0", glow: 0.35 }), [0, -50, 0], { seg: 10 }));
  R.steam = []; for (let i = 0; i < 14; i++) { const s = E.sphere(0.11, E.mat("#ffffff", { transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 10 }); R.steam.push(s); }
  // dış görünüş: iki yarım (patlamada ayrılır)
  const half = (phi) => { const g = E.group(null, [0, -50, 0]); const m = halfSphere(E, E.mat("#ee9a22", { side: THREE.DoubleSide }), phi, Math.PI); m.scale.set(1, 1.25, 0.8); E.add(m, g); E.sphere(0.25, E.mat("#ffe08a"), [0, 0.65, 0.55], { parent: g, seg: 10, scale: [1, 1.3, 0.5] }).visible = phi < 1; return g; };
  R.hL = half(Math.PI / 2 * 0 + Math.PI); R.hR = half(0); // R.hR: x<0 değil — phi 0..π → z≥0 yarısı; aşağıda dönüşle sol/sağ yaparız
  R.hL.children[0].rotation.y = Math.PI / 2; R.hR.children[0].rotation.y = Math.PI / 2;
  R.foam = E.group(null, [0, -50, 0]);
  const fm = [E.mat("#fffaf0"), E.mat("#f8eed8"), E.mat("#fff4dc")];
  for (let i = 0; i < 22; i++) { const a = i * 2.399, el = Math.acos(1 - 2 * ((i + 0.5) / 22)); const r = 0.75; E.sphere(0.42 + (i % 3) * 0.08, fm[i % 3], [Math.sin(el) * Math.cos(a) * r, Math.cos(el) * r, Math.sin(el) * Math.sin(a) * r], { parent: R.foam, seg: 14 }); }
  E.sphere(0.85, fm[0], [0, 0, 0], { parent: R.foam, seg: 18 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() {
  hide(...R.kernels, ...R.pops, R.bowl, ...R.drops, ...R.steam, R.hL, R.hR, R.foam);
  R.K.visible = true; R.K.position.set(LX, 1.95, 0); R.K.scale.setScalar(1); R.K.rotation.set(0, 0, 0); R.face.visible = true;
}
// tavadaki taneler: her biri kendi döngüsünde patlayıp zıplar (f'nin saf fonksiyonu)
function panKernels(f, rate = 1) {
  const cx = KX, cz = KZ - 0.2;
  R.kernels.forEach((k, i) => {
    const a = i * 2.4, r = 0.06 + (i % 5) * 0.05, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
    const u = pm(f * 0.012 * rate + i * 0.173);           // 0..1 döngü
    if (u < 0.55) { put(k, x + 0.004 * Math.sin(f * 1.3 + i), R.panY + (u > 0.45 ? 0.01 * Math.abs(Math.sin(f * 2 + i)) : 0), z, i, 1); }
    else { const t = (u - 0.55) / 0.45, hgt = 0.55 * Math.sin(Math.PI * Math.min(1, t * 1.25)); put(R.pops[i], x + t * 0.15 * Math.cos(a * 3), R.panY + Math.max(0, hgt), z + t * 0.1 * Math.sin(a * 3), t * 6 + i, 1 + 0.2 * Math.min(1, t * 5)); }
  });
}
const flicker = (arr, f, base = 1) => arr.forEach((m, i) => { m.scale.set(1, base * (0.8 + 0.35 * Math.abs(Math.sin(f * 0.5 + i * 1.7))), 1); });

const HOOK_CAM = { pos: [KX + 0.25, 2.05, KZ + 1.25], look: [KX, 1.3, KZ - 0.2], fov: 50 };
const hookOv = (a = 1) => hookQ("MISIR TANESİ", "NEDEN PATLAR?", a, "#ffffff", ACC);

// kesitteki su/buhar parçacıkları: elips içinde (0..1 buhar oranı)
function particles(f, steamK, speed = 1) {
  R.drops.forEach((d, i) => { const a = i * 2.1, rr = 0.25 + (i % 3) * 0.18; const vis = i / R.drops.length >= steamK; if (vis) put(d, LX + Math.cos(a) * rr * 0.75, 1.95 + Math.sin(a) * rr * 1.1 + 0.03 * Math.sin(f / 6 + i), 0.12, 0, 1); });
  const n = Math.round(R.steam.length * steamK);
  R.steam.forEach((s, i) => {
    if (i >= n) return;
    // elips içinde sekme: üçgen dalga ile yansıma
    const tri = (x) => 1 - 2 * Math.abs(pm(x) - 0.5) * 2;
    const px = tri(f * 0.013 * speed + i * 0.37) * 0.62, py = tri(f * 0.017 * speed + i * 0.61) * 0.85;
    put(s, LX + px, 1.95 + py, 0.15 + (i % 3) * 0.04, 0, 0.8 + (i % 3) * 0.25);
  });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  flicker(R.flames, f, 1); flicker(R.bigFlames, f, 1);

  switch (sh.name) {
    case "hook": {
      panKernels(f, 1.6);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [KX + 0.2, 1.95, KZ + 1.05], look: [KX, 1.3, KZ - 0.2], fov: 50 }], { creep: 0 });
      focusPt = [KX, 1.3, KZ - 0.2];
      overlay = all(hookOv(), card("SERT TANE → ÇITIR MISIR", "Tavada bir anda patlıyor", X.span(f, sw(3), sw(3) + 6)));
      if (pm(f * 0.03) < 0.15) FX.push({ kind: "burst", t: 0, pos: [KX + 0.1, R.panY + 0.3, KZ - 0.1], size: 0.25, opt: { col: "#fff3a8" } });
      break;
    }
    case "why": {
      panKernels(f, 1.6);
      A.push({ id: "cocuk", pos: [KX - 0.5, 0.42, KZ + 0.65], st: st(2611, { face: "shock", arms: "shrug", look: 0.5 }) });
      FX.push({ kind: "question", pos: [KX - 0.4, 2.15, KZ + 0.9], size: 0.45 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX - 0.1, 1.15, KZ + 3.9], look: [KX - 0.25, 1.12, KZ], fov: 50 }, { f: sh.f1, pos: [KX - 0.1, 1.15, KZ + 3.6], look: [KX - 0.25, 1.12, KZ], fov: 50 }]);
      focusPt = [KX - 0.5, 1.2, KZ + 0.5];
      overlay = line("NEDEN?", 360, ACC, 170, X.back(X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "water": {
      particles(f, 0);
      const zoom = X.smooth(X.span(f, sh.f0, sh.f1));
      cam = { pos: [LX + 0.3, 2.0, 5.2 - zoom * 0.6], look: [LX, 1.85, 0], fov: 50 };
      focusPt = [LX, 1.9, 0];
      R.bigFlames.forEach((m) => (m.visible = false));
      overlay = all(line("HER TANENİN İÇİNDE", 330, "#ffffff", 100), line("BİRAZ SU VAR", 450, "#5ab8ff", 120, X.span(f, sw(3) - 3, sw(3) + 6)), card("KESİT", "Sert kabuk + nişasta + az su"));
      break;
    }
    case "steam": {
      const B = sw(4) - 3; // "ama" → kabuğa yakın plan
      const k = X.smooth(X.span(f, sh.f0 + 4, sw(3) + 6));
      particles(f, k, 1 + k);
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.5, 1.3, 5.0], look: [LX, 1.4, 0], fov: 50 }, { f: B, pos: [LX + 0.4, 1.4, 4.6], look: [LX, 1.5, 0], fov: 50 }]);
        overlay = all(tint("#ff7a2a", 0.08), line("ISINDIKÇA", 330, "#ffffff", 110), line("SU → BUHAR", 450, "#ffffff", 130, X.span(f, sw(2) - 3, sw(2) + 6)));
      } else {
        cam = E.camAt(f, [{ f: B, pos: [LX + 1.2, 2.5, 3.0], look: [LX + 0.3, 2.3, 0], fov: 50 }, { f: sh.f1, pos: [LX + 1.1, 2.5, 2.7], look: [LX + 0.3, 2.3, 0], fov: 50 }]);
        overlay = all(tint("#ff7a2a", 0.08), line("SERT KABUK", 330, "#ffffff", 120), line("DIŞARI BIRAKMIYOR", 450, "#ff8a4a", 100, X.span(f, sw(7) - 3, sw(7) + 6)));
        if (f > sw(8)) FX.push({ kind: "cross", pos: [LX + 0.55, 2.55, 1.0], size: 0.45 * X.back(X.span(f, sw(8), sw(8) + 8)) });
      }
      focusPt = [LX, 1.95, 0];
      break;
    }
    case "pressure": {
      particles(f, 1, 2.6);
      const p = X.span(f, sh.f0, sh.f1), sc = 1 + 0.06 * p + 0.02 * Math.sin(f * 1.7) * p;
      R.K.scale.set(sc, sc, sc); R.K.position.x = LX + 0.02 * Math.sin(f * 2.3) * p;
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.0, 5.0], look: [LX, 2.0, 0], fov: 50 }, { f: sh.f1, pos: [LX, 2.0, 4.3], look: [LX, 2.0, 0], fov: 50 }], { creep: 0.02 });
      focusPt = [LX, 1.95, 0];
      const gauge = (g, w) => { const k = w / 1080, cx = 540 * k, cy = 1530 * k, r = 140 * k; g.save(); g.fillStyle = "#f6f0e0"; g.strokeStyle = INKC; g.lineWidth = 12 * k; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke();
        g.lineWidth = 22 * k; g.strokeStyle = "#ff4a3a"; g.beginPath(); g.arc(cx, cy, r * 0.72, Math.PI * 0.55, Math.PI * 0.95); g.stroke(); g.strokeStyle = "#ffc93a"; g.beginPath(); g.arc(cx, cy, r * 0.72, Math.PI * 0.95, Math.PI * 1.65); g.stroke(); g.strokeStyle = "#5ac85a"; g.beginPath(); g.arc(cx, cy, r * 0.72, Math.PI * 1.65, Math.PI * 2.45); g.stroke();
        const ang = Math.PI * (2.4 - 1.75 * X.smooth(p)) + 0.05 * Math.sin(f * 2); g.strokeStyle = INKC; g.lineWidth = 12 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ang) * r * 0.85, cy + Math.sin(ang) * r * 0.85); g.stroke(); g.fillStyle = INKC; g.beginPath(); g.arc(cx, cy, 16 * k, 0, 7); g.fill(); g.restore(); };
      overlay = all(tint("#ff3a1a", 0.06 + 0.1 * p), line("BASINÇ", 330, "#ffffff", 140), line("YÜKSELİYOR ↑", 470, "#ff6a4a", 120, X.span(f, sw(1) - 3, sw(1) + 6)), gauge);
      break;
    }
    case "burst": {
      R.K.visible = false;
      const B = sw(6) - 2; // "yırtılıyor" → kabuk açılır
      const o = X.easeOut(X.span(f, B, B + 10));
      const sh2 = f < B ? 0.03 * X.span(f, sh.f0, B) * Math.sin(f * 2.9) : 0;
      put(R.hL, LX - o * 0.9 + sh2, 1.95, 0, 0, 1); R.hL.rotation.z = o * 0.7;
      put(R.hR, LX + o * 0.9 + sh2, 1.95, 0, 0, 1); R.hR.rotation.z = -o * 0.7;
      if (f >= B) { put(R.foam, LX, 1.95, 0, 0, 0.3 + 0.7 * X.back(X.span(f, B, B + 12))); FX.push({ kind: "burst", t: 0, pos: [LX, 2.0, 1.5], size: 2.6 * X.easeOut(X.span(f, B, B + 6)) * (1 - X.span(f, B + 8, B + 16)), opt: { col: "#fff3a8" } }); }
      flash = f >= B ? 0.6 * (1 - X.span(f, B, B + 6)) : 0;
      const c = E.shake(f, B, 0.12, 10);
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 2.0, 5.4], look: [LX, 1.95, 0], fov: 50 }, { f: sh.f1, pos: [LX + 0.3, 2.0, 5.8], look: [LX, 1.95, 0], fov: 50 }], { creep: 0.02 });
      cam.pos = cam.pos.map((v, i) => v + c[i]);
      focusPt = [LX, 1.95, 0];
      const n = Math.round(180 * X.smooth(X.span(f, sh.f0 + 2, sw(3) + 4)));
      const deg = (g, w) => { const k = w / 1080; g.save(); g.font = FONT(900, 150 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 20 * k; g.strokeStyle = INKC; g.fillStyle = n >= 180 ? "#ff5a3a" : "#ffffff"; const t = "≈" + n + " °C"; g.strokeText(t, 540 * k, 400 * k); g.fillText(t, 540 * k, 400 * k); g.restore(); };
      overlay = all(tint("#ff5a1a", 0.08), deg, stampTxt("YIRTILIYOR", 1450, "#c0302a", 120, X.span(f, B, B + 8), -0.08));
      break;
    }
    case "foam": {
      const B = sw(8) - 3; // "soğuyunca" → kâsede patlamış mısır
      if (f < B) {
        R.K.visible = false;
        const g0 = X.back(X.span(f, sh.f0, sh.f0 + 14));
        put(R.hL, LX - 1.0, 1.7, 0, 0, 1); R.hL.rotation.z = 0.9; put(R.hR, LX + 1.0, 1.7, 0, 0, 1); R.hR.rotation.z = -0.9;
        put(R.foam, LX, 2.0, 0, f * 0.01, 1 + 0.35 * g0 + 0.04 * Math.sin(f / 4));
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 2.2, 6.4], look: [LX, 2.0, 0], fov: 50 }, { f: B, pos: [LX + 0.6, 2.4, 6.0], look: [LX, 2.0, 0], fov: 50 }]);
        focusPt = [LX, 2, 0];
        overlay = all(line("NİŞASTA", 330, "#ffffff", 130), line("KÖPÜK GİBİ ŞİŞİYOR", 460, "#fff3c0", 100, X.span(f, sw(4) - 3, sw(4) + 6)));
      } else {
        put(R.bowl, KX + 0.1, 1.18, KZ - 0.1, 0, 1);
        const eat = f > sw(10);
        A.push({ id: "cocuk", pos: [KX - 0.5, 0.42, KZ + 0.65], st: st(2611, { face: eat ? "happy" : "wow", arms: eat ? "chin" : "point", look: 0.5 }) });
        cam = E.camAt(f, [{ f: B, pos: [KX - 0.15, 1.15, KZ + 3.6], look: [KX - 0.25, 1.12, KZ], fov: 50 }, { f: sh.f1, pos: [KX - 0.15, 1.15, KZ + 3.3], look: [KX - 0.25, 1.12, KZ], fov: 50 }]);
        focusPt = [KX - 0.3, 1.3, KZ];
        overlay = all(line("SOĞUYUNCA", 330, "#ffffff", 120), line("ÇITIR PATLAMIŞ MISIR", 450, ACC, 100, X.span(f, sw(10) - 3, sw(10) + 6)));
      }
      break;
    }
    case "pat": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const B = sw(2) - 3; // "buharın" → buhar jeti
        R.K.visible = false;
        const o = X.easeOut(X.span(f, sh.f0, sh.f0 + 6));
        put(R.hL, LX - 0.15 * o, 1.95, 0, 0, 1); R.hL.rotation.z = 0.15 * o; put(R.hR, LX + 0.15 * o, 1.95, 0, 0, 1); R.hR.rotation.z = -0.15 * o;
        R.steam.forEach((s, i) => { const t = pm(f * 0.04 + i / R.steam.length); put(s, LX + (i % 2 ? 1 : -1) * 0.1 * t, 3.2 + t * 2.4, 0.2, 0, 0.6 + t * 1.6); });
        FX.push({ kind: "burst", t: 0, pos: [LX, 3.6, 1.2], size: 1.6 * X.back(X.span(f, sh.f0, sh.f0 + 8)), opt: { col: "#fff3a8", text: "PAT!", size: 120 } });
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 2.8, 7.0], look: [LX, 2.9, 0], fov: 50 }, { f: LOOP, pos: [LX + 0.3, 2.8, 6.4], look: [LX, 2.9, 0], fov: 50 }]);
        focusPt = [LX, 2.5, 0];
        overlay = all(line("PAT SESİ =", 330, "#ffffff", 120), line("BUHARIN KAÇMA SESİ", 450, "#8ad8ff", 100, X.span(f, B, B + 6)));
      } else {
        panKernels(f, 1.6);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [KX, 1.3, KZ - 0.2];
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
