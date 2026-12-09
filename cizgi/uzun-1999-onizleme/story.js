// 17 Ağustos 1999 — uzun belgesel ÖNİZLEMESİ (YATAY 1920x1080, ~45 sn). PMDARWIN (Barış anlatıcı sesi).
// Saygılı belgesel tonu: kan/yaralı/ceset/gerçek enkaz yok; sade çizim oda, sallanan kamera, düşen eşya.
// CTA ve döngü sonu YOK (PLAN.md): son çekim kararmayla biter.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.2, capStyle: { size: 44, y: 0.87 } };

// cümle başına çekim
const NAMES = ["clock", "window", "sibling", "calendar", "room", "map", "black45", "clock2", "glass", "glass2", "bed", "s1", "s5", "s10", "s20", "dark"];
const INKC = "#0b0c16", ACC = "#ffcf5a";
const BW = -2.5;            // ana oda arka duvar z
const CLK = [-0.35, 2.15, BW + 0.06]; // duvar saati merkezi
const WINX = 1.45;          // pencere x
const SIBX = 30;            // kardeşin odası
const MAPX = -60;           // harita
let R = {};

// ---------- yardımcı modeller ----------
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.userData = { c, g, draw, key: null }; return t; }
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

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
  // karşı kıyı tepeleri
  g.fillStyle = "#151a36"; g.beginPath(); g.moveTo(0, h * 0.52); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.46 - 30 * Math.sin(x / 90) - 18 * Math.sin(x / 37)); g.lineTo(w, h * 0.56); g.lineTo(0, h * 0.56); g.fill();
  // körfez suyu
  const sea = g.createLinearGradient(0, h * 0.55, 0, h); sea.addColorStop(0, "#1a2550"); sea.addColorStop(1, "#0b1230"); g.fillStyle = sea; g.fillRect(0, h * 0.55, w, h * 0.45);
  // kıyı ışıkları + yansımaları
  for (let i = 0; i < 70; i++) { const x = r() * w, y = h * (0.5 + r() * 0.06); g.fillStyle = r() < 0.75 ? "#ffd27a" : "#fff4d0"; g.fillRect(x, y, 3, 3); g.globalAlpha = 0.35; g.fillRect(x, y + 14 + r() * 30, 2, 10 + r() * 30); g.globalAlpha = 1; }
  g.strokeStyle = "rgba(200,210,255,.25)"; g.lineWidth = 2; for (let i = 0; i < 30; i++) { const x = r() * w, y = h * (0.62 + r() * 0.35); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 40, y); g.stroke(); }
}
function calendarTex(g, w, h) {
  g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#c0392b"; g.fillRect(0, 0, w, h * 0.3);
  g.fillStyle = "#ffffff"; g.font = "900 70px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("AĞUSTOS 1999", w / 2, h * 0.15);
  g.fillStyle = "#2a2430"; g.font = "900 230px CizgiFont, Nunito, sans-serif"; g.fillText("17", w / 2, h * 0.6);
  g.font = "900 80px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#c0392b"; g.fillText("SALI", w / 2, h * 0.88);
}
// Marmara haritası (kaba). p: sönmüş ışık oranı 0..1
const LON0 = 26.3, LON1 = 31.7, LAT0 = 39.85, LAT1 = 41.5;
const MP = (lon, lat, w, h) => [((lon - LON0) / (LON1 - LON0)) * w, ((LAT1 - lat) / (LAT1 - LAT0)) * h];
const SEA = [[26.65, 40.42], [26.95, 40.62], [27.25, 40.95], [27.7, 40.98], [28.2, 41.0], [28.65, 40.97], [28.98, 41.0], [29.1, 40.88], [29.35, 40.8], [29.6, 40.77], [29.9, 40.77], [29.95, 40.73], [29.75, 40.71], [29.55, 40.7], [29.35, 40.66], [29.2, 40.6], [29.05, 40.43], [28.85, 40.42], [28.75, 40.4], [28.4, 40.4], [28.05, 40.37], [27.8, 40.33], [27.5, 40.33], [27.25, 40.42], [26.85, 40.3], [26.6, 40.18], [26.4, 40.05], [26.55, 40.3]];
const CITIES = [["İSTANBUL", 28.95, 41.08, 140, 0.35, 0.18], ["İZMİT", 29.92, 40.8, 50, 0.12, 0.06], ["GÖLCÜK", 29.82, 40.69, 30, 0.05, 0.04], ["YALOVA", 29.27, 40.63, 30, 0.07, 0.04], ["ADAPAZARI", 30.4, 40.77, 45, 0.12, 0.07], ["BURSA", 29.06, 40.2, 70, 0.17, 0.08], ["DÜZCE", 31.16, 40.84, 30, 0.08, 0.05], ["TEKİRDAĞ", 27.5, 40.98, 25, 0.08, 0.04]];
function mapTex(g, w, h, p) {
  g.fillStyle = "#1b2132"; g.fillRect(0, 0, w, h);
  // Karadeniz (üst kenar)
  g.fillStyle = "#0b1226"; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * 0.06); for (let x = w; x >= 0; x -= 30) g.lineTo(x, h * (0.05 + 0.03 * Math.sin(x / 140))); g.fill();
  g.fillStyle = "#0b1226"; g.beginPath(); SEA.forEach(([lo, la], i) => { const [x, y] = MP(lo, la, w, h); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill();
  g.strokeStyle = "#3a4668"; g.lineWidth = 3; g.stroke();
  // boğaz
  g.strokeStyle = "#0b1226"; g.lineWidth = 10; g.beginPath(); g.moveTo(...MP(29.0, 41.0, w, h)); g.lineTo(...MP(29.08, 41.2, w, h)); g.stroke();
  // fay hattı (sade kesikli çizgi)
  g.strokeStyle = "rgba(255,120,90,.55)"; g.setLineDash([16, 12]); g.lineWidth = 4; g.beginPath(); g.moveTo(...MP(27.0, 40.75, w, h)); g.lineTo(...MP(28.6, 40.82, w, h)); g.lineTo(...MP(29.4, 40.73, w, h)); g.lineTo(...MP(30.3, 40.72, w, h)); g.lineTo(...MP(31.2, 40.8, w, h)); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#5a6a90"; g.font = "800 34px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.fillText("MARMARA DENİZİ", ...MP(28.0, 40.68, w, h)); g.fillText("KARADENİZ", w * 0.55, h * 0.035 + 10);
  // şehir ışıkları
  const r = rnd(99);
  CITIES.forEach(([name, lo, la, n, sx, sy]) => {
    for (let i = 0; i < n; i++) {
      const th = r(); const a = r() * 7, d = Math.sqrt(r());
      const [x, y] = MP(lo + Math.cos(a) * d * sx, la + Math.sin(a) * d * sy, w, h);
      if (th < p) continue; // söndü
      g.fillStyle = "rgba(255,200,110,.25)"; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      g.fillStyle = "#ffe0a0"; g.fillRect(x - 2, y - 2, 4, 4);
    }
    const [x, y] = MP(lo, la, w, h);
    g.fillStyle = name === "GÖLCÜK" ? "#ffb08a" : "#c8d2ee"; g.font = "800 30px CizgiFont, Nunito, sans-serif"; g.textAlign = "left"; g.fillText(name, x + 14, y - 16);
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

export function build(E) {
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.planks("#4a3a32"), 600, 0.3, [0, -0.03, 0]);

  // ================= ana oda (x=0) =================
  S.room({ x: 0, z: 0, w: 7, d: 5, h: 3.0, wall: T.wallpaper("#c9b48e", "#bba57d", "stripe"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(7, 0.06, 5, M("#d8cbb0"), [0, 3.0, 0]); // tavan
  // duvar saati
  R.clock = E.group(null, CLK);
  E.cyl(0.36, 0.36, 0.06, M("#6b4428"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 40 });
  E.plane(0.62, 0.62, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.035], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.012, M(col), [0, -0.04, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.17, 0.035, "#1d1a24", 0.045); R.hM = hand(0.25, 0.025, "#1d1a24", 0.055); R.hS = hand(0.27, 0.008, "#c0392b", 0.065);
  E.sphere(0.022, M("#1d1a24"), [0, 0, 0.07], { parent: R.clock });

  // pencere (açık) + boyalı körfez manzarası
  const wg = E.group(null, [WINX, 1.05, BW + 0.02]);
  E.plane(1.4, 1.5, E.flat("#ffffff", { map: canvasTex(E, 768, 820, bayPainting) }), [0, 0.75, 0.01], { parent: wg, noShadow: true });
  const fr = M("#efe9dc");
  E.box(1.6, 0.1, 0.12, fr, [0, -0.05, 0.04], { parent: wg }); E.box(1.6, 0.1, 0.12, fr, [0, 1.5, 0.04], { parent: wg });
  E.box(0.1, 1.6, 0.12, fr, [-0.75, -0.05, 0.04], { parent: wg }); E.box(0.1, 1.6, 0.12, fr, [0.75, -0.05, 0.04], { parent: wg });
  E.box(1.9, 0.08, 0.3, fr, [0, -0.1, 0.12], { parent: wg }); // denizlik
  R.sash = E.group(wg, [0.72, 0, 0.1]); E.box(0.06, 1.45, 0.05, fr, [-0.03, 0, 0], { parent: R.sash }); E.box(0.06, 1.45, 0.05, fr, [-0.69, 0, 0], { parent: R.sash }); E.box(0.7, 0.06, 0.05, fr, [-0.36, 0, 0], { parent: R.sash }); E.box(0.7, 0.06, 0.05, fr, [-0.36, 1.39, 0], { parent: R.sash });
  R.sash.rotation.y = -1.1;
  E.box(2.4, 0.05, 0.05, M("#6b4428"), [WINX, 2.75, BW + 0.2], { center: true }); // korniş
  R.curL = curtain(E, 0.55, 2.0, "#e8dcc0"); R.curL.position.set(WINX - 0.95, 2.72, BW + 0.25);
  R.curR = curtain(E, 0.55, 2.0, "#e8dcc0"); R.curR.position.set(WINX + 0.95, 2.72, BW + 0.25);

  // masa + takvim (pencerenin altında)
  S.table(WINX, BW + 0.55, { w: 1.4, d: 0.7, h: 0.8, col: "#6b4428" });
  R.cal = E.group(null, [WINX - 0.2, 0.8, BW + 0.6]);
  E.box(0.34, 0.03, 0.2, M("#3a3a44"), [0, 0, 0], { parent: R.cal });
  E.plane(0.32, 0.34, M("#ffffff", { map: canvasTex(E, 512, 560, calendarTex), side: THREE.DoubleSide }), [0, 0.18, 0.02], { parent: R.cal, rot: [-0.18, 0, 0] });
  E.box(0.08, 0.22, 0.08, M("#2f5fb0"), [WINX + 0.35, 0.8, BW + 0.55]); // kalemlik
  E.box(0.3, 0.06, 0.22, M("#b8262e"), [WINX + 0.1, 0.8, BW + 0.75], { rot: [0, 0.3, 0] }); // kitap

  // yatak (z ekseni boyunca, başucu arka duvarda)
  R.bed = E.group(null, [-1.85, 0, -1.4]);
  const wd = M("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.5, 0.4, 2.2, wd, [0, 0, 0], { parent: R.bed });
  E.box(1.5, 1.1, 0.1, wd, [0, 0, -1.1], { parent: R.bed });
  E.box(1.42, 0.18, 2.1, M("#e8e4f0"), [0, 0.4, 0], { parent: R.bed });
  E.box(0.9, 0.22, 0.38, M("#f4f0f8"), [0, 0.55, -0.85], { parent: R.bed });
  R.blanket = E.box(1.46, 0.28, 1.6, M("#5a7ab0"), [0, 0.52, 0.28], { parent: R.bed });
  // komodin + abajur + su bardağı
  R.stand = E.group(null, [-0.75, 0, -2.15]);
  E.box(0.5, 0.6, 0.45, M("#8a6242", { map: T.wood("#8a6242") }), [0, 0, 0], { parent: R.stand });
  E.cyl(0.05, 0.08, 0.28, M("#d8c8a0"), [-0.1, 0.6, -0.05], { parent: R.stand, seg: 10 });
  E.cone(0.15, 0.17, M("#f4e0b0", { emissive: "#6a5020", glow: 0.5 }), [-0.1, 0.86, -0.05], { parent: R.stand, seg: 14 });
  R.glass = E.group(R.stand, [0.12, 0.6, 0.08]);
  E.cyl(0.045, 0.038, 0.13, M("#cfe6f2", { transparent: true, opacity: 0.55 }), [0, 0, 0], { parent: R.glass, seg: 16 });
  R.water = E.cyl(0.04, 0.035, 0.08, M("#6fb0d8"), [0, 0.005, 0], { parent: R.glass, seg: 16 });
  R.ripple = E.cyl(0.039, 0.039, 0.004, M("#bfe4f6"), [0, 0.087, 0], { parent: R.glass, seg: 16, center: true });

  // vitrinli dolap (sağ), kapaklar menteşeli
  R.cab = E.group(null, [2.75, 0, BW + 0.35]);
  const cw = M("#6a4630", { map: T.wood("#6a4630") });
  E.box(1.2, 2.0, 0.08, cw, [0, 0, -0.26], { parent: R.cab });
  E.box(0.08, 2.0, 0.55, cw, [-0.6, 0, 0], { parent: R.cab }); E.box(0.08, 2.0, 0.55, cw, [0.6, 0, 0], { parent: R.cab });
  E.box(1.2, 0.08, 0.55, cw, [0, 2.0, 0], { parent: R.cab }); E.box(1.2, 0.5, 0.55, cw, [0, 0, 0], { parent: R.cab });
  for (const y of [0.95, 1.45]) E.box(1.12, 0.04, 0.5, cw, [0, y, 0], { parent: R.cab });
  R.cups = [];
  for (const y of [0.99, 1.49]) for (let i = 0; i < 5; i++) { const c = E.group(R.cab, [-0.42 + i * 0.21, y, 0.05]); E.cyl(0.05, 0.04, 0.16, M(y > 1.2 ? "#d0e8f4" : "#f0e6d0", { transparent: y > 1.2, opacity: 0.7 }), [0, 0, 0], { parent: c, seg: 12 }); c.userData.home = [c.position.x, c.position.y, c.position.z]; R.cups.push(c); }
  R.doorL = E.group(R.cab, [-0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [0.29, 0, 0], { parent: R.doorL }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [0.29, 0.14, 0.005], { parent: R.doorL });
  R.doorR = E.group(R.cab, [0.58, 0.5, 0.28]); E.box(0.58, 1.48, 0.04, cw, [-0.29, 0, 0], { parent: R.doorR }); E.box(0.42, 1.2, 0.045, M("#a8d0e6", { transparent: true, opacity: 0.45 }), [-0.29, 0.14, 0.005], { parent: R.doorR });
  // tavan lambası (titreyip sönecek)
  R.lamp = S.hangLamp(0.4, 2.45, -0.6, { col: "#c9a24a", i: 4 });
  R.lampLight = R.lamp.children.find((c) => c.isPointLight);
  R.lampBulb = R.lamp.children.find((c) => c.isMesh && c.geometry.type === "SphereGeometry");
  S.rug(-0.3, 0.2, 2.6, 1.8, "#6a3a3a");

  // anlatıcı "sen": silüet kart (yüz görünmez)
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 1999 });

  // ================= kardeşin odası (x=SIBX) =================
  S.room({ x: SIBX, z: 0, w: 6, d: 5, h: 3.0, wall: T.wallpaper("#9fb0c8", "#93a4bc", "dots"), floor: T.planks("#7a5a3e"), door: false, window: false });
  E.box(1.4, 0.4, 2.1, wd, [SIBX + 0.2, 0, -1.4]); E.box(1.4, 1.0, 0.1, wd, [SIBX + 0.2, 0, -2.45]);
  E.box(1.32, 0.18, 2.0, M("#e8e4f0"), [SIBX + 0.2, 0.4, -1.4]);
  E.box(0.85, 0.22, 0.36, M("#f4f0f8"), [SIBX + 0.2, 0.55, -2.2]);
  E.box(1.36, 0.3, 1.5, M("#c87a5a"), [SIBX + 0.2, 0.52, -1.1]);
  E.box(0.45, 0.55, 0.4, M("#8a6242", { map: T.wood("#8a6242") }), [SIBX + 1.25, 0, -2.2]);
  E.actor("kardes", { skin: "#f0c8a0", shirt: "#d8e0f0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", build: "kid", seed: 1998 });
  // aralık kapı (ön planda kapı kanadı + kasa)
  R.sibDoor = E.group(null, [SIBX - 1.1, 0, 2.2]);
  E.box(0.12, 2.6, 0.2, M("#e8e0d0"), [0, 0, 0], { parent: R.sibDoor });
  const dl = E.group(R.sibDoor, [0.06, 0, 0]); dl.rotation.y = 1.25; E.box(0.95, 2.5, 0.05, M("#8a5a36", { map: T.wood("#8a5a36") }), [0.47, 0, 0], { parent: dl });
  E.box(3, 2.6, 0.15, M("#2a2630"), [SIBX - 2.65, 0, 2.2]); // koridor duvarı (karanlık)
  R.sibLight = E.plane(1.0, 3.2, E.flat("#ffd89a", { transparent: true, opacity: 0.16 }), [SIBX - 0.3, 0.012, 0.6], { rot: [-Math.PI / 2, 0, 0.25], noink: true, noShadow: true });

  // ================= harita (x=MAPX) =================
  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => mapTex(g, w, h, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 0], { noShadow: true });
}

// ---------- kare ----------
function reset() {
  for (const c of R.cups) { c.position.set(...c.userData.home); c.rotation.set(0, 0, 0); }
  R.doorL.rotation.set(0, 0, 0); R.doorR.rotation.set(0, 0, 0);
  R.bed.position.set(-1.85, 0, -1.4); R.bed.rotation.set(0, 0, 0);
  R.glass.position.set(0.12, 0.6, 0.08); R.glass.rotation.set(0, 0, 0); R.ripple.scale.set(1, 1, 1);
  R.lamp.rotation.set(0, 0, 0); R.lampLight.intensity = 4; R.lampBulb.visible = true;
}
function setClock(sec) { // sec: 03:00:00'dan itibaren saniye
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2;
  R.hM.rotation.z = -(m / 60) * Math.PI * 2;
  R.hH.rotation.z = -((3 + m / 60) / 12) * Math.PI * 2;
}
const quakeAmp = (f, E) => {
  // sarsıntı genliği: "bed" başından artar, s10'da en güçlü, s20 sonrası yavaş azalır
  const b = SHOT_F.bed ?? 1e9, s5 = SHOT_F.s5 ?? 1e9, s10 = SHOT_F.s10 ?? 1e9, d = SHOT_F.dark ?? 1e9;
  if (f < b) return 0;
  return E.X.keyed(f, [[b, 0.25], [s5, 0.55], [s10, 1.0], [d, 0.9], [END, 0.5]]);
};
function shakeCam(cam, f, a) {
  if (a <= 0) return cam;
  const n = (k, s) => Math.sin(f * k + s) * 0.6 + Math.sin(f * k * 2.3 + s * 1.7) * 0.4;
  cam.pos = [cam.pos[0] + n(1.9, 1) * 0.06 * a, cam.pos[1] + n(2.4, 2) * 0.045 * a, cam.pos[2] + n(1.6, 3) * 0.03 * a];
  cam.look = [cam.look[0] + n(1.7, 4) * 0.05 * a, cam.look[1] + n(2.1, 5) * 0.04 * a, cam.look[2]];
  cam.roll = (cam.roll || 0) + n(1.3, 6) * 0.035 * a;
  return cam;
}
function jiggleRoom(f, a) {
  if (a <= 0) return;
  const n = (k, s) => Math.sin(f * k + s);
  R.bed.position.x = -1.85 + n(2.2, 1) * 0.04 * a; R.bed.position.z = -1.4 + n(1.8, 2) * 0.03 * a; R.bed.rotation.y = n(1.5, 3) * 0.02 * a;
  R.lamp.rotation.z = n(0.35, 1) * 0.25 * a; R.lamp.rotation.x = n(0.27, 2) * 0.15 * a;
  R.glass.position.x = 0.12 + n(3.1, 4) * 0.006 * a;
  R.ripple.scale.set(1, 1 + 4 * a * Math.abs(n(4, 1)), 1);
  R.doorL.rotation.y = -0.06 * a * (0.5 + 0.5 * n(1.1, 1)); R.doorR.rotation.y = 0.06 * a * (0.5 + 0.5 * n(1.3, 2));
}

const NIGHT = (a = 0.38) => tint("#0a1440", a);
const silhouette = (pos, st, o = {}) => ({ id: "sen", pos, st, tint: "#1a1d2c", blob: false, ...o });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, overlay = null, focusPt = null, fade = 1, caption = true;
  reset();
  const t = f / E.fps;
  R.curL.visible = R.curR.visible = true;
  waveCurtain(R.curL, f, 0.18); waveCurtain(R.curR, f, 0.14);
  // saat: kare 0 = 03:01:12 civarı; clock2'de 03:01:58'den 03:02'ye
  setClock(60 + 12 + t);
  const qa = quakeAmp(f, E);
  jiggleRoom(f, qa);
  const date = (a = 1) => line("17 AĞUSTOS 1999 · GÖLCÜK", 110, "#ffffff", 64, a);

  switch (sh.name) {
    case "clock": {
      cam = E.camAt(f, [{ f: 0, pos: [CLK[0] + 0.15, CLK[1] - 0.12, CLK[2] + 1.55], look: [CLK[0], CLK[1] - 0.05, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0] + 0.05, CLK[1] - 0.08, CLK[2] + 1.25], look: [CLK[0], CLK[1] - 0.04, CLK[2]], fov: 40 }], { creep: 0.02 });
      focusPt = CLK;
      overlay = all(NIGHT(0.4), date());
      break;
    }
    case "window": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [WINX - 0.5, 1.55, 0.9], look: [WINX, 1.75, BW], fov: 42 }, { f: sh.f1, pos: [WINX - 0.25, 1.6, 0.4], look: [WINX, 1.8, BW], fov: 42 }]);
      focusPt = [WINX, 1.6, BW];
      overlay = all(NIGHT(0.32), date(1 - X.span(f, sh.f0 + 3, sh.f0 + 18)));
      break;
    }
    case "sibling": {
      A.push({ id: "kardes", pos: [SIBX + 0.2, 0.08, -1.95], st: { face: "sleep", blink: 0 }, tint: "#1d2030", blob: false });
      cam = E.camAt(f, [{ f: sh.f0, pos: [SIBX - 0.5, 1.35, 3.2], look: [SIBX + 0.2, 0.8, -1.7], fov: 40 }, { f: sh.f1, pos: [SIBX - 0.35, 1.3, 2.4], look: [SIBX + 0.2, 0.8, -1.7], fov: 40 }]);
      focusPt = [SIBX, 0.8, -1.4];
      overlay = all(NIGHT(0.45));
      break;
    }
    case "calendar": {
      const c = [WINX - 0.2, 0.98, BW + 0.6];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] + 0.15, 1.2, c[2] + 0.95], look: c, fov: 38 }, { f: sh.f1, pos: [c[0] + 0.1, 1.18, c[2] + 0.75], look: c, fov: 38 }], { creep: 0.02 });
      focusPt = c;
      overlay = all(NIGHT(0.28));
      break;
    }
    case "room": {
      A.push(silhouette([-1.85, -0.62, -2.05], { face: "sleep", blink: 0 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 3.6], look: [0, 1.2, -1.2], fov: 46 }, { f: sh.f1, pos: [0.2, 1.65, 3.0], look: [0, 1.15, -1.2], fov: 46 }]);
      focusPt = [0, 1, -1.2];
      overlay = all(NIGHT(0.35));
      break;
    }
    case "map": {
      const p = X.smooth(X.span(f, sh.f0 + 10, sh.f1 - 10));
      const key = Math.round(p * 60);
      if (R.mapTex.userData.key !== key) { R.mapTex.userData.key = key; mapTex(R.mapTex.userData.g, 1600, 900, p * 0.92); R.mapTex.needsUpdate = true; }
      cam = E.camAt(f, [{ f: sh.f0, pos: [MAPX + 0.15, 2.6, 5.8], look: [MAPX + 0.1, 2.55, 0], fov: 40 }, { f: sh.f1, pos: [MAPX + 0.3, 2.55, 5.2], look: [MAPX + 0.25, 2.5, 0], fov: 40 }], { creep: 0.03 });
      R.curL.visible = R.curR.visible = false;
      light = "day";
      const nIdx = E.words.findIndex((w, i) => i >= SW[sh.i] && /17\.500|on/.test(w.w));
      const nf = nIdx >= 0 ? WF(E, nIdx) : sh.f0 + 40;
      overlay = all(numberBox("≈17.500", X.span(f, nf - 3, nf + 8)));
      break;
    }
    case "black45": {
      cam = { pos: [MAPX, 2.5, 6], look: [MAPX, 2.5, 0], fov: 40 };
      const nIdx = E.words.findIndex((w, i) => i >= SW[sh.i] && /^(45|kırk)/i.test(w.w));
      const nf = nIdx >= 0 ? WF(E, nIdx) : sh.f0 + 20;
      overlay = all(tint("#000000", 1), big45(X.span(f, nf - 2, nf + 10)));
      break;
    }
    case "clock2": {
      // 03:01:58 → 03:02:00 ("iki" kelimesinde yelkovan düşer)
      const kIdx = SW[sh.i] + 2, kf = WF(E, kIdx);
      const secs = 60 + 58 + X.clamp((f - kf + 60) / 30, 0, 2.2);
      setClock(secs);
      cam = E.camAt(f, [{ f: sh.f0, pos: [CLK[0] + 0.1, CLK[1] + 0.02, CLK[2] + 1.6], look: [CLK[0], CLK[1] + 0.12, CLK[2]], fov: 40 }, { f: sh.f1, pos: [CLK[0], CLK[1] + 0.04, CLK[2] + 1.4], look: [CLK[0], CLK[1] + 0.12, CLK[2]], fov: 40 }], { creep: 0 });
      focusPt = CLK;
      overlay = all(NIGHT(0.4), line("03:02", 110, ACC, 90, X.span(f, kf - 2, kf + 6)));
      break;
    }
    case "glass": {
      const a = 0.12 + 0.2 * X.span(f, sh.f0, sh.f1);
      R.ripple.scale.set(1, 1 + 6 * a * Math.abs(Math.sin(f * 2.1)), 1); R.glass.position.x = 0.12 + Math.sin(f * 3.3) * 0.004 * a * 3;
      const g = [-0.75 + 0.12, 0.68, -2.15 + 0.08];
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [g[0] + 0.25, 0.82, g[2] + 0.75], look: g, fov: 36 }, { f: sh.f1, pos: [g[0] + 0.2, 0.8, g[2] + 0.6], look: g, fov: 36 }], { creep: 0.01 }), f, a * 0.6);
      focusPt = g;
      overlay = all(NIGHT(0.4));
      break;
    }
    case "glass2": {
      const a = 0.25 + 0.15 * X.span(f, sh.f0, sh.f1);
      jiggleRoom(f, a);
      A.push(silhouette([-1.85, -0.62, -2.05], { face: "sleep", blink: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.0, 0.4], look: [-0.9, 0.85, -2.1], fov: 42 }, { f: sh.f1, pos: [0.3, 1.05, 0.2], look: [-1.0, 0.85, -2.1], fov: 42 }]), f, a * 0.6);
      focusPt = [-0.75, 0.7, -2.1];
      overlay = all(NIGHT(0.4));
      break;
    }
    case "bed": {
      A.push(silhouette([-1.85 + (R.bed.position.x + 1.85), -0.62, -2.05], { face: "sleep", blink: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [-1.6, 1.6, 2.4], look: [-1.8, 0.75, -1.4], fov: 42 }, { f: sh.f1, pos: [-1.55, 1.55, 2.0], look: [-1.8, 0.75, -1.4], fov: 42 }]), f, qa);
      focusPt = [-1.85, 0.7, -1.4];
      overlay = all(NIGHT(0.38));
      break;
    }
    case "s1": {
      const up = X.smooth(X.span(f, sh.f0 + 4, sh.f0 + 30));
      A.push(silhouette([-1.85 + (R.bed.position.x + 1.85), -0.62 + up * 0.5, -2.05 + up * 0.25], { face: "shock", blink: 0, arms: up > 0.5 ? "reach" : "hang", tilt: 3 * Math.sin(f / 4) * qa }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [-1.3, 1.45, 1.4], look: [-1.85, 1.0, -1.7], fov: 42 }, { f: sh.f1, pos: [-1.25, 1.4, 1.1], look: [-1.85, 1.0, -1.7], fov: 42 }]), f, qa);
      focusPt = [-1.85, 1, -1.8];
      overlay = all(NIGHT(0.38), counter("1"));
      break;
    }
    case "s5": {
      const o1 = X.back(X.span(f, sw(3) - 2, sw(3) + 10)), o2 = X.back(X.span(f, sw(3) + 4, sw(3) + 16));
      R.doorL.rotation.y = -1.6 * o1 + Math.sin(f * 0.9) * 0.08 * o1; R.doorR.rotation.y = 1.5 * o2 + Math.sin(f * 1.1) * 0.08 * o2;
      const fall0 = sw(4) - 4; // "bardaklar"
      R.cups.forEach((c, i) => {
        const [hx, hy, hz] = c.userData.home, ft = (f - fall0 - (i % 5) * 3 - (i < 5 ? 6 : 0)) / 30;
        c.position.x = hx + Math.sin(f * 2.3 + i) * 0.012 * qa;
        if (ft > 0 && i % 2 === 0) { // her iki bardaktan biri düşer
          const slide = Math.min(ft / 0.25, 1) * 0.45, fallT = Math.max(0, ft - 0.25);
          c.position.z = hz + slide + fallT * 0.4;
          c.position.y = Math.max(-0.0, hy - 4.9 * fallT * fallT);
          c.rotation.x = Math.min(Math.PI / 2, fallT * 6);
        }
      });
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [1.9, 1.35, 1.0], look: [2.75, 1.05, BW + 0.35], fov: 44 }, { f: sh.f1, pos: [1.85, 1.3, 0.85], look: [2.75, 1.0, BW + 0.35], fov: 44 }]), f, qa);
      focusPt = [2.75, 1, BW + 0.5];
      overlay = all(NIGHT(0.36), counter("5"));
      break;
    }
    case "s10": {
      const sway = Math.sin(f / 5) * 6 * qa;
      A.push(silhouette([0.2, 0, -2.05], { face: "scared", blink: 0, arms: [[70, -40], [120, 20]], tilt: -8 + sway, lean: -0.25 + 0.1 * Math.sin(f / 6), legs: "stand" }, { yaw: 0 }));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.4, 1.6], look: [0.1, 1.1, -2.2], fov: 46 }, { f: sh.f1, pos: [0.85, 1.35, 1.35], look: [0.1, 1.1, -2.2], fov: 46 }]), f, qa * 1.3);
      focusPt = [0.2, 1.1, -2];
      overlay = all(NIGHT(0.36), counter("10"));
      break;
    }
    case "s20": {
      // lamba titreyip söner ("Elektrik gidiyor")
      const off = sw(3) + 6, fl = f > off - 18 && f < off && ((f * 7) % 5 < 2);
      const dead = f >= off;
      R.lampLight.intensity = dead || fl ? 0 : 4; R.lampBulb.visible = !(dead || fl);
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.5, 2.6], look: [0.3, 2.0, -0.8], fov: 46 }, { f: sh.f1, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      overlay = all(NIGHT(0.36), tint("#000000", dead ? 0.55 : fl ? 0.35 : 0), counter("20"));
      break;
    }
    case "dark": {
      R.lampLight.intensity = 0; R.lampBulb.visible = false;
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [0.55, 1.45, 2.3], look: [0.3, 2.0, -0.8], fov: 46 }, { f: END, pos: [0.5, 1.4, 2.1], look: [0.3, 1.9, -0.8], fov: 46 }]), f, qa);
      focusPt = [0.4, 2.3, -0.6];
      const k = X.smooth(X.span(f, sh.f0, END - 12));
      overlay = all(NIGHT(0.36), tint("#000000", 0.55 + 0.45 * k), counter("20", 1 - k));
      fade = 1 - k;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, focusPt, fade, overlay, caption };
}

// ---------- zamanlama ----------
let SHOTS = null, END = 1400, SW = [], SHOT_F = {};
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["'”]?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) { SHOTS.push([SHOTS[SHOTS.length - 1][0] + 60, NAMES[SHOTS.length]]); SW.push(SW[SW.length - 1]); }
  END = w.length ? Math.ceil((w[w.length - 1].e + 1.2) * fps) : 1400;
  SHOTS.forEach(([f0, n]) => (SHOT_F[n] = f0));
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);

// ---------- 2D katman (yatay: k = h/1080) ----------
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const line = (txt, y, col, size, a = 1) => (g, w, h) => {
  if (a <= 0.01 || !size) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle";
  g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore();
};
const numberBox = (txt, p) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, p * 1.5);
  g.font = FONT(900, 120 * k); const tw = g.measureText(txt).width; const x = w - 140 * k - tw / 2, y = 150 * k;
  g.fillStyle = "rgba(8,10,20,.72)"; g.beginPath(); g.roundRect(x - tw / 2 - 40 * k, y - 85 * k, tw + 80 * k, 170 * k, 20 * k); g.fill();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 4 * k); g.restore();
};
const big45 = (p) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080, sc = 1 + 0.25 * Math.pow(1 - p, 2); g.save(); g.globalAlpha = Math.min(1, p * 1.4); g.translate(w / 2, h * 0.42); g.scale(sc, sc);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = FONT(900, 230 * k); g.fillText("45 SANİYE", 0, 0); g.restore();
};
const counter = (n, a = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  const x = w - 70 * k, y = 70 * k; g.textAlign = "right"; g.textBaseline = "top";
  g.font = FONT(900, 150 * k); g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(n, x - 90 * k, y); g.fillStyle = "#ffffff"; g.fillText(n, x - 90 * k, y);
  g.font = FONT(900, 52 * k); g.fillStyle = ACC; g.strokeText("SN", x, y + 82 * k); g.fillText("SN", x, y + 82 * k); g.restore();
};
