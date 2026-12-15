// Kendiliğinden Yanan İnsanlar Gerçek mi? — PMDARWIN (Barış anlatıcı sesi). Kaynak: BBC Science, Britannica.
// Görsel güvenlik: yanan insan/beden YOK — boş koltuk, yanık izi, gazete, mum/fitil şeması, koltuğa bırakılmış palto.
// PLAN:
// hook — loş Viktorya odası: yanık izli boş koltuktan duman tütüyor, kapıda şaşkın dedektif; soru kartı; sessiz arada dönen gazete 'ESRARENGİZ YANGIN!'
// history — panoda eski gazete küpürleri 'TARİHTEKİ VAKALAR'; 'ama'da oda: koltukta yanık ✗, perde/kitap/gazete sağlam ✓ 'ÇEVRESİ SAĞLAM!'
// wick — bilim insanı dev mumun yanında 'FİTİL ETKİSİ'; sessiz arada mum yakın plan: eriyen mum fitile çekilir
// cause — kül tablasında sigara 'SİGARA' → şömineden kıvılcım koltuktaki paltoya 'KIVILCIM' → paltoda küçük alev 'GİYSİ TUTUŞUR';
//         'vücut'ta mum şeması 'GİYSİ = FİTİL · YAĞ = MUM', 'yavaş'ta mum yavaşça erir
// truth — kanca kadrajı 'KENDİLİĞİNDEN DEĞİL!' ✗; 'ama'da kararan oda, paltoda sinsi küçük alev + 'ŞÖMİNEYE SİPER · SİGARAYI SÖNDÜR'
// you — düşünen dedektif 'SEN BU HİKÂYELERİ DUYMUŞ MUYDUN?'
// cta — dedektif şapkasını sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "history", "wick", "cause", "truth", "you", "cta"];
const INKC = "#1a1012", ACC = "#ffc24a", CARDBG = "rgba(26,14,14,.88)", SUBC = "#f4e6dc";
const BAD = "#e04a3a", OK = "#3ac46a";
const CH = [0.35, 0, -1.2], FP = [-2.2, 0, -2.75], CX = 40, BX = 20; // koltuk, şömine, mum seti, pano
let R = {};

function flame(E, parent, pos, s = 1) {
  const g = E.group(parent, pos);
  E.cone(0.09 * s, 0.32 * s, E.mat("#ff8a2a", { emissive: "#ff6a1a", glow: 1.2 }), [0, 0, 0], { parent: g, seg: 10 });
  E.cone(0.05 * s, 0.2 * s, E.mat("#ffe27a", { emissive: "#ffd04a", glow: 1.4 }), [0, 0.01, 0.02 * s], { parent: g, seg: 8 });
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; } });
  return g;
}
function scorchTex(E) { return canvasTex(E, 256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const gr = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, "rgba(20,12,10,.95)"); gr.addColorStop(0.6, "rgba(40,24,16,.75)"); gr.addColorStop(1, "rgba(60,40,30,0)"); c.fillStyle = gr; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.planks("#6a4a32"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 7, d: 6, wall: T.wallpaper("#3a5a4a", "#2f4e40"), floor: T.planks("#7a5236"), window: false, door: true });
  S.rug(0.2, -0.8, 3.2, 2.4, "#7a2a2a");
  // şömine
  const BR = E.mat("#8a4a3a", { map: T.brick("#8a4a3a") });
  E.box(1.8, 1.3, 0.5, BR, [FP[0], 0, FP[2]]); E.box(2.0, 0.12, 0.6, E.mat("#5a3a2a"), [FP[0], 1.3, FP[2]]);
  E.box(1.0, 0.8, 0.1, E.mat("#120a08"), [FP[0], 0.1, FP[2] + 0.21]);
  R.fire = []; for (let i = 0; i < 3; i++) R.fire.push(flame(E, null, [FP[0] - 0.25 + i * 0.25, 0.15, FP[2] + 0.2], 1.4));
  for (let i = 0; i < 3; i++) E.cyl(0.05, 0.05, 0.7, E.mat("#4a2a1a"), [FP[0], 0.15, FP[2] + 0.18 + i * 0.01], { center: true, rot: [0, 0, Math.PI / 2 + (i - 1) * 0.3], seg: 6 });
  // koltuk (arkalıklı, kollu)
  const UP = E.mat("#8a2a3a", { map: T.carpet("#8a2a3a", "#6a1a2a") });
  R.chair = E.group(null, CH, -0.25);
  E.box(1.0, 0.45, 0.85, UP, [0, 0, 0], { parent: R.chair }); E.box(1.0, 0.85, 0.22, UP, [0, 0.45, -0.32], { parent: R.chair });
  for (const s of [-1, 1]) E.box(0.18, 0.3, 0.85, UP, [s * 0.5, 0.45, 0], { parent: R.chair });
  R.scorch = E.plane(0.75, 0.6, E.flat("#ffffff", { map: scorchTex(E), transparent: true }), [0, 0.455, 0.05], { parent: R.chair, rot: [-Math.PI / 2, 0, 0], noink: true, noShadow: true }); R.scorch.material.depthWrite = false;
  R.scorch2 = E.plane(0.7, 0.55, E.flat("#ffffff", { map: scorchTex(E), transparent: true }), [0, 0.8, -0.2], { parent: R.chair, noink: true, noShadow: true }); R.scorch2.material.depthWrite = false;
  // palto (koltuğa bırakılmış)
  R.coat = E.group(R.chair, [0, 0, 0]);
  E.box(0.8, 0.07, 0.55, E.mat("#6a5a3a"), [0, 0.46, 0.08], { parent: R.coat }); E.box(0.8, 0.6, 0.07, E.mat("#6a5a3a"), [0, 0.5, -0.2], { parent: R.coat });
  R.coatFlame = flame(E, R.chair, [0.15, 0.5, 0.15], 0.7);
  // yan masa: kitap, gazete, kül tablası
  R.table = S.table(1.45, -1.1, { w: 0.7, d: 0.6, h: 0.7, col: "#5a3a22" });
  E.box(0.3, 0.06, 0.22, E.mat("#2a4a8a"), [1.3, 0.95, -1.2]); E.box(0.28, 0.05, 0.2, E.mat("#8a2a2a"), [1.31, 1.01, -1.2]);
  E.label(T.newspaper("GÜNLÜK", { pic: false }), 0.3, 0.4, [1.6, 0.96, -1.05], { rot: [-Math.PI / 2, 0, 0.2] });
  R.ash = E.group(null, [1.55, 0.95, -1.25]); E.cyl(0.09, 0.07, 0.03, E.mat("#9aa0aa"), [0, 0, 0], { parent: R.ash, seg: 14 });
  E.cyl(0.008, 0.008, 0.12, E.mat("#f4f0e8"), [0.02, 0.04, 0], { parent: R.ash, center: true, rot: [0, 0, Math.PI / 2 - 0.15], seg: 6 });
  R.ember = E.sphere(0.013, E.mat("#ff6a2a", { emissive: "#ff4a1a", glow: 1.5 }), [0.08, 0.05, 0], { parent: R.ash, seg: 8 });
  // perde + lamba + raf
  for (const x of [2.2, 3.1]) E.box(0.5, 2.4, 0.06, E.mat("#c8a050"), [x, 0.6, -2.93]);
  S.shelf(-0.4, -2.75, { rot: 0 });
  // kıvılcımlar
  R.sparks = []; for (let i = 0; i < 6; i++) { const s = E.sphere(0.025, E.mat("#ffb04a", { emissive: "#ff8a2a", glow: 1.5 }), [0, -50, 0], { seg: 6 }); s.castShadow = false; R.sparks.push(s); }
  // pano + gazete küpürleri
  E.plane(3.4, 2.4, E.mat("#b88a5a", { map: T.dirt("#b88a5a") }), [BX, 1.6, -1], {});
  const heads = [["ESRARENGİZ\nYANGIN!", -1.05, 0.1, 0.08], ["KOLTUKTA\nGİZEM", 0.05, -0.1, -0.06], ["ODA SAĞLAM,\nKOLTUK YANMIŞ", 1.1, 0.12, 0.05]];
  R.clips = heads.map(([h, x, y, r]) => E.label(T.newspaper(h, { paper: "GAZETE", pic: false }), 0.95, 1.25, [BX + x, 1.6 + y, -0.98], { rot: [0, 0, r] }));
  R.paper = E.label(T.newspaper("ESRARENGİZ\nYANGIN!", { paper: "GAZETE", pic: false, col: "#a01a1a" }), 1.2, 1.6, [0, -50, 0], {});
  // mum seti
  E.box(1.6, 0.9, 0.9, E.mat("#5a3a22", { map: T.wood("#5a3a22") }), [CX, 0, -0.4]);
  E.box(6, 3.5, 0.2, E.mat("#2a3a4a"), [CX, 0, -2]);
  R.candle = E.cyl(0.24, 0.26, 0.8, E.mat("#f4ecd8"), [CX, 0.9, -0.4], { seg: 24 });
  R.pool = E.cyl(0.2, 0.2, 0.02, E.mat("#ffe8a8", { emissive: "#ffb040", glow: 0.3 }), [CX, 1.7, -0.4], { seg: 20 });
  R.wick = E.cyl(0.012, 0.012, 0.12, E.mat("#1a1a1a"), [CX, 1.7, -0.4], { seg: 6 });
  R.cflame = flame(E, null, [CX, 1.8, -0.4], 1.1);
  E.actor("dedektif", { skin: "#e8b890", shirt: "#e8e0d0", jacket: "#6a5a42", pants: "#3a3a3a", hat: "fedora", hatCol: "#4a3a2a", moustache: "#4a3020", seed: 1315 });
  E.actor("bilimci", { skin: "#d8a878", shirt: "#f4f4f4", jacket: "#f4f4f4", pants: "#3a4a6a", hair: "short", hairCol: "#2a2a2a", glasses: true, seed: 1316 });
}

function reset() { hide(R.paper); R.sparks.forEach((s) => hide(s)); R.candle.scale.y = 1; R.pool.position.y = 1.7; R.wick.position.y = 1.7; R.cflame.position.y = 1.8; }
const ROOM = (X, dim = 0) => ({ ...X.LIGHTS.interior, sun: "#ffc890", sunI: 0.75 - 0.35 * dim, az: -50, el: 35, hemiI: 0.8 - 0.35 * dim, amb: 0.25 - 0.1 * dim, top: "#3a2a22", bot: "#5a4030", warm: 0.08, con: 1.1, vig: 0.5 + 0.1 * dim });
const HOOK_CAM = { pos: [0.45, 1.5, 4.4], look: [-0.2, 1.05, -1], fov: 46 };
const hookOv = (a = 1) => hookQ("KENDİLİĞİNDEN YANAN", "İNSANLAR GERÇEK Mİ?", a);
const mark = (ok, x, y, a, s = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, b = 1 + 0.15 * Math.sin(Math.min(1, a) * Math.PI); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * b, s * b); g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = ok ? OK : BAD; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(0, 0, 70 * k, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 18 * k; g.beginPath();
  if (ok) { g.moveTo(-32 * k, 2 * k); g.lineTo(-8 * k, 28 * k); g.lineTo(34 * k, -24 * k); } else { g.moveTo(-28 * k, -28 * k); g.lineTo(28 * k, 28 * k); g.moveTo(28 * k, -28 * k); g.lineTo(-28 * k, 28 * k); } g.stroke(); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; const sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = ROOM(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, 1, -1];
  reset();
  const ph = (f % END) / END * Math.PI * 2;
  const flick = (g, i, k = 1) => { g.scale.set(1, (0.85 + 0.25 * Math.abs(Math.sin(ph * 40 + i * 1.7))) * k, 1); g.visible = k > 0.01; };
  R.fire.forEach((g, i) => flick(g, i)); flick(R.cflame, 5); R.ember.scale.setScalar(0.8 + 0.4 * Math.abs(Math.sin(ph * 30)));
  R.coatFlame.visible = false; R.coat.visible = false;
  const det = (x, z, o = {}, ff = f) => A.push({ id: "dedektif", pos: [x, 0, z], st: { blink: Math.abs(ff) < 3 ? 0 : E.blink(ff, 1315), ...E.idle(ff, 1315), face: "shock", arms: "hang", ...o } });
  const sci = (o = {}) => A.push({ id: "bilimci", pos: [CX - 0.85, 0, -0.1], st: { blink: E.blink(f, 1316), ...E.idle(f, 1316), face: "talk", talk: E.talk(f), arms: "present", ...o } });
  const smoke = (ff, n = 2, base = [CH[0], 1.0, CH[2]]) => { for (let i = 0; i < Math.min(2, n); i++) { const t = (((ff / 60 + i / 2) % 1) + 1) % 1; FX.push({ kind: "puff", pos: [base[0] + 0.12 * Math.sin(i * 2 + t * 3), base[1] + 0.1 + t * 0.8, base[2] + 0.1], size: 0.45 + 0.45 * t, t: 0.02 + t * 0.22 }); } };
  const hookScene = (ff) => { det(-0.5, 0.6, { face: "shock", arms: "up" }, ff); smoke(ff); };

  switch (sh.name) {
    case "hook": {
      const G = WF(E, 3) + 22; // sessiz ara: gazete
      if (f < G) {
        hookScene(f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: G, pos: [0.4, 1.45, 3.9], look: [-0.2, 1.05, -1], fov: 46 }], { creep: 0 });
        overlay = all(hookOv(), note("GİZEMLİ VAKA!", 1, 540, 1440, "#ffffff", BAD));
      } else {
        const p = X.span(f, G, sh.f1);
        put(R.paper, 0.4, 1.3, 1.8 - 0.4 * X.smooth(p), 0, 1); R.paper.rotation.set(0, 0, 0.08 + (1 - X.easeOut(Math.min(1, p * 1.6))) * 6.28 * 1.5);
        R.paper.scale.setScalar(0.3 + 0.7 * X.easeOut(Math.min(1, p * 1.6)));
        smoke(f);
        cam = E.camAt(f, [{ f: G, pos: [0.4, 1.2, 4.6], look: [0.4, 1.15, -1], fov: 46 }, { f: sh.f1, pos: [0.4, 1.2, 4.4], look: [0.4, 1.15, -1], fov: 46 }]);
        overlay = all(line("GERÇEK VAKALAR?", 300, "#ffffff", 110, X.span(f, G + 10, G + 16)));
      }
      break;
    }
    case "history": {
      const Am = sw(4) - 3; // ama
      if (f < Am) {
        const p = X.span(f, sh.f0, Am);
        cam = E.camAt(f, [{ f: sh.f0, pos: [BX - 1.0, 1.6, 1.6], look: [BX - 1.05, 1.6, -1], fov: 46 }, { f: Am, pos: [BX + 1.05, 1.6, 1.5], look: [BX + 1.1, 1.65, -1], fov: 46 }]);
        focusPt = [BX, 1.6, -1]; light = { ...ROOM(X), sunI: 0.9, amb: 0.35 };
        overlay = all(line("TARİHTEKİ", 300, "#ffffff", 120), line("VAKALAR", 415, ACC, 130, X.span(f, sh.f0 + 4, sh.f0 + 10)));
      } else {
        smoke(f, 2);
        cam = E.camAt(f, [{ f: Am, pos: [0.9, 2.3, 3.4], look: [0.4, 0.8, -1.3], fov: 46 }, { f: sh.f1, pos: [0.6, 2.1, 2.9], look: [0.4, 0.8, -1.3], fov: 46 }]);
        const S1 = sw(6) - 3;
        overlay = all(line("ÇEVRESİ", 300, "#ffffff", 120), line("NEREDEYSE SAĞLAM!", 415, OK, 100, X.span(f, S1, S1 + 6)),
          mark(false, 480, 980, X.span(f, Am + 4, Am + 12), 0.8), mark(true, 860, 760, X.span(f, S1, S1 + 8), 0.7), mark(true, 160, 700, X.span(f, S1 + 6, S1 + 14), 0.7), mark(true, 900, 1040, X.span(f, S1 + 12, S1 + 20), 0.7));
      }
      break;
    }
    case "wick": {
      const G = WF(E, 21) + 20; // sessiz ara: mum yakın plan
      if (f < G) {
        sci({ arms: f > sw(3) ? "point" : "present" });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX - 0.3, 1.5, 4.2], look: [CX - 0.35, 1.3, -0.3], fov: 46 }, { f: G, pos: [CX - 0.3, 1.5, 3.8], look: [CX - 0.35, 1.3, -0.3], fov: 46 }]);
        focusPt = [CX - 0.4, 1.3, -0.3]; light = { ...ROOM(X), sunI: 0.9 };
        overlay = all(line("BİLİM İNSANLARINA GÖRE", 300, "#ffffff", 84), line("FİTİL ETKİSİ", 415, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        cam = E.camAt(f, [{ f: G, pos: [CX + 0.3, 2.0, 1.5], look: [CX, 1.88, -0.4], fov: 46 }, { f: sh.f1, pos: [CX + 0.2, 1.95, 1.3], look: [CX, 1.88, -0.4], fov: 46 }]);
        focusPt = [CX, 1.7, -0.4]; light = { ...ROOM(X, 0.6) };
        overlay = all(line("ERİYEN MUM", 300, "#ffffff", 120), line("FİTİLE ÇEKİLİR", 415, ACC, 110, X.span(f, G + 12, G + 18)), arrow2d(260, 1130, 470, 900, ACC, X.span(f, G + 10, G + 20), 16), arrow2d(820, 1130, 610, 900, ACC, X.span(f, G + 10, G + 20), 16));
      }
      break;
    }
    case "cause": {
      const Sm = sw(4) - 3, Tt = sw(6) - 3, V = sw(8) - 3, Yv = sw(13) - 3; // şömine, tutuşan, vücut, yavaş
      if (f < Sm) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.75, 1.35, -0.35], look: [1.55, 0.95, -1.25], fov: 46 }, { f: Sm, pos: [1.7, 1.3, -0.5], look: [1.55, 0.95, -1.25], fov: 46 }]);
        FX.push({ kind: "puff", pos: [1.63, 1.15 + 0.15 * ((f % 40) / 40), -1.2], size: 0.2, t: (f % 40) / 40 });
        focusPt = [1.55, 0.95, -1.25];
        overlay = all(line("BİR SİGARA", 300, "#ffffff", 120), note("YA DA...", X.span(f, sw(2) - 2, sw(2) + 4), 540, 1440, "#ffffff", "#6a4a2a"));
      } else if (f < V) {
        R.coat.visible = true;
        const fl = X.span(f, Tt, Tt + 10); flick(R.coatFlame, 9, 0.2 + 0.8 * fl); if (f < Tt) R.coatFlame.visible = false;
        R.sparks.forEach((s, i) => { const t = (((f - Sm) / 22 + i / 6) % 1); put(s, FP[0] + 0.2 + (CH[0] - FP[0] - 0.2) * t, 0.5 + Math.sin(t * Math.PI) * 0.9, FP[2] + 0.3 + (CH[2] + 0.1 - FP[2] - 0.3) * t, 0, 1); });
        cam = E.camAt(f, [{ f: Sm, pos: [-0.6, 1.6, 2.0], look: [-0.9, 0.7, -1.9], fov: 46 }, { f: V, pos: [0.0, 1.5, 1.6], look: [0.1, 0.7, -1.4], fov: 46 }]);
        focusPt = [-0.6, 0.6, -1.8];
        overlay = all(line("ŞÖMİNE KIVILCIMI", 300, "#ffffff", 100), line("GİYSİ TUTUŞUR", 415, BAD, 120, X.span(f, Tt, Tt + 6)), note("PALTO", X.span(f, Sm + 10, Sm + 16), 760, 1440, "#ffffff", "#6a5a3a"));
      } else {
        const melt = X.span(f, Yv, sh.f1);
        R.candle.scale.y = 1 - 0.12 * melt; R.pool.position.y = 0.9 + 0.8 * (1 - 0.12 * melt); R.wick.position.y = R.pool.position.y; R.cflame.position.y = R.pool.position.y + 0.1;
        cam = E.camAt(f, [{ f: V, pos: [CX + 0.15, 1.9, 2.4], look: [CX, 1.75, -0.4], fov: 46 }, { f: sh.f1, pos: [CX + 0.1, 1.85, 2.1], look: [CX, 1.75, -0.4], fov: 46 }]);
        focusPt = [CX, 1.5, -0.4]; light = { ...ROOM(X, 0.4) };
        overlay = all(line("BİR MUM GİBİ", 300, "#ffffff", 120), bullets(["GİYSİ = FİTİL", "VÜCUT YAĞI = MUM"], 1370, [X.span(f, V + 2, V + 9), X.span(f, sw(10) - 2, sw(10) + 5)], "#ffffff", CARDBG, 58),
          line("YAVAŞ YAVAŞ...", 450, ACC, 100, X.span(f, Yv, Yv + 8)));
      }
      break;
    }
    case "truth": {
      const Am = sw(3) - 3; // ama
      if (f < Am) {
        hookScene(f);
        cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: Am, pos: [0.4, 1.45, 3.9], look: [-0.2, 1.05, -1], fov: 46 }]);
        overlay = all(line("YANİ", 300, "#ffffff", 120), stampTxt("KENDİLİĞİNDEN DEĞİL!", 450, BAD, 90, X.span(f, sw(1) - 2, sw(1) + 6), -0.06), mark(false, 540, 1440, X.span(f, sw(2), sw(2) + 8), 0.9));
      } else {
        R.coat.visible = true; flick(R.coatFlame, 9, 0.55);
        smoke(f, 3, [CH[0] + 0.15, 0.9, CH[2]]);
        cam = E.camAt(f, [{ f: Am, pos: [0.8, 1.2, 1.6], look: [0.3, 0.65, -1.2], fov: 46 }, { f: sh.f1, pos: [0.7, 1.15, 1.3], look: [0.3, 0.65, -1.2], fov: 46 }]);
        focusPt = [0.35, 0.6, -1.2]; light = ROOM(X, 1);
        overlay = all(tint("#0a0408", 0.25), line("AMA ÇOK SİNSİ", 300, "#ffffff", 110), line("BİR YANGIN!", 415, BAD, 120, X.span(f, sw(5) - 3, sw(5) + 5)),
          bullets(["ŞÖMİNEYE SİPER", "SİGARAYI SÖNDÜR"], 1360, [X.span(f, Am + 14, Am + 20), X.span(f, Am + 24, Am + 30)], "#ffffff", CARDBG, 56));
      }
      break;
    }
    case "you": {
      det(-0.2, 0.9, { face: "think", arms: "chin" });
      smoke(f, 2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.5, 4.4], look: [-0.1, 1.2, 0.5], fov: 46 }, { f: sh.f1, pos: [0.05, 1.5, 4.0], look: [-0.1, 1.2, 0.5], fov: 46 }]);
      focusPt = [-0.2, 1.4, 0.9];
      const Q = sw(4);
      overlay = all(line("SEN BU HİKÂYELERİ", 300, "#ffffff", 100), line("DUYMUŞ MUYDUN?", 415, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)),
        note("DUYDUM!", X.back(X.span(f, Q - 4, Q + 4)), 290, 1440, "#ffffff", "#1a6a3a"), note("İLK KEZ!", X.back(X.span(f, Q + 4, Q + 12)), 780, 1440, "#ffffff", "#1a4a8a"));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        det(-0.2, 0.9, { face: "smileOpen", arms: "wave", phase: f / 12 });
        smoke(f, 2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.05, 1.5, 4.0], look: [-0.1, 1.2, 0.5], fov: 46 }, { f: LOOP, pos: [0.1, 1.5, 4.3], look: [-0.1, 1.15, 0.3], fov: 46 }]);
        focusPt = [-0.2, 1.4, 0.9];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 600, 430));
      } else {
        hookScene(f - END);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#f4e8dc", 0.35 * (1 - back)), hookOv(back), note("GİZEMLİ VAKA!", back, 540, 1440, "#ffffff", BAD));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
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
