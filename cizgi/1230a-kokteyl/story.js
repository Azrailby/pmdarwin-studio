// Kokteyl parti etkisi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Cherry 1953; Moray 1959.
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "before", "name", "scan", "catch", "listen"];
const INKC = "#1a1210", ACC = "#ffc84a", CARDBG = "rgba(30,20,16,.88)", SUBC = "#f8ead8";
const ZP = [-0.55, 0.1, -0.1], FP = [0.6, 0.1, -0.45], CP = [0.35, 0, -3.25]; // Zeynep, arkadaşı, seslenen
let R = {};

export function build(E) {
  const { S, T } = E;
  E.ground(T.planks("#8a5a36"), 600, 0.3, [0, -0.03, 0]);
  S.room({ x: 0, z: -1, w: 9, d: 7, h: 3.6, wall: T.wallpaper("#e8c898", "#dcb884", "stripe"), floor: T.tiles("#d8c8a8", "#a87a52", 8), door: true, window: true });
  S.counter(1.8, -3.9, { w: 4.4, col: "#5a3a2a", top: "#e8dcc8" });
  E.box(0.6, 0.6, 0.5, E.mat("#b8b8c0", { map: T.metal("#b8b8c0") }), [2.8, 1.15, -4.1]);
  E.label(T.sign("KAFE", { bg: "#2a4a3a", fg: "#f8e8c0", size: 180 }), 1.6, 0.6, [1.8, 2.7, -4.45], {});
  const tbl = (x, z) => { S.table(x, z, { w: 1.0, d: 0.8, col: "#6a4228" }); };
  tbl(0.05, -0.3); tbl(-2.6, -2.2); tbl(-2.4, 0.9);
  for (const [x, z] of [[-0.6, -0.2], [0.65, -0.5], [-3.1, -2.0], [-2.0, -2.5], [-2.9, 1.0]]) S.chair(x, z, { col: "#8a3a3a", rot: 0 });
  // fincanlar + kokteyl bardakları
  for (const [x, z] of [[-0.15, -0.2], [0.3, -0.35]]) { E.cyl(0.06, 0.05, 0.1, E.mat("#f4f0e8"), [x, 0.95, z], { seg: 12 }); }
  R.glasses = E.group(null, [0, -50, 0]);
  for (const [dx, col] of [[-0.18, "#ff7a5a"], [0.18, "#5ad0c8"]]) { E.cone(0.14, 0.2, E.mat(col, { transparent: true, opacity: 0.85 }), [dx, 0.22, 0], { parent: R.glasses, seg: 16, rot: [Math.PI, 0, 0] }); E.cyl(0.015, 0.015, 0.2, E.mat("#e8e8f0"), [dx, 0.02, 0], { parent: R.glasses, seg: 6 }); E.cyl(0.08, 0.08, 0.015, E.mat("#e8e8f0"), [dx, 0, 0], { parent: R.glasses, seg: 12 }); E.cyl(0.008, 0.008, 0.3, E.mat("#ff4a8a"), [dx + 0.05, 0.38, 0], { parent: R.glasses, seg: 4, rot: [0, 0, 0.3] }); E.sphere(0.03, E.mat("#ffd24a"), [dx - 0.08, 0.42, 0], { parent: R.glasses, seg: 8 }); }
  const sp = (shirt, seed, o = {}) => ({ skin: "#f0c8a0", shirt, pants: "#3a3a4a", hair: "short", hairCol: "#3a2414", seed, ...o });
  E.actor("zeynep", sp("#e87a3a", 3011, { hair: "long", hairCol: "#4a2a14" }));
  E.actor("arkadas", sp("#4a8ac8", 3012, { hair: "bun", hairCol: "#2a1a10", skin: "#c98f66" }));
  E.actor("seslenen", sp("#5ab06a", 3013, { hair: "spiky", hairCol: "#8a5a2a", apron: "#f4f0e4" }));
  E.actor("m1", sp("#b85a8a", 3014, { hair: "part" })); E.actor("m2", sp("#8a8a3a", 3015, { hat: "beret", hatCol: "#3a3a5a" }));
  E.actor("m3", sp("#3a6a8a", 3016, { hair: "long", hairCol: "#d8a040" }));
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.glasses); }
// 2D balon
function bubble(g, k, x, y, txt, col, a = 1, s = 1, tail = 1) {
  if (a <= 0.01) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s, s);
  g.font = FONT(900, 44 * k); const tw = g.measureText(txt).width + 50 * k, th = 80 * k;
  g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-tw / 2, -th / 2, tw, th, 34 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-14 * k * tail, th / 2 - 3 * k); g.lineTo(-30 * k * tail, th / 2 + 34 * k); g.lineTo(10 * k * tail, th / 2 - 3 * k); g.fill(); g.stroke();
  g.fillStyle = INKC; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 2 * k); g.restore();
}
const CHAT = [[230, 620, "bla bla…"], [880, 760, "…kahve…"], [170, 900, "hmm hmm"], [560, 560, "…hava…"], [900, 1080, "ha ha"]];
const noise = (f, a = 1, gray = true) => (g, w) => { const k = w / 1080; CHAT.forEach(([x, y, t], i) => bubble(g, k, x + 8 * Math.sin(f / 13 + i), y + 6 * Math.cos(f / 11 + i * 2), t, gray ? "#d8d4cc" : "#ffffff", a * (0.75 + 0.25 * Math.sin(f / 9 + i)), 0.85, i % 2 ? 1 : -1)); };
// dünya konumunu ekrana çevir (overlay içinde, kamera hazır)
function scr(E, p, w, h) { const v = new E.THREE.Vector3(...p).project(E.camera); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h]; }

const HOOK_CAM = { pos: [-0.25, 1.45, 3.4], look: [-0.15, 1.2, -1.4], fov: 52 };
const hookOv = (a = 1) => hookQ("KALABALIKTA ADINI", "NEDEN HEMEN DUYARSIN?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const cafe = (o = {}) => {
    A.push({ id: "zeynep", pos: ZP, st: st(3011, { legs: "sit", face: "talk", talk: E.talk(f) * 0.6, arms: "hold", look: 0.6, ...o.z }) });
    A.push({ id: "arkadas", pos: FP, st: st(3012, { legs: "sit", face: "laugh", arms: "hip", look: -0.6, ...o.f }), flip: true });
    A.push({ id: "seslenen", pos: CP, st: st(3013, { face: "happy", arms: "hang", ...o.c }) });
    A.push({ id: "m1", pos: [-3.0, 0.1, -1.9], st: st(3014, { legs: "sit", face: "talk", talk: Math.abs(Math.sin(f / 4)), look: 0.6 }) });
    A.push({ id: "m2", pos: [-2.0, 0.1, -2.4], st: st(3015, { legs: "sit", face: "laugh", look: -0.5 }), flip: true });
    A.push({ id: "m3", pos: [-2.8, 0.1, 1.1], st: st(3016, { legs: "sit", face: "talk", talk: Math.abs(Math.sin(f / 5 + 1)), look: 0.5 }) });
  };

  switch (sh.name) {
    case "hook": {
      const N = sw(4) - 2; // "adını"
      const heard = f >= N;
      cafe({ z: heard ? { face: "shock", look: 0.9, talk: 0, arms: "hang" } : {}, c: heard ? { face: "grin", arms: "wave", phase: f / 20 } : {} });
      if (heard) FX.push({ kind: "exclaim", pos: [ZP[0] + 0.1, 2.0, ZP[2]], size: 0.45 * X.back(X.span(f, N, N + 8)) });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: N, pos: [-0.25, 1.45, 3.1], look: [-0.15, 1.2, -1.4], fov: 52 }, { f: sh.f1, pos: [-0.3, 1.35, 2.5], look: [-0.25, 1.15, -1.0], fov: 52 }], { creep: 0 });
      focusPt = [0, 1.1, -0.5];
      overlay = (g, w, h) => { const k = w / 1080; noise(f, heard ? 0.45 : 1)(g, w); if (heard) { const [x, y] = scr(E, [CP[0], 2.35, CP[2]], w, h); bubble(g, 1, x, y, "ZEYNEP!", "#ffe04a", 1, 1.5 * X.back(X.span(f, N, N + 8)) * k); } hookOv()(g, w); };
      break;
    }
    case "before": {
      cafe({ z: { face: "laugh", look: 0.6 } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.25, 1.15, 2.6], look: [-0.2, 0.95, -0.3], fov: 50 }, { f: sh.f1, pos: [-0.25, 1.15, 2.3], look: [-0.2, 0.95, -0.3], fov: 50 }]);
      focusPt = [0, 1, -0.3];
      const muff = (g, w) => { const k = w / 1080; g.save(); g.globalAlpha = 0.5; g.filter = "blur(3px)"; noise(f, 0.8)(g, w); g.restore(); };
      overlay = all(tint("#3a3a5a", 0.12), muff, line("1 SANİYE ÖNCE", 330, "#ffffff", 120), line("DİNLEMİYORDUN BİLE", 450, "#9ab8ff", 105, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "name": {
      cafe({ z: { face: "happy" } });
      put(R.glasses, 0.05, 0.95, -0.2, 0.2 + f * 0.004, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.25, 0.9], look: [0.05, 1.12, -0.2], fov: 50 }, { f: sh.f1, pos: [0.2, 1.22, 0.7], look: [0.05, 1.12, -0.2], fov: 50 }]);
      focusPt = [0.05, 1.1, -0.2];
      overlay = all(line("BUNA", 330, "#ffffff", 110), stampTxt("KOKTEYL PARTİ ETKİSİ", 480, "#c0306a", 100, X.span(f, sw(1) - 2, sw(1) + 8), -0.06), card("1953 · COLIN CHERRY", "İlk tanımlayan araştırmacı", X.span(f, sw(3), sw(3) + 6)));
      break;
    }
    case "scan": {
      cafe({ z: { face: "talk", talk: E.talk(f) * 0.5 } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 6.5, 4.2], look: [-0.5, 0.4, -1.0], fov: 52 }, { f: sh.f1, pos: [-0.3, 6.2, 3.8], look: [-0.5, 0.4, -1.0], fov: 52 }]);
      focusPt = [-0.5, 0.5, -1];
      const radar = (g, w, h) => { const k = w / 1080, [cx, cy] = scr(E, [ZP[0], 1.5, ZP[2]], w, h), a = f * 0.12, R0 = 520 * k; g.save(); g.globalAlpha = 0.18; g.fillStyle = "#5affb0"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R0, a - 0.6, a); g.closePath(); g.fill(); g.globalAlpha = 0.5; g.strokeStyle = "#5affb0"; g.lineWidth = 4 * k; for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(cx, cy, R0 * i / 3, 0, 7); g.stroke(); } g.restore();
        [[-3.0, -1.9], [-2.0, -2.4], [-2.8, 1.1], [FP[0], FP[2]], [CP[0], CP[2]]].forEach(([x, z], i) => { const [px, py] = scr(E, [x, 1.9, z], w, h); const on = Math.abs(((Math.atan2(py - cy, px - cx) - a) % 6.283 + 6.283) % 6.283 - 6.0) < 0.5; g.save(); g.fillStyle = on ? "#ffffff" : "#5affb0"; g.beginPath(); g.arc(px, py, (on ? 16 : 10) * k, 0, 7); g.fill(); g.restore(); }); };
      overlay = all(radar, line(f < sw(5) - 3 ? "SADECE DİNLEDİĞİN SES DEĞİL" : "BÜTÜN SESLERİ TARIYOR", 330, "#ffffff", 95), line("ARKA PLANDA", 450, "#5affb0", 120, X.span(f, sw(8) - 3, sw(8) + 6)));
      break;
    }
    case "catch": {
      const N = sw(5) - 2, T2 = sw(6) - 3; // "adını", "dikkatini"
      const turned = f >= T2;
      cafe({ z: f >= N ? { face: turned ? "wow" : "shock", look: 0.9, talk: 0, arms: "hang" } : {}, c: f >= N ? { face: "grin", arms: "wave", phase: f / 20 } : {} });
      if (!turned) cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 6.2, 3.8], look: [-0.5, 0.4, -1.0], fov: 52 }, { f: T2, pos: [-0.2, 5.0, 3.4], look: [-0.2, 0.5, -1.2], fov: 52 }]);
      else cam = E.camAt(f, [{ f: T2, pos: [1.5, 1.6, -0.5], look: [CP[0], 1.45, CP[2]], fov: 48 }, { f: sh.f1, pos: [1.3, 1.6, -1.0], look: [CP[0], 1.45, CP[2]], fov: 44 }]);
      focusPt = turned ? CP : [-0.5, 0.5, -1];
      overlay = (g, w, h) => { const k = w / 1080;
        if (!turned) { const [x, y] = scr(E, [CP[0], 2.3, CP[2]], w, h); if (f >= N) { bubble(g, 1, x, y - 60 * k, "ZEYNEP!", "#ffe04a", 1, 1.3 * X.back(X.span(f, N, N + 8))); g.save(); g.strokeStyle = "#ff4a4a"; g.lineWidth = 10 * k; g.beginPath(); g.arc(x, y + 30 * k, (60 + 20 * Math.sin(f / 2)) * k, 0, 7); g.stroke(); g.restore(); } }
        else { const [x, y] = scr(E, [CP[0], 1.6, CP[2]], w, h); const gr = g.createRadialGradient(x, y, 120 * k, x, y, 420 * k); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.6)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
        line(f < N ? "ÖNEMLİ BİR KELİME" : turned ? "DİKKAT BİR ANDA ORAYA!" : "MESELA ADIN", 330, f < N ? "#ffffff" : ACC, 105)(g, w); };
      break;
    }
    case "listen": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        cafe({ z: { face: "smug", look: 0.3, arms: "chin" } });
        FX.push({ kind: "sparkle", t: f / 30, pos: [ZP[0] + 0.35, 1.75, ZP[2]], size: 0.5 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [ZP[0] + 0.1, 1.15, ZP[2] + 2.2], look: [ZP[0] + 0.1, 1.05, ZP[2]], fov: 50 }, { f: LOOP, pos: [-0.25, 1.45, 3.4], look: [-0.15, 1.2, -1.4], fov: 52 }]);
        focusPt = [ZP[0], 1.1, ZP[2]];
        overlay = all(noise(f, 0.5 * X.span(f, sw(6), LOOP)), line("BEYNİN FARK ETTİRMEDEN", 330, "#ffffff", 100), line("HERKESİ DİNLİYOR", 450, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        cafe({});
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.1, -0.5];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), noise(f, back), hookOv(back));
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
