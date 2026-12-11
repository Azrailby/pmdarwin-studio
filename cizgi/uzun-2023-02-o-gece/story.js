// 6 Şubat 2023 belgeseli — BÖLÜM 2/9: O gece (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// 11 il haritada okunurken tek tek yanar → karlı dağlar ve uyuyan şehir → yeni site / 30 yıllık apartman, pencerende ışık →
// TV'de soluk 1999 haberi (Marmara haritası) → Türkiye haritası: 1999 başka fay, başka yer → kamera yerin altına: kaya katmanları, gerilen bloklar.
// CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş. Saygılı belgesel: kan/yaralı/enkaz yok.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.3, captions: false };

const PLAN = [[0, "provmap"], [11, "aerial"], [15, "site"], [19, "oldapt"], [24, "tv"], [32, "trmap"], [37, "trmap2"], [40, "descend"], [46, "strain"]]; // indeksler words.json (söylendiği gibi)
const MAPX = -150, TMX = -170, TVX = 230, DX = 150, DY = 7.6;
const MINE = { x: 0, z: -6, floors: 5, cols: 4, f: 2, c: 1 };
let R = {};

// ---------- haritalar ----------
// güneydoğu: 11 il; on[i] 0..1 yanma, hi: o an okunan il
function regionTex(g, w, h, on, hi) {
  const P = drawTurkeyBase(g, w, h, SEBOX, { land: "#1b2132", sea: "#0b1226", coast: "#3a4668", other: "#151a28" });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("AKDENİZ", ...P(35.0, 36.05)); g.fillText("SURİYE", ...P(38.6, 36.1));
  const r = rnd(41);
  PROV.forEach(([name, lo, la], i) => {
    const a = on[i]; const pts = []; for (let q = 0; q < 26; q++) { const an = r() * 7, d = Math.sqrt(r()); pts.push(P(lo + Math.cos(an) * d * 0.16, la + Math.sin(an) * d * 0.1)); }
    if (a <= 0.01) return;
    g.globalAlpha = a; for (const [x, y] of pts) { g.fillStyle = "rgba(255,200,110,.25)"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = "#ffe0a0"; g.fillRect(x - 2, y - 2, 4, 4); }
    g.globalAlpha = 1;
    const big = i === hi;
    mapDot(g, P, lo, la, name, { col: big ? "#ff9a6a" : "#ffd27a", r: big ? 13 : 9, size: big ? 40 : 30, a, tcol: big ? "#ffffff" : "#c8d2ee", dy: name === "KİLİS" || name === "OSMANİYE" ? 34 : -26, align: ["OSMANİYE", "HATAY", "DİYARBAKIR"].includes(name) ? "right" : "left" });
  });
}
// Türkiye: 1999 fayı soluk, sonra güneydoğu bölgesi vurgulanır
const TBOX = [25.3, 34.4, 45.3, 43.1];
function trTex(g, w, h, a1999, aSE) {
  const P = drawTurkeyBase(g, w, h, TBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4 });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("KARADENİZ", ...P(34.5, 42.6)); g.fillText("AKDENİZ", ...P(31.5, 35.3));
  if (a1999 > 0.01) {
    g.save(); g.globalAlpha = a1999; partialLine(g, P, NAF, 1, { col: "#c98a6a", lw: 8, glow: "rgba(255,150,100,.4)" });
    mapDot(g, P, 29.86, 40.72, "1999 · GÖLCÜK", { col: "#c98a6a", r: 12, size: 40, tcol: "#e8d2c4" }); g.restore();
  }
  if (aSE > 0.01) {
    g.save(); g.globalAlpha = aSE; const [x, y] = P(37.6, 37.4), u = w / (TBOX[2] - TBOX[0]);
    g.fillStyle = "rgba(255,120,80,.16)"; g.beginPath(); g.ellipse(x, y, u * 2.6, u * 1.5, -0.3, 0, 7); g.fill();
    g.strokeStyle = "rgba(255,140,90,.8)"; g.setLineDash([18, 12]); g.lineWidth = 5; g.stroke(); g.setLineDash([]);
    g.font = FONT(900, 48); g.textAlign = "center"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("2023", x, y - u * 1.75); g.fillStyle = "#ffb08a"; g.fillText("2023", x, y - u * 1.75); g.restore();
  }
}
// TV ekranı: soluk 1999 haber görüntüsü (Marmara haritası, tarih bandı)
const MBOX = [26.3, 39.85, 31.7, 41.5];
function tvTex(g, w, h, f) {
  drawTurkeyBase(g, w, h, MBOX, { land: "#3a4252", sea: "#1c2434", coast: "#6a7488", other: "#30384a" });
  const P = mapProj(MBOX, w, h); const [x, y] = P(29.86, 40.72);
  for (let i = 0; i < 4; i++) { const rr = ((f / 60 + i / 4) % 1); g.strokeStyle = `rgba(255,170,130,${0.6 * (1 - rr)})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, rr * w * 0.35, 0, 7); g.stroke(); }
  g.fillStyle = "#ff9a7a"; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill();
  g.fillStyle = "rgba(160,30,30,.85)"; g.fillRect(0, h * 0.8, w, h * 0.2);
  g.fillStyle = "#ffffff"; g.font = "900 52px CizgiFont, Nunito, sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("17 AĞUSTOS 1999 · MARMARA", 30, h * 0.9);
  g.fillStyle = "rgba(0,0,0,.18)"; for (let yy = 0; yy < h; yy += 6) g.fillRect(0, yy, w, 2);
  g.fillStyle = "rgba(200,210,230,.18)"; g.fillRect(0, 0, w, h); // soluk
}
// ---------- dış sahne ----------
function aptTex(g, w, h, o) {
  const r = rnd(o.seed || 1), fh = h / o.floors, cw = w / o.cols;
  g.fillStyle = o.wall; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; g.fillRect(r() * w, r() * h, 20 + r() * 60, 10 + r() * 40); }
  for (let f = 0; f < o.floors; f++) {
    const y0 = h - (f + 1) * fh;
    g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, y0 + fh - 8, w, 8);
    for (let c = 0; c < o.cols; c++) {
      const x = c * cw + cw * 0.22, y = y0 + fh * 0.2, ww = cw * 0.56, wh = fh * 0.55;
      const lit = r() < (o.lit ?? 0.12) && !(f === o.mf && c === o.mc);
      g.fillStyle = lit ? "#ffcf7a" : "#141b30"; g.fillRect(x, y, ww, wh);
      if (lit) { g.fillStyle = "rgba(255,220,150,.25)"; g.fillRect(x - 6, y - 6, ww + 12, wh + 12); }
      g.strokeStyle = "#0b0c16"; g.lineWidth = 5; g.strokeRect(x, y, ww, wh); g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + wh); g.stroke();
    }
  }
}
function apt(E, x, z, o) {
  const fl = 3, w = o.cols * 3, d = o.d || 9, h = o.floors * fl;
  const g = E.group(null, [x, 0, z]);
  const tex = canvasTex(E, 128 * o.cols, 128 * o.floors, (gg, ww, hh) => aptTex(gg, ww, hh, o));
  const side = E.flat(o.side || "#2e3346"), top = E.flat("#dfe7fa");
  E.box(w, h, d, [side, side, top, top, E.flat("#ffffff", { map: tex }), side], [0, 0, -d / 2], { parent: g });
  if (o.balcony !== false) for (let f = 1; f < o.floors; f++) { E.box(w * 0.92, 0.14, 0.7, E.flat("#3c4156"), [0, f * fl, 0.35], { parent: g }); E.box(w * 0.92, 0.08, 0.7, E.flat("#cfd9f0"), [0, f * fl + 0.14, 0.35], { parent: g }); }
  E.box(w + 0.3, 0.5, d + 0.3, E.flat("#262a3a"), [0, h, -d / 2], { parent: g });
  E.box(w + 0.4, 0.35, d + 0.4, E.flat("#e4ebfa"), [0, h + 0.5, -d / 2], { parent: g });
  g.userData.win = (f, c) => [x + ((c + 0.5) / o.cols) * w - w / 2, (f + 0.2 + 0.275) * fl, z + 0.02];
  return g;
}
// ---------- kesit ----------
function rockTex(g, w, h, o = {}) {
  const bands = [["#e8eef8", 0.03], ["#6a5038", 0.05], ["#8a6a48", 0.1], ["#a08860", 0.12], ["#7a7268", 0.16], ["#5e5a5a", 0.2], ["#4a4650", 0.34]];
  let y = 0; const r = rnd(o.seed || 3);
  for (const [c, f] of bands) { const hh = f * h; g.fillStyle = c; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 6 * Math.sin(x / 60 + y)); g.lineTo(w, y + hh + 8); g.lineTo(0, y + hh + 8); g.fill(); y += hh; }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.1})`; const x = r() * w, yy = h * 0.05 + r() * h * 0.95; g.beginPath(); g.ellipse(x, yy, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = r() * w, yy = h * 0.3 + r() * h * 0.7; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 20 + r() * 50, yy + (r() - 0.5) * 30); g.stroke(); }
}
function topTex(g, w, h) {
  g.fillStyle = "#e4ebf6"; g.fillRect(0, 0, w, h);
  const r = rnd(4); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(150,170,210,${0.1 + r() * 0.15})`; g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 6, 0, 7); g.fill(); }
  g.strokeStyle = "#9aa4b8"; g.lineWidth = 10; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, (i * h) / 4); g.lineTo(w, (i * h) / 4); g.stroke(); }
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.sand("#eef2f8"), 600, 0.25, [0, -0.03, 0]);
  E.plane(320, 220, E.flat("#aebbd8"), [0, 0.01, -40], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  const r = rnd(7);
  // karlı dağlar (Güneydoğu Toroslar havası)
  for (let i = 0; i < 11; i++) { const Rr = 22 + r() * 14, H = 34 + r() * 24, x = -170 + i * 34, z = -110 - r() * 30; E.cone(Rr, H, E.flat(["#2a3456", "#26304e", "#2e385c"][i % 3]), [x, -2, z], { seg: 7 }).castShadow = false; E.cone(Rr * 0.32 + 0.3, H * 0.32, E.flat("#d4def4"), [x, -2 + H * 0.68, z], { seg: 7 }).castShadow = false; }
  for (let i = 0; i < 160; i++) E.sphere(0.18 + r() * 0.12, E.flat(r() < 0.85 ? "#ffd27a" : "#fff2d0"), [-150 + r() * 300, 0.3 + r() * 1.5, -60 - r() * 30], { seg: 6 });
  E.sphere(3.2, E.flat("#e8ecf8"), [60, 62, -190], { seg: 20 });
  for (let i = 0; i < 120; i++) E.sphere(0.32, E.flat("#cfd8ff"), [-260 + r() * 520, 45 + r() * 90, -230], { seg: 4 });
  // şehir: orta yükseklikte bloklar
  const blocks = [[-15, -5, 6, 4, 0.08], [-7.5, -6, 4, 3, 0.06], [8, -5.5, 6, 3, 0.08], [15, -5, 4, 4, 0.1], [-24, -14, 7, 4, 0.05], [24, -14, 6, 4, 0.06], [-6, -26, 8, 4, 0.04], [12, -28, 9, 4, 0.04], [-36, -20, 5, 4, 0.05], [34, -24, 5, 3, 0.05]];
  blocks.forEach(([x, z, fl, cols, lit], i) => apt(E, x, z, { floors: fl, cols, wall: ["#4a4c5a", "#464858", "#505060", "#44485a"][i % 4], seed: 11 + i, lit }));
  // senin binan (30 yıllık, 5 kat)
  R.mine = apt(E, MINE.x, MINE.z, { floors: 5, cols: 4, wall: "#6a6052", side: "#3a3630", seed: 77, lit: 0.08, mf: MINE.f, mc: MINE.c });
  const wp = R.mine.userData.win(MINE.f, MINE.c);
  R.myWin = E.plane(3 * 0.56, 3 * 0.55, E.flat("#ffd27a"), [wp[0], wp[1] + 0.05, wp[2] + 0.02], { noShadow: true });
  R.myGlow = E.plane(3.4, 3, E.flat("#ffcf7a", { transparent: true, opacity: 0.18 }), [wp[0], wp[1] + 0.05, wp[2] + 0.05], { noink: true, noShadow: true });
  // yeni site (x=-60): yüksek, açık renk kuleler + çevre duvarı
  R.site = [];
  [[-66, -8, 12], [-54, -10, 14], [-42, -8, 11]].forEach(([x, z, fl], i) => R.site.push(apt(E, x, z, { floors: fl, cols: 3, d: 8, wall: ["#9aa4bc", "#a4acc0", "#949eb6"][i], side: "#5a6278", seed: 51 + i, lit: 0.1, balcony: true })));
  E.box(40, 1.2, 0.3, E.flat("#7a8298"), [-54, 0, 2]); E.box(40, 0.15, 0.4, E.flat("#e4ebfa"), [-54, 1.2, 2]);
  // sokak + lambalar
  E.box(120, 0.04, 6, E.flat("#2a2e3c"), [-20, 0.02, 4]);
  for (const x of [-60, -48, -12, -3, 6, 14]) { const g = E.group(null, [x, 0, 7.4]); E.cyl(0.08, 0.12, 4, E.flat("#22252e"), [0, 0, 0], { parent: g, seg: 8 }); E.box(0.5, 0.5, 0.5, E.flat("#ffe2a0"), [0, 4, 0], { parent: g }); }
  for (const [x, z] of [[-4, 1.2], [4.5, 1.5], [-50, 0.5]]) { E.cyl(0.18, 0.24, 1.6, E.flat("#3a2e26"), [x, 0, z], { seg: 8 }); E.cone(1.4, 3.2, E.flat("#2a3a34"), [x, 1.4, z], { seg: 8 }); E.cone(0.9, 1.2, E.flat("#e4ebfa"), [x, 3.6, z], { seg: 8 }); }

  // ================= TV odası (x=TVX) =================
  S.room({ x: TVX, z: 0, w: 6, d: 5, h: 3.0, wall: T.wallpaper("#9a9a8a", "#8e8e7e", "stripe"), floor: T.planks("#6a4a32"), door: false, window: false });
  E.box(1.8, 0.55, 0.5, M("#5a3a28", { map: T.wood("#5a3a28") }), [TVX, 0, -2.1]);
  R.tv = E.group(null, [TVX, 0.55, -2.05]);
  E.box(1.25, 0.85, 0.45, M("#2a2a30"), [0, 0, 0], { parent: R.tv });
  R.tvTex = canvasTex(E, 640, 440, (g, w, h) => tvTex(g, w, h, 0));
  E.plane(1.0, 0.68, E.flat("#ffffff", { map: R.tvTex }), [0, 0.43, 0.23], { parent: R.tv, noShadow: true });
  E.box(0.1, 0.06, 0.1, M("#888"), [0.5, 0.86, 0], { parent: R.tv });
  S.frame(TVX - 1.7, 1.9, -2.46, { w: 0.7, h: 0.5, kind: "landscape" });
  E.box(2.0, 0.45, 0.9, M("#4a5a7a"), [TVX + 0.2, 0, 1.2]); E.box(2.0, 0.6, 0.2, M("#44526e"), [TVX + 0.2, 0.45, 1.6]); // kanepe
  E.actor("sen", { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: "short", hairCol: "#2a1a10", seed: 2023 });

  // ================= haritalar =================
  R.regTex = canvasTex(E, 1600, 900, (g, w, h) => regionTex(g, w, h, PROV.map(() => 0), -1));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.regTex, fog: false }), [MAPX, 2.5, 60], { noShadow: true });
  R.trTex = canvasTex(E, 1600, 900, (g, w, h) => trTex(g, w, h, 0, 0));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.trTex, fog: false }), [TMX, 2.5, 60], { noShadow: true });

  // ================= kesit dioraması (x=DX) =================
  const rt = canvasTex(E, 1024, 512, (g, w, h) => rockTex(g, w, h, { seed: 3 }));
  const rt2 = canvasTex(E, 1024, 512, (g, w, h) => rockTex(g, w, h, { seed: 9 }));
  const tp = canvasTex(E, 512, 512, topTex);
  const rockM = E.flat("#ffffff", { map: rt }), rockM2 = E.flat("#ffffff", { map: rt2 }), topM = E.flat("#ffffff", { map: tp }), dark = E.flat("#2a2630");
  R.dio = E.group(null, [0, DY, 0]);
  R.blkN = E.group(R.dio, [DX, 0, -2.52]); R.blkS = E.group(R.dio, [DX, 0, 2.52]);
  E.box(14, 7, 5, [rockM, rockM2, topM, dark, rockM, rockM2], [0, -7, 0], { parent: R.blkN });
  E.box(14, 7, 5, [rockM2, rockM, topM, dark, rockM2, rockM], [0, -7, 0], { parent: R.blkS });
  const rr = rnd(5);
  for (let i = 0; i < 12; i++) { const hh = 0.4 + rr() * 0.6; E.box(0.45, hh, 0.45, E.flat(["#7a7a86", "#6e6e7a", "#86848e"][i % 3]), [-4.5 + (i % 6) * 1.1 + rr() * 0.2, 0, 1.0 + Math.floor(i / 6) * 1.4], { parent: R.blkS }); E.box(0.47, 0.06, 0.47, E.flat("#eef2fa"), [-4.5 + (i % 6) * 1.1, hh, 1.0 + Math.floor(i / 6) * 1.4], { parent: R.blkS }); }
  E.box(0.5, 0.75, 0.5, E.flat("#7a7266"), [1.6, 0, 1.5], { parent: R.blkS });
  R.miniWin = E.plane(0.14, 0.1, E.flat("#ffd27a"), [1.6, 0.42, 1.76], { parent: R.blkS, noShadow: true });
  for (let i = 0; i < 8; i++) E.box(0.45, 0.3 + rr() * 0.5, 0.45, E.flat("#7a8088"), [-5 + i * 1.3, 0, -1.6 - rr() * 1.5], { parent: R.blkN });
  const arrow = (col) => { const g = E.group(R.dio); E.box(3.2, 0.35, 0.5, E.flat(col), [0, 0, 0], { parent: g, center: true }); const c = E.cone(0.6, 1.1, E.flat(col), [0, 0, 0], { parent: g, seg: 4 }); c.rotation.z = -Math.PI / 2; c.position.set(2.1, 0, 0); return g; };
  R.arN = arrow("#ffcf5a"); R.arS = arrow("#ffcf5a"); R.arS.rotation.y = Math.PI;
  R.faultGlow = E.plane(14.2, 0.18, E.flat("#ff5a3a", { transparent: true, opacity: 0.0 }), [DX, 0.02, 0], { rot: [-Math.PI / 2, 0, 0], noink: true, noShadow: true, parent: R.dio });
  R.faultGlow2 = E.plane(0.18, 7, E.flat("#ff5a3a", { transparent: true, opacity: 0.0 }), [DX + 7.02, -3.5, 0], { rot: [0, Math.PI / 2, 0], noink: true, noShadow: true, parent: R.dio });
  E.plane(400, 160, E.flat("#141018"), [DX, -2, -60], { noShadow: true, parent: R.dio });
  E.plane(400, 400, E.flat("#141018"), [DX, -7.4, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true, parent: R.dio });
}

function reset() {
  R.myWin.visible = R.myGlow.visible = true; R.miniWin.visible = true;
  R.blkN.position.set(DX, 0, -2.52); R.blkS.position.set(DX, 0, 2.52);
  R.arN.visible = R.arS.visible = false;
  R.faultGlow.material.opacity = 0; R.faultGlow2.material.opacity = 0;
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "night", overlay = null, focusPt = null;
  reset();
  const myP = R.mine.userData.win(MINE.f, MINE.c);

  switch (sh.name) {
    case "provmap": {
      // il adları okunurken tek tek yanar
      const on = PROV.map((_, i) => sm(span(f, WF(E, i) - 4, WF(E, i) + 6)));
      let hi = -1; for (let i = 0; i < PROV.length; i++) if (f >= WF(E, i) - 4) hi = i;
      redraw(R.regTex, on.map((x) => Math.round(x * 10)).join(",") + hi, (g, w, h) => regionTex(g, w, h, on, hi));
      cam = E.camAt(f, [{ f: 0, pos: [MAPX + 0.15, 2.3, 60 + 5.6], look: [MAPX + 0.15, 2.3, 60], fov: 40 }, { f: sh.f1, pos: [MAPX + 0.2, 2.32, 60 + 5.45], look: [MAPX + 0.2, 2.32, 60], fov: 40 }], { creep: 0.01 });
      light = "day";
      overlay = all(vign(0.4), line("6 ŞUBAT 2023 · GECE", 110, "#ffffff", 56, sm(span(f, 2, 18)) * (1 - span(f, sh.f1 - 10, sh.f1)), { spacing: 6 }), snow(f, 0.25, 60, 5, 0.5));
      break;
    }
    case "aerial": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [8, 30, 70], look: [-4, 4, -40], fov: 46 }, { f: sh.f1, pos: [2, 24, 56], look: [-2, 4, -30], fov: 46 }], { creep: 0.05 });
      focusPt = [0, 0, -10];
      overlay = all(COLD(0.15), vign(0.5), snow(f, 0.8, 180, 9, 0.7));
      break;
    }
    case "site": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [-62, 2.2, 22], look: [-54, 14, -8], fov: 48 }, { f: sh.f1, pos: [-50, 2.6, 20], look: [-52, 15, -8], fov: 48 }], { creep: 0.03 });
      focusPt = [-54, 10, -8];
      overlay = all(COLD(0.12), vign(0.45), snow(f, 0.7, 150, 13, 0.7), chip("YENİ SİTE", 1560, 140, 56, "#0b0c16", "#e8ecf6", sm(span(f, WF(E, 16) - 3, WF(E, 16) + 8))));
      break;
    }
    case "oldapt": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [6, 3, 24], look: [MINE.x, 7.2, -6], fov: 46 }, { f: sh.f1, pos: [myP[0] + 1.6, myP[1] - 0.6, 10], look: [myP[0], myP[1], -6], fov: 42 }], { creep: 0.02 });
      focusPt = myP;
      overlay = all(COLD(0.12), vign(0.45), snow(f, 0.7, 150, 17, 0.7), chip("30 YILLIK", 1560, 140, 56, "#0b0c16", ACC, sm(span(f, WF(E, 20) - 3, WF(E, 20) + 8))));
      break;
    }
    case "tv": {
      redraw(R.tvTex, f, (g, w, h) => tvTex(g, w, h, f));
      A.push(silhouette("sen", [TVX - 1.0, 0.05, 1.0], { arms: "hang" }, { scale: 0.85 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [TVX + 0.9, 1.5, 3.4], look: [TVX - 0.3, 1.0, -2.0], fov: 46 }, { f: sh.f1, pos: [TVX + 0.4, 1.25, 0.6], look: [TVX, 0.98, -2.05], fov: 40 }], { creep: 0.01 });
      light = "interior";
      focusPt = [TVX, 1, -2];
      overlay = all(tint("#0a1440", 0.45), vign(0.55), line("1999", 150, "#c8d2ee", 90, sm(span(f, sh.f0 + 6, sh.f0 + 20)) * 0.9, { x: 300 }));
      break;
    }
    case "trmap":
    case "trmap2": {
      const m0 = SHOT_F.trmap, a1 = sm(span(f, m0 + 2, m0 + 16)), a2 = sm(span(f, WF(E, 37) - 3, WF(E, 37) + 12));
      redraw(R.trTex, Math.round(a1 * 20) * 100 + Math.round(a2 * 20), (g, w, h) => trTex(g, w, h, a1 * (1 - 0.5 * a2), a2));
      cam = E.camAt(f, [{ f: m0, pos: [TMX - 1.35, 3.0, 60 + 3.8], look: [TMX - 1.35, 3.0, 60], fov: 40 }, { f: WF(E, 37) - 3, pos: [TMX - 1.4, 3.0, 60 + 4.4], look: [TMX - 1.4, 3.0, 60], fov: 40 }, { f: SHOT_F.descend, pos: [TMX + 0.7, 2.0, 60 + 3.8], look: [TMX + 0.7, 2.0, 60], fov: 40 }], { creep: 0.02 });
      light = "day";
      overlay = all(vign(0.35), chip("BAŞKA BİR FAY", 1450, 130, 56, "#0b0c16", ACC, sm(span(f, WF(E, 34) - 3, WF(E, 34) + 8)) * (1 - a2)), chip("BAŞKA BİR YER", 1450, 130, 56, "#0b0c16", "#ffb08a", a2));
      break;
    }
    case "descend": {
      const p = sm(span(f, sh.f0, sh.f1 + 10));
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 4.2, 1.6, 5.6], look: [DX + 1.6, 0.3, 1.6], fov: 42 }, { f: sh.f1, pos: [DX + 13, -3.5, 9], look: [DX + 6.5, -4.2, 1], fov: 44 }], { creep: 0.01 });
      R.myWin.visible = R.myGlow.visible = false;
      light = "day";
      focusPt = [DX + 3, -2, 1];
      overlay = all(vign(0.55), depthRuler(p));
      break;
    }
    case "strain": {
      const p = span(f, sh.f0, END);
      const jit = 0.012 + 0.04 * sm(span(f, sh.f0, END - 10));
      const n = (k, s) => Math.sin(f * k + s);
      R.blkN.position.set(DX + n(2.3, 1) * jit + p * 0.08, n(3.1, 2) * jit * 0.5, -2.52);
      R.blkS.position.set(DX - n(2.7, 3) * jit - p * 0.08, n(2.9, 4) * jit * 0.5, 2.52);
      R.arN.visible = R.arS.visible = true;
      const pulse = 1 + 0.08 * Math.sin(f / 5) + 0.15 * sm(p);
      R.arN.position.set(DX - 1.5 + p * 0.6, 0.6, -2.4); R.arN.scale.setScalar(pulse);
      R.arS.position.set(DX + 1.5 - p * 0.6, 0.6, 2.4); R.arS.scale.setScalar(pulse);
      const glow = 0.25 + 0.6 * sm(span(f, sh.f0 + 10, END - 15)) * (0.75 + 0.25 * Math.sin(f / 2));
      R.faultGlow.material.opacity = glow; R.faultGlow2.material.opacity = glow;
      R.myWin.visible = R.myGlow.visible = false;
      light = "day";
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 13, -2.0, 10], look: [DX + 4, -3.2, 0], fov: 44 }, { f: END, pos: [DX + 10, 5.0, 9.5], look: [DX + 1, -2.2, 0], fov: 44 }], { creep: 0.01 });
      cam = shakeCam(cam, f, 0.2 * sm(span(f, sh.f0 + 30, END)));
      focusPt = [DX, -2, 0];
      overlay = all(vign(0.55), meter(p, true), chip("YÜZLERCE KM", 1560, 260, 48, "#ffffff", "rgba(8,10,20,.75)", sm(span(f, WF(E, 43) - 3, WF(E, 43) + 8))));
      break;
    }
  }
  if (/descend|strain/.test(sh.name)) { cam.pos[1] += DY; cam.look[1] += DY; focusPt = [focusPt[0], focusPt[1] + DY, focusPt[2]]; }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

const depthRuler = (p) => (g, w, h) => {
  const k = h / 1080, x = 120 * k, y0 = 160 * k, y1 = 760 * k; g.save(); g.globalAlpha = sm(p * 3);
  g.strokeStyle = "#e8ecf6"; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + (y1 - y0) * p); g.stroke();
  for (let i = 0; i <= 5; i++) { const yy = y0 + ((y1 - y0) * i) / 5; if (yy > y0 + (y1 - y0) * p + 1) break; g.beginPath(); g.moveTo(x - 14 * k, yy); g.lineTo(x + 14 * k, yy); g.stroke(); }
  g.font = FONT(900, 38 * k); g.fillStyle = "#e8ecf6"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("YÜZEY", x + 30 * k, y0); if (p > 0.6) { g.globalAlpha = sm((p - 0.6) * 4); g.fillText("BİRKAÇ KM", x + 30 * k, y1); }
  g.restore();
};
const meter = (p, st) => (g, w, h) => {
  const k = h / 1080, x = 1430 * k, y = 120 * k, bw = 380 * k, bh = 34 * k; g.save();
  g.globalAlpha = sm(p * 6);
  g.font = FONT(900, 44 * k); g.fillStyle = "#ffffff"; g.textAlign = "left"; g.textBaseline = "bottom"; g.lineWidth = 10 * k; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("GERİLİM", x, y - 8 * k); g.fillText("GERİLİM", x, y - 8 * k);
  g.fillStyle = "rgba(8,10,20,.7)"; g.beginPath(); g.roundRect(x, y, bw, bh, 10 * k); g.fill();
  const v = 0.35 + 0.6 * p + (st ? 0.02 * Math.sin(p * 400) : 0);
  const gr = g.createLinearGradient(x, 0, x + bw, 0); gr.addColorStop(0, "#ffcf5a"); gr.addColorStop(1, "#e0533d"); g.fillStyle = gr; g.beginPath(); g.roundRect(x + 4 * k, y + 4 * k, (bw - 8 * k) * Math.min(1, v), bh - 8 * k, 7 * k); g.fill();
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
