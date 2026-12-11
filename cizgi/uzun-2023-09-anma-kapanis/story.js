// 6 Şubat 2023 belgeseli — BÖLÜM 9/9: Anma ve kapanış (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Siyah ekran, beyaz sade yazı, tek mum ışığı; müzik çok alçak. Harita: Kuzey Anadolu ve Doğu Anadolu fayları birlikte, '1999' ve '2023'.
// "İzlemediysen ekranda" → sağ üstte 1999 videosunun kapağına benzeyen küçük kart (siyah zemin, 03:02, '45 SANİYE').
// "Sen o gece neredeydin?" → karlı gece şehir, pencereler. Son iki cümlede Beğen + Takip et rozetleri (sağ alt, büyük); son kare kararma.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 3.6, captions: false };
const BEGEN_KELIME = 58, CTA_Y = 0.068; // "…takip et." (words.json indeksi)

const PLAN = [[0, "mourn"], [11, "faults"], [28, "dates", -9.2], [28, "card1999"], [42, "night"]];
const TX = -60, OUTX = 120;
const TB = [25.3, 34.4, 45.3, 43.1];
let R = {};

function faultMap(g, w, h, a99, a23, lab) {
  const P = drawTurkeyBase(g, w, h, TB, { land: "#1e2436", sea: "#0a0f20", coast: "#3e4868", coastW: 3 });
  partialLine(g, P, NAF, a99, { col: "#ffb08a", lw: 10, glow: "rgba(255,170,120,.8)", blur: 22 });
  partialLine(g, P, EAF, a23, { col: "#ff4a2a", lw: 11, glow: "rgba(255,80,40,.9)", blur: 24 });
  const L = (txt, lo, la, a, col) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a; const [x, y] = P(lo, la); g.font = FONT(900, 78); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); g.restore(); };
  L("1999", 30.2, 41.75, lab[0], "#ffd0b0"); L("2023", 39.6, 37.3, lab[1], "#ff8a6a");
}
function aptTex(g, w, h, o) {
  const r = rnd(o.seed || 1), fh = h / o.floors, cw = w / o.cols;
  g.fillStyle = o.wall; g.fillRect(0, 0, w, h);
  for (let f = 0; f < o.floors; f++) {
    const y0 = h - (f + 1) * fh; g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, y0 + fh - 8, w, 8);
    for (let c = 0; c < o.cols; c++) { const x = c * cw + cw * 0.22, y = y0 + fh * 0.2, ww = cw * 0.56, wh = fh * 0.55; const lit = r() < (o.lit ?? 0.3); g.fillStyle = lit ? "#ffcf7a" : "#141b30"; g.fillRect(x, y, ww, wh); if (lit) { g.fillStyle = "rgba(255,220,150,.25)"; g.fillRect(x - 6, y - 6, ww + 12, wh + 12); } g.strokeStyle = "#0b0c16"; g.lineWidth = 5; g.strokeRect(x, y, ww, wh); }
  }
}
function apt(E, x, z, o) {
  const fl = 3, w = o.cols * 3, d = 9, h = o.floors * fl, g = E.group(null, [x, 0, z]);
  const tex = canvasTex(E, 128 * o.cols, 128 * o.floors, (gg, ww, hh) => aptTex(gg, ww, hh, o));
  const side = E.flat("#2e3346"), top = E.flat("#dfe7fa");
  E.box(w, h, d, [side, side, top, top, E.flat("#ffffff", { map: tex }), side], [0, 0, -d / 2], { parent: g });
  E.box(w + 0.4, 0.35, d + 0.4, E.flat("#e4ebfa"), [0, h + 0.1, -d / 2], { parent: g });
  return g;
}

export async function build(E) {
  await loadPhrases(E);
  const { T } = E;
  E.ground(T.dirt("#1a1a22"), 600, 0.25, [0, -0.03, 0]);
  R.tm = canvasTex(E, 2048, 1152, (g, w, h) => faultMap(g, w, h, 0, 0, [0, 0]));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.tm, fog: false }), [TX, 2.5, 0], { noShadow: true });
  // karlı gece şehir (1. bölümün kapanışıyla aynı)
  E.plane(220, 160, E.flat("#aebbd8"), [OUTX, 0.01, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  const blocks = [[-16, -6, 6, 4], [-8, -7, 5, 3], [0, -6, 7, 4], [8.5, -7, 5, 3], [16, -6, 6, 4], [-24, -12, 8, 4], [24, -12, 7, 4], [-4, -22, 9, 4], [12, -24, 8, 4]];
  blocks.forEach(([x, z, fl, cols], i) => apt(E, OUTX + x, z, { floors: fl, cols, wall: ["#4a4c5a", "#464858", "#505060", "#44485a"][i % 4], seed: 91 + i, lit: 0.3 }));
  const r = rnd(9);
  for (let i = 0; i < 8; i++) { const Rr = 16 + r() * 10, H = 26 + r() * 18, x = OUTX - 110 + i * 32, z = -95 - r() * 20; E.cone(Rr, H, E.flat(["#2a3456", "#26304e", "#2e385c"][i % 3]), [x, -2, z], { seg: 7 }).castShadow = false; E.cone(Rr * 0.3 + 0.3, H * 0.3, E.flat("#c8d4f0"), [x, -2 + H * 0.7, z], { seg: 7 }).castShadow = false; }
  for (let i = 0; i < 90; i++) E.sphere(0.3, E.flat("#cfd8ff"), [OUTX - 200 + r() * 400, 45 + r() * 80, -220], { seg: 4 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), n = sh.name;
  let cam, light = "day", overlay = null, focusPt = [TX, 2.5, 0];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  if (n === "mourn") {
    cam = { pos: [TX, 2.5, 30], look: [TX, 2.5, 0], fov: 40 };
    overlay = all(tint("#000000", 1), candle(f, 960, 560, sm(span(f, 6, 30))), line("6 ŞUBAT 2023", 250, "#ffffff", 80, sm(span(f, 4, 20)), { stroke: false, spacing: 10, wt: 800 }),
      line("Saygıyla anıyoruz.", 820, "#c8cee0", 46, ap(9, 20), { stroke: false, wt: 700 }));
  } else if (n === "dates") {
    // sessiz anma arası: iki mum, iki tarih (1999 · 2023)
    cam = { pos: [TX, 2.5, 30], look: [TX, 2.5, 0], fov: 40 };
    const a1 = sm(span(f, sh.f0 + 6, sh.f0 + 36)), a2 = sm(span(f, sh.f0 + 75, sh.f0 + 105)), out = 1 - sm(span(f, sh.f1 - 14, sh.f1));
    overlay = all(tint("#000000", 1), (g, w, h) => { g.save(); g.globalAlpha = out; candle(f, 540, 600, a1)(g, w, h); candle(f + 17, 1380, 600, a2)(g, w, h); g.restore(); },
      line("17 AĞUSTOS 1999", 860, "#ffd0b0", 50, a1 * out, { stroke: false, spacing: 6, x: 540, wt: 800 }), line("6 ŞUBAT 2023", 860, "#ff9a7a", 50, a2 * out, { stroke: false, spacing: 6, x: 1380, wt: 800 }),
      line("UNUTMADIK", 200, "#ffffff", 64, sm(span(f, sh.f0 + 140, sh.f0 + 170)) * out, { stroke: false, spacing: 14, wt: 800 }));
  } else if (n === "faults" || n === "card1999") {
    const a99 = sm(span(f, WF(E, 18) - 6, WF(E, 22) + 10)), a23 = sm(span(f, WF(E, 24) - 6, WF(E, 27) + 10));
    const base = n === "faults" ? sm(span(f, sh.f0, sh.f0 + 20)) * 0.25 : 1;
    redraw(R.tm, Math.round(Math.max(a99, base) * 40) * 100 + Math.round(Math.max(a23, base) * 40), (g, w, h) => faultMap(g, w, h, Math.max(a99, base), Math.max(a23, base), [a99, a23]));
    cam = E.camAt(f, [{ f: SHOT_F.faults, pos: [TX + 0.8, 2.7, 4.6], look: [TX + 0.8, 2.7, 0], fov: 40 }, { f: SHOT_F.card1999, pos: [TX + 0.1, 2.5, 5.7], look: [TX + 0.1, 2.5, 0], fov: 40 }, { f: SHOT_F.night, pos: [TX - 0.2, 2.5, 5.9], look: [TX - 0.2, 2.5, 0], fov: 40 }], { creep: 0.01 });
    overlay = all(vign(0.45), chip("İKİ FAY · İKİ FELAKET", 960, 120, 56, "#0b0c16", ACC, ap(11) * (n === "faults" ? 1 : 1 - span(f, sh.f0, sh.f0 + 10))), n === "card1999" ? cover1999(f, sm(span(f, WF(E, 40) - 6, WF(E, 40) + 8))) : null);
  } else {
    const n0 = SHOT_F.night;
    cam = E.camAt(f, [{ f: n0, pos: [OUTX + 3, 6, 48], look: [OUTX, 10, -20], fov: 46 }, { f: END, pos: [OUTX - 1, 12, 40], look: [OUTX - 1, 16, -60], fov: 46 }], { creep: 0.02 });
    focusPt = [OUTX, 5, -6];
    const qa = sm(span(f, WF(E, 42) - 3, WF(E, 42) + 12)) * (1 - span(f, WF(E, 48) - 10, WF(E, 48)));
    overlay = all(tint("#0a1a44", 0.2), vign(0.5), snow(f, 0.8, 180, 11, 0.7), tint("#000000", 1 - sm(span(f, n0, n0 + 12))),
      line("SEN O GECE NEREDEYDİN?", 300, "#ffffff", 96, qa), chip("YORUMLARA YAZ", 960, 450, 56, "#0b0c16", ACC, ap(46) * (1 - span(f, WF(E, 48) - 10, WF(E, 48)))));
  }
  const ov = overlay;
  return finish(f, E, { cam, light, actors: [], focusPt, overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });
}
// tek mum
const candle = (f, cx, cy, a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, x = cx * k, y = cy * k; g.save(); g.globalAlpha = a;
  const fl = 1 + 0.06 * Math.sin(f / 3) + 0.04 * Math.sin(f / 1.7);
  const gl = g.createRadialGradient(x, y - 120 * k, 5, x, y - 120 * k, 260 * k); gl.addColorStop(0, "rgba(255,190,90,.35)"); gl.addColorStop(1, "rgba(255,190,90,0)"); g.fillStyle = gl; g.fillRect(x - 300 * k, y - 400 * k, 600 * k, 600 * k);
  g.fillStyle = "#efe6d4"; g.fillRect(x - 40 * k, y - 80 * k, 80 * k, 230 * k);
  g.strokeStyle = "#2a2430"; g.lineWidth = 4 * k; g.beginPath(); g.moveTo(x, y - 80 * k); g.lineTo(x, y - 100 * k); g.stroke();
  g.save(); g.translate(x, y - 105 * k); g.scale(fl, fl); g.fillStyle = "#ffcf5a"; g.beginPath(); g.moveTo(0, -70 * k); g.quadraticCurveTo(26 * k, -20 * k, 0, 6 * k); g.quadraticCurveTo(-26 * k, -20 * k, 0, -70 * k); g.fill();
  g.fillStyle = "#fff4d0"; g.beginPath(); g.moveTo(0, -40 * k); g.quadraticCurveTo(12 * k, -12 * k, 0, 2 * k); g.quadraticCurveTo(-12 * k, -12 * k, 0, -40 * k); g.fill(); g.restore();
  g.restore();
};
// 1999 videosunun kapağına benzeyen küçük kart (sağ üst)
const cover1999 = (f, a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, cw = 640 * k, ch = 292 * k, x = w - cw - 50 * k, y = 50 * k + 20 * k * (1 - a);
  g.save(); g.globalAlpha = a; g.fillStyle = "#000000"; g.strokeStyle = "#ffffff"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, y, cw, ch, 16 * k); g.fill(); g.stroke();
  const cx = x + 100 * k, cy = y + ch / 2, r = 62 * k; g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.strokeStyle = "#2a2430"; g.lineWidth = 6 * k; g.stroke();
  const hand = (an, len, wd) => { g.lineWidth = wd * k; g.lineCap = "round"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(an) * len, cy - Math.cos(an) * len); g.stroke(); };
  hand(((3 + 2 / 60) / 12) * Math.PI * 2, r * 0.5, 8); hand((2 / 60) * Math.PI * 2, r * 0.8, 5);
  g.fillStyle = "#ffffff"; g.font = FONT(900, 74 * k); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("45 SANİYE", x + 190 * k, cy - 22 * k);
  g.fillStyle = "#8a93ad"; g.font = FONT(800, 28 * k); g.fillText("17 AĞUSTOS 1999 · 03:02", x + 192 * k, cy + 44 * k);
  g.fillStyle = ACC; g.font = FONT(900, 30 * k); g.textAlign = "center"; g.fillText("▶ KANALDA İZLE", x + cw / 2, y + ch + 34 * k);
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
