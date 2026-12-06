// Kan görünce bayılmak (vazovagal tepki) — PMDARWIN (Barış anlatıcı sesi). Kaynak: Cleveland Clinic – Vasovagal Syncope.
// Görsel güvenlik: KAN, yara, iğne ÇİZİLMEZ. Tetikleyici TV'deki hastane dizisi (H tabelası) ile simgelenir.
export const meta = { fps: 30 };
const BEGEN_KELIME = 19, CTA_Y = 0.068;

const NAMES = ["hook", "notalone", "name", "rise", "brake", "drop", "faint", "act"];
const INKC = "#141018", ACC = "#ffd24a", CARDBG = "rgba(20,16,26,.88)", SUBC = "#f0e8f4";
const KX = 0;     // oturma odası
const LX = 40;    // şema odası
let R = {};

function heartModel(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#d83a4a"), d = E.mat("#b82a3a");
  E.sphere(0.32, m, [-0.18, 0.1, 0], { parent: g, seg: 20 }); E.sphere(0.32, m, [0.18, 0.1, 0], { parent: g, seg: 20 });
  const c = E.cone(0.44, 0.62, d, [0, -0.62, 0], { parent: g, seg: 20 }); c.rotation.x = Math.PI; c.position.y = -0.08;
  E.cyl(0.08, 0.08, 0.3, E.mat("#c84a5a"), [0.05, 0.35, -0.05], { parent: g, seg: 10 });
  return g;
}
function brainTex(E) {
  return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#f4a8b8"; c.fillRect(0, 0, w, h); let sd = 7; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    c.strokeStyle = "#c86a84"; c.lineWidth = 9; c.lineCap = "round";
    for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = r() * 6.28; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 2.2; x += Math.cos(a) * 16; y += Math.sin(a) * 16; c.lineTo(x, y); } c.stroke(); } });
}
function makeBrain(E) {
  const g = E.group(null, [0, -50, 0]); g.userData.mat = E.mat("#ffffff", { map: brainTex(E) });
  for (const sx of [-1, 1]) E.sphere(0.5, g.userData.mat, [sx * 0.21, 0, 0], { parent: g, seg: 32, scale: [0.55, 0.72, 1.0] });
  return g;
}
function tvTex(E) {
  return canvasTex(E, 512, 300, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#cfe8f0"); gr.addColorStop(1, "#8ab8c8"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "#2a6ac8"; c.fillRect(60, 50, 150, 150); c.fillStyle = "#fff"; c.font = "900 120px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("H", 135, 130);
    c.strokeStyle = "#2a9a5a"; c.lineWidth = 8; c.beginPath(); c.moveTo(240, 160); [[280, 160], [300, 100], [320, 220], [340, 160], [460, 160]].forEach(([x, y]) => c.lineTo(x, y)); c.stroke();
    c.fillStyle = "#1a2a3a"; c.font = "800 34px CizgiFont, Nunito, sans-serif"; c.fillText("HASTANE DİZİSİ", 256, 260); });
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 3.2, wall: T.wallpaper("#e8d8b8", "#dcc8a0", "stripe"), floor: T.planks("#9a6a40") });
  E.ground(T.planks("#9a6a40"), 20, 0.25, [KX, -0.01, 0]);
  S.rug(KX, -0.4, 3.2, 2.2, "#7a4a8a");
  // kanepe (kameraya bakan, arkada)
  const sofa = E.mat("#4a7ab0"); E.box(2.2, 0.45, 0.9, sofa, [KX, 0, -2.2]); E.box(2.2, 0.55, 0.25, sofa, [KX, 0.45, -2.55]); E.box(0.25, 0.65, 0.9, sofa, [KX - 1.1, 0, -2.2]); E.box(0.25, 0.65, 0.9, sofa, [KX + 1.1, 0, -2.2]);
  // TV (karşı duvar: kameranın arkası değil, yan) — x=+2.6'da sola bakan
  const tv = E.group(null, [KX + 2.5, 0, -0.6], -Math.PI / 2); E.box(1.2, 0.5, 0.4, E.mat("#5a3a22", { map: T.wood("#5a3a22") }), [0, 0, 0], { parent: tv });
  E.box(1.3, 0.78, 0.06, E.mat("#1a1a22"), [0, 0.55, 0], { parent: tv }); R.tvScreen = E.plane(1.18, 0.68, E.flat("#ffffff", { map: tvTex(E) }), [0, 0.94, 0.035], { parent: tv, noShadow: true });
  S.shelf(KX - 2.5, -2.6, { seed: 8 }); S.frame(KX + 0.2, 2.1, -2.95, { w: 1.0, h: 0.7, kind: "landscape" });
  // şema odası
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#20182a", "#281e34", "dots"), floor: T.planks("#302838"), door: false, window: false });
  E.ground(T.planks("#302838"), 30, 0.3, [LX, -0.01, 0]);
  R.heart = heartModel(E); R.brain = makeBrain(E);
  R.nerve = []; for (let i = 0; i < 16; i++) R.nerve.push(E.sphere(0.035, E.mat("#ffd24a", { emissive: "#ffb000", glow: 0.8 }), [0, -50, 0], { seg: 8 }));
  R.vessels = [0, 1].map(() => E.cyl(0.12, 0.12, 2.6, E.mat("#e05a6a"), [0, -50, 0], { seg: 18, center: true, rot: [0, 0, Math.PI / 2] }));
  R.stop = E.group(null, [0, -50, 0]); E.cyl(0.03, 0.03, 1.2, E.mat("#8a8a8a"), [0, 0, 0], { parent: R.stop, seg: 8 });
  const oct = E.cyl(0.32, 0.32, 0.04, E.mat("#d02a2a"), [0, 1.35, 0], { parent: R.stop, seg: 8, rot: [Math.PI / 2, 0, Math.PI / 8], center: true });
  R.stopLab = E.label(canvasTex(E, 256, 100, (g, w, h) => { g.fillStyle = "#d02a2a"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = FONT(900, 72); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FREN", w / 2, h / 2 + 4); }), 0.42, 0.16, [0, -50, 0], { lit: false });
  E.actor("deniz", { skin: "#f0c8a8", shirt: "#e0703a", pants: "#3a4a6a", hair: "short", hairCol: "#4a2a14", seed: 1261 });
  E.actor("ayse", { skin: "#c88a60", shirt: "#5aa05a", dress: true, pants: "#5aa05a", hair: "long", hairCol: "#1a1010", seed: 1262 });
  E.actor("ali", { skin: "#e0b890", shirt: "#3a6ab0", pants: "#4a3a2a", hair: "part", hairCol: "#2a1a10", glasses: true, seed: 1263 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.heart, R.brain, R.stop, R.stopLab, ...R.nerve, ...R.vessels); }
function beat(f, bpm) { const ph = pm(f / 30 * bpm / 60); return 1 + 0.12 * Math.exp(-Math.pow((ph - 0.1) / 0.06, 2)) + 0.06 * Math.exp(-Math.pow((ph - 0.3) / 0.06, 2)); }
function nerveLine(f, glow = 0) { const a = [LX - 0.45, 2.2, -0.6], b = [LX + 0.0, 1.6, -0.5]; R.nerve.forEach((n, i) => { const t = i / 15; put(n, a[0] + (b[0] - a[0]) * t + 0.15 * Math.sin(t * 6), a[1] + (b[1] - a[1]) * t, a[2], 0, 1 + glow * 0.22 * Math.max(0, Math.sin(t * 8 - f * 0.4))); }); }
// nabız / tansiyon grafiği: u ∈ [0, p] çizilir (0.45'te zirve, sonra sert düşüş)
const curve = (u, k) => { const up = Math.min(1, u / 0.42), dn = Math.max(0, Math.min(1, (u - 0.48) / 0.3)); return 0.45 + 0.35 * Math.sin(up * Math.PI / 2) * (1 - dn) - (0.55 + k * 0.05) * dn * dn * (3 - 2 * dn) * 0.75; };
const graph = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; const x0 = 110 * k, y0 = 1380 * k, W = 860 * k, H = 260 * k;
  g.fillStyle = "rgba(20,16,26,.88)"; g.beginPath(); g.roundRect(x0 - 30 * k, y0 - 30 * k, W + 60 * k, H + 80 * k, 24 * k); g.fill();
  g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(x0, y0 + H * 0.55); g.lineTo(x0 + W, y0 + H * 0.55); g.stroke();
  [["NABIZ", "#ff5a6a", 0], ["TANSİYON", "#5ab0ff", 1]].forEach(([lab, col, j]) => { g.strokeStyle = col; g.lineWidth = 9 * k; g.lineJoin = "round"; g.beginPath();
    for (let i = 0; i <= 100; i++) { const u = i / 100; if (u > p) break; const v = curve(u, j) + j * 0.06; const x = x0 + u * W, y = y0 + H * (1 - v); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = col; g.font = FONT(900, 34 * k); g.textAlign = "left"; g.fillText(lab, x0 + j * 230 * k, y0 + H + 36 * k); }); g.restore(); };
// bacak kaldırma piktogramı
const picto = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.translate(540 * k, 1620 * k);
  g.fillStyle = "rgba(20,16,26,.88)"; g.beginPath(); g.roundRect(-330 * k, -130 * k, 660 * k, 230 * k, 24 * k); g.fill();
  g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineWidth = 16 * k; g.lineCap = "round";
  g.beginPath(); g.arc(-220 * k, 40 * k, 34 * k, 0, 7); g.fill(); g.beginPath(); g.moveTo(-180 * k, 50 * k); g.lineTo(30 * k, 50 * k); g.lineTo(150 * k, -40 * k); g.lineTo(230 * k, -40 * k); g.stroke();
  g.fillStyle = "#ffd24a"; g.fillRect(90 * k, -10 * k, 150 * k, 70 * k); g.font = FONT(900, 60 * k); g.fillText("↑", 190 * k, -60 * k); g.restore(); };

// kanca: Deniz kanepenin önünde TV'ye bakıyor, başı dönüyor
const HOOK_CAM = { pos: [KX - 0.2, 1.7, 1.8], look: [KX + 0.1, 1.6, -1.4], fov: 48 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "deniz", pos: [KX, 0, -1.4], st: { face: "nervous", arms: "facepalm", look: 0.8, blink: 0, bob: 0, tilt: 3 * Math.sin(lf / 9), headTilt: 6 * Math.sin(lf / 7), sweat: 1 } });
  FX.push({ kind: "stars", pos: [KX + 0.05, 2.25, -1.3], size: 0.55, t: pm(lf / 30) });
}
const hookOv = (a = 1) => all(hookQ("KAN GÖRÜNCE", "NEDEN BAYILIRIZ?", a, "#ffffff", ACC), tint("#8ad08a", 0.08 * a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = 34; // önce TV'ye omuz üstü bakış, sonra yüz
      hookScene(E, f, A, FX);
      const roll = 0.05 * Math.sin(f / 8);
      if (f < 22 || f >= B) cam = E.camAt(f, [{ f: 0, ...HOOK_CAM, roll }, { f: sh.f1, pos: [KX - 0.2, 1.7, 1.4], look: [KX + 0.1, 1.6, -1.4], fov: 48, roll }], { creep: 0 });
      else cam = E.camAt(f, [{ f: 22, pos: [KX + 0.6, 1.7, -0.3], look: [KX + 2.5, 1.0, -0.6], fov: 44 }, { f: B, pos: [KX + 0.9, 1.6, -0.35], look: [KX + 2.5, 0.95, -0.6], fov: 44 }]);
      focusPt = [KX, 1.6, -1.4];
      overlay = hookOv();
      break;
    }
    case "notalone": {
      const ppl = [["ayse", KX - 0.75, 1262, "nervous"], ["deniz", KX, 1261, "sad"], ["ali", KX + 0.75, 1263, "nervous"]];
      ppl.forEach(([id, x, sd, fc], i) => { A.push({ id, pos: [x, 0, -1.4 - (i % 2) * 0.2], st: st(sd, { face: fc, arms: i === 1 ? "shrug" : "hang", tilt: 4 * Math.sin(f / 10 + i) }) }); FX.push({ kind: "stars", pos: [x, 2.45, -1.3], size: 0.4, t: pm(f / 30 + i * 0.3) }); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.7, 2.6], look: [KX, 1.6, -1.4], fov: 48 }, { f: sh.f1, pos: [KX, 1.7, 2.3], look: [KX, 1.6, -1.4], fov: 48 }]);
      focusPt = [KX, 1.6, -1.4];
      overlay = all(line("YALNIZ DEĞİLSİN", 330, "#5ad08a", 120), card("ÇOK YAYGIN", "Birçok insan aynı şeyi yaşar"));
      break;
    }
    case "name": {
      put(R.brain, LX - 0.5, 2.5, -0.8, 0.2, 0.7); put(R.heart, LX, 1.3, -0.5, 0, 0.6 * beat(f, 70)); nerveLine(f, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.0, 3.6], look: [LX - 0.15, 1.85, -0.6], fov: 48 }, { f: sh.f1, pos: [LX, 2.0, 3.2], look: [LX - 0.15, 1.85, -0.6], fov: 48 }]);
      focusPt = [LX, 2.2, -0.6];
      overlay = all(line("BUNUN ADI", 330, "#ffffff", 120), stampTxt("VAZOVAGAL TEPKİ", 470, "#7a3ac0", 105, X.span(f, sw(2) - 2, sw(2) + 6), -0.05), card("VAGUS SİNİRİ", "Beyinden kalbe uzanan 'fren' hattı", X.span(f, sw(2) + 6, sw(2) + 14)));
      break;
    }
    case "rise": {
      put(R.heart, LX, 2.0, -0.5, 0, 0.95 * beat(f, 140));
      FX.push({ kind: "lines", pos: [LX + 0.75, 2.3, -0.4], size: 0.5, t: pm(f / 10) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.1, 3.0], look: [LX, 2.0, -0.5], fov: 46 }, { f: sh.f1, pos: [LX, 2.1, 2.6], look: [LX, 2.0, -0.5], fov: 46 }]);
      focusPt = [LX, 2, -0.5];
      overlay = all(line("ÖNCE KALP HIZLANIR", 330, "#ffffff", 110), line("TANSİYON YÜKSELİR", 450, "#ff6a6a", 110, X.span(f, sw(5) - 3, sw(5) + 6)), graph(0.42 * X.span(f, sh.f0, sh.f1 - 4)));
      break;
    }
    case "brake": {
      put(R.brain, LX - 0.5, 2.5, -0.8, 0.2, 0.7); put(R.heart, LX, 1.3, -0.5, 0, 0.6 * beat(f, 140 - 60 * X.span(f, sw(5), sh.f1)));
      nerveLine(f, 1 + 2 * X.span(f, sw(5) - 4, sw(5) + 4));
      const pop = X.back(X.span(f, sw(5) - 4, sw(5) + 6));
      put(R.stop, LX + 0.42, 1.0, -0.1, -0.3, Math.max(0.001, pop)); put(R.stopLab, LX + 0.42 + 0.035, 1.0 + 1.35 * pop, -0.1 + 0.12, -0.3, Math.max(0.001, pop));
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.1, 2.0, 3.8], look: [LX, 1.85, -0.6], fov: 48 }, { f: sh.f1, pos: [LX + 0.1, 2.0, 3.4], look: [LX, 1.85, -0.6], fov: 48 }]);
      focusPt = [LX, 2.1, -0.5];
      overlay = all(line("SONRA VÜCUT", 330, "#ffffff", 120), line("FRENE SERT BASAR", 450, "#ff5a5a", 115, X.span(f, sw(5) - 3, sw(5) + 6)), graph(0.42 + 0.12 * X.span(f, sh.f0, sh.f1)));
      break;
    }
    case "drop": {
      const t = X.span(f, sh.f0, sh.f1);
      put(R.heart, LX, 2.55, -0.5, 0, 0.7 * beat(f, 50));
      const wid = 1 + 0.9 * X.smooth(X.span(f, sw(2) - 4, sw(3) + 6));
      R.vessels.forEach((v, i) => { put(v, LX, 1.35 + i * 0.5, -0.4, 0, 1); v.rotation.set(0, 0, Math.PI / 2); v.scale.set(wid, 1, wid); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.1, 3.4], look: [LX, 1.95, -0.5], fov: 46 }, { f: sh.f1, pos: [LX, 2.1, 3.0], look: [LX, 1.95, -0.5], fov: 46 }]);
      focusPt = [LX, 2, -0.5];
      overlay = all(line("KALP YAVAŞLAR", 330, "#ffffff", 120), line("DAMARLAR GENİŞLER", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)), graph(0.54 + 0.46 * t));
      break;
    }
    case "faint": {
      // Deniz kanepeye yığılıyor; beyne az kan (ekran kararır kenarlardan)
      const t = X.smooth(X.span(f, sh.f0 + 4, sw(4) + 4));
      A.push({ id: "deniz", pos: [KX, 0.05 * t, -1.6 - 0.25 * t], st: st(1261, { face: t > 0.6 ? "sleep" : "nervous", arms: "hang", legs: t > 0.5 ? "sit" : "stand", tilt: 22 * t, headTilt: 15 * t }) });
      FX.push({ kind: "stars", pos: [KX + 0.2, 2.3 - 0.4 * t, -1.5], size: 0.5, t: pm(f / 30) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX - 0.3, 1.6, 1.8], look: [KX, 1.3, -1.6], fov: 48 }, { f: sh.f1, pos: [KX - 0.3, 1.5, 1.6], look: [KX, 1.2, -1.6], fov: 48 }]);
      focusPt = [KX, 1.3, -1.6];
      const vig = (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.95); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, `rgba(0,0,0,${0.75 * t})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
      overlay = all(vig, line("BEYNE YETERİNCE", 330, "#ffffff", 110), line("KAN GİTMEYİNCE → BAYILMA", 450, ACC, 90, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "act": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "deniz", pos: [KX, 0, -1.6], st: st(1261, { face: "smile", arms: "hang", legs: "sit" }) });
        A.push({ id: "ayse", pos: [KX + 0.8, 0, -1.2], st: st(1262, { face: "happy", arms: "point", look: -0.5 }), flip: true });
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.1, 1.55, 2.4], look: [KX + 0.2, 1.35, -1.4], fov: 48 }, { f: LOOP, pos: [KX + 0.1, 1.55, 2.1], look: [KX + 0.2, 1.35, -1.4], fov: 48 }]);
        focusPt = [KX + 0.3, 1.3, -1.4];
        overlay = all(line("BU HİSSİ ALIRSAN", 330, "#ffffff", 110), bullets(["HEMEN OTUR YA DA UZAN", "BACAKLARINI KALDIR"], 1330, [X.span(f, sw(4) - 2, sw(4) + 4), X.span(f, sw(8) - 2, sw(8) + 4)], "#ffffff", "rgba(20,16,26,.88)", 56), picto(X.span(f, sw(8), sw(8) + 6)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM, roll: 0 }, { f: 1, ...HOOK_CAM, roll: 0 }], { creep: 0 });
        focusPt = [KX, 1.6, -1.4];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman (scripts/story_ortak.js — scripts/ortak_ekle.py ile eklenir) ----------
// story.js'de tanımlı olmalı: NAMES (cümle başına çekim adı), INKC, ACC, CARDBG, SUBC.
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["'”]?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) { SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]); SW.push(SW[SW.length - 1]); }
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = FONT(wt, s * k); while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = FONT(wt, s * k); } return s; };
// büyük başlık satırı (y: 1080 genişliğe göre px; üst kenar ≥ 230 olmalı)
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.88 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// alt bilgi kartı (y≈1390)
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub || " ", 30, k, w * 0.78, 700); const sw = g.measureText(sub || " ").width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k), ph = sub ? 112 : 80;
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, ph * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, ph * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = FONT(900, ts * k); g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + (sub ? 40 : 40) * k);
  if (sub) { g.font = FONT(700, ss * k); g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); } g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
// damga: büyükten oturur (p 0..1)
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => {
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.82)"; g.fillRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
// madde listesi (güvenlik adımları): items sırayla görünür; ps = her maddenin görünme oranı (0..1)
const bullets = (items, y0, ps, col = "#ffffff", bg = "rgba(14,20,30,.85)", size = 54) => (g, w) => {
  const k = w / 1080; g.save(); items.forEach((it, i) => { const p = Math.max(0, Math.min(1, ps[i] ?? 0)); if (p <= 0.01) return; const y = (y0 + i * size * 1.6) * k;
    g.globalAlpha = p; const s = fit(g, it, size, k, w * 0.74); const tw = g.measureText(it).width, x = w / 2 - tw / 2 - 40 * k + (1 - p) * 80 * k;
    g.fillStyle = bg; g.beginPath(); g.roundRect(x - 20 * k, y - s * k * 0.7, tw + 100 * k, s * k * 1.4, 18 * k); g.fill(); g.fillStyle = ACC; g.beginPath(); g.arc(x + 12 * k, y, 10 * k, 0, 7); g.fill();
    g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(it, x + 40 * k, y + 2 * k); }); g.restore();
};
// küçük köşe notu (ör. "BUNU DENEME")
const note = (txt, a, x = 790, y = 300, bg = "#fff27a", fg = "#c0202a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.rotate(0.05);
  g.font = FONT(900, 40 * k); const tw = g.measureText(txt).width; g.fillStyle = bg; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-tw / 2 - 30 * k, -42 * k, tw + 60 * k, 84 * k, 10 * k); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 3 * k); g.restore(); };
// iki satırlık kanca sorusu (kare 0)
const hookQ = (l1, l2, a = 1, c1 = "#ffffff", c2 = null, y = 330) => all(line(l1, y, c1, 96, a), line(l2, y + 115, c2 || ACC, 110, a));
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { if (!o) return; o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.userData = { c, draw }; return t; }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });
// döngü sonu: son kısımda kare 0'a dönüş oranı (0..1); LOOPF = başlangıç karesi
const loopStart = () => END - 21;

// CTA katmanı (beğen + takip et hatırlatması) — her story.js'ye kopyalanır.
// Kanal sahibinin isteği (28.11): videoda beğeni ve takip etmeyi hatırlatan hareketli öğeler, SES YOK, video uzamaz.
// Güncelleme (28.11 akşam, dongu_begen görevi): Beğen rozeti Takip et ile AYNI boyutta, en az 3 sn ekranda,
//   kalp 2 kez belirgin atar, girişte pop; iki rozet de daha yukarıda (başlık yazılarına binmez).
//   amip/mermi/einstein'daki eski kopyalar BİLEREK değiştirilmedi; bu sürüm sonraki videolar içindir.
//
// Kullanım (story.js içinde):
//   1) Bu dosyadaki ctaKatmani fonksiyonunu story.js'nin sonuna kopyala.
//   2) frame() dönüşünde overlay'i sar:
//        const ov = ...mevcut overlay ya da null...;
//        return { ..., overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } };
//   3) story.js'nin başında: const BEGEN_KELIME = <cümle sonu kelime indeksi>, CTA_Y = <0..1>;
//
// Zamanlama:
//   - BEĞEN: videonun ~%40–55'inde, bir cümle BİTTİKTEN hemen sonra; 3,4 sn ekranda.
//     BEGEN_KELIME = o cümlenin son kelimesinin indeksi (noktalı kelime). null verilirse kod
//     %40–55 aralığındaki, %47'ye en yakın cümle sonunu kendisi seçer.
//   - TAKİP ET: son cümle okunurken, sesin bitişinden 1,8 sn önce başlar, video sonuna kadar.
// Boyut: iki rozet de aynı hap (genişlik w*0.5, yükseklik h*0.055), aynı yazı boyu.
// Yerleşim: varsayılan CTA_Y = 0.068 → 1920'lik karede rozet ≈ 78–183 px (pop taşmasıyla ≈ 190 px'e kadar).
//   Overlay başlıklarının ÜST kenarı en az 230 px'te olmalı (120 punto başlık için taban çizgisi y ≥ 300).
//   Daha büyük (170+ punto) başlık/yıl varsa başlığı aşağı kaydır ya da CTA_Y'yi 0.06'ya indir.
//   Altyazı (%65), YouTube'un sağdaki butonları ve alttaki başlık alanı boş kalır.
// Marka logosu YOK: kalp ve zil simgesi kodla çizilir, YouTube logosu kullanılmaz.

function ctaKatmani(f, E, g, w, h, BEGEN_KELIME = null, CTA_Y = 0.068) {
  const fps = E.fps || 30;
  const ws = E.words || [];
  if (!ws.length) return;

  // BEĞEN kelimesi: verilmediyse %40–55 aralığında %47'ye en yakın cümle sonu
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
  const likeStart = Math.round(ws[Math.min(iLike, ws.length - 1)].e * fps) + 2; // cümle bittikten hemen sonra
  const likeEnd = likeStart + Math.round(3.4 * fps); // en az 3 sn
  const voiceEnd = Math.round(ws[ws.length - 1].e * fps);
  const followStart = voiceEnd - Math.round(1.8 * fps);

  const pop = (t) => { // 0..1 → hafif taşan yay etkili ölçek (≈%9 büyüyüp oturur)
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 6);
  };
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
    g.beginPath();
    g.moveTo(0, 0.35);
    g.bezierCurveTo(-0.9, -0.25, -0.45, -0.95, 0, -0.45);
    g.bezierCurveTo(0.45, -0.95, 0.9, -0.25, 0, 0.35);
    g.fillStyle = col; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.restore();
  };
  const bell = (x, y, s, ang) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.beginPath();
    g.moveTo(-0.5, 0.35); g.quadraticCurveTo(-0.45, -0.55, 0, -0.6);
    g.quadraticCurveTo(0.45, -0.55, 0.5, 0.35); g.closePath();
    g.fillStyle = "#ffd23f"; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.beginPath(); g.arc(0, 0.45, 0.13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.restore();
  };
  const label = (txt, x, y, size, col) => {
    // motor Nunito'yu "CizgiFont" adıyla yükler
    g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
    g.lineWidth = size * 0.12; g.strokeStyle = "#1b1b1b"; g.strokeText(txt, x, y);
    g.fillStyle = col; g.fillText(txt, x, y);
  };

  // İki rozet için ORTAK ölçüler
  const cy = h * CTA_Y, ph = h * 0.055, pw = w * 0.5;
  const iconX = -w * 0.17, textX = -w * 0.115, textSize = ph * 0.5;

  // BEĞEN — Takip et ile aynı boyut
  if (f >= likeStart && f < likeEnd) {
    const t = (f - likeStart) / fps;
    const out = Math.max(0, (f - (likeEnd - 8)) / 8); // son 8 karede küçülerek çık
    const s = pop(t / 0.5) * (1 - out);
    if (s > 0.01) {
      g.save(); g.translate(w / 2, cy); g.scale(s, s);
      pill(0, 0, pw, ph, "#ffffff");
      // kalp 2 kez belirgin atar (0,7 sn ve 1,4 sn), sonra hafif nabız
      const bump = (c) => Math.exp(-Math.pow((t - c) / 0.09, 2));
      const beat = 1 + 0.45 * bump(0.7) + 0.45 * bump(1.4) + 0.05 * Math.max(0, Math.sin(t * 6));
      heart(iconX, 0, ph * 0.5 * beat, "#e63946");
      label("Beğen", textX, ph * 0.04, textSize, "#1b1b1b");
      g.restore();
      // her atışta kalpten yükselen küçük kalpler
      [0.7, 1.4].forEach((c) => {
        for (let k = 0; k < 3; k++) {
          const tt = t - c - k * 0.12;
          if (tt > 0 && tt < 1.0) heart(w / 2 + iconX + (k - 1) * w * 0.035, cy - ph * 0.3 - tt * h * 0.05, ph * 0.28 * (1 - tt) * s, "#ff6b81");
        }
      });
    }
  }

  // TAKİP ET
  if (f >= followStart) {
    const t = (f - followStart) / fps;
    const s = pop(t / 0.5);
    g.save(); g.translate(w / 2, cy); g.scale(s, s);
    pill(0, 0, pw, ph, "#e63946");
    bell(iconX, 0, ph * 0.5, Math.sin(t * 14) * 0.35 * Math.exp(-t * 1.5)); // zil sallanır
    label("Takip et", textX, ph * 0.04, textSize, "#ffffff");
    g.restore();
  }
}
