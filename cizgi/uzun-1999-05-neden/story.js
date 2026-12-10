// 17 Ağustos 1999 belgeseli — BÖLÜM 5/10: Neden bu kadar yıkım? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Şema dili (mavi pafta): iki bina yan yana; biri ayakta kalır, diğeri katlanır (insan yok).
// ZEMİN: kaya / suya doymuş kum, sıvılaşma. YAPI: kolon kesiti, az demir, kumlu beton, yumuşak kat. DENETİM: proje + boş kutu.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.5, captions: false };

const PLAN = [[0, "q"], [3, "quote"], [8, "twin"], [23, "t1"], [25, "rock"], [32, "sand"], [40, "liquefy"], [44, "t2"], [46, "column"], [53, "soft"], [59, "softfail"], [65, "t3"], [67, "paper"], [86, "end"]];
let R = {};
const BG = "#131a2e", GRID = "rgba(120,150,220,.10)", WALL = "#cfc6b4", WALL2 = "#b9b09e", WIN = "#2a3350", SLAB = "#8a8478";

export async function build(E) {
  await loadPhrases(E);
  R.board = canvasTex(E, 1920, 1080, (g, w, h) => { g.fillStyle = BG; g.fillRect(0, 0, w, h); });
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.board, fog: false }), [0, 2.5, 0], { noShadow: true });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f);
  const p = span(f, sh.f0, sh.f1);
  // her çekimde hafif yaklaşma; başlık kartlarında sabit
  const z0 = /^t\d/.test(sh.name) ? 6.0 : 6.0, z1 = /^t\d/.test(sh.name) ? 5.8 : 5.55;
  const cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.5, z0], look: [0, 2.5, 0], fov: 40 }, { f: sh.f1, pos: [0.05, 2.5, z1], look: [0.05, 2.5, 0], fov: 40 }], { creep: 0.004 });
  redraw(R.board, f, (g, w, h) => board(g, w, h, f, E, sh));
  return finish(f, E, { cam, light: "day", actors: [], focusPt: [0, 2.5, 0], overlay: vign(0.35) });
}

// ---------- pafta çizimi ----------
function grid(g, w, h) { g.fillStyle = BG; g.fillRect(0, 0, w, h); g.strokeStyle = GRID; g.lineWidth = 2; for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }
function txt(g, s, x, y, size, col = "#ffffff", a = 1, align = "center", wt = 900) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(wt, size); g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = size * 0.16; g.strokeStyle = INKC; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
function tag(g, s, x, y, size, fg, bg, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(900, size); const tw = g.measureText(s).width; g.fillStyle = bg; g.beginPath(); g.roundRect(x - tw / 2 - size * 0.45, y - size * 0.72, tw + size * 0.9, size * 1.44, 14); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y + 3); g.restore(); }
function arrowL(g, x0, y0, x1, y1, col, wd = 8) { const a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = wd; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(a) * wd * 2, y1 - Math.sin(a) * wd * 2); g.stroke(); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(a - 0.45) * wd * 4, y1 - Math.sin(a - 0.45) * wd * 4); g.lineTo(x1 - Math.cos(a + 0.45) * wd * 4, y1 - Math.sin(a + 0.45) * wd * 4); g.closePath(); g.fill(); g.restore(); }
/** bina: x merkez, by taban, fl kat, o: {w, fh, tilt, collapse(0..1), soft, softFail(0..1), sx (sarsıntı kayması), dust} */
function bldg(g, x, by, fl, o = {}) {
  const w = o.w || 300, fh = o.fh || 90, c = o.collapse || 0, sx = o.sx || 0;
  g.save(); g.translate(x, by); g.rotate(o.tilt || 0);
  const tops = [];
  for (let i = 0; i < fl; i++) {
    let y0 = -i * fh, y1 = -(i + 1) * fh;
    if (c > 0) { const pi = sm(c * 1.25 - i * 0.05); const hh = fh * (1 - 0.8 * pi); y0 = i === 0 ? 0 : tops[i - 1]; y1 = y0 - hh; }
    if (o.softFail && i === 0) { y1 = -fh * (1 - 0.75 * sm(o.softFail)); }
    if (o.softFail && i > 0) { const d = fh * 0.75 * sm(o.softFail); y0 += d; y1 += d; }
    tops.push(y1);
    const off = sx * (i + 1) / fl + (c > 0 ? Math.sin(i * 2.1) * 10 * c : 0);
    g.save(); g.translate(off, 0);
    const hh = y0 - y1;
    if (o.soft && i === 0) {
      // yumuşak kat: duvarsız, geniş camlı dükkân; ince kolonlar
      g.fillStyle = "#3a5a7a"; g.fillRect(-w / 2 + 18, y1 + 10, w - 36, hh - 10);
      g.fillStyle = "rgba(200,230,255,.25)"; g.fillRect(-w / 2 + 30, y1 + 20, w * 0.3, hh - 30);
      const lean = (o.softFail || 0) * 0.5 + (o.lean || 0);
      g.fillStyle = WALL2; for (const cx of [-w / 2 + 8, -6, w / 2 - 24]) { g.save(); g.translate(cx + 8, y0); g.rotate(lean); g.fillRect(-8, -hh, 16, hh); g.strokeStyle = INKC; g.lineWidth = 4; g.strokeRect(-8, -hh, 16, hh); g.restore(); }
      if (o.shopSign !== false) { g.fillStyle = ACC; g.fillRect(-w / 2 + 40, y1 + 14, w - 80, 22); g.fillStyle = INKC; g.font = FONT(900, 18); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DÜKKÂN", 0, y1 + 26); }
    } else {
      g.fillStyle = i % 2 ? WALL : WALL2; g.fillRect(-w / 2, y1, w, hh);
      if (c < 0.35) { g.fillStyle = WIN; const n = Math.round(w / 90); for (let k = 0; k < n; k++) g.fillRect(-w / 2 + (k + 0.5) * (w / n) - 18, y1 + hh * 0.25, 36, hh * 0.45); }
      g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(-w / 2, y1, w, hh);
    }
    g.fillStyle = SLAB; g.fillRect(-w / 2 - 8, y1 - 8, w + 16, 12); g.strokeStyle = INKC; g.lineWidth = 4; g.strokeRect(-w / 2 - 8, y1 - 8, w + 16, 12);
    g.restore();
  }
  g.restore();
  if (o.dust > 0.01) { const r = rnd(5); g.save(); for (let i = 0; i < 18; i++) { g.globalAlpha = 0.35 * o.dust * (1 - o.dust * 0.5); g.fillStyle = "#b8ae9c"; g.beginPath(); g.arc(x + (r() - 0.5) * w * 1.4 * (0.5 + o.dust), by - r() * 120 * o.dust, 26 + r() * 50 * o.dust, 0, 7); g.fill(); } g.restore(); }
}
function groundRock(g, x0, x1, y, h) { const r = rnd(2); g.fillStyle = "#6e6a74"; g.fillRect(x0, y, x1 - x0, h); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = x0 + r() * (x1 - x0), yy = y + 20 + r() * (h - 40); g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 30 + r() * 60, yy + (r() - 0.5) * 30); g.lineTo(x + 50 + r() * 60, yy + (r() - 0.5) * 40); g.stroke(); } g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(x0, y, x1 - x0, h); }
function groundSand(g, x0, x1, y, h, f, liq = 0) {
  const r = rnd(4); g.fillStyle = liq > 0 ? mixC("#c8a878", "#7a8a9a", liq * 0.6) : "#c8a878"; g.fillRect(x0, y, x1 - x0, h);
  for (let i = 0; i < 260; i++) { const x = x0 + r() * (x1 - x0), yy = y + r() * h, ph = r() * 7; const dx = liq * 8 * Math.sin(f / 6 + ph), dy = liq * 6 * Math.cos(f / 7 + ph); g.fillStyle = "#9a7a50"; g.beginPath(); g.arc(x + dx, yy + dy, 4 + r() * 3, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = "#5aa0d8"; g.beginPath(); g.arc(x + dx + 6, yy + dy + 4, 3, 0, 7); g.fill(); } }
  g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(x0, y, x1 - x0, h);
}
function mixC(a, b, t) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = (s) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t); return `rgb(${c(16)},${c(8)},${c(0)})`; }
function quakeWave(g, x0, x1, y, amp, f, col = RED) { g.save(); g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = y + amp * Math.sin((x - x0) / 26 - f / 2.5); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.restore(); }

function board(g, w, h, f, E, sh) {
  grid(g, w, h);
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const n = sh.name, t = f / 30;
  if (n === "q" || n === "quote") {
    txt(g, "ASIL SORU", w / 2, 220, 70, ACC, sm(span(f, 4, 18)));
    txt(g, "DEPREM İNSAN ÖLDÜRMEZ,", w / 2, 420, 96, "#ffffff", ap(3));
    txt(g, "BİNA ÖLDÜRÜR.", w / 2, 560, 130, RED, ap(6));
    // altta sade bina sırası
    for (let i = 0; i < 7; i++) bldg(g, 330 + i * 210, 900, 3 + (i % 3), { w: 150, fh: 60 });
    g.fillStyle = "#3a3f52"; g.fillRect(0, 900, w, 180);
    return;
  }
  if (n === "twin") {
    const gy = 860, shake = 1 - span(f, WF(E, 19) + 30, WF(E, 22) + 40), amp = 14 * Math.max(0, shake) * sm(span(f, sh.f0, sh.f0 + 20));
    const sx = amp * Math.sin(f * 1.3);
    g.fillStyle = "#4a4658"; g.fillRect(0, gy, w, h - gy); g.strokeStyle = INKC; g.lineWidth = 6; g.beginPath(); g.moveTo(0, gy); g.lineTo(w, gy); g.stroke();
    quakeWave(g, 80, w - 80, gy + 90, 10 * Math.max(0, shake), f);
    txt(g, "AYNI SOKAK · AYNI SARSINTI", w / 2, 120, 54, "#c8d2ee", sm(span(f, sh.f0 + 5, sh.f0 + 20)));
    const col = sm(span(f, WF(E, 19) - 2, WF(E, 21) + 6));
    bldg(g, 620 + sx * 0.4, gy, 6, { w: 330, fh: 95, sx: sx * 0.6 });
    bldg(g, 1300 + sx * 0.4, gy, 6, { w: 330, fh: 95, sx: sx * 1.4, collapse: col, dust: col });
    tag(g, "AYAKTA", 620, 225, 42, "#0b0c16", GRN, ap(17));
    tag(g, "YERE İNDİ", 1300, 225, 42, "#ffffff", RED, ap(21));
    txt(g, "?", 960, 420, 180, ACC, ap(16) * (0.8 + 0.2 * Math.sin(t * 4)));
    return;
  }
  if (/^t\d$/.test(n)) {
    const k = +n[1], lbl = ["ZEMİN", "YAPI", "DENETİM"];
    g.fillStyle = "#0b0f1c"; g.fillRect(0, 0, w, h);
    lbl.forEach((s, i) => { const on = i === k - 1, x = 480 + i * 480; tag(g, s, x, 540, on ? 88 : 54, on ? "#0b0c16" : "#5a6280", on ? ACC : "#1e2540", on ? sm(span(f, sh.f0, sh.f0 + 10)) : 0.8); });
    txt(g, k + ".", 480 + (k - 1) * 480, 400, 80, "#ffffff", sm(span(f, sh.f0 + 4, sh.f0 + 14)));
    return;
  }
  if (n === "rock" || n === "sand" || n === "liquefy") {
    const gy = 640, mid = w / 2;
    // sol: kaya  |  sağ: gevşek kum
    const rockOn = n === "rock" ? 1 : 0.45, sandOn = n === "rock" ? 0.45 : 1;
    const ampR = 4 * (n === "rock" ? 1 : 0.6), ampS = n === "rock" ? 5 : 18 + (n === "liquefy" ? 4 : 0);
    const liq = n === "liquefy" ? sm(span(f, sh.f0 + 4, sh.f1 - 10)) : 0;
    g.save(); g.globalAlpha = rockOn;
    groundRock(g, 60, mid - 30, gy, 340);
    bldg(g, (60 + mid - 30) / 2, gy, 5, { w: 260, fh: 80, sx: ampR * Math.sin(f * 1.2) });
    quakeWave(g, 100, mid - 70, gy + 300, ampR, f, "#ffb08a");
    tag(g, "KAYA", (60 + mid - 30) / 2, 140, 54, "#0b0c16", "#c8d2ee");
    txt(g, "DAHA AZ SARSINTI", (60 + mid - 30) / 2, 230, 40, "#c8d2ee", ap(29));
    g.restore();
    g.save(); g.globalAlpha = sandOn;
    groundSand(g, mid + 30, w - 60, gy, 340, f, liq);
    const sinkY = 70 * liq, tilt = 0.12 * liq;
    bldg(g, (mid + 30 + w - 60) / 2, gy + sinkY, 5, { w: 260, fh: 80, sx: ampS * Math.sin(f * 1.2) * (n === "rock" ? 0.3 : 1), tilt });
    if (liq > 0.2) { const r = rnd(8); for (let i = 0; i < 6; i++) { const x = mid + 120 + r() * 700, a = sm((liq - 0.2) * 2) ; g.fillStyle = "#7a8a9a"; g.beginPath(); g.ellipse(x, gy - 4, 40 * a, 12 * a, 0, 0, 7); g.fill(); g.fillStyle = "#5aa0d8"; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x + (k - 1) * 14, gy - 20 - 30 * a * Math.abs(Math.sin(f / 4 + i + k)), 6, 0, 7); g.fill(); } } }
    quakeWave(g, mid + 70, w - 100, gy + 300, ampS * (n === "rock" ? 0.3 : 1), f, RED);
    tag(g, "SUYA DOYMUŞ KUM", (mid + 30 + w - 60) / 2, 140, 50, "#0b0c16", "#e8c890");
    if (n !== "rock") txt(g, "SARSINTI BÜYÜR", (mid + 30 + w - 60) / 2, 230, 40, "#ffd0b0", ap(38));
    if (n === "liquefy") tag(g, "SIVILAŞMA", (mid + 30 + w - 60) / 2, 320, 56, "#ffffff", "#2f6fb0", ap(41));
    g.restore();
    g.strokeStyle = "rgba(200,210,240,.3)"; g.setLineDash([14, 12]); g.lineWidth = 4; g.beginPath(); g.moveTo(mid, 100); g.lineTo(mid, h - 60); g.stroke(); g.setLineDash([]);
    return;
  }
  if (n === "column") {
    // kolon kesitleri: doğru / eksik
    const cy = 520;
    const colSec = (x, bars, good, a) => {
      g.save(); g.globalAlpha = a; g.translate(x, cy);
      g.fillStyle = good ? "#a8a49c" : "#c8b48a"; g.fillRect(-170, -170, 340, 340); g.strokeStyle = INKC; g.lineWidth = 8; g.strokeRect(-170, -170, 340, 340);
      const r = rnd(good ? 3 : 7); for (let i = 0; i < (good ? 60 : 140); i++) { g.fillStyle = good ? "#8a867e" : "#e0cc9c"; g.beginPath(); g.arc(-160 + r() * 320, -160 + r() * 320, good ? 4 + r() * 5 : 3 + r() * 3, 0, 7); g.fill(); }
      if (good) { g.strokeStyle = "#3a3a44"; g.lineWidth = 7; g.strokeRect(-130, -130, 260, 260); }
      bars.forEach(([bx, by]) => { g.fillStyle = "#4a4048"; g.beginPath(); g.arc(bx, by, 17, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke(); });
      g.restore();
    };
    const B8 = [[-120, -120], [0, -120], [120, -120], [-120, 0], [120, 0], [-120, 120], [0, 120], [120, 120]], B4 = [[-120, -120], [120, -120], [-120, 120], [120, 120]];
    colSec(560, B8, true, sm(span(f, sh.f0, sh.f0 + 12)));
    colSec(1360, B4, false, sm(span(f, sh.f0 + 6, sh.f0 + 18)));
    tag(g, "OLMASI GEREKEN", 560, 200, 44, "#0b0c16", GRN, sm(span(f, sh.f0 + 4, sh.f0 + 16)));
    tag(g, "EKSİK", 1360, 200, 44, "#ffffff", RED, sm(span(f, sh.f0 + 10, sh.f0 + 22)));
    txt(g, "AZ DEMİR", 1360, 790, 54, "#ffd0b0", ap(47));
    txt(g, "KUMLU, ZAYIF BETON", 1360, 860, 46, "#ffd0b0", ap(49));
    if (ap(47) > 0) { arrowL(g, 1580, 380, 1500, 410, ACC, 7); }
    return;
  }
  if (n === "soft" || n === "softfail") {
    const gy = 860, fail = n === "softfail" ? sm(span(f, sh.f0 + 20, sh.f1 - 15)) : 0;
    const sx = (n === "softfail" ? 16 : 8) * Math.sin(f * 1.3) * (1 - fail);
    g.fillStyle = "#4a4658"; g.fillRect(0, gy, w, h - gy); g.strokeStyle = INKC; g.lineWidth = 6; g.beginPath(); g.moveTo(0, gy); g.lineTo(w, gy); g.stroke();
    bldg(g, 520, gy, 5, { w: 340, fh: 110, sx: sx * 0.5 });
    tag(g, "DOLU ZEMİN KAT", 520, 235, 38, "#0b0c16", GRN, sm(span(f, sh.f0 + 6, sh.f0 + 18)));
    bldg(g, 1340, gy, 5, { w: 340, fh: 110, soft: true, sx, lean: 0.03 * Math.sin(f * 1.3) * (1 - fail), softFail: fail, dust: fail });
    tag(g, "YUMUŞAK KAT", 1340, 235, 42, "#ffffff", RED, ap(55));
    if (n === "soft") arrowL(g, 1650, 700, 1530, 790, ACC, 9);
    if (n === "softfail") txt(g, "TAŞIYICI KAYBOLUR", 1340, 140, 54, "#ffd0b0", ap(63));
    quakeWave(g, 80, w - 80, gy + 110, 10 * (1 - fail), f);
    return;
  }
  if (n === "paper" || n === "end") {
    // proje paftası + boş kontrol kutuları
    g.fillStyle = "#0e1424"; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2 - 20, h / 2 - 40); g.rotate(-0.03); g.scale(0.82, 0.82);
    g.fillStyle = "#eef1f6"; g.fillRect(-640, -400, 1280, 800); g.strokeStyle = INKC; g.lineWidth = 8; g.strokeRect(-640, -400, 1280, 800);
    g.strokeStyle = "#2f5fb0"; g.lineWidth = 4; g.strokeRect(-600, -360, 700, 560);
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-600, -360 + i * 112); g.lineTo(100, -360 + i * 112); g.stroke(); }
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-600 + i * 175, -360); g.lineTo(-600 + i * 175, 200); g.stroke(); }
    g.fillStyle = "#2f5fb0"; g.font = FONT(900, 40); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("YAPI PROJESİ", -600, 270); g.font = FONT(700, 28); g.fillText("Kat planı · Kolon aplikasyonu", -600, 320);
    const rows = ["PROJEYE UYGUN MU?", "BAĞIMSIZ KONTROL", "ONAY / İMZA"];
    rows.forEach((s, i) => { const y = -300 + i * 130, a = sm(span(f, SHOT_F.paper + 10 + i * 8, SHOT_F.paper + 20 + i * 8)); g.globalAlpha = a; g.strokeStyle = INKC; g.lineWidth = 7; g.strokeRect(170, y - 34, 68, 68); g.fillStyle = "#1d1a24"; g.font = FONT(900, 31); g.fillText(s, 258, y); g.globalAlpha = 1; });
    g.restore();
    tag(g, "1999'A KADAR", 1420, 125, 46, "#0b0c16", ACC, ap(67));
    txt(g, "SİSTEM YOKTU", 1180, 735, 64, RED, ap(84));
    if (n === "end") { const a = sm(span(f, sh.f0 + 10, sh.f0 + 30)); txt(g, "?", 1090, 360 + 8 * Math.sin(t * 2), 150, ACC, a); }
    return;
  }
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
