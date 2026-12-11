// 6 Şubat 2023 belgeseli — BÖLÜM 5/9: Asrın felaketi (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Şafak, toz bulutu, uzaktan silüetler (yüz yok, enkaz ayrıntısı yok) → haritaya her yönden akan ışıklar (kamyon) ve uçak simgeleri →
// karla kapanmış yol → rakamlar siyah zeminde tek tek, sessizce ('Kaynak: İçişleri Bakanlığı / AFAD') → Hatay → sınırın öbür yanı, Suriye.
// CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.6, captions: false };

const PLAN = [[0, "dawn"], [4, "helpmap"], [14, "road"], [25, "nums"], [69, "hatay"], [73, "syria"]];
const MAPX = -80, RDX = 80; // harita, kapanan yol
let R = {};

const TBOX = [25.3, 34.4, 45.3, 43.1];
// yardım haritası: pT kamyon ışıkları (yurt içi), pP uçaklar (yurt dışı)
const SRC = [[29.0, 41.0], [32.85, 39.93], [27.14, 38.42], [30.7, 36.9], [39.7, 41.0], [35.3, 37.0], [41.3, 39.9], [26.6, 41.7], [34.0, 41.6], [43.0, 38.5], [28.4, 37.2], [36.3, 41.2]];
const SE = [37.4, 37.4];
function helpTex(g, w, h, pT, pP, f) {
  const P = drawTurkeyBase(g, w, h, TBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("KARADENİZ", ...P(34.5, 42.6)); g.fillText("AKDENİZ", ...P(31.5, 35.3));
  const [tx, ty] = P(...SE), u = w / (TBOX[2] - TBOX[0]);
  g.fillStyle = "rgba(255,120,80,.18)"; g.beginPath(); g.ellipse(tx, ty, u * 2.4, u * 1.4, -0.3, 0, 7); g.fill();
  // akan ışıklar
  SRC.forEach(([lo, la], i) => {
    const [sx, sy] = P(lo, la);
    for (let q = 0; q < 6; q++) {
      const t = ((f / 90 + q / 6 + i * 0.13) % 1); if (t > pT * 1.2) continue;
      const x = sx + (tx - sx) * t, y = sy + (ty - sy) * t; g.globalAlpha = Math.min(1, pT * 1.5) * (0.4 + 0.6 * Math.sin(t * Math.PI));
      g.fillStyle = "rgba(255,220,140,.35)"; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.fillStyle = "#ffe8b0"; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    }
    g.globalAlpha = Math.min(1, pT * 2) * 0.35; g.strokeStyle = "#ffd27a"; g.setLineDash([6, 14]); g.lineWidth = 3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(tx, ty); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  });
  // yurt dışından uçaklar (harita kenarlarından)
  const PL = [[-0.05, 0.1], [-0.05, 0.55], [0.15, -0.05], [0.6, -0.05], [1.05, 0.2], [1.05, 0.7], [0.45, 1.05], [0.9, -0.05], [-0.05, 0.85]];
  PL.forEach(([fx, fy], i) => {
    const t = clamp01(pP * 1.3 - i * 0.04); if (t <= 0) return; const e = 1 - Math.pow(1 - Math.min(1, t), 2);
    const sx = fx * w, sy = fy * h, x = sx + (tx - sx) * e * 0.92, y = sy + (ty - sy) * e * 0.92, an = Math.atan2(ty - sy, tx - sx);
    g.save(); g.globalAlpha = Math.min(1, t * 3); g.strokeStyle = "rgba(170,220,255,.5)"; g.lineWidth = 3; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(sx, sy); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
    g.translate(x, y); g.rotate(an); plane(g, 30); g.restore();
  });
  mapDot(g, P, ...SE, "", { col: "#ff8a6a", r: 14 });
}
function plane(g, s) { // basit uçak simgesi (+x yönüne)
  g.fillStyle = "#e8f2ff"; g.strokeStyle = INKC; g.lineWidth = 3; g.beginPath();
  g.moveTo(s, 0); g.lineTo(s * 0.4, -s * 0.12); g.lineTo(-s * 0.05, -s * 0.75); g.lineTo(-s * 0.25, -s * 0.75); g.lineTo(-s * 0.05, -s * 0.12); g.lineTo(-s * 0.7, -s * 0.12); g.lineTo(-s * 0.9, -s * 0.4); g.lineTo(-s, -s * 0.4);
  g.lineTo(-s * 0.85, 0); g.lineTo(-s, s * 0.4); g.lineTo(-s * 0.9, s * 0.4); g.lineTo(-s * 0.7, s * 0.12); g.lineTo(-s * 0.05, s * 0.12); g.lineTo(-s * 0.25, s * 0.75); g.lineTo(-s * 0.05, s * 0.75); g.lineTo(s * 0.4, s * 0.12); g.closePath(); g.fill(); g.stroke();
}
// güneydoğu + Suriye haritası. hat: Hatay vurgusu, syr: sınır ötesi vurgusu
const SYBOX = [34.2, 34.6, 41.6, 38.75];
function seTex(g, w, h, hat, syr) {
  const P = drawTurkeyBase(g, w, h, SYBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4, other: "#232a40" });
  // sınır (kesikli)
  const BORDER = [[36.6, 36.2], [36.7, 36.83], [37.4, 36.65], [38.3, 36.85], [39.2, 36.67], [40.2, 37.1], [41.3, 37.08]];
  g.save(); g.strokeStyle = "#9aa4c0"; g.lineWidth = 4; g.setLineDash([16, 10]); polyPath(g, P, BORDER, false); g.stroke(); g.setLineDash([]); g.restore();
  partialLine(g, P, R1, 1, { col: "rgba(255,110,80,.6)", lw: 8 }); partialLine(g, P, R2, 1, { col: "rgba(255,110,80,.6)", lw: 8 });
  g.fillStyle = "#6a7698"; g.font = FONT(800, 40); g.textAlign = "center"; g.fillText("TÜRKİYE", ...P(38.6, 38.3)); g.fillText("AKDENİZ", ...P(35.0, 35.4));
  if (syr > 0.01) {
    g.save(); g.globalAlpha = syr; g.fillStyle = "rgba(255,170,110,.16)"; g.beginPath(); g.moveTo(...P(36.6, 36.2)); BORDER.forEach(([lo, la]) => g.lineTo(...P(lo, la))); g.lineTo(...P(41.3, 34.6)); g.lineTo(...P(35.9, 34.6)); g.lineTo(...P(35.9, 35.9)); g.closePath(); g.fill();
    const r = rnd(8); for (let i = 0; i < 70; i++) { const [x, y] = P(36.1 + r() * 2.6, 35.2 + r() * 1.5); g.fillStyle = "rgba(255,200,120,.5)"; g.fillRect(x - 2, y - 2, 4, 4); }
    g.font = FONT(900, 60); g.textAlign = "center"; g.lineWidth = 10; g.lineJoin = "round"; g.strokeStyle = INKC; const [sx, sy] = P(37.6, 35.65); g.strokeText("SURİYE", sx, sy); g.fillStyle = "#ffcfa8"; g.fillText("SURİYE", sx, sy); g.restore();
  } else { g.fillStyle = "#6a7698"; g.font = FONT(800, 40); g.fillText("SURİYE", ...P(37.6, 35.65)); }
  mapDot(g, P, 36.16, 36.2, "HATAY", { col: hat > 0.5 ? "#ff8a6a" : "#ffd27a", r: 12 + 8 * hat, size: 44 + 16 * hat, align: "right" });
  if (hat > 0.01) { const [hx, hy] = P(36.16, 36.2); g.save(); g.globalAlpha = hat; g.strokeStyle = "#ffcf5a"; g.lineWidth = 6; g.beginPath(); g.arc(hx, hy, 60, 0, 7); g.stroke(); g.restore(); }
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.sand("#e6e8ee"), 600, 0.25, [0, -0.03, 0]);
  const r = rnd(5);
  // şafak: uzak şehir silüeti (düz siluet blokları, ayrıntı yok), toz katmanı
  for (let i = 0; i < 22; i++) { const x = -60 + i * 5.6 + r() * 2, hh = 4 + r() * 12; E.box(4 + r() * 2, hh, 4, E.flat(["#5a5660", "#625e68", "#56525c"][i % 3]), [x, 0, -40 - r() * 8]); }
  for (let i = 0; i < 6; i++) { const m = E.plane(160, 6 + i * 2, E.flat("#d8b898", { transparent: true, opacity: 0.05, fog: false }), [0, 2 + i * 2.2, -30 - i * 3], { noink: true, noShadow: true }); }
  for (let i = 0; i < 8; i++) { const Rr = 22 + r() * 12, H = 30 + r() * 20, x = -150 + i * 42, z = -120 - r() * 20; E.cone(Rr, H, E.flat("#8a8aa4"), [x, -2, z], { seg: 7 }).castShadow = false; E.cone(Rr * 0.32 + 0.3, H * 0.32, E.flat("#f0f2fa"), [x, -2 + H * 0.68, z], { seg: 7 }).castShadow = false; }
  ["a1", "a2", "a3", "a4", "a5"].forEach((id, i) => E.actor(id, { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: i % 2 ? "long" : "short", seed: 80 + i }));
  // kapanan yol (x=RDX): dağ geçidi, kar yığınları, kuyrukta kamyonlar
  E.box(8, 0.05, 200, M("#9aa2b0"), [RDX, 0, -40]);
  for (let i = 0; i < 40; i++) { const side = i % 2 ? 1 : -1; E.sphere(1.5 + r() * 1.2, M("#f2f5fb"), [RDX + side * (4.5 + r() * 2), 0.2, 20 - i * 4], { seg: 10 }).scale.y = 0.6; }
  for (let i = 0; i < 14; i++) { const z = -20 - i * 9; E.cone(14 + r() * 6, 24 + r() * 10, M("#7a8098"), [RDX + (i % 2 ? 24 : -24) + r() * 4, -1, z], { seg: 7 }); }
  // yolu kesen kar seddi
  E.sphere(4, M("#f4f6fb"), [RDX, 0, -36], { seg: 16 }).scale.set(1.4, 0.5, 0.6);
  R.trucks = [];
  for (let i = 0; i < 5; i++) {
    const g = E.group(null, [RDX - 1.4 + (i % 2) * 0.2, 0, -28 + i * 9]);
    E.box(2.4, 2.4, 5, M(["#d8d4c8", "#c84a3a", "#e8a33c", "#3a6ab0", "#d8d4c8"][i]), [0, 0.6, 0.8], { parent: g });
    E.box(2.3, 1.9, 1.8, M("#3a4a6a"), [0, 0.6, -2.6], { parent: g });
    E.box(2.0, 0.6, 0.05, M("#9fd0f0"), [0, 1.8, -3.52], { parent: g });
    E.box(2.5, 0.25, 6.8, M("#f4f6fb"), [0, 3.0, 0.2], { parent: g });
    for (const sx of [-0.8, 0.8]) E.sphere(0.16, E.flat("#fff4c8"), [sx, 1.0, -3.55], { parent: g, seg: 8 });
    for (const [a, b] of [[-1.15, -2.4], [1.15, -2.4], [-1.15, 2], [1.15, 2]]) E.cyl(0.5, 0.5, 0.35, M("#22252c"), [a, 0.5, b], { parent: g, center: true, rot: [0, 0, Math.PI / 2] });
    R.trucks.push(g);
  }
  // haritalar
  R.helpTex = canvasTex(E, 1600, 900, (g, w, h) => helpTex(g, w, h, 0, 0, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.helpTex, fog: false }), [MAPX, 2.5, 60], { noShadow: true });
  R.seTex = canvasTex(E, 1600, 900, (g, w, h) => seTex(g, w, h, 0, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.seTex, fog: false }), [MAPX - 20, 2.5, 60], { noShadow: true });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "day", overlay = null, focusPt = null;
  switch (sh.name) {
    case "dawn": {
      cam = E.camAt(f, [{ f: 0, pos: [0, 3.2, 26], look: [0, 4, -40], fov: 44 }, { f: sh.f1, pos: [3, 3.6, 22], look: [1, 4.5, -40], fov: 44 }], { creep: 0.03 });
      light = ["golden", "day", 0.25];
      [[-6, 4], [-4.6, 5.2], [-2.8, 3.6], [3.5, 2.5], [5, 3.4]].forEach(([x, z], i) => A.push(silhouette("a" + (i + 1), [x, 0, z], { arms: i === 3 ? "point" : "hang", legs: "stand", tilt: Math.sin(f / 30 + i) }, { tint: "#3a3440" })));
      overlay = all(tint("#ffb880", 0.12), vign(0.5), line("6 ŞUBAT · ŞAFAK", 120, "#ffffff", 60, sm(span(f, 2, 16)), { spacing: 6 }));
      break;
    }
    case "helpmap": {
      const pT = sm(span(f, sh.f0, WF(E, 8) + 10)), pP = sm(span(f, WF(E, 9) - 4, WF(E, 13) + 10));
      redraw(R.helpTex, f, (g, w, h) => helpTex(g, w, h, pT, pP, f));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX, 2.5, 60 + 5.9], look: [MAPX, 2.5, 60], fov: 40 }, { f: sh.f1, pos: [MAPX + 0.9, 2.3, 60 + 4.6], look: [MAPX + 0.9, 2.3, 60], fov: 40 }], { creep: 0.02 });
      overlay = all(vign(0.35), chip("GÖNÜLLÜLER", 330, 130, 52, "#0b0c16", ACC, sm(span(f, WF(E, 8) - 4, WF(E, 8) + 8))), chip("ONLARCA ÜLKEDEN EKİP", 1500, 130, 52, "#0b0c16", "#bfe0ff", pP));
      break;
    }
    case "road": {
      R.trucks.forEach((t, i) => { t.position.y = 0; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [RDX + 3, 3.4, 26], look: [RDX - 1, 1.5, -30], fov: 46 }, { f: sh.f1, pos: [RDX + 2.5, 3.0, 19], look: [RDX - 1, 1.6, -34], fov: 46 }], { creep: 0.02 });
      overlay = all(tint("#9ab0d8", 0.18), vign(0.45), snow(f, 1.0, 260, 31, 1.2), chip("YOLLAR KAPALI", 1560, 130, 52, "#0b0c16", "#e8ecf6", sm(span(f, WF(E, 16) - 3, WF(E, 16) + 8))));
      break;
    }
    case "nums": {
      // siyah zemin, rakamlar tek tek ve sessizce
      cam = { pos: [0, 3, 30], look: [0, 3, 0], fov: 40 };
      const a = (wi) => sm(span(f, WF(E, wi) - 4, WF(E, wi) + 10));
      overlay = all(tint("#000000", 1), line("RESMİ RAKAMLAR", 80, "#8a93ad", 44, sm(span(f, sh.f0 + 2, sh.f0 + 16)), { stroke: false, spacing: 8 }), numLine("53.537", "kişi hayatını kaybetti", 190, a(28)), numLine("107.213", "kişi yaralandı", 365, a(38)), numLine("38.901", "bina deprem gününde yıkıldı", 540, a(49)),
        numLine("YÜZ BİNLERCE", "konut yıkıldı ya da ağır hasar aldı", 715, a(66), true), note("Kaynak: İçişleri Bakanlığı / AFAD", sm(span(f, sh.f0 + 10, sh.f0 + 30)), "bl"));
      return finish(f, E, { cam, light, actors: A, focusPt, overlay });
    }
    case "hatay":
    case "syria": {
      const hat = sm(span(f, SHOT_F.hatay, SHOT_F.hatay + 14)), syr = sm(span(f, WF(E, 76) - 4, WF(E, 76) + 10));
      redraw(R.seTex, Math.round(hat * 30) * 100 + Math.round(syr * 30), (g, w, h) => seTex(g, w, h, hat, syr));
      const X = MAPX - 20;
      cam = E.camAt(f, [{ f: SHOT_F.hatay, pos: [X - 1.0, 2.0, 60 + 4.4], look: [X - 1.0, 2.0, 60], fov: 40 }, { f: SHOT_F.syria, pos: [X - 0.8, 2.1, 60 + 4.6], look: [X - 0.8, 2.1, 60], fov: 40 }, { f: END, pos: [X - 0.2, 2.45, 60 + 5.5], look: [X - 0.2, 2.45, 60], fov: 40 }], { creep: 0.02 });
      overlay = all(vign(0.35), chip("EN AĞIR KAYIP", 1560, 130, 52, "#0b0c16", ACC, hat * (1 - syr)), chip("BİNLERCE KAYIP", 1560, 130, 52, "#0b0c16", "#ffcfa8", syr));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}
// siyah zeminde rakam satırı: büyük rakam + küçük açıklama
const numLine = (num, txt, y, a, small) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a; g.textBaseline = "middle";
  g.font = FONT(900, (small ? 92 : 130) * k); g.textAlign = "right"; g.fillStyle = "#ffffff"; g.fillText(num, 930 * k, y * k);
  g.font = FONT(700, 50 * k); g.textAlign = "left"; g.fillStyle = "#a8b0c8"; g.fillText(txt, 980 * k, y * k + 8 * k); g.restore();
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
