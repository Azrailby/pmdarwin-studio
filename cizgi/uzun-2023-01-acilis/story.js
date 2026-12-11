// 6 Şubat 2023 belgeseli — BÖLÜM 1/9: Soğuk açılış (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// 1999 belgeseliyle aynı dil (aynı oda, saat, silüet, harita), mevsim KIŞ: buğulu cam, kar, sönmüş kalorifer, kalın yorgan.
// "İki büyük deprem" cümlesinde saat 04:17'ye düşer → siyah ekranda "İKİ DEPREM, BİR GÜN" (2 sn) → karlı gece şehir + CTA.
// Saygılı belgesel: kan/yaralı/ceset/gerçek enkaz yok. CTA var (sağ alt), döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 3.6, captions: false };
const BEGEN_KELIME = 56, CTA_Y = 0.068; // "…takip et." (kelime indeksleri words.json: söylendiği gibi, "on bir" = 2 kelime)

// [kelime indeksi, çekim, sn kaydırma]
const PLAN = [[0, "clock"], [1, "winrad"], [6, "bed"], [10, "calendar"], [12, "alarm"], [18, "clock3"], [21, "map"], [30, "clock17"], [44, "night"]];
const BW = -2.5;            // ana oda arka duvar z
const CLK = [-0.35, 2.15, BW + 0.06]; // duvar saati
const WINX = 1.45;          // pencere x
const OUTX = 120;           // dış sahne (karlı şehir)
const MAPX = -60;           // harita
let R = {};

// ---------- yardımcı modeller ----------
function clockFace(g, w, h) {
  g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill();
  g.strokeStyle = "#2a2430"; g.lineWidth = 10; g.stroke();
  g.fillStyle = "#2a2430"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i), w / 2 + Math.sin(a) * w * 0.36, h / 2 - Math.cos(a) * h * 0.36); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 0.45 : 0.43; g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * r0, h / 2 - Math.cos(a) * h * r0); g.lineTo(w / 2 + Math.sin(a) * w * 0.475, h / 2 - Math.cos(a) * h * 0.475); g.stroke(); }
}
// çalar saat kadranı (07:00'a kurulu: küçük kırmızı alarm ibresi 7'de)
function alarmFace(g, w, h) {
  clockFace(g, w, h);
  const c = w / 2, hand = (ang, len, wd, col) => { g.save(); g.translate(c, c); g.rotate(ang); g.strokeStyle = col; g.lineWidth = wd; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len); g.stroke(); g.restore(); };
  hand((7 / 12) * Math.PI * 2, w * 0.3, 12, "#c0392b");
  hand(((4 + 16 / 60) / 12) * Math.PI * 2, w * 0.22, 20, "#2a2430");
  hand((16 / 60) * Math.PI * 2, w * 0.34, 12, "#2a2430");
  g.fillStyle = "#2a2430"; g.beginPath(); g.arc(c, c, 16, 0, 7); g.fill();
}
// pencereden karlı gece: dağlar, apartmanlar, az ışık
function snowPainting(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, "#0a1230"); sky.addColorStop(1, "#2a3a66"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rnd(23);
  g.fillStyle = "#3a4a78"; g.beginPath(); g.moveTo(0, h * 0.5); for (let x = 0; x <= w; x += 30) g.lineTo(x, h * 0.36 - 60 * Math.abs(Math.sin(x / 170)) - 25 * Math.sin(x / 53)); g.lineTo(w, h * 0.6); g.lineTo(0, h * 0.6); g.fill();
  g.fillStyle = "#c8d4f0"; for (let x = 0; x <= w; x += 30) { const y = h * 0.36 - 60 * Math.abs(Math.sin(x / 170)) - 25 * Math.sin(x / 53); g.fillRect(x, y, 30, 10); }
  for (let i = 0; i < 9; i++) {
    const bx = i * (w / 9) + r() * 20, bw = w / 9 - 14, bh = h * (0.18 + r() * 0.22), by = h * 0.78 - bh;
    g.fillStyle = ["#22263a", "#262b40", "#1e2234"][i % 3]; g.fillRect(bx, by, bw, bh);
    g.fillStyle = "#dfe7fa"; g.fillRect(bx - 3, by - 6, bw + 6, 8); // çatıda kar
    for (let yy = by + 14; yy < h * 0.76; yy += 26) for (let xx = bx + 8; xx < bx + bw - 12; xx += 22) { g.fillStyle = r() < 0.07 ? "#ffd27a" : "#141a2e"; g.fillRect(xx, yy, 11, 13); }
  }
  g.fillStyle = "#dfe7fa"; g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 240; i++) { g.beginPath(); g.arc(r() * w, r() * h, 1.5 + r() * 2.5, 0, 7); g.fill(); }
  // buğu: kenarlarda beyazımsı
  const fg = g.createRadialGradient(w / 2, h / 2, h * 0.15, w / 2, h / 2, h * 0.75); fg.addColorStop(0, "rgba(230,240,255,0)"); fg.addColorStop(1, "rgba(230,240,255,.65)"); g.fillStyle = fg; g.fillRect(0, 0, w, h);
}
function calendarTex(g, w, h) {
  g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#2f5fb0"; g.fillRect(0, 0, w, h * 0.3);
  g.fillStyle = "#ffffff"; g.font = "900 70px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ŞUBAT 2023", w / 2, h * 0.15);
  g.fillStyle = "#2a2430"; g.font = "900 250px CizgiFont, Nunito, sans-serif"; g.fillText("6", w / 2, h * 0.6);
  g.font = "900 66px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#2f5fb0"; g.fillText("PAZARTESİ", w / 2, h * 0.88);
}
// güneydoğu haritası: 11 il ışığı. lit: yanan il sayısı (0..11, kesirli)
function regionTex(g, w, h, lit) {
  const P = drawTurkeyBase(g, w, h, SEBOX, { land: "#1b2132", sea: "#0b1226", coast: "#3a4668", other: "#151a28" });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("AKDENİZ", ...P(35.0, 36.05)); g.fillText("SURİYE", ...P(38.6, 36.1));
  const r = rnd(41);
  PROV.forEach(([name, lo, la], i) => {
    const a = clamp01(lit - i); if (a <= 0) return;
    for (let q = 0; q < 26; q++) { const an = r() * 7, d = Math.sqrt(r()); const [x, y] = P(lo + Math.cos(an) * d * 0.16, la + Math.sin(an) * d * 0.1); g.globalAlpha = a; g.fillStyle = "rgba(255,200,110,.25)"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = "#ffe0a0"; g.fillRect(x - 2, y - 2, 4, 4); }
    g.globalAlpha = 1;
    mapDot(g, P, lo, la, name, { col: "#ffd27a", r: 9, size: 30, a, dy: name === "KİLİS" ? 30 : name === "OSMANİYE" ? 30 : -24, align: ["ADANA", "OSMANİYE", "HATAY"].includes(name) ? "right" : "left" });
  });
}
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

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);

  // ================= ana oda (x=0) — 1999'daki odanın kış hâli =================
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#b8b4a0", "#aaa692", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  R.clock = E.group(null, CLK);
  E.cyl(0.36, 0.36, 0.06, M("#6b4428"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 40 });
  E.plane(0.62, 0.62, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.035], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.012, M(col), [0, -0.04, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.17, 0.035, "#1d1a24", 0.045); R.hM = hand(0.25, 0.025, "#1d1a24", 0.055); R.hS = hand(0.27, 0.008, "#c0392b", 0.065);
  E.sphere(0.022, M("#1d1a24"), [0, 0, 0.07], { parent: R.clock });
  S.frame(-1.6, 1.9, BW + 0.04, { w: 0.7, h: 0.5, kind: "landscape" });

  // kapalı, buğulu pencere
  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, snowPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg });
  E.box(0.06, 1.5, 0.08, fr, [0, 0, 0.05], { parent: wg });
  E.box(1.9, 0.08, 0.3, fr, [0, -0.1, 0.12], { parent: wg });
  E.box(2.4, 0.05, 0.05, M("#6b4428"), [WINX, 2.75, BW + 0.2], { center: true });
  E.box(0.5, 2.0, 0.08, M("#d8ccb0"), [WINX - 0.98, 0.72, BW + 0.25]); E.box(0.5, 2.0, 0.08, M("#d8ccb0"), [WINX + 0.98, 0.72, BW + 0.25]);
  // sönmüş kalorifer (pencerenin altında)
  R.rad = E.group(null, [WINX, 0.12, BW + 0.12]);
  for (let i = 0; i < 12; i++) E.box(0.07, 0.62, 0.1, M("#e8e6e0"), [-0.5 + i * 0.09, 0, 0], { parent: R.rad });
  E.box(1.12, 0.05, 0.06, M("#d8d6d0"), [0, 0.6, 0], { parent: R.rad }); E.box(1.12, 0.05, 0.06, M("#d8d6d0"), [0, 0.02, 0], { parent: R.rad });
  E.cyl(0.035, 0.035, 0.14, M("#c8c4bc"), [0.64, 0.05, 0], { parent: R.rad, seg: 10 });
  E.cyl(0.05, 0.05, 0.05, M("#2f5fb0"), [0.64, 0.2, 0], { parent: R.rad, seg: 12 }); // vana

  // komodin + takvim
  S.table(WINX + 1.1, BW + 0.75, { w: 0.6, d: 0.5, h: 0.75, col: "#6b4428" });
  R.cal = [WINX + 1.05, 0.75, BW + 0.75];
  const cg = E.group(null, R.cal); E.box(0.3, 0.03, 0.18, M("#3a3a44"), [0, 0, 0], { parent: cg });
  E.plane(0.28, 0.31, M("#ffffff", { map: canvasTex(E, 512, 560, calendarTex), side: THREE.DoubleSide }), [0, 0.16, 0.02], { parent: cg, rot: [-0.18, 0, 0] });

  // yatak (kalın kış yorganı) + komodin + çalar saat
  R.bed = E.group(null, [-1.85, 0, -1.4]);
  const wd = M("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.5, 0.4, 2.2, wd, [0, 0, 0], { parent: R.bed });
  E.box(1.5, 1.1, 0.1, wd, [0, 0, -1.1], { parent: R.bed });
  E.box(1.42, 0.18, 2.1, M("#e8e4f0"), [0, 0.4, 0], { parent: R.bed });
  E.box(0.9, 0.22, 0.38, M("#f4f0f8"), [0, 0.55, -0.85], { parent: R.bed });
  E.box(1.5, 0.42, 1.95, M("#7a4a5a"), [0, 0.5, 0.12], { parent: R.bed }); // kalın yorgan (başa kadar)
  E.box(1.52, 0.06, 1.95, M("#8e5a6a"), [0, 0.92, 0.12], { parent: R.bed });
  E.box(1.56, 0.5, 0.1, M("#6a3e4e"), [0, 0.42, 1.08], { parent: R.bed }); // ayak ucu sarkan kısım
  E.sphere(0.32, M("#7a4a5a"), [0, 0.92, 0.0], { parent: R.bed, scale: [1.6, 0.7, 2.4] }); // yorganın altındaki beden
  E.sphere(0.13, M("#2a1a10"), [0.0, 0.98, -0.78], { parent: R.bed, scale: [1.2, 0.75, 1] }); // yorgandan taşan saç
  R.stand = E.group(null, [-0.75, 0, -2.15]);
  E.box(0.5, 0.6, 0.45, M("#8a6242", { map: T.wood("#8a6242") }), [0, 0, 0], { parent: R.stand });
  E.cyl(0.05, 0.08, 0.28, M("#d8c8a0"), [-0.15, 0.6, -0.08], { parent: R.stand, seg: 10 });
  E.cone(0.15, 0.17, M("#f4e0b0"), [-0.15, 0.86, -0.08], { parent: R.stand, seg: 14 });
  R.alarm = E.group(R.stand, [0.1, 0.6, 0.06]);
  E.cyl(0.095, 0.095, 0.05, M("#b8262e"), [0, 0.1, 0], { parent: R.alarm, center: true, rot: [Math.PI / 2, 0, 0], seg: 28 });
  E.plane(0.16, 0.16, E.flat("#ffffff", { map: canvasTex(E, 256, 256, alarmFace), transparent: true }), [0, 0.1, 0.027], { parent: R.alarm, noShadow: true }).material.alphaTest = 0.5;
  E.sphere(0.04, M("#c9a24a"), [-0.07, 0.2, 0], { parent: R.alarm, seg: 12 }); E.sphere(0.04, M("#c9a24a"), [0.07, 0.2, 0], { parent: R.alarm, seg: 12 });
  E.box(0.02, 0.05, 0.02, M("#2a2430"), [-0.06, 0, 0], { parent: R.alarm }); E.box(0.02, 0.05, 0.02, M("#2a2430"), [0.06, 0, 0], { parent: R.alarm });
  S.rug(-0.3, 0.2, 2.6, 1.8, "#4a3a5a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 2023 });

  // ================= harita (x=MAPX) =================
  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => regionTex(g, w, h, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 0], { noShadow: true });

  // ================= dış sahne: karlı gece şehir (x=OUTX) =================
  E.plane(220, 160, E.flat("#aebbd8"), [OUTX, 0.01, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  const r = rnd(9);
  const blocks = [[-16, -6, 6, 4, 0.1], [-8, -7, 5, 3, 0.08], [0, -6, 7, 4, 0.06], [8.5, -7, 5, 3, 0.1], [16, -6, 6, 4, 0.08], [-24, -12, 8, 4, 0.05], [24, -12, 7, 4, 0.05], [-4, -22, 9, 4, 0.04], [12, -24, 8, 4, 0.04]];
  blocks.forEach(([x, z, fl, cols, lit], i) => apt(E, OUTX + x, z, { floors: fl, cols, wall: ["#4a4c5a", "#464858", "#505060", "#44485a"][i % 4], seed: 31 + i, lit }));
  E.box(90, 0.04, 6, E.flat("#2a2e3c"), [OUTX, 0.02, 4]);
  for (let i = 0; i < 8; i++) { const Rr = 16 + r() * 10, H = 26 + r() * 18, x = OUTX - 110 + i * 32, z = -95 - r() * 20; E.cone(Rr, H, E.flat(["#2a3456", "#26304e", "#2e385c"][i % 3]), [x, -2, z], { seg: 7 }).castShadow = false; E.cone(Rr * 0.3 + 0.3, H * 0.3, E.flat("#c8d4f0"), [x, -2 + H * 0.7, z], { seg: 7 }).castShadow = false; }
  for (const x of [-12, -3, 6, 14]) { const g = E.group(null, [OUTX + x, 0, 7.4]); E.cyl(0.08, 0.12, 4, E.flat("#22252e"), [0, 0, 0], { parent: g, seg: 8 }); E.box(0.5, 0.5, 0.5, E.flat("#ffe2a0"), [0, 4, 0], { parent: g }); }
  E.sphere(3, E.flat("#e8ecf8"), [OUTX + 40, 55, -170], { seg: 20 });
  for (let i = 0; i < 90; i++) E.sphere(0.3, E.flat("#cfd8ff"), [OUTX - 200 + r() * 400, 45 + r() * 80, -220], { seg: 4 });
}

function setClock(sec) { // 04:00:00'dan itibaren saniye
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2;
  R.hM.rotation.z = -(m / 60) * Math.PI * 2;
  R.hH.rotation.z = -((4 + m / 60) / 12) * Math.PI * 2;
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = null, caption = true;
  const t = f / E.fps;
  // 04:16:20'den akar; "deprem" kelimesinde yelkovan 04:17'ye düşer
  const kf = WF(E, 37);
  setClock(f < kf ? 16 * 60 + 20 + t : 17 * 60 + (f - kf) / E.fps);
  const dateA = 1 - span(f, SHOT_F.winrad + 6, SHOT_F.winrad + 20);
  const date = line("6 ŞUBAT 2023 · KAHRAMANMARAŞ", 120, "#ffffff", 64, dateA, { spacing: 4 });

  switch (sh.name) {
    case "clock": {
      cam = E.camAt(f, [{ f: 0, pos: [CLK[0] + 0.18, CLK[1] - 0.14, CLK[2] + 1.6], look: [CLK[0], CLK[1] - 0.05, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0] + 0.05, CLK[1] - 0.08, CLK[2] + 1.2], look: [CLK[0], CLK[1] - 0.04, CLK[2]], fov: 40 }], { creep: 0.02 });
      focusPt = CLK;
      overlay = all(COLD(0.42), vign(0.45), date, line("04:16", 540, ACC, 120, 1, { x: 1480 }));
      break;
    }
    case "winrad": {
      // buğulu pencereden kar → kamera aşağı, sönmüş kaloriferin üstüne iner
      const c = [WINX, 0.45, BW + 0.12], p = sm(span(f, WF(E, 3) - 6, WF(E, 5) + 6));
      cam = E.camAt(f, [{ f: sh.f0, pos: [WINX - 0.4, 1.65, 0.7], look: [WINX, 1.75, BW], fov: 42 }, { f: WF(E, 3) - 6, pos: [WINX - 0.3, 1.6, 0.6], look: [WINX, 1.7, BW], fov: 42 }, { f: sh.f1, pos: [c[0] - 0.25, 0.68, c[2] + 0.95], look: c, fov: 38 }], { creep: 0.01 });
      focusPt = p < 0.5 ? [WINX, 1.7, BW] : c;
      overlay = all(COLD(0.32 + 0.08 * p), frost(0.35 - 0.1 * p), vign(0.45), date, snow(f, 0.35 * (1 - p), 60, 3, 0.5));
      break;
    }
    case "bed": {
      // yorgan başa kadar çekili: yalnız saçın üstü görünür
      A.push(silhouette("sen", [-1.85, -1.0, -2.0], { bob: 2 * Math.sin(f / 25) }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.0, 1.55, 2.4], look: [-1.85, 0.7, -1.5], fov: 42 }, { f: sh.f1, pos: [-1.25, 1.4, 1.6], look: [-1.85, 0.72, -1.6], fov: 42 }]);
      focusPt = [-1.85, 0.7, -1.6];
      overlay = all(COLD(0.4), vign(0.5));
      break;
    }
    case "calendar": {
      const c = [R.cal[0], R.cal[1] + 0.16, R.cal[2]];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] - 0.2, 1.05, c[2] + 0.85], look: c, fov: 38 }, { f: sh.f1, pos: [c[0] - 0.08, 1.0, c[2] + 0.6], look: c, fov: 38 }], { creep: 0.02 });
      focusPt = c;
      overlay = all(COLD(0.3), vign(0.4));
      break;
    }
    case "alarm": {
      const c = [-0.75 + 0.1, 0.7, -2.15 + 0.06];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.3, 0.86, c[2] + 0.9], look: c, fov: 36 }, { f: sh.f1, pos: [c[0] + 0.12, 0.8, c[2] + 0.55], look: c, fov: 36 }], { creep: 0.005 });
      focusPt = c;
      overlay = all(COLD(0.36), vign(0.5), chip("ÇALAR: 07:00", 1500, 300, 56, "#0b0c16", "#e8ecf6", sm(span(f, WF(E, 15) - 4, WF(E, 15) + 8))));
      break;
    }
    case "clock3": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [CLK[0] - 0.25, CLK[1] - 0.2, CLK[2] + 1.35], look: CLK, fov: 38 }, { f: sh.f1, pos: [CLK[0] - 0.08, CLK[1] - 0.1, CLK[2] + 0.95], look: CLK, fov: 38 }], { creep: 0.01 });
      focusPt = CLK;
      overlay = all(COLD(0.42), vign(0.5));
      break;
    }
    case "map": {
      const lit = 11 * sm(span(f, sh.f0 + 4, WF(E, 23) + 10));
      redraw(R.mapTex, Math.round(lit * 8), (g, w, h) => regionTex(g, w, h, lit));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX + 0.1, 2.5, 5.95], look: [MAPX + 0.1, 2.5, 0], fov: 40 }, { f: sh.f1, pos: [MAPX + 0.2, 2.45, 5.7], look: [MAPX + 0.3, 2.45, 0], fov: 40 }], { creep: 0.01 });
      light = "day";
      const a1 = sm(span(f, WF(E, 21) - 3, WF(E, 21) + 8)), a2 = sm(span(f, WF(E, 24) - 3, WF(E, 24) + 8));
      overlay = all(vign(0.4), chip("11 İL", 330, 130, 90, "#0b0c16", ACC, a1), chip("14 MİLYON İNSAN", 420, 270, 60, "#ffffff", "rgba(8,10,20,.78)", a2));
      break;
    }
    case "clock17": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [CLK[0] + 0.1, CLK[1] - 0.06, CLK[2] + 1.3], look: CLK, fov: 40 }, { f: sh.f1, pos: [CLK[0] + 0.02, CLK[1] - 0.03, CLK[2] + 0.9], look: CLK, fov: 40 }], { creep: 0.004 });
      focusPt = CLK;
      // cümle bitince siyah + başlık kartı (2 sn), ardından gece manzarası
      const endF = WE(E, 38), blk = sm(span(f, endF - 2, endF + 4)), card = span(f, endF + 5, endF + 14) * (1 - span(f, SHOT_F.night - 8, SHOT_F.night));
      overlay = all(COLD(0.42), vign(0.5), line("04:17", 540, "#ff8a6a", 120, span(f, kf - 1, kf + 4), { x: 1480 }), tint("#000000", blk), titleCard("İKİ DEPREM, BİR GÜN", "6 ŞUBAT 2023 · 04:17 · 13:24", card));
      caption = true; // ses sessiz ara bırakmıyor: "Bu hikâyeyi sonuna kadar izle." başlık kartı üstünde okunur
      break;
    }
    case "night": {
      const n0 = SHOT_F.night;
      cam = E.camAt(f, [{ f: n0, pos: [OUTX + 3, 6, 48], look: [OUTX, 10, -20], fov: 46 }, { f: END, pos: [OUTX - 1, 12, 40], look: [OUTX - 1, 16, -60], fov: 46 }], { creep: 0.02 });
      focusPt = [OUTX, 5, -6];
      light = "day";
      const fin = sm(span(f, n0, n0 + 14));
      overlay = all(COLD(0.2), vign(0.5), snow(f, 0.9, 200, 11, 0.8), tint("#000000", 1 - fin));
      break;
    }
  }
  const ov = overlay;
  return finish(f, E, { cam, light, actors: A, focusPt, caption, overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });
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
