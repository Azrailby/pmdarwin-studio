// 1904 St. Louis Olimpiyat maratonu — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian Magazine; Olympics.com.
// Gerçek kişiler temsilî karakterlerle çizildi; zehir yalnızca etiketli şişe olarak sembolik gösterildi.
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "title", "heat", "car", "cheat", "hicks", "finish"];
const INKC = "#1c140c", ACC = "#ffc23a", CARDBG = "rgba(34,24,14,.88)", SUBC = "#f6e8cc";
const SX = -40, FXL = 40;   // başlangıç ve bitiş çizgisi (x)
let R = {};

function makeCar(E) {
  const g = E.group(null, [0, -50, 0]), blk = E.mat("#24242a"), red = E.mat("#8a2a22");
  E.box(2.6, 0.45, 1.3, blk, [0, 0.55, 0], { parent: g });
  E.box(0.9, 0.5, 1.1, red, [0.95, 0.95, 0], { parent: g });           // motor kaputu
  E.box(0.9, 0.35, 1.2, E.mat("#6a3a22"), [-0.55, 1.0, 0], { parent: g }); // koltuk
  E.box(0.12, 0.6, 1.2, E.mat("#6a3a22"), [-1.0, 1.0, 0], { parent: g });
  E.cyl(0.03, 0.03, 0.5, blk, [0.35, 1.25, 0.25], { parent: g, rot: [0, 0, -0.5], center: true, seg: 6 });
  E.cyl(0.14, 0.14, 0.03, blk, [0.25, 1.48, 0.25], { parent: g, rot: [0, 0, 1.1], center: true, seg: 14 });
  g.userData.wheels = [];
  for (const [x, z] of [[-0.85, 0.7], [0.95, 0.7], [-0.85, -0.7], [0.95, -0.7]]) {
    const w = E.group(g, [x, 0.42, z]);
    E.cyl(0.42, 0.42, 0.1, E.mat("#2a2a2a"), [0, 0, 0], { parent: w, rot: [Math.PI / 2, 0, 0], center: true, seg: 20 });
    for (let k = 0; k < 4; k++) E.box(0.06, 0.72, 0.04, E.mat("#d8c8a0"), [0, 0, z > 0 ? 0.06 : -0.06], { parent: w, center: true, rot: [0, 0, (k * Math.PI) / 4] });
    g.userData.wheels.push(w);
  }
  E.sphere(0.12, E.mat("#f0e8c0", { emissive: "#806020", glow: 0.3 }), [1.42, 1.0, 0.4], { parent: g, seg: 10 });
  E.sphere(0.12, E.mat("#f0e8c0", { emissive: "#806020", glow: 0.3 }), [1.42, 1.0, -0.4], { parent: g, seg: 10 });
  return g;
}
function bottle(E, txt, col) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.11, 0.11, 0.32, E.mat(col), [0, 0, 0], { parent: g, seg: 14 });
  E.cyl(0.04, 0.09, 0.12, E.mat(col), [0, 0.32, 0], { parent: g, seg: 10 });
  E.cyl(0.045, 0.045, 0.05, E.mat("#c8a060"), [0, 0.44, 0], { parent: g, seg: 8 });
  E.label(E.T.sign(txt, { bg: "#f4ecd0", size: 110, w: 512, h: 256 }), 0.24, 0.13, [0, 0.16, 0.115], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#c8a878"), 600, 0.25, [0, -0.03, 0]);
  E.box(140, 0.03, 4.2, E.mat("#ffffff", { map: (() => { const t = T.sand("#d8bc88").clone(); t.needsUpdate = true; t.repeat.set(35, 1); return t; })() }), [0, -0.02, 0]);
  S.hills({ z: -80, col: "#b8a070", n: 7 }); S.clouds({ n: 4, y: 45, z: -150 });
  for (let x = -60; x <= 60; x += 9) { S.tree(x + 2, -6 - (x % 2), { type: "round", s: 0.9, col: "#8a9a4a" }); S.fence(x, x + 7, -3.2, { col: "#c8b080" }); }
  // başlangıç
  for (const z of [-2.6, 2.6]) E.cyl(0.08, 0.08, 4, E.mat("#6a4a2a"), [SX, 0, z], { seg: 8 });
  E.label(T.sign("MARATON · 1904", { bg: "#f4ecd0", fg: "#8a2a22", size: 120 }), 5, 0.9, [SX, 3.6, 0], { rot: [0, Math.PI / 2, 0] });
  // bitiş
  for (const z of [-2.6, 2.6]) E.cyl(0.08, 0.08, 4, E.mat("#6a4a2a"), [FXL, 0, z], { seg: 8 });
  E.label(T.sign("BİTİŞ", { bg: "#f4ecd0", fg: "#2a5a2a", size: 170 }), 5, 0.9, [FXL, 3.6, 0], { rot: [0, Math.PI / 2, 0] });
  R.ribbon = E.box(0.04, 0.04, 5.2, E.mat("#e8e0d0"), [FXL, 1.2, 0], { center: true });
  E.box(6, 0.6, 1.4, E.mat("#8a6a42", { map: T.planks("#8a6a42") }), [FXL + 1, 0, -4.8]); E.box(6, 0.6, 1.4, E.mat("#8a6a42", { map: T.planks("#8a6a42") }), [FXL + 1, 0.6, -5.6]);
  R.car = makeCar(E);
  R.dust = []; for (let i = 0; i < 10; i++) { const d = E.sphere(0.35, E.mat("#e8d4a8", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 10 }); d.castShadow = false; R.dust.push(d); }
  R.poison = bottle(E, "FARE ZEHRİ", "#3a5a3a"); R.brandy = bottle(E, "BRENDİ", "#7a3a1a");
  R.medal = E.group(null, [0, -50, 0]); E.cyl(0.22, 0.22, 0.05, E.mat("#f0c040", { emissive: "#806010", glow: 0.3 }), [0, 0, 0], { parent: R.medal, rot: [Math.PI / 2, 0, 0], center: true, seg: 24 });
  const spec = (shirt, seed, o = {}) => ({ skin: "#f0c8a0", shirt, pants: "#f0ead8", shoes: "#3a2a1a", hair: "short", hairCol: "#4a2a14", seed, ...o });
  E.actor("lorz", spec("#f4f0e4", 2731, { hairCol: "#2a1a10" }));
  E.actor("hicks", spec("#c84a3a", 2732, { moustache: "#6a4a2a", hairCol: "#6a4a2a" }));
  E.actor("kosucu3", spec("#3a6ab0", 2733, { skin: "#c98f66", hairCol: "#1a1010" }));
  E.actor("kosucu4", spec("#e8c84a", 2734, { hair: "part", hairCol: "#8a5a2a" }));
  E.actor("sofor", { skin: "#e8b890", shirt: "#4a4a3a", jacket: "#3a3a30", pants: "#2a2a2a", hat: "cap", hatCol: "#3a3a30", seed: 2735 });
  E.actor("yardimci", { skin: "#f0c8a0", shirt: "#f0e8d8", jacket: "#2a2a3a", pants: "#2a2a3a", hat: "bowler", hatCol: "#1a1a22", moustache: "#2a1a10", seed: 2736 });
  E.actor("hakem", { skin: "#e0b088", shirt: "#f0e8d8", jacket: "#5a3a2a", pants: "#3a2a20", hat: "bowler", hatCol: "#3a2a1a", seed: 2737 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.car, ...R.dust, R.poison, R.brandy, R.medal); R.ribbon.visible = true; R.ribbon.scale.set(1, 1, 1); }
// araba (x, z) konumunda; wheels dönüyor; toz arkadan çıkıyor
function car(f, x, z, moving = true, dir = 1) {
  put(R.car, x, 0.02 * Math.abs(Math.sin(f * 0.7)) * (moving ? 1 : 0), z, dir > 0 ? 0 : Math.PI, 1);
  R.car.userData.wheels.forEach((w) => (w.rotation.z = moving ? -f * 0.35 : 0));
  if (moving) R.dust.forEach((d, i) => { const u = pm(f * 0.04 + i / R.dust.length); put(d, x - dir * (1.4 + u * 3.5), 0.3 + u * 0.8, z + Math.sin(i * 2.3) * 0.5 * u, 0, 0.6 + u * 1.6); d.material.opacity = 0.75 * (1 - u); });
}

const HOOK_CAM = { pos: [0.9, 1.5, 6.4], look: [0.0, 1.05, 0], fov: 50 };
const hookOv = (a = 1) => all(hookQ("1904 MARATONU", "EN GARİP YARIŞ", a, "#ffffff", ACC));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "golden", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = () => {
    car(f, 0, 0, true);
    A.push({ id: "sofor", pos: [0.25, 0.55, -0.25], st: st(2735, { legs: "sit", arms: "hold", face: "determined" }) });
    A.push({ id: "lorz", pos: [-0.55, 0.55, 0.3], st: st(2731, { legs: "sit", arms: "wave", face: "grin", phase: f / 20 }) });
  };

  switch (sh.name) {
    case "hook": {
      const B = sw(7) - 3; // "kazanan ise zehir içti"
      if (f < B) {
        hookScene();
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [0.85, 1.5, 5.8], look: [0.0, 1.05, 0], fov: 50 }], { creep: 0 });
        focusPt = [0, 1, 0];
        overlay = all(hookOv(), card("KOŞUCU ARABAYLA GİTTİ!", "Olimpiyat maratonunda", X.span(f, sw(5), sw(5) + 6)));
      } else {
        const x = 10 + (f - B) * 0.02;
        A.push({ id: "hicks", pos: [x, 0, 0.3], st: st(2732, { face: "sad", legs: "walk", phase: f / 24, tilt: 8 * Math.sin(f / 9), sweat: true }), flip: true });
        A.push({ id: "yardimci", pos: [x + 0.9, 0, -0.4], st: st(2736, { face: "talk", talk: E.talk(f), arms: "holdR", look: -0.5 }) });
        put(R.poison, x + 0.55, 1.25, 0.0, 0.3, 1);
        cam = E.camAt(f, [{ f: B, pos: [x + 0.4, 1.4, 3.6], look: [x + 0.4, 1.3, 0], fov: 50 }, { f: sh.f1, pos: [x + 0.6, 1.4, 3.2], look: [x + 0.5, 1.3, 0], fov: 50 }]);
        focusPt = [x + 0.4, 1.2, 0];
        overlay = all(line("KAZANAN İSE", 330, "#ffffff", 120), line("ZEHİR İÇTİ!", 450, "#7ad07a", 130, X.span(f, sw(9) - 3, sw(9) + 6)), note("ÇOK TEHLİKELİ", X.span(f, sw(9), sw(9) + 6), 790, 600));
      }
      break;
    }
    case "title": {
      const run = X.span(f, sw(5) - 6, sh.f1);
      [["lorz", 2731, -0.8], ["hicks", 2732, 0.0], ["kosucu3", 2733, 0.8], ["kosucu4", 2734, 1.5]].forEach(([id, sd, z], i) => A.push({ id, pos: [SX + 0.6 + run * 3 + (i % 2) * 0.2, 0, z - 0.3], st: st(sd, { face: "determined", legs: run > 0 ? "run" : "stand", phase: f / 14 + i * 0.3, arms: run > 0 ? "hang" : "hip" }) }));
      A.push({ id: "hakem", pos: [SX - 0.8, 0, 2.2], st: st(2737, { face: "talk", arms: "up", talk: E.talk(f) }) });
      if (f >= sw(5) - 4) FX.push({ kind: "puff", t: X.span(f, sw(5) - 4, sw(5) + 10), pos: [SX - 0.6, 3.6, 2.3], size: 0.8 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 7.5, 1.8, 3.5], look: [SX, 2.0, 0], fov: 50 }, { f: sh.f1, pos: [SX + 7.0, 1.8, 3.0], look: [SX + 1, 1.8, 0], fov: 50 }]);
      focusPt = [SX, 1.3, 0];
      overlay = all(stampTxt("1904", 360, "#8a2a22", 150, X.span(f, sh.f0, sh.f0 + 8), -0.05), line("OLİMPİYAT MARATONU", 500, "#ffffff", 105, X.span(f, sw(4) - 3, sw(4) + 6)), card("ST. LOUIS · ABD", "1904 Olimpiyatları"));
      break;
    }
    case "heat": {
      light = ["golden", "day", 0.4];
      const x = -14 + (f - sh.f0) * 0.03;
      A.push({ id: "kosucu3", pos: [x, 0, 0.2], st: st(2733, { face: "sad", legs: "run", phase: f / 16, sweat: true }), flip: true });
      A.push({ id: "kosucu4", pos: [x - 1.6, 0, -0.5], st: st(2734, { face: "nervous", legs: "run", phase: f / 15 + 0.4, sweat: true }), flip: true });
      const B = sw(4) - 3; // "yollar toz içinde" → araba geçer, toz bulutu
      if (f >= B) { car(f, x + 6 - (f - B) * 0.12, 1.2, true, -1); for (let i = 0; i < 4; i++) FX.push({ kind: "dust", t: pm(f * 0.03 + i * 0.25), pos: [x + 0.5 - i * 0.7, 0.6, 1.0], size: 1.4 }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [x + 2.5, 1.3, 4.6], look: [x, 1.3, 0], fov: 50 }, { f: sh.f1, pos: [x + 2.8, 1.3, 4.3], look: [x + 0.3, 1.3, 0], fov: 50 }]);
      focusPt = [x, 1.2, 0];
      const thermo = (g, w) => { const k = w / 1080, x0 = 900 * k, y0 = 640 * k, hh = 380 * k, p = X.smooth(X.span(f, sh.f0, sw(2))); g.save(); g.fillStyle = "#f4f0e8"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x0 - 30 * k, y0, 60 * k, hh, 30 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x0, y0 + hh + 30 * k, 52 * k, 0, 7); g.fillStyle = "#e0402a"; g.fill(); g.stroke(); g.fillStyle = "#e0402a"; g.fillRect(x0 - 16 * k, y0 + hh - hh * 0.92 * p, 32 * k, hh * 0.92 * p + 30 * k); g.restore(); };
      overlay = all(tint("#ffb04a", 0.12), line("HAVA 30 °C ÜSTÜ", 330, "#ffffff", 120), line("YOLLAR TOZ İÇİNDE", 450, "#e8c48a", 105, X.span(f, sw(4) - 3, sw(4) + 6)), thermo);
      break;
    }
    case "car": {
      const B1 = sw(3) - 2, B2 = sw(5) - 3; // "arabaya bindi", "sonra inip birinci geldi"
      if (f < B1) {
        A.push({ id: "lorz", pos: [5, 0, 0.6], st: st(2731, { face: "sad", legs: "walk", phase: f / 26, tilt: 6, sweat: true, arms: "hip" }), flip: true });
        car(f, 5 - 6 + (f - sh.f0) * 0.05, -0.9, true, 1);
        A.push({ id: "sofor", pos: [5 - 6 + (f - sh.f0) * 0.05 + 0.25, 0.55, -1.15], st: st(2735, { legs: "sit", arms: "hold" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [6.2, 1.5, 5.0], look: [4.6, 1.2, 0], fov: 50 }, { f: B1, pos: [6.0, 1.5, 4.6], look: [4.6, 1.2, 0], fov: 50 }]);
        focusPt = [5, 1.1, 0.2];
        overlay = all(line("BİR KOŞUCU YORULUNCA", 330, "#ffffff", 100));
      } else if (f < B2) {
        hookScene();
        FX.push({ kind: "stars", t: f / 30, pos: [-0.5, 2.6, 0.3], size: 0.7 });
        cam = E.camAt(f, [{ f: B1, pos: [1.9, 1.5, 4.4], look: [0, 1.2, 0], fov: 50 }, { f: B2, pos: [1.6, 1.5, 4.0], look: [0, 1.2, 0], fov: 50 }]);
        focusPt = [0, 1, 0];
        overlay = all(line("ARABAYA BİNDİ!", 330, ACC, 120), card("YOLUN BİR KISMI ARABAYLA", "Koşmak yerine araba!", X.span(f, B1 + 4, B1 + 10)));
      } else {
        const t = X.span(f, B2, sh.f1);
        A.push({ id: "lorz", pos: [FXL - 2 + t * 3, 0, 0.2], st: st(2731, { face: "grin", legs: "run", phase: f / 14, arms: "cheer" }), flip: true });
        if (FXL - 2 + t * 3 > FXL) { R.ribbon.scale.set(1, 1, 0.5); FX.push({ kind: "stars", t: f / 30, pos: [FXL, 2.4, 0.2], size: 0.8 }); }
        cam = E.camAt(f, [{ f: B2, pos: [FXL + 3.5, 1.6, 4.2], look: [FXL - 0.3, 1.4, 0], fov: 50 }, { f: sh.f1, pos: [FXL + 3.2, 1.6, 3.8], look: [FXL, 1.4, 0], fov: 50 }]);
        focusPt = [FXL, 1.2, 0];
        overlay = all(line("SONRA İNİP", 330, "#ffffff", 120), line("BİRİNCİ GELDİ", 450, ACC, 125, X.span(f, sw(7) - 3, sw(7) + 6)));
      }
      break;
    }
    case "cheat": {
      const M = sw(2) - 2; // "madalyası alındı"
      A.push({ id: "lorz", pos: [FXL + 2.40, 0, 0.3], st: st(2731, { face: f < M ? "nervous" : "sad", arms: f < M ? "hip" : "shrug", sweat: true }), flip: true });
      A.push({ id: "hakem", pos: [FXL + 0.90, 0, 0.2], st: st(2737, { face: "angry", arms: "point", look: 0.5 }) });
      const mt = X.easeIn(X.span(f, M, M + 18));
      put(R.medal, FXL + 2.40 - mt * 1.5, 0.95 + mt * 0.25, 0.6, f * 0.2, 0.8);
      cam = E.camAt(f, [{ f: sh.f0, pos: [FXL + 1.65, 1.4, 5.4], look: [FXL + 1.65, 1.25, 0], fov: 50 }, { f: sh.f1, pos: [FXL + 1.65, 1.4, 5.0], look: [FXL + 1.65, 1.25, 0], fov: 50 }]);
      focusPt = [FXL + 1.70, 1.3, 0.2];
      if (f >= M) FX.push({ kind: "cross", pos: [FXL + 1.20, 1.25, 0.8], size: 0.5 * X.back(X.span(f, M, M + 8)) });
      overlay = all(stampTxt("HİLE!", 360, "#c0302a", 150, X.span(f, sh.f0 + 2, sh.f0 + 10), -0.1), line("MADALYASI ALINDI", 500, "#ffffff", 105, X.span(f, M - 3, M + 6)));
      break;
    }
    case "hicks": {
      const B = sw(8) - 3; // "fare zehri ve brendi" → şişeler yakın plan
      const x = 12 + (f - sh.f0) * 0.02;
      A.push({ id: "hicks", pos: [x, 0, 0.3], st: st(2732, { face: f < B ? "determined" : "sad", legs: "walk", phase: f / 22, tilt: 6 * Math.sin(f / 10), sweat: true }), flip: true });
      A.push({ id: "yardimci", pos: [x + 0.95, 0, -0.35], st: st(2736, { face: "talk", talk: E.talk(f), arms: "holdR", look: -0.5 }) });
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [x + 0.4, 1.45, 4.2], look: [x + 0.4, 1.35, 0], fov: 50 }, { f: B, pos: [x + 0.5, 1.45, 3.8], look: [x + 0.5, 1.35, 0], fov: 50 }]);
        overlay = all(line("GERÇEK KAZANAN", 330, "#ffffff", 115), line("THOMAS HICKS", 450, ACC, 125, X.span(f, sw(2) - 3, sw(2) + 6)), card("YOLDA \"ENERJİ\" İÇİN…", "Yardımcıları bir şey uzatıyor", X.span(f, sw(4) - 2, sw(4) + 6)));
        put(R.poison, x + 0.55, 1.25, 0.0, 0.3, 1);
      } else {
        put(R.poison, x + 0.35, 1.3, 0.45, 0.2, 1.4); put(R.brandy, x + 0.72, 1.3, 0.45, -0.2, 1.4);
        cam = E.camAt(f, [{ f: B, pos: [x + 0.6, 1.5, 2.4], look: [x + 0.5, 1.35, 0], fov: 50 }, { f: sh.f1, pos: [x + 0.6, 1.5, 2.2], look: [x + 0.5, 1.35, 0], fov: 50 }]);
        overlay = all(line("FARE ZEHRİ", 330, "#7ad07a", 125), line("+ BRENDİ", 450, "#e0a060", 120, X.span(f, sw(11) - 3, sw(11) + 6)), note("ÇOK TEHLİKELİ · BUNU DENEME", X.span(f, B + 4, B + 10), 540, 1500));
      }
      focusPt = [x + 0.4, 1.2, 0];
      break;
    }
    case "finish": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const t = X.span(f, sh.f0, LOOP - 6);
        const hx = FXL - 1.5 + t * 2.0;
        A.push({ id: "hicks", pos: [hx, 0, 0.2], st: st(2732, { face: "sad", legs: "walk", phase: f / 30, tilt: 10 * Math.sin(f / 7), sweat: true, arms: "hang" }), flip: true });
        A.push({ id: "yardimci", pos: [hx + 0.05, 0, -0.6], st: st(2736, { face: "nervous", arms: "reach" }), flip: true });
        if (hx > FXL) { R.ribbon.scale.set(1, 1, 0.5); FX.push({ kind: "check", pos: [FXL + 0.6, 2.6, 0.2], size: 0.5 * X.back(X.span(f, sw(4) - 4, sw(4) + 4)) }); }
        cam = E.camAt(f, [{ f: sh.f0, pos: [FXL + 3.0, 1.5, 4.0], look: [FXL - 0.3, 1.35, 0], fov: 50 }, { f: LOOP, pos: [FXL + 2.6, 1.5, 3.6], look: [FXL, 1.35, 0], fov: 50 }]);
        focusPt = [FXL, 1.2, 0];
        overlay = all(line("BİTİŞ ÇİZGİSİNİ", 330, "#ffffff", 120), line("ZAR ZOR GEÇTİ", 450, ACC, 125, X.span(f, sw(2) - 3, sw(2) + 6)));
      } else {
        hookScene();
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, 0];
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
