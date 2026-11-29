// Göbeklitepe — PMDARWIN (Barış anlatıcı sesi). Silah yok; avcılar yalnız çanta/alet taşır.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "name", "age", "older", "farm", "nowrite", "hunters", "carve", "why", "end"];
const INKC = "#2a1a0a", ACC = "#ffd36a", CARDBG = "rgba(40,24,10,.88)", SUBC = "#ffe8c8";
const STONE = "#e6d6b4", TL = -100, CX = 100, PX = 200, HX = -200;
let R = {};

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
// T biçimli dikilitaş (alt kenar y=0'da)
function makePillar(E, sm, h = 3.2, wS = 0.55, wH = 1.25) {
  const g = E.group(null, [0, -50, 0]);
  E.box(wS, h, 0.38, sm, [0, 0, 0], { parent: g });
  E.box(wH, h * 0.16, 0.46, sm, [0, h, 0], { parent: g });
  return g;
}
function reliefTex(E, kind) {
  return canvasTex(E, 256, 256, (g, w, h) => {
    g.fillStyle = STONE; g.fillRect(0, 0, w, h);
    g.fillStyle = "#b8a07a"; g.strokeStyle = "#5a4a32"; g.lineWidth = 7; g.lineJoin = "round";
    g.beginPath();
    if (kind === "fox") {
      g.ellipse(118, 150, 62, 30, 0, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(170, 140); g.lineTo(222, 112); g.lineTo(206, 82); g.lineTo(194, 104); g.lineTo(178, 84); g.lineTo(166, 118); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(60, 140); g.quadraticCurveTo(10, 110, 30, 70); g.quadraticCurveTo(46, 120, 66, 156); g.closePath(); g.fill(); g.stroke();
      for (const x of [86, 104, 140, 158]) { g.beginPath(); g.moveTo(x, 172); g.lineTo(x - 4, 214); g.stroke(); }
    } else if (kind === "snake") {
      g.lineWidth = 26; g.strokeStyle = "#5a4a32"; g.beginPath(); g.moveTo(128, 236); for (let y = 236; y > 50; y -= 6) g.lineTo(128 + 42 * Math.sin(y / 28), y); g.stroke();
      g.lineWidth = 16; g.strokeStyle = "#b8a07a"; g.beginPath(); g.moveTo(128, 236); for (let y = 236; y > 50; y -= 6) g.lineTo(128 + 42 * Math.sin(y / 28), y); g.stroke();
      g.fillStyle = "#b8a07a"; g.strokeStyle = "#5a4a32"; g.lineWidth = 7; g.beginPath(); g.ellipse(128 + 42 * Math.sin(50 / 28), 40, 22, 28, 0, 0, 7); g.fill(); g.stroke();
    } else {
      g.ellipse(120, 140, 78, 48, 0, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(188, 112); g.lineTo(238, 140); g.lineTo(236, 164); g.lineTo(190, 172); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#f4ecd8"; g.beginPath(); g.moveTo(222, 166); g.lineTo(232, 190); g.lineTo(214, 170); g.closePath(); g.fill(); g.stroke();
      for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(70 + i * 18, 96); g.lineTo(76 + i * 18, 80); g.stroke(); }
      for (const x of [74, 98, 146, 170]) { g.beginPath(); g.moveTo(x, 180); g.lineTo(x, 222); g.stroke(); }
    }
  });
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#c8a070"), 600, 0.25);
  S.hills({ z: -60, col: "#b8905a" }); S.clouds({ y: 32 });
  const sm = E.mat(STONE);
  // ---- tapınak (x=0): halka + iki merkez taş ----
  for (let i = 0; i < 11; i++) { const a = Math.PI * 0.12 + (i / 11) * Math.PI * 2; if (Math.abs(Math.cos(a / 2)) < 0.45) continue; const p = makePillar(E, sm, 2.5); p.position.set(3.2 * Math.sin(a), 0, -0.6 - 3.2 * Math.cos(a)); p.rotation.y = a + Math.PI; }
  for (let i = 0; i < 30; i++) { const a = (i / 30) * Math.PI * 2; if (Math.abs(Math.cos(a / 2)) < 0.3) continue; const b = E.box(0.75, 0.75, 0.45, E.mat("#c8a878", { map: T.stone("#c8a878") }), [3.75 * Math.sin(a), 0, -0.6 - 3.75 * Math.cos(a)]); b.rotation.y = a; }
  R.mainL = makePillar(E, sm, 3.6, 0.6, 1.35); R.mainL.position.set(-0.75, 0, -0.6);
  R.mainR = makePillar(E, sm, 3.6, 0.6, 1.35); R.mainR.position.set(0.75, 0, -0.6);
  for (const [x, k] of [[-0.75, "fox"], [0.75, "boar"]]) E.plane(0.55, 0.55, E.mat("#ffffff", { map: reliefTex(E, k) }), [x, 2.3, -0.405], { noShadow: true });
  E.cone(7, 8, E.mat("#d8b880"), [26, 0, -90], { seg: 4 });
  // ---- zaman çizgisi (x=TL) ----
  E.box(7.6, 0.08, 0.5, E.mat("#6a4a2a"), [TL, 0, -1]);
  for (let i = 0; i <= 8; i++) E.box(0.04, 0.1, 0.56, E.mat("#2a1a0a"), [TL - 3.6 + i * 0.9, 0, -1]);
  const mini = makePillar(E, sm, 2.6); mini.position.set(TL - 3.4, 0.08, -1.05); mini.scale.setScalar(0.28);
  const sh = E.group(null, [TL + 0.5, 0.08, -1.05]); const shm = E.mat("#9a9aa0", { map: T.stone("#9a9aa0") });
  for (const sx of [-0.16, 0.16]) E.box(0.12, 0.5, 0.12, shm, [sx, 0, 0], { parent: sh }); E.box(0.5, 0.1, 0.14, shm, [0, 0.5, 0], { parent: sh });
  E.cone(0.3, 0.45, E.mat("#e0c080"), [TL + 1.25, 0.08, -1.05], { seg: 4 });
  E.cyl(0.02, 0.02, 0.6, E.mat("#2a1a0a"), [TL + 3.5, 0.08, -1.05], { seg: 6 });
  const lab = (txt, x) => E.label(T.sign(txt, { bg: "#fbf3dc", fg: "#2a1a0a" }), 0.9, 0.3, [x, 1.05, -1.05], { lit: false });
  lab("GÖBEKLİTEPE", TL - 3.4); lab("STONEHENGE", TL + 0.45); lab("PİRAMİTLER", TL + 1.35); lab("BUGÜN", TL + 3.5);
  R.bar = E.box(1, 0.04, 0.1, E.mat("#e63946", { emissive: "#a01020", glow: 0.4 }), [TL, 0.12, -0.72], { center: true });
  // ---- kamp (x=CX) ----
  for (let i = 0; i < 3; i++) { const l = E.cyl(0.06, 0.06, 0.8, E.mat("#6a4a2a"), [CX, 0.06, -1.3], { seg: 8, center: true }); l.rotation.set(Math.PI / 2, i * 1.05, 0); }
  R.flame = E.cone(0.22, 0.6, E.mat("#ffb040", { emissive: "#ff7a10", glow: 2.0 }), [CX, 0.08, -1.3], { seg: 10 });
  const fl = new E.THREE.PointLight(0xffa050, 4, 6, 2); fl.position.set(CX, 0.7, -1.3); E.scene.add(fl);
  for (const [x, z] of [[-0.9, -1.1], [0.9, -1.1], [0, -2.1]]) { const r = E.sphere(0.25, E.mat("#a89070"), [CX + x, 0.1, z], { seg: 10 }); r.scale.set(1.2, 0.6, 1); }
  for (let i = 0; i < 8; i++) S.bush(CX - 4 + i * 1.1, -4 - (i % 2), 0.9 + (i % 3) * 0.2, ["#8a8a4a", "#7a7a3a"][i % 2]);
  // ---- büyük taş + kabartmalar (x=PX) ----
  R.big = makePillar(E, sm, 5.0, 0.95, 2.1); R.big.position.set(PX, 0, -0.6);
  R.relief = [["fox", 3.8], ["snake", 2.55], ["boar", 1.3]].map(([k, y]) => E.plane(0.82, 0.82, E.mat("#ffffff", { map: reliefTex(E, k) }), [PX, y, -0.405], { noShadow: true }));
  R.meter = E.group(null, [PX - 1.0, 0, -0.5]); const mm = E.mat("#2a1a0a");
  E.box(0.035, 5.0, 0.035, mm, [0, 0, 0], { parent: R.meter }); E.box(0.3, 0.04, 0.04, mm, [0, 0, 0], { parent: R.meter }); E.box(0.3, 0.04, 0.04, mm, [0, 4.98, 0], { parent: R.meter });
  // ---- tepe kesiti (x=HX) ----
  const P = (px, py) => [HX - 4 + (px / 1024) * 8, 6 - (py / 768) * 6];
  const RINGS = [[620, 430], [820, 560], [400, 600], [220, 500], [690, 680]];
  E.plane(8, 6, E.mat("#ffffff", { map: canvasTex(E, 1024, 768, (g, w, h) => {
    const sk = g.createLinearGradient(0, 0, 0, 260); sk.addColorStop(0, "#e8835a"); sk.addColorStop(1, "#ffe0b0"); g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.beginPath(); g.moveTo(0, 360); g.quadraticCurveTo(512, 120, 1024, 360); g.lineTo(1024, 768); g.lineTo(0, 768); g.closePath();
    const so = g.createLinearGradient(0, 200, 0, 768); so.addColorStop(0, "#b08050"); so.addColorStop(1, "#6a4a2a"); g.fillStyle = so; g.fill(); g.strokeStyle = INKC; g.lineWidth = 8; g.stroke();
    g.strokeStyle = "rgba(60,36,18,.35)"; g.lineWidth = 5; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, 360 + i * 80); g.quadraticCurveTo(512, 140 + i * 90, 1024, 360 + i * 80); g.stroke(); }
    g.fillStyle = "#e8c898"; g.beginPath(); g.moveTo(250, 262); g.lineTo(430, 228); g.lineTo(420, 330); g.lineTo(262, 350); g.closePath(); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
    g.fillStyle = STONE; for (const x of [290, 330, 370, 400]) { g.fillRect(x, 270, 12, 50); g.fillRect(x - 8, 262, 28, 10); }
    for (const [x, y] of RINGS) { g.strokeStyle = "#4a3018"; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 70, 28, 0, 0, 7); g.stroke(); g.fillStyle = "#c8b48a"; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.fillRect(x + 70 * Math.cos(a) - 4, y + 28 * Math.sin(a) - 16, 8, 22); } }
  }) }), [HX, 3, -1.5], { noShadow: true });
  const ringTex = canvasTex(E, 256, 128, (g) => { g.strokeStyle = "rgba(255,220,120,1)"; g.lineWidth = 14; g.shadowColor = "#ffd060"; g.shadowBlur = 20; g.beginPath(); g.ellipse(128, 64, 100, 40, 0, 0, 7); g.stroke(); });
  R.glow = RINGS.map(([px, py]) => { const [x, y] = P(px, py); const m = E.plane(1.45, 0.72, E.flat("#ffffff", { map: ringTex, transparent: true, opacity: 0 }), [x, y, -1.48], { noShadow: true, noink: true }); return m; });
  // ---- karakterler (avcı-toplayıcılar; silah yok) ----
  const hunt = (i) => ({ skin: ["#d8a878", "#c98f66", "#e9c3a0"][i % 3], hair: ["long", "short", "bun"][i % 3], hairCol: "#2a1d16", beard: i % 3 === 1 ? "#2a1d16" : null, shirt: ["#9a6a3a", "#8a5a32", "#a87a4a"][i % 3], pants: "#6a4a2a", shoes: "#4a3020", seed: 120 + i * 7 });
  for (let i = 0; i < 4; i++) E.actor("h" + i, hunt(i));
}

const crossIcon = (kind, x, y, a) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.translate(x * k, y * k); g.scale(a, a);
  g.fillStyle = "#fffaf0"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.arc(0, 0, 120 * k, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 8 * k; g.lineCap = "round";
  if (kind === "wheat") { g.strokeStyle = "#8a6a2a"; g.beginPath(); g.moveTo(0, 80 * k); g.lineTo(0, -70 * k); g.stroke(); g.fillStyle = "#e0b040"; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 18 * k, (-50 + i * 30) * k, 12 * k, 22 * k, s * 0.5, 0, 7); g.fill(); g.stroke(); } }
  else if (kind === "pen") { g.rotate(0.7); g.fillStyle = "#ffd34a"; g.fillRect(-18 * k, -80 * k, 36 * k, 130 * k); g.strokeRect(-18 * k, -80 * k, 36 * k, 130 * k); g.fillStyle = "#e8c8a0"; g.beginPath(); g.moveTo(-18 * k, 50 * k); g.lineTo(18 * k, 50 * k); g.lineTo(0, 88 * k); g.closePath(); g.fill(); g.stroke(); g.rotate(-0.7); }
  else { g.fillStyle = "#9aa4b0"; g.beginPath(); g.moveTo(-70 * k, 30 * k); g.lineTo(70 * k, 30 * k); g.lineTo(45 * k, -30 * k); g.lineTo(-45 * k, -30 * k); g.closePath(); g.fill(); g.stroke(); }
  g.strokeStyle = "#e63946"; g.lineWidth = 20 * k; g.beginPath(); g.arc(0, 0, 112 * k, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-80 * k, -80 * k); g.lineTo(80 * k, 80 * k); g.stroke();
  g.restore();
};

function reset() {
  R.bar.scale.set(0.001, 1, 1); R.relief.forEach((r) => { r.scale.setScalar(0.001); r.rotation.set(0, 0, 0); });
  R.meter.visible = false; R.glow.forEach((m) => (m.material.opacity = 0)); R.flame.scale.set(1, 1, 1);
}

const HOOK_CAM = { pos: [0.25, 1.9, 6.4], look: [0.0, 1.75, -0.6], fov: 46 };
function hookScene(E, lf) { /* tapınak sahnesi sabit; ışık golden */ }

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "golden", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const flick = () => R.flame.scale.set(1 + 0.12 * Math.sin(f / 2.3), 1 + 0.25 * Math.sin(f / 1.7), 1 + 0.12 * Math.cos(f / 2.1));

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.25, 1.85, 5.6], look: [0.0, 1.75, -0.6], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -0.6];
      overlay = all(line("11.600 YIL", 330, ACC, 150), card("Şanlıurfa", "piramitlerden 7.000 yıl önce"));
      break;
    }
    case "name": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [-2.0, 1.7, 1.9], look: [0.75, 1.9, -0.6], fov: 48 }, { f: sh.f1, pos: [-1.3, 1.8, 1.5], look: [0.75, 2.1, -0.6], fov: 48 }]);
      FX.push({ kind: "dust", pos: [0, 0.3, 0.6], size: 2.0, t: (t % 40) / 40 });
      focusPt = [0, 0, -0.6];
      overlay = all(line("GÖBEKLİTEPE", 330, ACC, 130, X.span(f, sw(1) - 4, sw(1) + 4)), card("Göbeklitepe · Şanlıurfa", "T biçimli dev dikilitaşlar"));
      break;
    }
    case "age": {
      const g = X.smooth(X.span(f, sw(1), sw(6) + 4)), n = Math.round(11600 * g);
      R.bar.scale.set(Math.max(0.001, 0.5 * g), 1, 1); R.bar.position.set(TL - 3.4 + 0.25 * g, 0.12, -0.72);
      cam = E.camAt(f, [{ f: sh.f0, pos: [TL - 3.0, 1.5, 1.5], look: [TL - 3.3, 0.45, -1.05], fov: 46 }, { f: sh.f1, pos: [TL - 3.0, 1.4, 1.2], look: [TL - 3.3, 0.45, -1.05], fov: 46 }]);
      light = "day"; focusPt = [TL - 3.3, 0, -1];
      overlay = all(line(`${n.toLocaleString("tr-TR")} YIL`, 330, ACC, 150), line("ÖNCE", 470, "#ffffff", 90, X.span(f, sw(6) - 4, sw(6) + 4)));
      break;
    }
    case "older": {
      const p = X.smooth(X.span(f, sh.f0, sh.f1 - 6)), L = X.lerp(0.5, 3.9, p);
      R.bar.scale.set(L, 1, 1); R.bar.position.set(TL - 3.4 + L / 2, 0.12, -0.72);
      cam = E.camAt(f, [{ f: sh.f0, pos: [TL - 2.6, 2.1, 3.0], look: [TL - 2.2, 0.35, -1.05], fov: 46 }, { f: sh.f1, pos: [TL + 0.2, 2.1, 3.0], look: [TL + 0.6, 0.35, -1.05], fov: 46 }]);
      light = "day"; focusPt = [TL, 0, -1];
      overlay = all(line("6.000 YIL", 330, ACC, 150, X.span(f, sw(1) - 4, sw(1) + 4)), line("DAHA YAŞLI", 470, "#ffffff", 100, X.span(f, sw(4) - 4, sw(4) + 4)), card("Stonehenge'den 6.000 yıl", "piramitlerden 7.000 yıl daha eski"));
      break;
    }
    case "farm": case "nowrite": {
      flick();
      const nw = sh.name === "nowrite";
      A.push({ id: "h0", pos: [CX - 0.8, 0, -1.05], st: st(120, { face: "neutral", legs: "sit", arms: "hold" }) });
      A.push({ id: "h1", pos: [CX + 0.8, 0, -1.05], st: st(127, { face: "happy", legs: "sit", arms: "chin" }) });
      A.push({ id: "h2", pos: [CX, 0, -2.15], st: st(134, { face: nw ? "talk" : "think", talk: nw ? E.talk(f) : 0, legs: "sit", arms: "hang" }) });
      FX.push({ kind: "sparkle", pos: [CX, 0.9, -1.2], size: 0.35, t: (f % 24) / 24 });
      cam = nw ? E.camAt(f, [{ f: sh.f0, pos: [CX + 0.7, 1.7, 2.7], look: [CX, 0.95, -1.4], fov: 46 }, { f: sh.f1, pos: [CX + 0.5, 1.65, 2.4], look: [CX, 0.95, -1.4], fov: 46 }])
        : E.camAt(f, [{ f: sh.f0, pos: [CX, 1.8, 3.4], look: [CX, 0.95, -1.4], fov: 46 }, { f: sh.f1, pos: [CX, 1.75, 3.0], look: [CX, 0.95, -1.4], fov: 46 }]);
      focusPt = [CX, 0, -1.4];
      overlay = nw ? all(crossIcon("pen", 330, 560, X.back(X.span(f, sw(1) - 3, sw(1) + 6))), crossIcon("metal", 750, 560, X.back(X.span(f, sw(4) - 3, sw(4) + 6))), card("Yazı yok, metal yok", "taş ve kemik aletler"))
        : all(crossIcon("wheat", 540, 560, X.back(X.span(f, sw(3) - 3, sw(3) + 6))), card("Avcı-toplayıcılar", "tarım henüz yoktu"));
      break;
    }
    case "hunters": {
      const p = X.span(f, sh.f0, sh.f1);
      for (let i = 0; i < 4; i++) A.push({ id: "h" + i, pos: [CX - 2.2 + p * 3.0 + i * 0.75, 0, -0.9 - (i % 2) * 0.5], st: st(120 + i * 7, { face: "determined", legs: "walk", phase: f / 16 + i, arms: "holdR", prop: { kind: "bag", text: "", col: "#8a6a3a" } }) });
      cam = { pos: [CX - 0.6 + p * 3.0, 1.7, 3.6], look: [CX - 0.6 + p * 3.0, 1.1, -1.0], fov: 48 };
      focusPt = [CX, 0, -1];
      overlay = all(line("AVCIYDILAR", 330, ACC, 130, X.span(f, sh.f0, sh.f0 + 8)), card("Avcı-toplayıcılar", "yabani bitki toplar, avlanırlardı"));
      break;
    }
    case "carve": {
      const wf = [sw(6), sw(7), sw(10)]; // tilki, yılan, domuzu
      R.relief.forEach((r, i) => { const s = X.back(X.span(f, wf[i] - 4, wf[i] + 6)); r.scale.setScalar(Math.max(0.001, s)); if (f > wf[i] + 6 && f < wf[i] + 40) r.rotation.z = 0.06 * Math.sin((f - wf[i]) / 2.5); });
      R.meter.visible = f < wf[0] - 6;
      A.push({ id: "h1", pos: [PX + 1.45, 0, -0.4], st: st(127, { face: "wow", arms: "point", look: -0.6 }) });
      cam = E.camAt(f, [
        { f: sh.f0, pos: [PX + 0.3, 2.8, 8.2], look: [PX, 2.7, -0.6], fov: 46 },
        { f: wf[0] - 8, pos: [PX + 0.3, 2.8, 7.6], look: [PX, 2.7, -0.6], fov: 46 },
        { f: wf[0] + 4, pos: [PX + 0.2, 3.7, 2.8], look: [PX, 3.7, -0.6], fov: 46 },
        { f: wf[1] + 4, pos: [PX + 0.2, 2.6, 2.8], look: [PX, 2.55, -0.6], fov: 46 },
        { f: wf[2] + 4, pos: [PX + 0.2, 1.5, 2.8], look: [PX, 1.35, -0.6], fov: 46 },
        { f: sh.f1, pos: [PX + 0.5, 2.3, 5.0], look: [PX, 2.4, -0.6], fov: 46 }]);
      focusPt = [PX, 0, -0.6];
      overlay = all(f < wf[0] - 6 ? line("5 METRE", 330, ACC, 140, X.span(f, sw(1) - 4, sw(1) + 4)) : null, card(f < wf[0] - 6 ? "Tonlarca ağırlık" : "Tilki, yılan, yaban domuzu", f < wf[0] - 6 ? "5 metreyi aşan kireçtaşı" : "taşa oyulmuş kabartmalar"));
      break;
    }
    case "why": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.6, 1.0, 1.8], look: [-0.2, 2.2, -0.8], fov: 50 }, { f: sh.f1, pos: [1.2, 1.1, 1.4], look: [-0.2, 2.3, -0.8], fov: 50 }]);
      FX.push({ kind: "question", pos: [0.1, 2.1, -0.1], size: 0.9 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 12)) });
      FX.push({ kind: "dust", pos: [0.4, 0.3, 0.4], size: 2.2, t: (t % 45) / 45 });
      focusPt = [0, 0, -0.6];
      overlay = all(line("NEDEN?", 330, ACC, 150, X.span(f, sh.f0, sh.f0 + 8)), card("Amacı hâlâ tartışmalı", "kesin cevap yok"));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.glow.forEach((m, i) => { const on = X.span(f, sh.f0 + 10 + i * 8, sh.f0 + 20 + i * 8); m.material.opacity = on * (0.65 + 0.35 * Math.sin(f / 5 + i)); });
        cam = E.camAt(f, [{ f: sh.f0, pos: [HX, 3.0, 7.6], look: [HX, 2.9, -1.5], fov: 46 }, { f: LOOP, pos: [HX + 0.2, 2.9, 6.9], look: [HX + 0.2, 2.85, -1.5], fov: 46 }]);
        focusPt = [HX, 0, -1.5];
        overlay = all(line("TOPRAK ALTINDA", 330, ACC, 130, X.span(f, sh.f0 + 4, sh.f0 + 12)), card("Tepenin küçük bir kısmı kazıldı", "başka taş halkaları toprak altında"));
      } else {
        hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: LOOP, pos: [0.25, 1.85, 5.6], look: [0.0, 1.75, -0.6], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.6];
        overlay = all(line("11.600 YIL", 330, ACC, 150, back), card("Şanlıurfa", "piramitlerden 7.000 yıl önce", back));
      }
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
