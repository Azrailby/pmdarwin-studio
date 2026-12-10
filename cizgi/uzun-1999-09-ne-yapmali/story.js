// 17 Ağustos 1999 belgeseli — BÖLÜM 9/10: Ne yapmalı? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Öğretici: silüet karakter ÇÖK · KAPAN · TUTUN pozları (büyük etiketler). Merdiven/balkon/asansör üzerinde kırmızı X.
// "Deprem gelmeden önce" kartı + 4 madde ikonla: bina belgesi, duvara vidalanan dolap, deprem çantası, buluşma noktası. Kaynak: AFAD.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.6, captions: false };

const PLAN = [[0, "q"], [6, "afad"], [14, "drop"], [21, "cover"], [25, "hold"], [31, "stairs"], [35, "balcony"], [37, "elevator"], [39, "before"], [45, "list"]];
const BW = -2.5, STX = 40, BLX = 70, ELX = 100, BX = -60;
let R = {};

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);
  // ===== oda (bölüm 1/3 ile aynı dil) =====
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#c9b48e", "#bba57d", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  S.table(0.9, -1.0, { w: 1.5, d: 0.9, h: 0.8, col: "#6b4428" }); // sağlam masa
  R.cab = E.group(null, [-2.6, 0, BW + 0.3]);
  const cw = M("#6a4630", { map: T.wood("#6a4630") });
  E.box(1.1, 2.0, 0.5, cw, [0, 0, 0], { parent: R.cab });
  for (const y of [0.6, 1.3]) E.box(1.0, 0.04, 0.02, M("#3a2a20"), [0, y, 0.26], { parent: R.cab });
  // L köşebentler (dolap duvara sabit)
  for (const x of [-0.4, 0.4]) { E.box(0.08, 0.04, 0.3, M("#b8bcc8"), [x, 2.0, -0.12], { parent: R.cab }); E.box(0.08, 0.25, 0.03, M("#b8bcc8"), [x, 1.95, -0.27], { parent: R.cab }); }
  S.frame(1.0, 1.9, BW + 0.04, { w: 0.8, h: 0.55, kind: "landscape" });
  S.rug(0.4, 0.3, 2.4, 1.6, "#3a5a6a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 1999 });
  // ===== merdiven (STX) =====
  S.room({ x: STX, z: 0, w: 6, d: 5, h: 4.5, wall: T.plaster("#d0c8b8"), floor: T.stone("#a8a090"), door: false, window: false });
  for (let i = 0; i < 10; i++) E.box(1.6, 0.22 * (i + 1), 0.4, M("#b8b0a0", { map: T.stone("#b8b0a0") }), [STX + 0.5, 0, 1.6 - i * 0.4]);
  const rail = E.box(0.06, 0.06, 4.6, M("#5a4430"), [STX - 0.35, 2.0, -0.2], { center: true }); rail.rotation.x = Math.atan2(2.2, 4.0);
  for (let i = 0; i < 5; i++) E.box(0.04, 0.95, 0.04, M("#5a4430"), [STX - 0.35, 0.22 * (i * 2 + 1), 1.6 - i * 0.8]);
  // ===== balkon (BLX) =====
  S.room({ x: BLX, z: 0, w: 6, d: 5, h: 3.0, wall: T.wallpaper("#c9b48e", "#bba57d", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(1.6, 2.4, 0.05, E.flat("#3a4a6a"), [BLX, 0, BW + 0.02]); // açık balkon kapısı (dışarı)
  E.box(1.7, 0.08, 0.1, M("#efe9dc"), [BLX, 2.4, BW + 0.05]);
  for (let i = 0; i < 9; i++) E.box(0.04, 0.9, 0.04, M("#3a3a44"), [BLX - 0.7 + i * 0.175, 0, BW - 0.03]);
  E.box(1.6, 0.05, 0.06, M("#3a3a44"), [BLX, 0.9, BW - 0.03]);
  // ===== asansör (ELX) =====
  S.room({ x: ELX, z: 0, w: 6, d: 5, h: 3.2, wall: T.plaster("#cfc8bc"), floor: T.stone("#9a948a"), door: false, window: false });
  E.box(1.8, 2.5, 0.1, M("#8a8e9a"), [ELX, 0, BW + 0.05]);
  E.box(0.85, 2.3, 0.04, M("#b8bcc8"), [ELX - 0.44, 0, BW + 0.12]); E.box(0.85, 2.3, 0.04, M("#b8bcc8"), [ELX + 0.44, 0, BW + 0.12]);
  E.box(0.18, 0.4, 0.03, M("#3a3a44"), [ELX + 1.25, 1.1, BW + 0.04]); E.sphere(0.04, E.flat("#ffcf5a"), [ELX + 1.25, 1.35, BW + 0.07]); E.sphere(0.04, E.flat("#ffcf5a"), [ELX + 1.25, 1.2, BW + 0.07]);
  R.board = canvasTex(E, 1920, 1080, (g, w, h) => { g.fillStyle = "#131a2e"; g.fillRect(0, 0, w, h); });
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.board, fog: false }), [BX, 2.5, 0], { noShadow: true });
}

// pozlar: 0 ayakta, 1 çök, 2 kapan, 3 tutun
function pose(k, f) {
  const breathe = Math.sin(f / 12) * 2;
  if (k === 0) return { st: { arms: "hang", legs: "stand", bob: breathe }, dy: 0 };
  if (k === 1) return { st: { arms: [[30, 40], [30, 40]], legs: "sit", lean: 0.1 }, dy: -0.12 };
  if (k === 2) return { st: { arms: [[115, 95], [115, 95]], legs: "sit", lean: 0.2, headTilt: 10 }, dy: -0.15 };
  return { st: { arms: [[115, 95], [75, 5]], legs: "sit", lean: 0.2, headTilt: 10 }, dy: -0.15 };
}
const XMARK = (p, cx = 960, cy = 470, s = 260) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080; g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 64 * k;
  const seg = (x0, y0, x1, y1, q) => { if (q <= 0) return; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x0 + (x1 - x0) * q) * k, (y0 + (y1 - y0) * q) * k); g.stroke(); };
  for (const [col, lw] of [[INKC, 64], [RED, 44]]) { g.strokeStyle = col; g.lineWidth = lw * k; seg(cx - s, cy - s, cx + s, cy + s, Math.min(1, p * 2)); seg(cx + s, cy - s, cx - s, cy + s, Math.max(0, p * 2 - 1)); }
  g.restore();
};

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = [0, 1, -1];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const n = sh.name, t = f / 30;
  const afad = note("Kaynak: AFAD", 1, "tr");
  const big = (s, a, col = "#0b0c16", bg = ACC) => chip(s, 960, 150, 84, col, bg, a, 1 + 0.15 * (1 - a));

  switch (n) {
    case "q": {
      A.push(silhouette("sen", [0.1, 0, -0.9], pose(0, f).st, { yaw: 0 }));
      cam = E.camAt(f, [{ f: 0, pos: [0.4, 1.6, 4.2], look: [0, 1.3, -1.2], fov: 46 }, { f: sh.f1, pos: [0.3, 1.55, 3.6], look: [0, 1.3, -1.2], fov: 46 }], { creep: 0.02 });
      overlay = all(vign(0.4), line("O GECE SEN OLSAYDIN?", 160, "#ffffff", 84, sm(span(f, 8, 22))));
      break;
    }
    case "afad": {
      const k = f >= WF(E, 13) - 2 ? 3 : f >= WF(E, 12) - 2 ? 2 : f >= WF(E, 11) - 2 ? 1 : 0, p = pose(k, f);
      A.push(silhouette("sen", [0.0, p.dy, -0.6], p.st, { yaw: 0 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.4, 1.4, 3.6], look: [0.3, 0.9, -1.0], fov: 46 }, { f: sh.f1, pos: [-0.3, 1.3, 3.2], look: [0.3, 0.85, -1.0], fov: 46 }], { creep: 0.01 });
      const lbl = (s, wi, x) => chip(s, x, 150, 78, "#0b0c16", ACC, ap(wi, 6), 1 + 0.2 * (1 - ap(wi, 6)));
      overlay = all(vign(0.4), afad, lbl("ÇÖK", 11, 560), lbl("KAPAN", 12, 960), lbl("TUTUN", 13, 1360));
      break;
    }
    case "drop":
    case "cover":
    case "hold": {
      const k = n === "drop" ? (f > WF(E, 18) - 3 ? 1 : 0) : n === "cover" ? 2 : 3, p = pose(k, f);
      A.push(silhouette("sen", [0.0, p.dy, -0.45], p.st, { yaw: 0 }));
      cam = n === "drop" ? E.camAt(f, [{ f: sh.f0, pos: [-0.8, 1.3, 3.4], look: [0.3, 0.8, -0.9], fov: 44 }, { f: sh.f1, pos: [-0.6, 1.2, 3.0], look: [0.3, 0.75, -0.9], fov: 44 }], { creep: 0.01 })
        : n === "cover" ? E.camAt(f, [{ f: sh.f0, pos: [-0.7, 1.15, 3.0], look: [0.1, 0.75, -0.8], fov: 44 }, { f: sh.f1, pos: [-0.5, 1.1, 2.7], look: [0.1, 0.75, -0.8], fov: 44 }], { creep: 0.01 })
        : E.camAt(f, [{ f: sh.f0, pos: [1.0, 1.15, 3.0], look: [0.3, 0.7, -0.8], fov: 44 }, { f: sh.f1, pos: [0.8, 1.1, 2.7], look: [0.3, 0.7, -0.8], fov: 44 }], { creep: 0.01 });
      const tags = { drop: ["ÇÖK", "Sağlam eşyanın yanında, dizlerinin üstüne"], cover: ["KAPAN", "Başını ve enseni koru"], hold: ["TUTUN", "Sabit bir yere tutun"] }[n];
      overlay = all(vign(0.4), afad, big(tags[0], sm(span(f, sh.f0, sh.f0 + 8))), line(tags[1], 260, "#ffffff", 44, sm(span(f, sh.f0 + 6, sh.f0 + 16))));
      break;
    }
    case "stairs": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [STX - 1.5, 1.6, 3.6], look: [STX + 0.5, 1.2, -1.2], fov: 46 }, { f: sh.f1, pos: [STX - 1.2, 1.5, 3.2], look: [STX + 0.5, 1.2, -1.2], fov: 46 }], { creep: 0.01 });
      focusPt = [STX, 1, -1];
      overlay = all(vign(0.4), afad, XMARK(ap(33, 14)), chip("MERDİVENE KOŞMA", 960, 150, 64, "#ffffff", RED, ap(33)));
      break;
    }
    case "balcony": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [BLX + 0.6, 1.5, 3.4], look: [BLX, 1.2, BW], fov: 46 }, { f: sh.f1, pos: [BLX + 0.4, 1.5, 3.0], look: [BLX, 1.2, BW], fov: 46 }], { creep: 0.01 });
      focusPt = [BLX, 1, BW];
      overlay = all(vign(0.4), afad, XMARK(ap(35, 12)), chip("BALKONA KOŞMA", 960, 150, 64, "#ffffff", RED, ap(35)));
      break;
    }
    case "elevator": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [ELX - 0.6, 1.5, 3.4], look: [ELX, 1.2, BW], fov: 46 }, { f: sh.f1, pos: [ELX - 0.4, 1.5, 3.0], look: [ELX, 1.2, BW], fov: 46 }], { creep: 0.01 });
      focusPt = [ELX, 1, BW];
      overlay = all(vign(0.4), afad, XMARK(ap(37, 12)), chip("ASANSÖRE BİNME", 960, 150, 64, "#ffffff", RED, ap(37)));
      break;
    }
    case "before":
    case "list": {
      redraw(R.board, f, (g, w, h) => board(g, w, h, f, E, n, ap));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.5, 6.0], look: [BX, 2.5, 0], fov: 40 }, { f: n === "list" ? END : sh.f1, pos: [BX + 0.05, 2.5, 5.75], look: [BX + 0.05, 2.5, 0], fov: 40 }], { creep: 0.004 });
      focusPt = [BX, 2.5, 0]; light = "day";
      overlay = all(vign(0.35), afad);
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

// ---------- "deprem gelmeden önce" panosu ----------
function board(g, w, h, f, E, n, ap) {
  g.fillStyle = "#131a2e"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(120,150,220,.10)"; g.lineWidth = 2; for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const T = (s, x, y, size, col, a = 1, wt = 900) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(wt, size); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = size * 0.15; g.strokeStyle = INKC; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
  if (n === "before") { const a = sm(span(f, SHOT_F.before, SHOT_F.before + 12)); T("EN ÖNEMLİSİ", w / 2, 380, 60, "#c8d2ee", ap(40)); T("DEPREM GELMEDEN ÖNCE", w / 2, 520, 120, ACC, ap(42)); return; }
  T("DEPREM GELMEDEN ÖNCE", w / 2, 110, 54, ACC, 1);
  const items = [[45, "BİNANI TANI", "Zemin + yapım yılı", iconDoc], [52, "DOLAPLARI SABİTLE", "Duvara vidala", iconCab], [55, "DEPREM ÇANTASI", "Hazırla", iconBag], [59, "BULUŞMA NOKTASI", "Ailenle belirle", iconMap]];
  const cur = items.reduce((c, it, i) => (f >= WF(E, it[0]) - 3 ? i : c), 0);
  items.forEach(([wi, title, sub, icon], i) => {
    const a = ap(wi, 12); if (a <= 0.01) return;
    const x = 280 + i * 453, y = 560, on = i === cur, sc = on ? 1 : 0.86;
    g.save(); g.globalAlpha = a * (on ? 1 : 0.7); g.translate(x, y + 20 * (1 - a)); g.scale(sc, sc);
    g.fillStyle = on ? "#1f2a48" : "#182038"; g.beginPath(); g.roundRect(-200, -300, 400, 560, 28); g.fill(); g.strokeStyle = on ? ACC : "#3a4668"; g.lineWidth = on ? 8 : 4; g.stroke();
    g.fillStyle = on ? ACC : "#5a6280"; g.beginPath(); g.arc(-150, -250, 34, 0, 7); g.fill(); g.fillStyle = "#0b0c16"; g.font = FONT(900, 40); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), -150, -247);
    icon(g, 0, -60, f);
    g.fillStyle = "#ffffff"; g.font = FONT(900, 36); g.fillText(title, 0, 150); g.fillStyle = "#a8b2d0"; g.font = FONT(800, 30); g.fillText(sub, 0, 200);
    g.restore();
  });
}
function iconDoc(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = "#eef1f6"; g.fillRect(-90, -120, 180, 230); g.strokeStyle = INKC; g.lineWidth = 6; g.strokeRect(-90, -120, 180, 230); g.fillStyle = "#c8a878"; g.fillRect(-70, 40, 140, 40); g.fillStyle = "#8a8478"; g.fillRect(-40, -60, 80, 100); g.fillStyle = "#2a3350"; for (let i = 0; i < 3; i++) g.fillRect(-28 + (i % 2) * 34, -48 + Math.floor(i / 2) * 34, 20, 22); g.fillStyle = "#2f5fb0"; g.font = FONT(900, 30); g.textAlign = "center"; g.fillText("YIL: ?", 0, -92); g.restore(); }
function iconCab(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = "#c9b48e"; g.fillRect(-120, -140, 240, 260); g.fillStyle = "#6a4630"; g.fillRect(-60, -110, 120, 220); g.strokeStyle = INKC; g.lineWidth = 6; g.strokeRect(-60, -110, 120, 220); g.beginPath(); g.moveTo(0, -110); g.lineTo(0, 110); g.stroke(); g.fillStyle = "#b8bcc8"; for (const s of [-1, 1]) { g.fillRect(s * 30 - 14, -130, 28, 26); g.strokeRect(s * 30 - 14, -130, 28, 26); g.fillStyle = "#3a3a44"; g.beginPath(); g.arc(s * 30, -117, 5, 0, 7); g.fill(); g.fillStyle = "#b8bcc8"; } g.restore(); }
function iconBag(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = "#c0392b"; g.beginPath(); g.roundRect(-90, -90, 180, 200, 30); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke(); g.beginPath(); g.arc(0, -90, 40, Math.PI, 0); g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(-12, -40, 24, 80); g.fillRect(-40, -12, 80, 24); g.fillStyle = "#5aa0d8"; g.fillRect(70, 20, 30, 80); g.strokeRect(70, 20, 30, 80); g.fillStyle = "#3a3a44"; g.fillRect(-110, 30, 30, 70); g.strokeRect(-110, 30, 30, 70); g.restore(); }
function iconMap(g, x, y, f) { g.save(); g.translate(x, y); g.fillStyle = "#cfe0c8"; g.fillRect(-120, -110, 240, 220); g.strokeStyle = INKC; g.lineWidth = 6; g.strokeRect(-120, -110, 240, 220); g.strokeStyle = "#ffffff"; g.lineWidth = 16; g.beginPath(); g.moveTo(-120, 20); g.lineTo(120, -20); g.moveTo(-20, -110); g.lineTo(30, 110); g.stroke(); g.fillStyle = "#7aa060"; g.beginPath(); g.arc(-60, -50, 30, 0, 7); g.fill(); const b = 8 * Math.abs(Math.sin(f / 8)); g.fillStyle = "#c0392b"; g.beginPath(); g.arc(50, -40 - b, 30, Math.PI, 0); g.lineTo(50, 20 - b); g.closePath(); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(50, -40 - b, 11, 0, 7); g.fill(); g.restore(); }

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
