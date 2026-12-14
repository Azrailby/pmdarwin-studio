// Hortum Gelirken Köprü Altına Saklanmak İşe Yarar mı? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA / ABD Ulusal Hava Servisi.
// PLAN:
// hook — üst geçidin altında korkmuş sürücü, açıklıktan görünen hortum yaklaşır, enkaz uçuşur; sessiz arada dışarıdan geniş plan (köprü + hortum)
// no — sürücü yakın plan 'HAYIR!' damgası + 'ÇOK TEHLİKELİ'
// tunnel — köprü altı yandan: rüzgâr çizgileri daralan açıklıkta hızlanır 'TÜNEL ETKİSİ' + hız göstergesi
// debris — tahta/kutu enkaz köprü altına dolar, sürücü eğilir 'ENKAZ!'
// right — 'DOĞRUSU' ✓; kesitli evde sürücü bodruma iner 'EN ALT KAT'; 'pencerelerden'de penceresiz iç oda 'İÇ ODA · PENCEREDEN UZAK'
// ditch — açık arazide hendeğe yatıp başını korur; sessiz arada özet maddeler + 'KÖPRÜ ALTI ✗'
// you — sürücü düşünür, seçenek balonları 'KÖPRÜ? · BODRUM? · HENDEK?'
// cta — 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "no", "tunnel", "debris", "right", "ditch", "you", "cta"];
const INKC = "#141a18", ACC = "#ffd24a", CARDBG = "rgba(16,22,20,.88)", SUBC = "#e6eee8";
const HX = 60, DX = -60; // ev kesiti, hendek arazisi
let R = {};

function tornado(E) {
  const g = E.group(null, [0, -80, 0]); const tex = canvasTex(E, 256, 256, (c, w, h) => { c.fillStyle = "#6a6e70"; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = hsh(i, 1) > 0.5 ? "#8a8e90" : "#4a4e52"; c.fillRect(hsh(i, 2) * w, 0, 3 + hsh(i, 3) * 10, h); } });
  const M = E.mat("#ffffff", { map: tex }); R.tseg = [];
  for (let i = 0; i < 12; i++) { const r0 = 1.2 + Math.pow(i / 11, 1.6) * 13, r1 = 1.2 + Math.pow((i + 1) / 11, 1.6) * 13; const s = E.cyl(r1, r0, 3.6, M, [0, i * 3.4, 0], { parent: g, seg: 18 }); s.castShadow = false; R.tseg.push(s); }
  E.sphere(26, E.mat("#3a403e"), [0, 44, 0], { parent: g, scale: [1.6, 0.3, 1.6] });
  const dust = E.sphere(5, E.mat("#7a6a54"), [0, 0.5, 0], { parent: g, scale: [1.4, 0.35, 1.4] });
  R.tdeb = []; for (let i = 0; i < 18; i++) { const b = E.box(0.6 + hsh(i, 5), 0.15, 0.4, E.mat(hsh(i, 6) > 0.5 ? "#8a6a44" : "#6a6a6a"), [0, 0, 0], { parent: g, center: true }); R.tdeb.push(b); }
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#6a7a46"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -120, col: "#4a5a40", n: 8 });
  const CON = E.mat("#b4b0a6", { map: T.stone("#b4b0a6") });
  // yol (z boyunca) + şerit
  E.box(9, 0.05, 260, E.mat("#3a3c40"), [0, -0.03, -60]); for (let z = -180; z < 60; z += 6) E.box(0.18, 0.02, 2.6, E.mat("#f0e6b0"), [0, 0.02, z]);
  // üst geçit
  E.box(40, 1.0, 8, CON, [0, 3.6, 0]); E.box(40, 0.8, 0.25, CON, [0, 4.6, 3.9]); E.box(40, 0.8, 0.25, CON, [0, 4.6, -3.9]);
  for (const s of [-1, 1]) { E.box(1.4, 3.6, 8.4, CON, [s * 3.2, 0, 0]); const sl = E.box(8, 0.6, 9, E.mat("#7a7a52", { map: T.grass("#7a7a52") }), [s * 7.2, 1.6, 0], { center: true }); sl.rotation.z = -s * 0.42; }
  S.car(-1.45, 1.2, { col: "#c8483a", rot: Math.PI / 2 });
  for (let i = 0; i < 8; i++) S.tree(-40 + i * 11, -30 - hsh(i, 7) * 30, { s: 1.6, col: "#3f5a34" });
  for (let i = 0; i < 6; i++) E.cloud(-60 + i * 22, 30 + hsh(i, 8) * 5, -90, 3, i + 2);
  R.tor = tornado(E);
  // köprü altı rüzgâr çizgileri + enkaz
  R.streaks = []; for (let i = 0; i < 26; i++) { const b = E.box(0.05, 0.05, 1.6, E.flat("#f4f8ff"), [0, -50, 0], { center: true }); b.userData.noink = true; b.castShadow = false; R.streaks.push(b); }
  R.deb = []; for (let i = 0; i < 12; i++) { const b = E.box(0.9 + hsh(i, 9) * 0.8, 0.12, 0.3, E.mat(i % 3 ? "#9a7448" : "#8a8a8a", i % 3 ? { map: T.wood("#9a7448") } : {}), [0, -50, 0], { center: true }); R.deb.push(b); }
  // kesitli ev (önü açık): bodrum + 2 kat
  const W = E.mat("#e8dcc4", { map: T.plaster("#e8dcc4") }), FL = E.mat("#b9824f", { map: T.planks("#b9824f") });
  R.house = E.group(null, [HX, 3.2, 0]);
  for (const s of [-1, 1]) E.box(16, 3.2, 10, E.mat("#6a5038", { map: T.dirt("#6a5038") }), [HX + s * 12.6, 0, -2]);
  E.box(9, 3.2, 10, E.mat("#6a5038", { map: T.dirt("#6a5038") }), [HX, 0, -8.2]);
  E.box(9, 3, 0.3, W, [0, 0, -3], { parent: R.house }); E.box(9, 3, 0.3, W, [0, 3, -3], { parent: R.house });
  E.box(9, 3.2, 0.3, E.mat("#9a9488", { map: T.stone("#9a9488") }), [0, -3.2, -3], { parent: R.house });
  for (const s of [-1, 1]) { E.box(0.3, 9.2, 6, W, [s * 4.5, -3.2, 0], { parent: R.house }); }
  for (const y of [-3.2, 0, 3]) E.box(9, 0.25, 6, FL, [0, y - 0.25, 0], { parent: R.house });
  const rf = E.box(10, 0.4, 7, E.mat("#8a3a2a", { map: T.roof("#8a3a2a") }), [0, 6.1, 0], { parent: R.house });
  E.box(16, 3.2, 10, E.mat("#6a5038", { map: T.dirt("#6a5038") }), [0, -3.4, -8.2], { parent: R.house });
  for (const [x, y] of [[-2.4, 1.0], [2.4, 1.0], [-2.4, 4.0], [2.4, 4.0]]) { E.box(1.6, 1.3, 0.1, E.mat("#bfe2f6"), [x, y, -2.82], { parent: R.house }); }
  E.box(1.6, 0.3, 5.6, E.mat("#e8e2d4"), [3.6, 1.2, 0], { parent: R.house });
  R.stairs = E.group(R.house, [-3.4, 0, 0]); for (let i = 0; i < 8; i++) E.box(1.2, 0.4, 0.5, FL, [0, -3.2 + i * 0.4, -1.8 + i * 0.4], { parent: R.stairs });
  // iç oda (penceresiz)
  R.room = S.room({ w: 6, d: 5, x: 120, z: -2, wall: T.wallpaper("#e0d6c4", "#d4c8b2"), floor: T.planks("#9a7048"), window: false, door: true });
  E.ground(T.planks("#9a7048"), 8, 0.35, [120, 0.005, -2]);
  S.shelf(122.2, -4.2, { rot: 0 });
  // hendek arazisi
  R.ditch = E.group(null, [DX, 0, 0]);
  const DM = E.mat("#7a5a3a", { map: T.dirt("#7a5a3a") }), GM = E.mat("#6a7a46", { map: T.grass("#6a7a46") });
  for (const s of [-1, 1]) E.box(40, 1.0, 12, [DM, DM, GM, DM, DM, DM], [0, 0, s * 7.5], { parent: R.ditch });
  E.box(40, 0.04, 3, E.mat("#5a3e28", { map: T.dirt("#5a3e28") }), [0, 0, 0], { parent: R.ditch });
  E.actor("surucu", { skin: "#e9c3a0", shirt: "#3a7ac8", pants: "#3a3a4a", hair: "short", hairCol: "#2a1a10", seed: 1301 });
}

function reset() { hide(R.tor); R.streaks.forEach((b) => hide(b)); R.deb.forEach((b) => hide(b)); }
const STORM = (X) => ({ ...X.LIGHTS.dramatic, sun: "#e8f0e0", sunI: 0.9, az: -30, el: 40, sky: "#8a9a88", ground: "#3a3a30", hemiI: 1.0, amb: 0.3, top: "#2e3836", bot: "#7f8f78", fog: "#6a7668", fogNear: 50, fogFar: 200, card: "#eef2ea", sat: 0.95, warm: -0.01, con: 1.08, vig: 0.42 });
const HOOK_CAM = { pos: [0.3, 1.7, 6.0], look: [0.5, 1.0, -2], fov: 46 };
const hookOv = (a = 1) => all(line("HORTUM GELİRKEN", 285, "#ffffff", 78, a), line("KÖPRÜ ALTINA SAKLANMAK", 380, "#ffffff", 90, a), line("İŞE YARAR MI?", 490, ACC, 120, a));
const BAD = "#e04a3a", OK = "#3ac46a";
// büyük ✓ / ✗ işareti (2D)
const mark = (ok, x, y, a, s = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * X0.back(a), s * X0.back(a)); g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = ok ? OK : BAD; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(0, 0, 70 * k, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 18 * k; g.beginPath();
  if (ok) { g.moveTo(-32 * k, 2 * k); g.lineTo(-8 * k, 28 * k); g.lineTo(34 * k, -24 * k); } else { g.moveTo(-28 * k, -28 * k); g.lineTo(28 * k, 28 * k); g.moveTo(28 * k, -28 * k); g.lineTo(-28 * k, 28 * k); } g.stroke(); g.restore(); };
let X0 = null;

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; X0 = X; const sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = STORM(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, 1, 0];
  reset();
  const torAt = (x, z, s = 1, ff = f) => { put(R.tor, x, 0, z, 0, s); R.tseg.forEach((sg, i) => { sg.rotation.y = ff * 0.12 + i * 0.4; sg.position.x = Math.sin(ff * 0.05 + i * 0.5) * i * 0.12; });
    R.tdeb.forEach((b, i) => { const a = ff * (0.1 + hsh(i, 11) * 0.05) + i * 2.1, r = 4 + i * 0.5, y = 2 + i * 1.6; b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); b.rotation.set(ff * 0.2 + i, ff * 0.13, i); }); };
  const man = (x, z, o = {}, ff = f, extra = {}) => A.push({ id: "surucu", pos: [x, extra.y || 0, z], roll: extra.roll, yaw: extra.yaw, st: { blink: ff < 3 && ff > -3 ? 0 : E.blink(ff, 1301), ...E.idle(ff, 1301), face: "scared", arms: "hang", ...o } });
  const streaks = (speed, n = 26, x0 = -5, x1 = 5, ff = f) => R.streaks.slice(0, n).forEach((b, i) => { const z = 18 - pm(hsh(i, 21) + ff * speed * (0.8 + hsh(i, 22) * 0.4)) * 40; put(b, x0 + (x1 - x0) * hsh(i, 23), 0.3 + hsh(i, 24) * 3.0, z, 0, 1); b.scale.z = 1 + speed * 40; });
  const hookScene = (ff) => { torAt(6, -72 + ff * 0.03, 1, ff); man(0.7, 0.8, { face: "scared", arms: "hip" }, ff); streaks(0.012, 10, -5, 5, ff); };

  switch (sh.name) {
    case "hook": {
      const S2 = WF(E, 7) + 26; // sessiz arada dış plan
      if (f < S2) {
        hookScene(f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: S2, pos: [0.35, 1.7, 5.0], look: [0.55, 1.05, -2], fov: 46 }], { creep: 0 });
        focusPt = [0.7, 1.2, 0.8];
        overlay = all(hookOv(), note("HORTUM YAKLAŞIYOR!", 1, 540, 1420, "#ffffff", BAD));
      } else {
        torAt(6, -40 + (f - S2) * 0.12, 1);
        man(0.7, 0.8, { face: "scared", arms: "hip" });
        cam = E.camAt(f, [{ f: S2, pos: [14, 9, 26], look: [2, 3, -10], fov: 46 }, { f: sh.f1, pos: [11, 7.5, 21], look: [2, 4, -14], fov: 46 }]);
        focusPt = [0, 3, -10];
        overlay = all(line("KÖPRÜ ALTI", 300, "#ffffff", 120), line("SIĞINAK MI?", 415, ACC, 120, X.span(f, S2 + 6, S2 + 12)));
      }
      break;
    }
    case "no": {
      torAt(6, -34, 1); streaks(0.02, 16);
      man(0.7, 0.8, { face: "shock", arms: "up" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.6, 3.4], look: [0.65, 1.2, 0], fov: 46 }, { f: sh.f1, pos: [0.5, 1.55, 2.9], look: [0.65, 1.2, 0], fov: 46 }]);
      focusPt = [0.7, 1.4, 0.8];
      overlay = all(stampTxt("HAYIR!", 380, BAD, 150, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.08), card("ÇOK TEHLİKELİ", "Köprü altı sığınak DEĞİLDİR", X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "tunnel": {
      const Ru = sw(7) - 3, Hz = sw(11) - 3; // rüzgâr, hızlanır
      const sp = 0.015 + 0.05 * X.smooth(X.span(f, Ru, Hz + 10));
      torAt(14, -48, 1); streaks(sp, 26, -2.4, 2.4);
      man(1.2, 0.5, { face: "scared", arms: "reach", lean: 10 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.5, 2.6, 13], look: [0.6, 2.2, 0], fov: 46 }, { f: sh.f1, pos: [1.8, 2.3, 9.8], look: [0.6, 2.0, 0], fov: 46 }]);
      focusPt = [0, 2, 0];
      const v = Math.round(60 + 80 * X.smooth(X.span(f, Ru, Hz + 10)));
      overlay = all(line("KÖPRÜ ALTI = TÜNEL", 300, "#ffffff", 96), line("RÜZGÂR HIZLANIR!", 415, ACC, 110, X.span(f, Ru, Ru + 6)),
        meter("RÜZGÂR", X.span(f, Ru - 10, Hz + 10) * 0.95, X.span(f, sw(1), sw(1) + 8), "DAHA HIZLI", ["#3ad06a", "#ffc23a", "#ff4a3a"]), arrow2d(150, 1000, 930, 1000, "#bfe6ff", X.span(f, Ru, Ru + 8), 22));
      break;
    }
    case "debris": {
      const D = sw(1) - 3; // enkaz
      torAt(8, -30, 1); streaks(0.05, 26, -2.4, 2.4);
      R.deb.forEach((b, i) => { const t = (f - D - i * 3) / 26; if (t < 0) return; const tt = pm(t); put(b, -2 + hsh(i, 31) * 4 + Math.sin(tt * 6 + i) * 0.5, 0.8 + hsh(i, 32) * 2.4 - tt * 0.4, -14 + tt * 16, 0, 1); b.rotation.set(tt * 9 + i, tt * 7, tt * 5); });
      man(0.9, 0.9, { face: "scared", arms: f > D + 6 ? [[150, 120], [150, 120]] : "up", legs: "stand" }, f, {});
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.5, 4.6], look: [0.7, 1.4, -2], fov: 46 }, { f: sh.f1, pos: [0.4, 1.45, 4.0], look: [0.7, 1.3, -2], fov: 46 }]);
      focusPt = [0.9, 1.4, 0.9];
      overlay = all(line("UÇUŞAN ENKAZ", 300, "#ffffff", 110), line("İÇERİ DOLAR!", 415, BAD, 120, X.span(f, sw(3) - 3, sw(3) + 5)), stampTxt("ENKAZ!", 1420, BAD, 110, X.span(f, D + 4, D + 11), 0.06));
      break;
    }
    case "right": {
      const P = sw(8) - 4; // pencerelerden
      if (f < P) {
        const In = sw(6) - 3, down = X.smooth(X.span(f, In - 10, In + 26));
        const y = 3.2 - 3.2 * down, x = HX - 1.5 - 1.8 * X.smooth(X.span(f, In - 10, In + 4)) + 1.8 * X.smooth(X.span(f, In + 20, In + 32));
        man(x, 0.3, { face: down < 0.9 ? "determined" : "happy", arms: down > 0 && down < 1 ? "hold" : "hang", legs: down > 0 && down < 1 ? "walk" : "stand", phase: f / 10 }, f, { y });
        cam = E.camAt(f, [{ f: sh.f0, pos: [HX, 4.4, 15.5], look: [HX, 3.4, 0], fov: 46 }, { f: sh.f1, pos: [HX - 0.8, 2.4, 10.5], look: [HX - 0.8, 1.6, 0], fov: 46 }]);
        focusPt = [HX, 2, 0];
        overlay = all(stampTxt("DOĞRUSU:", 300, OK, 110, X.span(f, sh.f0, sh.f0 + 7), -0.05), line("EN ALT KAT", 430, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 5)),
          mark(true, 900, 1420, X.span(f, sw(6), sw(6) + 8)), arrow2d(880, 600, 880, 1000, ACC, X.span(f, In - 10, In), 22));
      } else {
        man(120, -2.2, { face: "nervous", arms: [[150, 120], [150, 120]], legs: "sit" }, f, {});
        cam = E.camAt(f, [{ f: P, pos: [120.2, 1.3, 2.6], look: [120, 0.55, -2.2], fov: 46 }, { f: sh.f1, pos: [120.1, 1.25, 1.9], look: [120, 0.55, -2.2], fov: 46 }]);
        focusPt = [120, 0.8, -2.2]; light = { ...X.LIGHTS.interior, sunI: 0.8 };
        overlay = all(line("İÇ ODA", 300, "#ffffff", 130), bullets(["PENCEREDEN UZAK", "İÇ ODA · EN ALT KAT"], 1380, [X.span(f, P + 2, P + 9), X.span(f, sw(12) - 3, sw(12) + 4)], "#ffffff", CARDBG, 56), mark(true, 900, 560, X.span(f, sw(13) - 3, sw(13) + 6), 0.8));
      }
      break;
    }
    case "ditch": {
      const Y = sw(3) - 3, K = sw(6) - 3, S = WF(E, 48) + 24; // yat, başını, özet
      if (f < S) {
        torAt(DX + 18, -45 + (f - sh.f0) * 0.05, 1);
        const lie = X.smooth(X.span(f, Y - 4, Y + 10));
        if (lie < 0.5) man(DX + 0.4, 0.2, { face: "nervous", arms: "hang", legs: lie > 0 ? "walk" : "stand", phase: f / 8 }, f, {});
        else man(DX - 0.5, 0.3, { face: "scared", arms: f >= K ? [[150, 120], [150, 120]] : "up" }, f, { y: 0.35, roll: Math.PI / 2, yaw: 0 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 0.5, 4.6, 5.0], look: [DX + 0.4, 0.6, 0], fov: 46 }, { f: sh.f1, pos: [DX + 0.5, 4.4, 4.2], look: [DX + 0.4, 0.3, 0], fov: 46 }]);
        focusPt = [DX, 0.5, 0];
        overlay = all(line("AÇIKTAYSAN", 300, "#ffffff", 120), line("HENDEĞE YAT", 415, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)), note("BAŞINI KORU!", X.back(X.span(f, K, K + 8)), 540, 1420, "#ffffff", BAD));
      } else {
        torAt(10, -30, 1); streaks(0.03, 16);
        cam = E.camAt(f, [{ f: S, pos: [14, 8, 26], look: [2, 3, -10], fov: 46 }, { f: sh.f1, pos: [12, 8, 22], look: [2, 3, -10], fov: 46 }]);
        focusPt = [0, 3, -6];
        overlay = all(tint("#0e1412", 0.35), line("HORTUMDA", 300, "#ffffff", 120), stampTxt("KÖPRÜ ALTI: HAYIR!", 450, BAD, 90, X.span(f, S, S + 7), -0.05),
          bullets(["BİNANIN EN ALT KATI", "PENCERESİZ İÇ ODA", "AÇIKTA: HENDEK + BAŞI KORU"], 760, [X.span(f, S + 10, S + 17), X.span(f, S + 26, S + 33), X.span(f, S + 42, S + 49)], "#ffffff", CARDBG, 54));
      }
      break;
    }
    case "you": {
      man(0.7, 0.8, { face: "think", arms: "chin" });
      torAt(6, -40, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.6, 3.6], look: [0.65, 1.2, 0], fov: 46 }, { f: sh.f1, pos: [0.45, 1.6, 3.0], look: [0.65, 1.2, 0], fov: 46 }]);
      focusPt = [0.7, 1.4, 0.8];
      const Q = WF(E, 52) + 22;
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 120), line("NEREYE SAKLANIRDIN?", 415, ACC, 100, X.span(f, sw(2) - 3, sw(2) + 5)),
        note("KÖPRÜ ALTI?", X.back(X.span(f, Q, Q + 8)), 260, 640, "#ffffff", BAD), note("BODRUM?", X.back(X.span(f, Q + 12, Q + 20)), 820, 600, "#ffffff", "#1a6a3a"), note("HENDEK?", X.back(X.span(f, Q + 24, Q + 32)), 800, 1430, "#ffffff", "#1a4a8a"));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        man(0.7, 0.8, { face: "smileOpen", arms: "wave", phase: f / 12 }); torAt(6, -40, 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.45, 1.6, 3.0], look: [0.65, 1.2, 0], fov: 46 }, { f: LOOP, pos: [0.35, 1.68, 5.0], look: [0.55, 1.05, -1.5], fov: 46 }]);
        focusPt = [0.7, 1.4, 0.8];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 430));
      } else {
        hookScene(f - END);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.7, 1.2, 0.8];
        overlay = all(tint("#e8ece6", 0.45 * (1 - back)), hookOv(back), note("HORTUM YAKLAŞIYOR!", back, 540, 1420, "#ffffff", BAD));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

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
