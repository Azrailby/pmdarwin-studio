// Nötron yıldızından bir çay kaşığı — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA.
// PLAN:
// hook — laboratuvarda parlayan kaşığı tutan bilim insanı, kaşık ağırlıkla masayı çökertiyor; "NÖTRON YILDIZINDAN 1 KAŞIK NE KADAR AĞIR?", "1 MİLYAR TON"
// people — dev terazi: bir yanda kaşık, öbür yanda insan kalabalığı; terazi kaşık tarafına çöker, "BÜTÜN İNSANLARDAN AĞIR"
// city — uzay: dev Güneş ve ışın saçan küçük nötron yıldızı "GÜNEŞ'TEN AĞIR"; sonra şehir üstünde yıldız boyutu halkası "ŞEHİR BÜYÜKLÜĞÜNDE"
// atoms — boşluklu atomlar sıkışıp birbirine yapışır, "BOŞLUK BİLE KALMAMIŞ"
// sink — kaşık yere bırakılır, zemin çatlar, kaşık delikten batar
// you — "SEN O KAŞIĞI NEREYE KOYARDIN?"; sessiz arada parlayan delik "HÂLÂ BATIYOR…"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "people", "city", "atoms", "sink", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const AZ = -1.4, TX = 0.55;        // bilim insanı, masa
const BX = 40;                      // terazi
const SY = 300;                     // uzay
const CX = 80;                      // şehir
const AX = 120, AY = 5;           // atomlar
const GX = 160;                     // batma sahnesi (dış mekân)
const NA = 9;
let R = {};

function makeSpoon(E) {
  const g = E.group(null, [0, -50, 0]);
  const met = E.mat("#c8ccd6");
  const h = E.cyl(0.018, 0.022, 0.32, met, [0, 0, 0.2], { parent: g, seg: 8, center: true }); h.rotation.x = Math.PI / 2;
  E.sphere(0.075, met, [0, 0, 0], { parent: g, seg: 16, scale: [1, 0.35, 1.3] });
  const c = E.sphere(0.06, E.flat("#d8f4ff"), [0, 0.02, 0], { parent: g, seg: 14, scale: [1, 0.45, 1.25] }); c.userData.noink = true;
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  R.ground = E.ground(T.tiles("#d8dce4", "#c8ccd6", 8), 600, 0.3, [0, -0.02, 0]);
  // ---- laboratuvar ----
  S.room({ x: 0, z: -1, w: 6, d: 5, h: 3.4, wall: T.tiles("#eef2f6", "#dde4ea", 10), floor: T.tiles("#d8dce4", "#c8ccd6", 8), door: false, window: false });
  S.shelf(-2.1, -3.2, { seed: 13 });
  R.table = E.group(null, [TX, 0, AZ + 0.2]);
  R.top = E.box(1.3, 0.08, 0.7, E.mat("#e8e8ec"), [0, 0.9, 0], { parent: R.table });
  for (const [a, b] of [[-0.58, -0.3], [0.58, -0.3], [-0.58, 0.3], [0.58, 0.3]]) E.box(0.06, 0.9, 0.06, E.mat("#8a8a92"), [a, 0, b], { parent: R.table });
  E.actor("bilim", { skin: "#e8b48a", shirt: "#f4f4f8", jacket: "#f8f8fc", pants: "#3a3a4a", hair: "short", hairCol: "#5a3a1a", glasses: true, seed: 1154 });
  R.spoon = makeSpoon(E); R.spoon2 = makeSpoon(E);
  // ---- terazi ----
  E.ground; E.box(0.8, 0.12, 0.8, E.mat("#6a4a2a"), [BX, 0, -2]); E.cyl(0.07, 0.07, 2.4, E.mat("#b08a4a"), [BX, 0.1, -2], { seg: 10 });
  R.beam = E.group(null, [BX, 2.5, -2]); E.box(2.4, 0.1, 0.12, E.mat("#c8a050"), [0, -0.05, 0], { parent: R.beam });
  R.pans = [0, 1].map(() => { const p = E.group(null, [0, -50, 0]); E.cyl(0.55, 0.45, 0.08, E.mat("#d8b860"), [0, 0, 0], { parent: p, seg: 20 }); for (let i = 0; i < 3; i++) { const a = i * 2.09; const l = E.cyl(0.006, 0.006, 1.1, E.mat("#555555"), [Math.cos(a) * 0.25, 0.55, Math.sin(a) * 0.25], { parent: p, seg: 4, center: true }); l.rotation.set(Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22); } return p; });
  R.crowd = E.group(null, [0, -50, 0]);
  for (let i = 0; i < 16; i++) { const x = (hsh(i, 1) - 0.5) * 0.7, z = (hsh(i, 2) - 0.5) * 0.6, c = ["#e84a5a", "#3a8ad0", "#4aa06a", "#e8a03a", "#8a5ac8"][i % 5]; E.cyl(0.05, 0.06, 0.2, E.mat(c), [x, 0.04, z], { parent: R.crowd, seg: 8 }); E.sphere(0.05, E.mat(["#f0c8a0", "#c88a60", "#8a5a3a"][i % 3]), [x, 0.3, z], { parent: R.crowd, seg: 10 }); }
  // ---- uzay ----
  R.sun = E.sphere(5, E.flat("#ffc83a", { fog: false }), [0, -500, 0], { seg: 40 }); R.sun.userData.noink = true;
  R.ns = E.group(null, [0, -500, 0]);
  const nsb = E.sphere(0.35, E.flat("#e8f6ff", { fog: false }), [0, 0, 0], { parent: R.ns, seg: 20 }); nsb.userData.noink = true;
  for (const sgn of [1, -1]) { const b = E.cone(0.25, 4, E.flat("#8ad8ff", { fog: false, transparent: true, opacity: 0.55 }), [0, sgn * 2.2, 0], { parent: R.ns, seg: 12 }); b.rotation.x = sgn > 0 ? Math.PI : 0; b.userData.noink = true; }
  for (let i = 0; i < 70; i++) { const m = E.sphere(0.07, E.flat("#ffffff", { fog: false }), [-30 + hsh(i, 1) * 60, SY - 25 + hsh(i, 2) * 50, -40 - hsh(i, 3) * 8], { seg: 6 }); m.userData.noink = true; m.castShadow = false; }
  // ---- şehir ----
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const h = 1 + hsh(i * 5 + j, 3) * 4; E.box(1.6, h, 1.6, E.mat(["#c8d0dc", "#e8d8c0", "#b8c8b8", "#d8c0c0"][(i + j) % 4]), [CX - 6 + i * 3, 0, -6 + j * 3]); }
  R.ring = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.18, 8, 80), E.flat("#4ad8ff")); R.ring.rotation.x = Math.PI / 2; R.ring.position.set(CX, -50, 0); R.ring.userData.noink = true; E.scene.add(R.ring);
  // ---- atomlar ----
  E.plane(12, 10, E.flat("#141c34"), [AX, AY, -3], { noShadow: true });
  R.atoms = []; for (let i = 0; i < NA; i++) { const g = E.group(null, [0, -50, 0]); E.sphere(0.16, E.mat("#e85a4a"), [0, 0, 0], { parent: g, seg: 14 }); const o = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.012, 6, 48), E.flat("#8ad8ff")); o.userData.noink = true; g.add(o); const e = E.sphere(0.05, E.flat("#8ad8ff"), [0.45, 0, 0], { parent: g, seg: 8 }); e.userData.noink = true; g.userData = { o, e }; R.atoms.push(g); }
  // ---- dış mekân (batma) ----
  E.box(14, 0.02, 14, E.mat("#7aa04a", { map: T.grass("#7aa04a") }), [GX, -0.01, -3]);
  S.tree(GX - 3, -7, { s: 1.1 }); S.tree(GX + 3.5, -8, { s: 1.2 }); S.bush(GX + 2, -4, 0.9);
  R.hole = E.cyl(0.5, 0.5, 0.03, E.flat("#1a0e08"), [GX, -50, -2], { seg: 24 }); R.hole.userData.noink = true;
  R.glow = E.cyl(0.25, 0.25, 0.035, E.flat("#bfe8ff"), [GX, -50, -2], { seg: 20 }); R.glow.userData.noink = true;
  R.cracks = []; for (let i = 0; i < 6; i++) { const c = E.box(0.04, 0.03, 0.8, E.flat("#2a1a0e"), [0, -50, 0]); c.userData.noink = true; R.cracks.push(c); }
}

function reset() { hide(R.spoon, R.spoon2, ...R.pans, R.crowd, R.sun, R.ns, R.ring, ...R.atoms, R.hole, R.glow, ...R.cracks); R.top.rotation.set(0, 0, 0); R.top.position.y = 0.9; R.beam.rotation.set(0, 0, 0); R.ground.visible = true; }
const sci = (A, st, o = {}, pos = [TX - 0.6, 0, AZ]) => A.push({ id: "bilim", pos, st: st(1154, o) });
function spoonOnTable(f, sag) { R.top.rotation.z = -0.12 * sag; R.top.position.y = 0.9 - 0.1 * sag; put(R.spoon, TX - 0.2, 0.99 - 0.17 * sag, AZ + 0.25, 0.4, 3.0); R.spoon.rotation.z = -0.12 * sag; }
function balance(tilt) { R.beam.rotation.z = 0.32 * tilt; const L = 1.1; [-1, 1].forEach((s, i) => { const x = BX + s * L * Math.cos(0.32 * tilt), y = 2.5 + s * L * Math.sin(0.32 * tilt) - 1.15; put(R.pans[i], x, y, -2, 0, 1); }); }

const HOOK_CAM = { pos: [0.18, 1.5, 1.5], look: [0.18, 1.28, AZ], fov: 50 };
const hookOv = (a = 1) => hookQ("NÖTRON YILDIZINDAN 1 KAŞIK", "NE KADAR AĞIR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => { spoonOnTable(t, 1); sci(A, stz, { face: "shock", arms: "point", look: 0.6 }); FX.push({ kind: "lines", t: pm(t / 18), pos: [TX - 0.2, 1.25, AZ + 0.3], size: 0.4 }); };

  switch (sh.name) {
    case "hook": {
      const M = sw(8) - 3; // "bir milyar ton"
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.18, 1.45, 1.2], look: [0.18, 1.28, AZ], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.1, AZ];
      overlay = all(hookOv(), f >= M ? bigNum("1 MİLYAR TON", 1430, ACC, 120, X.back(X.span(f, M, M + 8))) : null);
      break;
    }
    case "people": {
      const tilt = X.back(X.span(f, sh.f0 + 4, sh.f0 + 22));
      balance(tilt); put(R.spoon, R.pans[0].position.x, R.pans[0].position.y + 0.08, -2, 0.5, 3.0);
      put(R.crowd, R.pans[1].position.x, R.pans[1].position.y + 0.04, -2, 0, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.1, 5.2], look: [BX, 1.55, -2], fov: 50 }, { f: sh.f1, pos: [BX, 2.1, 4.7], look: [BX, 1.55, -2], fov: 50 }]);
      focusPt = [BX, 1.6, -2];
      overlay = all(line("BÜTÜN İNSANLARIN", 330, "#ffffff", 110), line("TOPLAMINDAN AĞIR", 450, ACC, 115, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "city": {
      const C = sw(5) - 3; // "ama sadece"
      if (f < C) {
        light = SPACEX(X); R.ground.visible = false;
        put(R.sun, -4.5, SY, -14, 0, 1); put(R.ns, 4.0, SY + 0.2, -6, 0, 1); R.ns.rotation.set(0.4, 0, f / 6);
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.0, SY, 9], look: [1.0, SY, -8], fov: 52 }, { f: C, pos: [2.0, SY, 6.5], look: [2.0, SY, -8], fov: 52 }]);
        focusPt = [3, SY, -6];
        overlay = all(line("NÖTRON YILDIZI", 330, "#ffffff", 115), line("GÜNEŞ'TEN AĞIR", 450, ACC, 115, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        light = "day";
        put(R.ring, CX, 0.3, 0, 0, 1); R.ring.rotation.set(Math.PI / 2, 0, 0);
        put(R.ns, CX, 9 - 2 * X.smooth(X.span(f, C, sh.f1)), 0, 0, 1.6); R.ns.rotation.set(0.4, 0, f / 6);
        cam = E.camAt(f, [{ f: C, pos: [CX, 26, 14], look: [CX, 0, 0], fov: 50 }, { f: sh.f1, pos: [CX, 22, 12], look: [CX, 0, 0], fov: 50 }]);
        focusPt = [CX, 0, 0];
        overlay = all(line("AMA SADECE", 330, "#ffffff", 120), line("ŞEHİR BÜYÜKLÜĞÜNDE", 450, ACC, 105, X.span(f, sw(8) - 3, sw(8) + 5)), card("ÇAPI ≈ 20 KM", "Kütlesi Güneş'ten fazla"));
      }
      break;
    }
    case "atoms": {
      light = "day";
      const sq = X.smooth(X.span(f, sw(3) - 3, sw(8)));
      R.atoms.forEach((g, i) => { const gx = (i % 3) - 1, gy = Math.floor(i / 3) - 1, d = 1.15 - 0.82 * sq; put(g, AX + gx * d, AY + gy * d, -1, 0, 1); const { o, e } = g.userData; o.visible = e.visible = sq < 0.6; o.rotation.set(Math.PI / 2 + i, i * 0.7, 0); const a = f / 6 + i; e.position.set(0.45 * Math.cos(a), 0.45 * Math.sin(a) * 0.4, 0.45 * Math.sin(a)); g.children[0].scale.setScalar(1 + 0.9 * sq); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [AX, AY, 4.6], look: [AX, AY, -1], fov: 50 }, { f: sh.f1, pos: [AX, AY, 3.6], look: [AX, AY, -1], fov: 50 }]);
      focusPt = [AX, AY, -1];
      overlay = all(line(sq < 0.5 ? "NORMAL MADDE: BOŞLUK" : "NÖTRON YILDIZI:", 330, "#ffffff", 100), sq >= 0.5 ? stampTxt("BOŞLUK YOK", 470, "#c0302a", 120, X.span(f, sw(7), sw(7) + 7), -0.06) : null);
      break;
    }
    case "sink": {
      light = "day";
      const Y = sw(4) - 3; // "zemini yarıp"
      const drop = X.smooth(X.span(f, sh.f0, Y)), sink = X.span(f, Y, sh.f1);
      sci(A, st, { face: f < Y ? "determined" : "shock", arms: f < Y ? "reach" : "up" }, [GX - 0.85, 0, -2.2]);
      put(R.spoon, GX + 0.05, Math.max(-0.6, 0.9 - 0.88 * drop - 0.7 * sink), -2, 0.4, 2.2);
      if (f >= Y) { put(R.hole, GX, 0.012, -2, 0, 0.6 + 0.3 * sink); put(R.glow, GX, 0.014, -2, 0, 0.6 + 0.4 * Math.sin(f / 4) * 0.2); R.cracks.forEach((c, i) => { const a = i * 1.05 + 0.3; put(c, GX + Math.cos(a) * 0.55, 0.012, -2 + Math.sin(a) * 0.55, 0, [1, 1, 0.3 + 0.9 * X.span(f, Y, Y + 10)]); c.rotation.y = -a + Math.PI / 2; }); FX.push({ kind: "dust", t: pm(f / 14), pos: [GX, 0.15, -1.8], size: 0.6 }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [GX - 0.2, 1.4, 1.2], look: [GX - 0.2, 0.7, -2], fov: 50 }, { f: sh.f1, pos: [GX - 0.1, 1.9, 0.4], look: [GX, 0.1, -2], fov: 50 }]);
      focusPt = [GX, 0.4, -2];
      overlay = all(line("YERE BIRAKSAN", 330, "#ffffff", 120), line("ZEMİNİ YARIP BATAR", 450, "#ff8a5a", 105, X.span(f, Y, Y + 6)));
      break;
    }
    case "you": {
      const Q = Math.round(E.words[51].e * E.fps) + 6;
      if (f < Q) {
        sci(A, st, { face: "think", arms: "shrug" }, [0, 0, AZ]);
        FX.push({ kind: "question", pos: [0.55, 2.3, AZ], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.05, 1.55, 1.3], look: [0.05, 1.3, AZ], fov: 50 }, { f: Q, pos: [0.05, 1.55, 1.0], look: [0.05, 1.3, AZ], fov: 50 }]);
        focusPt = [0, 1.3, AZ];
        overlay = all(line("SEN O KAŞIĞI", 330, "#ffffff", 120), line("NEREYE KOYARDIN?", 450, ACC, 115, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        light = "day";
        put(R.hole, GX, 0.012, -2, 0, 0.9); put(R.glow, GX, 0.014, -2, 0, 0.5 + 0.1 * Math.sin(f / 4));
        R.cracks.forEach((c, i) => { const a = i * 1.05 + 0.3; put(c, GX + Math.cos(a) * 0.55, 0.012, -2 + Math.sin(a) * 0.55, 0, [1, 1, 1.2]); c.rotation.y = -a + Math.PI / 2; });
        cam = E.camAt(f, [{ f: Q, pos: [GX, 2.4, 0.2], look: [GX, 0, -2], fov: 50 }, { f: sh.f1, pos: [GX, 1.6, -0.6], look: [GX, 0, -2], fov: 50 }]);
        focusPt = [GX, 0, -2];
        overlay = all(line("HÂLÂ BATIYOR…", 330, "#ffffff", 120));
      }
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        sci(A, st, { face: "smileOpen", arms: "wave", phase: f / 12 }, [0, 0, AZ]);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.05, 1.55, 1.0], look: [0.05, 1.3, AZ], fov: 50 }, { f: LOOP, pos: [0.05, 1.55, 0.9], look: [0.05, 1.3, AZ], fov: 50 }]);
        focusPt = [0, 1.3, AZ];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.1, AZ];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), hookOv(back));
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
