// 17 Ağustos 1999 belgeseli — BÖLÜM 1/10: Soğuk açılış (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Saygılı belgesel: kan/yaralı/ceset/gerçek enkaz yok. CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
// Son: "sürecek" sonrası 0,5 sn sessiz siyah, ardından 2 sn "45 SANİYE" başlık kartı.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 3.0, captions: false };

// [kelime indeksi, çekim]
const PLAN = [[0, "clock"], [3, "window", -2.1], [5, "bay", 1.0], [7, "sibling"], [11, "calendar"], [13, "room"], [16, "clock3"], [21, "map"], [30, "glass"]];
const BW = -2.5;            // ana oda arka duvar z
const CLK = [-0.35, 2.15, BW + 0.06]; // duvar saati merkezi
const WINX = 1.45;          // pencere x
const SIBX = 30;            // kardeşin odası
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
function bayPainting(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.55); sky.addColorStop(0, "#0a1030"); sky.addColorStop(1, "#24305e"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rnd(17); g.fillStyle = "#cfd8ff"; for (let i = 0; i < 60; i++) g.fillRect(r() * w, r() * h * 0.45, 2, 2);
  g.fillStyle = "#f3efd8"; g.beginPath(); g.arc(w * 0.78, h * 0.16, 26, 0, 7); g.fill();
  g.fillStyle = "#151a36"; g.beginPath(); g.moveTo(0, h * 0.52); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.46 - 30 * Math.sin(x / 90) - 18 * Math.sin(x / 37)); g.lineTo(w, h * 0.56); g.lineTo(0, h * 0.56); g.fill();
  const sea = g.createLinearGradient(0, h * 0.55, 0, h); sea.addColorStop(0, "#1a2550"); sea.addColorStop(1, "#0b1230"); g.fillStyle = sea; g.fillRect(0, h * 0.55, w, h * 0.45);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = h * (0.5 + r() * 0.06); g.fillStyle = r() < 0.75 ? "#ffd27a" : "#fff4d0"; g.fillRect(x, y, 3, 3); g.globalAlpha = 0.35; g.fillRect(x, y + 14 + r() * 30, 2, 10 + r() * 30); g.globalAlpha = 1; }
  // tersane vinçleri (silüet)
  g.strokeStyle = "#0d1128"; g.lineWidth = 5; for (const x0 of [w * 0.18, w * 0.3]) { g.beginPath(); g.moveTo(x0, h * 0.53); g.lineTo(x0, h * 0.36); g.lineTo(x0 + 90, h * 0.36); g.moveTo(x0 - 30, h * 0.36); g.lineTo(x0, h * 0.36); g.stroke(); }
  g.strokeStyle = "rgba(200,210,255,.25)"; g.lineWidth = 2; for (let i = 0; i < 30; i++) { const x = r() * w, y = h * (0.62 + r() * 0.35); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 40, y); g.stroke(); }
}
function calendarTex(g, w, h) {
  g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#c0392b"; g.fillRect(0, 0, w, h * 0.3);
  g.fillStyle = "#ffffff"; g.font = "900 70px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("AĞUSTOS 1999", w / 2, h * 0.15);
  g.fillStyle = "#2a2430"; g.font = "900 230px CizgiFont, Nunito, sans-serif"; g.fillText("17", w / 2, h * 0.6);
  g.font = "900 80px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#c0392b"; g.fillText("SALI", w / 2, h * 0.88);
}
// Marmara haritası. p: sönmüş ışık oranı 0..1
const MBOX = [26.3, 39.85, 31.7, 41.5];
const CITIES = [["İSTANBUL", 28.95, 41.08, 140, 0.35, 0.18], ["İZMİT", 29.92, 40.8, 50, 0.12, 0.06], ["GÖLCÜK", 29.82, 40.69, 30, 0.05, 0.04], ["YALOVA", 29.27, 40.63, 30, 0.07, 0.04], ["ADAPAZARI", 30.4, 40.77, 45, 0.12, 0.07], ["BURSA", 29.06, 40.2, 70, 0.17, 0.08], ["DÜZCE", 31.16, 40.84, 30, 0.08, 0.05], ["TEKİRDAĞ", 27.5, 40.98, 25, 0.08, 0.04]];
function marmaraTex(g, w, h, p) {
  const P = drawTurkeyBase(g, w, h, MBOX, { land: "#1b2132", sea: "#0b1226", coast: "#3a4668", other: "#1b2132" });
  g.fillStyle = "#5a6a90"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("MARMARA DENİZİ", ...P(28.0, 40.68)); g.fillText("KARADENİZ", ...P(29.2, 41.38));
  const r = rnd(99);
  CITIES.forEach(([name, lo, la, n, sx, sy]) => {
    for (let i = 0; i < n; i++) {
      const th = r(); const a = r() * 7, d = Math.sqrt(r());
      const [x, y] = P(lo + Math.cos(a) * d * sx, la + Math.sin(a) * d * sy);
      if (th < p) continue;
      g.fillStyle = "rgba(255,200,110,.25)"; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      g.fillStyle = "#ffe0a0"; g.fillRect(x - 2, y - 2, 4, 4);
    }
    const [x, y] = P(lo, la);
    g.fillStyle = name === "GÖLCÜK" ? "#ffb08a" : "#c8d2ee"; g.font = FONT(800, 30); g.textAlign = "left"; g.fillText(name, x + 14, y - 16);
  });
}
function curtain(E, w, h, col) {
  const THREE = E.THREE, geo = new THREE.PlaneGeometry(w, h, 8, 10); geo.translate(0, -h / 2, 0);
  const m = new THREE.Mesh(geo, E.mat(col, { side: THREE.DoubleSide })); m.userData.base = Float32Array.from(geo.attributes.position.array); E.add(m); return m;
}
function waveCurtain(m, f, amp) {
  const p = m.geometry.attributes.position, b = m.userData.base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; const k = Math.min(1, -y / 1.4); p.setZ(i, k * amp * (0.6 + 0.4 * Math.sin(f / 14 + x * 6)) + 0.04 * Math.sin(x * 22)); }
  p.needsUpdate = true; m.geometry.computeVertexNormals();
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);

  // ================= ana oda (x=0) =================
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#c9b48e", "#bba57d", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]);
  R.clock = E.group(null, CLK);
  E.cyl(0.36, 0.36, 0.06, M("#6b4428"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 40 });
  E.plane(0.62, 0.62, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.035], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.012, M(col), [0, -0.04, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.17, 0.035, "#1d1a24", 0.045); R.hM = hand(0.25, 0.025, "#1d1a24", 0.055); R.hS = hand(0.27, 0.008, "#c0392b", 0.065);
  E.sphere(0.022, M("#1d1a24"), [0, 0, 0.07], { parent: R.clock });
  // çerçeveli aile fotoğrafı yerine sade manzara tablosu (yüz yok)
  S.frame(-1.6, 1.9, BW + 0.04, { w: 0.7, h: 0.5, kind: "landscape" });

  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, bayPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg });
  E.box(1.9, 0.08, 0.3, fr, [0, -0.1, 0.12], { parent: wg });
  R.sash = E.group(wg, [0.72, 0, 0.1]); E.box(0.06, 1.45, 0.05, fr, [-0.03, 0, 0], { parent: R.sash }); E.box(0.06, 1.45, 0.05, fr, [-0.69, 0, 0], { parent: R.sash }); E.box(0.7, 0.06, 0.05, fr, [-0.36, 0, 0], { parent: R.sash }); E.box(0.7, 0.06, 0.05, fr, [-0.36, 1.39, 0], { parent: R.sash });
  R.sash.rotation.y = -1.1;
  E.box(2.4, 0.05, 0.05, M("#6b4428"), [WINX, 2.75, BW + 0.2], { center: true });
  R.curL = curtain(E, 0.55, 2.0, "#e8dcc0"); R.curL.position.set(WINX - 0.95, 2.72, BW + 0.25);
  R.curR = curtain(E, 0.55, 2.0, "#e8dcc0"); R.curR.position.set(WINX + 0.95, 2.72, BW + 0.25);
  // ay ışığı lekesi (zeminde)
  E.plane(1.3, 1.9, E.flat("#bcd0ff", { transparent: true, opacity: 0.12 }), [WINX - 0.35, 0.014, -1.0], { rot: [-Math.PI / 2, 0, 0.2], noink: true, noShadow: true });

  S.table(WINX, BW + 0.55, { w: 1.4, d: 0.7, h: 0.8, col: "#6b4428" });
  R.cal = E.group(null, [WINX - 0.2, 0.8, BW + 0.6]);
  E.box(0.34, 0.03, 0.2, M("#3a3a44"), [0, 0, 0], { parent: R.cal });
  E.plane(0.32, 0.34, M("#ffffff", { map: canvasTex(E, 512, 560, calendarTex), side: THREE.DoubleSide }), [0, 0.18, 0.02], { parent: R.cal, rot: [-0.18, 0, 0] });
  E.box(0.08, 0.22, 0.08, M("#2f5fb0"), [WINX + 0.35, 0.8, BW + 0.55]);
  E.box(0.3, 0.06, 0.22, M("#b8262e"), [WINX + 0.1, 0.8, BW + 0.75], { rot: [0, 0.3, 0] });
  E.cyl(0.11, 0.13, 0.12, M("#3a6a4a"), [WINX + 0.5, 0.8, BW + 0.75], { seg: 14 }); // radyo/saksı
  E.sphere(0.12, M("#4f8f4a"), [WINX + 0.5, 1.02, BW + 0.75], { seg: 12 });

  R.bed = E.group(null, [-1.85, 0, -1.4]);
  const wd = M("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.5, 0.4, 2.2, wd, [0, 0, 0], { parent: R.bed });
  E.box(1.5, 1.1, 0.1, wd, [0, 0, -1.1], { parent: R.bed });
  E.box(1.42, 0.18, 2.1, M("#e8e4f0"), [0, 0.4, 0], { parent: R.bed });
  E.box(0.9, 0.22, 0.38, M("#f4f0f8"), [0, 0.55, -0.85], { parent: R.bed });
  R.blanket = E.box(1.46, 0.28, 1.6, M("#5a7ab0"), [0, 0.52, 0.28], { parent: R.bed });
  R.stand = E.group(null, [-0.75, 0, -2.15]);
  E.box(0.5, 0.6, 0.45, M("#8a6242", { map: T.wood("#8a6242") }), [0, 0, 0], { parent: R.stand });
  E.cyl(0.05, 0.08, 0.28, M("#d8c8a0"), [-0.1, 0.6, -0.05], { parent: R.stand, seg: 10 });
  E.cone(0.15, 0.17, M("#f4e0b0", { emissive: "#6a5020", glow: 0.5 }), [-0.1, 0.86, -0.05], { parent: R.stand, seg: 14 });
  R.glass = E.group(R.stand, [0.12, 0.6, 0.08]);
  E.cyl(0.045, 0.038, 0.13, M("#cfe6f2", { transparent: true, opacity: 0.55 }), [0, 0, 0], { parent: R.glass, seg: 16 });
  R.water = E.cyl(0.04, 0.035, 0.08, M("#6fb0d8"), [0, 0.005, 0], { parent: R.glass, seg: 16 });
  R.ripple = E.cyl(0.039, 0.039, 0.004, M("#bfe4f6"), [0, 0.087, 0], { parent: R.glass, seg: 16, center: true });

  R.cab = E.group(null, [2.75, 0, BW + 0.35]);
  const cw = M("#6a4630", { map: T.wood("#6a4630") });
  E.box(1.2, 2.0, 0.08, cw, [0, 0, -0.26], { parent: R.cab });
  E.box(0.08, 2.0, 0.55, cw, [-0.6, 0, 0], { parent: R.cab }); E.box(0.08, 2.0, 0.55, cw, [0.6, 0, 0], { parent: R.cab });
  E.box(1.2, 0.08, 0.55, cw, [0, 2.0, 0], { parent: R.cab }); E.box(1.2, 0.5, 0.55, cw, [0, 0, 0], { parent: R.cab });
  for (const y of [0.95, 1.45]) E.box(1.12, 0.04, 0.5, cw, [0, y, 0], { parent: R.cab });
  for (const y of [0.99, 1.49]) for (let i = 0; i < 5; i++) E.cyl(0.05, 0.04, 0.16, M(y > 1.2 ? "#d0e8f4" : "#f0e6d0", { transparent: y > 1.2, opacity: 0.7 }), [2.75 - 0.42 + i * 0.21, y, BW + 0.4], { seg: 12 });
  const dL = E.group(R.cab, [-0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [0.29, 0, 0], { parent: dL }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [0.29, 0.14, 0.005], { parent: dL });
  const dR = E.group(R.cab, [0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [-0.29, 0, 0], { parent: dR }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [-0.29, 0.14, 0.005], { parent: dR });
  R.lamp = S.hangLamp(0.4, 2.45, -0.6, { col: "#c9a24a", i: 4 });
  S.rug(-0.3, 0.2, 2.6, 1.8, "#6a3a3a");
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 1999 });

  // ================= kardeşin odası (x=SIBX) =================
  S.room({ x: SIBX, z: 0, w: 6, d: 5, h: 3.0, wall: T.wallpaper("#9fb0c8", "#93a4bc", "dots"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(1.4, 0.4, 2.1, wd, [SIBX + 0.2, 0, -1.4]); E.box(1.4, 1.0, 0.1, wd, [SIBX + 0.2, 0, -2.45]);
  E.box(1.32, 0.18, 2.0, M("#e8e4f0"), [SIBX + 0.2, 0.4, -1.4]);
  E.box(0.85, 0.22, 0.36, M("#f4f0f8"), [SIBX + 0.2, 0.55, -2.2]);
  E.box(1.36, 0.3, 1.5, M("#c87a5a"), [SIBX + 0.2, 0.52, -1.1]);
  E.box(0.45, 0.55, 0.4, M("#8a6242", { map: T.wood("#8a6242") }), [SIBX + 1.25, 0, -2.2]);
  E.sphere(0.16, M("#e8a33c"), [SIBX - 1.6, 0.16, -1.6], { seg: 14 }); // top
  S.shelf(SIBX - 1.9, -2.2, { seed: 8 });
  E.actor("kardes", { skin: "#f0c8a0", shirt: "#d8e0f0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", build: "kid", seed: 1998 });
  R.sibDoor = E.group(null, [SIBX - 1.1, 0, 2.2]);
  E.box(0.12, 2.6, 0.2, M("#e8e0d0"), [0, 0, 0], { parent: R.sibDoor });
  const dl = E.group(R.sibDoor, [0.06, 0, 0]); dl.rotation.y = 1.25; E.box(0.95, 2.5, 0.05, M("#8a5a36", { map: T.wood("#8a5a36") }), [0.47, 0, 0], { parent: dl });
  E.box(3, 2.6, 0.15, M("#2a2630"), [SIBX - 2.65, 0, 2.2]);
  E.plane(1.0, 3.2, E.flat("#ffd89a", { transparent: true, opacity: 0.16 }), [SIBX - 0.3, 0.012, 0.6], { rot: [-Math.PI / 2, 0, 0.25], noink: true, noShadow: true });

  // ================= harita (x=MAPX) =================
  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => marmaraTex(g, w, h, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 0], { noShadow: true });
}

function setClock(sec) { // 03:00:00'dan itibaren saniye
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2;
  R.hM.rotation.z = -(m / 60) * Math.PI * 2;
  R.hH.rotation.z = -((3 + m / 60) / 12) * Math.PI * 2;
}
const NIGHT = (a = 0.38) => tint("#0a1440", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "interior", overlay = null, focusPt = null;
  const t = f / E.fps;
  waveCurtain(R.curL, f, 0.18); waveCurtain(R.curR, f, 0.14);
  setClock(60 + 6 + t); // kare 0 ≈ 03:01:06
  const dateA = 1 - span(f, SHOT_F.window + 3, SHOT_F.window + 18);
  const date = line("17 AĞUSTOS 1999 · GÖLCÜK", 120, "#ffffff", 64, Math.min(dateA, span(f, 4, 22)), { spacing: 4 });

  switch (sh.name) {
    case "clock": {
      cam = E.camAt(f, [{ f: 0, pos: [CLK[0] + 0.18, CLK[1] - 0.14, CLK[2] + 1.7], look: [CLK[0], CLK[1] - 0.05, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0] + 0.05, CLK[1] - 0.08, CLK[2] + 1.25], look: [CLK[0], CLK[1] - 0.04, CLK[2]], fov: 40 }], { creep: 0.02 });
      focusPt = CLK;
      overlay = all(NIGHT(0.4), vign(0.45), date, line("03:01", 540, ACC, 120, span(f, 14, 30), { x: 1480 }));
      break;
    }
    case "window": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [WINX - 0.6, 1.5, 1.0], look: [WINX, 1.75, BW], fov: 42 }, { f: sh.f1, pos: [WINX - 0.2, 1.6, 0.35], look: [WINX + 0.05, 1.8, BW], fov: 42 }]);
      focusPt = [WINX, 1.6, BW];
      overlay = all(NIGHT(0.32), vign(0.4), date);
      break;
    }
    case "bay": {
      // pencereden körfez: uzak ışıklar, tersane vinçleri
      cam = E.camAt(f, [{ f: sh.f0, pos: [WINX + 0.15, 1.85, BW + 1.25], look: [WINX, 1.85, BW], fov: 40 }, { f: sh.f1, pos: [WINX - 0.05, 1.82, BW + 0.95], look: [WINX, 1.82, BW], fov: 40 }], { creep: 0.01 });
      focusPt = [WINX, 1.8, BW];
      overlay = all(NIGHT(0.25), vign(0.5));
      break;
    }
    case "sibling": {
      A.push(silhouette("kardes", [SIBX + 0.2, 0.08, -1.95], { bob: 2 * Math.sin(f / 22) }, { tint: "#1d2030" }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [SIBX - 0.55, 1.35, 3.3], look: [SIBX + 0.2, 0.8, -1.7], fov: 40 }, { f: sh.f1, pos: [SIBX - 0.35, 1.3, 2.4], look: [SIBX + 0.2, 0.8, -1.7], fov: 40 }]);
      focusPt = [SIBX, 0.8, -1.4];
      overlay = all(NIGHT(0.45), vign(0.5));
      break;
    }
    case "calendar": {
      const c = [WINX - 0.2, 0.98, BW + 0.6];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.2, 1.22, c[2] + 1.0], look: c, fov: 38 }, { f: sh.f1, pos: [c[0] + 0.08, 1.18, c[2] + 0.72], look: c, fov: 38 }], { creep: 0.02 });
      focusPt = c;
      overlay = all(NIGHT(0.28), vign(0.4));
      break;
    }
    case "room": {
      A.push(silhouette("sen", [-1.85, -0.62, -2.05], { face: "sleep", blink: 0, bob: 2 * Math.sin(f / 25) }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.75, 3.7], look: [-0.2, 1.2, -1.2], fov: 46 }, { f: sh.f1, pos: [0.25, 1.65, 3.0], look: [-0.3, 1.15, -1.2], fov: 46 }]);
      focusPt = [0, 1, -1.2];
      overlay = all(NIGHT(0.35), vign(0.45));
      break;
    }
    case "clock3": {
      // saniye ibresi ilerler; kamera saate yavaşça yaklaşır
      cam = E.camAt(f, [{ f: sh.f0, pos: [CLK[0] - 0.25, CLK[1] - 0.2, CLK[2] + 1.35], look: [CLK[0], CLK[1], CLK[2]], fov: 38 }, { f: sh.f1, pos: [CLK[0] - 0.08, CLK[1] - 0.1, CLK[2] + 0.95], look: [CLK[0], CLK[1], CLK[2]], fov: 38 }], { creep: 0.01 });
      focusPt = CLK;
      overlay = all(NIGHT(0.42), vign(0.5));
      break;
    }
    case "map": {
      const p = sm(span(f, sh.f0 + 20, sh.f1 - 10));
      redraw(R.mapTex, Math.round(p * 60), (g, w, h) => marmaraTex(g, w, h, p * 0.92));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX + 0.1, 2.45, 5.6], look: [MAPX + 0.1, 2.3, 0], fov: 40 }, { f: sh.f1, pos: [MAPX + 0.5, 2.4, 4.6], look: [MAPX + 0.45, 2.3, 0], fov: 40 }], { creep: 0.03 });
      light = "day";
      const nf = WF(E, 22);
      overlay = all(vign(0.4), chip("≈ 17.500", 1580, 150, 110, "#ffffff", "rgba(8,10,20,.72)", span(f, nf - 3, nf + 8)));
      break;
    }
    case "glass": {
      // durgun su bardağı; söz bitince 0,5 sn siyah, sonra 2 sn "45 SANİYE"
      const g0 = [-0.75 + 0.12, 0.68, -2.15 + 0.08];
      cam = E.camAt(f, [{ f: sh.f0, pos: [g0[0] + 0.35, 0.86, g0[2] + 0.95], look: g0, fov: 36 }, { f: sh.f1, pos: [g0[0] + 0.18, 0.8, g0[2] + 0.6], look: g0, fov: 36 }], { creep: 0.005 });
      focusPt = g0;
      const endF = WE(E, 36), blk = sm(span(f, endF - 4, endF + 3)), card = span(f, endF + 15, endF + 25);
      overlay = all(NIGHT(0.42), vign(0.5), tint("#000000", blk), big45(card));
      return finish(f, E, { cam, light, actors: A, focusPt, overlay, caption: f < endF + 6 });
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

const big45 = (p) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080, sc = 1 + 0.12 * Math.pow(1 - p, 2); g.save(); g.globalAlpha = Math.min(1, p * 1.2); g.translate(w / 2, h * 0.47); g.scale(sc, sc);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = FONT(900, 230 * k); g.fillText("45 SANİYE", 0, 0);
  g.fillStyle = "#8a93ad"; g.font = FONT(800, 44 * k); if (g.letterSpacing !== undefined) g.letterSpacing = 10 * k + "px"; g.fillText("17 AĞUSTOS 1999 · 03:02", 0, 170 * k); g.restore();
};

// ================= ortak (uzun-1999 bölümleri, YATAY 1920x1080) =================
// Çekim planı: PLAN = [[kelime indeksi, ad], ...] — çekim, o kelimenin başlangıcından 3 kare önce başlar.
// Altyazı: motorun kelime kelime altyazısı kapalı (meta.captions=false); tam cümle altyazı phrases.json'dan çizilir.
// Geçiş: bölüm başında ve sonunda 0,4 sn siyahtan/siyaha yumuşak geçiş (birleştirme için).
let SHOTS = null, END = 900, SW = [], SHOT_F = {}, SENT = [];
async function loadPhrases(E) {
  if (E.CAST && E.CAST.FACES) E.CAST.FACES.blank = { eye: "none", brow: [0, 0], mouth: "none" }; // silüet: yüz detayı yok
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
