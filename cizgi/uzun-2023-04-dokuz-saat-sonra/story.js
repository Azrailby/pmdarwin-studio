// 6 Şubat 2023 belgeseli — BÖLÜM 4/9: Dokuz saat sonra (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Gün ışığı, karlı sokak, battaniyeye sarılı silüetler (yüz yok), uzakta çadırlar. Sokak saati 13:24.
// Harita: kuzeyde ikinci kırmızı çizgi (Elbistan). İki saat yan yana 04:17 · 13:24. Sismogramda iki büyük patlama.
// Son: çatlak ama ayakta bina ikinci sarsıntıda yavaşça katlanır (insan yok, toz). CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.4, captions: false };

const PLAN = [[0, "dawn"], [2, "people"], [4, "aftershock"], [11, "clock"], [17, "map2"], [26, "notaft"], [39, "twoclocks"], [47, "seismo"], [56, "sec45"], [63, "fold"]];
const MAPX = -80, BX = 0, BZ = -16; // harita, katlanan bina
let R = {};

function clockFace(g, w, h) {
  g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill();
  g.strokeStyle = "#2a2430"; g.lineWidth = 10; g.stroke();
  g.fillStyle = "#2a2430"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i), w / 2 + Math.sin(a) * w * 0.36, h / 2 - Math.cos(a) * h * 0.36); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 0.45 : 0.43; g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * r0, h / 2 - Math.cos(a) * h * r0); g.lineTo(w / 2 + Math.sin(a) * w * 0.475, h / 2 - Math.cos(a) * h * 0.475); g.stroke(); }
}
// gündüz cephe: çatlaklı (crack 0..1)
function facadeTex(g, w, h, o) {
  const r = rnd(o.seed || 1), fh = h / o.floors, cw = w / o.cols;
  g.fillStyle = o.wall; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; g.fillRect(r() * w, r() * h, 20 + r() * 60, 10 + r() * 40); }
  for (let f = 0; f < o.floors; f++) {
    const y0 = h - (f + 1) * fh; g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(0, y0 + fh - 8, w, 8);
    for (let c = 0; c < o.cols; c++) { const x = c * cw + cw * 0.22, y = y0 + fh * 0.2, ww = cw * 0.56, wh = fh * 0.55; g.fillStyle = "#4a5a72"; g.fillRect(x, y, ww, wh); g.fillStyle = "rgba(200,220,255,.35)"; g.fillRect(x, y, ww * 0.4, wh); g.strokeStyle = "#1d1622"; g.lineWidth = 5; g.strokeRect(x, y, ww, wh); }
  }
  if (o.crack) { g.strokeStyle = "#1d1622"; g.lineWidth = 6; g.lineJoin = "round"; const rr = rnd(o.seed + 5); for (let k = 0; k < 4; k++) { let x = w * (0.2 + rr() * 0.6), y = h * (0.3 + rr() * 0.6); g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (rr() - 0.5) * 70; y += -30 - rr() * 40; g.lineTo(x, y); } g.stroke(); } }
}
// güneydoğu haritası: iki kırılma
function map2Tex(g, w, h, o) {
  const P = drawTurkeyBase(g, w, h, SEBOX, { land: "#2a3350", sea: "#0d1630", coast: "#5a6890", coastW: 4, other: "#1a2136" });
  g.fillStyle = "#4a5a84"; g.font = FONT(800, 34); g.textAlign = "center"; g.fillText("AKDENİZ", ...P(35.0, 36.05)); g.fillText("SURİYE", ...P(38.6, 36.1));
  partialLine(g, P, R1, 1, { col: "rgba(255,110,80,.55)", lw: 9 });
  const [px, py] = P(...R1_EPI); g.fillStyle = "rgba(255,140,110,.7)"; g.beginPath(); g.arc(px, py, 11, 0, 7); g.fill();
  g.font = FONT(800, 32); g.textAlign = "right"; g.fillStyle = "#c8a49a"; g.fillText("04:17 · PAZARCIK", px - 20, py + 40);
  const [ex, ey] = P(...R2_EPI), u = w / (SEBOX[2] - SEBOX[0]);
  if (o.ring > 0) for (let i = 0; i < 4; i++) { const rr = ((o.ring + i / 4) % 1); g.strokeStyle = `rgba(255,200,90,${0.6 * (1 - rr)})`; g.lineWidth = 6 * (1 - rr) + 2; g.beginPath(); g.arc(ex, ey, rr * u * 2.4, 0, 7); g.stroke(); }
  biLine(g, P, R2, 2, o.p2, { col: "#ff3a1a", lw: 13, glow: "rgba(255,80,40,.9)", blur: 28 });
  if (o.epi > 0.01) { g.save(); g.globalAlpha = o.epi; g.fillStyle = "#ffcf5a"; g.beginPath(); g.arc(ex, ey, 17, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
    g.font = FONT(900, 48); g.textAlign = "left"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeText("13:24 · ELBİSTAN", ex + 26, ey - 30); g.fillStyle = "#ffe08a"; g.fillText("13:24 · ELBİSTAN", ex + 26, ey - 30); g.restore(); }
  if (o.lab > 0.01) { const [lx, ly] = P(37.4, 38.55); g.save(); g.globalAlpha = o.lab; g.font = FONT(900, 40); g.textAlign = "center"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INKC; g.strokeText("AYRI FAY KOLU", lx, ly); g.fillStyle = "#ffffff"; g.fillText("AYRI FAY KOLU", lx, ly); g.restore(); }
}

export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.sand("#eef2f8"), 600, 0.25, [0, -0.03, 0]);
  // karlı sokak (x ekseni boyunca), iki yanda binalar
  E.box(120, 0.04, 7, M("#b8c0cc"), [0, 0, 0]);
  const r = rnd(12);
  const blds = [];
  for (let i = 0; i < 8; i++) { const x = -42 + i * 11 + r() * 2; if (Math.abs(x - BX) < 5) continue; blds.push([x, -12 - r() * 3, 3 + Math.floor(r() * 3), "#" + ["c8bca8", "d8c8b0", "b8b4a8", "c4b8a0"][i % 4]]); }
  blds.forEach(([x, z, fl, col], i) => {
    const cols = 3, w = 9, hh = fl * 3, tex = canvasTex(E, 384, 128 * fl, (g, ww, h2) => facadeTex(g, ww, h2, { floors: fl, cols, wall: col, seed: 20 + i, crack: i % 2 === 0 }));
    const side = M(col); E.box(w, hh, 8, [side, side, M("#eef2f8"), side, M("#ffffff", { map: tex }), side], [x, 0, z - 4]);
    E.box(w + 0.4, 0.4, 8.4, M("#f4f7fc"), [x, hh, z - 4]);
  });
  // çatlak ama ayakta bina (katlar ayrı kutular → katlanma)
  R.fl = [];
  for (let i = 0; i < 5; i++) {
    const g = E.group(null, [BX, i * 3, BZ]);
    const tex = canvasTex(E, 384, 128, (gg, ww, h2) => facadeTex(gg, ww, h2, { floors: 1, cols: 3, wall: "#cbb89a", seed: 60 + i, crack: true }));
    const side = M("#bca888"); E.box(9, 3, 8, [side, side, side, side, M("#ffffff", { map: tex }), side], [0, 0, -4], { parent: g });
    g.userData.home = [BX, i * 3, BZ]; R.fl.push(g);
  }
  R.roof = E.group(R.fl[4], [0, 3, 0]); E.box(9.4, 0.4, 8.4, M("#f4f7fc"), [0, 0, -4], { parent: R.roof });
  // toz bulutları (yalnız katlanmada)
  R.dust = []; for (let i = 0; i < 14; i++) { const m = E.sphere(1, E.mat("#c8c0b4", { transparent: true, opacity: 0.0 }), [BX - 6 + r() * 12, 0.5 + r() * 2, BZ + 1 + r() * 2], { seg: 12 }); m.userData.noink = true; m.castShadow = false; R.dust.push(m); }
  // uzakta çadırlar
  for (let i = 0; i < 9; i++) { const x = -30 + i * 7.5, z = 14 + (i % 2) * 3; const tg = E.group(null, [x, 0, z], 0.3 * (i % 3)); E.cone(1.7, 1.9, M(["#3a6ab0", "#d8d4c8", "#3a6ab0"][i % 3]), [0, 0, 0], { parent: tg, seg: 4 }); }
  // sokak saati (direk üstünde)
  R.sc = E.group(null, [7, 0, 4.4]);
  E.cyl(0.1, 0.14, 3.4, M("#2b2f3a"), [0, 0, 0], { parent: R.sc, seg: 10 });
  R.clock = E.group(R.sc, [0, 3.8, 0]);
  E.cyl(0.5, 0.5, 0.16, M("#2b2f3a"), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 36 });
  E.plane(0.86, 0.86, E.flat("#ffffff", { map: canvasTex(E, 512, 512, clockFace), transparent: true }), [0, 0, 0.085], { parent: R.clock, noShadow: true }).material.alphaTest = 0.5;
  const hand = (len, wd, col, z) => { const g = E.group(R.clock, [0, 0, z]); E.box(wd, len, 0.015, M(col), [0, -0.05, 0], { parent: g, noShadow: true }); return g; };
  R.hH = hand(0.24, 0.05, "#1d1a24", 0.1); R.hM = hand(0.35, 0.035, "#1d1a24", 0.11); R.hS = hand(0.37, 0.012, "#c0392b", 0.12);
  E.box(0.7, 0.04, 0.7, M("#f4f7fc"), [0, 4.32, 0], { parent: R.sc });
  // ağaçlar (karlı)
  R.trees = []; for (const x of [-14, -3, 14, 22]) { const tg = E.group(null, [x, 0, -5.2]); E.cyl(0.16, 0.22, 1.6, M("#4a3a2e"), [0, 0, 0], { parent: tg, seg: 8 }); E.cone(1.4, 3.0, M("#3a5a48"), [0, 1.4, 0], { parent: tg, seg: 8 }); E.cone(0.9, 1.2, M("#f4f7fc"), [0, 3.4, 0], { parent: tg, seg: 8 }); R.trees.push(tg); }
  // battaniyeler (silüetlerin üstüne giydirilen koni)
  R.blank = [];
  ["#8a4a4a", "#4a6a8a", "#7a6a3a", "#5a4a6a"].forEach((c) => { const g = E.group(null, [0, 0, 0]); E.cyl(0.3, 0.5, 1.35, M(c), [0, 0.15, 0], { parent: g, seg: 14 }); E.box(0.08, 1.2, 0.02, M(shadeHex(c)), [0, 0.2, 0.47], { parent: g }); R.blank.push(g); });
  ["p1", "p2", "p3", "p4"].forEach((id, i) => E.actor(id, { skin: "#f0c8a0", shirt: "#e8e0d0", pants: "#4a5a7a", hair: i % 2 ? "long" : "short", hairCol: "#2a1a10", build: i === 3 ? "kid" : undefined, seed: 40 + i }));
  // harita
  R.mapTex = canvasTex(E, 1600, 900, (g, w, h) => map2Tex(g, w, h, { p2: 0, ring: 0, epi: 0, lab: 0 }));
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.mapTex, fog: false }), [MAPX, 2.5, 60], { noShadow: true });
}
const shadeHex = (c) => "#" + c.slice(1).match(/../g).map((x) => Math.round(parseInt(x, 16) * 0.75).toString(16).padStart(2, "0")).join("");

function reset() {
  R.fl.forEach((g) => { g.position.set(...g.userData.home); g.rotation.set(0, 0, 0); g.scale.set(1, 1, 1); g.visible = true; });
  R.dust.forEach((m) => { m.material.opacity = 0; m.visible = false; });
  R.blank.forEach((g) => (g.visible = false));
  R.trees.forEach((t) => (t.visible = true)); R.sc.visible = true;
}
function setClock(sec) { // 13:00'dan saniye (12 saatlik kadran)
  const s = sec % 60, m = sec / 60;
  R.hS.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2; R.hM.rotation.z = -(m / 60) * Math.PI * 2; R.hH.rotation.z = -((1 + m / 60) / 12) * Math.PI * 2;
}
// battaniyeli silüetler
const PEOPLE = [[-4.2, 2.4], [-3.2, 2.9], [-1.6, 2.2], [-2.5, 3.4]];
function people(A, f, cam, shake = 0) {
  PEOPLE.forEach(([x, z], i) => {
    const sw = Math.sin(f / 20 + i) * 1.5 + shake * Math.sin(f * 1.3 + i) * 6;
    A.push(silhouette("p" + (i + 1), [x, 0, z], { arms: "cross", tilt: sw, legs: "stand" }, { tint: "#2a2e40" }));
    const b = R.blank[i]; b.visible = true; const kid = i === 3; b.position.set(x, kid ? -0.15 : 0.12, z + 0.05); b.scale.setScalar(kid ? 0.78 : 1);
    b.rotation.y = Math.atan2(cam.pos[0] - x, cam.pos[2] - z);
  });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "day", overlay = null, focusPt = null;
  reset();
  setClock(24 * 60 + (f - WF(E, 15)) / E.fps); // "yirmi dört"te 13:24:00
  const sn = snow(f, 0.35, 90, 21, 0.4), cool = tint("#9ab0d8", 0.12);
  switch (sh.name) {
    case "dawn": {
      cam = E.camAt(f, [{ f: 0, pos: [18, 6, 22], look: [0, 3, -8], fov: 46 }, { f: sh.f1, pos: [14, 5, 18], look: [-2, 3, -8], fov: 46 }], { creep: 0.03 });
      light = ["golden", "day", 0.55];
      focusPt = [0, 2, -6];
      people(A, f, cam);
      overlay = all(cool, vign(0.4), sn, line("6 ŞUBAT · SABAH", 120, "#ffffff", 64, sm(span(f, 2, 16)), { spacing: 6 }));
      break;
    }
    case "people": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.5, 9.0], look: [-3, 1.3, 2.6], fov: 42 }, { f: sh.f1, pos: [-0.5, 1.45, 7.6], look: [-3, 1.3, 2.6], fov: 42 }], { creep: 0.02 });
      focusPt = [-3, 1.3, 2.6];
      people(A, f, cam);
      overlay = all(cool, vign(0.45), snow(f, 0.6, 140, 22, 0.5));
      break;
    }
    case "aftershock": {
      const a = 0.25 * Math.max(0, Math.sin(span(f, sh.f0 + 10, sh.f0 + 60) * Math.PI));
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [-8, 1.7, 9], look: [BX, 6, BZ], fov: 46 }, { f: sh.f1, pos: [-6, 1.8, 8], look: [BX, 6.5, BZ], fov: 46 }], { creep: 0.02 }), f, a);
      focusPt = [BX, 5, BZ];
      people(A, f, cam, a);
      overlay = all(cool, vign(0.45), sn, chip("ARTÇILAR", 1560, 140, 56, "#0b0c16", "#e8ecf6", sm(span(f, sh.f0 + 4, sh.f0 + 16)) * (1 - span(f, sh.f1 - 10, sh.f1))));
      break;
    }
    case "clock": {
      const c = [7, 3.8, 4.4];
      cam = E.camAt(f, [{ f: sh.f0, pos: [c[0] - 0.4, c[1] - 0.6, c[2] + 3.0], look: c, fov: 40 }, { f: sh.f1, pos: [c[0] - 0.15, c[1] - 0.3, c[2] + 2.1], look: c, fov: 40 }], { creep: 0.01 });
      focusPt = c;
      overlay = all(cool, vign(0.4), line("13:24", 540, "#ff8a6a", 140, sm(span(f, WF(E, 14) - 3, WF(E, 14) + 6)), { x: 430 }));
      break;
    }
    case "map2":
    case "notaft": {
      const m0 = SHOT_F.map2, k = WF(E, 21);
      const p2 = sm(span(f, k - 10, k + 30)), epi = sm(span(f, k - 6, k + 6)), lab = sm(span(f, WF(E, 30) - 3, WF(E, 30) + 10));
      const ring = f > k - 10 ? ((f - k + 10) / 70) % 1 : 0;
      redraw(R.mapTex, f, (g, w, h) => map2Tex(g, w, h, { p2, ring, epi, lab }));
      cam = E.camAt(f, [{ f: m0, pos: [MAPX + 0.3, 2.6, 60 + 5.7], look: [MAPX + 0.3, 2.6, 60], fov: 40 }, { f: SHOT_F.notaft, pos: [MAPX + 0.2, 3.0, 60 + 5.0], look: [MAPX + 0.2, 3.0, 60], fov: 40 }, { f: sh.name === "notaft" ? sh.f1 : SHOT_F.notaft, pos: [MAPX + 0.1, 2.95, 60 + 4.7], look: [MAPX + 0.1, 2.95, 60], fov: 40 }], { creep: 0.02 });
      const mg = sm(span(f, WF(E, 23) - 3, WF(E, 23) + 8)) * (1 - sm(span(f, SHOT_F.notaft - 6, SHOT_F.notaft)));
      const st = sm(span(f, WF(E, 28) - 3, WF(E, 28) + 5));
      overlay = all(vign(0.35), chip("BÜYÜKLÜK 7,6", 1560, 140, 60, "#0b0c16", ACC, mg), sh.name === "notaft" ? stamp("ARTÇI DEĞİL", st) : null);
      break;
    }
    case "twoclocks": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [10, 3, 14], look: [0, 3, -8], fov: 46 }, { f: sh.f1, pos: [8, 3.2, 12], look: [-1, 3, -8], fov: 46 }], { creep: 0.02 });
      people(A, f, cam);
      const a1 = sm(span(f, sh.f0 + 2, sh.f0 + 14)), a2 = sm(span(f, WF(E, 41) - 4, WF(E, 41) + 8));
      overlay = all(cool, tint("#0b0d18", 0.6 * a1), vign(0.5), clock2d(640, 470, 17 * 60, 4, "04:17", a1), clock2d(1280, 470, 24 * 60, 13, "13:24", a1), bracket(a2));
      break;
    }
    case "seismo": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [10, 3, 14], look: [0, 3, -8], fov: 46 }, { f: sh.f1, pos: [9, 3.1, 13], look: [-0.5, 3, -8], fov: 46 }], { creep: 0.02 });
      overlay = all(cool, tint("#0b0d18", 0.72), seismo(f, sh.f0), line("ÇOK NADİR", 230, ACC, 70, sm(span(f, WF(E, 52) - 3, WF(E, 52) + 8))));
      break;
    }
    case "sec45": {
      const a = 0.55 + 0.25 * Math.sin(f / 9);
      R.trees[1].visible = false;
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [3.6, 2.4, 7], look: [BX, 7, BZ], fov: 46 }, { f: sh.f1, pos: [3.0, 2.4, 5.5], look: [BX, 7, BZ], fov: 46 }], { creep: 0.01 }), f, a);
      R.fl.forEach((g, i) => { g.position.x = BX + Math.sin(f * 0.9 + i * 0.5) * 0.06 * i * a; });
      focusPt = [BX, 6, BZ];
      const sec = Math.min(45, Math.floor(45 * span(f, sh.f0, sh.f1 + 30)));
      overlay = all(cool, vign(0.45), counter(sec), chip("≈ 45 SANİYE", 330, 140, 56, "#0b0c16", ACC, sm(span(f, WF(E, 59) - 3, WF(E, 59) + 8))));
      break;
    }
    case "fold": {
      // ikinci sarsıntıda yavaşça katlanır: alt katlardan başlayarak üst üste çöker (insan yok), toz kalkar
      R.trees[1].visible = false; R.sc.visible = false;
      const k0 = WF(E, 70) - 2, p = sm(span(f, k0, k0 + 70));
      R.fl.forEach((g, i) => {
        const h0 = i * 3, flat = i * 0.55, tilt = 0.06 * (i - 2);
        g.position.y = h0 + (flat - h0) * p; g.position.x = BX + tilt * 3 * p; g.rotation.z = tilt * p; g.scale.y = 1 - 0.75 * p;
      });
      const dp = span(f, k0 + 15, k0 + 90);
      R.dust.forEach((m, i) => { m.visible = dp > 0; const s = 0.6 + dp * (2.2 + (i % 3) * 0.6); m.scale.setScalar(s); m.material.opacity = 0.55 * Math.sin(Math.min(1, dp * 1.3) * Math.PI * 0.85); });
      const pre = 1 - p;
      cam = shakeCam(E.camAt(f, [{ f: sh.f0, pos: [3.0, 2.4, 5.5], look: [BX, 6, BZ], fov: 46 }, { f: END, pos: [5.0, 3.2, 10], look: [BX, 4, BZ], fov: 46 }], { creep: 0.01 }), f, 0.35 * pre);
      focusPt = [BX, 4, BZ];
      overlay = all(cool, vign(0.5), tint("#b8b0a4", 0.3 * Math.sin(Math.min(1, dp) * Math.PI)));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

// ---------- 2D parçalar ----------
const stamp = (txt, a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, sc = 1 + 0.5 * Math.pow(1 - a, 2); g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(w / 2, h * 0.13); g.rotate(-0.05); g.scale(sc, sc);
  g.font = FONT(900, 96 * k); const tw = g.measureText(txt).width; g.strokeStyle = "#e0533d"; g.lineWidth = 12 * k; g.strokeRect(-tw / 2 - 36 * k, -76 * k, tw + 72 * k, 152 * k);
  g.fillStyle = "#e0533d"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 6 * k); g.restore();
};
const clock2d = (cx, cy, minSec, hr, label, a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, r = 190 * k, x = cx * k, y = cy * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#f6f1e4"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.lineWidth = 12 * k; g.strokeStyle = "#2a2430"; g.stroke();
  for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(x + Math.sin(an) * r * 0.82, y - Math.cos(an) * r * 0.82); g.lineTo(x + Math.sin(an) * r * 0.94, y - Math.cos(an) * r * 0.94); g.stroke(); }
  const m = minSec / 60, hand = (an, len, wd) => { g.lineWidth = wd * k; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(an) * len, y - Math.cos(an) * len); g.stroke(); };
  hand(((hr % 12) + m / 60) / 12 * Math.PI * 2, r * 0.5, 16); hand((m / 60) * Math.PI * 2, r * 0.78, 10);
  g.font = FONT(900, 90 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(label, x, y + r + 80 * k); g.fillStyle = "#ffffff"; g.fillText(label, x, y + r + 80 * k);
  g.restore();
};
const bracket = (a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = ACC; g.lineWidth = 8 * k; g.lineCap = "round";
  g.beginPath(); g.moveTo(640 * k, 230 * k); g.lineTo(640 * k, 190 * k); g.lineTo(1280 * k, 190 * k); g.lineTo(1280 * k, 230 * k); g.stroke();
  g.font = FONT(900, 72 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText("9 SAAT", 960 * k, 140 * k); g.fillStyle = ACC; g.fillText("9 SAAT", 960 * k, 140 * k); g.restore();
};
// sismogram şeridi: iki büyük patlama (04:17 ve 13:24)
const seismo = (f, f0) => (g, w, h) => {
  const k = h / 1080, y0 = 560 * k, x0 = 160 * k, x1 = 1760 * k, p = sm(span(f, f0, f0 + 70));
  g.save(); g.fillStyle = "#f4efe2"; g.fillRect(x0 - 30 * k, y0 - 250 * k, x1 - x0 + 60 * k, 500 * k);
  g.strokeStyle = "rgba(0,0,0,.08)"; g.lineWidth = 2 * k; for (let x = x0; x < x1; x += 60 * k) { g.beginPath(); g.moveTo(x, y0 - 240 * k); g.lineTo(x, y0 + 240 * k); g.stroke(); }
  const r = rnd(3), xe = x0 + (x1 - x0) * p; g.strokeStyle = "#1d1622"; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(x0, y0);
  const burst = (x, c, wd) => Math.exp(-Math.pow((x - c) / wd, 2));
  for (let x = x0; x <= xe; x += 3 * k) { const u = (x - x0) / (x1 - x0); const amp = 6 + 210 * burst(u, 0.22, 0.04) + 170 * burst(u, 0.72, 0.035) + 40 * burst(u, 0.3, 0.08) + 30 * burst(u, 0.8, 0.07); g.lineTo(x, y0 + (r() - 0.5) * 2 * amp * k); }
  g.stroke();
  g.font = FONT(900, 46 * k); g.textAlign = "center"; g.fillStyle = "#c0392b";
  if (p > 0.25) g.fillText("04:17", x0 + (x1 - x0) * 0.22, y0 + 225 * k);
  if (p > 0.75) g.fillText("13:24", x0 + (x1 - x0) * 0.72, y0 + 225 * k);
  g.restore();
};
const counter = (n, a = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  const x = w - 70 * k, y = 60 * k; g.textAlign = "right"; g.textBaseline = "top";
  g.font = FONT(900, 150 * k); g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText(String(n), x - 90 * k, y); g.fillStyle = "#ffffff"; g.fillText(String(n), x - 90 * k, y);
  g.font = FONT(900, 52 * k); g.fillStyle = ACC; g.strokeText("SN", x, y + 82 * k); g.fillText("SN", x, y + 82 * k); g.restore();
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
