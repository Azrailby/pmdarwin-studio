// Krakatoa 1883 — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica; Winchester, Krakatoa (2003).
// Beden/yaralı gösterilmez; patlama uzaktan, ses halkaları ve basınç dalgası şema ile.
export const meta = { fps: 30 };
const BEGEN_KELIME = 28, CTA_Y = 0.068;

const NAMES = ["hook", "erupt", "island", "loud", "wave", "baro"];
const INKC = "#141018", ACC = "#ffb03a", CARDBG = "rgba(20,16,24,.88)", SUBC = "#f2e6d8";
const VZ = -80;          // Krakatoa (deniz, x=0)
const MX = 120;          // harita duvarı
const IX = -120;         // uzak ada (Rodrigues)
const GY = 200;          // uzay: küre
const BX = 60;           // barograf odası
let R = {};

function makeColumn(E) {
  const g = E.group(null, [0, -50, 0]), M = [E.mat("#5a5250"), E.mat("#6e6560"), E.mat("#4a4240")];
  g.userData.puffs = [];
  for (let i = 0; i < 14; i++) { const r = 3 + i * 0.3; const s = E.sphere(r, M[i % 3], [Math.sin(i * 1.7) * 1.2, i * 2.6, Math.cos(i * 2.1)], { seg: 14 }); g.add(s); s.castShadow = false; g.userData.puffs.push(s); }
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const s = E.sphere(6 + (i % 3), M[i % 3], [Math.cos(a) * 11, 36 + (i % 2) * 2, Math.sin(a) * 6], { seg: 14 }); g.add(s); s.castShadow = false; g.userData.puffs.push(s); }
  return g;
}
function ring(E, col, r = 1, t = 0.04) { const m = new E.THREE.Mesh(new E.THREE.TorusGeometry(r, t, 8, 90), E.flat(col, { transparent: true, opacity: 0.85, fog: false })); m.userData.noink = true; m.castShadow = false; E.add(m); m.position.y = -50; return m; }
function earthTex(E) {
  return canvasTex(E, 1024, 512, (c, w, h) => {
    c.fillStyle = "#2a6ac8"; c.fillRect(0, 0, w, h);
    let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const blob = (x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * 6.283, k = 0.75 + 0.35 * r(); c.lineTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k); } c.fill(); };
    [[160, 170, 110, 90], [230, 330, 60, 110], [520, 150, 130, 70], [540, 300, 80, 110], [760, 170, 170, 90], [850, 360, 70, 50]].forEach(([x, y, rx, ry]) => { blob(x, y, rx, ry, "#5aa04a"); blob(x + 15, y + 10, rx * 0.5, ry * 0.5, "#b89a5a"); });
    c.fillStyle = "#f4f8ff"; c.fillRect(0, 0, w, 34); c.fillRect(0, h - 40, w, 40);
  });
}
// harita: Hint Okyanusu (stilize). p = çizginin ilerlemesi, q = ses halkası
function drawMap(c, w, h, p = 0, q = 0) {
  c.fillStyle = "#2c6ab0"; c.fillRect(0, 0, w, h); c.save(); c.translate(0, 190);
  c.strokeStyle = "rgba(255,255,255,.08)"; c.lineWidth = 2; for (let i = 0; i < w; i += 60) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } for (let i = 0; i < h; i += 60) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
  const land = (pts, col = "#7ab05a") => { c.fillStyle = col; c.strokeStyle = "#1a2a1a"; c.lineWidth = 5; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.stroke(); };
  land([[0, 120], [90, 150], [120, 260], [150, 420], [110, 560], [60, 640], [0, 660]], "#c8a868");                 // Afrika
  land([[40, 520], [70, 500], [85, 560], [62, 640], [42, 600]], "#9ac06a");                                         // Madagaskar
  land([[430, 0], [560, 0], [600, 120], [560, 220], [470, 160]], "#8ab85a");                                        // Sumatra kuzeyi
  land([[470, 210], [600, 260], [600, 300], [510, 285], [460, 250]], "#8ab85a");                                    // Java
  land([[420, 640], [600, 600], [600, 980], [480, 950], [400, 820]], "#d8b070");                                    // Avustralya
  const K = [462, 238], Rd = [150, 560];
  // ses halkası
  if (q > 0) for (let k = 0; k < 3; k++) { const rr = ((q * 520 + k * 140) % 520); c.strokeStyle = `rgba(255,220,120,${0.8 * (1 - rr / 520)})`; c.lineWidth = 10; c.beginPath(); c.arc(K[0], K[1], rr, 0, 7); c.stroke(); }
  // mesafe çizgisi
  if (p > 0) { c.setLineDash([26, 18]); c.lineWidth = 12; c.strokeStyle = "#ffffff"; c.beginPath(); c.moveTo(K[0], K[1]); c.lineTo(K[0] + (Rd[0] - K[0]) * p, K[1] + (Rd[1] - K[1]) * p); c.stroke(); c.setLineDash([]); }
  c.fillStyle = "#ff4a2a"; c.strokeStyle = "#fff"; c.lineWidth = 6; c.beginPath(); c.arc(K[0], K[1], 22, 0, 7); c.fill(); c.stroke();
  c.fillStyle = "#ffd24a"; c.beginPath(); c.arc(Rd[0], Rd[1], 16, 0, 7); c.fill(); c.stroke();
  c.font = "900 40px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.lineJoin = "round"; c.lineWidth = 10; c.strokeStyle = INKC; c.fillStyle = "#fff";
  const tx = (t, x, y) => { c.strokeText(t, x, y); c.fillText(t, x, y); };
  tx("KRAKATOA", K[0] - 20, K[1] - 40); tx("RODRIGUES", Rd[0] + 40, Rd[1] + 62);
  c.restore(); if (p > 0.6) { c.translate(0, 190); c.font = "900 64px CizgiFont, Nunito, sans-serif"; c.fillStyle = "#ffd24a"; c.lineWidth = 14; const mx = (K[0] + Rd[0]) / 2 - 10, my = (K[1] + Rd[1]) / 2 - 20; c.strokeText("4.800 KM", mx, my); c.fillText("4.800 KM", mx, my); c.translate(0, -190); }
}
// barograf kâğıdı: s = kaydın ilerlemesi (0..1), sıçrama 0.35'te
function drawTrace(c, w, h, s = 1) {
  c.fillStyle = "#f6f0dc"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(90,120,170,.35)"; c.lineWidth = 2; for (let i = 0; i < w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } for (let i = 0; i < h; i += 32) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
  c.strokeStyle = "#7a1a6a"; c.lineWidth = 6; c.beginPath();
  const n = Math.floor(w * s);
  for (let x = 0; x <= n; x += 2) { const u = x / w; let y = h * 0.55 + Math.sin(u * 20) * 6;
    for (const c0 of [0.3, 0.55, 0.8]) { const d = u - c0; if (d > -0.02 && d < 0.06) y -= (c0 === 0.3 ? 120 : c0 === 0.55 ? 80 : 50) * Math.exp(-Math.pow(d / 0.012, 2)) - 30 * Math.exp(-Math.pow((d - 0.02) / 0.012, 2)); }
    x ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
}

export function build(E) {
  const { S, T } = E;
  const sea = S.water({ size: 600, y: 0, col: "#3a7ab8" }); R.sea = sea;
  S.clouds({ n: 6, y: 45, z: -170 });
  // Krakatoa adası
  E.cone(34, 24, E.mat("#5a4a3e"), [0, -1, VZ], { seg: 22 }).castShadow = false;
  E.cone(20, 14, E.mat("#6a5a48"), [-34, -1, VZ - 12], { seg: 9 }).castShadow = false;
  E.cyl(38, 40, 1.2, E.mat("#d8c08a"), [0, -0.9, VZ], { seg: 30 }).castShadow = false;
  R.glow = E.sphere(3.2, E.mat("#ff7a2a", { emissive: "#ff5a10", glow: 1.4 }), [0, 22, VZ], { seg: 14 }); R.glow.castShadow = false;
  R.col = makeColumn(E);
  R.rings = [0, 1, 2].map(() => ring(E, "#ffe0a0", 1, 0.25));
  // harita duvarı (MX)
  R.mapTex = canvasTex(E, 600, 1050, (c, w, h) => drawMap(c, w, h, 0, 0));
  E.box(5.2, 8.6, 0.2, E.mat("#3a2a1e", { map: T.wood("#3a2a1e") }), [MX, -0.8, -0.15]);
  R.map = E.plane(4.8, 8.4, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MX, 3.4, 0], { noShadow: true }); R.map.userData.noink = true;
  // uzak ada (IX): kum adası + palmiyeler, ufukta gemi
  const isl = E.sphere(9, E.mat("#e8d098", { map: T.sand("#e8d098") }), [IX, -2.6, -4], { seg: 30 }); isl.scale.y = 0.32; isl.castShadow = false;
  for (const [dx, dz] of [[-3.2, -6], [-6.5, -7.5], [-5.5, -3]]) S.tree(IX + dx, dz, { type: "palm", s: 1.1 });
  S.bush(IX + 2.4, -4.2, 1.1, "#4a8a3a"); S.bush(IX - 2.0, -5.6, 0.9, "#5a9a4a");
  S.boat(IX + 6, -46, { s: 1.4, rot: 0.2 });
  // uzay + Dünya (GY)
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { c.fillStyle = "#070a1e"; c.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5); } });
  const sky = E.sphere(60, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [0, GY, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  R.earth = E.group(null, [0, GY, 0]);
  R.earthSpin = E.sphere(2.2, E.mat("#ffffff", { map: earthTex(E) }), [0, 0, 0], { parent: R.earth, seg: 48 });
  R.kDot = E.sphere(0.12, E.mat("#ff4a2a", { emissive: "#ff3a10", glow: 1 }), [0, 0, 0], { parent: R.earthSpin, seg: 10 });
  R.pRing = new E.THREE.Mesh(new E.THREE.TorusGeometry(1, 0.06, 8, 90), E.flat("#ffd24a", { fog: false })); R.pRing.userData.noink = true; R.earth.add(R.pRing);
  // barograf odası (BX)
  S.room({ x: BX, w: 7, d: 6, h: 3.4, wall: T.wallpaper("#d8c8a0", "#ccb890", "stripe"), floor: T.planks("#8a5a36"), window: false });
  E.ground(T.planks("#8a5a36"), 30, 0.25, [BX, -0.02, 0]);
  S.desk(BX, -1.4, {}); S.shelf(BX - 2.4, -2.6, { seed: 7 });
  S.frame(BX + 1.6, 2.2, -2.95, { w: 1.0, h: 0.75, kind: "landscape" });
  R.traceTex = canvasTex(E, 1024, 256, (c, w, h) => drawTrace(c, w, h, 1));
  R.drum = E.cyl(0.32, 0.32, 0.6, E.mat("#ffffff", { map: R.traceTex }), [BX, 0.95, -1.15], { seg: 40, rot: [0, 0, Math.PI / 2] });
  R.drum.position.y = 1.27;
  E.box(1.0, 0.12, 0.6, E.mat("#2a1e16", { map: T.wood("#2a1e16") }), [BX, 0.95, -1.15]);
  R.pen = E.box(0.012, 0.012, 0.4, E.mat("#8a6a30"), [BX + 0.05, 1.27, -0.75], { center: true });
  const glass = E.box(1.1, 0.75, 0.7, E.mat("#e8f4ff", { transparent: true, opacity: 0.18 }), [BX, 0.95, -1.15]); glass.userData.noink = true;
  E.actor("hasan", { skin: "#d8a880", shirt: "#e8e0d0", pants: "#4a4a5a", hair: "part", hairCol: "#2a1a10", moustache: true, seed: 1222 });
  E.actor("lea", { skin: "#e9c3a0", shirt: "#6a8ac0", dress: true, pants: "#6a8ac0", hair: "bun", hairCol: "#5a3a20", seed: 1223 });
  E.actor("prof", { skin: "#f0c8a8", shirt: "#f4f4f4", pants: "#3a3a4a", hair: "short", hairCol: "#d8d8d8", glasses: true, beard: true, seed: 1224 });
}

const pm = (x) => ((x % 1) + 1) % 1;
let mapKey = "", traceKey = "";
function setMap(p, q) { const k = p.toFixed(3) + q.toFixed(3); if (k === mapKey) return; mapKey = k; const t = R.mapTex, c = t.userData.c; drawMap(c.getContext("2d"), c.width, c.height, p, q); t.needsUpdate = true; }
function setTrace(s) { const k = s.toFixed(3); if (k === traceKey) return; traceKey = k; const t = R.traceTex, c = t.userData.c; drawTrace(c.getContext("2d"), c.width, c.height, s); t.needsUpdate = true; }
function reset() { hide(R.col, ...R.rings); R.glow.scale.setScalar(1); R.pRing.visible = false; }
function column(grow, f) { put(R.col, 0, 20, VZ, f * 0.002, 0.75); R.col.userData.puffs.forEach((p, i) => { const on = Math.max(0, Math.min(1, grow * 24 - i * 0.9)); p.scale.setScalar(Math.max(0.001, on * (1 + 0.04 * Math.sin(f / 9 + i)))); }); }
function rings(f, sp = 1, y = 2, maxR = 120) { R.rings.forEach((m, k) => { const t = pm(f * 0.012 * sp + k / 3); m.visible = true; m.position.set(0, y, VZ); m.rotation.set(Math.PI / 2, 0, 0); const r = 30 + t * maxR; m.scale.set(r, r, 1 + t * 20); m.material.opacity = 0.9 * (1 - t); }); }

// kanca: denizden Krakatoa — kül sütunu, ses halkaları denize yayılıyor
const HOOK_CAM = { pos: [5, 4, 8], look: [0, 26, VZ], fov: 56 };
function hookScene(E, lf) { column(0.75 + 0.002 * lf, lf); rings(lf, 1, 1.5); R.glow.scale.setScalar(1.2 + 0.1 * Math.sin(lf / 3)); }
const hookOv = (a = 1) => all(hookQ("4.800 KM ÖTEDEN", "DUYULAN PATLAMA", a, "#ffffff", ACC), card("1883 · KRAKATOA", "Endonezya, Sunda Boğazı", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = WF(E, 10) - 3; // "dört bin sekiz yüz kilometre" → harita
      if (f < B) {
        hookScene(E, f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [5, 4.4, 0], look: [0, 27, VZ], fov: 56 }], { creep: 0 });
        focusPt = [0, 20, VZ];
        light = "golden";
        overlay = all(hookOv(), line("1883", 600, "#ffffff", 150, X.span(f, WF(E, 3) - 4, WF(E, 3) + 4)));
      } else {
        const p = X.smooth(X.span(f, B + 6, WF(E, 15)));
        setMap(p, X.span(f, B, sh.f1) * 1.5);
        cam = E.camAt(f, [{ f: B, pos: [MX + 0.2, 3.4, 9.2], look: [MX + 0.1, 3.4, 0], fov: 46 }, { f: sh.f1, pos: [MX, 3.4, 9.8], look: [MX, 3.4, 0], fov: 46 }]);
        focusPt = [MX, 3.4, 0];
        overlay = all(line("4.800 KM ÖTEDEN", 330, "#ffffff", 110), line("DUYULDU", 450, ACC, 140, X.span(f, WF(E, 16) - 3, WF(E, 16) + 6)));
      }
      break;
    }
    case "erupt": {
      column(0.6 + X.span(f, sh.f0, sh.f0 + 40) * 0.4, f); R.glow.scale.setScalar(1.6 + 0.3 * Math.sin(f / 2));
      const sk = E.shake(f, sh.f0 + 4, 1.2, 22);
      flash = 0.7 * (1 - X.span(f, sh.f0 + 2, sh.f0 + 14));
      cam = E.camAt(f, [{ f: sh.f0, pos: [14 + sk[0], 4 + sk[1], -10], look: [0, 26, VZ], fov: 56 }, { f: sh.f1, pos: [10 + sk[0], 5 + sk[1], -20], look: [0, 30, VZ], fov: 56 }], { creep: 0 });
      focusPt = [0, 26, VZ];
      FX.push({ kind: "burst", pos: [0, 26, VZ + 12], size: 14 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) * (1 - X.span(f, sh.f0 + 16, sh.f0 + 26)), opt: { col: "#ffb040" } });
      light = "dramatic";
      overlay = all(tint("#ff6a20", 0.1), stampTxt("KRAKATOA PATLADI!", 400, "#c0302a", 105, X.span(f, sw(1) - 2, sw(1) + 6), -0.06), card("ENDONEZYA · AĞUSTOS 1883", "Yanardağ adası havaya uçtu", X.span(f, sw(2), sw(2) + 8)));
      break;
    }
    case "island": {
      // uzak adada iki kişi denize bakıyor: "top sesi mi?"
      const B = sw(5) - 4; // "top sesi"
      A.push({ id: "hasan", pos: [IX - 0.5, 0.25, 0.2], st: st(1222, { face: f < B ? "think" : "shock", arms: f < B ? "chin" : "point", look: -0.6 }) });
      A.push({ id: "lea", pos: [IX + 0.55, 0.25, 0.6], st: st(1223, { face: f < B ? "nervous" : "wow", arms: f < B ? "hang" : "up", look: -0.4 }), flip: true });
      FX.push({ kind: "question", pos: [IX - 0.2, 2.6, 0.3], size: 0.5 * X.back(X.span(f, sh.f0 + 6, sh.f0 + 14)) });
      if (f >= B) FX.push({ kind: "puff", pos: [IX + 6, 3.5, -46], size: 6 * X.span(f, B, B + 12), t: X.span(f, B, B + 30) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IX + 1.2, 1.35, 6.4], look: [IX, 1.25, 0], fov: 48 }, { f: B, pos: [IX + 1.0, 1.35, 5.8], look: [IX, 1.25, 0], fov: 48 }, { f: B + 8, pos: [IX + 1.4, 1.9, 5.6], look: [IX + 6, 2.2, -46], fov: 44 }, { f: sh.f1, pos: [IX + 1.4, 1.9, 5.2], look: [IX + 6, 2.2, -46], fov: 44 }]);
      focusPt = f < B ? [IX, 1.5, 0.3] : [IX + 4, 2, -40];
      light = "golden";
      overlay = all(line("UZAK BİR ADADA", 330, "#ffffff", 110), line("“TOP SESİ Mİ?”", 450, ACC, 130, X.span(f, B - 3, B + 6)), card("RODRIGUES ADASI", "Krakatoa'dan yaklaşık 4.800 km"));
      break;
    }
    case "loud": {
      column(1, f); rings(f, 1.8, 2, 160); R.glow.scale.setScalar(1.4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-30, 30, 50], look: [0, 10, VZ], fov: 54 }, { f: sh.f1, pos: [-20, 24, 40], look: [0, 14, VZ], fov: 54 }]);
      focusPt = [0, 10, VZ];
      light = "golden";
      const bars = (g, w) => { const k = w / 1080, a = X.span(f, sh.f0 + 4, sh.f0 + 12); if (a <= 0) return; g.save(); g.globalAlpha = a;
        const items = [["GÖK GÜRÜLTÜSÜ", 0.42, "#8ab0e0"], ["ROKET KALKIŞI", 0.6, "#a0c870"], ["KRAKATOA", 1.0, "#ff6a3a"]];
        g.fillStyle = "rgba(20,16,24,.78)"; g.beginPath(); g.roundRect(80 * k, 600 * k, 920 * k, 330 * k, 24 * k); g.fill();
        items.forEach(([t, v, col], i) => { const y = (650 + i * 95) * k, p = X.smooth(X.span(f, sh.f0 + 8 + i * 8, sh.f0 + 30 + i * 8)); g.fillStyle = col; g.fillRect(470 * k, y, 500 * k * v * p, 56 * k); g.strokeStyle = INKC; g.lineWidth = 5 * k; g.strokeRect(470 * k, y, 500 * k * v * p, 56 * k);
          g.font = FONT(900, 36 * k); g.textAlign = "right"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText(t, 450 * k, y + 30 * k); });
        g.restore(); };
      overlay = all(line("TARİHTE KAYDEDİLEN", 330, "#ffffff", 105), line("EN YÜKSEK SES", 450, ACC, 140, X.span(f, sw(3) - 3, sw(3) + 6)), bars);
      break;
    }
    case "wave": {
      // Dünya: Krakatoa'dan çıkan basınç halkası küreyi dolaşıyor (karşı uca gidip geri)
      const t = X.span(f, sw(1), sh.f1 + 10), turns = t * 2.2;
      const th = Math.PI * (1 - Math.abs(1 - 2 * pm(turns / 2)));   // 0 → π → 0
      const spin = -2.25 + (f - sh.f0) * 0.004; R.earthSpin.rotation.y = spin;
      const kd = new E.THREE.Vector3(Math.cos(0.12) * Math.sin(2.6), -Math.sin(0.12), Math.cos(0.12) * Math.cos(2.6));   // Krakatoa yönü (yerel)
      R.kDot.position.copy(kd).multiplyScalar(2.22);
      const wd = kd.clone().applyAxisAngle(new E.THREE.Vector3(0, 1, 0), spin);
      const Rr = 2.24; R.pRing.visible = true; R.pRing.position.copy(wd).multiplyScalar(Rr * Math.cos(th)); const rs = Math.max(0.05, Rr * Math.sin(th)); R.pRing.scale.set(rs, rs, 1);
      R.pRing.quaternion.setFromUnitVectors(new E.THREE.Vector3(0, 0, 1), wd);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, GY + 0.6, 12], look: [0, GY - 0.3, 0], fov: 46 }, { f: sh.f1, pos: [0.5, GY + 0.8, 11], look: [0, GY - 0.3, 0], fov: 46 }], { creep: 0.05 });
      focusPt = [0, GY, 0];
      overlay = all(line("BASINÇ DALGASI", 330, "#ffffff", 120), line("DÜNYA'YI DOLAŞTI", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)), card("BİRKAÇ KEZ", "Gezegenin etrafında tur üstüne tur", X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "baro": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const s = X.span(f, sh.f0, LOOP - 4); setTrace(0.15 + 0.85 * s);
        R.drum.rotation.x = -f * 0.01; R.pen.position.y = 1.27;
        const B = sw(4) - 3;
        A.push({ id: "prof", pos: [BX - 0.6, 0, -0.5], st: st(1224, { face: f < B ? "think" : "wow", arms: f < B ? "chin" : "point", look: 0.6 }) });
        if (f >= B) FX.push({ kind: "exclaim", pos: [BX - 0.45, 2.45, -0.5], size: 0.32 * X.back(X.span(f, B, B + 8)) });
        cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [BX - 0.05, 1.6, 2.9], look: [BX - 0.25, 1.35, -1.0], fov: 46 }, { f: B, pos: [BX - 0.05, 1.6, 2.5], look: [BX - 0.25, 1.35, -1.0], fov: 46 }])
                    : E.camAt(f, [{ f: B, pos: [BX + 0.35, 1.6, 0.9], look: [BX, 1.27, -1.15], fov: 40 }, { f: LOOP, pos: [BX + 0.25, 1.55, 0.7], look: [BX, 1.27, -1.15], fov: 40 }]);
        focusPt = f < B ? [BX - 0.4, 1.4, -0.8] : [BX, 1.27, -1.15];
        light = "interior";
        overlay = all(line("DÜNYANIN DÖRT BİR YANINDA", 330, "#ffffff", 90), line("BAROMETRELER KAYDETTİ", 450, ACC, 100, X.span(f, sw(4) - 3, sw(4) + 6)), card("GÜNLERCE", "Aynı dalga tekrar tekrar geçti", X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 20, VZ];
        light = "golden";
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  if (sh.name !== "hook") setMap(0, 0);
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
