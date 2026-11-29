// Arı Sürüsü ve Su — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068; // null: %40–55 aralığındaki cümle sonunu ctaKatmani seçer

const NAMES = ["hook", "film", "real", "under", "breath", "chase", "run", "hide", "trap"];
const INKC = "#14202a", ACC = "#ffcf3a", CARDBG = "rgba(14,28,36,.88)", SUBC = "#d8f4ff";
const UX = 200, CH = 300, HX = 400; // su altı kesit, kovalama yolu, kulübe
let R = {};

function makeSwarm(E, n = 80) {
  const g = E.group(null, [0, -50, 0]); g.userData.b = [];
  const dark = E.mat("#2a1d16"), yel = E.mat("#ffc61a");
  for (let i = 0; i < n; i++) { const b = E.sphere(0.045, i % 3 ? dark : yel, [0, 0, 0], { parent: g, seg: 6 }); b.scale.set(1.4, 1, 1); b.castShadow = false; b.userData.k = [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12345.678 % 1, Math.sin(i * 39.425) * 9876.54 % 1].map((v) => Math.abs(v)); g.userData.b.push(b); }
  return g;
}
// sürü: merkez (x,y,z), yarıçap r, yassılık fy, dağılma sp (0 toplu, 1 dağınık)
function swarm(sw, f, x, y, z, r = 0.8, fy = 0.7, sp = 0, dir = [0, 0, 0]) {
  sw.visible = true; sw.position.set(x, y, z); sw.scale.setScalar(1);
  sw.userData.b.forEach((b, i) => {
    const [a, c, d] = b.userData.k, t = f / 30;
    const th = a * 6.283 + t * (1.5 + c * 2), ph = c * 3.14 + t * (1.1 + d);
    const rr = r * (0.35 + 0.65 * d) * (1 + sp * 3 * a);
    b.position.set(rr * Math.cos(th) * Math.sin(ph) + dir[0] * sp * a * 4, rr * fy * Math.cos(ph) + dir[1] * sp * a * 4, rr * Math.sin(th) * Math.sin(ph) * 0.8 + dir[2] * sp * a * 4);
  });
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#7fb048"), 600, 0.25);
  S.hills({ z: -110, col: "#6fa04a" }); S.clouds();
  // ---- göl (x=0) ----
  const wt = T.water("#2fc0c0").clone(); wt.needsUpdate = true; wt.repeat.set(14, 9); R.waterTex = wt;
  E.plane(70, 40, E.mat("#ffffff", { map: wt }), [0, 0.03, -21.2], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  const st = T.sand("#e6cf94").clone(); st.needsUpdate = true; st.repeat.set(16, 1);
  E.plane(70, 2.2, E.mat("#ffffff", { map: st }), [0, 0.02, -0.4], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 10; i++) S.tree(-30 + i * 6.5, -44 - (i % 3) * 3, { s: 1.7, col: "#4f9a46" });
  S.tree(-3.2, 2.5, { s: 1.2 }); S.bush(3.4, 2.2, 1.1); S.bush(-2.2, 4.5, 0.9);
  // ---- su altı kesiti (x=UX) ----
  E.box(12, 6, 0.2, E.mat("#9fd8ff"), [UX, 2.6, -2.2]);
  E.box(12, 2.6, 0.2, E.mat("#1f6f8f"), [UX, 0, -2.1]);
  const wb = E.box(12, 2.6, 3.6, E.mat("#2fb6d0", { transparent: true, opacity: 0.38 }), [UX, 0, -0.3]); wb.userData.noink = true; wb.castShadow = false;
  E.box(12, 0.04, 3.6, E.mat("#bff4ff", { transparent: true, opacity: 0.7 }), [UX, 2.6, -0.3]).userData.noink = true;
  E.box(12, 0.3, 3.6, E.mat("#e6cf94", { map: T.sand("#e6cf94") }), [UX, -0.3, -0.3]);
  for (let i = 0; i < 6; i++) { const w = E.cyl(0.04, 0.06, 0.9 + (i % 3) * 0.4, E.mat("#3f9a5a"), [UX - 2.5 + i * 1.0, 0, -1.6], { seg: 6 }); w.rotation.z = 0.15 * Math.sin(i); }
  R.bub = []; for (let i = 0; i < 8; i++) { const b = E.sphere(0.04 + (i % 3) * 0.015, E.mat("#e8fbff", { transparent: true, opacity: 0.8 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.bub.push(b); }
  // ---- kovalama yolu (x=CH) ----
  const pt = T.dirt("#d2b07a").clone(); pt.needsUpdate = true; pt.repeat.set(1, 20);
  E.plane(2.2, 80, E.mat("#ffffff", { map: pt }), [CH, 0.02, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 12; i++) { S.tree(CH - 4 - (i % 2) * 2, -i * 5, { s: 1.3, col: "#5a9a40" }); S.tree(CH + 4 + (i % 2) * 2, -i * 5 - 2, { s: 1.2, col: "#4f8a3a" }); }
  R.dash = []; for (let i = 0; i < 16; i++) R.dash.push(E.box(0.12, 0.03, 0.45, E.mat("#ffffff"), [CH, 0.04, 3 - i * 1.1]));
  R.mark = E.label(T.sign("300 m+", { bg: "#ffcf3a", fg: "#14202a", size: 170 }), 1.6, 0.6, [CH - 1.1, 2.6, -6.5]);
  // ---- kulübe (x=HX) dış + iç ----
  S.building(HX, -3, { w: 4.5, d: 4, floors: 1, wall: "#c98f5a", roof: "#8a4a3a", door: false, chimney: false, shutter: "#3f5f3a" });
  R.door = E.group(null, [HX - 0.55, 0, -0.98]); E.box(1.1, 2.2, 0.08, E.mat("#6b4428", { map: T.wood("#6b4428") }), [0.55, 0, 0], { parent: R.door });
  E.box(1.3, 2.35, 0.04, E.mat("#2a1d16"), [HX, 0, -1.01]);
  S.car(HX + 3.5, 0.5, { col: "#3f8fd0", rot: 0.3 });
  const IX = HX + 30; // iç mekân
  E.box(8, 1.0, 0.2, E.mat("#e9d6b5", { map: T.plaster("#e9d6b5") }), [IX, 0, -3]);
  E.box(8, 1.0, 0.2, E.mat("#e9d6b5", { map: T.plaster("#e9d6b5") }), [IX, 2.4, -3]);
  E.box(3.2, 1.4, 0.2, E.mat("#e9d6b5", { map: T.plaster("#e9d6b5") }), [IX - 2.4, 1.0, -3]);
  E.box(3.2, 1.4, 0.2, E.mat("#e9d6b5", { map: T.plaster("#e9d6b5") }), [IX + 2.4, 1.0, -3]);
  for (const [w, h, x, y] of [[1.7, 0.1, 0, 1.0], [1.7, 0.1, 0, 2.35], [0.1, 1.4, -0.82, 1.0], [0.1, 1.4, 0.82, 1.0], [0.06, 1.4, 0, 1.0]]) E.box(w, h, 0.12, E.mat("#f4efe4"), [IX + x, y, -2.88]);
  E.plane(1.6, 1.4, E.mat("#cfefff", { transparent: true, opacity: 0.25 }), [IX, 1.7, -2.86], { noink: true, noShadow: true });
  E.plane(8, 6, E.mat("#ffffff", { map: T.planks("#b9824f") }), [IX, 0.01, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(8, 3.4, 0.2, E.mat("#e9d6b5"), [IX - 4, 0, 0], { rot: [0, Math.PI / 2, 0] });
  S.bush(IX - 1, -5, 1.4); S.tree(IX + 1.5, -7, { s: 1.1 });
  R.IX = IX;
  // ---- kafes (son) ----
  R.cage = E.group(null, [0, -50, 0]);
  const cm = E.mat("#2a3a4a");
  for (let i = 0; i < 7; i++) { const c = E.cyl(0.035, 0.035, 2.6, cm, [-1.5 + i * 0.5, 0, 0], { parent: R.cage, seg: 6 }); }
  E.cyl(0.04, 0.04, 3.2, cm, [0, 2.6, 0], { parent: R.cage, seg: 6, center: true }).rotation.z = Math.PI / 2;
  E.cyl(0.04, 0.04, 3.2, cm, [0, 1.3, 0], { parent: R.cage, seg: 6, center: true }).rotation.z = Math.PI / 2;
  R.swarm = makeSwarm(E);
  // ---- karakterler ----
  const me = { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#ff7a3a", pants: "#3b5f8a", seed: 4 };
  E.actor("me", me);
  E.actor("hero", { skin: "#e9c3a0", hair: "spiky", hairCol: "#2a1d16", shirt: "#d03a3a", pants: "#2a3a6a", belt: "#e8c45a", seed: 14 });
}

const filmFrame = (a, broken = 0) => (g, w, h) => { // film şeridi çerçevesi
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a;
  const bw = 95 * k;
  for (const side of [0, 1]) {
    const x0 = side ? w - bw : 0, dy = broken * (side ? 1 : -1) * 260 * k;
    g.fillStyle = "#151515"; g.fillRect(x0, dy, bw, h);
    g.fillStyle = "#f4efe4"; for (let y = 30 * k; y < h; y += 110 * k) { g.beginPath(); g.roundRect(x0 + 28 * k, y + dy, 40 * k, 60 * k, 8 * k); g.fill(); }
  }
  if (broken > 0) { g.strokeStyle = "#ffffff"; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(0, h * 0.42); for (let i = 1; i <= 8; i++) g.lineTo((w * i) / 8, h * 0.42 + (i % 2 ? -50 : 50) * k); g.stroke(); }
  g.restore();
};
const sepia = (a) => (g, w, h) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.fillStyle = "#e0a040"; g.globalCompositeOperation = "multiply"; g.fillRect(0, 0, w, h); g.restore(); };
const arrows = (a, x, y) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = "#ffffff"; g.lineWidth = 12 * k; g.lineCap = "round";
  for (let i = 0; i < 4; i++) { const yy = (y - 90 + i * 60) * k, x0 = (x - 360 + (i % 2) * 40) * k; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 + 220 * k, yy); g.stroke(); g.beginPath(); g.moveTo(x0 + 220 * k, yy); g.lineTo(x0 + 190 * k, yy - 22 * k); g.moveTo(x0 + 220 * k, yy); g.lineTo(x0 + 190 * k, yy + 22 * k); g.stroke(); }
  g.restore(); };

function reset() { hide(R.bub, R.cage); R.swarm.visible = false; R.door.rotation.set(0, 0, 0); }

// kanca kompozisyonu: göl kıyısında koşup suya atlayan karakter + arkada sürü. lf = yerel kare (0 = kare 0)
const HOOK_CAM = { pos: [0.6, 1.7, 5.2], look: [0.1, 1.55, -1.2], fov: 46 };
function hookScene(E, lf, A) {
  const x = 0.35 + 0.004 * lf, y = 0.75 + 0.02 * Math.sin(lf / 6);
  A.push({ id: "me", pos: [x, y, -0.7], roll: -0.35, blob: false, st: { face: "scared", arms: "up", legs: "run", phase: 0.25 + lf / 60, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  swarm(R.swarm, lf, -0.75 + 0.003 * lf, 2.85, -3.2, 1.0, 0.6);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.waterTex.offset.set(f * 0.0012, f * 0.0008);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.6, 1.65, 4.7], look: [0.1, 1.55, -1.2], fov: 45 }], { creep: 0 });
      focusPt = [0, 0, -1]; dof = { focus: [0.35, 1.2, -0.7], amount: 2 };
      overlay = all(tint("#ffd060", 0.06), line("SUYA ATLA?", 330, ACC, 150));
      break;
    }
    case "film": {
      const dive = sw(3); // "dalar"
      const d = X.span(f, dive - 14, dive + 6);
      if (d < 1) A.push({ id: "hero", pos: [X.lerp(-0.6, 0.3, d), X.lerp(0.2, 0.9, Math.sin(d * Math.PI)) - 1.2 * Math.max(0, d - 0.7), X.lerp(0.2, -2.0, d)], roll: -1.2 * d, st: st(14, { face: "determined", arms: "up", legs: "run", phase: f / 20 }) });
      if (f > dive - 2 && f < dive + 18) FX.push({ kind: "puff", pos: [0.3, 0.4, -2.0], size: 1.4, t: X.span(f, dive - 2, dive + 18) });
      const sp = X.easeOut(X.span(f, dive + 6, sw(6) + 10)); // "gider"
      swarm(R.swarm, f, -0.4 + 1.2 * sp, 2.4 + 1.2 * sp, -2.6, 0.8, 0.7, sp, [1, 0.6, -0.5]);
      R.swarm.scale.setScalar(1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.8, 5.2], look: [0, 1.3, -1.5], fov: 46 }, { f: sh.f1, pos: [0.3, 1.9, 4.6], look: [0.1, 1.5, -1.8], fov: 46 }]);
      focusPt = [0, 0, -1.5];
      overlay = all(sepia(0.35), filmFrame(1), stampTxt("FİLMDE", 330, "#ffffff", 110, X.span(f, sh.f0 + 2, sh.f0 + 10), 0));
      break;
    }
    case "real": {
      const br = X.easeOut(X.span(f, sh.f0, sh.f0 + 12));
      swarm(R.swarm, f, 0.2, 1.0, -2.2, 0.85, 0.35);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 4.6], look: [0.1, 1.0, -1.8], fov: 46 }, { f: sh.f1, pos: [0.3, 1.7, 3.9], look: [0.15, 0.9, -2.0], fov: 44 }]);
      focusPt = [0, 0, -2]; shake(sh.f0 + 8, 0.08, 10);
      overlay = all(sepia(0.35 * (1 - br)), filmFrame(1 - br, br), stampTxt("GERÇEK", 340, "#e63946", 140, X.span(f, sh.f0 + 6, sh.f0 + 14)));
      if (t >= 6 && t < 12) flash = 0.35 * (1 - (t - 6) / 6);
      break;
    }
    case "under": {
      A.push({ id: "me", pos: [UX, 0.55 + 0.06 * Math.sin(f / 14), -0.4], roll: 0.05 * Math.sin(f / 20), blob: false, tint: "#a8dce8", st: st(4, { face: "nervous", blush: true, arms: [[60, 60], [60, 60]], legs: "walk", phase: f / 50 }) });
      R.bub.forEach((b, i) => { const q = ((f + i * 11) % 70) / 70; b.visible = true; b.position.set(UX + 0.1 + 0.15 * Math.sin(i * 2 + f / 9), 2.0 + q * 0.55, -0.2 + (i % 2) * 0.1); });
      swarm(R.swarm, f, UX + 0.15 * Math.sin(f / 25), 3.25, -0.4, 0.9, 0.35);
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX, 2.2, 5.6], look: [UX, 2.0, -0.4], fov: 46 }, { f: sh.f1, pos: [UX, 2.25, 5.0], look: [UX, 2.05, -0.4], fov: 46 }]);
      focusPt = [UX, 0, -0.4];
      overlay = card("Sürü bekliyor", "su yüzeyinin hemen üstünde");
      break;
    }
    case "breath": {
      const out = sw(3); // "başını"
      const atk = sw(5); // "an"
      const up = X.smooth(X.span(f, out - 8, out + 4));
      const prot = f > atk - 2;
      A.push({ id: "me", pos: [UX, X.lerp(0.55, 1.25, up), -0.4], blob: false, tint: "#c8eef4", st: st(4, { face: prot ? "scared" : "wow", arms: prot ? [[28, 150], [28, 150]] : [[60, 60], [60, 60]], legs: "stand" }) });
      const rush = X.easeIn(X.span(f, atk - 4, atk + 8));
      swarm(R.swarm, f, UX + X.lerp(1.0, 0.5, rush), X.lerp(3.4, 3.1, rush), -0.4 + 0.3 * rush, X.lerp(0.9, 0.4, rush), 0.45);
      if (f > atk - 4) overlay = all(arrows(X.span(f, atk - 4, atk), 1040, 640));
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX, 2.4, 5.2], look: [UX, 2.2, -0.4], fov: 46 }, { f: atk, pos: [UX, 2.6, 4.2], look: [UX, 2.5, -0.4], fov: 44 }, { f: sh.f1, pos: [UX, 2.65, 3.9], look: [UX, 2.55, -0.4], fov: 44 }]);
      shake(atk, 0.05, 10); focusPt = [UX, 0, -0.4];
      break;
    }
    case "chase": {
      const p = X.span(f, sh.f0, sh.f1);
      const z = X.lerp(-1, -12, p);
      A.push({ id: "me", pos: [CH, 0, z], yaw: Math.PI, st: st(4, { face: "scared", arms: "up", legs: "run", phase: f / 9 }) });
      swarm(R.swarm, f, CH + 0.1 * Math.sin(f / 10), 1.9, z + 3.4, 0.85, 0.6);
      R.dash.forEach((d, i) => { d.visible = d.position.z > z + 0.6; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [CH + 1.0, 7.5, 6], look: [CH, 0.5, -4], fov: 46 }, { f: sh.f1, pos: [CH + 1.0, 7.5, -3], look: [CH, 0.5, -13], fov: 46 }]);
      focusPt = [CH, 0, z];
      overlay = card("Kovalama mesafesi", "yüzlerce metre (≈400 m'ye kadar)", X.span(f, sh.f0 + 20, sh.f0 + 28));
      break;
    }
    case "run": {
      const k = sw(5); // "Koş."
      A.push({ id: "me", pos: [CH, 0, X.lerp(-18, -14, X.span(f, sh.f0, sh.f1))], st: st(4, { face: "determined", arms: "hang", legs: "run", phase: f / 7 }) });
      swarm(R.swarm, f, CH, 1.8, -23, 0.7, 0.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [CH + 0.3, 1.7, -10.5], look: [CH, 1.3, -17], fov: 44 }, { f: sh.f1, pos: [CH + 0.3, 1.6, -9.5], look: [CH, 1.2, -16], fov: 42 }]);
      focusPt = [CH, 0, -15];
      FX.push({ kind: "lines", pos: [CH - 0.7, 1.2, -15.5], size: 0.8, t: f / 30 });
      overlay = all(card("Uzmanların önerisi", "Texas A&M AgriLife"), f >= k - 3 ? line("KOŞ!", 360, "#e63946", 220, 1, X.back(X.span(f, k - 3, k + 5))) : null);
      if (f >= k - 3 && f < k + 3) flash = 0.25;
      break;
    }
    case "hide": {
      const inn = sw(3); // "kapalı"
      if (f < inn) {
        const p = X.span(f, sh.f0, inn - 10);
        const vis = p < 1;
        if (vis) A.push({ id: "me", pos: [HX + X.lerp(1.6, 0.05, p), 0, X.lerp(2.5, -0.9, p)], st: st(4, { face: "scared", arms: [[28, 150], [28, 150]], legs: "run", phase: f / 8 }) });
        R.door.rotation.y = -1.4 * (1 - X.smooth(X.span(f, inn - 12, inn - 3)));
        swarm(R.swarm, f, HX + 1.4, 1.6, 1.2 + 1.5 * (1 - p), 0.8, 0.6);
        cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 1.2, 1.8, 6.5], look: [HX + 0.4, 1.3, -0.5], fov: 46 }, { f: inn, pos: [HX + 1.0, 1.7, 5.5], look: [HX + 0.3, 1.3, -0.8], fov: 46 }]);
        focusPt = [HX, 0, 0];
        if (f > inn - 6) FX.push({ kind: "burst", pos: [HX, 2.4, -0.7], size: 0.7 * X.back(X.span(f, inn - 6, inn)), opt: { text: "KAPI!", size: 80 } });
      } else {
        const IX = R.IX;
        A.push({ id: "me", pos: [IX + 0.5, 0, -1.2], st: st(4, { face: "happy", arms: "hip", sweat: true }) });
        swarm(R.swarm, f, IX - 0.2, 1.75, -3.6, 0.55, 0.8);
        cam = E.camAt(f, [{ f: inn, pos: [IX + 0.3, 1.6, 3.0], look: [IX + 0.2, 1.4, -2.5], fov: 46 }, { f: sh.f1, pos: [IX + 0.3, 1.6, 2.6], look: [IX + 0.2, 1.4, -2.5], fov: 45 }]);
        focusPt = [IX, 0, -1]; light = "interior";
        overlay = card("Kapalı alan", "araba, ev, kulübe");
      }
      break;
    }
    case "trap": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      const c = X.easeOut(X.span(f, sh.f0 + 4, sh.f0 + 20)) * (1 - back);
      if (f < LOOP) {
        put(R.cage, 0.15, X.lerp(5, 0.02, c), -2.3, 0, 1);
        swarm(R.swarm, f, 0.15, 1.6, -2.6, 0.9, 0.4);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 2.2, 4.6], look: [0.15, 1.2, -2.0], fov: 46 }, { f: LOOP, pos: [0.55, 1.9, 5.0], look: [0.12, 1.4, -1.6], fov: 46 }], { creep: 0 });
        shake(sh.f0 + 20, 0.06, 8);
        overlay = all(tint("#0a2a3a", 0.12), line("TUZAK", 330, "#e63946", 170, X.span(f, sh.f0 + 16, sh.f0 + 22)), card("Su sığınak değil", "nefes için çıkman gerekiyor"));
      } else {
        hookScene(E, f - (END - 1), A);
        swarm(R.swarm, f - (END - 1), X.lerp(0.15, -0.75, back), X.lerp(1.6, 2.85, back), X.lerp(-2.6, -3.2, back), X.lerp(0.9, 1.0, back), X.lerp(0.4, 0.6, back));
        put(R.cage, 0.15, X.lerp(0.02, 6, X.easeIn(back)), -2.3, 0, 1);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.55, 1.9, 5.0], look: [0.12, 1.4, -1.6], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1]; dof = { focus: [0.35, 1.2, -0.7], amount: 2 * back };
        overlay = all(tint("#ffd060", 0.06 * back), tint("#0a2a3a", 0.12 * (1 - back)), line("SUYA ATLA?", 330, ACC, 150, back));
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
