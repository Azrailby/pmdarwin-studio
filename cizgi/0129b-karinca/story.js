// Sel Gelince Karıncalar Nasıl Boğulmaz? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Georgia Tech, PNAS 2011.
// PLAN:
// hook — yağmurda su yükselir, toprak tepenin üstünde şaşkın kahraman karınca; 'birbirine'de karıncalar halka halka kenetlenip sal olur, kamera geri çekilir; 'CANLI SAL!'
// link — üç karınca yakın plan, bacaklar uzanıp birbirine kenetlenir 'KENETLENİR!'; sessiz arada salın tepeden dönen görüntüsü 'BİNLERCE KARINCA'
// bubble — su altından salın alt yüzü: gümüş hava kabarcıkları belirir 'HAVA KABARCIKLARI'; 'sal suyun'da kamera yüzeye çıkar 'YÜZER ↑'
// queen — salın ortasında kraliçe + beyaz yumurtalar, etrafta işçiler 'KRALİÇE · YUMURTALAR → ORTADA'
// weeks — sal sel suyunda süzülür, ışık gün→akşam→gece; '1. HAFTA… 2… 3…' 'HAFTALARCA'
// you — kahraman karınca yakın plan 'SEN BUNU BİLİYOR MUYDUN?'
// cta — 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına (tepe + yükselen su) döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 14, CTA_Y = 0.068;

const NAMES = ["hook", "link", "bubble", "queen", "weeks", "you", "cta"];
const INKC = "#1a1210", ACC = "#ffcf3a", CARDBG = "rgba(20,24,30,.88)", SUBC = "#e8ecf2";
const ANT = "#a8341a", ANTD = "#6a1e10";
let R = {};

// karınca: +z yönüne bakar; detail=true → göz, anten, eklemli bacak
function ant(E, o = {}) {
  const { col = ANT, detail = false, s = 1, eyes = true } = o;
  const g = E.group(null, [0, -50, 0]); const inner = E.group(g, [0, 0, 0]); inner.scale.setScalar(s);
  const M = E.mat(col), MD = E.mat(o.dark || ANTD);
  const ab = E.group(inner, [0, 0.5, -0.55]); E.sphere(0.32, MD, [0, 0, 0], { parent: ab, scale: [1, 0.85, 1.3] });
  E.sphere(0.09, M, [0, 0.48, -0.22], { parent: inner, seg: 10 });
  E.sphere(0.17, M, [0, 0.52, 0.02], { parent: inner, scale: [1, 0.95, 1.5] });
  const head = E.group(inner, [0, 0.74, 0.36]); E.sphere(0.27, M, [0, 0, 0], { parent: head, scale: [1.08, 1, 1] });
  const legs = [];
  if (o.simple) { for (let i = 0; i < 3; i++) { const b = E.box(1.15, 0.05, 0.05, MD, [0, 0.36, 0.12 - i * 0.14], { parent: inner, center: true }); b.rotation.y = (i - 1) * 0.45; b.castShadow = false; } }
  else for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    const lg = E.group(inner, [side * 0.1, 0.42, 0.12 - i * 0.14]); lg.rotation.y = side * (i - 1) * -0.45;
    const up = E.group(lg, [0, 0, 0]); up.rotation.z = -side * 1.05;
    E.cyl(0.035, 0.035, 0.36, MD, [0, 0, 0], { parent: up, seg: 6 });
    const lo = E.group(up, [0, 0.36, 0]); lo.rotation.z = -side * 1.57;
    E.cyl(0.03, 0.02, 0.6, MD, [0, 0, 0], { parent: lo, seg: 6 });
    legs.push({ lg, up, lo, side, i });
  }
  if (detail) {
    for (const side of [-1, 1]) {
      const a = E.group(head, [side * 0.12, 0.18, 0.08]); a.rotation.set(0.5, 0, side * -0.35);
      E.cyl(0.025, 0.025, 0.34, MD, [0, 0, 0], { parent: a, seg: 6 }).position.y = 0.17;
      const a2 = E.group(a, [0, 0.34, 0]); a2.rotation.set(-1.2, 0, side * 0.3); E.cyl(0.022, 0.03, 0.3, MD, [0, 0, 0], { parent: a2, seg: 6 }).position.y = 0.15;
      E.sphere(0.04, MD, [0, 0.3, 0], { parent: a2, seg: 8 });
      g.userData["ant" + side] = a;
      const md = E.cone(0.05, 0.16, MD, [side * 0.09, -0.14, 0.22], { parent: head, rot: [1.4, 0, side * 0.3], seg: 6 });
    }
    if (eyes) { g.userData.eyes = [];
      for (const side of [-1, 1]) { E.sphere(0.105, E.mat("#ffffff"), [side * 0.12, 0.06, 0.2], { parent: head, seg: 16 }); const pu = E.sphere(0.055, E.mat("#14100e"), [side * 0.12, 0.05, 0.3], { parent: head, seg: 12 }); g.userData.eyes.push(pu); } }
  }
  g.userData.legs = legs; g.userData.head = head; g.userData.inner = inner;
  return g;
}
// bacak duruşu: spread 0 = normal, 1 = yana uzanmış (kenetlenme); walk faz
function legPose(a, spread = 0, ph = 0, amp = 0) {
  a.userData.legs.forEach(({ lg, up, lo, side, i }) => { const w = Math.sin(ph + i * 2.1 + (side > 0 ? Math.PI : 0)) * amp;
    lg.rotation.y = side * (i - 1) * -0.45 + w; up.rotation.z = -side * (1.05 + 0.35 * spread); lo.rotation.z = -side * (1.57 - 0.95 * spread); });
}

export function build(E) {
  const { S, T, THREE } = E;
  R.ground = E.ground(T.grass("#5a7a3a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -80, col: "#4a6a4a", n: 8 });
  for (let i = 0; i < 10; i++) S.tree(-50 + i * 11 + hsh(i, 1) * 4, -40 - hsh(i, 2) * 15, { s: 2.2, col: "#3f6a3a" });
  for (let i = 0; i < 7; i++) E.cloud(-60 + i * 20, 30 + hsh(i, 3) * 6, -80 - hsh(i, 4) * 20, 2.4, i + 3);
  // toprak tepe (yuva)
  R.mound = E.cone(2.6, 1.25, E.mat("#8a6a44", { map: T.dirt("#8a6a44") }), [0, 0, 0], { seg: 18 });
  // dev çimen yaprakları (karınca ölçeği)
  R.blades = E.group(null, [0, 0, 0]);
  for (let i = 0; i < 26; i++) { const a = hsh(i, 5) * 6.283, r = 3.2 + hsh(i, 6) * 9; const h = 2.5 + hsh(i, 7) * 3.5;
    const b = E.cone(0.09, h, E.mat(hsh(i, 8) > 0.5 ? "#5a9a3a" : "#4a8a34"), [Math.cos(a) * r, 0, Math.sin(a) * r], { parent: R.blades, seg: 5 }); b.rotation.z = (hsh(i, 9) - 0.5) * 0.4; }
  // su (opak üst yüz) + su altından görülen yarı saydam alt yüz
  R.water = S.water({ size: 400, y: 0.3, col: "#5f7f72" });
  R.under = E.plane(400, 400, E.mat("#3a7a9a", { transparent: true, opacity: 0.5, side: THREE.DoubleSide }), [0, -50, 0], { rot: [-Math.PI / 2, 0, 0], noink: true }); R.under.castShadow = false;
  // sal: iki katman basit karınca
  R.raft = E.group(null, [0, -50, 0]); R.raftAnts = [];
  const rings = [[0, 1], [0.5, 6], [1.0, 12], [1.5, 17], [2.0, 23], [2.5, 28], [3.0, 34]];
  let n = 0;
  for (const layer of [0, 1]) rings.forEach(([r, c], ri) => { for (let k = 0; k < c; k++) {
    const a = (k / c) * 6.283 + layer * 0.3 + hsh(n, 11) * 0.2, rr = r + (hsh(n, 12) - 0.5) * 0.25 + layer * 0.3;
    const A = ant(E, { s: 0.42 + hsh(n, 13) * 0.08, col: hsh(n, 14) > 0.5 ? ANT : "#8a2a16", simple: true }); R.raft.add(A);
    A.userData.home = [Math.cos(a) * rr, layer ? -0.2 : 0, Math.sin(a) * rr, hsh(n, 15) * 6.283, ri / 7, layer];
    R.raftAnts.push(A); n++; } });
  // kabarcıklar (salın altı)
  R.bubbles = [];
  for (let i = 0; i < 46; i++) { const a = hsh(i, 21) * 6.283, r = Math.sqrt(hsh(i, 22)) * 3.0;
    const b = E.sphere(0.06 + hsh(i, 23) * 0.07, E.mat("#e8f6ff", { emissive: "#9fd4ff", glow: 0.55 }), [Math.cos(a) * r, -0.42 - hsh(i, 24) * 0.12, Math.sin(a) * r], { parent: R.raft, seg: 12 }); b.userData.noink = true; R.bubbles.push(b); }
  // kraliçe + yumurtalar (salın ortası)
  R.queen = ant(E, { s: 1.1, col: "#7a2412", dark: "#4a120a", detail: true }); R.raft.add(R.queen);
  R.eggs = E.group(R.raft, [0, 0, 0]);
  for (let i = 0; i < 9; i++) { const e = E.group(R.eggs, [0.62 + (hsh(i, 31) - 0.5) * 0.4, 0.36 + hsh(i, 32) * 0.12, 0.25 + (hsh(i, 33) - 0.5) * 0.6]); E.sphere(0.09, E.mat("#fbf6ea"), [0, 0, 0], { parent: e, scale: [1, 1, 1.5], seg: 12 }); e.rotation.y = hsh(i, 34) * 3; }
  // kahraman karınca + yakın plan için iki komşu
  R.hero = ant(E, { detail: true }); R.n1 = ant(E, { detail: true, eyes: true, col: "#982e18" }); R.n2 = ant(E, { detail: true, eyes: true, col: "#982e18" });
}

const pv = (o) => { o.visible = true; };
function reset() { hide(R.hero, R.n1, R.n2); R.under.visible = false; R.mound.position.y = 0.625; R.raft.visible = false; R.raft.position.y = -50; R.mound.visible = true; R.blades.visible = true; R.ground.visible = true; R.bubbles.forEach((b) => (b.visible = false)); R.queen.visible = false; R.eggs.visible = false; }
const SKYL = (X) => ({ ...X.LIGHTS.day, sun: "#eef2f8", sunI: 1.05, az: -40, el: 45, sky: "#a8b2c0", ground: "#4a4a40", hemiI: 0.95, amb: 0.25, top: "#55617a", bot: "#b4bcc6", fog: "#9aa4b0", fogNear: 30, fogFar: 150, card: "#f2f4f8", sat: 1.02, warm: -0.01, con: 1.06, vig: 0.38 });
const HOOK_CAM = { pos: [0.25, 2.25, 4.2], look: [0, 1.55, 0], fov: 46 };
const hookOv = (a = 1) => all(line("SEL GELİNCE KARINCALAR", 300, "#ffffff", 92, a), line("NASIL BOĞULMAZ?", 415, ACC, 118, a));
// yağmur çizgileri (2D)
const rain = (f, a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = 0.45 * a; g.strokeStyle = "#e8eef8"; g.lineWidth = 3 * k;
  for (let i = 0; i < 70; i++) { const x = hsh(i, 41) * 1200 - 60, y = pm(hsh(i, 42) + f * (0.045 + hsh(i, 43) * 0.02)) * 2000 - 40; g.beginPath(); g.moveTo(x * k, y * k); g.lineTo((x - 14) * k, (y + 60) * k); g.stroke(); } g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = SKYL(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, 1, 0];
  reset();
  const wt = R.water.userData.water; wt.offset.set(pm(f * 0.0015), pm(f * 0.001));
  const setWater = (y) => { R.water.position.y = y; };
  const heroAt = (x, y, z, yaw = 0, o = {}) => { put(R.hero, x, y, z, yaw, o.s || 1); legPose(R.hero, o.spread || 0, o.ph || 0, o.amp || 0);
    const t = (o.t ?? f) / 30; R.hero.userData.inner.position.y = 0.02 * Math.sin(t * 5); R.hero.userData.head.rotation.set(o.nod || 0, o.turn || 0.12 * Math.sin(t * 1.7), 0);
    R.hero.userData["ant-1"].rotation.z = 0.35 + (o.wave || 0) * Math.sin(t * 9) * 0.5; R.hero.userData["ant1"].rotation.z = -0.35 - 0.08 * Math.sin(t * 3);
    R.hero.userData.eyes.forEach((e) => e.scale.setScalar(o.shock ? 0.7 : 1)); };
  // sal: p = oluşum oranı (0..1), y = su
  const raftAt = (y, p = 1, spin = 0) => { R.raft.visible = true; R.raft.position.set(0, y, 0); R.raft.rotation.y = spin;
    R.raftAnts.forEach((a) => { const [x, yy, z, yaw, ring, layer] = a.userData.home; const q = X.clamp((p - ring * 0.85) / 0.15); if (q <= 0.01) { a.visible = false; return; }
      a.visible = true; a.position.set(x, yy + (1 - X.easeOut(q)) * 0.9, z); a.rotation.set(0, yaw, 0); a.scale.setScalar(1); }); };
  const hookScene = (ff) => { // tepe + yükselen su (ff: kanca karesi)
    setWater(0.35 + 0.55 * X.smooth(X.clamp(ff / 70)));
    heroAt(0, 1.2, 0.1, 0.1, { shock: true, ph: ff / 3, amp: 0.25, t: ff });
  };

  switch (sh.name) {
    case "hook": {
      const L = sw(5) - 4; // birbirine
      if (f < L) {
        hookScene(f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: L, pos: [0.1, 2.2, 3.4], look: [0, 1.5, 0], fov: 46 }], { creep: 0 });
        focusPt = [0, 1.3, 0];
        overlay = all(rain(f), hookOv(), f > 20 ? note("SU YÜKSELİYOR!", X.back(X.span(f, 20, 28)), 540, 1420, "#ffffff", "#1f5f9a") : null);
      } else {
        const p = X.span(f, L, sh.f1 - 30), wy = 0.9 + 0.62 * X.smooth(X.span(f, L, L + 50));
        setWater(wy); R.mound.position.y = 0.625 - 0.4 * p; raftAt(wy - 0.08, p, f * 0.002);
        heroAt(0.15, wy + 0.28, 0.3, 0.2, { shock: p < 0.5, ph: f / 4, amp: 0.15 });
        cam = E.camAt(f, [{ f: L, pos: [0.3, 3.0, 4.6], look: [0, 1.3, 0], fov: 46 }, { f: sh.f1, pos: [0.3, 9.5, 7.6], look: [0, 0.8, -0.3], fov: 46 }]);
        focusPt = [0, wy, 0];
        overlay = all(rain(f, 1 - p), line("BİRBİRİNE TUTUNUR", 300, "#ffffff", 92), stampTxt("CANLI SAL!", 1420, "#c0302a", 120, X.span(f, sw(9) - 3, sw(9) + 5), -0.06));
      }
      break;
    }
    case "link": {
      const K = sw(3) - 3, T2 = sw(3) + 22; // kenetlenir; sonra tepeden sal
      if (f < T2) {
        setWater(0.1); R.mound.visible = false;
        const sp = X.smooth(X.span(f, sh.f0 + 10, K + 4));
        heroAt(0, 0.12, 0, 0, { spread: sp, ph: f / 5, amp: 0.12 * (1 - sp) });
        put(R.n1, -0.72, 0.12, -1.0, 0.35); legPose(R.n1, sp, f / 5 + 1, 0.12 * (1 - sp)); put(R.n2, 0.72, 0.12, -1.0, -0.35); legPose(R.n2, sp, f / 5 + 2, 0.12 * (1 - sp));
        for (const a of [R.n1, R.n2]) { a.userData["ant-1"].rotation.z = 0.35; a.userData["ant1"].rotation.z = -0.35; }
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.7, 4.8], look: [0, 0.45, -0.4], fov: 46 }, { f: T2, pos: [0.0, 1.5, 4.0], look: [0, 0.4, -0.4], fov: 46 }]);
        focusPt = [0, 0.5, 0];
        if (f >= K && f < K + 5) flash = 0.15;
        overlay = all(line("BACAKLARLA", 300, "#ffffff", 110), line("KENETLENİR", 420, ACC, 120, X.span(f, K, K + 6)), stampTxt("KİLİT!", 1420, "#c0302a", 110, X.span(f, K, K + 7), 0.06));
      } else {
        setWater(1.5); R.mound.visible = false; raftAt(1.42, 1, 0.3 + (f - T2) * 0.006);
        heroAt(Math.cos(0.3) * 0.0, 1.72, 0.3, 0.3, { ph: 0 });
        cam = E.camAt(f, [{ f: T2, pos: [0, 10.5, 0.8], look: [0, 1.4, 0], fov: 46 }, { f: sh.f1, pos: [0, 8.2, 0.6], look: [0, 1.4, 0], fov: 46 }], { creep: 0.05 });
        focusPt = [0, 1.4, 0];
        overlay = all(line("BİNLERCE", 300, "#ffffff", 120, X.span(f, T2, T2 + 8)), line("KARINCA = 1 SAL", 425, ACC, 100, X.span(f, T2 + 12, T2 + 20)));
      }
      break;
    }
    case "bubble": {
      const B = sw(3) - 3, U = sw(6) - 6; // kabarcıkları, sal (suyun üstünde)
      const up = X.smooth(X.span(f, U, U + 24));
      setWater(1.5); R.mound.visible = false; raftAt(1.42, 1, 0.5 + f * 0.002);
      R.under.visible = up < 0.5; R.under.position.y = 1.49;
      R.bubbles.forEach((b, i) => { const q = X.span(f, B + (i % 12) * 2, B + (i % 12) * 2 + 6); b.visible = q > 0.01; b.scale.setScalar(Math.max(0.01, X.back(q))); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 0.35, 4.2], look: [0, 1.35, 0], fov: 50 }, { f: U, pos: [0, 0.5, 3.6], look: [0, 1.3, 0], fov: 50 }, { f: U + 24, pos: [0, 3.6, 4.8], look: [0, 1.2, 0], fov: 46 }, { f: sh.f1, pos: [0, 3.9, 4.4], look: [0, 1.2, 0], fov: 46 }], { creep: 0.04 });
      focusPt = [0, 1.4, 0];
      if (up < 0.5) light = { ...SKYL(X), fog: "#2a6a8a", fogNear: 2, fogFar: 40, top: "#4a8ab0", bot: "#2a5a7a", sky: "#7ab0d0", warm: -0.04 };
      overlay = all(tint("#1a5a8a", 0.28 * (1 - up)), line(up < 0.5 ? "SALIN ALTI" : "SU YÜZEYİ", 300, "#ffffff", 110),
        line("HAVA KABARCIKLARI", 415, "#bfe6ff", 96, X.span(f, B, B + 6) * (1 - up)), line("SU ÜSTÜNDE YÜZER!", 415, ACC, 100, up),
        card("HAVA = CAN SİMİDİ", "Kabarcıklar salı batmaktan korur", X.span(f, sw(5) - 2, sw(5) + 6)));
      break;
    }
    case "queen": {
      setWater(1.5); R.mound.visible = false; raftAt(1.42, 1, 0.08 * Math.sin(f / 25));
      // ortadaki karıncaları gizle, kraliçe + yumurtalar
      R.raftAnts.forEach((a) => { if (a.userData.home[4] < 0.2 && a.userData.home[5] === 0) a.visible = false; });
      R.queen.visible = true; R.queen.position.set(0, 0.12, -0.35); R.queen.rotation.set(0, 0, 0); R.queen.scale.setScalar(1); legPose(R.queen, 0.2);
      R.queen.userData.head.rotation.set(0, 0.15 * Math.sin(f / 20), 0);
      R.eggs.visible = true;
      const Y = sw(2) - 3, O = sw(3) - 3;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 4.4, 4.6], look: [0, 1.75, 0.1], fov: 46 }, { f: sh.f1, pos: [0.4, 3.7, 3.6], look: [0, 1.75, 0.1], fov: 46 }], { creep: 0.05 });
      focusPt = [0, 1.6, 0];
      overlay = all(line("KRALİÇE", 300, "#ffffff", 120), line("+ YUMURTALAR", 415, ACC, 100, X.span(f, Y, Y + 6)),
        bullets(["ORTADA", "GÜVENDE TAŞINIR"], 1380, [X.span(f, O, O + 7), X.span(f, sw(4) - 3, sw(4) + 4)], "#ffffff", "rgba(20,24,30,.88)", 56));
      break;
    }
    case "weeks": {
      const t = X.span(f, sh.f0, sh.f1);
      setWater(1.5); R.mound.visible = false; R.blades.visible = true;
      R.raft.visible = true; raftAt(1.42, 1, 0.9 + f * 0.003); R.raft.position.x = -3 + 6 * t;
      heroAt(R.raft.position.x, 1.72, 0.3, 0.3, {});
      cam = E.camAt(f, [{ f: sh.f0, pos: [-3, 6.5, 9], look: [-1.5, 1.4, 0], fov: 46 }, { f: sh.f1, pos: [3, 6.5, 9], look: [1.5, 1.4, 0], fov: 46 }], { creep: 0 });
      focusPt = [R.raft.position.x, 1.4, 0];
      const NL = { ...X.LIGHTS.night, sunI: 0.9, hemiI: 1.0, amb: 0.3 };
      light = t < 0.5 ? [SKYL(X), X.LIGHTS.golden, t * 2] : [X.LIGHTS.golden, NL, (t - 0.5) * 2];
      const wk = Math.min(3, 1 + Math.floor(t * 3));
      overlay = all(line("BU SAL", 300, "#ffffff", 110), line("HAFTALARCA YÜZER", 415, ACC, 104, X.span(f, sw(2) - 3, sw(2) + 5)), bigNum(wk + ". HAFTA", 1420, "#ffffff", 110, 1));
      break;
    }
    case "you": {
      setWater(1.5); R.mound.visible = false; raftAt(1.42, 1, 1.0);
      heroAt(0.15, 1.72, 0.3, 0.15, { turn: 0.1 * Math.sin(f / 9) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.65, 3.1], look: [0.15, 2.3, 0.3], fov: 46 }, { f: sh.f1, pos: [0.3, 2.6, 2.7], look: [0.15, 2.3, 0.3], fov: 46 }]);
      focusPt = [0.15, 2.2, 0.3];
      FX.push({ kind: "question", pos: [0.85, 2.75, 0.4], size: 0.5 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      overlay = all(line("SEN BUNU", 300, "#ffffff", 120), line("BİLİYOR MUYDUN?", 415, ACC, 112, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        setWater(1.5); R.mound.visible = false; raftAt(1.42, 1, 1.0);
        heroAt(0.15, 1.72, 0.3, 0.15, { wave: 1, nod: 0.1 * Math.sin(f / 4) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.6, 2.7], look: [0.15, 2.3, 0.3], fov: 46 }, { f: LOOP, pos: [0.3, 2.7, 3.2], look: [0.15, 2.3, 0.3], fov: 46 }]);
        focusPt = [0.15, 2.2, 0.3];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 430));
      } else {
        hookScene(f - END); wt.offset.set(pm((f - END) * 0.0015), pm((f - END) * 0.001));
        R.water.position.y = 0.35; // kare 0 su seviyesi
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.3, 0];
        overlay = all(tint("#dfe8f2", 0.5 * (1 - back)), rain(f - END), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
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
