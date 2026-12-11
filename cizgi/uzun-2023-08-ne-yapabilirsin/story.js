// 6 Şubat 2023 belgeseli — BÖLÜM 8/9: Sen ne yapabilirsin? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Öğretici, adım adım: silüet ÇÖK · KAPAN · TUTUN pozları (büyük etiketler) → kış penceresi "DEPREM KIŞIN DA GELİR" →
// deprem çantası açılır, eşyalar tek tek girer (su, yiyecek, DÜDÜK vurgulu, el feneri, pil, battaniye) →
// düdük ses dalgası uzağa, bağırma dalgası kısa kalır → bina kartı: zemin · yapım yılı · projeye uygunluk. Köşede 'Kaynak: AFAD'.
// CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.6, captions: false };

const PLAN = [[0, "stand"], [6, "dch"], [9, "winter"], [20, "bag"], [38, "whistle"], [54, "before"]];
const BW = -2.5, WINX = 1.6, BX = -60;
let R = {};

function snowPainting(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, "#5a6a90"); sky.addColorStop(1, "#a8b8d8"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rnd(23);
  for (let i = 0; i < 8; i++) { const bx = i * (w / 8) + r() * 20, bw = w / 8 - 14, bh = h * (0.2 + r() * 0.25), by = h * 0.8 - bh; g.fillStyle = ["#8a8a9a", "#7e7e90", "#949aa8"][i % 3]; g.fillRect(bx, by, bw, bh); g.fillStyle = "#f4f7fc"; g.fillRect(bx - 3, by - 8, bw + 6, 10); }
  g.fillStyle = "#f4f7fc"; g.fillRect(0, h * 0.8, w, h * 0.2);
  g.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 3, 0, 7); g.fill(); }
  const fg = g.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.75); fg.addColorStop(0, "rgba(230,240,255,0)"); fg.addColorStop(1, "rgba(230,240,255,.6)"); g.fillStyle = fg; g.fillRect(0, 0, w, h);
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#b8b4a0", "#aaa692", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  S.table(0.9, -1.0, { w: 1.5, d: 0.9, h: 0.8, col: "#6b4428" });
  const cab = E.group(null, [-2.6, 0, BW + 0.3]);
  E.box(1.1, 2.0, 0.5, M("#6a4630", { map: T.wood("#6a4630") }), [0, 0, 0], { parent: cab });
  for (const x of [-0.4, 0.4]) { E.box(0.08, 0.04, 0.3, M("#b8bcc8"), [x, 2.0, -0.12], { parent: cab }); E.box(0.08, 0.25, 0.03, M("#b8bcc8"), [x, 1.95, -0.27], { parent: cab }); }
  // kış penceresi + kalorifer
  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, snowPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg }); E.box(0.06, 1.5, 0.08, fr, [0, 0, 0.05], { parent: wg });
  const rad = E.group(null, [WINX, 0.12, BW + 0.12]); for (let i = 0; i < 12; i++) E.box(0.07, 0.62, 0.1, M("#e8e6e0"), [-0.5 + i * 0.09, 0, 0], { parent: rad });
  S.rug(0.4, 0.3, 2.4, 1.6, "#3a5a6a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 2023 });
  R.board = canvasTex(E, 1920, 1080, (g, w, h) => { g.fillStyle = "#131a2e"; g.fillRect(0, 0, w, h); });
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.board, fog: false }), [BX, 2.5, 0], { noShadow: true });
}

// pozlar: 0 ayakta, 1 çök, 2 kapan, 3 tutun (1999 bölüm 9 ile aynı)
function pose(k, f) {
  const breathe = Math.sin(f / 12) * 2;
  if (k === 0) return { st: { arms: "hang", legs: "stand", bob: breathe }, dy: 0 };
  if (k === 1) return { st: { arms: [[30, 40], [30, 40]], legs: "sit", lean: 0.1 }, dy: -0.12 };
  if (k === 2) return { st: { arms: [[115, 95], [115, 95]], legs: "sit", lean: 0.2, headTilt: 10 }, dy: -0.15 };
  return { st: { arms: [[115, 95], [75, 5]], legs: "sit", lean: 0.2, headTilt: 10 }, dy: -0.15 };
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [], n = sh.name;
  let cam, light = "interior", overlay = null, focusPt = [0, 1, -1];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const afad = note("Kaynak: AFAD", 1, "tr");
  switch (n) {
    case "stand": {
      A.push(silhouette("sen", [0.1, 0, -0.7], pose(0, f).st, { yaw: 0 }));
      cam = E.camAt(f, [{ f: 0, pos: [0.4, 1.6, 4.2], look: [0, 1.3, -1.2], fov: 46 }, { f: sh.f1, pos: [0.2, 1.5, 3.6], look: [0, 1.2, -1.0], fov: 46 }], { creep: 0.02 });
      overlay = all(vign(0.4), afad, line("DEPREM ANINDA", 160, "#ffffff", 84, sm(span(f, 4, 18))));
      break;
    }
    case "dch": {
      const k = f >= WF(E, 8) - 2 ? 3 : f >= WF(E, 7) - 2 ? 2 : f >= WF(E, 6) - 2 ? 1 : 0, p = pose(k, f);
      A.push(silhouette("sen", [0.0, p.dy, -0.5], p.st, { yaw: 0 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.5, 1.35, 3.4], look: [0.3, 0.85, -0.9], fov: 46 }, { f: sh.f1, pos: [-0.35, 1.25, 3.0], look: [0.3, 0.8, -0.9], fov: 46 }], { creep: 0.01 });
      const lbl = (s, wi, x) => chip(s, x, 150, 84, "#0b0c16", ACC, ap(wi, 6), 1 + 0.2 * (1 - ap(wi, 6)));
      overlay = all(vign(0.4), afad, lbl("ÇÖK", 6, 520), lbl("KAPAN", 7, 960), lbl("TUTUN", 8, 1400));
      break;
    }
    case "winter": {
      const c = [WINX, 1.8, BW];
      cam = E.camAt(f, [{ f: sh.f0, pos: [WINX - 0.6, 1.6, 1.4], look: c, fov: 42 }, { f: sh.f1, pos: [WINX - 0.25, 1.7, 0.6], look: c, fov: 42 }], { creep: 0.01 });
      focusPt = c;
      overlay = all(tint("#0a1a44", 0.18), frost(0.3), vign(0.45), snow(f, 0.5, 120, 4, 0.6), line("6 ŞUBAT", 150, "#ffffff", 70, ap(10)), chip("DEPREM KIŞIN DA GELİR", 960, 300, 72, "#0b0c16", "#bfe0ff", ap(17)));
      break;
    }
    case "bag":
    case "whistle":
    case "before": {
      redraw(R.board, f, (g, w, h) => board(g, w, h, f, E, sh, ap));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.5, 6.0], look: [BX, 2.5, 0], fov: 40 }, { f: sh.f1, pos: [BX + 0.05, 2.5, 5.7], look: [BX + 0.05, 2.5, 0], fov: 40 }], { creep: 0.004 });
      focusPt = [BX, 2.5, 0]; light = "day";
      overlay = all(vign(0.35), afad);
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

// ---------- panolar ----------
const ITEMS = [["SU", 22, "#5aa0d8"], ["YİYECEK", 24, "#e8a33c"], ["DÜDÜK", 27, "#ffcf5a"], ["EL FENERİ", 28, "#c8c8d0"], ["YEDEK PİL", 30, "#5fc46a"], ["BATTANİYE", 36, "#c86a6a"]];
function board(g, w, h, f, E, sh, ap) {
  g.fillStyle = "#131a2e"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(120,150,220,.10)"; g.lineWidth = 2;
  for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const n = sh.name, t = f / 30;
  if (n === "bag") {
    // çanta (açık), eşyalar sırayla yukarıdan içine düşer; düdük vurgulu
    txt(g, "DEPREM ÇANTASI", 960, 110, 70, "#ffffff", 1);
    const open = sm(span(f, sh.f0, sh.f0 + 15));
    g.save(); g.translate(960, 700);
    if (open > 0.01) { g.fillStyle = "#8a2a20"; g.strokeStyle = INKC; g.lineWidth = 8; g.beginPath(); g.roundRect(-290, -170 - 120 * open, 580, 130 * open, 24); g.fill(); g.stroke(); }
    g.fillStyle = "#c0392b"; g.strokeStyle = INKC; g.lineWidth = 8; g.beginPath(); g.roundRect(-300, -170, 600, 340, 40); g.fill(); g.stroke();
    g.fillStyle = "#a02a20"; g.beginPath(); g.roundRect(-300, -170, 600, 80, 30); g.fill(); g.stroke();
    g.fillStyle = "#ffffff"; g.fillRect(-40, -30, 80, 24); g.fillRect(-12, -58, 24, 80); g.restore();
    ITEMS.forEach(([name, wi, col], i) => {
      const k = WF(E, wi), fall = sm(span(f, k - 2, k + 14)); if (f < k - 2) return;
      const slot = [-230, -140, -50, 40, 130, 220][i], x0 = 260 + i * 280, y0 = 300, x1 = 960 + slot, y1 = 560;
      const inBag = fall >= 1; const x = inBag ? x1 : x0 + (x1 - x0) * fall, y = inBag ? y1 : y0 + (y1 - y0) * fall;
      const hl = name === "DÜDÜK" ? 1 + 0.15 * Math.sin(t * 8) * (1 - span(f, k + 30, k + 60)) : 1;
      icon(g, name, x, y, col, hl * (inBag ? 0.8 : 1));
      tag(g, name, x0, 230, name === "DÜDÜK" ? 46 : 34, "#0b0c16", name === "DÜDÜK" ? ACC : "#e8ecf6", sm(span(f, k - 2, k + 6)));
    });
    return;
  }
  if (n === "whistle") {
    txt(g, "DÜDÜK", 260, 360, 64, ACC, 1); txt(g, "BAĞIRMAK", 300, 700, 56, "#e8ecf6", ap(44));
    // ses dalgaları: düdük uzağa, bağırma kısa
    const p1 = sm(span(f, WF(E, 43) - 4, WF(E, 48) + 10)), p2 = sm(span(f, WF(E, 44) - 2, WF(E, 44) + 20));
    for (let i = 0; i < 9; i++) { const r = 60 + ((t * 120 + i * 140) % (1300 * p1 + 1)); g.strokeStyle = `rgba(255,207,90,${0.85 * (1 - r / 1400)})`; g.lineWidth = 8; g.beginPath(); g.arc(470, 360, r, -0.45, 0.45); g.stroke(); }
    for (let i = 0; i < 6; i++) { const r = 60 + ((t * 80 + i * 60) % (330 * p2 + 1)); g.strokeStyle = `rgba(232,236,246,${0.8 * (1 - r / 400)})`; g.lineWidth = 8; g.beginPath(); g.arc(540, 700, r, -0.45, 0.45); g.stroke(); }
    // mesafe çubukları
    g.fillStyle = "rgba(255,207,90,.25)"; g.fillRect(470, 450, 1300 * p1, 14); g.fillStyle = "rgba(232,236,246,.25)"; g.fillRect(540, 790, 330 * p2, 14);
    tag(g, "ÇOK DAHA UZAĞA", 1450, 250, 46, "#0b0c16", ACC, ap(47));
    tag(g, "DAHA AZ GÜÇ", 1300, 700, 46, "#0b0c16", GRN, ap(51));
    return;
  }
  if (n === "before") {
    txt(g, "DEPREM GELMEDEN ÖNCE", 960, 120, 70, ACC, sm(span(f, sh.f0, sh.f0 + 12)));
    // bina kartı
    g.save(); g.translate(960, 590); g.fillStyle = "#f4efe2"; g.strokeStyle = INKC; g.lineWidth = 7; g.beginPath(); g.roundRect(-560, -340, 1120, 590, 24); g.fill(); g.stroke();
    g.fillStyle = "#2f5fb0"; g.fillRect(-560, -340, 1120, 90); g.fillStyle = "#ffffff"; g.font = FONT(900, 52); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("OTURDUĞUN BİNA", 0, -295);
    // küçük bina simgesi
    g.fillStyle = "#cfc6b4"; g.fillRect(-500, -210, 200, 420); g.strokeRect(-500, -210, 200, 420); g.fillStyle = "#2a3350"; for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) g.fillRect(-475 + c * 90, -185 + r * 80, 50, 45);
    g.restore();
    const row = (s, wi, y) => { const a = ap(wi, 10); if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.fillStyle = "#3f8a4a"; g.beginPath(); g.arc(700, y, 30, 0, 7); g.fill(); g.strokeStyle = "#ffffff"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(686, y); g.lineTo(698, y + 13); g.lineTo(718, y - 14); g.stroke(); g.fillStyle = INKC; g.font = FONT(900, 56); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, 760, y + 2); g.restore(); };
    row("ZEMİNİ", 63, 430); row("YAPIM YILI", 64, 560); row("PROJEYE UYGUN MU?", 67, 690);
    tag(g, "ÖĞREN", 1350, 770, 64, "#0b0c16", ACC, ap(71, 8));
    return;
  }
}
function txt(g, s, x, y, size, col = "#ffffff", a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(900, size); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = size * 0.16; g.strokeStyle = INKC; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
function tag(g, s, x, y, size, fg, bg, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(900, size); const tw = g.measureText(s).width; g.fillStyle = bg; g.beginPath(); g.roundRect(x - tw / 2 - size * 0.45, y - size * 0.72, tw + size * 0.9, size * 1.44, 14); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y + 3); g.restore(); }
// basit eşya simgeleri
function icon(g, name, x, y, col, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6; g.lineJoin = "round";
  if (name === "SU") { g.beginPath(); g.roundRect(-30, -70, 60, 140, 14); g.fill(); g.stroke(); g.fillStyle = "#2a5a9a"; g.fillRect(-18, -95, 36, 26); g.strokeRect(-18, -95, 36, 26); }
  else if (name === "YİYECEK") { g.beginPath(); g.roundRect(-55, -45, 110, 90, 10); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(-35, -15, 70, 30); }
  else if (name === "DÜDÜK") { g.beginPath(); g.roundRect(-60, -28, 90, 56, 26); g.fill(); g.stroke(); g.beginPath(); g.rect(20, -28, 50, 24); g.fill(); g.stroke(); g.fillStyle = INKC; g.beginPath(); g.arc(-20, 0, 10, 0, 7); g.fill(); }
  else if (name === "EL FENERİ") { g.beginPath(); g.roundRect(-70, -22, 100, 44, 10); g.fill(); g.stroke(); g.beginPath(); g.moveTo(30, -34); g.lineTo(70, -40); g.lineTo(70, 40); g.lineTo(30, 34); g.closePath(); g.fill(); g.stroke(); }
  else if (name === "YEDEK PİL") { for (const dx of [-26, 26]) { g.beginPath(); g.roundRect(dx - 20, -50, 40, 100, 8); g.fill(); g.stroke(); g.fillStyle = "#3a3a44"; g.fillRect(dx - 8, -62, 16, 12); g.fillStyle = col; } }
  else { g.beginPath(); g.roundRect(-70, -40, 140, 80, 16); g.fill(); g.stroke(); g.strokeStyle = "rgba(0,0,0,.3)"; for (let i = -50; i <= 50; i += 25) { g.beginPath(); g.moveTo(i, -40); g.lineTo(i, 40); g.stroke(); } }
  g.restore();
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
