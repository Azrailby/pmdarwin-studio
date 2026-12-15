// Kaplumbağa Kabuğundan Çıkabilir mi? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian, Amerikan Doğa Tarihi Müzesi.
// PLAN:
// hook — gölet kıyısında kaplumbağa kabuğundan çıkmaya çalışıyor (kabuk sallanarak kalkıyor), terliyor; soru kartı
// no — 'HAYIR!' damgası (kaplumbağa başını sallar); salonda TV'de kabuğundan kaçan çizgi film kaplumbağası, ✗ 'ÇİZGİ FİLMDEKİ GİBİ DEĞİL'
// bone — kaplumbağa küçük kulübenin yanında 'EV DEĞİL' ✗; 'kaplumbağanın'da röntgen açılır: iskelet görünür 'İSKELETİN PARÇASI'
// spine — röntgen üstten: omurga yanar 'OMURGA', kaburgalar yanar 'KABURGALAR', kabuğa kaynama kıvılcımları 'KABUĞA KAYNAMIŞ!'
// nerve — röntgende sinirler (sarı) ve damarlar (kırmızı/mavi) belirir; 'dokunduğunda'da bir parmak kabuğa dokunur, kaplumbağa irkilir 'DOKUNUŞU HİSSEDER!'
// self — kaplumbağa kameraya yürür, kalpler; 'KABUK = KAPLUMBAĞA'
// you — kütükteki kaplumbağa + düşünen çocuk 'SEN BUNU BİLİYOR MUYDUN?' seçenek baloncukları
// cta — çocuk el sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "no", "bone", "spine", "nerve", "self", "you", "cta"];
const INKC = "#14201a", ACC = "#ffd24a", CARDBG = "rgba(14,24,18,.88)", SUBC = "#e4f0e6";
const RX = 40, HX = 6, KX = -8; // salon, kulübe, çocuk köşesi
const BAD = "#e04a3a", OK = "#3ac46a", XR = "#7fd8ff";
let R = {};

function shellTex(E) {
  return canvasTex(E, 512, 256, (c, w, h) => {
    c.fillStyle = "#6f7f3a"; c.fillRect(0, 0, w, h);
    const plate = (x0, y0, x1, y1, col) => { c.fillStyle = col; c.strokeStyle = "#3a3a1a"; c.lineWidth = 7; c.beginPath(); c.roundRect(x0 + 3, y0 + 3, x1 - x0 - 6, y1 - y0 - 6, 14); c.fill(); c.stroke();
      c.strokeStyle = "rgba(255,240,180,.35)"; c.lineWidth = 3; c.beginPath(); c.roundRect(x0 + 18, y0 + 16, x1 - x0 - 36, y1 - y0 - 32, 10); c.stroke(); };
    plate(0, 0, w, 70, "#8a7a3a");
    for (let i = 0; i < 6; i++) plate(i * w / 6, 70, (i + 1) * w / 6, 165, i % 2 ? "#7e8a3e" : "#8f8240");
    for (let i = 0; i < 14; i++) plate(i * w / 14, 165, (i + 1) * w / 14, 256, i % 2 ? "#6a6a30" : "#77783a");
  });
}
function veinTex(E) {
  return canvasTex(E, 512, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.lineCap = "round";
    const branch = (x, y, ang, len, wd, col, d) => { if (d <= 0 || len < 6) return; const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len; c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.stroke();
      branch(x1, y1, ang - 0.45 + hsh(d, x) * 0.2, len * 0.72, wd * 0.7, col, d - 1); branch(x1, y1, ang + 0.4 - hsh(d, y) * 0.2, len * 0.68, wd * 0.7, col, d - 1); };
    for (let i = 0; i < 6; i++) { const x = (i + 0.3) * w / 6; branch(x, 4, Math.PI / 2 + 0.15, 60, 16, "#ff3a3a", 4); branch(x + 30, 4, Math.PI / 2 - 0.1, 58, 14, "#3a6aff", 4); branch(x + 55, 2, Math.PI / 2, 52, 12, "#ffe04a", 4); }
  });
}
function tvTex(E) {
  return canvasTex(E, 512, 300, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7ad0ff"); gr.addColorStop(1, "#c8f0ff"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "#6ac04a"; c.fillRect(0, 220, w, 80);
    c.lineWidth = 6; c.strokeStyle = "#1a1a1a";
    // boş kabuk (solda)
    c.fillStyle = "#7a8a3a"; c.beginPath(); c.ellipse(120, 222, 80, 52, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    // kabuksuz koşan çizgi film kaplumbağası (sağda)
    c.fillStyle = "#9ad06a"; c.beginPath(); c.ellipse(350, 180, 46, 40, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(405, 140, 28, 24, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(414, 132, 9, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#111"; c.beginPath(); c.arc(417, 132, 4, 0, 7); c.fill();
    c.fillStyle = "#9ad06a"; for (const [x, y] of [[320, 218], [375, 222]]) { c.beginPath(); c.ellipse(x, y, 12, 18, 0.4, 0, 7); c.fill(); c.stroke(); }
    c.strokeStyle = "#ffffff"; c.lineWidth = 7; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(240 - i * 10, 150 + i * 28); c.lineTo(290 - i * 10, 150 + i * 28); c.stroke(); }
    c.fillStyle = "#ffe04a"; c.strokeStyle = "#1a1a1a"; c.lineWidth = 5; c.font = "900 54px CizgiFont, Nunito, sans-serif"; c.strokeText("♪", 455, 80); c.fillText("♪", 455, 80);
  });
}

function turtle(E) {
  const { THREE } = E; const g = E.group(null, [0, -50, 0]); const U = g.userData;
  const SK = E.mat("#8fbf4e"), SKB = E.mat("#e8b8a0");
  const dome = (r, mat, parent, sc, y = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat); m.scale.set(...sc); m.position.y = y; E.add(m, parent); return m; };
  U.body = E.sphere(0.4, SKB, [0, 0.16, 0], { parent: g, scale: [1, 0.42, 1.2] });
  U.shell = E.group(g, [0, 0.1, 0]);
  U.dome = dome(0.5, E.mat("#ffffff", { map: shellTex(E) }), U.shell, [1, 0.62, 1.15]);
  U.rim = E.cyl(0.51, 0.49, 0.06, E.mat("#5a5a26"), [0, -0.03, 0], { parent: U.shell, seg: 32 }); U.rim.scale.z = 1.15;
  U.plas = E.cyl(0.46, 0.44, 0.06, E.mat("#e8d8a0"), [0, -0.08, 0], { parent: U.shell, seg: 28 }); U.plas.scale.z = 1.12;
  // röntgen kabuğu + iskelet + damar ağı
  U.xdome = dome(0.5, E.flat("#bfeaff", { transparent: true, opacity: 0.28 }), U.shell, [1, 0.62, 1.15]); U.xdome.material.depthWrite = false; U.xdome.userData.noink = true; U.xdome.castShadow = false;
  U.skel = E.group(U.shell, [0, 0, 0]);
  U.spineM = new THREE.MeshToonMaterial({ color: new THREE.Color("#f6f0dc"), emissive: new THREE.Color("#ff9a30"), emissiveIntensity: 0 });
  U.ribM = new THREE.MeshToonMaterial({ color: new THREE.Color("#f6f0dc"), emissive: new THREE.Color("#ffd040"), emissiveIntensity: 0 });
  U.spine = []; for (let i = 0; i < 11; i++) { const z = -0.52 + i * 0.104, q = Math.sqrt(Math.max(0, 1 - Math.pow(z / 0.575, 2))); const s = E.sphere(0.04, U.spineM, [0, 0.31 * q - 0.035, z], { parent: U.skel, seg: 12 }); U.spine.push(s); }
  U.ribs = []; for (let i = 0; i < 8; i++) { const z = -0.4 + i * 0.114, q = Math.sqrt(Math.max(0, 1 - Math.pow(z / 0.575, 2))); const a = 0.5 * q * 0.92, b = 0.31 * q * 0.88;
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.022 / Math.max(0.2, a), 8, 28, Math.PI), U.ribM); m.scale.set(a, b, a); m.position.set(0, 0, z); E.add(m, U.skel); U.ribs.push(m); }
  U.vein = dome(0.5, E.flat("#ffffff", { map: veinTex(E), transparent: true, opacity: 0 }), U.shell, [0.95, 0.58, 1.1]); U.vein.material.depthWrite = false; U.vein.userData.noink = true; U.vein.castShadow = false;
  // baş, bacaklar, kuyruk
  U.head = E.group(g, [0, 0.15, 0.56]);
  E.cyl(0.075, 0.085, 0.22, SK, [0, 0, 0], { parent: U.head, center: true, rot: [Math.PI / 2, 0, 0] });
  E.sphere(0.15, SK, [0, 0.05, 0.14], { parent: U.head, scale: [1, 0.88, 1.15] });
  U.eyes = []; U.pupils = [];
  for (const x of [-0.07, 0.07]) { const e = E.sphere(0.05, E.mat("#ffffff"), [x, 0.11, 0.24], { parent: U.head, seg: 14 }); U.eyes.push(e); U.pupils.push(E.sphere(0.026, E.mat("#111111"), [x * 1.05, 0.112, 0.283], { parent: U.head, seg: 10 })); }
  U.mouth = E.box(0.09, 0.012, 0.012, E.mat("#2a4a1a"), [0, 0.02, 0.305], { parent: U.head, center: true });
  for (const x of [-0.1, 0.1]) E.sphere(0.022, E.mat("#ff9a9a"), [x, 0.045, 0.27], { parent: U.head, seg: 8 });
  U.legs = []; for (const [x, z] of [[-0.36, 0.34], [0.36, 0.34], [-0.36, -0.34], [0.36, -0.34]]) { const l = E.sphere(0.11, SK, [x, 0.07, z], { parent: g, scale: [1, 0.75, 1.25], seg: 14 }); l.userData.base = [x, 0.07, z]; U.legs.push(l); }
  U.tail = E.cone(0.04, 0.13, SK, [0, 0.08, -0.62], { parent: g, rot: [-Math.PI / 2, 0, 0] }); U.tail.position.set(0, 0.09, -0.62);
  return g;
}
// her karede kaplumbağanın tüm parçalarını ayarla
function tpose(o = {}, ff = 0) {
  const U = R.tur.userData;
  U.shell.position.set(0, 0.1 + (o.lift || 0), 0); U.shell.rotation.set(0, 0, o.wob || 0);
  U.body.visible = (o.lift || 0) > 0.02;
  const xr = !!o.xray; U.dome.visible = !xr; U.xdome.visible = xr; U.skel.visible = xr; U.vein.visible = xr && (o.vein || 0) > 0.01;
  U.vein.material.opacity = Math.min(1, o.vein || 0);
  U.spineM.emissiveIntensity = o.spineGlow || 0; U.ribM.emissiveIntensity = o.ribGlow || 0;
  U.ribs.forEach((r, i) => (r.visible = xr && (o.ribs ?? 8) > i));
  U.head.position.set(0, 0.15 + (o.headY || 0), 0.56 - (o.pull || 0)); U.head.rotation.set(o.nod || 0, o.shake || 0, 0);
  const eye = o.eye ?? 1, blink = o.blink ? 0.12 : 1; U.eyes.forEach((e) => e.scale.set(eye, eye * blink, eye)); U.pupils.forEach((p) => { p.scale.setScalar(o.pupil ?? 1); p.visible = !o.blink; });
  U.mouth.scale.set(o.mouthW ?? 1, o.mouthO ?? 1, 1);
  const wk = o.walk || 0; U.legs.forEach((l, i) => { const b = l.userData.base, ph = ff * 0.35 + (i % 3 === 0 ? 0 : Math.PI); l.position.set(b[0], b[1] + (wk ? Math.max(0, Math.sin(ph)) * 0.05 * wk : 0) - (o.dangle || 0), b[2] + (wk ? Math.cos(ph) * 0.07 * wk : 0)); });
  U.tail.rotation.set(-Math.PI / 2, Math.sin(ff * 0.3) * 0.3, 0);
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#7fb35a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -110, col: "#6a9a52", n: 8 }); S.clouds({ n: 7, y: 34, z: -120 });
  // gölet + kayalar + sazlar
  const wt = T.water("#4aa0d8").clone(); wt.needsUpdate = true; wt.repeat.set(3, 3);
  E.cyl(3.2, 3.2, 0.04, E.mat("#ffffff", { map: wt }), [0.5, -0.01, -4.6], { seg: 40 });
  for (let i = 0; i < 9; i++) E.sphere(0.25 + hsh(i, 2) * 0.3, E.mat("#9a968a", { map: T.stone("#9a968a") }), [-2.8 + i * 0.75, 0.05, -1.4 - hsh(i, 3) * 0.6], { scale: [1.2, 0.6, 1], seg: 12 });
  for (let i = 0; i < 14; i++) E.cyl(0.015, 0.02, 0.7 + hsh(i, 4) * 0.5, E.mat("#4a7a2a"), [-3 + hsh(i, 5) * 7, 0, -2.2 - hsh(i, 6) * 1.2], { seg: 5 });
  for (let i = 0; i < 7; i++) S.tree(-14 + i * 4.6, -9 - hsh(i, 7) * 6, { s: 1.3, col: "#4a7a3a" });
  S.bush(-2.4, -0.8, 0.6); S.bush(2.6, -1.2, 0.7);
  // kulübe (ev değil)
  const hw = E.mat("#c8824a", { map: T.planks("#c8824a") });
  R.house = E.group(null, [HX - 0.55, 0, -0.3]);
  E.box(0.8, 0.6, 0.7, hw, [0, 0, 0], { parent: R.house });
  const roof = E.cone(0.66, 0.4, E.mat("#b0443a", { map: T.roof("#b0443a") }), [0, 0.6, 0], { parent: R.house, seg: 4 }); roof.rotation.y = Math.PI / 4;
  E.box(0.34, 0.4, 0.02, E.mat("#2a1a14"), [0, 0, 0.355], { parent: R.house });
  // salon + TV
  S.room({ w: 6, d: 5, x: RX, z: -2, wall: T.wallpaper("#e8dcc0", "#dccfae"), floor: T.planks("#a8784a"), window: true, door: false });
  E.ground(T.planks("#a8784a"), 8, 0.35, [RX, 0.005, -2]);
  S.rug(RX, -2.4, 2.6, 1.8);
  E.box(1.6, 0.55, 0.5, E.mat("#6a4428", { map: T.wood("#6a4428") }), [RX, 0, -4.15]);
  E.box(1.3, 0.8, 0.1, E.mat("#1a1a1e"), [RX, 0.58, -4.15]);
  R.tv = E.plane(1.18, 0.69, E.flat("#ffffff", { map: tvTex(E) }), [RX, 0.98, -4.09]);
  // çocuk köşesi: kütük
  R.stump = E.cyl(0.3, 0.36, 0.5, E.mat("#8a6038", { map: T.wood("#8a6038") }), [KX + 0.4, 0, 0], { seg: 16 });
  E.cyl(0.29, 0.29, 0.01, E.mat("#d8b07a"), [KX + 0.4, 0.5, 0], { seg: 16 });
  // dokunan el
  R.hand = E.group(null, [0, -50, 0]); const HS = E.mat("#e9c3a0");
  E.sphere(0.1, HS, [0.12, 0, 0], { parent: R.hand, scale: [1.3, 0.55, 1] });
  E.cyl(0.026, 0.03, 0.16, HS, [-0.05, -0.01, 0], { parent: R.hand, center: true, rot: [0, 0, Math.PI / 2] });
  E.sphere(0.028, HS, [-0.13, -0.01, 0], { parent: R.hand, seg: 10 });
  E.cyl(0.11, 0.12, 0.6, E.mat("#e0782a"), [0.5, 0, 0], { parent: R.hand, center: true, rot: [0, 0, Math.PI / 2] });
  R.tur = turtle(E);
  E.actor("cocuk", { build: "kid", skin: "#f6dcc0", shirt: "#e0782a", pants: "#2a4a7a", hair: "short", hairCol: "#4a2a14", seed: 1302 });
}

function reset() { hide(R.hand); }
const DAY = (X) => ({ ...X.LIGHTS.day, sunI: 1.5, el: 42, vig: 0.3 });
const HOOK_CAM = { pos: [0.55, 0.9, 2.6], look: [0, 0.36, 0], fov: 46 };
const hookOv = (a = 1) => hookQ("KAPLUMBAĞA", "KABUĞUNDAN ÇIKABİLİR Mİ?", a);
// büyük ✓ / ✗ işareti (2D)
const mark = (ok, x, y, a, s = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, b = X0.back(a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * b, s * b); g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = ok ? OK : BAD; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(0, 0, 70 * k, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 18 * k; g.beginPath();
  if (ok) { g.moveTo(-32 * k, 2 * k); g.lineTo(-8 * k, 28 * k); g.lineTo(34 * k, -24 * k); } else { g.moveTo(-28 * k, -28 * k); g.lineTo(28 * k, 28 * k); g.moveTo(28 * k, -28 * k); g.lineTo(-28 * k, 28 * k); } g.stroke(); g.restore(); };
let X0 = null;
// röntgen tarama çubuğu
const scan = (p) => (g, w, h) => { if (p <= 0 || p >= 1) return; const y = h * (0.1 + 0.8 * p); g.save(); const gr = g.createLinearGradient(0, y - 40, 0, y + 40); gr.addColorStop(0, "rgba(127,216,255,0)"); gr.addColorStop(0.5, "rgba(170,235,255,.55)"); gr.addColorStop(1, "rgba(127,216,255,0)"); g.fillStyle = gr; g.fillRect(0, y - 40, w, 80); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; X0 = X; const sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = DAY(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, 0.3, 0];
  reset();
  const blinkT = (ff) => E.blink(ff, 1303) > 0 && Math.abs(ff) > 3;
  const kid = (x, z, o = {}, ff = f) => A.push({ id: "cocuk", pos: [x, 0, z], st: { blink: E.blink(ff, 1302), ...E.idle(ff, 1302), face: "happy", arms: "hang", ...o } });
  const xray = (a) => tint("#06243a", 0.38 * a);
  const hookScene = (ff) => {
    put(R.tur, 0, 0, 0, 0, 1);
    const lift = 0.2 + 0.1 * Math.abs(Math.sin(ff * 0.28));
    tpose({ lift, wob: 0.09 * Math.sin(ff * 0.42), dangle: 0.0, eye: 1.15, pupil: 0.8, mouthW: 0.7, mouthO: 3, headY: 0.03, blink: blinkT(ff) }, ff);
    FX.push({ kind: "sweat", pos: [0.24, 0.5, 0.78], size: 0.14, t: 0 });
    FX.push({ kind: "lines", pos: [-0.62, 0.55, 0.1], size: 0.3, t: 0, rot: 0.2 });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.5, 0.85, 2.2], look: [0, 0.36, 0], fov: 46 }], { creep: 0 });
      overlay = all(hookOv(), note("KABUKSUZ KALIR MI?", 1, 540, 1420, "#ffffff", BAD));
      FX.push({ kind: "question", pos: [0.5, 0.78, -0.1], size: 0.3, t: 0 });
      break;
    }
    case "no": {
      const C = sw(1) - 4; // çizgi
      if (f < C) {
        put(R.tur, 0, 0, 0, 0, 1);
        tpose({ shake: 0.45 * Math.sin((f - sh.f0) * 0.55) * (1 - X.span(f, sh.f0 + 20, C)), eye: 1, blink: blinkT(f), mouthW: 1.2 }, f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 0.75, 2.3], look: [0, 0.3, 0.2], fov: 46 }, { f: C, pos: [0.3, 0.72, 2.0], look: [0, 0.3, 0.2], fov: 46 }]);
        focusPt = [0, 0.3, 0.4];
        overlay = all(stampTxt("HAYIR!", 380, BAD, 160, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.08));
      } else {
        put(R.tur, RX + 0.45, 0, -2.3, Math.PI, 1);
        tpose({ eye: 1.1, headY: 0.02, blink: blinkT(f) }, f);
        cam = E.camAt(f, [{ f: C, pos: [RX + 1.0, 0.95, 0.4], look: [RX + 0.05, 0.85, -4.1], fov: 46 }, { f: sh.f1, pos: [RX + 0.7, 0.95, -0.4], look: [RX, 0.9, -4.1], fov: 46 }]);
        focusPt = [RX, 0.9, -3]; light = { ...X.LIGHTS.interior, sunI: 0.85 };
        overlay = all(line("ÇİZGİ FİLMDEKİ", 300, "#ffffff", 110), line("GİBİ DEĞİL!", 415, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)), mark(false, 830, 760, X.span(f, sw(4) - 4, sw(4) + 6), 1.1));
      }
      break;
    }
    case "bone": {
      const K = sw(4) - 3; // kaplumbağanın → röntgen
      if (f < K) {
        put(R.tur, HX + 0.4, 0, 0.1, -0.3, 1);
        tpose({ walk: 0, blink: blinkT(f), eye: 1, shake: -0.25 }, f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.1, 1.0, 3.0], look: [HX - 0.05, 0.4, 0], fov: 46 }, { f: K, pos: [HX + 0.1, 0.95, 2.6], look: [HX - 0.05, 0.4, 0], fov: 46 }]);
        focusPt = [HX, 0.4, 0];
        overlay = all(line("KABUK", 300, "#ffffff", 120), line("BİR EV DEĞİL!", 415, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 4)), mark(false, 360, 760, X.span(f, sw(3) - 3, sw(3) + 5), 1.1), note("EV ✗", X.span(f, sw(2), sw(2) + 5), 360, 1000, "#ffffff", BAD));
      } else {
        const p = X.span(f, K, K + 22);
        put(R.tur, 0, 0, 0, 0, 1);
        tpose({ xray: p > 0.3 || f > K + 6, spineGlow: 0.2, ribGlow: 0.15, eye: 1.1, blink: blinkT(f) }, f);
        cam = E.camAt(f, [{ f: K, pos: [1.5, 1.05, 1.75], look: [0, 0.25, 0], fov: 46 }, { f: sh.f1, pos: [1.25, 1.0, 1.45], look: [0, 0.25, 0], fov: 46 }]);
        overlay = all(xray(Math.min(1, p * 3)), scan(p), line("İSKELETİNİN", 300, "#ffffff", 110), line("PARÇASI!", 415, XR, 130, X.span(f, sw(6) - 3, sw(6) + 5)), note("RÖNTGEN", 1, 540, 1420, "#ffffff", "#1a5a8a"));
      }
      break;
    }
    case "spine": {
      const O = sw(0), Kb = sw(2) - 2, Kn = sw(3) - 2;
      put(R.tur, 0, 0, 0, 0, 1);
      const sg = 0.2 + 1.2 * X.span(f, O, O + 8), nr = Math.round(8 * X.span(f, Kb - 2, Kb + 14));
      tpose({ xray: true, spineGlow: sg, ribGlow: f >= Kb ? 0.2 + 1.0 * X.span(f, Kb, Kb + 8) : 0.1, ribs: Math.max(1, nr), eye: 1, blink: blinkT(f) }, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.75, 1.3], look: [0, 0.15, -0.1], fov: 46 }, { f: sh.f1, pos: [1.05, 1.55, 1.15], look: [0, 0.15, -0.05], fov: 46 }]);
      if (f >= Kn) for (let i = 0; i < 4; i++) FX.push({ kind: "sparkle", pos: [(i % 2 ? 0.45 : -0.45), 0.12, -0.3 + Math.floor(i / 2) * 0.5], size: 0.25, t: (f - Kn) / 30 + i * 0.3 });
      overlay = all(xray(1), note("OMURGA", X.back(X.span(f, O, O + 8)), 300, 560, "#ffffff", "#c85a10"), note("KABURGALAR", X.back(X.span(f, Kb, Kb + 8)), 780, 700, "#ffffff", "#8a6a00"),
        line("KABUĞA", 300, "#ffffff", 120, X.span(f, Kn - 3, Kn + 4)), line("KAYNAMIŞ!", 415, ACC, 130, X.span(f, Kn + 4, Kn + 10)));
      break;
    }
    case "nerve": {
      const D = sw(7) - 4, Sn = sw(2) - 2, Kd = sw(4) - 2, B = sw(8); // dokunduğunda, sinirler, kan, bile
      if (f < D) {
        put(R.tur, 0, 0, 0, 0, 1);
        const vein = 0.35 * X.span(f, Sn, Sn + 10) + 0.65 * X.span(f, Kd, Kd + 10);
        tpose({ xray: true, vein, spineGlow: 0.15, ribGlow: 0.1, eye: 1, blink: blinkT(f) }, f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [-1.3, 1.15, 1.6], look: [0, 0.25, 0], fov: 46 }, { f: D, pos: [-1.05, 1.1, 1.3], look: [0, 0.25, 0], fov: 46 }]);
        overlay = all(xray(1), line("KABUĞUN İÇİNDE", 300, "#ffffff", 110), bullets(["SİNİRLER", "KAN DAMARLARI"], 1380, [X.span(f, Sn, Sn + 7), X.span(f, Kd, Kd + 7)], "#ffffff", CARDBG, 60));
      } else {
        put(R.tur, 0, 0, 0, 0, 1);
        const touch = X.smooth(X.span(f, D, B)), rx = X.span(f, B, B + 8), back = X.smooth(X.span(f, B + 30, sh.f1));
        tpose({ pull: 0.14 * rx * (1 - back), eye: 1 + 0.2 * rx, pupil: 1 + 0.1 * rx, mouthO: 1 + 2 * rx, blink: rx < 0.01 && blinkT(f) }, f);
        put(R.hand, 1.3 - 1.12 * touch + 0.08 * back, 0.75 - 0.2 * touch, 0.1, 0, 1); R.hand.rotation.z = -0.35 * touch;
        if (f >= B) { FX.push({ kind: "burst", pos: [0.12, 0.48, 0.12], size: 0.22 * (1 - X.span(f, B + 6, B + 16)) + 0.001, t: 0 }); FX.push({ kind: "exclaim", pos: [-0.38, 0.55, 0.55], size: 0.25 * X.back(X.span(f, B, B + 6)), t: 0 }); }
        cam = E.camAt(f, [{ f: D, pos: [0.3, 1.05, 2.3], look: [0.05, 0.1, 0.1], fov: 46 }, { f: sh.f1, pos: [0.25, 1.0, 2.05], look: [0.05, 0.1, 0.1], fov: 46 }]);
        focusPt = [0.1, 0.4, 0];
        overlay = all(line("DOKUNUŞU", 300, "#ffffff", 120, X.span(f, D, D + 5)), line("HİSSEDER!", 415, ACC, 130, X.span(f, B, B + 6)), note("İRKİLDİ!", X.back(X.span(f, B + 2, B + 9)), 540, 1440, "#ffffff", BAD));
      }
      break;
    }
    case "self": {
      const Kk = sw(2) - 3;
      const t = X.span(f, sh.f0, sh.f1);
      put(R.tur, 0, 0, -1.3 + 1.3 * t, 0, 1);
      tpose({ walk: 1, eye: 1, mouthW: 1.3, mouthO: 1.5, headY: 0.02 + 0.015 * Math.sin(f * 0.35), blink: blinkT(f) }, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.6, 0.9, 1.4], look: [0, 0.3, -1.0], fov: 46 }, { f: sh.f1, pos: [-0.6, 0.85, 2.3], look: [0, 0.3, 0], fov: 46 }]);
      focusPt = [0, 0.3, -0.6];
      if (f >= Kk) FX.push({ kind: "hearts", pos: [0.35, 0.85, -1.3 + 1.3 * t], size: 0.35, t: (f - Kk) / 30 });
      overlay = all(line("YANİ KABUK", 300, "#ffffff", 120), line("= KAPLUMBAĞA", 415, ACC, 120, X.span(f, Kk, Kk + 6)), note("KENDİSİ!", X.back(X.span(f, sw(3), sw(3) + 8)), 540, 1420, "#ffffff", "#1a6a3a"));
      break;
    }
    case "you": {
      put(R.tur, KX + 0.4, 0.5, 0.05, -0.5, 0.72); tpose({ eye: 1, headY: 0.03, blink: blinkT(f), mouthW: 1.2 }, f);
      kid(KX - 0.36, 0.1, { face: "think", arms: "chin" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.05, 3.8], look: [KX, 0.9, 0], fov: 46 }, { f: sh.f1, pos: [KX, 1.05, 3.4], look: [KX, 0.9, 0], fov: 46 }]);
      focusPt = [KX, 0.9, 0];
      const Q = sw(3);
      overlay = all(line("SEN BUNU", 300, "#ffffff", 120), line("BİLİYOR MUYDUN?", 415, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 5)),
        note("BİLİYORDUM!", X.back(X.span(f, Q, Q + 8)), 290, 1430, "#ffffff", "#1a6a3a"), note("YENİ ÖĞRENDİM!", X.back(X.span(f, Q + 8, Q + 16)), 770, 1430, "#ffffff", "#1a4a8a"));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.tur, KX + 0.4, 0.5, 0.05, -0.5, 0.72); tpose({ eye: 1, nod: 0.15 * Math.sin(f * 0.4), mouthW: 1.3, mouthO: 1.6, blink: blinkT(f) }, f);
        kid(KX - 0.36, 0.1, { face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.05, 3.4], look: [KX, 0.9, 0], fov: 46 }, { f: LOOP, pos: [KX, 1.05, 3.3], look: [KX, 0.9, 0], fov: 46 }]);
        focusPt = [KX, 0.9, 0];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 430));
      } else {
        hookScene(f - END);
        FX.push({ kind: "question", pos: [0.5, 0.78, -0.1], size: 0.3, t: 0 });
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#eef4ea", 0.45 * (1 - back)), hookOv(back), note("KABUKSUZ KALIR MI?", back, 540, 1420, "#ffffff", BAD));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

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
