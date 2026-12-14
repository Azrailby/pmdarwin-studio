// Dilini Yutabilir misin? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Epilepsi Vakfı, Türk Epilepsi ile Savaş Derneği.
// PLAN:
// hook — salonda yerde yatan, titreyen kişi (titreme çizgileri); yanındaki arkadaş elinde kaşıkla eğilir; "DİLİNİ YUTABİLİR MİSİN?"
// no — aynı sahne, büyük "HAYIR!" damgası, kaşık durur
// tongue — ağız kesiti şeması: dil, altında vurgulu "DİL BAĞI"; "DİL YUTULAMAZ"
// spoon — kaşık/parmak üstünde kırmızı çarpı; "DİŞ KIRILABİLİR · ISIRABİLİR"
// right — arkadaş sandalyeyi uzaklaştırır, başın altına yastık koyar, telefonla arar; maddeler "SERT EŞYALARI UZAKLAŞTIR · BAŞIN ALTINA YUMUŞAK · YARDIM ÇAĞIR 112"
// you — düşünen arkadaş "SEN OLSAN NE YAPARDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 22, CTA_Y = 0.068;

const NAMES = ["hook", "no", "tongue", "spoon", "right", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
let R = {};

function makeSpoon(E) { const g = E.group(null, [0, -50, 0]), m = E.mat("#c8ccd4"); E.box(0.03, 0.34, 0.012, m, [0, 0, 0], { parent: g, center: true }); E.sphere(0.06, m, [0, 0.2, 0], { parent: g, seg: 10, scale: [1, 1.4, 0.35] }); return g; }

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.grass("#5a8a4a"), 600, 0.25, [0, -0.04, 0]);
  S.room({ x: 0, z: -1, w: 7, d: 5, h: 3.2, wall: T.wallpaper("#e8dcc0", "#dcd0b0"), floor: T.planks("#a8784a") });
  S.rug(0, -1.6, 3.4, 2.2, "#4a6aa0");
  R.chair = S.chair(-0.9, -1.0, { col: "#8a4a2a", rot: 0.4 });
  R.table = S.table(1.6, -2.6, { w: 1.2, d: 0.7, h: 0.8 });
  R.pillow = E.box(0.5, 0.14, 0.32, E.mat("#f0e0f0"), [0, -50, 0]);
  R.spoon = makeSpoon(E);
  E.actor("hasta", { skin: "#e8b890", shirt: "#c05a5a", pants: "#3a4a6a", hair: "short", hairCol: "#3a2a1a", seed: 1112 });
  E.actor("ark", { skin: "#c89070", shirt: "#3a8a6a", pants: "#2a3a5a", hair: "long", hairCol: "#1a1010", seed: 1113 });
}

function reset() { hide(R.pillow, R.spoon); R.chair.position.set(-0.9, 0, -1.0); }
const HOOK_CAM = { pos: [0.4, 2.3, 2.6], look: [0.2, 0.9, -1.6], fov: 50 };
const hookOv = (a = 1) => all(line("DİLİNİ", 310, "#ffffff", 130, a), line("YUTABİLİR MİSİN?", 440, ACC, 112, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  // yerde yan yatan kişi (kart roll ile yatırılır; baş sağda)
  const lying = (t, shake = 1, stz = st, face = "nervous") => {
    const j = shake * 0.025 * Math.sin(t * 2.3);
    A.push({ id: "hasta", pos: [-1.5 + j, 0.36, -1.75], roll: Math.PI / 2, st: { ...stz(1112, { face, arms: "hang" }), bob: 0 }, blob: false });
    if (shake > 0.2) FX.push({ kind: "lines", t: pm(t / 12), pos: [-0.3, 1.0, -1.6], size: 0.45 * shake });
  };
  const hookScene = (t, stz) => {
    lying(t, 1, stz);
    A.push({ id: "ark", pos: [0.85, 0, -1.3], st: stz(1113, { face: "scared", arms: "reach", lean: 12 }) });
    put(R.spoon, 0.4, 0.8 - 0.05 * Math.sin(t / 6), -1.45, 0, 1.2); R.spoon.rotation.z = 2.2;
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 2.2, 2.0], look: [0.1, 0.9, -1.6], fov: 50 }], { creep: 0 });
      focusPt = [0, 0.8, -1.6];
      overlay = all(hookOv(1), card("NÖBET GEÇİREN BİRİNE", "Ağzına bir şey sokulmalı mı?", X.span(f, WF(E, 6) - 3, WF(E, 6) + 6)));
      break;
    }
    case "no": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.2, 2.0], look: [0.1, 0.9, -1.6], fov: 50 }, { f: sh.f1, pos: [0.3, 2.1, 1.8], look: [0.1, 0.9, -1.6], fov: 50 }]);
      overlay = all(stampTxt("HAYIR!", 400, "#d0302a", 180, X.span(f, sh.f0 + 4, sh.f0 + 12)));
      break;
    }
    case "tongue": {
      lying(f, 0.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.1, 1.8], look: [0.1, 0.9, -1.6], fov: 50 }, { f: sh.f1, pos: [0.3, 2.0, 1.6], look: [0.1, 0.9, -1.6], fov: 50 }]);
      overlay = all(tint("#0e1220", 0.82), line("DİL YUTULAMAZ", 300, "#ffffff", 110, X.span(f, sh.f0, sh.f0 + 6)), mouth(f, X.span(f, sw(5) - 3, sw(9) + 4), X.span(f, sh.f0 + 4, sh.f0 + 10)));
      break;
    }
    case "spoon": {
      lying(f, 0.6);
      A.push({ id: "ark", pos: [0.85, 0, -1.3], st: st(1113, { face: "shock", arms: "reach", lean: 6 }) });
      put(R.spoon, 0.4, 0.8, -1.45, 0, 1.2); R.spoon.rotation.z = 2.2;
      FX.push({ kind: "cross", pos: [0.3, 1.4, -1.3], size: 0.4 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.9, 1.4], look: [0.3, 1.0, -1.5], fov: 50 }, { f: sh.f1, pos: [0.5, 1.8, 1.1], look: [0.3, 1.0, -1.5], fov: 50 }]);
      focusPt = [0.4, 1, -1.5];
      overlay = all(line("PARMAK YA DA KAŞIK SOKMA", 300, "#ff6a5a", 80, X.span(f, sh.f0, sh.f0 + 6)),
        bullets(["DİŞLERİ KIRABİLİR", "SENİ ISIRABİLİR"], 1360, [X.span(f, sw(7), sw(7) + 6), X.span(f, sw(9), sw(9) + 6)], "#ffffff", "rgba(150,30,30,.88)", 60));
      break;
    }
    case "right": {
      const c1 = sw(2), c2 = sw(5) - 3, c3 = sw(11) - 3;
      lying(f, 0.5);
      R.chair.position.x = -0.9 - 2.0 * X.smooth(X.span(f, c1, c1 + 20));
      if (f > c2) { put(R.pillow, -0.6, 0.07, -1.85, 0, X.back(X.span(f, c2, c2 + 10))); }
      const call = f > c3;
      A.push({ id: "ark", pos: [0.85, 0, -1.3], st: st(1113, call ? { face: "determined", arms: "holdR", prop: { kind: "phone" } } : { face: "determined", arms: "reach" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.2, 2.4, 2.6], look: [-0.05, 0.9, -1.6], fov: 50 }, { f: sh.f1, pos: [-0.1, 2.3, 2.2], look: [0.0, 0.9, -1.6], fov: 50 }]);
      focusPt = [-0.3, 0.8, -1.6];
      overlay = all(line("DOĞRUSU", 300, "#3ad06a", 120, X.span(f, sh.f0, sh.f0 + 6)),
        bullets(["SERT EŞYALARI UZAKLAŞTIR", "BAŞININ ALTINA YUMUŞAK", "YARDIM ÇAĞIR · 112"], 1320, [X.span(f, c1, c1 + 6), X.span(f, c2, c2 + 6), X.span(f, c3, c3 + 6)], "#ffffff", "rgba(14,20,30,.85)", 52));
      break;
    }
    case "you": {
      lying(f, 0, st, "sleep");
      put(R.pillow, -0.6, 0.07, -1.85, 0, 1); R.chair.position.x = -2.9;
      A.push({ id: "ark", pos: [0.85, 0, -1.3], st: st(1113, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [1.4, 2.4, -1.3], size: 0.34 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.7, 1.9, 2.2], look: [0.5, 1.3, -1.6], fov: 50 }, { f: sh.f1, pos: [0.7, 1.9, 1.9], look: [0.5, 1.3, -1.6], fov: 50 }]);
      focusPt = [0.55, 1.6, -1.2];
      overlay = all(line("SEN OLSAN", 310, "#ffffff", 120), line("NE YAPARDIN?", 435, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        lying(f, 0, st, "sleep"); put(R.pillow, -0.6, 0.07, -1.85, 0, 1); R.chair.position.x = -2.9;
        A.push({ id: "ark", pos: [0.85, 0, -1.3], st: st(1113, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.7, 1.9, 1.9], look: [0.5, 1.3, -1.6], fov: 50 }, { f: LOOP, pos: [0.5, 2.1, 2.2], look: [0.3, 1.1, -1.6], fov: 50 }]);
        focusPt = [0.55, 1.6, -1.2];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ağız kesiti (2D): dil + dil bağı vurgusu
const mouth = (f, hl, a) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(540 * k, 900 * k);
  g.fillStyle = "#f0c8a0"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.ellipse(0, 0, 400 * k, 300 * k, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#5a1a2a"; g.beginPath(); g.ellipse(20 * k, 20 * k, 330 * k, 210 * k, 0, 0, 7); g.fill();
  g.fillStyle = "#ffffff"; for (let i = 0; i < 6; i++) { g.fillRect((-260 + i * 90) * k, -190 * k, 70 * k, 60 * k); g.fillRect((-260 + i * 90) * k, 160 * k, 70 * k, 50 * k); }
  g.fillStyle = "#e87a8a"; g.beginPath(); g.moveTo(-250 * k, 120 * k); g.quadraticCurveTo(-200 * k, -100 * k, 120 * k, -60 * k); g.quadraticCurveTo(300 * k, -30 * k, 280 * k, 110 * k); g.closePath(); g.fill(); g.stroke();
  const p = 0.5 + 0.5 * Math.sin(f / 5); g.strokeStyle = `rgba(255,210,74,${0.5 + 0.5 * p * hl})`; g.lineWidth = (14 + 8 * hl) * k; g.beginPath(); g.moveTo(-20 * k, 60 * k); g.lineTo(-10 * k, 150 * k); g.stroke();
  g.globalAlpha = Math.min(1, a) * hl; g.font = FONT(900, 52 * k); g.textAlign = "left"; g.textBaseline = "middle"; g.lineWidth = 10 * k; g.strokeStyle = INKC; g.strokeText("DİL BAĞI", 60 * k, 240 * k); g.fillStyle = ACC; g.fillText("DİL BAĞI", 60 * k, 240 * k);
  g.restore();
};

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
