// 17 Ağustos 1999 belgeseli — BÖLÜM 6/10: Yerin altında ne oldu? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Türkiye haritası, Kuzey Anadolu Fayı (Karlıova → Saros). İki blok yan yana kayar; sürtünme, yay gibi gerilme
// (fayı kesen yollar bükülür), bir anda boşalma (yollar kayar). 1939 → 1999 depremleri batıya ilerler; 1999 ≈145 km.
// Son: batı ucu Marmara'nın altında, büyük soru işareti, üstünde İstanbul ışıkları.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.5, captions: false };

const PLAN = [[0, "map"], [15, "naf"], [18, "slide"], [27, "friction"], [31, "strain"], [38, "quake"], [41, "seq0"], [45, "seq"], [65, "y1999"], [75, "rupture"], [89, "stop"], [93, "istanbul"]];
const TX = -60, MX = 60, DX = -150, DY = 7.6;
let R = {};
// Kuzey Anadolu Fayı depremleri (yaklaşık kırılma aralıkları, boylam)
const QUAKES = [[1939, 37.9, 39.9, "ERZİNCAN"], [1942, 36.3, 37.3, ""], [1943, 33.6, 35.9, ""], [1944, 32.2, 33.8, ""], [1957, 31.0, 31.9, ""], [1967, 30.3, 31.2, ""], [1999, 29.2, 30.9, "GÖLCÜK"]];
const TB = [25.3, 34.4, 45.3, 43.1], MB = [26.3, 39.85, 31.7, 41.5];
function nafAt(lon) { for (let i = 0; i < NAF.length - 1; i++) { const [a, b] = [NAF[i], NAF[i + 1]]; if ((lon <= a[0] && lon >= b[0])) { const t = (a[0] - lon) / (a[0] - b[0]); return [lon, a[1] + (b[1] - a[1]) * t]; } } return lon > NAF[0][0] ? NAF[0] : NAF[NAF.length - 1]; }
function nafPath(g, P, lonE, lonW) { const pts = [nafAt(lonE), ...NAF.filter(([lo]) => lo < lonE && lo > lonW), nafAt(lonW)]; g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); }
// st: {draw 0..1 (doğudan batıya çizim), lit: [0..1 x7], label, cur}
function trMap(g, w, h, st) {
  const P = drawTurkeyBase(g, w, h, TB, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 3 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 30); g.textAlign = "center"; g.fillText("KARADENİZ", ...P(34.5, 42.6)); g.fillText("AKDENİZ", ...P(31.5, 35.3));
  // fay: soluk tam hat + doğudan batıya çizilen parlak hat
  g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = "rgba(255,90,70,.28)"; g.lineWidth = 6; nafPath(g, P, 41.0, 26.6); g.stroke();
  if (st.draw > 0) { const lw = 41.0 - (41.0 - 26.6) * st.draw; g.strokeStyle = "#ff5a46"; g.lineWidth = 9; nafPath(g, P, 41.0, lw); g.stroke(); }
  // deprem halkaları (dizi)
  QUAKES.forEach(([yr, w0, e0], i) => {
    const a = st.lit ? st.lit[i] : 0; if (a <= 0.01) return;
    g.save(); g.globalAlpha = a; g.strokeStyle = i === 6 ? ACC : "#ffb08a"; g.lineWidth = i === st.cur ? 20 : 14; nafPath(g, P, e0, w0); g.stroke();
    const [mx, my] = P((w0 + e0) / 2, nafAt((w0 + e0) / 2)[1]); const up = i % 2 === 0;
    g.font = FONT(900, i === 6 ? 54 : 44); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 9; g.strokeStyle = INKC; const ty = i === 6 ? my - 100 : my + (up ? -52 : 56);
    g.strokeText(String(yr), mx, ty); g.fillStyle = i === 6 ? ACC : "#ffffff"; g.fillText(String(yr), mx, ty);
    g.restore();
  });
  if (st.arrow > 0.01) { // batıya ilerleyen ok
    g.save(); g.globalAlpha = st.arrow; const [x0, y0] = P(40.5, 41.95), [x1, y1] = P(29.5 + (1 - st.arrow) * 6, 41.95); g.strokeStyle = "#ffffff"; g.fillStyle = "#ffffff"; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + 30, y1); g.stroke(); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + 36, y1 - 20); g.lineTo(x1 + 36, y1 + 20); g.closePath(); g.fill();
    g.font = FONT(900, 36); g.textAlign = "center"; g.fillText("DOĞUDAN BATIYA", (x0 + x1) / 2, y0 - 34); g.restore();
  }
  mapDot(g, P, 41.0, 39.3, "KARLIOVA", { col: "#ffd27a", r: 11, size: 40, a: st.ends ?? 0, align: "right", dy: 40 });
  mapDot(g, P, 26.6, 40.55, "SAROS", { col: "#ffd27a", r: 11, size: 40, a: st.ends ?? 0, dy: 44 });
  if (st.name) { g.save(); g.globalAlpha = st.name; const [x, y] = P(34.0, 41.35); g.font = FONT(900, 46); g.textAlign = "center"; g.lineWidth = 10; g.strokeStyle = INKC; g.lineJoin = "round"; g.strokeText("KUZEY ANADOLU FAYI", x, y); g.fillStyle = "#ff8a74"; g.fillText("KUZEY ANADOLU FAYI", x, y); g.restore(); }
  if (st.km) { g.save(); g.globalAlpha = st.km; const [x, y] = P(35.0, 38.9); g.font = FONT(900, 52); g.textAlign = "center"; g.lineWidth = 10; g.strokeStyle = INKC; g.strokeText("≈ 1.200 KM", x, y); g.fillStyle = "#ffffff"; g.fillText("≈ 1.200 KM", x, y); g.restore(); }
  if (st.count) { g.save(); g.globalAlpha = st.count[1]; g.font = FONT(900, 64); g.textAlign = "left"; g.lineWidth = 12; g.strokeStyle = INKC; const [x, y] = P(36.2, 37.6); g.strokeText(st.count[0] + ". DEPREM", x, y); g.fillStyle = ACC; g.fillText(st.count[0] + ". DEPREM", x, y); g.restore(); }
}
// Marmara yakın plan: 1999 kırığı (≈145 km), batı ucu, İstanbul ışıkları, soru işareti
function mmMap(g, w, h, st) {
  const P = drawTurkeyBase(g, w, h, MB, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 5 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 36); g.textAlign = "center"; g.fillText("MARMARA DENİZİ", ...P(28.2, 40.62));
  g.lineCap = "round"; g.lineJoin = "round";
  // Marmara altındaki kırılmamış parça (kesikli)
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = "rgba(255,90,70,.75)"; g.lineWidth = 8; nafPath(g, P, 29.2, 27.0); g.stroke(); g.restore();
  // 1999 kırığı
  g.strokeStyle = ACC; g.lineWidth = 16; nafPath(g, P, 30.9, 29.2 + (1 - st.rup) * 1.7); if (st.rup > 0.01) g.stroke();
  if (st.km > 0.01) { g.save(); g.globalAlpha = st.km; const [x0, y0] = P(30.9, 40.95), [x1] = P(29.2, 40.95); g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.moveTo(x0, y0 - 18); g.lineTo(x0, y0 + 18); g.moveTo(x1, y0 - 18); g.lineTo(x1, y0 + 18); g.stroke(); g.font = FONT(900, 56); g.textAlign = "center"; g.lineWidth = 10; g.strokeStyle = INKC; g.strokeText("≈ 145 KM", (x0 + x1) / 2, y0 - 44); g.fillStyle = "#ffffff"; g.fillText("≈ 145 KM", (x0 + x1) / 2, y0 - 44); g.restore(); }
  // İstanbul ışıkları
  const r = rnd(41);
  for (let i = 0; i < 260; i++) { const a = r() * 7, d = Math.sqrt(r()); const [x, y] = P(28.95 + Math.cos(a) * d * 0.45, 41.08 + Math.sin(a) * d * 0.14); g.fillStyle = `rgba(255,200,110,${0.2 * st.city})`; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = `rgba(255,230,170,${st.city})`; g.fillRect(x - 2.5, y - 2.5, 5, 5); }
  mapDot(g, P, 28.95, 41.08, "İSTANBUL", { col: "#ffd27a", r: 0.1, size: 50, a: st.city, dy: -70 });
  mapDot(g, P, 29.82, 40.69, "GÖLCÜK", { col: "#ffb08a", r: 12, size: 40, a: 1, dy: 44 });
  if (st.q > 0.01) { const [x, y] = P(28.3, 40.78); g.save(); g.globalAlpha = st.q; g.font = FONT(900, 220); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 18; g.strokeStyle = INKC; g.lineJoin = "round"; g.strokeText("?", x, y - 10); g.fillStyle = ACC; g.fillText("?", x, y - 10); g.restore(); }
}

export async function build(E) {
  await loadPhrases(E);
  const { T } = E;
  E.ground(T.dirt("#2a2a30"), 600, 0.25, [0, -0.03, 0]);
  R.tm = canvasTex(E, 2048, 1152, (g, w, h) => trMap(g, w, h, { draw: 0 }));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.tm, fog: false }), [TX, 2.5, 0], { noShadow: true });
  R.mm = canvasTex(E, 2048, 1152, (g, w, h) => mmMap(g, w, h, { rup: 0, km: 0, city: 0.4, q: 0 }));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mm, fog: false }), [MX, 2.5, 0], { noShadow: true });

  // ===== blok dioraması (x=DX, y=DY): fay x ekseni boyunca =====
  R.dio = E.group(null, [0, DY, 0]);
  const rk = (seed) => canvasTex(E, 1024, 512, (g, w, h) => { const bands = ["#6a5038", "#8a6a48", "#a08860", "#7a7268", "#5e5a5a", "#4a4650"]; bands.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, (i * h) / 6, w, h / 6 + 2); }); const r = rnd(seed); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.1})`; g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 8, 2 + r() * 4, r() * 3, 0, 7); g.fill(); } });
  const r1 = E.flat("#ffffff", { map: rk(3) }), r2 = E.flat("#ffffff", { map: rk(9) }), top = E.flat("#4e5e44"), dark = E.flat("#2a2630");
  R.blkN = E.group(R.dio, [DX, 0, -2.52]); R.blkS = E.group(R.dio, [DX, 0, 2.52]);
  E.box(14, 6, 5, [r1, r2, top, dark, r1, r2], [0, -6, 0], { parent: R.blkN });
  E.box(14, 6, 5, [r2, r1, top, dark, r2, r1], [0, -6, 0], { parent: R.blkS });
  // fayı kesen iki yol (her karede bükülür)
  R.roads = [];
  for (let k = 0; k < 2; k++) { const segs = []; for (let i = 0; i < 24; i++) segs.push(E.box(0.42, 0.04, 1, E.flat("#d8d0bc"), [0, 0, 0], { parent: R.dio, center: true, noShadow: true })); R.roads.push(segs); }
  R.trees = [];
  for (let i = 0; i < 10; i++) { const s = i < 5 ? -1 : 1; R.trees.push(E.cone(0.35, 1.0, E.mat("#3f6a3a"), [DX - 5.5 + (i % 5) * 2.7, 0, s * (3.6 + (i % 2) * 0.6)], { parent: R.dio, seg: 7 })); }
  const arrow = () => { const g = E.group(R.dio); E.box(3.2, 0.35, 0.5, E.flat(ACC), [0, 0, 0], { parent: g, center: true }); const c = E.cone(0.6, 1.1, E.flat(ACC), [0, 0, 0], { parent: g, seg: 4 }); c.rotation.z = -Math.PI / 2; c.position.set(2.1, 0, 0); return g; };
  R.arN = arrow(); R.arS = arrow(); R.arS.rotation.y = Math.PI;
  R.glow = E.plane(14.2, 0.22, E.flat("#ff5a3a", { transparent: true, opacity: 0 }), [DX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0], noink: true, noShadow: true, parent: R.dio });
  E.plane(80, 40, E.flat("#141018"), [DX, -2, -30], { noShadow: true, parent: R.dio });
  E.plane(80, 80, E.flat("#141018"), [DX, -6.4, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true, parent: R.dio });
}

// yollar: s = birikmiş gerilim (0..1), r = boşalma (0..1). Kuzey yaka +x, güney yaka -x.
function layRoads(s, r) {
  const D = 1.4;
  R.roads.forEach((segs, k) => {
    const x0 = DX + (k ? 3.2 : -3.2), pts = [];
    for (let i = 0; i <= 24; i++) {
      const z = -5 + (10 * i) / 24, side = z < 0 ? 1 : -1, far = Math.min(1, Math.abs(z) / 5);
      const bent = D * s * Math.pow(far, 0.8), snapped = D * s; // gerilme: uzak uç kaymış, fay yakını kilitli; boşalınca tümü kayar
      pts.push([x0 + side * (bent * (1 - r) + snapped * r), z]);
    }
    segs.forEach((m, i) => { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; const mz = (az + bz) / 2; if (Math.abs(mz) < 0.12) { m.visible = false; return; } m.visible = true; m.position.set((ax + bx) / 2, 0.03, mz); const len = Math.hypot(bx - ax, bz - az); m.scale.set(1, 1, len); m.rotation.set(0, Math.atan2(bx - ax, bz - az), 0); });
  });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f);
  let cam, light = "day", overlay = null, focusPt = [TX, 2.5, 0];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const n = sh.name, t = f / 30;
  const mapCam = (x, y, z, x1, y1, z1, a = sh.f0, b = sh.f1) => E.camAt(f, [{ f: a, pos: [x, y, z], look: [x, y, 0], fov: 40 }, { f: b, pos: [x1, y1, z1], look: [x1, y1, 0], fov: 40 }], { creep: 0.01 });

  if (n === "map" || n === "naf" || n === "seq0" || n === "seq" || n === "y1999") {
    const st = { draw: n === "map" ? sm(span(f, WF(E, 2) - 4, WF(E, 4) + 20)) : 1, ends: n === "map" ? ap(2) : 1, km: n === "map" ? ap(8) : n === "naf" ? 1 - span(f, sh.f0, sh.f0 + 10) : 0, name: n === "map" ? 0 : n === "naf" ? ap(15) : n === "seq0" ? 0 : 0 };
    if (n === "seq" || n === "y1999") {
      // 1939'dan başlayıp 60 yılda batıya: halkalar sırayla yanar
      const a0 = WF(E, 50), a1 = WF(E, 64);
      st.lit = QUAKES.map((q, i) => i < 6 ? sm(span(f, a0 + (i * (a1 - a0)) / 5.5 - 6, a0 + (i * (a1 - a0)) / 5.5 + 6)) : ap(65, 12));
      st.cur = n === "y1999" ? 6 : Math.min(5, Math.floor(((f - a0) / (a1 - a0)) * 5.5));
      st.arrow = n === "seq" ? sm(span(f, WF(E, 59) - 3, WF(E, 64))) : 1 - span(f, sh.f0, sh.f0 + 15);
      if (n === "y1999") st.count = [7, ap(73)];
    }
    redraw(R.tm, f, (g, w, h) => trMap(g, w, h, st));
    cam = n === "map" ? mapCam(TX, 2.5, 6.0, TX + 0.1, 2.45, 5.5) : n === "naf" ? mapCam(TX + 0.1, 2.45, 5.5, TX + 0.2, 2.6, 4.6) : n === "y1999" ? mapCam(TX + 0.1, 2.5, 5.6, TX - 1.2, 2.85, 3.8) : mapCam(TX, 2.5, 6.0, TX - 0.1, 2.5, 5.7);
    overlay = all(vign(0.35), n === "seq0" ? chip("ASIL ŞAŞIRTICI OLAN", 960, 140, 54, "#0b0c16", ACC, sm(span(f, sh.f0 + 4, sh.f0 + 14))) : null);
  } else if (n === "rupture" || n === "stop" || n === "istanbul") {
    const st = { rup: n === "rupture" ? sm(span(f, WF(E, 78) - 4, WF(E, 88) + 6)) : 1, km: n === "rupture" ? ap(81) : 1 - span(f, sh.f0, sh.f0 + 12), city: n === "istanbul" ? 0.45 + 0.55 * ap(97) : 0.45, q: n === "rupture" ? 0 : ap(90, 12) };
    redraw(R.mm, f, (g, w, h) => mmMap(g, w, h, st));
    cam = n === "rupture" ? mapCam(MX + 0.9, 2.5, 4.6, MX + 0.6, 2.55, 4.2) : n === "stop" ? mapCam(MX + 0.2, 2.6, 4.4, MX - 0.4, 2.75, 3.9) : mapCam(MX - 0.4, 2.75, 3.9, MX - 0.3, 2.82, 3.65, sh.f0, END);
    focusPt = [MX, 2.5, 0];
    overlay = all(vign(0.4), tint("#0a1440", n === "istanbul" ? 0.1 * ap(97) : 0));
  } else {
    // ===== blok dioraması =====
    const sStart = WF(E, 27), sEnd = WF(E, 36), rupF = WF(E, 36);
    const s = n === "slide" ? 0 : n === "friction" ? 0.3 * sm(span(f, sStart, WF(E, 31))) : 0.3 + 0.7 * sm(span(f, WF(E, 31), sEnd));
    const r = sm(span(f, rupF, rupF + 6));
    layRoads(Math.min(1, s), n === "slide" || n === "friction" ? 0 : r);
    const jit = n === "slide" ? 0 : n === "friction" ? 0.012 : f < rupF ? 0.02 + 0.03 * s : 0.12 * Math.max(0, 1 - (f - rupF) / 45);
    const nz = (k, q) => Math.sin(f * k + q);
    R.blkN.position.set(DX + nz(2.3, 1) * jit, nz(3.1, 2) * jit * 0.4, -2.52); R.blkS.position.set(DX - nz(2.7, 3) * jit, nz(2.9, 4) * jit * 0.4, 2.52);
    const slideP = n === "slide" ? sm(span(f, sh.f0 + 10, sh.f1)) : 1;
    R.arN.visible = R.arS.visible = n !== "quake" || f < rupF + 20;
    const push = n === "slide" ? slideP * 1.6 : 1.6 + 0.12 * Math.sin(f / 3);
    R.arN.position.set(DX - 2 + push, 0.7, -2.6); R.arS.position.set(DX + 2 - push, 0.7, 2.6);
    R.glow.material.opacity = n === "quake" ? 0.85 * Math.max(0, 1 - (f - rupF) / 60) : n === "strain" ? 0.15 + 0.4 * s : 0.1;
    cam = n === "slide" ? E.camAt(f, [{ f: sh.f0, pos: [DX + 4, 9, 13], look: [DX, 0, 0], fov: 44 }, { f: sh.f1, pos: [DX + 2, 8, 11], look: [DX, 0, 0], fov: 44 }], { creep: 0.01 })
      : n === "friction" ? E.camAt(f, [{ f: sh.f0, pos: [DX + 8, 5.6, 8.6], look: [DX + 0.5, -0.4, 0], fov: 42 }, { f: sh.f1, pos: [DX + 6.6, 4.9, 7.4], look: [DX + 0.3, -0.4, 0], fov: 42 }], { creep: 0.01 })
      : E.camAt(f, [{ f: sh.f0, pos: [DX + 1, 11.5, 9.5], look: [DX, 0, 0], fov: 46 }, { f: sh.f1, pos: [DX + 0.5, 10.5, 8.5], look: [DX, 0, 0], fov: 46 }], { creep: 0.01 });
    if (n === "quake" || (n === "strain" && f >= rupF)) cam = shakeCam(cam, f, Math.max(0, 1 - (f - rupF) / 50) * 2.2);
    cam.pos[1] += DY; cam.look[1] += DY;
    focusPt = [DX, DY, 0];
    const flash = (n === "strain" || n === "quake") ? Math.max(0, 1 - Math.abs(f - rupF - 2) / 5) * 0.5 : 0;
    overlay = all(vign(0.45), tint("#ffffff", flash),
      n === "slide" ? chip("İKİ YAKA · ZIT YÖNLER", 960, 130, 50, "#0b0c16", ACC, sm(span(f, sh.f0 + 6, sh.f0 + 18))) : null,
      n === "friction" ? chip("SÜRTÜNME TUTUYOR", 960, 130, 50, "#ffffff", RED, ap(28)) : null,
      n === "strain" ? chip(f < rupF ? "GERİLİM BİRİKİR" : "BİR ANDA BOŞALIR", 960, 130, 50, "#0b0c16", f < rupF ? ACC : "#ffffff", ap(31)) : null,
      n === "quake" ? line("DEPREM", 200, "#ffffff", 150, ap(39, 6), { sc: 1 + 0.1 * (1 - ap(39, 6)) }) : null);
  }
  return finish(f, E, { cam, light, actors: [], focusPt, overlay });
}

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
