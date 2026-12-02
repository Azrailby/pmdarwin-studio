// Boğulma tepkisi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Pia 1974; ABD Sahil Güvenlik On Scene. Güvenlik bilgisi; batış yalnız ima.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "notice", "movie", "breath", "mouth", "arms", "upright", "final"];
const INKC = "#06161e", ACC = "#ffd24a", CARDBG = "rgba(6,22,34,.88)", SUBC = "#cfeaff";
let R = {};

export function build(E) {
  const { S, T } = E;
  E.ground(T.tiles("#e8eef2", "#d8e2ea", 6), 600, 0.3, [0, -0.02, 0]);
  const wt = T.water("#3aa8e0").clone(); wt.needsUpdate = true; wt.repeat.set(4, 4); R.wt = wt;
  R.pool = E.plane(10, 12, E.mat("#ffffff", { map: wt }), [0, 0.02, -4], { rot: [-Math.PI / 2, 0, 0] }); R.pool.castShadow = false;
  for (const x of [-5.1, 5.1]) E.box(0.2, 0.15, 12, E.mat("#f4f4f4"), [x, 0, -4], {});
  E.box(10.4, 0.15, 0.2, E.mat("#f4f4f4"), [0, 0, 2.1], {});
  for (let i = 0; i < 4; i++) E.box(0.06, 0.06, 12, E.mat(i % 2 ? "#e84a3a" : "#ffffff"), [-3 + i * 2, 0.04, -4], {});
  S.hills({ z: -60 }); S.clouds({ y: 30 });
  E.cyl(0.04, 0.04, 2.2, E.mat("#e8e8e8"), [6.5, 0, 0], { seg: 6 }); E.cone(1.2, 0.5, E.mat("#e84a4a"), [6.5, 2.0, 0], { seg: 10 });
  const tw = E.group(null, [-6.6, 0, -2]); for (const [x, z] of [[-0.5, -0.4], [0.5, -0.4], [-0.5, 0.4], [0.5, 0.4]]) E.cyl(0.05, 0.05, 2.0, E.mat("#f4f0e6"), [x, 0, z], { parent: tw, seg: 6 }); E.box(1.3, 0.12, 1.1, E.mat("#e84a3a"), [0, 2.0, 0], { parent: tw });
  E.actor("yuzucu", { skin: "#f2cfae", shirt: "#3a7ad0", pants: "#3a7ad0", hair: "short", hairCol: "#3a2414", seed: 191 });
  E.actor("diger", { skin: "#e9c3a0", shirt: "#ff6a4a", pants: "#2a6ab0", hair: "long", hairCol: "#5a3a20", seed: 193 });
  E.actor("kiyi", { skin: "#f6dcc0", shirt: "#ffd24a", pants: "#4a5a7a", hair: "bun", hairCol: "#2a1d16", seed: 197 });
  E.actor("cankurtaran", { skin: "#f0c8a0", shirt: "#e84a3a", pants: "#ffd23a", hair: "short", hairCol: "#2a1a10", hat: "cap", hatCol: "#e84a3a", seed: 199 });
}

function reset() {}
// boğulma tepkisi duruşu: suda dik, baş geride, kollar yana bastırır
const ider = (f, seed, E, o = {}) => ({ blink: E.blink(f, seed), face: "scared", arms: [[95, -10], [95, -10]], headTilt: -0.35, talk: 0.4 + 0.3 * Math.sin(f / 4), bob: 0, tilt: 0, ...o });
const dy = (f) => -1.32 + 0.07 * Math.sin(f / 7);

const HOOK_CAM = { pos: [0.35, 1.1, 1.6], look: [0, 0.45, -2.2], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "yuzucu", pos: [0.15, dy(lf), -2.2], blob: false, st: ider(lf, 191, E) });
  A.push({ id: "diger", pos: [-1.3, -1.0 + 0.1 * Math.sin(lf / 5), -3.4], blob: false, st: { face: "laugh", arms: "wave", phase: lf / 10, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  FX.push({ kind: "splash", pos: [-1.3, 0.1, -3.3], size: 0.5, t: ((lf % 20) + 20) % 20 / 20 });
}
const arrowTo = (x, y, txt, a = 1, col = "#ff4a3a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 12 * k;
  g.beginPath(); g.moveTo((x + 170) * k, (y - 190) * k); g.lineTo((x + 30) * k, (y - 40) * k); g.stroke(); g.beginPath(); g.moveTo((x + 10) * k, (y - 20) * k); g.lineTo((x + 30) * k, (y - 80) * k); g.lineTo((x + 70) * k, (y - 40) * k); g.fill();
  g.font = FONT(900, 52 * k); g.textAlign = "left"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.strokeText(txt, (x + 120) * k, (y - 210) * k); g.fillStyle = "#ffffff"; g.fillText(txt, (x + 120) * k, (y - 210) * k); g.restore(); };
const film = (a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(60,40,10,.12)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#0a0a0a"; g.fillRect(0, 0, 36 * k, h); g.fillRect(w - 36 * k, 0, 36 * k, h); g.fillStyle = "#f4efe2"; for (let y = 20; y < 1920; y += 70) { g.fillRect(9 * k, y * k, 18 * k, 34 * k); g.fillRect(w - 27 * k, y * k, 18 * k, 34 * k); }
  g.font = FONT(900, 40 * k); g.textAlign = "left"; g.fillStyle = "#f4efe2"; g.fillText("FİLM SAHNESİ", 60 * k, 1500 * k); g.restore(); };
const bubble = (txt, x, y, a = 1, cross = 0) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k;
  g.beginPath(); g.roundRect((x - 170) * k, (y - 70) * k, 340 * k, 140 * k, 40 * k); g.fill(); g.stroke(); g.beginPath(); g.moveTo((x - 40) * k, (y + 68) * k); g.lineTo((x - 70) * k, (y + 130) * k); g.lineTo((x + 10) * k, (y + 68) * k); g.fill();
  g.fillStyle = "#d02a2a"; g.font = FONT(900, 64 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x * k, y * k);
  if (cross > 0) { g.globalAlpha = a * cross; g.strokeStyle = "#e03030"; g.lineWidth = 16 * k; g.beginPath(); g.moveTo((x - 180) * k, (y - 80) * k); g.lineTo((x + 180) * k, (y + 80) * k); g.moveTo((x + 180) * k, (y - 80) * k); g.lineTo((x - 180) * k, (y + 80) * k); g.stroke(); } g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.wt.offset.set(f * 0.0012, f * 0.0008);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.33, 1.05, 1.3], look: [0, 0.45, -2.2], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -2.2];
      overlay = all(hookQ("BOĞULAN BİRİ", "BAĞIRMAZ!"), arrowTo(560, 1040, "SESSİZ", 1));
      break;
    }
    case "notice": {
      A.push({ id: "yuzucu", pos: [0.6, dy(f), -2.6], blob: false, st: ider(f, 191, E) });
      A.push({ id: "kiyi", pos: [-0.95, 0, 2.2], st: st(197, { face: "happy", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.8, 1.7, 5.6], look: [0.2, 0.9, -1], fov: 46 }, { f: sh.f1, pos: [-0.6, 1.6, 5.0], look: [0.2, 0.9, -1], fov: 46 }]);
      focusPt = [0, 0.8, 0];
      overlay = all(line("YANINDA OLSAN", 330, "#ffffff", 120), line("FARK ETMEZSİN", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "movie": {
      A.push({ id: "diger", pos: [0, -0.75 + 0.15 * Math.sin(f / 3), -2.2], blob: false, st: st(193, { face: "shock", arms: "wave", phase: f / 4, talk: 0.8 }) });
      FX.push({ kind: "splash", pos: [0, 0.1, -2.1], size: 0.7, t: (f % 14) / 14 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.3, 2.6], look: [0, 0.6, -2.2], fov: 46 }, { f: sh.f1, pos: [0.3, 1.25, 2.2], look: [0, 0.6, -2.2], fov: 46 }]);
      focusPt = [0, 0.5, -2.2];
      overlay = all(film(), line("FİLMLERDE", 330, "#ffffff", 120), bubble("İMDAT!", 720, 640, X.span(f, sw(5) - 3, sw(5) + 4)));
      break;
    }
    case "breath": {
      A.push({ id: "yuzucu", pos: [0, dy(f), -2.2], blob: false, st: ider(f, 191, E) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 0.6, 1.0], look: [0, 0.35, -2.2], fov: 46 }, { f: sh.f1, pos: [0.2, 0.55, 0.6], look: [0, 0.35, -2.2], fov: 46 }]);
      focusPt = [0, 0.3, -2.2];
      overlay = all(line("TÜM GÜÇ", 330, "#ffffff", 130), line("NEFES ALMAYA", 450, ACC, 120, X.span(f, sw(4) - 3, sw(4) + 5)));
      break;
    }
    case "mouth": {
      A.push({ id: "yuzucu", pos: [0, -1.36 + 0.12 * Math.sin(f / 6), -2.2], blob: false, st: ider(f, 191, E) });
      cam = { pos: [0.15, 0.3, 0.4], look: [0, 0.2, -2.2], fov: 46 }; focusPt = [0, 0.2, -2.2];
      overlay = all(line("KONUŞAMAZ", 330, "#ff8a6a", 140), bubble("YARDIM", 760, 620, X.span(f, sh.f0 + 4, sh.f0 + 10), X.span(f, sh.f0 + 10, sh.f0 + 16)), card("Ağız suyun üstüne", "ancak bir anlığına çıkıyor"));
      break;
    }
    case "arms": {
      A.push({ id: "yuzucu", pos: [0, dy(f), -2.2], blob: false, st: ider(f, 191, E) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.4, 1.6], look: [0, 0.2, -2.2], fov: 46 }, { f: sh.f1, pos: [0, 1.3, 1.2], look: [0, 0.2, -2.2], fov: 46 }]);
      focusPt = [0, 0.2, -2.2];
      overlay = all(pressArrows(f, X.span(f, sh.f0 + 4, sh.f0 + 12)), line("KOLLAR SUYA BASTIRIR", 330, "#ffffff", 96), line("EL SALLAYAMAZ", 450, ACC, 120, X.span(f, sw(6) - 3, sw(6) + 5)));
      break;
    }
    case "upright": {
      A.push({ id: "yuzucu", pos: [0, dy(f) - 0.08 * X.span(f, sw(6), sh.f1), -2.2], blob: false, st: ider(f, 191, E) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.4, 0.9, 0.6], look: [0, 0.3, -2.2], fov: 46 }, { f: sh.f1, pos: [2.1, 0.8, 0.2], look: [0, 0.3, -2.2], fov: 46 }]);
      focusPt = [0, 0.3, -2.2];
      overlay = all(bullets(["DİK DURUR", "BAŞI GERİDE", "SESSİZCE BATAR"], 330, [X.span(f, sw(1) - 3, sw(1) + 5), X.span(f, sw(3) - 3, sw(3) + 5), X.span(f, sw(5) - 3, sw(5) + 5)]));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const run = X.span(f, sh.f0, LOOP);
        A.push({ id: "yuzucu", pos: [0.15, dy(f), -2.2], blob: false, st: ider(f, 191, E) });
        A.push({ id: "cankurtaran", pos: [-2.4 + 1.6 * run, 0, 1.2], st: st(199, { face: "determined", arms: "point", legs: "run", phase: f / 5, look: 0.5 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 2.2, 5.4], look: [0, 0.6, -1.5], fov: 46 }, { f: LOOP, pos: [0.33, 1.05, 1.3], look: [0, 0.45, -2.2], fov: 46 }]);
        focusPt = [0, 0, -1];
        overlay = all(line("SESSİZ ≠ İYİ", 330, ACC, 130), bullets(["HEMEN CANKURTARANA SÖYLE", "112'Yİ ARA"], 470, [X.span(f, sw(3), sw(3) + 8), X.span(f, sw(6), sw(6) + 8)]));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.33, 1.05, 1.3], look: [0, 0.45, -2.2], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -2.2];
        overlay = all(hookQ("BOĞULAN BİRİ", "BAĞIRMAZ!", back), arrowTo(560, 1040, "SESSİZ", back));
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
// kollar suya bastırır: başın iki yanında aşağı oklar + halka dalgalar
const pressArrows = (f, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  for (const x of [190, 890]) { const b = 14 * Math.sin(f / 4); g.strokeStyle = "#ffffff"; g.lineWidth = 10 * k; g.beginPath(); g.ellipse(x * k, 1170 * k, (60 + b) * k, 16 * k, 0, 0, 7); g.stroke();
    g.fillStyle = "#ff5a4a"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); const y = (1080 + b) * k; g.moveTo((x - 22) * k, y - 90 * k); g.lineTo((x + 22) * k, y - 90 * k); g.lineTo((x + 22) * k, y); g.lineTo((x + 48) * k, y); g.lineTo(x * k, y + 60 * k); g.lineTo((x - 48) * k, y); g.lineTo((x - 22) * k, y); g.closePath(); g.fill(); g.stroke(); }
  g.restore(); };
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
