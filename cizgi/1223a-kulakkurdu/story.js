// Kulak kurdu (kafaya takılan şarkı) — PMDARWIN (Barış anlatıcı sesi). Kaynak: PLAN.md doğrulanmış bilgi.
export const meta = { fps: 30 };
const BEGEN_KELIME = 29, CTA_Y = 0.068;

const NAMES = ["hook", "name", "weekly", "simple", "brain", "loop", "advice", "listen", "gum"];
const INKC = "#141020", ACC = "#ff7ad0", CARDBG = "rgba(20,16,32,.88)", SUBC = "#f0e6ff";
const KX = 0;     // oda
const LX = 40;    // şema odası (kulak, beyin)
const PX = -40;   // park
const NCOL = ["#ff5a8a", "#ffd24a", "#5ad0ff", "#8aff7a", "#c08aff"];
let R = {};
const GUMX = 0.06, GUMY = 1.44;

function makeNote(E, col, dbl = false) {
  const g = E.group(null, [0, -50, 0]), m = E.mat(col, { emissive: col, glow: 0.35 });
  const h = E.sphere(0.07, m, [0, 0, 0], { parent: g, seg: 14, scale: [1.25, 0.85, 0.6] }); h.rotation.z = 0.35;
  E.cyl(0.012, 0.012, 0.3, m, [0.075, 0, 0], { parent: g, seg: 6 });
  if (dbl) { E.sphere(0.07, m, [0.25, 0.04, 0], { parent: g, seg: 14, scale: [1.25, 0.85, 0.6] }).rotation.z = 0.35; E.cyl(0.012, 0.012, 0.3, m, [0.325, 0.04, 0], { parent: g, seg: 6 }); E.box(0.27, 0.05, 0.03, m, [0.2, 0.28, 0], { parent: g }); }
  else E.box(0.1, 0.05, 0.03, m, [0.12, 0.26, 0], { parent: g }).rotation.z = -0.5;
  return g;
}
function makeEar(E) {
  const g = E.group(null, [0, -50, 0]), skin = E.mat("#f0b890"), inner = E.mat("#d88a70");
  E.sphere(1, skin, [0, 0, 0], { parent: g, seg: 32, scale: [0.62, 1, 0.22] });
  E.sphere(0.7, inner, [0.05, -0.05, 0.08], { parent: g, seg: 28, scale: [0.55, 0.8, 0.18] });
  const rim = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.62, 0.11, 10, 40, Math.PI * 1.3), skin); rim.scale.set(0.95, 1.45, 1); rim.position.set(0.02, 0.05, 0.15); rim.rotation.z = -0.4; E.add(rim, g);
  E.sphere(0.2, E.mat("#5a2a20"), [0.12, -0.22, 0.12], { parent: g, seg: 16, scale: [1, 1.1, 0.4] });   // kulak deliği
  return g;
}
function makeWorm(E) {
  const g = E.group(null, [0, -50, 0]); g.userData.seg = [];
  for (let i = 0; i < 7; i++) g.userData.seg.push(E.sphere(0.13 - i * 0.008, E.mat(i % 2 ? "#8ad85a" : "#7ac84a"), [0, 0, 0], { parent: g, seg: 16 }));
  const head = g.userData.seg[0];
  for (const s of [-1, 1]) { E.sphere(0.045, E.mat("#ffffff"), [s * 0.05, 0.05, 0.1], { parent: head, seg: 10 }); E.sphere(0.022, E.mat("#111111"), [s * 0.05, 0.05, 0.14], { parent: head, seg: 8 }); }
  const band = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.14, 0.018, 8, 30, Math.PI), E.mat("#2a2a3a")); band.position.y = 0.02; E.add(band, head);
  for (const s of [-1, 1]) E.cyl(0.05, 0.05, 0.05, E.mat("#ff5a8a"), [s * 0.14, 0, 0], { parent: head, seg: 14, rot: [0, 0, Math.PI / 2], center: true });
  return g;
}
function brainTex(E) {
  return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#f4a8b8"; c.fillRect(0, 0, w, h); let sd = 7; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    c.strokeStyle = "#c86a84"; c.lineWidth = 9; c.lineCap = "round";
    for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = r() * 6.28; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 2.2; x += Math.cos(a) * 16; y += Math.sin(a) * 16; c.lineTo(x, y); } c.stroke(); } });
}
function makeBrain(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#ffffff", { map: brainTex(E) });
  for (const sx of [-1, 1]) E.sphere(0.5, m, [sx * 0.21, 0, 0], { parent: g, seg: 32, scale: [0.55, 0.72, 1.0] });
  E.sphere(0.24, E.mat("#e898a8"), [0, -0.3, -0.32], { parent: g, seg: 16, scale: [1.4, 0.7, 0.9] });
  return g;
}
function makeBar(E) {
  const g = E.group(null, [0, -50, 0]);
  E.box(1.9, 0.32, 0.12, E.mat("#2a2440"), [0, 0, 0], { parent: g, center: true });
  g.userData.fill = E.box(1.8, 0.22, 0.14, E.mat("#5ad08a", { emissive: "#3aa060", glow: 0.6 }), [0, 0, 0], { parent: g, center: true });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  // yatak odası
  S.room({ x: KX, w: 7, d: 6, h: 3.2, wall: T.wallpaper("#c8d8f0", "#b8c8e8", "dots"), floor: T.planks("#b88a5a") });
  E.ground(T.planks("#b88a5a"), 20, 0.25, [KX, -0.01, 0]);
  S.desk(KX + 0.3, -1.6, { col: "#f0f0f0" }); S.shelf(KX - 2.4, -2.6, { seed: 3 });
  S.rug(KX, 0.6, 3, 2, "#a85ac8"); S.frame(KX + 1.6, 2.1, -2.95, { w: 0.9, h: 0.7, kind: "landscape" });
  E.box(0.42, 0.04, 0.3, E.mat("#e8e0c8"), [KX + 0.6, 0.95, -1.4]);   // defter
  R.notes = []; for (let i = 0; i < 12; i++) R.notes.push(makeNote(E, NCOL[i % 5], i % 3 === 1));
  // park (PX)
  for (let i = 0; i < 6; i++) S.tree(PX - 9 + i * 3.6, -9 - (i % 2) * 2, { s: 1.1 });
  S.bench(PX - 1.5, -2.5, 0); S.lamp(PX + 2.6, -2.8, {}); S.fence(PX - 8, PX + 8, -5.5, {});
  S.hills({ z: -80 }); S.clouds({ n: 5, y: 40, z: -140 });
  // şema odası (LX)
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#2a2040", "#30264a", "dots"), floor: T.planks("#3a3050"), door: false, window: false });
  E.ground(T.planks("#3a3050"), 30, 0.3, [LX, -0.01, 0]);
  R.ear = makeEar(E); R.worm = makeWorm(E); R.brain = makeBrain(E); R.bar = makeBar(E);
  R.loopRing = new E.THREE.Mesh(new E.THREE.TorusGeometry(1.15, 0.05, 8, 80, Math.PI * 1.8), E.flat("#ffd24a", { fog: false })); R.loopRing.userData.noink = true; E.add(R.loopRing);
  R.arrow = E.cone(0.14, 0.3, E.flat("#ffd24a", { fog: false }), [0, -50, 0], { seg: 10 }); R.arrow.userData.noink = true;
  R.gum = E.sphere(0.12, E.mat("#ff8ac8", { transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 20 });
  E.actor("elif", { skin: "#f0c8a8", shirt: "#ffb040", pants: "#3a4a7a", hair: "long", hairCol: "#5a2a1a", seed: 1231 });
  E.actor("emre", { skin: "#d8a070", shirt: "#3a8ad0", pants: "#4a3a2a", hair: "short", hairCol: "#1a1010", seed: 1232 });
  E.actor("nur", { skin: "#c88a60", shirt: "#5ab05a", dress: true, pants: "#5ab05a", hair: "bun", hairCol: "#2a1a10", seed: 1233 });
  E.actor("prof", { skin: "#f0c8a8", shirt: "#f4f4f4", pants: "#3a3a4a", hair: "short", hairCol: "#c8c8c8", glasses: true, beard: true, seed: 1234 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.ear, R.worm, R.brain, R.bar, R.arrow, R.gum, ...R.notes); R.loopRing.visible = false; }
// notalar bir merkez etrafında döner
function swirl(f, cx, cy, cz, n = 8, rad = 0.55, sp = 1, s = 1) {
  for (let i = 0; i < n; i++) { const a = f * 0.05 * sp + (i / n) * Math.PI * 2; put(R.notes[i], cx + Math.cos(a) * rad, cy + Math.sin(a * 2 + i) * 0.12 + (i % 2) * 0.1, cz + Math.sin(a) * rad * 0.6, 0, s); R.notes[i].rotation.z = 0.25 * Math.sin(f / 6 + i); }
}
function wormAt(f, x, y, z, out = 1) { put(R.worm, x, y, z, 0, 1); R.worm.userData.seg.forEach((s, i) => { s.position.set(-i * 0.16 * out, Math.sin(f / 5 - i * 0.9) * 0.08, -i * 0.02); }); }

// kanca: Elif masada, başının etrafında notalar fırıl fırıl, kulaklarını kapatıyor
const HOOK_CAM = { pos: [KX + 0.1, 1.75, 2.1], look: [KX - 0.2, 1.75, -0.85], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "elif", pos: [KX - 0.3, 0, -0.85], st: { face: "nervous", arms: "facepalm", legs: "stand", look: 0, blink: 0, bob: 0, tilt: 0, headTilt: 4 * Math.sin(lf / 10) } });
  swirl(lf, KX - 0.3, 2.25, -0.85, 8, 0.62, 1.2, 0.85);
}
const hookOv = (a = 1) => hookQ("BU ŞARKI KAFANDAN", "NEDEN ÇIKMIYOR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [KX + 0.1, 1.75, 1.75], look: [KX - 0.2, 1.75, -0.85], fov: 48 }], { creep: 0 });
      focusPt = [KX - 0.3, 1.6, -0.85];
      overlay = all(hookOv(), card("SABAHTAN BERİ AYNI ŞARKI", "♪ na-na-na… na-na-na… ♪", X.span(f, sw(2), sw(2) + 8)));
      break;
    }
    case "name": {
      put(R.ear, LX - 0.2, 2.1, -1.0, 0.25, 1.3);
      const out = X.back(X.span(f, sh.f0 + 4, sh.f0 + 20));
      wormAt(f, LX + 0.15 + 0.55 * out, 1.85 + 0.1 * out, -0.6, out);
      swirl(f, LX + 0.6, 2.2, -0.6, 6, 0.75, 1, 0.9);
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.2, 2.1, 3.0], look: [LX + 0.2, 2.0, -0.8], fov: 46 }, { f: sh.f1, pos: [LX + 0.3, 2.05, 2.5], look: [LX + 0.3, 2.0, -0.8], fov: 46 }]);
      focusPt = [LX + 0.3, 2, -0.7];
      overlay = all(line("BİLİM İNSANLARI DİYOR Kİ:", 330, "#ffffff", 90), stampTxt("KULAK KURDU", 470, "#2a9a4a", 120, X.span(f, sw(3) - 2, sw(3) + 6), -0.05), card("İngilizcesi: earworm", "Kafada dönüp duran melodi parçası", X.span(f, sw(5) - 2, sw(5) + 6)));
      break;
    }
    case "weekly": {
      // parkta herkesin başında bir nota; sessizlikte ikinci açı
      const B = sw(8) + 14;
      light = "day";
      const ppl = [["emre", PX - 1.4, -1.2, 1232, "smile"], ["nur", PX + 0.2, -1.8, 1233, "think"], ["elif", PX + 1.6, -1.0, 1231, "happy"]];
      ppl.forEach(([id, x, z, sd, fc], i) => { const walk = (f - sh.f0) / 30; A.push({ id, pos: [x + (i === 1 ? 0 : walk * 0.25 * (i ? -1 : 1)), 0, z], st: { ...st(sd, { face: fc, arms: "hang" }), legs: i === 1 ? "stand" : "walk", phase: f / 16 + i }, flip: i === 2 });
        const p = X.back(X.span(f, sh.f0 + 6 + i * 8, sh.f0 + 14 + i * 8)); put(R.notes[i], x + (i === 1 ? 0 : walk * 0.25 * (i ? -1 : 1)) + 0.05, 2.45 + 0.06 * Math.sin(f / 6 + i), z, 0, Math.max(0.001, p * 1.3)); });
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [PX, 1.6, 4.6], look: [PX, 1.5, -1.4], fov: 50 }, { f: B, pos: [PX, 1.7, 4.0], look: [PX, 1.5, -1.4], fov: 50 }])
                  : E.camAt(f, [{ f: B, pos: [PX + 0.6, 1.9, 1.4], look: [PX + 0.2, 2.1, -1.8], fov: 46 }, { f: sh.f1, pos: [PX + 0.5, 1.9, 1.0], look: [PX + 0.2, 2.1, -1.8], fov: 46 }]);
      focusPt = [PX, 1.6, -1.4];
      const cal = (g, w) => { const k = w / 1080, a = X.span(f, sw(2) - 4, sw(2) + 6); if (a <= 0) return; g.save(); g.globalAlpha = a; const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
        g.fillStyle = "rgba(20,16,32,.85)"; g.beginPath(); g.roundRect(60 * k, 1480 * k, 960 * k, 170 * k, 24 * k); g.fill();
        days.forEach((d, i) => { const x = (130 + i * 137) * k, on = f > sw(2) + 6 + i * 6; g.fillStyle = on && i === 3 ? "#ff7ad0" : "#ffffff"; g.font = FONT(900, 34 * k); g.textAlign = "center"; g.fillText(d, x, 1535 * k);
          if (on && i === 3) { g.font = FONT(900, 60 * k); g.fillText("♪", x, 1615 * k); } else { g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.arc(x, 1595 * k, 12 * k, 0, 7); g.fill(); } }); g.restore(); };
      overlay = all(line("İNSANLARIN ÇOĞU", 330, "#ffffff", 120), line("HAFTADA EN AZ 1 KEZ", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)), cal);
      break;
    }
    case "simple": {
      // basit, hızlı, tekrar eden melodi: 3 notalık dizi zıplıyor
      for (let i = 0; i < 6; i++) { const beat = Math.floor((f - sh.f0) / 6) % 3, on = i % 3 === beat; put(R.notes[i], LX - 0.75 + i * 0.3, 2.0 + (i % 3) * 0.22 + (on ? 0.12 : 0), -0.6, 0, on ? 1.5 : 1.15); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.2, 3.2], look: [LX, 2.2, -0.6], fov: 46 }, { f: sh.f1, pos: [LX, 2.2, 2.8], look: [LX, 2.2, -0.6], fov: 46 }]);
      focusPt = [LX, 2.2, -0.6];
      overlay = all(line("TAKILAN MELODİLER", 330, "#ffffff", 110), bullets(["HIZLI", "BASİT", "TEKRAR EDEN"], 1430, [X.span(f, WF(E, 23) - 4, WF(E, 23) + 4), X.span(f, WF(E, 24) - 4, WF(E, 24) + 4), X.span(f, WF(E, 26) - 4, WF(E, 26) + 4)], "#ffffff", "rgba(20,16,32,.85)", 58));
      break;
    }
    case "brain": {
      put(R.brain, LX, 2.0, -0.8, 0.15 * Math.sin(f / 30), 1.1);
      put(R.bar, LX, 0.95, -0.4, 0, 1); const v = 0.5 + 0.03 * Math.sin(f / 4); R.bar.userData.fill.scale.x = v; R.bar.userData.fill.position.x = -0.9 * (1 - v);
      FX.push({ kind: "question", pos: [LX + 0.95, 2.9, -0.6], size: 0.5 * X.back(X.span(f, sw(1) - 2, sw(1) + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 3.9, 2.2], look: [LX, 1.7, -0.7], fov: 46 }, { f: sh.f1, pos: [LX, 3.7, 1.9], look: [LX, 1.7, -0.7], fov: 46 }]);
      focusPt = [LX, 2, -0.6];
      overlay = all(line("BEYİN YARIM KALANI", 330, "#ffffff", 110), line("TAMAMLAMAK İSTER", 450, "#5ad08a", 115, X.span(f, sw(4) - 3, sw(4) + 6)), note("%50 YARIM", X.span(f, sw(1), sw(1) + 6), 540, 1480, "#ffffff", "#2a9a4a"));
      break;
    }
    case "loop": {
      put(R.brain, LX, 2.25, -0.8, f * 0.01, 1.0);
      const tt = f * 0.06; R.loopRing.visible = true; R.loopRing.position.set(LX, 2.25, -0.3); R.loopRing.rotation.set(0, 0, tt);
      const aa = tt + Math.PI * 1.8; put(R.arrow, LX + Math.cos(aa) * 1.15, 2.25 + Math.sin(aa) * 1.15 - 0.15, -0.3, 0, 1); R.arrow.rotation.set(0, 0, aa);
      for (let i = 0; i < 3; i++) { const a = -f * 0.06 + i * 0.5; put(R.notes[i], LX + Math.cos(a) * 1.15, 2.25 + Math.sin(a) * 1.15, -0.25, 0, 1.2); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 3.2, 3.6], look: [LX, 2.0, -0.5], fov: 46 }, { f: sh.f1, pos: [LX, 3.1, 3.2], look: [LX, 2.0, -0.5], fov: 46 }]);
      focusPt = [LX, 2.2, -0.5];
      overlay = all(line("SADECE BİR PARÇA", 330, "#ffffff", 120), line("→ DÖNGÜ BAŞLAR", 450, "#ffd24a", 120, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "advice": {
      A.push({ id: "prof", pos: [KX + 0.6, 0, -0.6], st: st(1234, { face: "smug", arms: "point", look: -0.3 }), flip: true });
      FX.push({ kind: "idea", pos: [KX + 0.95, 2.55, -0.5], size: 0.45 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 12)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.4, 1.65, 2.2], look: [KX + 0.5, 1.6, -0.6], fov: 48 }, { f: sh.f1, pos: [KX + 0.45, 1.65, 1.8], look: [KX + 0.5, 1.6, -0.6], fov: 48 }]);
      focusPt = [KX + 0.6, 1.6, -0.6];
      overlay = all(line("BİLİM İNSANLARININ", 330, "#ffffff", 110), line("İLGİNÇ ÖNERİSİ", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "listen": {
      A.push({ id: "elif", pos: [KX - 0.3, 0, -0.85], st: st(1231, { face: "happy", arms: "holdR", legs: "stand", prop: { kind: "phone" }, look: 0.3 }) });
      const p = X.smooth(X.span(f, sh.f0 + 4, sh.f1 - 6));
      for (let i = 0; i < 6; i++) { const a = f * 0.05 + i; put(R.notes[i], KX - 0.3 + Math.cos(a) * 0.6, 2.2 + p * 1.4 + i * 0.08, -0.85 + Math.sin(a) * 0.3, 0, Math.max(0.001, 1 - p)); }
      if (p > 0.95) FX.push({ kind: "check", pos: [KX + 0.25, 2.3, -0.7], size: 0.4 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.1, 1.75, 2.1], look: [KX - 0.2, 1.7, -0.85], fov: 48 }, { f: sh.f1, pos: [KX + 0.1, 1.75, 1.8], look: [KX - 0.2, 1.7, -0.85], fov: 48 }]);
      focusPt = [KX - 0.3, 1.5, -0.85];
      const prog = (g, w) => { const k = w / 1080; g.save(); g.fillStyle = "rgba(20,16,32,.85)"; g.beginPath(); g.roundRect(140 * k, 1480 * k, 800 * k, 90 * k, 45 * k); g.fill(); g.fillStyle = "#5ad08a"; g.beginPath(); g.roundRect(160 * k, 1500 * k, 760 * k * Math.max(0.06, p), 50 * k, 25 * k); g.fill(); g.font = FONT(900, 40 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(p > 0.97 ? "BİTTİ ✓" : "♪ " + Math.round(p * 100) + "%", 540 * k, 1526 * k); g.restore(); };
      overlay = all(line("ŞARKIYI", 330, "#ffffff", 120), line("SONUNA KADAR DİNLE", 450, "#5ad08a", 110, X.span(f, sw(1) - 3, sw(1) + 6)), prog);
      break;
    }
    case "gum": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "elif", pos: [KX - 0.3, 0, -0.85], st: st(1231, { face: "smug", arms: "hang", legs: "stand", look: 0 }) });
        const b = X.span(f, sw(2), LOOP - 4); put(R.gum, KX - 0.3 + GUMX, GUMY, -0.6, 0, 0.3 + b * 1.2);
        for (let i = 0; i < 4; i++) put(R.notes[i], KX - 0.9 + i * 0.4, 2.5 - X.span(f, sh.f0, LOOP) * 2.5 - i * 0.1, -0.8, 0, 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX - 0.2, 1.75, 1.5], look: [KX - 0.3, 1.75, -0.85], fov: 46 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [KX - 0.3, 1.6, -0.85];
        overlay = all(line("YA DA", 330, "#ffffff", 120), line("SAKIZ ÇİĞNE", 450, ACC, 140, X.span(f, sw(2) - 3, sw(2) + 6)), card("ÖNERİ 2", "Çene meşgul, döngü bölünür", X.span(f, sw(3), sw(3) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [KX - 0.3, 1.6, -0.85];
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
