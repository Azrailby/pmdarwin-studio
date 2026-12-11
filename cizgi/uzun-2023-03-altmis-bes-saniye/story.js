// 6 Şubat 2023 belgeseli — BÖLÜM 3/9: Altmış beş saniye (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// 1999'daki sarsıntı dili: kış odası sarsılır (müzik yok, derin uğultu), saniye sayacı akar.
// Harita: Pazarcık'tan iki yöne yayılan kırmızı kırılma (kuzeydoğu→Malatya, güneybatı→Hatay); dalga Hatay'a ~50 sn'de ulaşır.
// Köşe notu: 'AFAD: 7,7 · USGS: 7,8 · Etkili süre: ~65 sn'. Kan/yaralı/enkaz yok. CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.4, captions: false };

const PLAN = [[0, "clock2"], [5, "glass"], [8, "bed"], [15, "rupmap"], [34, "cab"], [38, "stand"], [42, "hatay"], [52, "s60"], [57, "dark"]];
const BW = -2.5, CLK = [-0.35, 2.15, BW + 0.06], WINX = 1.45, MAPX = -60;
let R = {};

function clockFace(g, w, h) {
  g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill();
  g.strokeStyle = "#2a2430"; g.lineWidth = 10; g.stroke();
  g.fillStyle = "#2a2430"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i), w / 2 + Math.sin(a) * w * 0.36, h / 2 - Math.cos(a) * h * 0.36); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 0.45 : 0.43; g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * r0, h / 2 - Math.cos(a) * h * r0); g.lineTo(w / 2 + Math.sin(a) * w * 0.475, h / 2 - Math.cos(a) * h * 0.475); g.stroke(); }
}
function snowPainting(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, "#0a1230"); sky.addColorStop(1, "#2a3a66"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rnd(23);
  g.fillStyle = "#3a4a78"; g.beginPath(); g.moveTo(0, h * 0.5); for (let x = 0; x <= w; x += 30) g.lineTo(x, h * 0.36 - 60 * Math.abs(Math.sin(x / 170)) - 25 * Math.sin(x / 53)); g.lineTo(w, h * 0.6); g.lineTo(0, h * 0.6); g.fill();
  for (let i = 0; i < 9; i++) {
    const bx = i * (w / 9) + r() * 20, bw = w / 9 - 14, bh = h * (0.18 + r() * 0.22), by = h * 0.78 - bh;
    g.fillStyle = ["#22263a", "#262b40", "#1e2234"][i % 3]; g.fillRect(bx, by, bw, bh); g.fillStyle = "#dfe7fa"; g.fillRect(bx - 3, by - 6, bw + 6, 8);
    for (let yy = by + 14; yy < h * 0.76; yy += 26) for (let xx = bx + 8; xx < bx + bw - 12; xx += 22) { g.fillStyle = r() < 0.07 ? "#ffd27a" : "#141a2e"; g.fillRect(xx, yy, 11, 13); }
  }
  g.fillStyle = "#dfe7fa"; g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 240; i++) { g.beginPath(); g.arc(r() * w, r() * h, 1.5 + r() * 2.5, 0, 7); g.fill(); }
  const fg = g.createRadialGradient(w / 2, h / 2, h * 0.15, w / 2, h / 2, h * 0.75); fg.addColorStop(0, "rgba(230,240,255,0)"); fg.addColorStop(1, "rgba(230,240,255,.65)"); g.fillStyle = fg; g.fillRect(0, 0, w, h);
}
// kırılma haritası. pNE/pSW: kırılma ilerleyişi, ring: dalga, hat: Hatay vurgusu, mk: il etiketleri
function rupTex(g, w, h, o) {
  const P = drawTurkeyBase(g, w, h, SEBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4, other: "#1a2136" });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("AKDENİZ", ...P(35.0, 36.05)); g.fillText("SURİYE", ...P(38.6, 36.1));
  // soluk fay hattı
  partialLine(g, P, EAF, 1, { col: "rgba(200,120,100,.35)", lw: 5 });
  const [ex, ey] = P(...R1_EPI), u = w / (SEBOX[2] - SEBOX[0]);
  // dalga halkaları
  if (o.ring > 0) for (let i = 0; i < 5; i++) { const rr = ((o.ring + i / 5) % 1); g.strokeStyle = `rgba(255,140,90,${0.6 * (1 - rr)})`; g.lineWidth = 6 * (1 - rr) + 2; g.beginPath(); g.arc(ex, ey, rr * u * 3.2, 0, 7); g.stroke(); }
  // kırılma: Pazarcık'tan iki yöne (R1[4] ≈ Pazarcık)
  const NE = R1.slice(0, 5).reverse(), SW = R1.slice(4);
  partialLine(g, P, NE, o.pNE, { col: "#ff4a2a", lw: 12, glow: "rgba(255,90,50,.8)", blur: 26 });
  partialLine(g, P, SW, o.pSW, { col: "#ff4a2a", lw: 12, glow: "rgba(255,90,50,.8)", blur: 26 });
  g.fillStyle = "#ff6a4a"; g.beginPath(); g.arc(ex, ey, 16, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  g.font = FONT(900, 44); g.textAlign = "left"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("PAZARCIK", ex + 26, ey + 8); g.fillStyle = "#ffb08a"; g.fillText("PAZARCIK", ex + 26, ey + 8);
  mapDot(g, P, 38.31, 38.35, "MALATYA", { col: "#ffd27a", r: 12, size: 44, a: o.mk[0], align: "right" });
  mapDot(g, P, 36.16, 36.2, "HATAY", { col: o.hat > 0.5 ? "#ff9a6a" : "#ffd27a", r: 12 + 6 * o.hat, size: 44 + 10 * o.hat, a: o.mk[1], align: "right" });
  if (o.hat > 0.01) { const [hx, hy] = P(36.16, 36.2); g.save(); g.globalAlpha = o.hat; g.strokeStyle = "#ffcf5a"; g.lineWidth = 6; g.beginPath(); g.arc(hx, hy, 46 + 8 * Math.sin(o.ring * 12), 0, 7); g.stroke(); g.restore(); }
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#b8b4a0", "#aaa692", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  R.clock = E.group(null, CLK);
  E.cyl(0.36, 0.36, 0.06, M("#6b4428"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 40 });
  E.plane(0.62, 0.62, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.035], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.012, M(col), [0, -0.04, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.17, 0.035, "#1d1a24", 0.045); R.hM = hand(0.25, 0.025, "#1d1a24", 0.055); R.hS = hand(0.27, 0.008, "#c0392b", 0.065);
  E.sphere(0.022, M("#1d1a24"), [0, 0, 0.07], { parent: R.clock });
  R.pic = S.frame(-1.6, 1.9, BW + 0.04, { w: 0.7, h: 0.5, kind: "landscape" });
  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, snowPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg });
  E.box(0.06, 1.5, 0.08, fr, [0, 0, 0.05], { parent: wg }); E.box(1.9, 0.08, 0.3, fr, [0, -0.1, 0.12], { parent: wg });
  const rad = E.group(null, [WINX, 0.12, BW + 0.12]); for (let i = 0; i < 12; i++) E.box(0.07, 0.62, 0.1, M("#e8e6e0"), [-0.5 + i * 0.09, 0, 0], { parent: rad });

  R.bed = E.group(null, [-1.85, 0, -1.4]);
  const wd = M("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.5, 0.4, 2.2, wd, [0, 0, 0], { parent: R.bed });
  E.box(1.5, 1.1, 0.1, wd, [0, 0, -1.1], { parent: R.bed });
  E.box(1.42, 0.18, 2.1, M("#e8e4f0"), [0, 0.4, 0], { parent: R.bed });
  E.box(0.9, 0.22, 0.38, M("#f4f0f8"), [0, 0.55, -0.85], { parent: R.bed });
  E.box(1.5, 0.34, 1.6, M("#7a4a5a"), [0, 0.5, 0.28], { parent: R.bed });
  R.stand = E.group(null, [-0.75, 0, -2.15]);
  E.box(0.5, 0.6, 0.45, M("#8a6242", { map: T.wood("#8a6242") }), [0, 0, 0], { parent: R.stand });
  E.cyl(0.05, 0.08, 0.28, M("#d8c8a0"), [-0.1, 0.6, -0.05], { parent: R.stand, seg: 10 });
  E.cone(0.15, 0.17, M("#f4e0b0"), [-0.1, 0.86, -0.05], { parent: R.stand, seg: 14 });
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
  S.rug(-0.3, 0.2, 2.6, 1.8, "#4a3a5a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 2023 });

  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => rupTex(g, w, h, { pNE: 0, pSW: 0, ring: 0, mk: [0, 0], hat: 0 }));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 0], { noShadow: true });
}

function reset() {
  for (const c of R.cups) { c.position.set(...c.userData.home); c.rotation.set(0, 0, 0); }
  R.doorL.rotation.set(0, 0, 0); R.doorR.rotation.set(0, 0, 0);
  R.bed.position.set(-1.85, 0, -1.4); R.bed.rotation.set(0, 0, 0);
  R.glass.position.set(0.12, 0.6, 0.08); R.ripple.scale.set(1, 1, 1);
  R.lamp.rotation.set(0, 0, 0); R.lampLight.intensity = 4; R.lampBulb.visible = true;
  R.pic.rotation.set(0, 0, 0);
}
function setClock(sec) {
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2; R.hM.rotation.z = -(m / 60) * Math.PI * 2; R.hH.rotation.z = -((4 + m / 60) / 12) * Math.PI * 2;
}
function keyed(f, ks) { if (f <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (f <= ks[i + 1][0]) { const t = (f - ks[i][0]) / Math.max(1, ks[i + 1][0] - ks[i][0]); return ks[i][1] + (ks[i + 1][1] - ks[i][1]) * t; } return ks[ks.length - 1][1]; }
// sarsıntı şiddeti
const quakeAmp = (f) => {
  if (f < SHOT_F.glass) return 0;
  return Math.max(0, keyed(f, [[SHOT_F.glass, 0.1], [SHOT_F.bed, 0.3], [SHOT_F.rupmap, 0.8], [SHOT_F.cab, 1.0], [SHOT_F.hatay, 0.9], [SHOT_F.s60, 0.6], [SHOT_F.dark, 0.35], [END, 0.0]]));
};
// saniye sayacı (anlatım hızına sıkıştırılmış): 0 → Hatay'a ulaşma 50 → ~65
const secAt = (f, E) => Math.max(0, Math.min(65, Math.floor(keyed(f, [[SHOT_F.glass, 0], [SHOT_F.rupmap, 8], [WF(E, 33), 30], [WF(E, 48), 50], [WF(E, 59), 60], [END - 20, 65]]))));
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
const counter = (n, a = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  const x = w - 70 * k, y = 60 * k; g.textAlign = "right"; g.textBaseline = "top";
  g.font = FONT(900, 150 * k); g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(String(n), x - 90 * k, y); g.fillStyle = "#ffffff"; g.fillText(String(n), x - 90 * k, y);
  g.font = FONT(900, 52 * k); g.fillStyle = ACC; g.strokeText("SN", x, y + 82 * k); g.fillText("SN", x, y + 82 * k); g.restore();
};
const backE = (x) => { const c = 1.70158; x = clamp01(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = null;
  reset();
  const t = f / E.fps;
  // 04:16:57 → "04.17" kelimesinde 04:17:00
  const kf = WF(E, 1);
  setClock(f < kf ? 16 * 60 + 57 + Math.min(2.6, t) : 17 * 60 + (f - kf) / E.fps);
  const qa = quakeAmp(f), sec = secAt(f, E);
  jiggleRoom(f, qa);
  const NT = COLD(0.4);
  const note1 = note("AFAD: 7,7  ·  USGS: 7,8  ·  Etkili süre: ~65 sn", 1, "tl");

  switch (sh.name) {
    case "clock2": {
      cam = E.camAt(f, [{ f: 0, pos: [CLK[0] + 0.12, CLK[1], CLK[2] + 1.6], look: [CLK[0], CLK[1] + 0.1, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0], CLK[1] + 0.04, CLK[2] + 1.3], look: [CLK[0], CLK[1] + 0.1, CLK[2]], fov: 40 }], { creep: 0 });
      focusPt = CLK;
      overlay = all(NT, vign(0.45), line("04:17", 130, "#ff8a6a", 110, 0.35 + 0.65 * span(f, kf - 2, kf + 5)));
      break;
    }
    case "glass": {
      const a = 0.15 + 0.25 * span(f, sh.f0, sh.f1);
      R.ripple.scale.set(1, 1 + 6 * a * Math.abs(Math.sin(f * 2.1)), 1);
      const g0 = [-0.75 + 0.12, 0.68, -2.15 + 0.08];
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [g0[0] + 0.25, 0.82, g0[2] + 0.75], look: g0, fov: 36 }, { f: sh.f1, pos: [g0[0] + 0.2, 0.8, g0[2] + 0.6], look: g0, fov: 36 }], { creep: 0.01 }), f, a * 0.6);
      focusPt = g0;
      overlay = all(NT, vign(0.5), chip("MERKEZ ÜSSÜ: PAZARCIK", 960, 140, 60, "#0b0c16", ACC, sm(span(f, WF(E, 7) - 4, WF(E, 7) + 8))), counter(sec));
      break;
    }
    case "bed": {
      const up = sm(span(f, sh.f0 + 20, sh.f0 + 50));
      A.push(silhouette("sen", [R.bed.position.x, -0.55 + up * 0.55, -2.05 + up * 0.3], { arms: up > 0.5 ? "reach" : "hang", tilt: 3 * Math.sin(f / 4) * qa }, { yaw: 0.6 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.5, 1.2], look: [-1.85, 0.9, -1.6], fov: 42 }, { f: sh.f1, pos: [0.5, 1.4, 0.6], look: [-1.85, 0.95, -1.7], fov: 42 }]), f, qa);
      focusPt = [-1.85, 0.8, -1.5];
      overlay = all(NT, vign(0.45), counter(sec));
      break;
    }
    case "rupmap": {
      const k0 = WF(E, 20), k1 = WF(E, 23);
      // önce küçük parça, sonra iki yöne koşu: kuzeydoğu Malatya'da (w26) tamam, güneybatı Hatay yolunda
      const small = 0.08 * sm(span(f, k0 - 6, k0 + 10));
      const pNE = Math.max(small, sm(span(f, k1, WF(E, 30) + 6))), pSW = Math.max(small, 0.62 * sm(span(f, k1, WF(E, 33) + 10)));
      const mk = [sm(span(f, WF(E, 29) - 4, WF(E, 29) + 6)), sm(span(f, WF(E, 32) - 4, WF(E, 32) + 6))];
      const ring = ((f - sh.f0) / 70) % 1;
      redraw(R.mapTex, f, (g, w, h) => rupTex(g, w, h, { pNE, pSW, ring, mk, hat: 0 }));
      const fb = WF(E, 28) - 3, fc = WF(E, 31) - 3;
      if (f < fb) cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX - 0.6, 2.4, 2.6], look: [MAPX - 0.6, 2.4, 0], fov: 40 }, { f: fb, pos: [MAPX - 0.2, 2.7, 4.4], look: [MAPX - 0.2, 2.7, 0], fov: 40 }], { creep: 0.02 });
      else if (f < fc) cam = E.camAt(f, [{ f: fb, pos: [MAPX - 0.3, 2.85, 3.0], look: [MAPX - 0.3, 2.85, 0], fov: 40 }, { f: fc, pos: [MAPX - 0.2, 2.9, 4.0], look: [MAPX - 0.2, 2.9, 0], fov: 40 }], { creep: 0.02 });
      else cam = E.camAt(f, [{ f: fc, pos: [MAPX - 1.0, 1.9, 3.0], look: [MAPX - 1.0, 1.9, 0], fov: 40 }, { f: sh.f1, pos: [MAPX - 0.2, 2.4, 5.0], look: [MAPX - 0.2, 2.4, 0], fov: 40 }], { creep: 0.02 });
      cam = shakeCam(cam, f, 0.25);
      light = "day";
      overlay = all(vign(0.35), note1, counter(sec), arrowsTxt(f, k1));
      break;
    }
    case "cab": {
      const sw2 = WF(E, 36);
      const o1 = backE(span(f, sh.f0 + 2, sh.f0 + 14)), o2 = backE(span(f, sh.f0 + 8, sh.f0 + 20));
      R.doorL.rotation.y = -1.6 * o1 + Math.sin(f * 0.9) * 0.08 * o1; R.doorR.rotation.y = 1.5 * o2 + Math.sin(f * 1.1) * 0.08 * o2;
      const fall0 = sw2 - 4;
      R.cups.forEach((c, i) => {
        const [hx, hy, hz] = c.userData.home, ft = (f - fall0 - (i % 5) * 3 - (i < 5 ? 6 : 0)) / 30;
        c.position.x = hx + Math.sin(f * 2.3 + i) * 0.012 * qa;
        if (ft > 0 && i % 2 === 0) { const slide = Math.min(ft / 0.25, 1) * 0.45, fallT = Math.max(0, ft - 0.25); c.position.z = hz + slide + fallT * 0.4; c.position.y = Math.max(0, hy - 4.9 * fallT * fallT); c.rotation.x = Math.min(Math.PI / 2, fallT * 6); }
      });
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [1.9, 1.35, 1.0], look: [2.75, 1.05, BW + 0.35], fov: 44 }, { f: sh.f1, pos: [1.85, 1.3, 0.85], look: [2.75, 1.0, BW + 0.35], fov: 44 }]), f, qa);
      focusPt = [2.75, 1, BW + 0.5];
      overlay = all(NT, vign(0.45), counter(sec));
      break;
    }
    case "stand": {
      // "deprem sana doğru ilerliyor": ayakta, sallanan silüet; dört yandan çekiştirme
      const n = (k, s) => Math.sin(f * k + s);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.7, 3.4], look: [0, 1.3, -1.5], fov: 50 }, { f: sh.f1, pos: [0.3, 1.6, 2.6], look: [0, 1.25, -1.5], fov: 50 }]);
      cam.pos[0] += n(1.1, 1) * 0.12 * qa; cam.pos[1] += n(1.6, 2) * 0.08 * qa; cam.roll = n(0.8, 4) * 0.05 * qa;
      cam = shakeCam(cam, f, qa);
      A.push(silhouette("sen", [0.2 + n(1.1, 1) * 0.08, 0, -2.05], { arms: [[70, -40], [120, 20]], tilt: 8 * n(0.9, 2), legs: "stand" }, { yaw: 0 }));
      focusPt = [0, 1.2, -1.5];
      overlay = all(NT, vign(0.5), counter(sec));
      break;
    }
    case "hatay": {
      const ring = ((f - SHOT_F.rupmap) / 70) % 1;
      const pSW = 0.62 + 0.38 * sm(span(f, sh.f0, WF(E, 46) + 4));
      const hat = sm(span(f, WF(E, 46) - 4, WF(E, 46) + 8));
      redraw(R.mapTex, f, (g, w, h) => rupTex(g, w, h, { pNE: 1, pSW, ring, mk: [1, 1], hat }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX - 0.2, 2.4, 5.0], look: [MAPX - 0.2, 2.4, 0], fov: 40 }, { f: sh.f1, pos: [MAPX - 1.6, 1.6, 3.6], look: [MAPX - 1.6, 1.6, 0], fov: 40 }], { creep: 0.02 });
      cam = shakeCam(cam, f, 0.2);
      light = "day";
      overlay = all(vign(0.35), note1, counter(sec), chip("≈ 50 SANİYE", 560, 330, 76, "#0b0c16", ACC, sm(span(f, WF(E, 48) - 3, WF(E, 48) + 8))));
      break;
    }
    case "s60": {
      const off = sh.f0 + 40, fl = f > off - 18 && f < off && ((f * 7) % 5 < 2), dead = f >= off;
      R.lampLight.intensity = dead || fl ? 0 : 4; R.lampBulb.visible = !(dead || fl);
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.5, 2.6], look: [0.3, 2.0, -0.8], fov: 46 }, { f: sh.f1, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      overlay = all(NT, vign(0.5), tint("#000000", dead ? 0.55 : fl ? 0.35 : 0), counter(sec));
      break;
    }
    case "dark": {
      R.lampLight.intensity = 0; R.lampBulb.visible = false;
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }, { f: END, pos: [0.5, 1.4, 2.0], look: [0.3, 1.9, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      const k = sm(span(f, sh.f0, END - 30));
      overlay = all(NT, tint("#000000", 0.55 + 0.4 * k), counter(sec), line("≈ 1 DAKİKA", 540, "#ffffff", 110, sm(span(f, WF(E, 59) - 3, WF(E, 59) + 10))));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}
// "iki yöne" okları (harita üstünde)
const arrowsTxt = (f, k1) => (g, w, h) => {
  const a = sm(span(f, k1 - 2, k1 + 10)); if (a <= 0.01) return; const k = h / 1080;
  g.save(); g.globalAlpha = a; g.font = FONT(900, 52 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 10 * k; g.strokeStyle = INKC;
  g.strokeText("← İKİ YÖNE BİRDEN →", w / 2, 140 * k); g.fillStyle = ACC; g.fillText("← İKİ YÖNE BİRDEN →", w / 2, 140 * k); g.restore();
};

// ================= ortak (uzun-1999 ve uzun-2023 bölümleri, YATAY 1920x1080) =================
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

// ---------- 2023 ekleri: Doğu Anadolu Fayı, 11 il, kış yardımcıları ----------
// Doğu Anadolu Fayı (kuzeydoğu→güneybatı): Karlıova → Palu → Pütürge → Gölbaşı → Pazarcık → Türkoğlu → Kırıkhan → Antakya
const EAF = [[41.0, 39.3], [40.45, 39.0], [39.9, 38.72], [39.2, 38.45], [38.75, 38.25], [38.2, 38.02], [37.65, 37.82], [37.3, 37.55], [37.05, 37.38], [36.85, 37.3], [36.6, 37.0], [36.45, 36.62], [36.25, 36.3], [36.05, 36.0]];
// 6 Şubat 04:17 kırılması (~290 km yüzey kırığı, AFAD): Malatya (Doğanyol/Erkenek) → Pazarcık → Hatay
const R1 = [[38.75, 38.25], [38.2, 38.02], [37.65, 37.82], [37.3, 37.55], [37.05, 37.38], [36.85, 37.3], [36.6, 37.0], [36.45, 36.62], [36.25, 36.3], [36.05, 36.0]];
const R1_EPI = [37.04, 37.29]; // Pazarcık (AFAD)
// 13:24 kırılması (~130 km, Çardak–Sürgü kolu, doğu-batı): Göksun → Elbistan → Malatya batısı
const R2 = [[36.45, 38.03], [36.8, 38.05], [37.2, 38.03], [37.6, 38.08], [38.0, 38.15], [38.2, 38.25]];
const R2_EPI = [37.2, 38.03]; // Elbistan (AFAD)
// depremden etkilenen 11 il (senaryodaki sırayla)
const PROV = [["KAHRAMANMARAŞ", 36.94, 37.58], ["HATAY", 36.16, 36.2], ["ADIYAMAN", 38.28, 37.76], ["MALATYA", 38.31, 38.35], ["GAZİANTEP", 37.38, 37.07], ["OSMANİYE", 36.25, 37.07], ["ADANA", 35.32, 37.0], ["KİLİS", 37.12, 36.72], ["ŞANLIURFA", 38.79, 37.16], ["DİYARBAKIR", 40.23, 37.91], ["ELAZIĞ", 39.22, 38.67]];
// bölge kutusu (güneydoğu) — 16:9'a yakın
const SEBOX = [34.4, 35.55, 41.2, 39.35];
// bir çizgiyi p oranına kadar çiz (0..1)
function partialLine(g, P, pts, p, o = {}) {
  if (p <= 0.001) return;
  const xy = pts.map(([lo, la]) => P(lo, la)); const L = []; let tot = 0;
  for (let i = 1; i < xy.length; i++) { const d = Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]); L.push(d); tot += d; }
  let left = tot * Math.min(1, p);
  g.save(); g.strokeStyle = o.col || "#ff5a3a"; g.lineWidth = o.lw || 10; g.lineCap = "round"; g.lineJoin = "round"; if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.blur || 24; }
  g.beginPath(); g.moveTo(...xy[0]);
  for (let i = 1; i < xy.length && left > 0; i++) { const d = L[i - 1]; if (d <= left) { g.lineTo(...xy[i]); left -= d; } else { const t = left / d; g.lineTo(xy[i - 1][0] + (xy[i][0] - xy[i - 1][0]) * t, xy[i - 1][1] + (xy[i][1] - xy[i - 1][1]) * t); left = 0; } }
  g.stroke(); g.restore();
}
// çizgiyi bir noktadan iki yöne doğru p oranında çiz (orta nokta indeksi mi)
function biLine(g, P, pts, mi, p, o = {}) {
  partialLine(g, P, pts.slice(0, mi + 1).reverse(), p, o);
  partialLine(g, P, pts.slice(mi), p, o);
}
// kar taneleri (2D katman)
const snow = (f, a = 1, n = 160, seed = 7, sp = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, r = rnd(seed); g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = "#eef4ff";
  for (let i = 0; i < n; i++) { const x0 = r() * w, y0 = r() * h, s = 0.5 + r(), v = (0.9 + r() * 1.2) * sp; const y = (y0 + f * v * 2.2 * k * s) % h, x = (x0 + Math.sin(f / 40 + i) * 18 * k + f * 0.6 * k) % w; g.globalAlpha = Math.min(1, a) * (0.35 + 0.5 * s * 0.6); g.beginPath(); g.arc(x, y, (1.6 + 2.2 * s) * k, 0, 7); g.fill(); }
  g.restore();
};
// buğulu cam kenarı (2D)
const frost = (a = 0.5) => (g, w, h) => { if (a <= 0.01) return; g.save(); const r = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.95); r.addColorStop(0, "rgba(220,235,255,0)"); r.addColorStop(1, `rgba(220,235,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };
const COLD = (a = 0.4) => tint("#0a1a44", a);
// siyah zeminde başlık kartı
const titleCard = (txt, sub, p) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080, sc = 1 + 0.1 * Math.pow(1 - p, 2); g.save(); g.globalAlpha = Math.min(1, p * 1.2); g.translate(w / 2, h * 0.46); g.scale(sc, sc);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = FONT(900, 170 * k); g.fillText(txt, 0, 0);
  if (sub) { g.fillStyle = "#8a93ad"; g.font = FONT(800, 44 * k); if (g.letterSpacing !== undefined) g.letterSpacing = 10 * k + "px"; g.fillText(sub, 0, 150 * k); }
  g.restore();
};
