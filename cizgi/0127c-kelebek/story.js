// Ayaklarınla Tat Alsan? Kelebekler Öyle Yapıyor — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian, Briscoe ve ark. 2013.
// PLAN:
// hook — bahçede yalınayak yürüyen çocuk, başının yanında kelebek; "AYAKLARINLA / TAT ALSAN?"; "her adımda"da ayak yakın planı, her adımda "TUZLU!", "TATLI!" notları
// butterfly — kelebek süzülüp yaprağa konar, "KELEBEKLER BUNU YAPIYOR"; sessiz arada makro: ayaklar yaprağa değer (ses artığı miksten susturuldu)
// receptors — ayak uçları parlar, 2D halka + ok "TAT ALICILAR AYAKTA"
// female — dişi kelebek konar, ayaklarıyla yaprağı tıklatır; kontrol listesi "TADIYOR… / TIRTILLAR İÇİN UYGUN MU?" → "UYGUN!" damgası
// eggs — yaprağa tek tek yumurta bırakır; sessiz arada yumurta yakın planı + kelebek uçup gider
// you — kelebek çocuğun omzunda, çocuk düşünür; "SEN AYAKLARINLA TAT ALMAK İSTER MİYDİN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 16, CTA_Y = 0.068;

const NAMES = ["hook", "butterfly", "receptors", "female", "eggs", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const LF = [0.9, 1.06, -3.0]; // yaprak üstü (konma noktası)
let R = {};

function wingTex(E, col) { return canvasTex(E, 256, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.fillStyle = col; g.strokeStyle = "#1a1010"; g.lineWidth = 10;
  g.beginPath(); g.moveTo(250, 120); g.bezierCurveTo(200, 10, 40, 0, 12, 40); g.bezierCurveTo(0, 90, 60, 120, 250, 128); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(250, 132); g.bezierCurveTo(120, 140, 40, 190, 70, 240); g.bezierCurveTo(130, 255, 220, 200, 250, 140); g.fill(); g.stroke();
  g.lineWidth = 5; for (const [x, y] of [[60, 50], [120, 40], [100, 200], [160, 180]]) { g.beginPath(); g.moveTo(248, 128); g.lineTo(x, y); g.stroke(); }
  g.fillStyle = "#ffffff"; for (const [x, y] of [[30, 45], [45, 80], [80, 30], [90, 225], [130, 230]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
}); }
function butterfly(E) {
  const g = E.group(null, [0, -50, 0]); const D = E.mat("#2a1a14");
  E.cyl(0.018, 0.014, 0.24, D, [0, 0, 0], { parent: g, center: true, rot: [Math.PI / 2, 0, 0], seg: 10 });
  E.sphere(0.028, D, [0, 0.005, 0.13], { parent: g, seg: 12 });
  for (const x of [0.015, -0.015]) { const a = E.cyl(0.003, 0.003, 0.14, D, [x * 2, 0.06, 0.18], { parent: g, center: true, rot: [0.9, 0, x > 0 ? -0.3 : 0.3], seg: 4 }); a.castShadow = false; }
  const tex = wingTex(E, "#f08a1a"); const wm = E.flat("#ffffff", { map: tex, side: E.THREE.DoubleSide }); wm.alphaTest = 0.5;
  const wings = [];
  for (const sd of [1, -1]) { const p = E.group(g, [sd * 0.02, 0.01, 0]); const m = E.plane(0.44, 0.44, wm, [sd * 0.22, 0, 0], { parent: p, rot: [-Math.PI / 2, 0, 0] }); m.scale.x = sd > 0 ? -1 : 1; m.userData.card = true; wings.push([p, sd]); }
  const tips = [];
  for (const z of [0.06, 0, -0.06]) for (const sd of [1, -1]) { E.cyl(0.004, 0.004, 0.09, D, [sd * 0.035, -0.035, z], { parent: g, center: true, rot: [0, 0, sd * 0.6], seg: 4 }); tips.push(E.sphere(0.012, E.mat("#fff27a", { emissive: "#ffd000", glow: 1.6 }), [sd * 0.06, -0.075, z], { parent: g, seg: 8 })); }
  g.userData = { wings, tips }; return g;
}
// kelebek: konum, yön, ölçek, kanat açısı (0 = açık düz, + = yukarı kapanır), uç parıltısı
function flyB(o, p, yaw, s, flap, glow = 0) { put(o, p[0], p[1], p[2], yaw, s); o.userData.wings.forEach(([w, sd]) => (w.rotation.z = sd * flap)); o.userData.tips.forEach((t) => { t.visible = glow > 0.01; t.scale.setScalar(0.6 + glow * 0.8); }); }
function leafTex(E) { return canvasTex(E, 256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#5aa83a"; g.strokeStyle = "#2a5a1a"; g.lineWidth = 8;
  g.beginPath(); g.moveTo(128, 8); g.bezierCurveTo(250, 120, 250, 380, 128, 504); g.bezierCurveTo(6, 380, 6, 120, 128, 8); g.fill(); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 20); g.lineTo(128, 500); g.stroke(); g.lineWidth = 3; for (let i = 0; i < 7; i++) { const y = 80 + i * 58; g.beginPath(); g.moveTo(128, y + 30); g.lineTo(60, y); g.moveTo(128, y + 30); g.lineTo(196, y); g.stroke(); } }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#7ab84a"), 600, 0.25, [0, -0.02, 0]);
  for (let i = 0; i < 10; i++) S.tree(-30 + i * 7 + hsh(i, 1) * 3, -16 - hsh(i, 2) * 10, { s: 1.3, col: "#5f9e4a" });
  S.fence(-8, 8, -7); S.clouds({ n: 5, y: 32, z: -120 });
  for (let i = 0; i < 14; i++) { const x = -4 + hsh(i, 4) * 8, z = -6 + hsh(i, 5) * 3; E.sphere(0.08, E.mat(["#ff6a8a", "#ffd24a", "#ffffff", "#b07aff"][i % 4]), [x, 0.35, z], { seg: 8 }); E.cyl(0.01, 0.01, 0.35, E.mat("#3a7a2a"), [x, 0, z], { seg: 4 }); }
  // bitki
  E.cyl(0.025, 0.035, 1.05, E.mat("#3a7a2a"), [LF[0], 0, LF[2] - 0.15], { seg: 8 });
  const lm = E.mat("#ffffff", { map: leafTex(E), side: E.THREE.DoubleSide }); lm.alphaTest = 0.5;
  const leaf = (p, rx, ry, s = 1) => { const m = E.plane(0.42 * s, 0.84 * s, lm, p, { rot: [rx, ry, 0] }); m.userData.card = true; return m; };
  leaf([LF[0], LF[1] - 0.02, LF[2] + 0.1], -Math.PI / 2 + 0.12, 0, 1.0); leaf([LF[0] - 0.3, 0.75, LF[2] - 0.2], -Math.PI / 2 + 0.5, 0.9, 0.8); leaf([LF[0] + 0.3, 0.55, LF[2] - 0.1], -Math.PI / 2 + 0.5, -0.9, 0.8);
  R.eggs = []; for (let i = 0; i < 6; i++) R.eggs.push(E.sphere(0.022, E.mat("#f4f0c8"), [0, -50, 0], { scale: [1, 1.3, 1], seg: 10 }));
  R.b = butterfly(E);
  E.actor("cocuk", { skin: "#e9c3a0", shirt: "#3ab07a", pants: "#3a5a9a", shoes: "#e9c3a0", hair: "spiky", hairCol: "#4a2a14", build: "kid", seed: 1273 });
}

function reset() { hide(...R.eggs); }
const HOOK_CAM = { pos: [0.1, 1.2, 1.4], look: [0.1, 1.05, -2], fov: 50 };
const hookOv = (a = 1) => all(line("AYAKLARINLA", 300, "#ffffff", 110, a), line("TAT ALSAN?", 420, ACC, 130, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const we = (n) => Math.round(E.words[n].e * E.fps);
  let cam, light = { ...X.LIGHTS.day, el: 45 }, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => {
    A.push({ id: "cocuk", pos: [-0.15, 0, -2], st: stz(1273, { face: "grin", arms: "hang", legs: "walk", phase: t / 26 }) });
    flyB(R.b, [0.42, 1.2 + 0.05 * Math.sin(t / 6), -1.6], -0.4, 1.3, 0.55 + 0.55 * Math.sin(t / 2.2));
  };
  const leafEggs = (n) => { for (let i = 0; i < n; i++) { const e = R.eggs[i]; e.visible = true; e.position.set(LF[0] - 0.08 + (i % 3) * 0.07, LF[1] + 0.01, LF[2] + 0.14 + Math.floor(i / 3) * 0.08); } };

  switch (sh.name) {
    case "hook": {
      const H = sw(3) - 2; // "her adımda"
      if (f < H) {
        hookScene(f, st);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: H, pos: [0.1, 1.15, 1.0], look: [0.1, 1.05, -2], fov: 50 }], { creep: 0 });
        focusPt = [0, 1.2, -2];
        overlay = hookOv();
      } else {
        const t = f - H;
        A.push({ id: "cocuk", pos: [-0.2 + t * 0.012, 0, -2], st: st(1273, { face: "laugh", arms: "hang", legs: "walk", phase: f / 26 }) });
        const step = Math.floor((f - H) / 13);
        FX.push({ kind: "sparkle", t: pm(f / 13), pos: [-0.2 + t * 0.012, 0.08, -1.95], size: 0.35 });
        cam = { pos: [-0.2 + t * 0.012, 0.22, -1.25], look: [-0.2 + t * 0.012, 0.16, -2], fov: 50, roll: 0 };
        focusPt = [0, 0.2, -2];
        const words = ["TUZLU!", "TATLI!", "TOPRAK!", "ÇİMEN!"];
        overlay = all(line("HER ADIMDA", 300, "#ffffff", 110), line("YERİN TADI!", 420, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 5)), note(words[step % 4], 1, step % 2 ? 760 : 320, 1380, "#fff27a", "#c0202a"));
      }
      break;
    }
    case "butterfly": {
      const L = sw(2) + 10, Q = we(12) + 6; // konma; sessiz ara
      const p = X.smooth(X.span(f, sh.f0, L));
      const pos = [LF[0] - 1.6 * (1 - p), LF[1] + 0.04 + 0.6 * (1 - p) + 0.1 * Math.sin(p * 9) * (1 - p), LF[2] + 0.6 * (1 - p)];
      flyB(R.b, pos, 0.6 * (1 - p) + 0.3, 1.0, p < 1 ? 0.6 * Math.sin(f / 2) : 0.35 + 0.15 * Math.sin(f / 9), f > Q ? 0.6 + 0.4 * Math.sin(f / 4) : 0);
      if (f < Q) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.45, -1.3], look: [0.6, 1.1, -3], fov: 50 }, { f: Q, pos: [0.5, 1.4, -1.7], look: [0.8, 1.08, -3], fov: 50 }]);
        overlay = all(line("KELEBEKLER", 300, "#ffffff", 120), line("BUNU YAPIYOR!", 420, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        cam = E.camAt(f, [{ f: Q, pos: [LF[0] + 0.15, LF[1] + 0.5, LF[2] + 0.8], look: [LF[0], LF[1], LF[2] - 0.05], fov: 50 }, { f: sh.f1, pos: [LF[0] + 0.1, LF[1] + 0.42, LF[2] + 0.65], look: [LF[0], LF[1], LF[2] - 0.05], fov: 50 }]);
        overlay = all(line("KONDU…", 300, "#ffffff", 110, X.span(f, Q, Q + 8)), card("AYAKLARIYLA DOKUNUYOR", "Yaprağa ilk değen yer: ayaklar", X.span(f, Q + 20, Q + 28)));
      }
      focusPt = [LF[0], LF[1], LF[2]];
      break;
    }
    case "receptors": {
      flyB(R.b, [LF[0], LF[1] + 0.04, LF[2]], 0.3, 1.0, 0.35 + 0.12 * Math.sin(f / 9), 0.8 + 0.2 * Math.sin(f / 3));
      FX.push({ kind: "sparkle", t: pm(f / 10), pos: [LF[0], LF[1] + 0.02, LF[2] + 0.06], size: 0.12 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LF[0] + 0.05, LF[1] + 0.32, LF[2] + 0.62], look: [LF[0], LF[1], LF[2] - 0.08], fov: 50 }, { f: sh.f1, pos: [LF[0] + 0.05, LF[1] + 0.28, LF[2] + 0.52], look: [LF[0], LF[1], LF[2] - 0.08], fov: 50 }]);
      focusPt = [LF[0], LF[1], LF[2]];
      overlay = all(line("AYAKLARINDA", 300, "#ffffff", 110), line("TAT ALICILAR!", 420, ACC, 120, X.span(f, sw(1) - 3, sw(1) + 5)), ring(540, 1100, 230, X.span(f, sw(1) - 2, sw(1) + 6)));
      break;
    }
    case "female": {
      const K = sw(5), Tt = sw(8) - 3, U = sw(10) - 3, D = sw(14) - 3; // konunca, tadıyor, tırtılları, karar
      const p = X.smooth(X.span(f, sh.f0, K + 6));
      const pos = [LF[0] + 1.2 * (1 - p), LF[1] + 0.04 + 0.5 * (1 - p), LF[2] + 0.3 * (1 - p)];
      const tap = f >= Tt && f < D ? 0.012 * Math.abs(Math.sin(f / 1.6)) : 0;
      flyB(R.b, [pos[0], pos[1] + tap, pos[2]], -0.6 * (1 - p) + 0.3, 1.0, p < 1 ? 0.6 * Math.sin(f / 2) : 0.35 + 0.15 * Math.sin(f / 9), f >= Tt ? 0.6 + 0.4 * Math.sin(f / 3) : 0);
      if (f >= Tt && f < D) FX.push({ kind: "dust", t: pm(f / 8), pos: [LF[0], LF[1] + 0.02, LF[2] + 0.05], size: 0.2 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LF[0] + 0.5, LF[1] + 0.45, LF[2] + 1.4], look: [LF[0] + 0.2, LF[1], LF[2]], fov: 50 }, { f: Tt, pos: [LF[0] + 0.25, LF[1] + 0.5, LF[2] + 0.95], look: [LF[0], LF[1], LF[2] - 0.05], fov: 50 }, { f: sh.f1, pos: [LF[0] + 0.2, LF[1] + 0.45, LF[2] + 0.8], look: [LF[0], LF[1], LF[2] - 0.05], fov: 50 }]);
      focusPt = [LF[0], LF[1], LF[2]];
      overlay = all(line("DİŞİ KELEBEK", 300, "#ffffff", 110), f >= Tt ? line("YAPRAĞI TADIYOR", 420, ACC, 100, X.span(f, Tt, Tt + 6)) : null,
        f >= U && f < D + 4 ? card("TIRTILLAR İÇİN UYGUN MU?", "Ayaklarıyla bitkiyi tanıyor", X.span(f, U, U + 6)) : null,
        stampTxt("UYGUN!", 1420, "#2a9a4a", 110, X.span(f, D, D + 7), -0.08));
      break;
    }
    case "eggs": {
      const Y = sw(1) - 3, Q = we(36) + 8, F = Q + 30; // yumurta, sessiz ara, uçuş
      const n = Math.min(6, Math.max(0, Math.floor((f - Y) / 8)));
      leafEggs(n);
      const fp = X.smooth(X.span(f, F, sh.f1 + 6));
      flyB(R.b, [LF[0] + 0.12 + 1.0 * fp, LF[1] + 0.08 + 0.9 * fp, LF[2] - 0.05 - 0.4 * fp], 0.3, 1.0, fp > 0 ? 0.6 * Math.sin(f / 2) : 0.35 + 0.15 * Math.sin(f / 9));
      if (f < Q) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [LF[0] - 0.1, LF[1] + 0.35, LF[2] + 0.75], look: [LF[0], LF[1], LF[2] + 0.05], fov: 50 }, { f: Q, pos: [LF[0] - 0.1, LF[1] + 0.32, LF[2] + 0.62], look: [LF[0], LF[1], LF[2] + 0.05], fov: 50 }]);
        overlay = all(line("SONRA", 300, "#ffffff", 120), line("YUMURTALARINI BIRAKIR", 420, ACC, 92, X.span(f, Y, Y + 6)));
      } else {
        cam = E.camAt(f, [{ f: Q, pos: [LF[0] + 0.05, LF[1] + 0.22, LF[2] + 0.5], look: [LF[0], LF[1], LF[2] + 0.15], fov: 50 }, { f: sh.f1, pos: [LF[0] + 0.3, LF[1] + 0.6, LF[2] + 1.1], look: [LF[0] + 0.3, LF[1] + 0.2, LF[2]], fov: 50 }]);
        overlay = all(card("TIRTILLAR BURADA YİYECEK BULACAK", "Kelebek doğru bitkiyi seçti", X.span(f, Q + 4, Q + 12)));
      }
      focusPt = [LF[0], LF[1], LF[2]];
      break;
    }
    case "you": {
      A.push({ id: "cocuk", pos: [-0.1, 0, -2], st: st(1273, { face: "think", arms: "chin" }) });
      flyB(R.b, [0.32, 1.3, -1.95], -0.3, 1.4, 0.4 + 0.2 * Math.sin(f / 8));
      FX.push({ kind: "question", pos: [0.42, 1.95, -2], size: 0.3 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.15, 0.8], look: [0.1, 1.0, -2], fov: 50 }, { f: sh.f1, pos: [0.1, 1.15, 0.5], look: [0.1, 1.0, -2], fov: 50 }]);
      focusPt = [0, 1.2, -2];
      overlay = all(line("SEN AYAKLARINLA", 300, "#ffffff", 100), line("TAT ALMAK İSTER MİYDİN?", 415, ACC, 88, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "cocuk", pos: [-0.1, 0, -2], st: st(1273, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        flyB(R.b, [0.32, 1.3, -1.95], -0.3, 1.4, 0.4 + 0.2 * Math.sin(f / 8));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.15, 0.5], look: [0.1, 1.0, -2], fov: 50 }, { f: LOOP, pos: [0.1, 1.2, 1.2], look: [0.1, 1.05, -2], fov: 50 }]);
        focusPt = [0, 1.2, -2];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 420));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.2, -2];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// vurgu halkası + etiket (ekran)
const ring = (x, y, r, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = ACC; g.lineWidth = 12 * k; g.setLineDash([26 * k, 14 * k]); g.beginPath(); g.arc(x * k, y * k, r * k * (0.8 + 0.2 * Math.min(1, a)), 0, 7); g.stroke(); g.setLineDash([]); g.restore();
  card("TAT ALICILAR AYAKLARDA", "Kelebek ayağıyla tadına bakar", a)(g, w); };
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
