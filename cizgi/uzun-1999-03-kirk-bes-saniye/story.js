// 17 Ağustos 1999 belgeseli — BÖLÜM 3/10: Kırk beş saniye (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Sarsıntı: sade çizim oda, sallanan kamera, sayaç 1-5-10-20; düşen eşya, sönen lamba. Kan/yaralı yok.
// Son iki cümle: Türkiye haritası, Gölcük'ten halkalar; Ankara ve İzmir işaretlenir.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.4, captions: false };

const PLAN = [[0, "clock2"], [4, "glass"], [7, "glass2"], [13, "bed"], [17, "s1"], [24, "s5"], [31, "s10"], [35, "pull4"], [45, "s20"], [49, "dark"], [50, "map"], [60, "map2"]];
const BW = -2.5, CLK = [-0.35, 2.15, BW + 0.06], WINX = 1.45, MAPX = -60;
let R = {};

function clockFace(g, w, h) {
  g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill();
  g.strokeStyle = "#2a2430"; g.lineWidth = 10; g.stroke();
  g.fillStyle = "#2a2430"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i), w / 2 + Math.sin(a) * w * 0.36, h / 2 - Math.cos(a) * h * 0.36); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 0.45 : 0.43; g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * r0, h / 2 - Math.cos(a) * h * r0); g.lineTo(w / 2 + Math.sin(a) * w * 0.475, h / 2 - Math.cos(a) * h * 0.475); g.stroke(); }
}
function bayPainting(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.55); sky.addColorStop(0, "#0a1030"); sky.addColorStop(1, "#24305e"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rnd(17); g.fillStyle = "#cfd8ff"; for (let i = 0; i < 60; i++) g.fillRect(r() * w, r() * h * 0.45, 2, 2);
  g.fillStyle = "#f3efd8"; g.beginPath(); g.arc(w * 0.78, h * 0.16, 26, 0, 7); g.fill();
  g.fillStyle = "#151a36"; g.beginPath(); g.moveTo(0, h * 0.52); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.46 - 30 * Math.sin(x / 90) - 18 * Math.sin(x / 37)); g.lineTo(w, h * 0.56); g.lineTo(0, h * 0.56); g.fill();
  const sea = g.createLinearGradient(0, h * 0.55, 0, h); sea.addColorStop(0, "#1a2550"); sea.addColorStop(1, "#0b1230"); g.fillStyle = sea; g.fillRect(0, h * 0.55, w, h * 0.45);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = h * (0.5 + r() * 0.06); g.fillStyle = r() < 0.75 ? "#ffd27a" : "#fff4d0"; g.fillRect(x, y, 3, 3); }
}
// Türkiye haritası + halkalar
const TBOX = [25.3, 34.4, 45.3, 43.1];
function quakeMap(g, w, h, ring, mk) {
  const P = drawTurkeyBase(g, w, h, TBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("KARADENİZ", ...P(34.5, 42.6)); g.fillText("AKDENİZ", ...P(31.5, 35.3));
  const [gx, gy] = P(29.86, 40.72), unit = w / (TBOX[2] - TBOX[0]);
  // yayılan halkalar
  for (let i = 0; i < 6; i++) {
    const rr = ((ring + i / 6) % 1); const rad = rr * unit * 9.5;
    g.strokeStyle = `rgba(255,140,90,${0.75 * (1 - rr)})`; g.lineWidth = 7 * (1 - rr) + 2; g.beginPath(); g.arc(gx, gy, rad, 0, 7); g.stroke();
  }
  // hissedilen alan (soluk dolgu)
  g.fillStyle = "rgba(255,140,90,.08)"; g.beginPath(); g.arc(gx, gy, unit * 7.2 * Math.min(1, ring * 3), 0, 7); g.fill();
  mapDot(g, P, 32.86, 39.93, "ANKARA", { col: "#ffd27a", r: 14, size: 48, a: mk[0] });
  mapDot(g, P, 27.14, 38.42, "İZMİR", { col: "#ffd27a", r: 14, size: 48, a: mk[1], dy: 40 });
  g.fillStyle = "#ff6a4a"; g.beginPath(); g.arc(gx, gy, 16, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  g.font = FONT(900, 48); g.textAlign = "left"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("GÖLCÜK", gx + 24, gy - 30); g.fillStyle = "#ffb08a"; g.fillText("GÖLCÜK", gx + 24, gy - 30);
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#c9b48e", "#bba57d", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  R.clock = E.group(null, CLK);
  E.cyl(0.36, 0.36, 0.06, M("#6b4428"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 40 });
  E.plane(0.62, 0.62, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.035], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.012, M(col), [0, -0.04, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.17, 0.035, "#1d1a24", 0.045); R.hM = hand(0.25, 0.025, "#1d1a24", 0.055); R.hS = hand(0.27, 0.008, "#c0392b", 0.065);
  E.sphere(0.022, M("#1d1a24"), [0, 0, 0.07], { parent: R.clock });
  R.pic = S.frame(-1.6, 1.9, BW + 0.04, { w: 0.7, h: 0.5, kind: "landscape" });

  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, bayPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg });
  E.box(1.9, 0.08, 0.3, fr, [0, -0.1, 0.12], { parent: wg });
  S.table(WINX, BW + 0.55, { w: 1.4, d: 0.7, h: 0.8, col: "#6b4428" });
  R.books = E.box(0.3, 0.06, 0.22, M("#b8262e"), [WINX + 0.1, 0.8, BW + 0.75], { rot: [0, 0.3, 0] });

  R.bed = E.group(null, [-1.85, 0, -1.4]);
  const wd = M("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.5, 0.4, 2.2, wd, [0, 0, 0], { parent: R.bed });
  E.box(1.5, 1.1, 0.1, wd, [0, 0, -1.1], { parent: R.bed });
  E.box(1.42, 0.18, 2.1, M("#e8e4f0"), [0, 0.4, 0], { parent: R.bed });
  E.box(0.9, 0.22, 0.38, M("#f4f0f8"), [0, 0.55, -0.85], { parent: R.bed });
  E.box(1.46, 0.28, 1.6, M("#5a7ab0"), [0, 0.52, 0.28], { parent: R.bed });
  R.stand = E.group(null, [-0.75, 0, -2.15]);
  E.box(0.5, 0.6, 0.45, M("#8a6242", { map: T.wood("#8a6242") }), [0, 0, 0], { parent: R.stand });
  E.cyl(0.05, 0.08, 0.28, M("#d8c8a0"), [-0.1, 0.6, -0.05], { parent: R.stand, seg: 10 });
  E.cone(0.15, 0.17, M("#f4e0b0", { emissive: "#6a5020", glow: 0.5 }), [-0.1, 0.86, -0.05], { parent: R.stand, seg: 14 });
  R.glass = E.group(R.stand, [0.12, 0.6, 0.08]);
  E.cyl(0.045, 0.038, 0.13, M("#cfe6f2", { transparent: true, opacity: 0.55 }), [0, 0, 0], { parent: R.glass, seg: 16 });
  E.cyl(0.04, 0.035, 0.08, M("#6fb0d8"), [0, 0.005, 0], { parent: R.glass, seg: 16 });
  R.ripple = E.cyl(0.039, 0.039, 0.004, M("#bfe4f6"), [0, 0.087, 0], { parent: R.glass, seg: 16, center: true });

  R.cab = E.group(null, [2.75, 0, BW + 0.35]);
  const cw = M("#6a4630", { map: T.wood("#6a4630") });
  E.box(1.2, 2.0, 0.08, cw, [0, 0, -0.26], { parent: R.cab });
  E.box(0.08, 2.0, 0.55, cw, [-0.6, 0, 0], { parent: R.cab }); E.box(0.08, 2.0, 0.55, cw, [0.6, 0, 0], { parent: R.cab });
  E.box(1.2, 0.08, 0.55, cw, [0, 2.0, 0], { parent: R.cab }); E.box(1.2, 0.5, 0.55, cw, [0, 0, 0], { parent: R.cab });
  for (const y of [0.95, 1.45]) E.box(1.12, 0.04, 0.5, cw, [0, y, 0], { parent: R.cab });
  R.cups = [];
  for (const y of [0.99, 1.49]) for (let i = 0; i < 5; i++) { const c = E.group(R.cab, [-0.42 + i * 0.21, y, 0.05]); E.cyl(0.05, 0.04, 0.16, M(y > 1.2 ? "#d0e8f4" : "#f0e6d0", { transparent: y > 1.2, opacity: 0.7 }), [0, 0, 0], { parent: c, seg: 12 }); c.userData.home = [c.position.x, c.position.y, c.position.z]; R.cups.push(c); }
  R.doorL = E.group(R.cab, [-0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [0.29, 0, 0], { parent: R.doorL }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [0.29, 0.14, 0.005], { parent: R.doorL });
  R.doorR = E.group(R.cab, [0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [-0.29, 0, 0], { parent: R.doorR }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [-0.29, 0.14, 0.005], { parent: R.doorR });
  R.lamp = S.hangLamp(0.4, 2.45, -0.6, { col: "#c9a24a", i: 4 });
  R.lampLight = R.lamp.children.find((c) => c.isPointLight);
  R.lampBulb = R.lamp.children.find((c) => c.isMesh && c.geometry.type === "SphereGeometry");
  S.rug(-0.3, 0.2, 2.6, 1.8, "#6a3a3a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 1999 });

  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => quakeMap(g, w, h, 0, [0, 0]));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 0], { noShadow: true });
}

function reset() {
  for (const c of R.cups) { c.position.set(...c.userData.home); c.rotation.set(0, 0, 0); }
  R.doorL.rotation.set(0, 0, 0); R.doorR.rotation.set(0, 0, 0);
  R.bed.position.set(-1.85, 0, -1.4); R.bed.rotation.set(0, 0, 0);
  R.glass.position.set(0.12, 0.6, 0.08); R.glass.rotation.set(0, 0, 0); R.ripple.scale.set(1, 1, 1);
  R.lamp.rotation.set(0, 0, 0); R.lampLight.intensity = 4; R.lampBulb.visible = true;
  R.pic.rotation.set(0, 0, 0);
}
function setClock(sec) {
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2; R.hM.rotation.z = -(m / 60) * Math.PI * 2; R.hH.rotation.z = -((3 + m / 60) / 12) * Math.PI * 2;
}
const quakeAmp = (f) => {
  const b = SHOT_F.bed, s5 = SHOT_F.s5, s10 = SHOT_F.s10, s20 = SHOT_F.s20, d = SHOT_F.dark, m = SHOT_F.map;
  if (f < SHOT_F.glass) return 0;
  if (f < b) return 0.12 * span(f, SHOT_F.glass, b);
  return Math.max(0, keyed(f, [[b, 0.25], [s5, 0.55], [s10, 1.0], [s20, 0.9], [d, 0.6], [m, 0.0]]));
};
function keyed(f, ks) { if (f <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (f <= ks[i + 1][0]) { const t = (f - ks[i][0]) / Math.max(1, ks[i + 1][0] - ks[i][0]); return ks[i][1] + (ks[i + 1][1] - ks[i][1]) * t; } return ks[ks.length - 1][1]; }
function jiggleRoom(f, a) {
  if (a <= 0) return;
  const n = (k, s) => Math.sin(f * k + s);
  R.bed.position.x = -1.85 + n(2.2, 1) * 0.04 * a; R.bed.position.z = -1.4 + n(1.8, 2) * 0.03 * a; R.bed.rotation.y = n(1.5, 3) * 0.02 * a;
  R.lamp.rotation.z = n(0.35, 1) * 0.25 * a; R.lamp.rotation.x = n(0.27, 2) * 0.15 * a;
  R.glass.position.x = 0.12 + n(3.1, 4) * 0.006 * a;
  R.ripple.scale.set(1, 1 + 4 * a * Math.abs(n(4, 1)), 1);
  R.doorL.rotation.y = -0.06 * a * (0.5 + 0.5 * n(1.1, 1)); R.doorR.rotation.y = 0.06 * a * (0.5 + 0.5 * n(1.3, 2));
  R.pic.rotation.z = n(0.5, 3) * 0.12 * a;
}
const NIGHT = (a = 0.38) => tint("#0a1440", a);
const counter = (n, a = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  const x = w - 70 * k, y = 60 * k; g.textAlign = "right"; g.textBaseline = "top";
  g.font = FONT(900, 150 * k); g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(n, x - 90 * k, y); g.fillStyle = "#ffffff"; g.fillText(n, x - 90 * k, y);
  g.font = FONT(900, 52 * k); g.fillStyle = ACC; g.strokeText("SN", x, y + 82 * k); g.fillText("SN", x, y + 82 * k); g.restore();
};
// dört yöne çekilme okları
const arrows4 = (f, a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a * 0.9;
  const cx = w / 2, cy = h * 0.45, d = (230 + 30 * Math.sin(f / 3)) * k;
  for (let i = 0; i < 4; i++) { g.save(); g.translate(cx, cy); g.rotate((i * Math.PI) / 2 + 0.06 * Math.sin(f / 2 + i)); g.translate(d, 0);
    g.fillStyle = ACC; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.lineJoin = "round"; g.beginPath(); g.moveTo(-60 * k, -16 * k); g.lineTo(20 * k, -16 * k); g.lineTo(20 * k, -42 * k); g.lineTo(80 * k, 0); g.lineTo(20 * k, 42 * k); g.lineTo(20 * k, 16 * k); g.lineTo(-60 * k, 16 * k); g.closePath(); g.stroke(); g.fill(); g.restore(); }
  g.restore();
};

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", overlay = null, focusPt = null, caption = true;
  reset();
  const t = f / E.fps;
  setClock(60 + 57 + t);
  const qa = quakeAmp(f);
  jiggleRoom(f, qa);

  switch (sh.name) {
    case "clock2": {
      // 03:01:57 → 03:02:00 ("iki" kelimesinde yelkovan düşer)
      const kf = WF(E, 2);
      setClock(60 + 57 + Math.min(3, Math.max(0, (f - kf + 75) / 25)));
      cam = E.camAt(f, [{ f: 0, pos: [CLK[0] + 0.12, CLK[1] + 0.0, CLK[2] + 1.65], look: [CLK[0], CLK[1] + 0.1, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0], CLK[1] + 0.04, CLK[2] + 1.35], look: [CLK[0], CLK[1] + 0.1, CLK[2]], fov: 40 }], { creep: 0 });
      focusPt = CLK;
      overlay = all(NIGHT(0.4), vign(0.45), line("03:02", 130, ACC, 96, span(f, kf - 2, kf + 6)));
      break;
    }
    case "glass": {
      const a = 0.12 + 0.2 * span(f, sh.f0, sh.f1);
      R.ripple.scale.set(1, 1 + 6 * a * Math.abs(Math.sin(f * 2.1)), 1); R.glass.position.x = 0.12 + Math.sin(f * 3.3) * 0.012 * a;
      const g0 = [-0.75 + 0.12, 0.68, -2.15 + 0.08];
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [g0[0] + 0.25, 0.82, g0[2] + 0.75], look: g0, fov: 36 }, { f: sh.f1, pos: [g0[0] + 0.2, 0.8, g0[2] + 0.6], look: g0, fov: 36 }], { creep: 0.01 }), f, a * 0.5);
      focusPt = g0;
      overlay = all(NIGHT(0.4), vign(0.5));
      break;
    }
    case "glass2": {
      const a = 0.2 + 0.15 * span(f, sh.f0, sh.f1);
      jiggleRoom(f, a);
      A.push(silhouette("sen", [-1.85, -0.62, -2.05], { face: "sleep", blink: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.0, 0.4], look: [-0.9, 0.85, -2.1], fov: 42 }, { f: sh.f1, pos: [0.3, 1.05, 0.2], look: [-1.0, 0.85, -2.1], fov: 42 }]), f, a * 0.6);
      focusPt = [-0.75, 0.7, -2.1];
      overlay = all(NIGHT(0.4), vign(0.5));
      break;
    }
    case "bed": {
      A.push(silhouette("sen", [R.bed.position.x, -0.62, -2.05], { face: "sleep", blink: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [-1.6, 1.6, 2.4], look: [-1.8, 0.75, -1.4], fov: 42 }, { f: sh.f1, pos: [-1.55, 1.55, 2.0], look: [-1.8, 0.75, -1.4], fov: 42 }]), f, qa);
      focusPt = [-1.85, 0.7, -1.4];
      overlay = all(NIGHT(0.38), vign(0.45));
      break;
    }
    case "s1": {
      const up = sm(span(f, sh.f0 + 4, sh.f0 + 30));
      A.push(silhouette("sen", [R.bed.position.x, -0.62 + up * 0.5, -2.05 + up * 0.25], { face: "shock", blink: 0, arms: up > 0.5 ? "reach" : "hang", tilt: 3 * Math.sin(f / 4) * qa }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [-1.3, 1.45, 1.4], look: [-1.85, 1.0, -1.7], fov: 42 }, { f: sh.f1, pos: [-1.25, 1.4, 1.1], look: [-1.85, 1.0, -1.7], fov: 42 }]), f, qa);
      focusPt = [-1.85, 1, -1.8];
      overlay = all(NIGHT(0.38), vign(0.45), counter("1"));
      break;
    }
    case "s5": {
      const o1 = backE(span(f, sw(2) - 2, sw(2) + 10)), o2 = backE(span(f, sw(2) + 4, sw(2) + 16));
      R.doorL.rotation.y = -1.6 * o1 + Math.sin(f * 0.9) * 0.08 * o1; R.doorR.rotation.y = 1.5 * o2 + Math.sin(f * 1.1) * 0.08 * o2;
      const fall0 = sw(5) - 4;
      R.cups.forEach((c, i) => {
        const [hx, hy, hz] = c.userData.home, ft = (f - fall0 - (i % 5) * 3 - (i < 5 ? 6 : 0)) / 30;
        c.position.x = hx + Math.sin(f * 2.3 + i) * 0.012 * qa;
        if (ft > 0 && i % 2 === 0) { const slide = Math.min(ft / 0.25, 1) * 0.45, fallT = Math.max(0, ft - 0.25); c.position.z = hz + slide + fallT * 0.4; c.position.y = Math.max(0, hy - 4.9 * fallT * fallT); c.rotation.x = Math.min(Math.PI / 2, fallT * 6); }
      });
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [1.9, 1.35, 1.0], look: [2.75, 1.05, BW + 0.35], fov: 44 }, { f: sh.f1, pos: [1.85, 1.3, 0.85], look: [2.75, 1.0, BW + 0.35], fov: 44 }]), f, qa);
      focusPt = [2.75, 1, BW + 0.5];
      overlay = all(NIGHT(0.36), vign(0.45), counter("5"));
      break;
    }
    case "s10": {
      const sway = Math.sin(f / 5) * 6 * qa;
      A.push(silhouette("sen", [0.2, 0, -2.05], { face: "scared", blink: 0, arms: [[70, -40], [120, 20]], tilt: -8 + sway, lean: -0.25 + 0.1 * Math.sin(f / 6), legs: "stand" }, { yaw: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.4, 1.6], look: [0.1, 1.1, -2.2], fov: 46 }, { f: sh.f1, pos: [0.85, 1.35, 1.35], look: [0.1, 1.1, -2.2], fov: 46 }]), f, qa * 1.3);
      focusPt = [0.2, 1.1, -2];
      overlay = all(NIGHT(0.36), vign(0.45), counter("10"));
      break;
    }
    case "pull4": {
      // oda genel plan; kamera her eksende çekiştirilir
      const n = (k, s) => Math.sin(f * k + s);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.7, 3.4], look: [0, 1.3, -1.5], fov: 50 }, { f: sh.f1, pos: [0.3, 1.65, 3.0], look: [0, 1.3, -1.5], fov: 50 }]);
      cam.pos[0] += n(1.1, 1) * 0.12 * qa; cam.pos[1] += n(1.6, 2) * 0.08 * qa; cam.pos[2] += n(0.9, 3) * 0.12 * qa; cam.roll = n(0.8, 4) * 0.05 * qa;
      cam = shakeCam(cam, f, qa);
      A.push(silhouette("sen", [0.2 + n(1.1, 1) * 0.08, 0, -2.05], { face: "scared", blink: 0, arms: [[70, -40], [120, 20]], tilt: 8 * n(0.9, 2), legs: "stand" }, { yaw: 0 }));
      focusPt = [0, 1.2, -1.5];
      overlay = all(NIGHT(0.36), vign(0.5), arrows4(f, sm(span(f, sw(4) - 4, sw(4) + 8))), counter("10", 1 - span(f, sh.f0, sh.f0 + 12)));
      break;
    }
    case "s20": {
      const off = sw(2) + 6, fl = f > off - 18 && f < off && ((f * 7) % 5 < 2), dead = f >= off;
      R.lampLight.intensity = dead || fl ? 0 : 4; R.lampBulb.visible = !(dead || fl);
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.5, 2.6], look: [0.3, 2.0, -0.8], fov: 46 }, { f: sh.f1, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      overlay = all(NIGHT(0.36), vign(0.5), tint("#000000", dead ? 0.55 : fl ? 0.35 : 0), counter("20"));
      break;
    }
    case "dark": {
      R.lampLight.intensity = 0; R.lampBulb.visible = false;
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }, { f: sh.f1, pos: [0.5, 1.4, 2.1], look: [0.3, 1.9, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      const k = sm(span(f, sh.f0, sh.f1 - 4));
      overlay = all(NIGHT(0.36), tint("#000000", 0.55 + 0.45 * k), counter("20", 1 - k));
      break;
    }
    case "map":
    case "map2": {
      const m0 = SHOT_F.map, ring = ((f - m0) / 75) % 1;
      const mk = [sm(span(f, WF(E, 67) - 4, WF(E, 67) + 8)), sm(span(f, WF(E, 68) - 4, WF(E, 68) + 8))];
      redraw(R.mapTex, f, (g, w, h) => quakeMap(g, w, h, ring, mk));
      const fadeIn = sm(span(f, m0, m0 + 15));
      cam = E.camAt(f, [{ f: m0, pos: [MAPX - 1.5, 2.75, 3.6], look: [MAPX - 1.5, 2.75, 0], fov: 40 }, { f: SHOT_F.map2, pos: [MAPX - 1.1, 2.6, 4.4], look: [MAPX - 1.1, 2.6, 0], fov: 40 }, { f: END, pos: [MAPX - 0.1, 2.5, 6.0], look: [MAPX - 0.1, 2.5, 0], fov: 40 }], { creep: 0.02 });
      light = "day";
      overlay = all(vign(0.35), tint("#000000", 1 - fadeIn), note("Kandilli: 7,4  ·  USGS: 7,6  ·  Süre: ~45 sn", sm(span(f, m0 + 20, m0 + 40)), "tr"));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay, caption });
}
const backE = (x) => { const c = 1.70158; x = clamp01(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

// ================= ortak (uzun-1999 bölümleri, YATAY 1920x1080) =================
// Çekim planı: PLAN = [[kelime indeksi, ad], ...] — çekim, o kelimenin başlangıcından 3 kare önce başlar.
// Altyazı: motorun kelime kelime altyazısı kapalı (meta.captions=false); tam cümle altyazı phrases.json'dan çizilir.
// Geçiş: bölüm başında ve sonunda 0,4 sn siyahtan/siyaha yumuşak geçiş (birleştirme için).
let SHOTS = null, END = 900, SW = [], SHOT_F = {}, SENT = [];
async function loadPhrases(E) {
  if (E.CAST && E.CAST.FACES) E.CAST.FACES.blank = { eye: "none", brow: null, mouth: "none" }; // silüet: yüz detayı yok
  let ph = [];
  try { const r = await fetch("../work/phrases.json?v=" + Date.now()); if (r.ok) ph = await r.json(); } catch (e) {}
  // virgül/iki nokta ile bölünmüş parçaları cümleye birleştir
  SENT = []; let cur = null;
  for (const p of ph) {
    if (!cur) cur = { text: p.text, s: p.s, e: p.e, w0: p.w0, w1: p.w1 };
    else { cur.text += " " + p.text; cur.e = p.e; cur.w1 = p.w1; }
    if (/[.?!…]["'”]?$/.test(p.text.trim())) { SENT.push(cur); cur = null; }
  }
  if (cur) SENT.push(cur);
}
function buildShots(E) {
  const fps = E.fps, w = E.words;
  SHOTS = PLAN.map(([wi, n, off = 0], i) => [i === 0 ? 0 : Math.max(1, Math.round(((w[Math.min(wi, w.length - 1)]?.s ?? i * 3) + off) * fps) - 3), n]); // off: sn kaydırma (sessiz araları bölmek için)
  SW = PLAN.map(([wi]) => wi);
  END = w.length ? Math.ceil((w[w.length - 1].e + meta.tail) * fps) : 900;
  SHOTS.forEach(([f0, n]) => { if (SHOT_F[n] === undefined) SHOT_F[n] = f0; });
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const WE = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].e * E.fps) : 0);
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g, draw, key: null }; return t; }
function redraw(tex, key, fn) { if (tex.userData.key === key) return; tex.userData.key = key; const { c, g } = tex.userData; g.clearRect(0, 0, c.width, c.height); fn(g, c.width, c.height); tex.needsUpdate = true; }
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sm = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const span = (f, a, b) => clamp01((f - a) / Math.max(1, b - a));

// ---------- 2D katman (k = h/1080) ----------
const INKC = "#0b0c16", ACC = "#ffcf5a", RED = "#e0533d", GRN = "#5fc46a";
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const vign = (a = 0.5) => (g, w, h) => { g.save(); const r = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 1.0); r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };
// ortalı yazı (y: 1080'e göre px)
const line = (txt, y, col, size, a = 1, o = {}) => (g, w, h) => {
  if (a <= 0.01 || !txt) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = o.align || "center"; g.textBaseline = "middle";
  const x = o.x !== undefined ? o.x * k : w / 2, sc = o.sc || 1; g.translate(x, y * k); g.scale(sc, sc);
  g.font = FONT(o.wt || 900, size * k); if (o.spacing) g.letterSpacing = o.spacing * k + "px";
  if (o.stroke !== false) { g.lineJoin = "round"; g.lineWidth = (o.lw || 12) * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); }
  g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// köşe etiketi / kaynak notu
const note = (txt, a = 1, pos = "br") => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a) * 0.9; g.font = FONT(700, 28 * k); g.textBaseline = "middle";
  const tw = g.measureText(txt).width, pad = 18 * k, bw = tw + pad * 2, bh = 50 * k;
  const x = pos[1] === "r" ? w - 50 * k - bw : 50 * k, y = pos[0] === "b" ? h - 50 * k - bh - (pos === "br" || pos === "bl" ? 0 : 0) : 50 * k;
  g.fillStyle = "rgba(8,10,20,.62)"; g.beginPath(); g.roundRect(x, y, bw, bh, 12 * k); g.fill();
  g.fillStyle = "#e8ecf6"; g.textAlign = "left"; g.fillText(txt, x + pad, y + bh / 2 + 1 * k); g.restore();
};
// başlık kartı (bölüm içi ara başlık): kutulu büyük yazı
const chip = (txt, x, y, size, col, bg, a = 1, sc = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  g.font = FONT(900, size * k); const tw = g.measureText(txt).width, px = size * 0.45 * k, bh = size * 1.45 * k;
  g.fillStyle = bg; g.beginPath(); g.roundRect(-tw / 2 - px, -bh / 2, tw + px * 2, bh, 16 * k); g.fill();
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// tam cümle altyazı (alt orta, gerekirse iki satır)
const CAP = { size: 46, y: 0.885, maxW: 0.74 };
function wrap2(g, txt, maxW) {
  if (g.measureText(txt).width <= maxW) return [txt];
  const ws = txt.split(" "); let best = null;
  for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(" "), b = ws.slice(i).join(" "); const m = Math.max(g.measureText(a).width, g.measureText(b).width); if (!best || m < best[0]) best = [m, [a, b]]; }
  return best[1];
}
const captionLayer = (E, f) => (g, w, h) => {
  const t = f / E.fps; let s = null;
  for (let i = 0; i < SENT.length; i++) { const x = SENT[i], nx = SENT[i + 1]; const end = nx ? Math.min(nx.s - 0.05, x.e + 0.9) : x.e + 1.0; if (t >= x.s - 0.08 && t < end) { s = x; s._end = end; break; } }
  if (!s) return;
  const k = h / 1080, a = Math.min(1, (t - s.s + 0.08) / 0.15, (s._end - t) / 0.15);
  g.save(); g.globalAlpha = clamp01(a); g.font = FONT(800, CAP.size * k); g.textAlign = "center"; g.textBaseline = "middle";
  const lines = wrap2(g, s.text, w * CAP.maxW), lh = CAP.size * 1.28 * k, y0 = h * CAP.y - (lines.length - 1) * lh;
  const mw = Math.max(...lines.map((l) => g.measureText(l).width));
  g.fillStyle = "rgba(6,8,16,.55)"; g.beginPath(); g.roundRect(w / 2 - mw / 2 - 28 * k, y0 - lh / 2 - 10 * k, mw + 56 * k, lh * lines.length + 20 * k, 14 * k); g.fill();
  lines.forEach((l, i) => { g.lineJoin = "round"; g.lineWidth = 7 * k; g.strokeStyle = INKC; g.strokeText(l, w / 2, y0 + i * lh); g.fillStyle = "#ffffff"; g.fillText(l, w / 2, y0 + i * lh); });
  g.restore();
};
// bölüm başı/sonu 0,4 sn geçiş
const edgeFade = (f, E) => { const n = Math.round(0.4 * E.fps); return Math.min(1, (f + 1) / (n + 1), (END - 1 - f + 1) / (n + 1)); };
function finish(f, E, out) {
  const ov = out.overlay, ef = edgeFade(f, E), cap = out.caption !== false;
  out.overlay = (g, w, h, s) => { if (ov) ov(g, w, h, s); if (cap) captionLayer(E, f)(g, w, h); if (ef < 1) tint("#000000", 1 - ef)(g, w, h); };
  out.caption = false;
  return out;
}
// sarsıntı yardımcıları
const nzf = (f, k, s) => Math.sin(f * k + s) * 0.6 + Math.sin(f * k * 2.3 + s * 1.7) * 0.4;
function shakeCam(cam, f, a, m = 1) {
  if (a <= 0) return cam;
  cam.pos = [cam.pos[0] + nzf(f, 1.9, 1) * 0.06 * a * m, cam.pos[1] + nzf(f, 2.4, 2) * 0.045 * a * m, cam.pos[2] + nzf(f, 1.6, 3) * 0.03 * a * m];
  cam.look = [cam.look[0] + nzf(f, 1.7, 4) * 0.05 * a * m, cam.look[1] + nzf(f, 2.1, 5) * 0.04 * a * m, cam.look[2]];
  cam.roll = (cam.roll || 0) + nzf(f, 1.3, 6) * 0.035 * a; return cam;
}
const silhouette = (id, pos, st, o = {}) => ({ id, pos, st: { ...st, face: "blank", blink: 0 }, tint: "#1a1d2c", blob: false, ...o });

// ---------- Türkiye haritası (kaba ana hat, boylam/enlem) ----------
const TR_OUT = [[26.04, 40.6], [26.35, 40.95], [26.6, 41.35], [26.32, 41.72], [26.6, 41.95], [27.55, 41.98], [28.0, 41.65], [28.6, 41.3], [29.1, 41.23], [29.9, 41.15], [30.6, 41.15], [31.3, 41.12], [32.0, 41.55], [32.9, 41.85], [33.6, 42.0], [34.5, 41.95], [35.2, 41.72], [35.9, 41.72], [36.4, 41.25], [37.0, 41.15], [37.8, 40.98], [38.6, 40.95], [39.5, 41.05], [40.3, 40.95], [41.0, 41.15], [41.5, 41.52], [42.5, 41.45], [43.4, 41.1], [43.7, 40.7], [43.6, 40.1], [44.3, 40.0], [44.8, 39.7], [44.4, 39.4], [44.2, 38.8], [44.4, 38.3], [44.3, 37.95], [44.8, 37.3], [44.2, 37.25], [43.5, 37.25], [42.8, 37.35], [42.3, 37.15], [41.3, 37.08], [40.2, 37.1], [39.2, 36.67], [38.3, 36.85], [37.4, 36.65], [36.7, 36.83], [36.6, 36.2], [36.2, 35.85], [35.9, 36.3], [36.2, 36.6], [35.8, 36.75], [35.0, 36.6], [34.6, 36.8], [33.8, 36.2], [32.8, 36.05], [32.0, 36.55], [31.0, 36.85], [30.6, 36.6], [30.4, 36.25], [29.7, 36.15], [29.1, 36.65], [28.5, 36.75], [27.8, 36.6], [27.4, 37.05], [27.25, 37.45], [27.0, 37.75], [26.8, 38.2], [26.35, 38.25], [26.6, 38.55], [26.85, 38.75], [26.7, 39.0], [26.9, 39.5], [26.1, 39.5], [26.25, 40.05], [26.7, 40.45], [26.2, 40.25]];
// Marmara Denizi (kaba)
const TR_MARMARA = [[26.65, 40.42], [26.95, 40.62], [27.25, 40.95], [27.7, 40.98], [28.2, 41.0], [28.65, 40.97], [28.98, 41.0], [29.1, 40.88], [29.35, 40.8], [29.6, 40.77], [29.9, 40.77], [29.95, 40.73], [29.75, 40.71], [29.55, 40.7], [29.35, 40.66], [29.2, 40.6], [29.05, 40.43], [28.85, 40.42], [28.75, 40.4], [28.4, 40.4], [28.05, 40.37], [27.8, 40.33], [27.5, 40.33], [27.25, 40.42], [26.85, 40.3], [26.6, 40.18], [26.4, 40.05], [26.55, 40.3]];
// Tuz Gölü + Van Gölü (yer tutucu, küçük)
const TR_LAKES = [[[33.2, 38.95], [33.55, 38.95], [33.6, 38.65], [33.3, 38.6]], [[42.3, 38.95], [42.9, 38.95], [43.4, 38.6], [43.0, 38.35], [42.5, 38.5]]];
// Kuzey Anadolu Fayı (doğu→batı), Karlıova → Saros
const NAF = [[41.0, 39.3], [40.2, 39.6], [39.5, 39.72], [38.6, 39.95], [37.8, 40.2], [37.0, 40.45], [36.0, 40.7], [35.2, 40.85], [34.3, 41.0], [33.4, 40.95], [32.6, 40.85], [31.8, 40.75], [31.2, 40.78], [30.6, 40.72], [30.0, 40.72], [29.6, 40.72], [29.1, 40.74], [28.6, 40.82], [28.0, 40.78], [27.4, 40.7], [26.9, 40.6], [26.6, 40.55]];
const mapProj = (box, w, h) => (lon, lat) => [((lon - box[0]) / (box[2] - box[0])) * w, ((box[3] - lat) / (box[3] - box[1])) * h];
function polyPath(g, P, pts, close = true) { g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); if (close) g.closePath(); }
// harita tabanı: deniz + kara + Marmara (box: [lon0, lat0, lon1, lat1])
function drawTurkeyBase(g, w, h, box, o = {}) {
  const P = mapProj(box, w, h);
  g.fillStyle = o.sea || "#0d1630"; g.fillRect(0, 0, w, h);
  // ince enlem/boylam ağı
  g.strokeStyle = "rgba(120,140,190,.12)"; g.lineWidth = 2;
  for (let lo = Math.ceil(box[0]); lo <= box[2]; lo++) { const [x] = P(lo, 0); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let la = Math.ceil(box[1]); la <= box[3]; la++) { const [, y] = P(0, la); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // komşu kara (soluk)
  g.fillStyle = o.other || "#1a2136"; g.beginPath(); g.moveTo(...P(20, 42.2)); g.lineTo(...P(26.6, 41.95)); g.lineTo(...P(26.32, 41.72)); g.lineTo(...P(26.6, 41.35)); g.lineTo(...P(26.04, 40.6)); g.lineTo(...P(20, 40.6)); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(...P(36.2, 35.85)); g.lineTo(...P(36.6, 36.2)); g.lineTo(...P(36.7, 36.83)); g.lineTo(...P(37.4, 36.65)); g.lineTo(...P(38.3, 36.85)); g.lineTo(...P(39.2, 36.67)); g.lineTo(...P(40.2, 37.1)); g.lineTo(...P(41.3, 37.08)); g.lineTo(...P(42.3, 37.15)); g.lineTo(...P(42.8, 37.35)); g.lineTo(...P(44.2, 37.25)); g.lineTo(...P(44.8, 37.3)); g.lineTo(...P(44.3, 37.95)); g.lineTo(...P(44.4, 38.3)); g.lineTo(...P(44.2, 38.8)); g.lineTo(...P(44.4, 39.4)); g.lineTo(...P(44.8, 39.7)); g.lineTo(...P(44.3, 40.0)); g.lineTo(...P(43.6, 40.1)); g.lineTo(...P(43.7, 40.7)); g.lineTo(...P(43.4, 41.1)); g.lineTo(...P(48, 41.3)); g.lineTo(...P(48, 34)); g.lineTo(...P(36, 34)); g.closePath(); g.fill();
  // Türkiye
  g.fillStyle = o.land || "#2a3350"; polyPath(g, P, TR_OUT); g.fill();
  g.strokeStyle = o.coast || "#5a6890"; g.lineWidth = o.coastW || 4; g.lineJoin = "round"; g.stroke();
  g.fillStyle = o.sea || "#0d1630"; polyPath(g, P, TR_MARMARA); g.fill(); g.strokeStyle = o.coast || "#5a6890"; g.lineWidth = (o.coastW || 4) * 0.8; g.stroke();
  // boğazlar
  g.strokeStyle = o.sea || "#0d1630"; g.lineWidth = Math.max(4, w / 400); g.beginPath(); g.moveTo(...P(29.0, 41.0)); g.lineTo(...P(29.08, 41.22)); g.stroke();
  g.beginPath(); g.moveTo(...P(26.65, 40.42)); g.lineTo(...P(26.2, 40.05)); g.stroke();
  for (const L of TR_LAKES) { g.fillStyle = "#1a2a50"; polyPath(g, P, L); g.fill(); }
  return P;
}
function mapDot(g, P, lon, lat, name, o = {}) {
  const [x, y] = P(lon, lat), r = o.r || 10, a = o.a ?? 1; if (a <= 0.01) return;
  g.save(); g.globalAlpha = a; g.fillStyle = o.col || "#ffd27a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke();
  if (name) { g.font = FONT(900, o.size || 40); g.textAlign = o.align || "left"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 8; g.strokeStyle = INKC; const dx = (o.align === "right" ? -1 : 1) * (r + 12), dy = o.dy || -r - 14; g.strokeText(name, x + dx, y + dy); g.fillStyle = o.tcol || "#e8ecf6"; g.fillText(name, x + dx, y + dy); }
  g.restore();
}
