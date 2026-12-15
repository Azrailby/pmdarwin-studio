// Kertenkelenin Kopan Kuyruğu Geri Çıkar mı? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Arizona State Üniversitesi, PLOS ONE 2014.
// Not: seslendirmede P02→P03 arası ~5 sn sessiz (hafif artık voice_mute ile susturuldu); ara montajla doldu.
// PLAN:
// hook — kayadaki kertenkeleye yukarıdan kuş dalıyor, kopmuş kuyruk yanında kıpırdıyor; soru kartı
// yes — 'EVET!' damgası; 'ama'da eski ↔ yeni kuyruk yan yana '≠ AYNISI DEĞİL'; sessiz arada güneşlenen kertenkele → kuş gölgesi yaklaşır 'TEHLİKE!'
// drop — kuş pençesiyle iner, kertenkele 'bilerek'te kuyruğunu bırakır 'BİLEREK KOPARIR!'
// wiggle — kopan kuyruk zıplayıp kıvrılır, kuş ona bakar '?', kertenkele kaçar 'DİKKAT DAĞILIR' / 'KAÇTI!'
// grow — taş altında kertenkelenin kuyruğu uzar, hafta sayacı '1 → 6 HAFTA'
// diff — röntgen: eski kuyrukta omurlar, yeni kuyrukta kıkırdak tüp 'KEMİK YERİNE KIKIRDAK'; 'DAHA KISA' · 'FARKLI RENK'
// you — kayada kertenkele + düşünen çocuk 'SEN HİÇ KOPAN BİR KUYRUK GÖRDÜN MÜ?'
// cta — çocuk el sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 14, CTA_Y = 0.068;

const NAMES = ["hook", "yes", "drop", "wiggle", "grow", "diff", "you", "cta"];
const INKC = "#1a1410", ACC = "#ffd24a", CARDBG = "rgba(26,20,14,.88)", SUBC = "#f2ead8";
const BAD = "#e04a3a", OK = "#3ac46a", XR = "#7fd8ff";
const RY = 0.42, KX = -10, DX = 40; // kaya üstü, çocuk köşesi, röntgen masası
let R = {};

function tailGroup(E, n, matA, matB, bones) {
  const g = E.group(null, [0, -50, 0]); g.userData.seg = []; g.userData.bone = [];
  for (let i = 0; i < n; i++) { const r = 0.075 * (1 - i / 14) + 0.016; const s = E.sphere(r, i % 2 ? matB : matA, [0, 0, -i * 0.07], { parent: g, scale: [1, 0.8, 1.25], seg: 12 }); g.userData.seg.push(s);
    if (bones === "vert") { const b = E.box(r * 0.8, r * 0.7, 0.045, E.mat("#f6f0dc"), [0, 0, -i * 0.07], { parent: g, center: true }); b.visible = false; g.userData.bone.push(b); } }
  if (bones === "rod") { const rod = E.cyl(0.018, 0.03, n * 0.07, E.mat("#9ae0ff", { emissive: "#4ab0e0", glow: 0.4 }), [0, 0, -n * 0.035], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] }); rod.visible = false; g.userData.bone.push(rod); }
  return g;
}
function lizard(E) {
  const g = E.group(null, [0, -50, 0]); const U = g.userData; const G = E.mat("#5ab04a"), GB = E.mat("#e8e0a0");
  E.sphere(0.14, G, [0, 0.09, 0], { parent: g, scale: [0.95, 0.62, 2.2], seg: 18 });
  E.sphere(0.11, GB, [0, 0.06, 0.02], { parent: g, scale: [0.9, 0.45, 2.0], seg: 14 });
  for (let i = 0; i < 4; i++) E.sphere(0.035, E.mat("#2e7a3a"), [0, 0.165, -0.18 + i * 0.12], { parent: g, seg: 8 });
  U.head = E.group(g, [0, 0.12, 0.33]);
  E.sphere(0.1, G, [0, 0, 0.06], { parent: U.head, scale: [1, 0.72, 1.45], seg: 16 });
  U.eyes = []; for (const x of [-0.065, 0.065]) { E.sphere(0.042, E.mat("#ffffff"), [x, 0.05, 0.06], { parent: U.head, seg: 12 }); U.eyes.push(E.sphere(0.022, E.mat("#111111"), [x * 1.25, 0.06, 0.085], { parent: U.head, seg: 8 })); }
  E.box(0.1, 0.008, 0.008, E.mat("#1a3a1a"), [0, -0.025, 0.2], { parent: U.head, center: true });
  U.legs = []; for (const [x, z] of [[-0.15, 0.17], [0.15, 0.17], [-0.15, -0.15], [0.15, -0.15]]) { const l = E.sphere(0.045, G, [x, 0.03, z], { parent: g, scale: [2.0, 0.7, 0.9], seg: 10 }); l.userData.base = [x, 0.03, z]; U.legs.push(l); }
  return g;
}
function bird(E) {
  const g = E.group(null, [0, -50, 0]); const U = g.userData; const BR = E.mat("#8a5a34"), LT = E.mat("#e8d8b8");
  E.sphere(0.26, BR, [0, 0, 0], { parent: g, scale: [0.85, 0.8, 1.45], seg: 16 });
  E.sphere(0.18, LT, [0, -0.06, 0.08], { parent: g, scale: [0.8, 0.7, 1.3], seg: 12 });
  E.sphere(0.15, BR, [0, 0.14, 0.36], { parent: g, seg: 14 });
  E.cone(0.05, 0.14, E.mat("#f0c040"), [0, 0.07, 0.5], { parent: g, rot: [Math.PI / 2 + 0.4, 0, 0] });
  for (const x of [-0.07, 0.07]) { E.sphere(0.04, E.mat("#ffffff"), [x, 0.2, 0.46], { parent: g, seg: 10 }); E.sphere(0.02, E.mat("#111111"), [x * 1.1, 0.205, 0.49], { parent: g, seg: 8 }); }
  E.sphere(0.03, E.mat("#3a2a1a"), [0, 0.26, 0.42], { parent: g, scale: [3, 0.6, 1], seg: 8 });
  E.box(0.3, 0.03, 0.3, BR, [0, 0.02, -0.42], { parent: g, center: true });
  U.wings = []; for (const s of [-1, 1]) { const p = E.group(g, [s * 0.18, 0.08, 0]); E.sphere(0.3, BR, [s * 0.3, 0, 0], { parent: p, scale: [1.1, 0.12, 0.6], seg: 12 }); E.sphere(0.18, E.mat("#5a3a20"), [s * 0.58, 0, -0.04], { parent: p, scale: [1.2, 0.1, 0.6], seg: 10 }); U.wings.push(p); }
  U.claws = []; for (const x of [-0.08, 0.08]) U.claws.push(E.cyl(0.02, 0.02, 0.18, E.mat("#f0c040"), [x, -0.28, 0.05], { parent: g, center: true }));
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#e2c38a"), 600, 0.25, [0, -0.02, 0]);
  S.mountains({ z: -150, col: "#c8946a", n: 7 }); S.clouds({ n: 5, y: 36, z: -120 });
  const RK = E.mat("#b08a68", { map: T.stone("#b08a68") });
  R.rock = E.sphere(0.9, RK, [0, 0, 0], { scale: [1.4, 0.48, 1.1], seg: 20 });
  for (let i = 0; i < 10; i++) E.sphere(0.25 + hsh(i, 1) * 0.5, RK, [-5 + hsh(i, 2) * 10, 0, -2.5 - hsh(i, 3) * 4], { scale: [1.3, 0.6, 1], seg: 10 });
  for (let i = 0; i < 6; i++) { const x = -6 + i * 2.4 + hsh(i, 4), z = -4 - hsh(i, 5) * 5, h = 1 + hsh(i, 6) * 1.4; const CM = E.mat("#4a8a4a"); E.cyl(0.18, 0.2, h, CM, [x, 0, z], { seg: 10 }); E.sphere(0.18, CM, [x, h, z], { seg: 10 }); E.cyl(0.1, 0.1, 0.5, CM, [x + 0.28, h * 0.45, z], { seg: 8 }); E.sphere(0.1, CM, [x + 0.28, h * 0.45 + 0.5, z], { seg: 8 }); }
  // saklanma taşı
  E.sphere(0.7, RK, [3.2, 0.25, -0.6], { scale: [1.5, 0.55, 1.1], seg: 16 });
  // röntgen masası
  E.box(3.2, 0.1, 1.6, E.mat("#2a3a4a"), [DX, 0, 0]); E.plane(3.0, 1.4, E.flat("#1a4a6a"), [DX, 0.11, 0], { rot: [-Math.PI / 2, 0, 0] });
  // çocuk köşesi kayası
  E.sphere(0.6, RK, [KX + 0.45, 0, 0], { scale: [1.0, 0.9, 0.9], seg: 16 });
  const OA = E.mat("#4a9a3a", { transparent: true }), OB = E.mat("#2e6a2a", { transparent: true }), NM = E.mat("#9a8a6a", { transparent: true });
  R.mats = [OA, OB, NM];
  R.liz = lizard(E);
  R.otail = tailGroup(E, 13, OA, OB, "vert"); R.liz.add(R.otail); R.otail.position.set(0, 0.08, -0.28);
  R.ntail = tailGroup(E, 6, NM, NM, "rod"); R.liz.add(R.ntail); R.ntail.position.set(0, 0.08, -0.28);
  R.dtail = tailGroup(E, 13, OA, OB, "vert");
  R.bird = bird(E);
  R.shadow = E.cyl(0.6, 0.6, 0.01, E.flat("#000000", { transparent: true, opacity: 0.28 }), [0, -50, 0], { seg: 24 }); R.shadow.userData.noink = true; R.shadow.castShadow = false; R.shadow.material.depthWrite = false;
  E.actor("cocuk", { build: "kid", skin: "#f6dcc0", shirt: "#e8a030", pants: "#3a4a6a", hair: "spiky", hairCol: "#5a3a1a", seed: 1313 });
}

// kuyruk: n segment görünür, wig = kıvrılma genliği, ph = faz
function tailPose(tg, o = {}) { const U = tg.userData, n = o.n ?? U.seg.length, wig = o.wig || 0, ph = o.ph || 0, L = U.seg.length;
  U.seg.forEach((s, i) => { s.visible = i < n; s.position.x = wig * Math.sin(ph - i * 0.55) * (i / L); s.position.y = (o.lift || 0) * Math.sin(ph * 1.3 - i * 0.4) * (i / L); });
  U.bone.forEach((b, i) => { b.visible = !!o.xray && (U.bone.length === 1 || i < n); if (U.bone.length > 1) { b.position.x = U.seg[i].position.x; b.position.y = U.seg[i].position.y; } }); }
function reset(E) { hide(R.bird, R.shadow, R.dtail); R.mats.forEach((m) => { m.opacity = 1; m.depthWrite = true; }); }
function lizPose(o = {}, ff = 0) { const U = R.liz.userData;
  U.head.rotation.set(o.nod || 0, o.look || 0, 0);
  U.eyes.forEach((e) => e.scale.setScalar(o.eye || 1));
  const run = o.run || 0; U.legs.forEach((l, i) => { const b = l.userData.base, ph = ff * 0.9 + (i === 0 || i === 3 ? 0 : Math.PI); l.position.set(b[0], b[1] + (run ? Math.max(0, Math.sin(ph)) * 0.03 : 0), b[2] + (run ? Math.cos(ph) * 0.06 : 0)); });
  R.otail.visible = o.tail !== "none" && o.tail !== "new"; R.ntail.visible = o.tail === "new";
  tailPose(R.otail, { wig: o.wig ?? 0.12, ph: ff * 0.15, xray: o.xray });
  tailPose(R.ntail, { n: Math.max(1, Math.round(6 * (o.grow ?? 1))), wig: (o.wig ?? 0.12) * 0.7, ph: ff * 0.15, xray: o.xray }); }
function birdAt(x, y, z, yaw, flap, ff, claws = 0) { put(R.bird, x, y, z, yaw, 1); R.bird.rotation.x = 0.25; R.bird.userData.wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * flap * Math.sin(ff * 0.6))); R.bird.userData.claws.forEach((c) => (c.scale.y = 0.4 + claws)); }
const DESERT = (X) => ({ ...X.LIGHTS.day, sun: "#fff0d0", sunI: 1.6, el: 50, az: -30, sky: "#bcd8ff", top: "#4a9ae0", bot: "#f2dcb4", fog: "#efd8b0", warm: 0.03, vig: 0.3 });
const HOOK_CAM = { pos: [1.0, 1.15, 2.5], look: [-0.15, 0.95, -0.2], fov: 46 };
const hookOv = (a = 1) => hookQ("KERTENKELENİN KOPAN", "KUYRUĞU GERİ ÇIKAR MI?", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; const sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = DESERT(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, RY, 0];
  reset(E);
  const kid = (o = {}, ff = f) => A.push({ id: "cocuk", pos: [KX - 0.4, 0, 0.2], st: { blink: E.blink(ff, 1313), ...E.idle(ff, 1313), face: "happy", arms: "hang", ...o } });
  const lizAt = (x, y, z, yaw = 0, s = 1) => put(R.liz, x, y, z, yaw, s);
  const dtailAt = (x, y, z, yaw, ff, wig = 0.25, s = 1) => { put(R.dtail, x, y, z, yaw, s); tailPose(R.dtail, { wig: Math.min(0.28, wig), lift: 0.025, ph: ff * 0.5 }); };
  const hookScene = (ff) => {
    lizAt(0.15, RY, 0.1, 0.5); lizPose({ tail: "none", eye: 1.3, look: 0.4 }, ff);
    dtailAt(-0.25, RY - 0.02, -0.1, 2.2, ff, 0.25);
    const p = (((ff + 21) / 96) % 1 + 1) % 1; birdAt(-0.45 + 0.12 * Math.sin(p * 6.28), 1.35 + 0.06 * Math.sin(p * 12.56), -0.6, 0.9, 0.8, ff, 0.4);
    FX.push({ kind: "exclaim", pos: [0.55, 0.95, 0.3], size: 0.22, t: 0 });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.9, 1.1, 2.2], look: [-0.15, 0.95, -0.2], fov: 46 }], { creep: 0 });
      overlay = all(hookOv(), note("AVCI GELDİ!", 1, 540, 1440, "#ffffff", BAD));
      break;
    }
    case "yes": {
      const Am = sw(1) - 3, M = WF(E, 9) + 16, M2 = M + 70; // ama, sessiz montaj
      if (f < Am) {
        lizAt(0, RY, 0, 0.3); lizPose({ tail: "new", eye: 1.1 }, f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.0, 1.9], look: [0, 0.55, 0], fov: 46 }, { f: Am, pos: [0.8, 0.95, 1.6], look: [0, 0.55, 0], fov: 46 }]);
        overlay = all(stampTxt("EVET!", 380, OK, 160, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.08));
      } else if (f < M) {
        lizAt(DX - 0.32, 0.12, 0.25, 0); lizPose({ tail: "new", wig: 0.03 }, f);
        dtailAt(DX + 0.32, 0.12, -0.03, 0, f, 0.04);
        cam = E.camAt(f, [{ f: Am, pos: [DX, 3.1, 1.0], look: [DX, 0.1, -0.15], fov: 46 }, { f: M, pos: [DX, 2.9, 0.9], look: [DX, 0.1, -0.15], fov: 46 }]);
        light = { ...DESERT(X), sunI: 1.3 };
        overlay = all(line("AMA AYNISI", 300, "#ffffff", 120), line("DEĞİL!", 415, BAD, 130, X.span(f, sw(3) - 3, sw(3) + 5)), note("YENİ", X.span(f, Am, Am + 6), 280, 1120, "#ffffff", "#7a6a4a"), note("ESKİ", X.span(f, Am, Am + 6), 800, 1120, "#ffffff", "#2e6a2a"), bigNum("≠", 960, ACC, 150, X.back(X.span(f, sw(3) - 2, sw(3) + 6))));
      } else if (f < M2) {
        lizAt(0, RY, 0, 0.5); lizPose({ tail: "orig", wig: 0.05, eye: 1 }, f);
        cam = E.camAt(f, [{ f: M, pos: [2.2, 1.5, 3.0], look: [0, 0.55, 0], fov: 46 }, { f: M2, pos: [1.7, 1.3, 2.4], look: [0, 0.55, 0], fov: 46 }]);
        overlay = all(line("GÜNEŞLENİYOR...", 300, "#ffffff", 110), note("☀ 38°C", X.span(f, M + 10, M + 18), 540, 1440, "#ffffff", "#c8601a"));
      } else {
        const p = X.span(f, M2, sh.f1);
        lizAt(0, RY, 0, 0.5); lizPose({ tail: "orig", wig: 0.05, eye: 1 + 0.4 * X.span(f, M2 + 30, M2 + 36), look: p > 0.5 ? 0.5 : 0 }, f);
        put(R.shadow, -2.4 + 2.4 * p, RY + 0.02, -1.2 + 1.2 * p, 0, [1.6 - 0.6 * p, 1, 1 - 0.3 * p]);
        cam = E.camAt(f, [{ f: M2, pos: [1.6, 1.9, 2.4], look: [0, 0.45, -0.3], fov: 46 }, { f: sh.f1, pos: [1.2, 1.6, 2.0], look: [0, 0.5, -0.2], fov: 46 }]);
        if (f > M2 + 30) FX.push({ kind: "exclaim", pos: [0.25, 0.95, 0.3], size: 0.25 * X.back(X.span(f, M2 + 30, M2 + 36)), t: 0 });
        overlay = all(line("BİR GÖLGE...", 300, "#ffffff", 110), stampTxt("TEHLİKE!", 1440, BAD, 100, X.span(f, M2 + 30, M2 + 37), 0.05));
      }
      break;
    }
    case "drop": {
      const Bl = sw(3) - 2, D = Bl + 8; // bilerek → kopma
      const p = X.span(f, sh.f0, D);
      lizAt(0.1 - 0.25 * X.span(f, D, sh.f1), RY, 0.1, 0.5); lizPose({ tail: f < D ? "orig" : "none", eye: 1.3, run: f > D ? 1 : 0, wig: 0.2 }, f);
      if (f >= D) dtailAt(-0.12, RY - 0.02, -0.22, 0.5, f, 0.55);
      birdAt(-1.2 + 1.0 * X.smooth(p), 2.2 - 1.15 * X.smooth(p), -1.0 + 0.6 * X.smooth(p), 0.9, 0.9, f, 0.6 * p);
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.6, 1.4, 2.6], look: [-0.2, 0.85, -0.2], fov: 46 }, { f: sh.f1, pos: [1.3, 1.2, 2.1], look: [-0.2, 0.75, -0.2], fov: 46 }]);
      if (f >= D && f < D + 10) FX.push({ kind: "burst", pos: [-0.05, 0.6, 0], size: 0.4 * (1 - (f - D) / 10) + 0.001, t: 0 });
      overlay = all(line("TEHLİKEDE", 300, "#ffffff", 120), line("BİLEREK KOPARIR!", 415, ACC, 110, X.span(f, Bl, Bl + 6)));
      break;
    }
    case "wiggle": {
      const Av = sw(6) - 3; // avcının
      dtailAt(-0.1, RY - 0.02, -0.2, 0.5, f, 0.6);
      birdAt(-0.8, RY + 0.5, -0.4, 0.8 + 0.3 * Math.sin(f * 0.2), 0.25, f, 0.3);
      R.bird.rotation.x = 0.4;
      if (f > Av) FX.push({ kind: "question", pos: [-0.75, RY + 1.2, -0.3], size: 0.35, t: 0 });
      const run = X.span(f, Av, sh.f1);
      lizAt(0.4 + 2.4 * run, RY - 0.3 * Math.min(1, run * 3), 0.2 + 0.6 * run, 1.3); lizPose({ tail: "none", run: 1, eye: 1.2 }, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.3, 2.4], look: [-0.3, 0.7, -0.2], fov: 46 }, { f: sh.f1, pos: [1.1, 1.4, 2.8], look: [0.2, 0.7, -0.1], fov: 46 }]);
      overlay = all(line("KUYRUK KIPIRDAR", 300, "#ffffff", 110), line("AVCI ŞAŞIRIR!", 415, ACC, 120, X.span(f, Av, Av + 6)), note("KERTENKELE KAÇTI!", X.back(X.span(f, sw(8) - 3, sw(8) + 5)), 540, 1440, "#ffffff", "#1a6a3a"));
      break;
    }
    case "grow": {
      const g = X.smooth(X.span(f, sh.f0 + 8, sh.f1 - 6));
      lizAt(3.25, 0.02, 0.4, Math.PI / 2); lizPose({ tail: "new", grow: 0.1 + 0.9 * g, wig: 0.04, eye: 1 }, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [3.0, 1.1, 3.0], look: [3.0, 0.35, 0.3], fov: 46 }, { f: sh.f1, pos: [3.0, 1.05, 2.7], look: [3.0, 0.35, 0.3], fov: 46 }]);
      focusPt = [3.2, 0.2, 0.4];
      const wk = Math.max(1, Math.round(1 + 5 * g));
      overlay = all(line("YENİ KUYRUK", 300, "#ffffff", 120), line("UZAR!", 415, OK, 130, X.span(f, sw(4) - 3, sw(4) + 5)), bigNum(wk + ". HAFTA", 1440, ACC, 120, X.span(f, sw(2) - 4, sw(2) + 3)));
      break;
    }
    case "diff": {
      const Kk = sw(4) - 3, Ks = sw(8) - 3, Fr = sw(10) - 3; // kıkırdak, kısa, farklı
      lizAt(DX - 0.32, 0.12, 0.25, 0); dtailAt(DX + 0.32, 0.12, -0.03, 0, f, 0.04);
      const xr = f < Ks;
      lizPose({ tail: "new", wig: 0.03, xray: xr }, f); tailPose(R.dtail, { wig: 0.04, ph: f * 0.1, xray: xr });
      if (xr) R.mats.forEach((m) => { m.opacity = 0.3; m.depthWrite = false; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX, 2.8, 0.85], look: [DX, 0.1, -0.15], fov: 46 }, { f: sh.f1, pos: [DX, 3.0, 0.9], look: [DX, 0.1, -0.15], fov: 46 }]);
      light = { ...DESERT(X), sunI: 1.3 };
      const lenBar = (g, w) => { const a = X.span(f, Ks, Ks + 8); if (a <= 0.01) return; };
      overlay = all(xr ? tint("#06243a", 0.3) : null,
        xr ? line("KEMİK YERİNE", 300, "#ffffff", 110) : line("DAHA KISA", 300, "#ffffff", 120, X.span(f, Ks, Ks + 6)),
        xr ? line("KIKIRDAK!", 415, XR, 130, X.span(f, Kk, Kk + 6)) : line("FARKLI RENK", 415, ACC, 120, X.span(f, Fr, Fr + 6)),
        xr ? note("OMURLAR", X.span(f, sh.f0 + 4, sh.f0 + 10), 800, 1120, "#ffffff", "#5a5a5a") : note("ESKİ", 1, 800, 1120, "#ffffff", "#2e6a2a"),
        xr ? note("KIKIRDAK TÜP", X.span(f, Kk, Kk + 6), 270, 1120, "#ffffff", "#1a5a8a") : note("YENİ", 1, 280, 1120, "#ffffff", "#7a6a4a"));
      break;
    }
    case "you": {
      lizAt(KX + 0.5, 0.52, 0.05, -1.2, 0.9); lizPose({ tail: "new", eye: 1, wig: 0.06 }, f);
      kid({ face: "think", arms: "chin" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.05, 3.6], look: [KX, 0.9, 0], fov: 46 }, { f: sh.f1, pos: [KX, 1.05, 3.3], look: [KX, 0.9, 0], fov: 46 }]);
      focusPt = [KX, 0.9, 0];
      const Q = sw(6);
      overlay = all(line("SEN HİÇ KOPAN BİR", 300, "#ffffff", 100), line("KUYRUK GÖRDÜN MÜ?", 415, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 5)),
        note("GÖRDÜM!", X.back(X.span(f, Q - 4, Q + 4)), 290, 1440, "#ffffff", "#1a6a3a"), note("HİÇ GÖRMEDİM", X.back(X.span(f, Q + 4, Q + 12)), 770, 1440, "#ffffff", "#1a4a8a"));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        lizAt(KX + 0.5, 0.52, 0.05, -1.2, 0.9); lizPose({ tail: "new", eye: 1, wig: 0.06, nod: 0.15 * Math.sin(f * 0.4) }, f);
        kid({ face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.05, 3.3], look: [KX, 0.9, 0], fov: 46 }, { f: LOOP, pos: [KX, 1.05, 3.5], look: [KX, 0.9, 0], fov: 46 }]);
        focusPt = [KX, 0.9, 0];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 600, 420));
      } else {
        hookScene(f - END);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#fff6e8", 0.4 * (1 - back)), hookOv(back), note("AVCI GELDİ!", back, 540, 1440, "#ffffff", BAD));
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
