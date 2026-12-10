// 17 Ağustos 1999 belgeseli — BÖLÜM 7/10: Sonra ne değişti? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Sade simgeler: takvim (Aralık 1999), sigorta poliçesi, kanun kitabı (2001), baretli mühendis kontrolü, şantiye.
// Son: mahalle — evlerin yaklaşık yarısında yeşil tik, diğerleri gri; "%42 sigortasız".
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.6, captions: false };

const PLAN = [[0, "desk"], [10, "desk2", -3.7], [10, "calendar"], [15, "policy"], [19, "count"], [32, "law"], [39, "site"], [49, "code"], [53, "but"], [59, "hood"]];
const SX = 60, HX = -60; // şantiye, mahalle
const MONTHS = ["AĞUSTOS", "EYLÜL", "EKİM", "KASIM", "ARALIK"];
let R = {};

function calTex(g, w, h, m) {
  g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, w, h); g.fillStyle = m === 4 ? "#2f6fb0" : "#c0392b"; g.fillRect(0, 0, w, h * 0.3);
  g.fillStyle = "#fff"; g.font = FONT(900, 66); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(MONTHS[m] + " 1999", w / 2, h * 0.15);
  g.strokeStyle = "#c8c0b0"; g.lineWidth = 3; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.strokeRect(30 + c * 64, h * 0.36 + r * 64, 56, 56);
  if (m === 4) { g.fillStyle = "#2f6fb0"; g.font = FONT(900, 44); g.fillText("ZORUNLU DEPREM SİGORTASI", w / 2, h * 0.93); }
}
function policyTex(g, w, h, stamp) {
  g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2f6fb0"; g.lineWidth = 10; g.strokeRect(20, 20, w - 40, h - 40);
  g.fillStyle = "#2f6fb0"; g.font = FONT(900, 46); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ZORUNLU DEPREM", w / 2, 110); g.fillText("SİGORTASI", w / 2, 170);
  g.fillStyle = "#8a8a96"; for (let i = 0; i < 9; i++) g.fillRect(70, 250 + i * 48, (w - 140) * (0.5 + ((i * 37) % 50) / 100), 14);
  g.fillStyle = "#1d1a24"; g.font = FONT(800, 30); g.textAlign = "left"; g.fillText("POLİÇE · KONUT", 70, h - 110);
  if (stamp > 0.01) { g.save(); g.globalAlpha = stamp; g.translate(w - 150, h - 150); g.rotate(-0.25); g.scale(1 + 0.4 * (1 - stamp), 1 + 0.4 * (1 - stamp)); g.strokeStyle = "#c0392b"; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 90, 0, 7); g.stroke(); g.fillStyle = "#c0392b"; g.font = FONT(900, 34); g.textAlign = "center"; g.fillText("ARALIK", 0, -14); g.fillText("1999", 0, 26); g.restore(); }
}
function bookTex(g, w, h, o) {
  g.fillStyle = o.col; g.fillRect(0, 0, w, h); g.strokeStyle = "#d8b860"; g.lineWidth = 10; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = "#f4e6b0"; g.font = FONT(900, o.size || 64); g.textAlign = "center"; g.textBaseline = "middle"; o.lines.forEach((s, i) => g.fillText(s, w / 2, h * 0.34 + i * (o.size || 64) * 1.25));
  g.font = FONT(900, 90); g.fillText(o.year, w / 2, h * 0.8);
}
function markTex(g, w, h, ok) {
  g.clearRect(0, 0, w, h); g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 8, 0, 7); g.fillStyle = ok ? "#3faa55" : "#8a8e9a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INKC; g.stroke();
  if (ok) { g.strokeStyle = "#ffffff"; g.lineWidth = 22; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(w * 0.27, h * 0.52); g.lineTo(w * 0.44, h * 0.68); g.lineTo(w * 0.74, h * 0.34); g.stroke(); }
  else { g.fillStyle = "#c8ccd6"; g.fillRect(w * 0.28, h * 0.45, w * 0.44, h * 0.1); }
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.grass("#6a8a4a"), 600, 0.25, [0, -0.03, 0]);
  // ===== masa (x=0) =====
  S.room({ x: 0, z: 0, w: 8, d: 6, h: 3.4, wall: T.wallpaper("#d8ccb0", "#ccbf9f", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: true });
  S.desk(0, -1.6, { col: "#6b4428" });
  R.cal = canvasTex(E, 512, 560, (g, w, h) => calTex(g, w, h, 0));
  const cg = E.group(null, [-0.6, 0.95, -1.75]); E.box(0.36, 0.03, 0.22, M("#3a3a44"), [0, 0, 0], { parent: cg });
  R.calPlane = E.plane(0.34, 0.37, M("#ffffff", { map: R.cal, side: THREE.DoubleSide }), [0, 0.19, 0.02], { parent: cg, rot: [-0.18, 0, 0] });
  R.pol = canvasTex(E, 600, 800, (g, w, h) => policyTex(g, w, h, 0));
  R.polM = E.plane(0.42, 0.56, M("#ffffff", { map: R.pol, side: THREE.DoubleSide }), [0.15, 0.962, -1.2], { rot: [-Math.PI / 2, 0, 0.12] });
  // kanun kitabı + yönetmelik
  const book = (o, pos, rotY) => { const tex = canvasTex(E, 512, 700, (g, w, h) => bookTex(g, w, h, o)); const g = E.group(null, pos, rotY); E.box(0.5, 0.08, 0.68, M("#f4efe0"), [0, 0, 0], { parent: g }); E.box(0.52, 0.02, 0.7, M(o.col), [0, 0.08, 0], { parent: g }); E.plane(0.5, 0.68, M("#ffffff", { map: tex }), [0, 0.101, 0], { parent: g, rot: [-Math.PI / 2, 0, 0] }); return g; };
  R.law = book({ col: "#7a2a2a", lines: ["YAPI", "DENETİMİ", "KANUNU"], year: "2001" }, [0.75, 0.95, -1.6], -0.15);
  R.code = book({ col: "#2a3a6a", lines: ["DEPREM", "YÖNETMELİĞİ"], year: "YENİ", size: 58 }, [-0.1, 0.95, -1.95], 0.2);
  E.cyl(0.05, 0.05, 0.12, M("#2f5fb0"), [-0.95, 0.95, -1.35], { seg: 10 }); // kalemlik
  E.box(0.18, 0.01, 0.02, M("#1d1a24"), [0.35, 0.96, -1.2], { rot: [0, 0.6, 0] }); // kalem
  S.hangLamp(0, 2.9, -1.4, { col: "#3f8a6a", i: 3 });

  // ===== şantiye (x=SX) =====
  const conc = M("#b8b4ac", { map: T.plaster("#b8b4ac") });
  R.stage = [];
  for (let fl = 0; fl < 4; fl++) { const grp = E.group(null, [SX, fl * 3, -6]); for (const x of [-4, 0, 4]) for (const z of [-3, 3]) E.box(0.45, 3, 0.45, conc, [x, 0, z], { parent: grp }); E.box(9, 0.3, 7, conc, [0, 2.85, 0], { parent: grp }); R.stage.push(grp); }
  E.box(10, 0.4, 8, M("#8a8478"), [SX, -0.2, -6]); // temel
  for (let i = 0; i < 6; i++) E.box(0.06, 12, 0.06, M("#c9a23a"), [SX - 5.2 + i * 2.1, 0, -2.4]); // iskele
  for (let i = 0; i < 4; i++) E.box(10.6, 0.06, 0.5, M("#c9a23a"), [SX, 1.5 + i * 3, -2.4]);
  const cr = E.group(null, [SX + 9, 0, -10]); E.box(0.6, 18, 0.6, M("#e8b030"), [0, 0, 0], { parent: cr }); E.box(12, 0.5, 0.5, M("#e8b030"), [-3, 18, 0], { parent: cr });
  S.fence(SX - 10, SX + 10, 8.5, { col: "#e8a030" });
  E.actor("muh", { skin: "#d8b090", shirt: "#e8682a", pants: "#3a3f52", hat: "hardhat", hatCol: "#f4c430", seed: 2001 });
  // ===== mahalle (x=HX) =====
  R.marks = [];
  const r = rnd(42); let k = 0;
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) {
    const x = HX - 20 + i * 5, z = -14 + j * 5.2;
    S.building(x, z, { w: 3.4, d: 3.2, floors: 1 + Math.floor(r() * 2), fh: 2.6, wall: ["#f1e3c6", "#f6c8a2", "#cfe0c8", "#d9e3f0", "#f3d6d9"][Math.floor(r() * 5)], roof: ["#c4553f", "#8a4a3a", "#5a6b8a"][Math.floor(r() * 3)], chimney: false, cols: 2 });
    const ok = r() >= 0.42; // ≈%42 sigortasız (simge)
    const tex = canvasTex(E, 128, 128, (g, w, h) => markTex(g, w, h, ok));
    const m = E.plane(1.6, 1.6, E.flat("#ffffff", { map: tex, transparent: true }), [x, 7.6, z], { noShadow: true, noink: true }); m.material.alphaTest = 0.4; m.userData.bill = true; m.userData.ok = ok; m.userData.i = k++;
    R.marks.push(m);
  }
  for (let i = 0; i < 12; i++) S.tree(HX - 24 + r() * 48, -18 + r() * 34, { s: 0.6 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = [0, 1, -1.6];
  const ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d));
  const n = sh.name, t = f / 30;
  R.marks.forEach((m) => (m.visible = false));
  R.law.position.y = 0.95; R.law.rotation.x = 0;

  switch (n) {
    case "desk": {
      cam = E.camAt(f, [{ f: 0, pos: [0.4, 1.9, 1.6], look: [0, 0.9, -1.6], fov: 44 }, { f: sh.f1, pos: [0.2, 1.7, 0.9], look: [0, 0.95, -1.6], fov: 44 }], { creep: 0.02 });
      overlay = all(vign(0.4), line("1999 SONRASI", 150, "#ffffff", 96, sm(span(f, 6, 20)) * (1 - span(f, sh.f1 - 12, sh.f1)), { spacing: 6 }), line("NE DEĞİŞTİ?", 260, ACC, 64, sm(span(f, 14, 28)) * (1 - span(f, sh.f1 - 12, sh.f1))));
      break;
    }
    case "desk2": {
      // sessiz ara: masadaki belgelerin üzerinden yavaş yan kayma
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.35, 1.4, -0.55], look: [-0.1, 0.98, -1.65], fov: 40 }, { f: sh.f1, pos: [0.85, 1.33, -0.75], look: [-0.35, 0.98, -1.65], fov: 40 }], { creep: 0.01 });
      overlay = all(vign(0.45));
      break;
    }
    case "calendar": {
      const m = Math.min(4, Math.floor(sm(span(f, WF(E, 11), WF(E, 15))) * 4.999));
      redraw(R.cal, m, (g, w, h) => calTex(g, w, h, m));
      const c = [-0.6, 1.13, -1.73];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.15, 1.3, c[2] + 0.95], look: c, fov: 36 }, { f: sh.f1, pos: [c[0] + 0.05, 1.25, c[2] + 0.7], look: c, fov: 36 }], { creep: 0.01 });
      focusPt = c;
      overlay = all(vign(0.4), chip("4 AY SONRA", 1560, 140, 54, "#0b0c16", ACC, ap(12)));
      break;
    }
    case "policy":
    case "count": {
      redraw(R.cal, 4, (g, w, h) => calTex(g, w, h, 4));
      const st = n === "policy" ? ap(17, 6) : 1;
      redraw(R.pol, Math.round(st * 20), (g, w, h) => policyTex(g, w, h, st));
      const c = [0.15, 0.96, -1.2];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.08, 1.85, c[2] + 0.5], look: c, fov: 40 }, { f: sh.f1, pos: [c[0] + 0.04, 1.72, c[2] + 0.38], look: c, fov: 40 }], { creep: 0.005 });
      if (n === "count") cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.5, 1.5, c[2] + 0.9], look: c, fov: 44 }, { f: sh.f1, pos: [c[0] + 0.4, 1.45, c[2] + 0.75], look: c, fov: 44 }], { creep: 0.005 });
      focusPt = c;
      overlay = all(vign(0.4), n === "count" ? all(tint("#05060a", 0.55), chip("1999", 960, 330, 50, "#0b0c16", "#c8d2ee", ap(19)), line("≈ 500.000", 500, "#ffffff", 150, ap(29)), line("SİGORTALI KONUT", 620, "#c8d2ee", 50, ap(25), { spacing: 6 })) : null);
      break;
    }
    case "law":
    case "code":
    case "but": {
      const tgt = n === "code" ? [-0.1, 1.05, -1.95] : [0.75, 1.05, -1.6];
      if (n === "law") { const d = sm(span(f, sh.f0, sh.f0 + 14)); R.law.position.y = 0.95 + 0.25 * (1 - d); R.law.rotation.x = -0.3 * (1 - d); }
      cam = n === "but"
        ? E.camAt(f, [{ f: sh.f0, pos: [tgt[0] + 0.4, 1.7, tgt[2] + 0.8], look: tgt, fov: 42 }, { f: sh.f1, pos: [tgt[0] + 0.3, 1.9, tgt[2] + 0.4], look: tgt, fov: 42 }], { creep: 0.005 })
        : E.camAt(f, [{ f: sh.f0, pos: [tgt[0] + 0.2, 1.75, tgt[2] + 0.75], look: tgt, fov: 40 }, { f: sh.f1, pos: [tgt[0] + 0.1, 1.65, tgt[2] + 0.5], look: tgt, fov: 40 }], { creep: 0.005 });
      focusPt = tgt;
      overlay = all(vign(n === "but" ? 0.6 : 0.4), n === "but" ? all(tint("#05060a", 0.35 * sm(span(f, sh.f0, sh.f1))), line("ANCAK UYGULANDIĞI KADAR", 200, "#ffffff", 72, ap(55))) : null, n === "code" ? chip("YENİLENDİ", 1560, 140, 54, "#0b0c16", GRN, ap(51)) : null);
      break;
    }
    case "site": {
      // mühendis her aşamayı kontrol eder: temel → kolon → kat
      light = "day";
      const stages = [ap(42), ap(44), ap(47)];
      A.push(silhouette("muh", [SX - 2.6, 0, 5.2], { arms: [[10, 4], [40, 70]], prop: { kind: "paper" }, legs: "stand", headTilt: -4 }, { tint: "#4a5070", yaw: -0.5 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 1.2, 1.3, 11], look: [SX - 1.5, 4.2, -4], fov: 50 }, { f: sh.f1, pos: [SX + 0.2, 1.35, 10], look: [SX - 1.8, 4.6, -4], fov: 50 }], { creep: 0.02 });
      focusPt = [SX, 3, -4];
      overlay = all(vign(0.35), checklist(["TEMEL", "KOLONLAR", "KATLAR"], stages), chip("BAĞIMSIZ KONTROL", 960, 120, 50, "#ffffff", "#2f6fb0", ap(45)));
      break;
    }
    case "hood": {
      light = "day";
      const grey = ap(64, 15);
      R.marks.forEach((m) => { m.visible = true; const a = sm(span(f, sh.f0 + 6 + m.userData.i * 0.6, sh.f0 + 14 + m.userData.i * 0.6)); m.scale.setScalar(Math.max(0.01, a) * (m.userData.ok ? 1 : 1 + 0.15 * grey * Math.sin(t * 6))); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 6, 30, 30], look: [HX, 0, -1], fov: 44 }, { f: END, pos: [HX + 2, 26, 25], look: [HX, 0, -1], fov: 44 }], { creep: 0.03 });
      focusPt = [HX, 0, 0];
      overlay = all(vign(0.35), chip("%42 SİGORTASIZ", 960, 130, 66, "#ffffff", "#5a5e6e", grey), legend(ap(61)));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

const checklist = (items, ps) => (g, w, h) => {
  const k = h / 1080, x = 1440 * k, y0 = 250 * k; g.save();
  g.globalAlpha = Math.max(...ps.map((p) => Math.min(1, p * 3))); if (g.globalAlpha <= 0.01) { g.restore(); return; }
  g.fillStyle = "rgba(8,10,20,.68)"; g.beginPath(); g.roundRect(x - 30 * k, y0 - 50 * k, 420 * k, (items.length * 90 + 40) * k, 18 * k); g.fill(); g.globalAlpha = 1;
  items.forEach((s, i) => { const p = ps[i], y = y0 + i * 90 * k; g.globalAlpha = Math.max(0.35, Math.min(1, p * 2)); g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k; g.strokeRect(x, y - 24 * k, 48 * k, 48 * k);
    if (p > 0.01) { g.strokeStyle = GRN; g.lineWidth = 10 * k; g.lineCap = "round"; g.beginPath(); g.moveTo(x + 8 * k, y); g.lineTo(x + 8 * k + 12 * k * Math.min(1, p * 2), y + 14 * k * Math.min(1, p * 2)); if (p > 0.5) g.lineTo(x + 20 * k + 22 * k * (p - 0.5) * 2, y + 14 * k - 34 * k * (p - 0.5) * 2); g.stroke(); }
    g.fillStyle = "#ffffff"; g.font = FONT(900, 44 * k); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, x + 80 * k, y); });
  g.restore();
};
const legend = (a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(8,10,20,.65)"; g.beginPath(); g.roundRect(50 * k, 50 * k, 400 * k, 150 * k, 16 * k); g.fill();
  const row = (y, col, s, ok) => { g.fillStyle = col; g.beginPath(); g.arc(100 * k, y, 24 * k, 0, 7); g.fill(); if (ok) { g.strokeStyle = "#fff"; g.lineWidth = 7 * k; g.beginPath(); g.moveTo(88 * k, y); g.lineTo(97 * k, y + 9 * k); g.lineTo(113 * k, y - 9 * k); g.stroke(); } g.fillStyle = "#fff"; g.font = FONT(800, 36 * k); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, 140 * k, y); };
  row(95 * k, "#3faa55", "SİGORTALI", true); row(155 * k, "#8a8e9a", "SİGORTASIZ", false); g.restore();
};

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
