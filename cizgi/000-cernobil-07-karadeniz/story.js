// Çernobil belgeseli — BÖLÜM 8/10: Radyasyon Karadeniz'de (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Avrupa haritası: bulut yayılır → bulut güneye, Trakya (3 Mayıs) → Karadeniz kıyısı boyunca doğuya (4–9 Mayıs) →
// çay bahçesi üstünde kara yağmur bulutu → yaprakta yeşil parıltılı damlalar "ÇAY VE FINDIK BAHÇELERİ" → basın masası "TEHLİKE YOK" →
// eski tüplü TV: takım elbiseli SİLUET (yüz yok), ince belli çay bardağını kaldırır → sınır kapısında fındık/çay çuvalları, "RET" damgası →
// çuvallar çukura, üstüne beton bloklar "ON BİNLERCE TON" → sisli Karadeniz yamacı, büyük soru işareti. CTA yok, döngü sonu yok.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.4, captions: false };

const PLAN = [[0, "map"], [4, "route"], [11, "cloud"], [15, "drops"], [22, "press"], [27, "tv"], [34, "sip"], [43, "border"], [53, "bury"], [61, "mist"]];
const PRESS = [0, 0, 120], TVX = [-60, 0, 60], BDX = [60, 0, 60], BUX = [60, 0, -60];
let R = {};

// bulut güzergâhı: Çernobil → Trakya → Karadeniz kıyısı (doğuya)
const ROUTE_ = () => [EU_CITY.cernobil, [29.6, 48.5], [28.4, 45.6], [27.2, 43.2], EU_CITY.edirne, [28.6, 41.4], [30.8, 41.3], [33.4, 41.9], [36.0, 41.7], [38.2, 41.1], EU_CITY.trabzon, EU_CITY.rize];
function routeMap(g, w, h, p, o = {}) {
  const P = drawEurope(g, w, h, { land: "#2e3a5c", sea: "#080c1a", coast: "#3e4868", tr: "#3a4a6c" });
  if (o.spread) plume(g, P, [EU_CITY.cernobil, [24, 52.5], [18, 52.5], [14, 55], [10, 56]], o.spread, { r: 70, seed: 7 });
  if (o.spread) plume(g, P, [EU_CITY.cernobil, [26, 50], [20, 48], [14, 47], [10, 46]], o.spread, { r: 70, seed: 9 });
  if (p > 0) plume(g, P, ROUTE_(), p, { r: 64, seed: 4 });
  mapDot(g, P, ...EU_CITY.cernobil, "ÇERNOBİL", { col: "#9aff8a", r: 14, size: 44 });
  if (o.thrace > 0) mapDot(g, P, ...EU_CITY.edirne, "3 MAYIS · TRAKYA", { col: "#ffd24a", r: 14, size: 44, a: o.thrace, dy: -34 });
  if (o.sea > 0) mapDot(g, P, ...EU_CITY.rize, "4–9 MAYIS · KARADENİZ", { col: "#ffd24a", r: 14, size: 44, a: o.sea, align: "right", dy: -130 });
}
// eski TV ekranı: stüdyoda takım elbiseli siluet, ince belli çay bardağı (raise 0..1)
function tvScreen(g, w, h, raise, t) {
  g.fillStyle = "#4a5a6a"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#5a6a7a"; g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#6a5a4a"; g.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.08);
  const cx = w * 0.5, cy = h * 0.42;
  g.fillStyle = "#14161c";
  g.beginPath(); g.moveTo(cx - 150, h); g.lineTo(cx - 140, cy + 70); g.quadraticCurveTo(cx, cy + 30, cx + 140, cy + 70); g.lineTo(cx + 150, h); g.closePath(); g.fill(); // gövde
  g.beginPath(); g.ellipse(cx, cy - 10, 58, 70, 0, 0, 7); g.fill(); // baş
  g.fillStyle = "#c8ccd0"; g.beginPath(); g.moveTo(cx - 22, cy + 50); g.lineTo(cx + 22, cy + 50); g.lineTo(cx, cy + 110); g.closePath(); g.fill(); // gömlek
  g.fillStyle = "#6a1a1a"; g.beginPath(); g.moveTo(cx - 8, cy + 56); g.lineTo(cx + 8, cy + 56); g.lineTo(cx + 10, cy + 150); g.lineTo(cx, cy + 162); g.lineTo(cx - 10, cy + 150); g.closePath(); g.fill(); // kravat
  // kol + bardak
  const gx = cx + 120 - 40 * raise, gy = h * 0.72 - (h * 0.72 - cy - 20) * raise;
  g.strokeStyle = "#14161c"; g.lineWidth = 46; g.lineCap = "round"; g.beginPath(); g.moveTo(cx + 120, cy + 110); g.quadraticCurveTo(cx + 190, gy + 60, gx + 10, gy + 30); g.stroke();
  g.save(); g.translate(gx, gy);
  g.fillStyle = "rgba(230,240,250,.85)"; g.beginPath(); g.moveTo(-22, -40); g.lineTo(22, -40); g.quadraticCurveTo(8, -5, 18, 34); g.lineTo(-18, 34); g.quadraticCurveTo(-8, -5, -22, -40); g.closePath(); g.fill();
  g.fillStyle = "#b8401a"; g.beginPath(); g.moveTo(-18, -28); g.lineTo(18, -28); g.quadraticCurveTo(7, -4, 16, 30); g.lineTo(-16, 30); g.quadraticCurveTo(-7, -4, -18, -28); g.closePath(); g.fill();
  g.fillStyle = "#e8e0c8"; g.beginPath(); g.ellipse(0, 40, 34, 8, 0, 0, 7); g.fill();
  g.restore();
  // tarama çizgileri + parazit
  g.fillStyle = "rgba(0,0,0,.18)"; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
  const r = rnd(t + 3); g.fillStyle = "rgba(255,255,255,.05)"; for (let i = 0; i < 60; i++) g.fillRect(r() * w, r() * h, 3, 2);
  g.fillStyle = "rgba(255,255,255,.85)"; g.font = FONT(900, 26); g.textAlign = "left"; g.fillText("TRT · 1986", 24, 40);
}
// yağmur (2D): green: yeşil parıltılı damla oranı
const rain = (f, a = 1, green = 0, n = 220) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, r = rnd(11); g.save(); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x0 = r() * w, y0 = r() * h, v = 26 + r() * 16, gr = r() < green, y = (y0 + f * v * k) % h, x = x0 - (y / h) * 40 * k;
    g.globalAlpha = a * (gr ? 0.95 : 0.45); g.strokeStyle = gr ? "#9aff7a" : "#c8d8e8"; g.lineWidth = (gr ? 4 : 2.5) * k;
    if (gr) { g.shadowColor = "#7aff5a"; g.shadowBlur = 14 * k; } else g.shadowBlur = 0;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6 * k, y + 34 * k); g.stroke();
  }
  g.restore();
};
const fog = (a = 0.4, col = "220,228,236") => (g, w, h) => { if (a <= 0.01) return; g.save(); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.6, `rgba(${col},${a * 0.6})`); gr.addColorStop(1, `rgba(${col},${a * 0.2})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); };
const stampR = (txt, x, y, size, p, col = "#d0302a", rot = -0.14) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(x * k, y * k); g.rotate(rot); g.scale(sc, sc);
  g.font = FONT(900, size * k); const tw = g.measureText(txt).width; g.fillStyle = "rgba(255,255,255,.8)"; g.fillRect(-tw / 2 - 30 * k, -size * k * 0.62, tw + 60 * k, size * k * 1.24);
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -size * k * 0.62, tw + 60 * k, size * k * 1.24);
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, size * k * 0.04); g.restore();
};
const bigQ = (a, x = 1500, y = 420) => (g, w, h) => { if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 300 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText("?", x * k, y * k); g.fillStyle = "#ffd24a"; g.fillText("?", x * k, y * k); g.restore(); };

function sackMesh(E, parent, x, y, z, col, txt) {
  const g = E.group(parent, [x, y, z]); E.sphere(0.42, E.mat(col), [0, 0.38, 0], { parent: g, seg: 12, scale: [1.1, 0.9, 0.8] });
  if (txt) E.label(E.T.sign(txt, { bg: col, fg: "#3a2a1a", border: null }), 0.6, 0.22, [0, 0.4, 0.35], { parent: g, lit: false });
  return g;
}
export async function build(E) {
  await loadPhrases(E);
  const { S, T } = E, M = (c, o) => E.mat(c, o);
  E.ground(T.grass("#4a6a3a"), 600, 0.25, [0, -0.04, 0]);
  buildTea(E);
  R.drops = []; for (let i = 0; i < 6; i++) { const d = E.sphere(0.06, E.flat("#aaff8a", { fog: false }), [0, -500, 0], { seg: 10 }); d.userData.noink = true; R.drops.push(d); }
  // basın masası
  const pr = E.group(null, PRESS); E.plane(10, 5, E.flat("#2a3a5a"), [0, 2.5, -2], { parent: pr });
  S.table(0, -0.4, { parent: pr, w: 3, d: 0.9, col: "#5a3a2a", cloth: "#2a4a3a" });
  for (const x of [-0.7, 0.7]) { E.cyl(0.02, 0.02, 0.4, M("#1a1a1a"), [x, 0.95, -0.2], { parent: pr, seg: 6 }); E.sphere(0.06, M("#2a2a2a"), [x, 1.37, -0.18], { parent: pr, seg: 10 }); }
  for (const [id, seed] of [["o1", 3801], ["o2", 3802], ["tv1", 3803], ["tv2", 3804]]) E.actor(id, { skin: "#d8b090", shirt: "#e8e8e0", jacket: "#2a2e3a", pants: "#2a2e3a", tie: "#6a1a1a", hair: "short", seed });
  for (const [id, seed] of [["w1", 3805], ["w2", 3806]]) E.actor(id, { skin: "#d8b090", shirt: "#6a7a5a", pants: "#3a3a3a", hat: "cap", seed });
  // TV odası
  const tv = E.group(null, TVX); E.plane(12, 5, E.flat("#1a1410"), [0, 2, -2], { parent: tv });
  E.box(1.6, 1.2, 1.0, M("#5a3a2a", { map: T.wood("#5a3a2a") }), [0, 0.6, -0.8], { parent: tv });
  R.tvTex = canvasTex(E, 640, 480, (g, w, h) => tvScreen(g, w, h, 0, 0));
  E.plane(1.24, 0.93, E.flat("#ffffff", { map: R.tvTex }), [0, 1.2, -0.29], { parent: tv, noShadow: true });
  E.box(1.9, 0.6, 0.7, M("#3a2a20", { map: T.wood("#3a2a20") }), [0, 0, -0.8], { parent: tv });
  for (const s of [-1, 1]) { const a = E.cyl(0.012, 0.012, 0.7, M("#888"), [s * 0.2, 1.8, -0.8], { parent: tv, seg: 6 }); a.rotation.z = s * 0.5; }
  // sınır kapısı
  const bd = E.group(null, BDX); R.bd = bd;
  E.box(2.2, 2.6, 2.0, M("#e8e4d8"), [-3.2, 0, -1], { parent: bd }); E.box(2.6, 0.2, 2.4, M("#2a4a7a"), [-3.2, 2.6, -1], { parent: bd });
  E.box(1.2, 0.8, 0.05, E.flat("#9ac8e8"), [-3.2, 1.3, 0.01], { parent: bd });
  E.label(T.sign("GÜMRÜK", { bg: "#2a4a7a", fg: "#ffffff", border: null }), 1.8, 0.5, [-3.2, 3.05, 0.25], { parent: bd, lit: false });
  E.cyl(0.12, 0.12, 1.2, M("#5a5a5a"), [-1.8, 0, 0.5], { parent: bd, seg: 8 });
  for (let i = 0; i < 8; i++) E.box(0.5, 0.12, 0.12, M(i % 2 ? "#ffffff" : "#d0302a"), [-1.55 + i * 0.5, 1.1, 0.5], { parent: bd });
  // tır (yükü çuval)
  const tr = E.group(bd, [2.6, 0, -1.6]); E.box(2.0, 2.2, 2.3, M("#3a6aa0"), [-4.6, 0.4, 0], { parent: tr }); E.box(1.9, 0.7, 2.32, E.flat("#2a3a4a"), [-4.6, 1.8, 0], { parent: tr });
  E.box(6.5, 0.3, 2.4, M("#5a5a5a"), [-0.2, 0.7, 0], { parent: tr }); for (const x of [-4.6, -1.5, 1.8]) for (const z of [-1.15, 1.15]) E.cyl(0.45, 0.45, 0.3, M("#1a1a1a"), [x, 0.45, z], { parent: tr, center: true, rot: [Math.PI / 2, 0, 0], seg: 12 });
  let n = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 5 - y; x++) { sackMesh(E, tr, -2.6 + x * 1.15 + y * 0.55, 0.85 + y * 0.62, 0.5, n % 2 ? "#d8c08a" : "#c8b078", n % 2 ? "FINDIK" : "ÇAY"); n++; }
  for (let i = 0; i < 6; i++) sackMesh(E, bd, 0.2 + (i % 3) * 0.95, Math.floor(i / 3) * 0.6, 1.4, i % 2 ? "#d8c08a" : "#c8b078", i % 2 ? "ÇAY" : "FINDIK");
  // gömme çukuru
  const bu = E.group(null, BUX); R.bu = bu;
  const dirt = M("#6a4a2a", { map: T.dirt ? T.dirt("#6a4a2a") : null });
  E.box(12, 0.06, 10, M("#5a3e24"), [0, 0, 0], { parent: bu });
  E.box(12, 1.4, 1.2, dirt, [0, 0, -5.6], { parent: bu }); E.box(1.2, 1.4, 10, dirt, [-6.6, 0, 0], { parent: bu }); E.box(1.2, 1.4, 10, dirt, [6.6, 0, 0], { parent: bu });
  for (let i = 0; i < 5; i++) E.sphere(1.6, dirt, [-5 + i * 2.6, 1.2, -7.4], { parent: bu, seg: 10, scale: [1, 0.6, 1] });
  R.bags = []; for (let i = 0; i < 24; i++) R.bags.push(sackMesh(E, bu, 0, -500, 0, i % 3 ? "#c8b078" : "#b8a068", null));
  R.blocks = []; for (let i = 0; i < 6; i++) R.blocks.push(E.box(2.6, 0.7, 1.6, M("#a8a8a4"), [0, -500, 0], { parent: bu }));
  const ex = E.group(bu, [5.2, 0, 3.2], -0.6); E.box(2.4, 1.3, 1.6, M("#e8b82a"), [0, 0.5, 0], { parent: ex }); E.box(1.0, 1.0, 1.2, M("#e8b82a"), [0.5, 1.8, 0], { parent: ex }); E.box(2.6, 0.5, 1.9, M("#2a2a2a"), [0, 0, 0], { parent: ex });
  const arm = E.box(0.25, 2.6, 0.25, M("#e8b82a"), [-1.2, 1.6, 0], { parent: ex }); arm.rotation.z = 0.9;
  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => routeMap(g, w, h, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MX, 2.5, MZ], { noShadow: true });
}
const CLOUDY = (X) => ({ ...X.LIGHTS.day, sunI: 0.7, amb: 0.3, sky: "#8a96a8", top: "#4a5668", bot: "#9aa4b0", fog: "#8a96a4", fogNear: 20, fogFar: 140, sat: 0.8, warm: -0.03 });
const MISTY = (X) => ({ ...X.LIGHTS.day, sunI: 0.8, amb: 0.35, top: "#9aa8b4", bot: "#d8dee4", fog: "#c8d0d8", fogNear: 10, fogFar: 70, sat: 0.75 });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [];
  let cam, light = "day", overlay = null, focusPt = null;
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  R.drops.forEach((d) => hide(d)); R.bags.forEach((b) => hide(b)); R.blocks.forEach((b) => hide(b));
  const mapShot = (draw, key, f0, f1, a, b) => { light = "day"; redraw(R.mapTex, key, draw); cam = E.camAt(f, [{ f: f0, pos: [MX + a[0], a[1], MZ + a[2]], look: [MX + a[0], a[1], MZ], fov: 40 }, { f: f1, pos: [MX + b[0], b[1], MZ + b[2]], look: [MX + b[0], b[1], MZ], fov: 40 }], { creep: 0.01 }); };

  switch (sh.name) {
    case "map": {
      const s = 0.3 + 0.7 * sm(span(f, 0, sh.f1 + 20));
      mapShot((g, w, h) => routeMap(g, w, h, 0, { spread: s }), "a" + Math.round(s * 60), 0, sh.f1, [0, 2.5, 5.2], [0.1, 2.45, 4.9]);
      overlay = all(vign(0.4), SEP("MAYIS 1986", sm(span(f, 2, 12))), chip("RADYASYON BULUTU", 960, 220, 56, "#0b0c16", "#bfffb0", ap(0, 10)));
      break;
    }
    case "route": {
      const p = sm(span(f, sh.f0, WF(E, 10) + 10));
      mapShot((g, w, h) => routeMap(g, w, h, p, { spread: 1, thrace: ap(7, 10), sea: ap(9, 10) }), "r" + Math.round(p * 80) + "_" + Math.round(ap(7) * 10) + Math.round(ap(9) * 10), sh.f0, sh.f1, [1.2, 1.75, 3.6], [1.3, 1.7, 3.4]);
      overlay = all(vign(0.4));
      break;
    }
    case "cloud": {
      light = CLOUDY(X);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-10, 10, TEAZ + 18], look: [0, 9, TEAZ - 20], fov: 42 }, { f: sh.f1, pos: [-6, 9, TEAZ + 14], look: [2, 8, TEAZ - 20], fov: 42 }]);
      overlay = all(darkCloud(f, 1), rain(f, sm(span(f, WF(E, 13) - 6, WF(E, 13) + 10)), 0.06), vign(0.5), chip("YAĞMUR", 960, 140, 56, "#0b0c16", "#bfffb0", ap(13, 10)));
      break;
    }
    case "drops": {
      light = CLOUDY(X);
      R.drops.forEach((d, i) => put(d, -2 + i * 0.8, 3.2 - pm(f / 30 + i * 0.17) * 2.3, TEAZ - 5 + (i % 2) * 0.6, 0, 1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.5, 3.6, TEAZ + 1.5], look: [0, 1.6, TEAZ - 7], fov: 42 }, { f: sh.f1, pos: [0.5, 3.3, TEAZ + 0.5], look: [1, 1.6, TEAZ - 7], fov: 42 }]);
      overlay = all(rain(f, 1, 0.22), tint("#0a2a10", 0.08), vign(0.5), chip("ÇAY VE FINDIK BAHÇELERİ", 960, 140, 54, "#0b0c16", "#bfffb0", ap(17, 10)), note("RADYOAKTİF PARÇACIKLAR", ap(15, 10), "tl"));
      break;
    }
    case "press": {
      light = "interior";
      A.push(silhouette("o1", [PRESS[0] - 0.6, 0, PRESS[2] - 1.2], { arms: "hang", legs: "stand" }, { tint: "#1a1d2c" }), silhouette("o2", [PRESS[0] + 0.6, 0, PRESS[2] - 1.2], { arms: "point", legs: "stand" }, { tint: "#1a1d2c" }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [PRESS[0] + 0.4, 1.6, PRESS[2] + 4.2], look: [PRESS[0], 1.4, PRESS[2] - 1], fov: 40 }, { f: sh.f1, pos: [PRESS[0] + 0.2, 1.6, PRESS[2] + 3.4], look: [PRESS[0], 1.4, PRESS[2] - 1], fov: 40 }]);
      focusPt = [PRESS[0], 1.4, PRESS[2] - 1.2];
      overlay = all(vign(0.45), flashes(f, sh.f0), chip("\"TEHLİKE YOK\"", 960, 140, 64, "#0b0c16", ACC, ap(24, 10)));
      break;
    }
    case "tv": case "sip": {
      light = "interior";
      const raise = sh.name === "tv" ? 0 : sm(span(f, WF(E, 37), WF(E, 41)));
      redraw(R.tvTex, Math.round(raise * 40) * 100 + (f >> 2), (g, w, h) => tvScreen(g, w, h, raise, f >> 2));
      const near = sh.name === "sip";
      if (!near) A.push(silhouette("w1", [TVX[0] - 1.2, 0, TVX[2] + 1.6], { arms: "hang", legs: "sit" }, { tint: "#0a0c12" }), silhouette("w2", [TVX[0] + 1.2, 0, TVX[2] + 1.7], { arms: "chin", legs: "sit" }, { tint: "#0a0c12" }));
      cam = near ? E.camAt(f, [{ f: sh.f0, pos: [TVX[0] + 0.05, 1.22, TVX[2] + 1.55], look: [TVX[0], 1.2, TVX[2] - 0.3], fov: 40 }, { f: sh.f1, pos: [TVX[0] + 0.02, 1.2, TVX[2] + 1.3], look: [TVX[0], 1.2, TVX[2] - 0.3], fov: 40 }], { creep: 0.005 })
        : E.camAt(f, [{ f: sh.f0, pos: [TVX[0] + 0.3, 1.5, TVX[2] + 4.6], look: [TVX[0], 1.1, TVX[2] - 0.6], fov: 40 }, { f: sh.f1, pos: [TVX[0] + 0.1, 1.35, TVX[2] + 3.0], look: [TVX[0], 1.15, TVX[2] - 0.6], fov: 40 }]);
      focusPt = [TVX[0], 1.2, TVX[2] - 0.3];
      overlay = near ? all(vign(0.55), chip("\"ÇAY GÜVENLİ\"", 960, 140, 64, "#0b0c16", ACC, ap(35, 10)), note("KAMERALARIN KARŞISINDA ÇAY", ap(39, 10), "tl"))
        : all(tint("#04060c", 0.25), vign(0.65), chip("DÖNEMİN SANAYİ VE TİCARET BAKANI", 960, 140, 50, "#0b0c16", "#e8ecf6", ap(28, 10)), note("TEMSİLİ SİLUET", ap(31, 10), "tl"));
      break;
    }
    case "border": {
      light = { ...X.LIGHTS.day, sat: 0.85, fogNear: 60, fogFar: 300 };
      A.push(silhouette("tv1", [BDX[0] - 2.4, 0, BDX[2] + 0.4], { arms: "hip", legs: "stand" }, { tint: "#1a1d2c" }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BDX[0] + 1.5, 2.2, BDX[2] + 8.5], look: [BDX[0] - 0.4, 1.2, BDX[2]], fov: 42 }, { f: sh.f1, pos: [BDX[0] + 0.8, 2.0, BDX[2] + 7.0], look: [BDX[0] - 0.2, 1.2, BDX[2]], fov: 42 }]);
      focusPt = [BDX[0], 1.2, BDX[2] + 1];
      overlay = all(vign(0.4), chip("BAZI AVRUPA ÜLKELERİ", 960, 140, 54, "#0b0c16", "#e8ecf6", ap(44, 10)), chip("TÜRK FINDIĞI VE ÇAYI", 960, 250, 50, "#0b0c16", ACC, ap(47, 10)), stampR("RET", 1380, 520, 150, sm(span(f, WF(E, 51) - 2, WF(E, 51) + 6))));
      break;
    }
    case "bury": {
      light = CLOUDY(X);
      const t = span(f, sh.f0, WF(E, 60) + 10);
      R.bags.forEach((b, i) => { const ti = Math.min(1, Math.max(0, t * 28 - i)), x = -4.5 + (i % 8) * 1.25, z = -3.6 + Math.floor(i / 8) * 1.4; if (ti > 0) put(b, x, 0.05 + (1 - ti * ti) * 3 + (i > 15 ? 0.3 : 0), z, i, 1); });
      const bt = span(f, WF(E, 59), sh.f1);
      R.blocks.forEach((b, i) => { const ti = Math.min(1, Math.max(0, bt * 8 - i)); if (ti > 0) put(b, -4 + (i % 3) * 3.4, 0.8 + (1 - ti) * 3, -2.6 + Math.floor(i / 3) * 2.4, 0, 1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BUX[0] - 1, 7, BUX[2] + 11], look: [BUX[0], 0.5, BUX[2] - 1], fov: 42 }, { f: sh.f1, pos: [BUX[0] + 1, 6, BUX[2] + 9], look: [BUX[0], 0.5, BUX[2] - 1], fov: 42 }]);
      overlay = all(vign(0.45), chip("ON BİNLERCE TON ÇAY", 960, 140, 56, "#0b0c16", ACC, ap(54, 10)), chip("TOPRAĞA GÖMÜLDÜ", 960, 250, 50, "#ffffff", "#5a3e24", ap(59, 10)));
      break;
    }
    case "mist": {
      light = MISTY(X);
      cam = E.camAt(f, [{ f: sh.f0, pos: [8, 6, TEAZ + 14], look: [0, 7, TEAZ - 30], fov: 42 }, { f: END, pos: [3, 7, TEAZ + 8], look: [-2, 8, TEAZ - 30], fov: 42 }], { creep: 0.03 });
      overlay = all(fog(0.42), vign(0.45), chip("KANSER VAKALARI · ÇERNOBİL", 960, 140, 52, "#0b0c16", "#e8ecf6", ap(61, 10)), chip("HÂLÂ TARTIŞILIYOR", 960, 250, 52, "#0b0c16", ACC, ap(67, 10)), bigQ(sm(span(f, WF(E, 64), WF(E, 64) + 14))));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}
// koyu yağmur bulutu (2D üst bant)
const darkCloud = (f, a) => (g, w, h) => { const k = h / 1080, r = rnd(21); g.save(); g.globalAlpha = a; for (let i = 0; i < 30; i++) { const x = ((r() * w * 1.3 + f * 0.6 * k) % (w * 1.3)) - w * 0.15, y = r() * 260 * k, rr = (120 + r() * 140) * k; g.fillStyle = i % 2 ? "rgba(40,46,56,.55)" : "rgba(60,66,76,.5)"; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } g.restore(); };
// basın flaşları
const flashes = (f, f0) => (g, w, h) => { const t = f - f0; for (const [c, x, y] of [[8, 0.2, 0.7], [23, 0.82, 0.62], [41, 0.35, 0.8], [57, 0.7, 0.75]]) { const d = t - c; if (d >= 0 && d < 5) { g.save(); g.globalAlpha = 0.6 * (1 - d / 5); const r = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, h * 0.25); r.addColorStop(0, "#ffffff"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); } } };

// ---------- çernobil kit: ortak setler (10 bölüm aynı dünya) ----------
// Yerleşim: kontrol odası x=0 · santral dış x=PX · Pripyat x=PRX · çay bahçesi z=TEAZ · harita düzlemi [MX, 2.5, 0]
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { if (!o) return; o.visible = false; o.position.y = -500; }); }
const PX = 120, PRX = -120, TEAZ = -250, MX = -40, MZ = 60;
const SOV = { wall: "#6c7c6e", wall2: "#58685a", desk: "#7a8a7c", deskTop: "#c8ccbc" };

// ---- kontrol odası ----
function panelTex(g, w, h, seed, t, alarm) {
  const r = rnd(seed);
  g.fillStyle = SOV.wall; g.fillRect(0, 0, w, h);
  const cols = 12, cw = w / cols;
  for (let c = 0; c < cols; c++) {
    const x0 = c * cw; g.fillStyle = c % 2 ? "#647466" : "#6c7c6e"; g.fillRect(x0 + 4, 0, cw - 8, h);
    g.strokeStyle = "#2a3430"; g.lineWidth = 6; g.strokeRect(x0 + 4, 4, cw - 8, h - 8);
    // üst: yuvarlak göstergeler
    for (let i = 0; i < 2; i++) { const cx = x0 + cw * (0.3 + i * 0.4), cy = h * 0.16, rr = cw * 0.15; g.fillStyle = "#f2f0e6"; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); g.strokeStyle = "#1a1e1c"; g.lineWidth = 5; g.stroke(); const an = -2.2 + r() * 1.2 + 0.25 * Math.sin(t * 0.4 + c + i) * (alarm ? 3 : 1); g.lineWidth = 4; g.strokeStyle = "#c0302a"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(an) * rr * 0.8, cy + Math.sin(an) * rr * 0.8); g.stroke(); }
    // orta: lamba sıraları
    for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const on = hsh(c * 31 + y * 7 + x, Math.floor(t / 6) + seed) > (alarm ? 0.45 : 0.7); const col = alarm && (x + y) % 3 === 0 ? "#ff3a2a" : ["#ffd24a", "#5ad06a", "#ff7a3a", "#e8e8e0"][(x + y + c) % 4]; g.fillStyle = on ? col : "#2a302c"; g.fillRect(x0 + cw * 0.1 + x * cw * 0.14, h * 0.34 + y * h * 0.06, cw * 0.09, h * 0.035); }
    // alt: anahtarlar
    for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { g.fillStyle = "#1a1e1c"; g.beginPath(); g.arc(x0 + cw * (0.2 + x * 0.2), h * (0.72 + y * 0.09), cw * 0.04, 0, 7); g.fill(); g.fillStyle = "#c8ccbc"; g.fillRect(x0 + cw * (0.2 + x * 0.2) - 2, h * (0.72 + y * 0.09) - cw * 0.05, 4, cw * 0.05); }
  }
}
// RBMK çubuk haritası benzeri dairesel ekran
function coreTex(g, w, h, t, mode) {
  g.fillStyle = "#1c2420"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3a4a40"; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  const n = 22, cs = (w - 60) / n, R0 = n / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = x - R0 + 0.5, dy = y - R0 + 0.5; if (dx * dx + dy * dy > R0 * R0) continue;
    const k = hsh(x * 17 + y, 3); let col = k < 0.12 ? "#ffd24a" : k < 0.2 ? "#5ad06a" : "#d8dccc";
    if (mode === "out" && k < 0.3) col = "#3a403c";                        // çubuklar dışarıda
    if (mode === "alarm") col = hsh(x + y * 3, Math.floor(t / 4)) < 0.5 ? "#ff3a2a" : col;
    g.fillStyle = col; g.beginPath(); g.arc(30 + x * cs + cs / 2, 30 + y * cs + cs / 2, cs * 0.36, 0, 7); g.fill();
  }
}
function dialTex(g, w, h) {
  g.fillStyle = "#f2f0e6"; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 6, 0, 7); g.fill(); g.strokeStyle = "#1a1e1c"; g.lineWidth = 14; g.stroke();
  g.lineWidth = 6; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.36, h / 2 + Math.sin(a) * h * 0.36); g.lineTo(w / 2 + Math.cos(a) * w * 0.44, h / 2 + Math.sin(a) * h * 0.44); g.stroke(); }
  g.strokeStyle = "#c0302a"; g.lineWidth = 16; g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, Math.PI * 1.95, Math.PI * 2.25); g.stroke();
  g.fillStyle = "#1a1e1c"; g.font = "900 40px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.fillText("МВт", w / 2, h * 0.72);
}
function buildControlRoom(E) {
  const { S, T } = E, M = (c, o) => E.mat(c, o);
  S.room({ x: 0, z: 0, w: 12, d: 7, h: 3.4, wall: T.plaster("#7a8a7c"), floor: T.tiles ? T.tiles("#8a8a80") : T.planks("#6a6a60"), door: false, window: false });
  E.box(12, 0.06, 7, M("#c8ccc0"), [0, 3.4, 0]);
  for (let i = 0; i < 4; i++) E.box(2.4, 0.04, 0.5, E.flat("#fff6dc"), [-4.5 + i * 3, 3.37, -0.5]);
  R.cr = {};
  R.cr.pt = canvasTex(E, 2048, 512, (g, w, h) => panelTex(g, w, h, 5, 0, false));
  E.plane(11.6, 2.9, E.flat("#ffffff", { map: R.cr.pt }), [0, 1.75, -3.46], { noShadow: true });
  R.cr.pt2 = canvasTex(E, 1024, 512, (g, w, h) => panelTex(g, w, h, 9, 0, false));
  E.plane(6.6, 2.9, E.flat("#ffffff", { map: R.cr.pt2 }), [-5.96, 1.75, 0], { rot: [0, Math.PI / 2, 0], noShadow: true });
  E.plane(6.6, 2.9, E.flat("#ffffff", { map: R.cr.pt2 }), [5.96, 1.75, 0], { rot: [0, -Math.PI / 2, 0], noShadow: true });
  R.cr.ct = canvasTex(E, 512, 512, (g, w, h) => coreTex(g, w, h, 0, ""));
  E.plane(1.5, 1.5, E.flat("#ffffff", { map: R.cr.ct }), [-2.2, 1.95, -3.42], { noShadow: true });
  // büyük güç göstergesi
  R.cr.dial = E.group(null, [1.9, 2.05, -3.4]);
  E.cyl(0.42, 0.42, 0.08, M("#2a3430"), [0, 0, 0], { parent: R.cr.dial, center: true, rot: [Math.PI / 2, 0, 0], seg: 36 });
  E.plane(0.74, 0.74, E.flat("#ffffff", { map: canvasTex(E, 512, 512, dialTex), transparent: true }), [0, 0, 0.045], { parent: R.cr.dial, noShadow: true }).material.alphaTest = 0.5;
  R.cr.needle = E.group(R.cr.dial, [0, 0, 0.06]); E.box(0.02, 0.3, 0.01, M("#c0302a"), [0, 0.0, 0], { parent: R.cr.needle, noShadow: true });
  E.sphere(0.03, M("#1a1e1c"), [0, 0, 0.07], { parent: R.cr.dial, seg: 10 });
  E.label(T.sign("ГОСТ 4", { bg: "#2a3430", fg: "#e8e8e0", border: null }), 0.6, 0.2, [1.9, 2.62, -3.38], { lit: false });
  // kavisli kumanda masası
  const dm = M(SOV.desk), tm = M(SOV.deskTop, { map: canvasTex(E, 256, 128, (g, w, h) => { g.fillStyle = SOV.deskTop; g.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { g.fillStyle = ["#c0302a", "#2a7a3a", "#1a1e1c", "#ffd24a"][i % 4]; g.fillRect(14 + (i % 9) * 26, 24 + Math.floor(i / 9) * 46, 14, 14); } }) });
  for (let i = -3; i <= 3; i++) { const a = i * 0.16, x = Math.sin(a) * 4.5, z = -1.9 + (1 - Math.cos(a)) * 4.5; const g = E.group(null, [x, 0, z], -a); E.box(1.3, 0.8, 0.7, dm, [0, 0, 0], { parent: g }); const top = E.box(1.3, 0.06, 0.62, tm, [0, 0.86, 0.02], { parent: g, center: true }); top.rotation.x = 0.35; }
  for (const x of [-2.2, 0, 2.2]) S.chair(x, -0.6, { col: "#3a3a30", rot: Math.PI });
  for (const [id, seed] of [["op1", 3101], ["op2", 3102], ["op3", 3103], ["op4", 3104]]) E.actor(id, { skin: "#d8b090", shirt: "#e8e8e0", jacket: "#e8e8e0", pants: "#4a4a50", hat: "chef", hatCol: "#f0f0ea", seed });
}
let _crKey = -1;
function crUpdate(f, o = {}) {
  const t = Math.floor(f / 4), key = t * 10 + (o.alarm ? 1 : 0) + (o.mode === "out" ? 2 : o.mode === "alarm" ? 4 : 0);
  if (key !== _crKey) { _crKey = key; redraw(R.cr.pt, key, (g, w, h) => panelTex(g, w, h, 5, t, o.alarm)); redraw(R.cr.pt2, key, (g, w, h) => panelTex(g, w, h, 9, t, o.alarm)); redraw(R.cr.ct, key, (g, w, h) => coreTex(g, w, h, t, o.mode || (o.alarm ? "alarm" : ""))); }
  // ibre: p 0..1 (sol→sağ), titreme
  const p = o.power ?? 0.3, j = (o.jitter ?? 0.02) * Math.sin(f * 1.7) + (o.jitter ?? 0.02) * 0.6 * Math.sin(f * 3.1);
  R.cr.needle.rotation.z = -(Math.PI * 0.75 - Math.PI * 1.5 * Math.max(0, Math.min(1.08, p + j))) - Math.PI / 2 + Math.PI;
}
const ops = (f, set = [[-2.2, -0.6], [0, -0.75], [2.2, -0.6]], o = {}) => set.map(([x, z], i) => silhouette("op" + (i + 1), [x, 0, z], { bob: 2 * Math.sin(f / 22 + i), arms: o.arms || ["hang", "point", "hang", "chin"][i % 4], lean: o.lean || 0 }, { tint: "#20262a" }));

// ---- santral dış (x=PX) ----
function buildPlant(E) {
  const { T } = E, M = (c, o) => E.mat(c, o), g = E.group(null, [PX, 0, -40]); R.pl = { g };
  E.plane(260, 200, E.flat("#3a3e44"), [PX, 0.02, -40], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  const facade = canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#d8d8d0"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) { c.fillStyle = "#b8b8b0"; c.fillRect(0, y, w, 6); } for (let x = 32; x < w; x += 96) { c.fillStyle = "#8a8a84"; c.fillRect(x, 0, 10, h); } });
  const wallM = M("#ffffff", { map: facade }), dark = M("#a8aaa4");
  // türbin binası (uzun, alçak) + 4 reaktör bloğu
  E.box(96, 16, 16, wallM, [0, 0, 14], { parent: g });
  R.pl.units = [];
  for (let i = 0; i < 4; i++) { const x = -36 + i * 24, u = E.group(g, [x, 0, 0]); E.box(18, 30, 20, wallM, [0, 0, -6], { parent: u }); E.box(10, 8, 12, dark, [0, 30, -6], { parent: u }); E.box(18.4, 1, 20.4, M("#8a8c88"), [0, 30, -6], { parent: u }); R.pl.units.push(u); }
  // 4. bloğun çatı kutusu (patlamada gizlenir)
  R.pl.roof4 = R.pl.units[3].children[1];
  // havalandırma bacası (3 ile 4 arası), kırmızı-beyaz
  const st = E.group(g, [24, 30, -6]);
  for (let i = 0; i < 6; i++) E.cyl(2.6 - i * 0.18, 2.6 - (i + 1) * 0.18, 9, M(i % 2 ? "#e8e8e4" : "#c0302a"), [0, i * 9, 0], { parent: st, seg: 16 });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; const b = E.cyl(0.25, 0.25, 54, M("#8a8c88"), [Math.cos(a) * 5, 0, Math.sin(a) * 5], { parent: st, seg: 6 }); b.rotation.z = Math.cos(a) * -0.08; b.rotation.x = Math.sin(a) * 0.08; }
  R.pl.stack = st;
  // pencere ışıkları
  for (let i = 0; i < 40; i++) { const m = E.box(1.2, 0.8, 0.1, E.flat(hsh(i, 2) < 0.4 ? "#ffd27a" : "#2a3040"), [-46 + i * 2.35, 4 + (i % 3) * 3.6, 22.05], { parent: g }); m.castShadow = false; }
  // lambalar, çit
  for (let i = 0; i < 8; i++) { const l = E.group(g, [-48 + i * 14, 0, 30]); E.cyl(0.15, 0.2, 8, E.flat("#2a2e36"), [0, 0, 0], { parent: l, seg: 6 }); E.box(1, 0.5, 1, E.flat("#ffe2a0"), [0, 8, 0], { parent: l }); }
  // patlama: parıltı + duman + enkaz yığını
  R.pl.glow = E.sphere(6, E.flat("#ff9a4a", { transparent: true, opacity: 0.55, fog: false }), [36, 26, -6], { parent: g, seg: 16 }); R.pl.glow.userData.noink = true;
  R.pl.beam = E.cyl(4, 6, 120, E.flat("#bfeacf", { transparent: true, opacity: 0.18, fog: false }), [36, 30, -6], { parent: g, seg: 16 }); R.pl.beam.userData.noink = true;
  R.pl.smoke = []; for (let i = 0; i < 14; i++) { const m = E.sphere(5 + hsh(i, 1) * 4, E.flat("#4a4a52", { transparent: true, opacity: 0.75 }), [36, 30, -6], { parent: g, seg: 10 }); m.userData.noink = true; R.pl.smoke.push(m); }
  R.pl.rubble = E.group(g, [36, 30, -6]); for (let i = 0; i < 10; i++) { const b = E.box(2 + hsh(i, 3) * 3, 1 + hsh(i, 4) * 2, 2 + hsh(i, 5) * 3, M("#6a6a66"), [(hsh(i, 6) - 0.5) * 14, hsh(i, 7) * 3, (hsh(i, 8) - 0.5) * 14], { parent: R.pl.rubble }); b.rotation.set(hsh(i, 9), hsh(i, 10), hsh(i, 11)); }
  // lahit (beton) + yeni çelik kalkan (kemer)
  R.pl.sarc = E.group(g, [36, 0, -6]); E.box(24, 36, 26, M("#7a7c78"), [0, 0, 0], { parent: R.pl.sarc }); for (let i = 0; i < 4; i++) E.box(24.4, 1.2, 26.4, M("#5a5c58"), [0, 8 + i * 7, 0], { parent: R.pl.sarc }); E.box(26, 8, 14, M("#6a6c68"), [0, 36, 0], { parent: R.pl.sarc });
  R.pl.arch = E.group(g, [36, 0, -6]); const T3 = E.THREE;
  const ag = new T3.CylinderGeometry(26, 26, 40, 40, 1, true, -Math.PI / 2, Math.PI); const am = new T3.Mesh(ag, M("#c8ccd4", { map: T.metal("#c8ccd4"), side: T3.DoubleSide })); am.rotation.x = Math.PI / 2; am.rotation.y = Math.PI / 2; am.position.y = 0; R.pl.arch.add(am);
  for (const s of [-1, 1]) { const e = new T3.Mesh(new T3.CircleGeometry(26, 40, 0, Math.PI), M("#b8bcc4")); e.position.set(0, 0, s * 20); R.pl.arch.add(e); }
  R.pl.rails = E.group(g, [36, 0, -6]); for (const x of [-27, 27]) E.box(1, 0.4, 120, M("#5a5c60"), [x, 0, 40], { parent: R.pl.rails });
  // arka plan: orman, soğutma havuzu
  for (let i = 0; i < 40; i++) E.cone(3 + hsh(i, 1) * 2, 12 + hsh(i, 2) * 6, E.flat("#1e2a24"), [PX - 130 + i * 6.5, 0, -120 - hsh(i, 3) * 30], { seg: 6 }).castShadow = false;
  E.plane(300, 60, E.flat("#2a3a50"), [PX + 60, 0.04, -110], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
}
// durum: normal | boom (patlama anı, p 0..1) | burn (açık çatı, duman) | sarc | nsc (slide 0..1)
function plSet(f, state = "normal", p = 0) {
  const P = R.pl; hide(P.glow, P.beam, ...P.smoke, P.rubble, P.sarc, P.arch, P.rails);
  P.roof4.visible = true; P.units[3].children[0].scale.y = 1; P.units[3].children[0].position.y = 0;
  if (state === "boom" || state === "burn") {
    const b = state === "boom" ? p : 1;
    if (b > 0.05) { P.roof4.visible = false; put(P.rubble, 36, 30 + 40 * (state === "boom" ? Math.sin(Math.min(1, b) * Math.PI) : 0) * (b < 1 ? 1 : 0), -6, b * 2, 1); P.rubble.position.y = state === "boom" ? 30 + 30 * Math.sin(Math.min(1, b * 1.2) * Math.PI * 0.9) : 30.5; }
    put(P.glow, 36, 26, -6, 0, (state === "boom" ? 0.3 + 1.6 * Math.sin(Math.min(1, b) * Math.PI * 0.8) : 0.9 + 0.1 * Math.sin(f / 4)));
    if (state === "burn") put(P.beam, 36, 30, -6, 0, 1);
    P.smoke.forEach((m, i) => { const q = pm(f / 240 + i / P.smoke.length), s = state === "boom" ? Math.min(1, b * 1.5) : 1; put(m, 36 + q * 30 * (0.5 + hsh(i, 1)) - 6, 30 + q * 70 * s, -6 - q * 10 + (hsh(i, 2) - 0.5) * 8, 0, (0.5 + q * 1.4) * s); });
  } else if (state === "sarc") { P.roof4.visible = false; put(P.sarc, 36, 0, -6, 0, 1); }
  else if (state === "nsc") { P.roof4.visible = false; put(P.sarc, 36, 0, -6, 0, 1); put(P.rails, 36, 0, -6, 0, 1); put(P.arch, 36, 0, -6 + 80 * (1 - p), 0, 1); }
}

// ---- Pripyat (x=PRX) ----
function buildPripyat(E) {
  const { S, T } = E; R.pr = {};
  E.plane(220, 160, E.flat("#5a7a4a"), [PRX, 0.015, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(120, 0.03, 10, E.flat("#7a7c80"), [PRX, 0.03, 2]);
  const blocks = [[-30, -14, 9, 6], [-12, -16, 16, 4], [6, -14, 9, 6], [24, -16, 16, 4], [-40, -40, 16, 4], [40, -38, 9, 6], [0, -44, 16, 5]];
  blocks.forEach(([x, z, fl, cols], i) => apt(E, PRX + x, z, { floors: fl, cols, wall: ["#d8d4c4", "#cfd0c8", "#dcd8cc"][i % 3], side: "#b8b4a8", seed: 51 + i, lit: 0.35 }));
  for (let i = 0; i < 18; i++) S.tree(PRX - 50 + i * 6 + hsh(i, 1) * 3, -6 - hsh(i, 2) * 3, { s: 1 + hsh(i, 3) * 0.3, col: "#6ab04a" });
  // dönme dolap (sarı)
  R.pr.wheel = E.group(null, [PRX + 8, 0, 24]);
  for (const s of [-1, 1]) { const l = E.box(0.5, 18, 0.5, E.mat("#d8c040"), [s * 4, 0, 0], { parent: R.pr.wheel }); l.rotation.z = s * 0.22; l.position.x = s * 2; }
  R.pr.rot = E.group(R.pr.wheel, [0, 16, 0]); const T3 = E.THREE;
  const ring = new T3.Mesh(new T3.TorusGeometry(12, 0.25, 6, 48), E.mat("#f0d23a")); R.pr.rot.add(ring);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const sp = E.box(0.15, 12, 0.15, E.mat("#e8c83a"), [Math.cos(a) * 6, Math.sin(a) * 6, 0], { parent: R.pr.rot, center: true }); sp.rotation.z = a - Math.PI / 2; }
  R.pr.gond = []; for (let i = 0; i < 12; i++) { const gg = E.group(R.pr.rot, [0, 0, 0]); E.box(1.4, 1.4, 1.4, E.mat("#e8c83a"), [0, -1.2, 0], { parent: gg, center: true }); E.box(1.6, 0.2, 1.6, E.mat("#c0302a"), [0, -0.4, 0], { parent: gg, center: true }); R.pr.gond.push(gg); }
  // otobüsler (tahliye)
  R.pr.buses = []; for (let i = 0; i < 6; i++) { const b = E.group(null, [0, -50, 0]); E.box(10, 2.8, 2.5, E.mat(i % 2 ? "#e8d8a0" : "#d8e0e8"), [0, 0.5, 0], { parent: b }); E.box(10.05, 0.9, 2.55, E.flat("#2a3a4a"), [0, 2.0, 0], { parent: b }); E.box(10.1, 0.2, 2.6, E.mat("#c0302a"), [0, 1.5, 0], { parent: b }); for (const x of [-3.5, 3.5]) for (const z of [-1.2, 1.2]) E.cyl(0.5, 0.5, 0.3, E.mat("#1a1a1a"), [x, 0.5, z], { parent: b, center: true, rot: [Math.PI / 2, 0, 0], seg: 12 }); R.pr.buses.push(b); }
}
function prSet(f, o = {}) {
  R.pr.rot.rotation.z = (o.spin ?? 0) * f / 200; R.pr.gond.forEach((gg, i) => { const a = (i / 12) * Math.PI * 2; gg.position.set(Math.cos(a) * 12, Math.sin(a) * 12, 0); gg.rotation.z = -R.pr.rot.rotation.z; });
  R.pr.buses.forEach((b, i) => { if (o.buses) put(b, PRX - 30 + i * 12 + (o.busX || 0), 0, 2 + (i % 2) * 3.5 - 1.5, 0, 1); else hide(b); });
}

// ---- çay bahçesi (z=TEAZ, x=0) ----
function buildTea(E) {
  const { T } = E, g = E.group(null, [0, 0, TEAZ]); R.tea = g;
  const slope = E.mat("#4a6a3a");
  for (let k = 0; k < 6; k++) { const s = E.box(60, 0.6, 8, slope, [0, k * 2.2, -k * 7], { parent: g }); s.castShadow = false; }
  for (let k = 0; k < 6; k++) for (let i = 0; i < 26; i++) { const m = E.sphere(0.9, E.mat(k % 2 ? "#3f8a3a" : "#4a9a3f"), [-24 + i * 1.9 + (k % 2) * 0.9, k * 2.2 + 0.95, -k * 7 + 1.6], { parent: g, seg: 8, scale: [1.3, 0.75, 1.1] }); m.castShadow = false; }
  for (let i = 0; i < 12; i++) E.cone(3 + hsh(i, 1) * 3, 10 + hsh(i, 2) * 8, E.flat("#2e5a3a"), [-40 + i * 7, 12, -60 - hsh(i, 3) * 20], { parent: g, seg: 6 }).castShadow = false;
  for (let i = 0; i < 6; i++) E.cone(30, 34 + hsh(i, 4) * 14, E.flat("#3a5a5a"), [-90 + i * 36, 0, -110], { parent: g, seg: 7 }).castShadow = false;
  R.tea.house = E.group(g, [10, 4.4, -12]); E.box(5, 3, 4, E.mat("#e8e0d0"), [0, 0, 0], { parent: R.tea.house }); E.box(5.6, 0.4, 4.6, E.mat("#8a3a2a"), [0, 3, 0], { parent: R.tea.house });
}

// ---- Avrupa haritası (lon/lat, stilize) ----
const EUBOX = [4, 37, 46, 63];
const EU_SEAS = [
  // Kuzey Denizi
  [[4, 51.4], [4.6, 52.8], [5.2, 53.4], [7, 53.7], [8.4, 53.6], [8.8, 54.6], [8.2, 55.6], [8.1, 56.8], [9.8, 57.6], [10.6, 57.7], [10.4, 56.6], [11, 56.2], [12.6, 56], [12.8, 55.4], [12.4, 56.6], [11.6, 57.8], [11.2, 59.2], [10.4, 59.4], [9.5, 58.9], [8, 58.1], [6.2, 58.3], [5.2, 59.2], [5, 61], [4, 61]],
  // Baltık + Botni
  [[10.6, 54.4], [12, 54.2], [14, 54], [16, 54.4], [18.4, 54.8], [19.8, 54.4], [21.1, 55.3], [21, 56.6], [21.6, 57.5], [22.6, 57.6], [23.5, 57], [24.4, 57.4], [24.2, 58.4], [23.5, 59.2], [25, 59.5], [27, 59.5], [28.5, 59.8], [30.2, 59.9], [29, 60.2], [27, 60.5], [25, 60.2], [23, 59.9], [22, 60.3], [21.4, 61.2], [21.5, 62.6], [22.3, 63.2], [23.5, 63.8], [24.8, 64.9], [25.4, 65.5], [24.2, 65.8], [22.3, 65.7], [21.4, 64.9], [20.8, 64.1], [19.4, 63.5], [18.4, 62.8], [17.4, 62.2], [17.3, 61.1], [17.4, 60.6], [18.6, 60.2], [18.9, 59.6], [18.2, 59.2], [17, 58.7], [16.6, 57.6], [16.4, 56.6], [15.8, 56.1], [14.4, 56], [13.2, 55.4], [12.5, 55.6], [12.3, 54.9], [11, 54.6]],
  // Karadeniz
  [[28, 41.6], [29.1, 41.2], [30.6, 41.15], [32, 41.55], [33.6, 42], [35.2, 41.72], [36.4, 41.25], [38, 40.98], [40.3, 40.95], [41.5, 41.52], [41.7, 42.6], [40.6, 43.3], [39.2, 44.1], [38, 44.4], [37.2, 45], [36.6, 45.3], [35.4, 45], [34, 44.4], [33.4, 44.6], [32.6, 45.4], [31.2, 46.5], [30.2, 46.2], [29.7, 45.4], [28.8, 44.6], [28.5, 43.6], [27.9, 42.7]],
  // Akdeniz + Adriyatik + Ege
  [[4, 37], [4, 43.4], [6.5, 43.1], [8.2, 43.9], [10.2, 44], [10.6, 43], [11.2, 42.4], [12.4, 41.6], [13.6, 41.2], [15, 40.2], [15.7, 39.9], [16.1, 38.9], [15.7, 38.1], [16.2, 38], [17.1, 39], [18.5, 40.1], [17.8, 40.7], [16.2, 41.4], [15.2, 42], [13.6, 43.6], [12.3, 44.6], [12.4, 45.5], [13.7, 45.7], [14.5, 45.3], [15.3, 44.3], [16.4, 43.4], [18.5, 42.5], [19.4, 41.8], [19.4, 40.4], [20.1, 39.5], [21, 38.4], [21.6, 37.3], [22.5, 36.6], [23.2, 36.6], [23, 37.6], [24, 38.1], [23.2, 38.6], [22.7, 40.4], [23.7, 40.2], [24.2, 40.9], [26, 40.85], [26.2, 40.3], [26.6, 40.2], [26.15, 39.5], [26.8, 38.75], [26.3, 38.25], [27.25, 37.45], [27.8, 36.6], [29.1, 36.65], [30.6, 36.6], [31, 36.85], [32.8, 36.05], [34.6, 36.8], [36, 36.6], [36, 35], [46, 35], [46, 37]],
];
const EU_UK = [[4, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.5, 55.6], [-2, 57], [-1.8, 57.6], [4, 58]];
const EU_CITY = { cernobil: [30.1, 51.39], kiev: [30.52, 50.45], forsmark: [18.17, 60.4], stokholm: [18.07, 59.33], istanbul: [28.98, 41.01], rize: [40.52, 41.02], trabzon: [39.72, 41.0], edirne: [26.56, 41.68], moskova: [37.62, 55.75], ankara: [32.86, 39.93] };
function drawEurope(g, w, h, o = {}) {
  const P = mapProj(EUBOX, w, h);
  g.fillStyle = o.land || "#2a3350"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(120,140,190,.12)"; g.lineWidth = 2;
  for (let lo = Math.ceil(EUBOX[0]); lo <= EUBOX[2]; lo += 2) { const [x] = P(lo, 0); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let la = Math.ceil(EUBOX[1]); la <= EUBOX[3]; la += 2) { const [, y] = P(0, la); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (const s of EU_SEAS) { g.fillStyle = o.sea || "#0d1630"; polyPath(g, P, s); g.fill(); g.strokeStyle = o.coast || "#5a6890"; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = o.land || "#2a3350"; polyPath(g, P, EU_UK); g.fill(); g.strokeStyle = o.coast || "#5a6890"; g.stroke();
  // Türkiye vurgusu
  if (o.tr) { g.fillStyle = o.tr; polyPath(g, P, TR_OUT); g.fill(); g.fillStyle = o.sea || "#0d1630"; polyPath(g, P, TR_MARMARA); g.fill(); }
  return P;
}
// radyasyon bulutu (yarı saydam yeşilimsi lekeler) — pts boyunca p oranında yayılır
function plume(g, P, pts, p, o = {}) {
  if (p <= 0.001) return; const xy = pts.map(([lo, la]) => P(lo, la)); const L = []; let tot = 0;
  for (let i = 1; i < xy.length; i++) { const d = Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]); L.push(d); tot += d; }
  const n = 46, r = rnd(o.seed || 5); g.save();
  for (let k = 0; k < n; k++) {
    const u = (k / n) * Math.min(1, p); let d = u * tot, i = 1; while (i < xy.length - 1 && d > L[i - 1]) { d -= L[i - 1]; i++; }
    const t = Math.min(1, d / L[i - 1]), x = xy[i - 1][0] + (xy[i][0] - xy[i - 1][0]) * t, y = xy[i - 1][1] + (xy[i][1] - xy[i - 1][1]) * t;
    const rr = (o.r || 40) * (0.6 + r() * 0.8) * (0.6 + u), gr = g.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, o.col || "rgba(150,255,140,.32)"); gr.addColorStop(1, "rgba(150,255,140,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x + (r() - 0.5) * rr, y + (r() - 0.5) * rr, rr, 0, 7); g.fill();
  }
  g.restore();
}
// radyasyon uyarı işareti (2D)
const trefoil = (cx, cy, r, a = 1, col = "#ffd24a") => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(cx * k, cy * k);
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.fill(); g.fillStyle = "#14161c";
  for (let i = 0; i < 3; i++) { const a0 = -Math.PI / 2 + i * (Math.PI * 2 / 3) - Math.PI / 6; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 0.82 * k, a0, a0 + Math.PI / 3); g.closePath(); g.fill(); }
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, r * 0.22 * k, 0, 7); g.fill(); g.fillStyle = "#14161c"; g.beginPath(); g.arc(0, 0, r * 0.15 * k, 0, 7); g.fill(); g.restore();
};
// dozimetre sayacı (2D köşe)
const dosimeter = (f, val, a = 1, x = 1610, y = 200) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k);
  g.fillStyle = "#e8d8a0"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-150 * k, -90 * k, 300 * k, 180 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#14200e"; g.beginPath(); g.roundRect(-120 * k, -60 * k, 240 * k, 80 * k, 8 * k); g.fill();
  g.fillStyle = "#7aff6a"; g.font = FONT(900, 54 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(val, 0, -18 * k);
  g.fillStyle = INKC; g.font = FONT(800, 26 * k); g.fillText("DOZİMETRE", 0, 55 * k); g.restore();
};
const SEP = (txt, a) => line(txt, 120, "#ffffff", 58, a, { spacing: 4 });
// dış sahne: gece apartman cephesi
function aptTex(g, w, h, o) {
  const r = rnd(o.seed || 1), fh = h / o.floors, cw = w / o.cols;
  g.fillStyle = o.wall; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; g.fillRect(r() * w, r() * h, 20 + r() * 60, 10 + r() * 40); }
  for (let f = 0; f < o.floors; f++) {
    const y0 = h - (f + 1) * fh;
    g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, y0 + fh - 8, w, 8);
    for (let c = 0; c < o.cols; c++) {
      const x = c * cw + cw * 0.22, y = y0 + fh * 0.2, ww = cw * 0.56, wh = fh * 0.55;
      const lit = r() < (o.lit ?? 0.12);
      g.fillStyle = lit ? "#ffcf7a" : "#141b30"; g.fillRect(x, y, ww, wh);
      if (lit) { g.fillStyle = "rgba(255,220,150,.25)"; g.fillRect(x - 6, y - 6, ww + 12, wh + 12); }
      g.strokeStyle = "#0b0c16"; g.lineWidth = 5; g.strokeRect(x, y, ww, wh); g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + wh); g.stroke();
    }
  }
}
function apt(E, x, z, o) {
  const fl = 3, w = o.cols * 3, d = 9, h = o.floors * fl;
  const g = E.group(null, [x, 0, z]);
  const tex = canvasTex(E, 128 * o.cols, 128 * o.floors, (gg, ww, hh) => aptTex(gg, ww, hh, o));
  const side = E.flat(o.side || "#2e3346"), top = E.flat("#dfe7fa");
  E.box(w, h, d, [side, side, top, top, E.flat("#ffffff", { map: tex }), side], [0, 0, -d / 2], { parent: g });
  for (let f = 1; f < o.floors; f++) { E.box(w * 0.92, 0.14, 0.7, E.flat("#3c4156"), [0, f * fl, 0.35], { parent: g }); E.box(w * 0.92, 0.08, 0.7, E.flat("#cfd9f0"), [0, f * fl + 0.14, 0.35], { parent: g }); }
  E.box(w + 0.3, 0.5, d + 0.3, E.flat("#262a3a"), [0, h, -d / 2], { parent: g });
  E.box(w + 0.4, 0.35, d + 0.4, E.flat("#e4ebfa"), [0, h + 0.5, -d / 2], { parent: g }); // çatıda kar
  return g;
}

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

// ---------- CTA katmanı: scripts/cta_katmani.js GÜNCEL ctaKatmani, yatay (16:9) kadraja uyarlanmış ----------
// Zamanlama, rozet çizimi, pop, 2 kalp atışı, zil aynı. Fark: rozetler sağ altta (altyazının üstünde), büyük;
// Beğen ve Takip et aynı boyutta. İkisi aynı anda ekrandaysa Beğen üst yuvada, Takip et alt yuvada durur.
function ctaKatmani(f, E, g, w, h, BEGEN_KELIME = null, CTA_Y = 0.068) {
  const fps = E.fps || 30;
  const ws = E.words || [];
  if (!ws.length) return;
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
  const likeStart = Math.round(ws[Math.min(iLike, ws.length - 1)].e * fps) + 2;
  const likeEnd = likeStart + Math.round(3.4 * fps);
  const voiceEnd = Math.round(ws[ws.length - 1].e * fps);
  const followStart = voiceEnd - Math.round(1.8 * fps);
  const pop = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; return 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 6); };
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
    g.beginPath(); g.moveTo(0, 0.35);
    g.bezierCurveTo(-0.9, -0.25, -0.45, -0.95, 0, -0.45);
    g.bezierCurveTo(0.45, -0.95, 0.9, -0.25, 0, 0.35);
    g.fillStyle = col; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.restore();
  };
  const bell = (x, y, s, ang) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.beginPath(); g.moveTo(-0.5, 0.35); g.quadraticCurveTo(-0.45, -0.55, 0, -0.6);
    g.quadraticCurveTo(0.45, -0.55, 0.5, 0.35); g.closePath();
    g.fillStyle = "#ffd23f"; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.beginPath(); g.arc(0, 0.45, 0.13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.restore();
  };
  const label = (txt, x, y, size, col) => {
    g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
    g.lineWidth = size * 0.12; g.strokeStyle = "#1b1b1b"; g.strokeText(txt, x, y);
    g.fillStyle = col; g.fillText(txt, x, y);
  };
  // yatay yerleşim: iki rozet için ORTAK ölçüler (1080'lik karede ≈ 520×100 px)
  const k = h / 1080, ph = 100 * k, pw = 520 * k, cx = w - 60 * k - pw / 2;
  const iconX = -pw * 0.34, textX = -pw * 0.23, textSize = ph * 0.5;
  const yLow = 780 * k, yHigh = 660 * k;
  const bothOn = f >= followStart && f < likeEnd;
  // BEĞEN
  if (f >= likeStart && f < likeEnd) {
    const cy = bothOn ? yHigh : yLow;
    const t = (f - likeStart) / fps;
    const out = Math.max(0, (f - (likeEnd - 8)) / 8);
    const s = pop(t / 0.5) * (1 - out);
    if (s > 0.01) {
      g.save(); g.translate(cx, cy); g.scale(s, s);
      pill(0, 0, pw, ph, "#ffffff");
      const bump = (c) => Math.exp(-Math.pow((t - c) / 0.09, 2));
      const beat = 1 + 0.45 * bump(0.7) + 0.45 * bump(1.4) + 0.05 * Math.max(0, Math.sin(t * 6));
      heart(iconX, 0, ph * 0.5 * beat, "#e63946");
      label("Beğen", textX, ph * 0.04, textSize, "#1b1b1b");
      g.restore();
      [0.7, 1.4].forEach((c) => {
        for (let q = 0; q < 3; q++) {
          const tt = t - c - q * 0.12;
          if (tt > 0 && tt < 1.0) heart(cx + iconX + (q - 1) * pw * 0.07, cy - ph * 0.3 - tt * h * 0.09, ph * 0.28 * (1 - tt) * s, "#ff6b81");
        }
      });
    }
  }
  // TAKİP ET
  if (f >= followStart) {
    const t = (f - followStart) / fps;
    const s = pop(t / 0.5);
    g.save(); g.translate(cx, yLow); g.scale(s, s);
    pill(0, 0, pw, ph, "#e63946");
    bell(iconX, 0, ph * 0.5, Math.sin(t * 14) * 0.35 * Math.exp(-t * 1.5));
    label("Takip et", textX, ph * 0.04, textSize, "#ffffff");
    g.restore();
  }
}
