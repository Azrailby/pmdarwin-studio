// Kafanı Baykuş Gibi Çevirsen Ne Olur? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Johns Hopkins, Science 2013.
// PLAN:
// hook — alacakaranlık orman: dalda sırtı dönük baykuş başını 180° çevirip kameraya bakar; yanında boynunu tutan adam; "KAFANI BAYKUŞ GİBİ / ÇEVİRSEN NE OLUR?"
// human — adamın yakın planı, boynunu zorlar; bükülen damar simgesi + "DAMARLAR BÜKÜLÜR"; "beynine"de başı döner (yıldızlar), "BEYNE GİDEN KAN" çubuğu düşer
// owl — baykuşun başı 0 → 270° döner, altta açı kadranı sayar; "270°" büyük
// secret — damar şeması: geniş damarlar → kemikteki boşluklu kanallar → yedek kan depoları (her biri kelimesinde), maddeler
// you — dalın yanında düşünen adam, baykuş bakar; "SEN KAFANI NE KADAR ÇEVİREBİLİYORSUN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "human", "owl", "secret", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const OW = [-0.4, 1.15, -3]; // baykuşun dal üstü konumu
let R = {};

function owl(E) {
  const g = E.group(null, [0, -50, 0]);
  const B = E.mat("#8a6a48"), Lt = E.mat("#e2d0ac"), D = E.mat("#5e4630");
  E.sphere(0.3, B, [0, 0.36, 0], { parent: g, scale: [0.95, 1.2, 0.85], seg: 22 });
  E.sphere(0.25, Lt, [0, 0.32, 0.12], { parent: g, scale: [0.8, 1.0, 0.55], seg: 18 });
  for (const x of [0.26, -0.26]) E.sphere(0.22, D, [x, 0.38, -0.02], { parent: g, scale: [0.35, 1.05, 0.75], seg: 14 });
  const tail = E.cone(0.12, 0.25, D, [0, 0.0, -0.22], { parent: g, rot: [-2.4, 0, 0], seg: 10 });
  for (const x of [0.09, -0.09]) E.cone(0.04, 0.08, E.mat("#e8b030"), [x, -0.04, 0.12], { parent: g, rot: [1.4, 0, 0], seg: 8 });
  const head = E.group(g, [0, 0.82, 0]);
  E.sphere(0.28, B, [0, 0, 0], { parent: head, seg: 24 });
  E.sphere(0.25, Lt, [0, -0.01, 0.15], { parent: head, scale: [1, 0.92, 0.36], seg: 20 });
  for (const x of [0.1, -0.1]) { E.sphere(0.085, E.mat("#ffc21a"), [x, 0.035, 0.24], { parent: head, seg: 14 }); E.sphere(0.05, E.mat("#0b0b0b"), [x, 0.035, 0.31], { parent: head, seg: 10 }); E.sphere(0.014, E.mat("#ffffff"), [x - 0.015, 0.055, 0.355], { parent: head, seg: 6 }); }
  E.cone(0.04, 0.1, E.mat("#4a3a2a"), [0, 0.02, 0.3], { parent: head, rot: [Math.PI * 0.85, 0, 0], seg: 8 });
  for (const x of [0.15, -0.15]) E.cone(0.055, 0.16, D, [x, 0.2, 0], { parent: head, rot: [0, 0, x > 0 ? -0.35 : 0.35], seg: 8 });
  g.userData = { head }; return g;
}
function putOwl(o, x, y, z, yaw, headYaw, s = 1.35) { put(o, x, y, z, yaw, s); o.userData.head.rotation.set(0, headYaw, 0); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a7a3a"), 600, 0.25, [0, -0.02, 0]);
  for (let i = 0; i < 16; i++) S.tree(-40 + i * 5.5 + hsh(i, 1) * 2, -14 - hsh(i, 2) * 14, { type: "pine", s: 1.4 + hsh(i, 3) * 0.8, col: "#2f5a3a" });
  E.cyl(0.28, 0.38, 6, E.mat("#5a3e28", { map: T.wood("#5a3e28") }), [-2.3, 0, -3.1], { seg: 14 });
  R.branch = E.cyl(0.075, 0.09, 2.6, E.mat("#6a4a30", { map: T.wood("#6a4a30") }), [-1.0, OW[1], -3.05], { center: true, rot: [0, 0, Math.PI / 2], seg: 10 });
  S.hills({ z: -70, col: "#3a5a4a", n: 8 });
  R.owl = owl(E);
  E.actor("adam", { skin: "#e9c3a0", shirt: "#3a7ad0", pants: "#3a3a4a", hair: "short", hairCol: "#2a1a10", seed: 1272 });
}

function reset() { }
const DUSK = (X) => ({ ...X.LIGHTS.golden, sunI: 1.3, el: 22, top: "#34447a", bot: "#f0a070", fog: "#b08aa0", warm: 0.03, sat: 1.1 });
const HOOK_CAM = { pos: [0.2, 1.9, 1.6], look: [0.2, 2.1, -3], fov: 50 };
const hookOv = (a = 1) => all(line("KAFANI BAYKUŞ GİBİ", 300, "#ffffff", 96, a), line("ÇEVİRSEN NE OLUR?", 410, ACC, 108, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = DUSK(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  // kanca: sırtı dönük baykuş başını arkaya çevirmiş bakıyor; adam boynunu tutuyor
  const hookScene = (t, stz) => {
    putOwl(R.owl, OW[0], OW[1], OW[2], Math.PI, Math.PI + 0.18 * Math.sin(t / 9));
    A.push({ id: "adam", pos: [0.75, 0, -2.3], st: stz(1272, { face: "nervous", arms: "facepalm", headTilt: 10, sweat: true }) });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.9, 1.0], look: [0.1, 2.1, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.6, -3];
      overlay = hookOv();
      break;
    }
    case "human": {
      const B = sw(4) - 3; // "beynine"
      putOwl(R.owl, OW[0], OW[1], OW[2], 0.3, 0);
      A.push({ id: "adam", pos: [0.85, 0, -2.4], st: st(1272, { face: f < B ? "nervous" : "scared", arms: "facepalm", headTilt: 12 + 6 * Math.sin(f / 4) * (f < B ? 1 : 0.3), sweat: true }) });
      if (f >= B) FX.push({ kind: "stars", t: pm(f / 20), pos: [0.85, 2.35, -2.4], size: 0.6 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.85, 1.75, 0.4], look: [0.85, 1.45, -2.4], fov: 50 }, { f: sh.f1, pos: [0.85, 1.7, -0.1], look: [0.85, 1.4, -2.4], fov: 50 }]);
      focusPt = [0.85, 1.7, -2.4];
      const lv = 1 - 0.7 * X.smooth(X.span(f, B, B + 30));
      overlay = all(line("DAMARLAR BÜKÜLÜR", 300, "#ff6a5a", 100, X.span(f, sh.f0, sh.f0 + 6)), kink(X.span(f, sh.f0 + 4, sh.f0 + 12), f), meter("BEYNE GİDEN KAN", lv, X.span(f, B - 4, B + 2), f >= B + 20 ? "AZALIR" : null));
      break;
    }
    case "owl": {
      const T0 = sw(2) - 2, T1 = sw(6) + 4; // "başını" → "dereceye"
      const p = X.smooth(X.span(f, T0, T1)), ang = 270 * p;
      putOwl(R.owl, OW[0], OW[1], OW[2], 0, -ang * Math.PI / 180);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.2, 2.2, 0.2], look: [-0.4, 2.15, -3], fov: 50 }, { f: sh.f1, pos: [-0.25, 2.2, -0.3], look: [-0.4, 2.15, -3], fov: 50 }]);
      focusPt = [OW[0], 2.1, OW[2]];
      overlay = all(line("BAYKUŞ İSE", 300, "#ffffff", 110), dial(ang, X.span(f, T0 - 6, T0)), ang > 269 ? bigNum("270°", 450, ACC, 150, X.back(X.span(f, T1 - 2, T1 + 8))) : null);
      break;
    }
    case "secret": {
      const P = [sw(0), sw(5) - 3, sw(8) - 3, sw(13) - 3]; // sırrı / boynundaki / kemiklerin / yedek
      putOwl(R.owl, OW[0], OW[1], OW[2], 0, 0.5 * Math.sin(f / 18));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 2.2, -0.5], look: [-0.4, 2.15, -3], fov: 50 }, { f: sh.f1, pos: [-0.3, 2.2, -0.9], look: [-0.4, 2.15, -3], fov: 50 }]);
      focusPt = [OW[0], 2.1, OW[2]];
      const a = X.span(f, P[1] - 6, P[1]);
      overlay = all(f < P[1] ? line("SIRRI:", 300, "#ffffff", 110) : null, f < P[1] ? line("ÖZEL DAMAR YAPISI", 420, ACC, 100, X.span(f, sw(2) - 3, sw(2) + 5)) : null,
        f < P[1] ? note("BOYUN DAMARLARI", X.span(f, sw(3) - 2, sw(3) + 6), 540, 1400, "#fff27a", "#c0202a") : null,
        a > 0 ? neckPanel(f, a, X.span(f, P[1], P[1] + 10), X.span(f, P[2], P[2] + 10), X.span(f, P[3], P[3] + 10)) : null);
      break;
    }
    case "you": {
      putOwl(R.owl, OW[0], OW[1], OW[2], 0.35, 0.5 + 0.5 * Math.sin(f / 14));
      A.push({ id: "adam", pos: [0.75, 0, -2.4], st: st(1272, { face: "think", arms: "chin", headTilt: 8 * Math.sin(f / 10) }) });
      FX.push({ kind: "question", pos: [1.3, 2.55, -2.4], size: 0.35 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.9, 1.4], look: [0.2, 2.1, -3], fov: 50 }, { f: sh.f1, pos: [0.2, 1.9, 1.0], look: [0.2, 2.1, -3], fov: 50 }]);
      focusPt = [0.75, 1.7, -2.4];
      overlay = all(line("SEN KAFANI", 300, "#ffffff", 110), line("NE KADAR ÇEVİREBİLİYORSUN?", 410, ACC, 80, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        putOwl(R.owl, OW[0], OW[1], OW[2], 0.35, 0.3);
        A.push({ id: "adam", pos: [0.75, 0, -2.4], st: st(1272, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.9, 1.0], look: [0.2, 2.1, -3], fov: 50 }, { f: LOOP, pos: [0.2, 1.9, 1.6], look: [0.2, 2.1, -3], fov: 50 }]);
        focusPt = [0.75, 1.7, -2.4];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 420));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.6, -3];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// bükülen damar simgesi (sağ üst)
const kink = (a, f) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(800 * k, 600 * k);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(-170 * k, -130 * k, 340 * k, 260 * k, 24 * k); g.fill();
  g.lineCap = "round"; for (const [lw, c] of [[44, INKC], [30, "#d83a3a"]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(-130 * k, 60 * k); g.bezierCurveTo(-40 * k, 60 * k, -30 * k, -80 * k, 0, -20 * k); g.bezierCurveTo(30 * k, 40 * k, 40 * k, -60 * k, 130 * k, -60 * k); g.stroke(); }
  g.fillStyle = "#ffffff"; g.font = FONT(900, 80 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 12 * k; g.strokeStyle = INKC; g.strokeText("✗", 0, -10 * k); g.fillStyle = "#ffd24a"; g.fillText("✗", 0, -10 * k);
  g.restore(); };
// açı kadranı (alt)
const dial = (ang, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, cx = 540 * k, cy = 1500 * k, r = 140 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.arc(cx, cy, r + 30 * k, 0, 7); g.fill();
  g.fillStyle = "rgba(255,210,74,.85)"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + ang * Math.PI / 180); g.closePath(); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 6 * k; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  g.fillStyle = "#fff"; g.font = FONT(900, 70 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 12 * k; g.strokeStyle = INKC; const t = Math.round(ang) + "°"; g.strokeText(t, cx, cy); g.fillText(t, cx, cy); g.restore(); };
// boyun şeması: omurlar + geniş damar + boşluklu kanallar + yedek kan depoları
const neckPanel = (f, a, pA, pB, pC) => (g, w, h) => { const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "rgba(16,14,30,.86)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff"; g.font = FONT(900, 74 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 14 * k; g.strokeStyle = INKC;
  const T = pC > 0.01 ? "YEDEK KAN DEPOLARI" : pB > 0.01 ? "KEMİKTE GENİŞ KANALLAR" : "GENİŞ DAMARLAR"; g.strokeText(T, w / 2, 320 * k); g.fillStyle = ACC; g.fillText(T, w / 2, 320 * k);
  // baş (üst)
  g.fillStyle = "#8a6a48"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.ellipse(540 * k, 500 * k, 150 * k, 90 * k, 0, 0, 7); g.fill(); g.stroke();
  // yedek kan depoları (baş tabanında)
  if (pC > 0.01) { const pu = 1 + 0.15 * Math.sin(f / 4); g.fillStyle = "#e0303a"; for (const x of [440, 640]) { g.beginPath(); g.ellipse(x * k, 590 * k, 55 * k * pC * pu, 40 * k * pC * pu, 0, 0, 7); g.fill(); g.stroke(); } }
  // damar (geniş) — omurların içinden geçer
  const vw = 20 + 26 * pA; g.lineCap = "round"; for (const [lw, c] of [[vw + 12, INKC], [vw, "#d83a3a"]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(540 * k, 600 * k); g.lineTo(540 * k, 1180 * k); g.stroke(); }
  // omurlar
  for (let i = 0; i < 5; i++) { const y = (640 + i * 110) * k; g.fillStyle = "#efe6d0"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(400 * k, y, 280 * k, 70 * k, 20 * k); g.fill(); g.stroke();
    const hr = (24 + 22 * pB) * k; g.fillStyle = "#2a1a2a"; for (const x of [450, 630]) { g.beginPath(); g.arc(x * k, y + 35 * k, hr * 0.6, 0, 7); g.fill(); }
    g.fillStyle = "#d83a3a"; g.fillRect(540 * k - vw * k / 2, y - 2 * k, vw * k, 74 * k);
    if (pB > 0.01) { g.strokeStyle = ACC; g.lineWidth = 6 * k; for (const x of [450, 630]) { g.beginPath(); g.arc(x * k, y + 35 * k, hr * 0.6 + 6 * k, 0, 7); g.stroke(); } } }
  // akış okları
  g.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { const y = (1180 - pm(f / 40 + i / 4) * 560) * k; g.beginPath(); g.moveTo(540 * k, y - 16 * k); g.lineTo(528 * k, y + 8 * k); g.lineTo(552 * k, y + 8 * k); g.closePath(); g.fill(); }
  g.restore();
  bullets(["GENİŞ DAMARLAR", "BOŞLUKLU KEMİK KANALLARI", "YEDEK KAN DEPOLARI"], 1380, [pA, pB, pC], "#ffffff", "rgba(40,30,60,.92)", 50)(g, w, h); };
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
