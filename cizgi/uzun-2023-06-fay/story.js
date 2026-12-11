// 6 Şubat 2023 belgeseli — BÖLÜM 6/9: Yerin altında ne oldu? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// 1999'un fay bölümüyle aynı harita dili: Kuzey Anadolu Fayı soluk → Doğu Anadolu Fayı parlak kırmızı. Arap Levhası okları kuzeye,
// Anadolu batıya kayar. Fay parçaları sırayla kırılır; 290 km ve 130 km etiketli iki çizgi. Zeytinlik duvarı fay boyunca 6,5 m kayar.
// Son: Gölcük + Düzce çizgileri ile 2023 çizgileri yan yana (2023 daha uzun). CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 0.95, captions: false };

const PLAN = [[0, "naf"], [10, "naf2", -3.6], [10, "eaf"], [17, "plates"], [24, "anatolia"], [32, "len"], [46, "segs"], [58, "rup2"], [75, "offset"], [83, "compare"]];
const TX = -60, SX = 60, OX = 0; // Türkiye haritası, güneydoğu haritası, zeytinlik dioraması
const TB = [25.3, 34.4, 45.3, 43.1];
let R = {};

// fay çizgisi boyunca yay uzunluğu oranı p'ye kadar çiz
function trMap(g, w, h, st) {
  const P = drawTurkeyBase(g, w, h, TB, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 3 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 30); g.textAlign = "center"; g.fillText("KARADENİZ", ...P(34.5, 42.6)); g.fillText("AKDENİZ", ...P(31.5, 35.3));
  // Kuzey Anadolu Fayı (soluk)
  partialLine(g, P, NAF, 1, { col: `rgba(255,110,90,${0.25 + 0.35 * (st.naf || 0)})`, lw: 7 });
  if (st.nafLab > 0.01) { g.save(); g.globalAlpha = st.nafLab; const [x, y] = P(33.6, 41.45); g.font = FONT(900, 42); g.textAlign = "center"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("KUZEY ANADOLU FAYI · 1999", x, y); g.fillStyle = "#e8b0a4"; g.fillText("KUZEY ANADOLU FAYI · 1999", x, y); g.restore(); }
  // Doğu Anadolu Fayı (parlak, kuzeydoğudan güneybatıya çizilir)
  partialLine(g, P, EAF, st.eaf || 0, { col: "#ff3a1a", lw: 11, glow: "rgba(255,70,40,.9)", blur: 24 });
  if (st.eafLab > 0.01) { g.save(); g.globalAlpha = st.eafLab; const [x, y] = P(41.0, 37.75); g.font = FONT(900, 48); g.textAlign = "center"; g.lineWidth = 10; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("DOĞU ANADOLU FAYI", x, y); g.fillStyle = "#ff8a6a"; g.fillText("DOĞU ANADOLU FAYI", x, y); g.restore(); }
  // Arap Levhası: güneyden kuzeye oklar
  if (st.arab > 0.01) {
    g.save(); g.globalAlpha = Math.min(1, st.arab * 1.5);
    [[37.2, 0], [39.6, 1], [42.0, 2]].forEach(([lo, i]) => { const d = st.arab * 0.7 + 0.08 * Math.sin(st.t / 8 + i); const [x0, y0] = P(lo, 34.9 + d), [x1, y1] = P(lo, 36.3 + d); bigArrow(g, x0, y0, x1, y1, "#ffcf5a"); });
    const [lx, ly] = P(39.6, 35.0); g.font = FONT(900, 44); g.textAlign = "center"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("ARAP LEVHASI", lx, ly); g.fillStyle = ACC; g.fillText("ARAP LEVHASI", lx, ly); g.restore();
  }
  // Anadolu batıya
  if (st.ana > 0.01) {
    g.save(); g.globalAlpha = Math.min(1, st.ana * 1.5); const d = st.ana * 1.4;
    const [x0, y0] = P(35.5 - d, 39.0), [x1, y1] = P(31.0 - d, 39.0); bigArrow(g, x0, y0, x1, y1, "#8fd0ff", 1.3);
    g.font = FONT(900, 48); g.textAlign = "center"; g.lineWidth = 10; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("ANADOLU → BATIYA", (x0 + x1) / 2, y0 - 70); g.fillStyle = "#bfe6ff"; g.fillText("ANADOLU → BATIYA", (x0 + x1) / 2, y0 - 70); g.restore();
  }
  if (st.km > 0.01) { g.save(); g.globalAlpha = st.km; const [x, y] = P(36.6, 38.75); g.font = FONT(900, 60); g.textAlign = "center"; g.lineWidth = 12; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("≈ 550 KM", x, y); g.fillStyle = "#ffffff"; g.fillText("≈ 550 KM", x, y); g.restore(); }
}
function bigArrow(g, x0, y0, x1, y1, col, s = 1) {
  const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  g.save(); g.translate(x0, y0); g.rotate(an); g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6; g.lineJoin = "round";
  g.beginPath(); g.moveTo(0, -16 * s); g.lineTo(L - 50 * s, -16 * s); g.lineTo(L - 50 * s, -40 * s); g.lineTo(L, 0); g.lineTo(L - 50 * s, 40 * s); g.lineTo(L - 50 * s, 16 * s); g.lineTo(0, 16 * s); g.closePath(); g.fill(); g.stroke(); g.restore();
}
// güneydoğu: parçalar sırayla kırılır, iki kırık (290 / 130 km)
const SEGS = [[0, 3], [3, 6], [6, 9], [9, 13]]; // EAF/R1 üzerindeki parça aralıkları (R1 indeksleri)
function seMap(g, w, h, st) {
  const P = drawTurkeyBase(g, w, h, SEBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4, other: "#1a2136" });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("AKDENİZ", ...P(35.0, 36.05)); g.fillText("SURİYE", ...P(38.6, 36.1));
  partialLine(g, P, EAF, 1, { col: "rgba(255,110,90,.35)", lw: 6 });
  // parçalar
  const parts = [R1.slice(0, 3), R1.slice(2, 5), R1.slice(4, 7), R1.slice(6)];
  parts.forEach((pts, i) => { const a = st.seg[i] || 0; if (a <= 0.01) return; partialLine(g, P, pts, 1, { col: `rgba(255,58,26,${a})`, lw: 12 + 6 * (st.flash[i] || 0), glow: "rgba(255,80,40,.9)", blur: 24 }); });
  if (st.r2 > 0.01) partialLine(g, P, R2, st.r2, { col: "#ffb02a", lw: 12, glow: "rgba(255,170,40,.9)", blur: 24 });
  const lab = (txt, lo, la, a, col) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a; const [x, y] = P(lo, la); g.font = FONT(900, 58); g.textAlign = "center"; g.lineWidth = 11; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); g.restore(); };
  lab("≈ 290 KM", 35.6, 37.5, st.l1, "#ff9a7a"); lab("≈ 130 KM", 37.3, 38.75, st.l2, "#ffd08a");
  lab("PARÇA PARÇA", 39.5, 36.6, st.pp, "#ffffff");
  mapDot(g, P, ...R1_EPI, "", { col: "#ff6a4a", r: 12 }); mapDot(g, P, ...R2_EPI, "", { col: "#ffcf5a", r: 12, a: st.r2 > 0 ? 1 : 0 });
}
// zeytinlik: fay boyunca kayma
function soilTex(g, w, h) { g.fillStyle = "#a88a62"; g.fillRect(0, 0, w, h); const r = rnd(2); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "80,60,40" : "200,180,140"},${0.1 + r() * 0.15})`; g.beginPath(); g.arc(r() * w, r() * h, 1 + r() * 4, 0, 7); g.fill(); } }

export async function build(E) {
  await loadPhrases(E);
  const { T } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.dirt("#2a2a30"), 600, 0.25, [0, -0.03, 0]);
  R.tm = canvasTex(E, 2048, 1152, (g, w, h) => trMap(g, w, h, {}));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.tm, fog: false }), [TX, 2.5, 60], { noShadow: true });
  R.sm = canvasTex(E, 2048, 1152, (g, w, h) => seMap(g, w, h, { seg: [], flash: [] }));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.sm, fog: false }), [SX, 2.5, 60], { noShadow: true });
  // ===== zeytinlik dioraması (x=OX): fay x ekseni boyunca (z=0); güney yaka +x yönünde kayar =====
  const st = canvasTex(E, 512, 512, soilTex); st.wrapS = st.wrapT = E.THREE.RepeatWrapping; st.repeat.set(6, 3);
  R.north = E.group(null, [OX, 0, 0]); R.south = E.group(null, [OX, 0, 0]);
  E.box(60, 0.4, 20, M("#ffffff", { map: st }), [0, -0.4, -10.05], { parent: R.north });
  E.box(60, 0.4, 20, M("#ffffff", { map: st }), [0, -0.4, 10.05], { parent: R.south });
  E.box(60, 0.5, 0.3, E.flat("#3a2a20"), [0, -0.5, 0], { noShadow: true });
  const r = rnd(4);
  const olive = (parent, x, z) => { E.cyl(0.14, 0.2, 1.0, M("#6a5a44"), [x, 0, z], { parent, seg: 8 }); for (let i = 0; i < 3; i++) E.sphere(0.6 + r() * 0.25, M(["#7a8a5a", "#6e7e50", "#86966a"][i]), [x + (r() - 0.5) * 0.6, 1.3 + r() * 0.4, z + (r() - 0.5) * 0.6], { parent, seg: 10 }); };
  for (let i = -6; i <= 6; i++) for (let j = 1; j <= 4; j++) { olive(R.north, i * 3.2, -j * 3.2); olive(R.south, i * 3.2, j * 3.2); }
  // fayı dik kesen taş duvar + yol çizgisi
  for (const [grp, s] of [[R.north, -1], [R.south, 1]]) {
    for (let k = 0; k < 18; k++) E.box(0.7, 0.55 + r() * 0.15, 0.55, M(["#b8b0a0", "#a8a090", "#c4bcac"][k % 3]), [1.6, 0, s * (0.35 + k * 0.55)], { parent: grp });
    E.box(1.2, 0.03, 10, E.flat("#d8ccb0"), [-1.6, 0, s * 5.05], { parent: grp, noShadow: true });
  }
  E.plane(400, 200, E.flat("#3a4a5a"), [OX, 20, -80], { noShadow: true });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), n = sh.name;
  let cam, light = "day", overlay = null, focusPt = [TX, 2.5, 60];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const mapCam = (X, x, y, z, x1, y1, z1, a = sh.f0, b = sh.f1) => E.camAt(f, [{ f: a, pos: [X + x, y, 60 + z], look: [X + x, y, 60], fov: 40 }, { f: b, pos: [X + x1, y1, 60 + z1], look: [X + x1, y1, 60], fov: 40 }], { creep: 0.01 });

  if (["naf", "naf2", "eaf", "plates", "anatolia", "len"].includes(n)) {
    const order = ["naf", "eaf", "plates", "anatolia", "len"], k = n === "naf2" ? 0 : order.indexOf(n);
    const st = { t: f, naf: n === "naf" ? ap(6) : n === "naf2" ? 1 : 0.3, nafLab: n === "naf" ? ap(6) : n === "naf2" ? 1 - span(f, sh.f1 - 12, sh.f1) : 0, eaf: k >= 1 ? (n === "eaf" ? sm(span(f, WF(E, 14) - 6, WF(E, 16) + 20)) : 1) : 0, eafLab: k === 1 ? ap(14) : k === 4 ? ap(32) : 0,
      arab: n === "plates" ? sm(span(f, WF(E, 19) - 3, WF(E, 23) + 10)) : n === "anatolia" ? 1 : 0, ana: n === "anatolia" ? sm(span(f, WF(E, 24) - 3, WF(E, 31) + 10)) : 0, km: n === "len" ? ap(40) : 0 };
    redraw(R.tm, f, (g, w, h) => trMap(g, w, h, st));
    cam = n === "naf" ? mapCam(TX, 0, 2.5, 5.9, -0.6, 3.0, 4.6) : n === "naf2" ? mapCam(TX, -2.0, 3.55, 2.8, 1.9, 3.05, 2.8) : n === "eaf" ? mapCam(TX, 0.2, 2.6, 5.8, 1.4, 1.9, 3.9) : n === "len" ? mapCam(TX, 1.2, 2.3, 4.6, 1.3, 2.2, 4.1) : mapCam(TX, 0.4, 2.2, 5.7, 0.2, 2.3, 5.5);
    overlay = all(vign(0.35));
  } else if (n === "segs" || n === "rup2") {
    const a0 = WF(E, 50), a1 = WF(E, 57);
    const seg = [0, 1, 2, 3].map((i) => n === "rup2" ? 1 : sm(span(f, a0 + i * (a1 - a0) / 4 - 3, a0 + i * (a1 - a0) / 4 + 6)));
    const flash = [0, 1, 2, 3].map((i) => n === "rup2" ? 0 : Math.max(0, 1 - Math.abs(f - (a0 + i * (a1 - a0) / 4)) / 10));
    const st = { seg, flash, r2: n === "rup2" ? sm(span(f, WF(E, 68) - 4, WF(E, 71) + 10)) : 0, l1: n === "rup2" ? ap(65) : 0, l2: n === "rup2" ? ap(69) : 0, pp: n === "segs" ? ap(53) * (1 - span(f, sh.f1 - 8, sh.f1)) : 0 };
    redraw(R.sm, f, (g, w, h) => seMap(g, w, h, st));
    cam = n === "segs" ? mapCam(SX, 0.1, 2.5, 5.6, 0.1, 2.5, 5.2) : mapCam(SX, 0.1, 2.5, 5.2, 0.0, 2.6, 5.7);
    focusPt = [SX, 2.5, 60];
    overlay = all(vign(0.35), note("Kaynak: AFAD arazi raporu", n === "rup2" ? sm(span(f, sh.f0, sh.f0 + 15)) : 0, "bl"));
  } else if (n === "offset") {
    const k = WF(E, 82), p = sm(span(f, k - 18, k + 8));
    const jit = f > k - 18 && f < k + 12 ? 0.08 : 0;
    R.south.position.set(OX + 6.5 * p + Math.sin(f * 2.1) * jit, 0, 0); R.north.position.set(OX + Math.sin(f * 2.7) * jit, 0, 0);
    cam = E.camAt(f, [{ f: sh.f0, pos: [OX + 4, 15, 15], look: [OX + 2.2, 0, 0], fov: 46 }, { f: sh.f1, pos: [OX + 5, 12.5, 13], look: [OX + 3, 0, 0], fov: 46 }], { creep: 0.01 });
    focusPt = [OX + 2, 0, 0];
    overlay = all(vign(0.4), measure(p, ap(80)));
  } else {
    // karşılaştırma çubukları
    R.south.position.set(OX + 6.5, 0, 0);
    cam = E.camAt(f, [{ f: sh.f0, pos: [OX + 5, 12.5, 13], look: [OX + 3, 0, 0], fov: 46 }, { f: END, pos: [OX + 5, 13, 14], look: [OX + 3, 0, 0], fov: 46 }]);
    overlay = all(tint("#0b0d18", 0.82 * sm(span(f, sh.f0, sh.f0 + 12))), bars(f, sh.f0, WF(E, 93), WF(E, 97)));
  }
  return finish(f, E, { cam, light, actors: [], focusPt, overlay });
}
// 6,5 m ölçü oku (ekranda duvarın iki ucu arasında)
const measure = (p, a) => (g, w, h) => {
  if (a <= 0.01 && p <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.max(a, p);
  g.font = FONT(900, 96 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 14 * k; g.strokeStyle = INKC; g.strokeText("6,5 M'YE KADAR", 960 * k, 160 * k); g.fillStyle = ACC; g.fillText("6,5 M'YE KADAR", 960 * k, 160 * k);
  g.restore();
};
// 1999 (Gölcük + Düzce) ve 2023 (290 + 130 km) çubukları — oranlar yaklaşık
const bars = (f, f0, kG, kD) => (g, w, h) => {
  const k = h / 1080, x0 = 420 * k, unit = 2.6 * k; g.save();
  const row = (y, segs, title, a) => {
    if (a <= 0.01) return; g.globalAlpha = a;
    g.font = FONT(900, 52 * k); g.textAlign = "right"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText(title, x0 - 30 * k, y);
    let x = x0; segs.forEach(([len, col, lab, p]) => { const L = len * unit * p; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, y - 40 * k, Math.max(2, L), 80 * k, 12 * k); g.fill(); g.stroke(); if (p > 0.6) { g.font = FONT(900, 40 * k); g.textAlign = "center"; const fit = g.measureText(lab).width + 24 * k < L; g.fillStyle = fit ? INKC : "#e8b0a4"; g.fillText(lab, x + L / 2 + (fit ? 0 : 30 * k), fit ? y + 2 * k : y - 70 * k); } x += L + 10 * k; });
  };
  const pa = (a, b) => sm(span(f, a, b));
  row(380 * k, [[145, "#e8b0a4", "GÖLCÜK", pa(kG - 6, kG + 14)], [40, "#e8b0a4", "DÜZCE", pa(kD - 6, kD + 10)]], "1999", pa(f0, f0 + 10));
  row(620 * k, [[290, "#ff6a4a", "290 KM", pa(f0 + 20, f0 + 50)], [130, "#ffb02a", "130 KM", pa(f0 + 40, f0 + 70)]], "2023", pa(f0 + 14, f0 + 24));
  g.globalAlpha = pa(kD + 10, kD + 25); g.font = FONT(900, 60 * k); g.textAlign = "center"; g.fillStyle = ACC; g.fillText("2023 DAHA UZUN", 960 * k, 180 * k);
  g.restore();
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
