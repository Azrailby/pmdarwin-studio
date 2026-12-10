// 17 Ağustos 1999 belgeseli — BÖLÜM 8/10: İstanbul'u ne bekliyor? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Marmara'nın altındaki kırılmamış fay parçası (kesikli kırmızı), üstünde gece İstanbul ışıkları; yük okları birikir.
// Korku dili YOK: son cümlede binalar tek tek sağlam (yeşil) olur; "SORU: BİNALAR HAZIR MI?".
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.8, captions: false };

const PLAN = [[0, "lab"], [12, "load"], [21, "under"], [30, "skyline"], [35, "lab2"], [41, "ready"]];
const MX = 0, SKX = 120; // harita duvarı, şehir silüeti
const MB = [26.3, 39.85, 31.7, 41.5];
let R = {};
function nafAt(lon) { for (let i = 0; i < NAF.length - 1; i++) { const [a, b] = [NAF[i], NAF[i + 1]]; if (lon <= a[0] && lon >= b[0]) { const t = (a[0] - lon) / (a[0] - b[0]); return [lon, a[1] + (b[1] - a[1]) * t]; } } return lon > NAF[0][0] ? NAF[0] : NAF[NAF.length - 1]; }
function nafPath(g, P, lonE, lonW) { const pts = [nafAt(lonE), ...NAF.filter(([lo]) => lo < lonE && lo > lonW), nafAt(lonW)]; g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); }
function mmMap(g, w, h, st) {
  const P = drawTurkeyBase(g, w, h, MB, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 5 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 36); g.textAlign = "center"; g.fillText("MARMARA DENİZİ", ...P(28.2, 40.62));
  g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = ACC; g.lineWidth = 14; nafPath(g, P, 30.9, 29.2); g.stroke();
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = `rgba(255,80,60,${0.6 + 0.4 * st.seg})`; g.lineWidth = 10 + 4 * st.seg; nafPath(g, P, 29.2, 27.0); g.stroke(); g.restore();
  if (st.segLbl > 0.01) { g.save(); g.globalAlpha = st.segLbl; const [x, y] = P(28.1, 40.95); g.font = FONT(900, 40); g.textAlign = "center"; g.lineWidth = 9; g.strokeStyle = INKC; g.strokeText("KIRILMAMIŞ PARÇA", x, y); g.fillStyle = "#ff8a74"; g.fillText("KIRILMAMIŞ PARÇA", x, y); g.restore(); }
  // yük okları: 1999 kırığından batıya, kesikli parçaya doğru
  for (let i = 0; i < 3; i++) { const a = Math.min(1, Math.max(0, st.load * 3 - i)); if (a <= 0.01) continue; const lon = 29.9 - i * 0.28, [x, y] = P(lon, nafAt(lon)[1]), len = 120 * a; g.save(); g.globalAlpha = a; g.strokeStyle = "#ff9a5a"; g.fillStyle = "#ff9a5a"; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y - 46 - i * 6); g.lineTo(x - len, y - 46 - i * 6); g.stroke(); g.beginPath(); g.moveTo(x - len - 30, y - 46 - i * 6); g.lineTo(x - len + 4, y - 66 - i * 6); g.lineTo(x - len + 4, y - 26 - i * 6); g.closePath(); g.fill(); g.restore(); }
  if (st.load > 0.3) { g.save(); g.globalAlpha = sm((st.load - 0.3) * 2); const [x, y] = P(29.55, 40.55); g.font = FONT(900, 46); g.textAlign = "center"; g.lineWidth = 9; g.strokeStyle = INKC; g.strokeText("YÜK ARTTI", x, y); g.fillStyle = "#ffb08a"; g.fillText("YÜK ARTTI", x, y); g.restore(); }
  const r = rnd(41);
  for (let i = 0; i < 260; i++) { const a = r() * 7, d = Math.sqrt(r()); const [x, y] = P(28.95 + Math.cos(a) * d * 0.45, 41.08 + Math.sin(a) * d * 0.14); g.fillStyle = `rgba(255,200,110,${0.2 * st.city})`; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = `rgba(255,230,170,${st.city})`; g.fillRect(x - 2.5, y - 2.5, 5, 5); }
  mapDot(g, P, 28.95, 41.08, "İSTANBUL", { col: "#ffd27a", r: 0.1, size: 52, a: Math.max(0.6, st.city), dy: -70 });
  mapDot(g, P, 29.82, 40.69, "GÖLCÜK", { col: "#ffb08a", r: 12, size: 40, a: 1, dy: 44 });
  g.fillStyle = "#8a93ad"; g.font = FONT(800, 30); g.textAlign = "left"; g.fillText("— 1999 kırığı", 60, h - 120); g.fillStyle = "#ff8a74"; g.fillText("- - kırılmamış parça", 60, h - 76);
}
function facadeTex(g, w, h, seed) { g.fillStyle = "#262c44"; g.fillRect(0, 0, w, h); const r = rnd(seed); for (let y = 10; y < h - 10; y += 22) for (let x = 8; x < w - 8; x += 18) if (r() < 0.45) { g.fillStyle = r() < 0.8 ? "#ffd27a" : "#fff2d0"; g.fillRect(x, y, 8, 11); } }
function tickTex(g, w, h) { g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 8, 0, 7); g.fillStyle = "#3faa55"; g.fill(); g.lineWidth = 10; g.strokeStyle = INKC; g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 20; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(w * 0.27, h * 0.52); g.lineTo(w * 0.44, h * 0.68); g.lineTo(w * 0.74, h * 0.34); g.stroke(); }

export async function build(E) {
  await loadPhrases(E);
  const { S, T } = E;
  E.ground(T.planks("#3a3230"), 600, 0.3, [0, -0.03, 0]);
  // ===== harita duvarı + bilim insanları (x=MX) =====
  S.room({ x: MX, z: 0, w: 12, d: 8, h: 4.6, wall: T.wallpaper("#4a5068", "#444a60", "stripe"), floor: T.planks("#5a4a3e"), door: false, window: false, ceiling: true });
  S.hangLamp(MX, 4.4, 0.5, { col: "#3f5a8a", i: 5 });
  R.map = canvasTex(E, 2048, 1152, (g, w, h) => mmMap(g, w, h, { seg: 0, segLbl: 0, load: 0, city: 0.5 }));
  E.box(8.3, 4.8, 0.1, E.mat("#1d1a24"), [MX, 0.12, -3.95]);
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.map, fog: false }), [MX, 2.5, -3.88], { noShadow: true });
  S.table(MX + 3.2, -1.2, { w: 2.2, d: 1, col: "#5a4030" });
  E.box(0.9, 0.55, 0.06, E.flat("#1d2a3a"), [MX + 3.0, 0.95, -1.4]); // ekran
  for (let i = 0; i < 3; i++) E.actor("bil" + i, { skin: "#d8b090", shirt: ["#e8e8f0", "#c8d8e8", "#e0d8c8"][i], pants: "#3a3f52", hair: i === 1 ? "long" : "short", hairCol: "#2a1a10", seed: 80 + i });
  // ===== gece şehir silüeti (x=SKX) =====
  E.plane(220, 120, E.flat("#0e1838"), [SKX, 0.04, 10], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); // deniz
  E.plane(300, 120, E.flat("#0a1030", { fog: false }), [SKX, 40, -120], { noink: true, noShadow: true }); // gökyüzü perdesi
  const r = rnd(8); R.bld = [];
  for (let i = 0; i < 34; i++) {
    const row = i % 3, x = SKX - 46 + (i / 34) * 92 + r() * 2, z = -14 - row * 8, hgt = 4 + r() * 10 + (r() < 0.12 ? 14 : 0), w = 3 + r() * 3;
    const tex = canvasTex(E, 128, 256, (g, ww, hh) => facadeTex(g, ww, hh, 30 + i));
    const mat = E.flat("#ffffff", { map: tex });
    const b = E.box(w, hgt, 3, mat, [x, row * 2.2, z]); b.userData.mat = mat; b.userData.top = row * 2.2 + hgt; b.userData.order = (x - SKX + 50) / 100 + row * 0.03;
    const tk = E.plane(2.2, 2.2, E.flat("#ffffff", { map: canvasTex(E, 128, 128, tickTex), transparent: true }), [x, row * 2.2 + hgt + 1.8, z + 1.6], { noink: true, noShadow: true }); tk.material.alphaTest = 0.4; tk.visible = false;
    b.userData.tick = tk; R.bld.push(b);
  }
  for (let i = 0; i < 6; i++) { const m = E.sphere(9 + r() * 6, E.flat("#141a34"), [SKX - 60 + i * 24, -4, -40], { seg: 14 }); m.scale.y = 0.6; } // tepeler
  for (let i = 0; i < 2; i++) E.sphere(1.6, E.flat("#262c44"), [SKX - 20 + i * 34, 2.2 * 2 + 5, -30], { seg: 16 }); // kubbeler (genel)
  for (let i = 0; i < 120; i++) E.plane(0.2 + r() * 0.3, 1 + r() * 3, E.flat(r() < 0.6 ? "#ffcf7a" : "#c8d2ff", { transparent: true, opacity: 0.3 }), [SKX - 50 + r() * 100, 0.06, -8 + r() * 20], { rot: [-Math.PI / 2, 0, 0], noink: true, noShadow: true });
  E.sphere(3, E.flat("#f3efd8", { fog: false }), [SKX + 30, 50, -110], { seg: 16 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = [MX, 2.5, -3.9];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const n = sh.name, t = f / 30;
  const st = { seg: 0, segLbl: 0, load: 0, city: 0.5 };
  if (n !== "lab") { st.seg = 1; st.segLbl = n === "load" ? ap(15) : 1; st.load = n === "load" ? sm(span(f, WF(E, 17), WF(E, 20) + 15)) : 1; }
  if (n === "load") st.seg = ap(15);
  if (n === "under" || n === "lab2") st.city = n === "under" ? 0.5 + 0.5 * ap(27) : 1;
  redraw(R.map, JSON.stringify(st), (g, w, h) => mmMap(g, w, h, st));
  R.bld.forEach((b) => { b.userData.mat.color.set("#ffffff"); b.userData.tick.visible = false; });

  if (n === "lab" || n === "lab2") {
    const poses = [[MX - 2.6, 1.4, "point"], [MX - 0.6, 2.4, "hang"], [MX + 2.2, 1.6, "think"]];
    poses.forEach(([x, z, arms], i) => A.push(silhouette("bil" + i, [x, 0, z], { arms, legs: "stand", headTilt: 3 * Math.sin(t + i) }, { yaw: i === 0 ? 0.6 : 0 })));
    cam = n === "lab" ? E.camAt(f, [{ f: 0, pos: [MX + 1.5, 2.1, 9.5], look: [MX, 2.1, -3], fov: 46 }, { f: sh.f1, pos: [MX + 0.8, 2.0, 8.2], look: [MX - 0.2, 2.1, -3], fov: 46 }], { creep: 0.02 })
      : E.camAt(f, [{ f: sh.f0, pos: [MX - 1.5, 2.0, 8.5], look: [MX, 2.1, -3], fov: 46 }, { f: sh.f1, pos: [MX - 0.8, 2.0, 7.6], look: [MX, 2.2, -3], fov: 46 }], { creep: 0.02 });
    overlay = all(vign(0.45), n === "lab" ? chip("BİLİM İNSANLARI · UYARI", 960, 120, 48, "#0b0c16", ACC, ap(7)) : chip("AYNI CEVAP", 960, 120, 48, "#0b0c16", ACC, ap(38)));
  } else if (n === "load" || n === "under") {
    cam = n === "load" ? E.camAt(f, [{ f: sh.f0, pos: [MX + 0.2, 2.5, 2.2], look: [MX + 0.2, 2.5, -3.9], fov: 40 }, { f: sh.f1, pos: [MX - 0.2, 2.55, 1.6], look: [MX - 0.2, 2.55, -3.9], fov: 40 }], { creep: 0.01 })
      : E.camAt(f, [{ f: sh.f0, pos: [MX - 0.6, 2.8, 1.3], look: [MX - 0.6, 2.8, -3.9], fov: 40 }, { f: sh.f1, pos: [MX - 0.9, 3.0, 0.4], look: [MX - 0.9, 3.0, -3.9], fov: 40 }], { creep: 0.01 });
    overlay = all(vign(0.4));
  } else {
    // şehir silüeti (gece)
    light = "night";
    const rdy = n === "ready";
    if (rdy) {
      const a0 = WF(E, 45), a1 = Math.min(END - 20, WE(E, 49) + 10);
      R.bld.forEach((b) => { const p = sm(span(f, a0 + b.userData.order * (a1 - a0) - 4, a0 + b.userData.order * (a1 - a0) + 6)); if (p > 0) { b.userData.mat.color.set("#ffffff").lerp(new E.THREE.Color("#7fe89a"), p); b.userData.tick.visible = true; b.userData.tick.scale.setScalar(Math.max(0.01, p)); } });
    }
    cam = rdy ? E.camAt(f, [{ f: sh.f0, pos: [SKX - 6, 6, 34], look: [SKX, 8, -20], fov: 46 }, { f: END, pos: [SKX + 2, 7, 30], look: [SKX + 2, 9, -20], fov: 46 }], { creep: 0.03 })
      : E.camAt(f, [{ f: sh.f0, pos: [SKX + 10, 4, 30], look: [SKX + 4, 8, -20], fov: 44 }, { f: sh.f1, pos: [SKX + 4, 4.5, 28], look: [SKX, 8, -20], fov: 44 }], { creep: 0.03 });
    focusPt = [SKX, 4, -20];
    overlay = all(vign(0.45), n === "skyline" ? all(chip("GÜN ?", 760, 140, 60, "#ffffff", "rgba(8,10,20,.7)", ap(32)), chip("SAAT ?", 1160, 140, 60, "#ffffff", "rgba(8,10,20,.7)", ap(33))) : null,
      rdy ? chip("SORU: BİNALAR HAZIR MI?", 960, 140, 64, "#0b0c16", ACC, ap(46)) : null);
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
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
