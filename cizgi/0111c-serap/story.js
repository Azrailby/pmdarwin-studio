// Çöldeki Serap Gerçek mi? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA, Met Office.
// PLAN:
// hook — kavurucu çöl, susamış gezgin ufukta parlayan "gölü" gösterir; "ÇÖLDEKİ SERAP GERÇEK Mİ?"; "gerçek bir görüntü"de "GERÇEK GÖRÜNTÜ" etiketi
// nowater — gezgin koşup gelir, önünde yalnız kum; "SU YOK" damgası
// bend — şema: yere yakın kırmızı sıcak katman, gökten gelen ışık bükülüp göze gelir; "SICAK KATMAN · IŞIK BÜKÜLÜR"
// sky — alçak kamera, ufukta gökyüzünün mavisi yerde parlar; balon "BEYİN: SU!"
// photo — gezgin telefonla serabın fotoğrafını çeker, flaş; sessiz arada ekranda fotoğraf "KAMERA DA GÖRÜR"
// road — sıcak asfalt yol, ilerde parlak su lekesi; "SICAK ASFALT: AYNI ŞEY"
// you — düşünen gezgin "SEN HİÇ SERAP GÖRDÜN MÜ?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 35, CTA_Y = 0.068;

const NAMES = ["hook", "nowater", "bend", "sky", "photo", "road", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const RX = 80; // asfalt yol sahnesi
let R = {};

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.sand("#e8c88a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -110, col: "#e0b878", n: 8, seed: 3 });
  for (let i = 0; i < 10; i++) E.sphere(6 + hsh(i, 1) * 6, E.mat("#e8c080"), [-60 + i * 13, -4, -30 - hsh(i, 2) * 20], { seg: 16, scale: [1.6, 0.5, 1] });
  for (let i = 0; i < 5; i++) { const c = E.group(null, [-12 + i * 6, 0, -14 - hsh(i, 3) * 6]); E.cyl(0.25, 0.3, 1.8, E.mat("#5a8a4a"), [0, 0, 0], { parent: c, seg: 8 }); E.cyl(0.14, 0.14, 0.7, E.mat("#5a8a4a"), [0.35, 0.9, 0], { parent: c, seg: 8 }); }
  // serap (parlak "göl")
  R.mir = []; for (let i = 0; i < 3; i++) { const m = E.plane(70 - i * 14, 16 - i * 3, E.flat(["#7ab8f0", "#9ad0f4", "#c8e8ff"][i], { transparent: true, opacity: 0.85 }), [0, 0.05 + i * 0.01, -26 + i], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); m.userData.noink = true; R.mir.push(m); }
  // asfalt yol
  E.box(6, 0.05, 220, E.mat("#3a3a40"), [RX, 0, -100]);
  for (let i = 0; i < 30; i++) E.box(0.2, 0.06, 2.5, E.flat("#f4f0e0"), [RX, 0.01, 6 - i * 7]);
  R.roadMir = E.plane(6.4, 30, E.flat("#9ad0f4", { transparent: true, opacity: 0.8 }), [RX, 0.09, -34], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); R.roadMir.userData.noink = true;
  S.car(RX + 1.3, -70, { col: "#c0302a", rot: Math.PI / 2 });
  E.actor("gezgin", { skin: "#e8b080", shirt: "#f4f0e0", jacket: "#c8a060", pants: "#8a6a4a", hat: "fedora", hatCol: "#d8b878", moustache: "#5a3a20", seed: 1114 });
}

function reset() { R.mir.forEach((m) => (m.visible = true)); }
const HOT = (X) => ({ ...X.LIGHTS.day, sun: "#fff0c8", sunI: 1.8, top: "#4a8ae0", bot: "#e8f0f8", fog: "#f0e8d8", fogNear: 60, fogFar: 260 });
const HOOK_CAM = { pos: [0.6, 1.9, 2.6], look: [-0.3, 1.4, -10], fov: 50 };
const hookOv = (a = 1) => all(line("ÇÖLDEKİ SERAP", 310, "#ffffff", 118, a), line("GERÇEK Mİ?", 435, ACC, 130, a));
const shimmer = (f) => R.mir.forEach((m, i) => { m.material.opacity = 0.65 + 0.2 * Math.sin(f / 5 + i * 1.7); m.scale.x = 1 + 0.03 * Math.sin(f / 7 + i); });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = HOT(E.X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset(); shimmer(f);
  const hookScene = (t, stz) => { A.push({ id: "gezgin", pos: [0.3, 0, -1.6], st: stz(1114, { face: "wow", arms: "point", sweat: 1 }) }); FX.push({ kind: "sweat", pos: [0.75, 2.1, -1.5], size: 0.22 }); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.5, 1.9, 2.2], look: [-0.3, 1.4, -10], fov: 50 }], { creep: 0 });
      focusPt = [0.3, 1.7, -1.6];
      const G = sw(7) - 3;
      overlay = all(hookOv(f < G ? 1 : 1 - X.span(f, G, G + 6)), f >= G ? line("GERÇEK BİR GÖRÜNTÜ", 330, "#3ad06a", 96, X.span(f, G, G + 6)) : null, arrow2d(300, 760, 230, 880, "#ffffff", X.span(f, sw(2), sw(2) + 6)));
      break;
    }
    case "nowater": {
      const t = X.span(f, sh.f0, sh.f1);
      R.mir.forEach((m) => (m.visible = false));
      A.push({ id: "gezgin", pos: [0, 0, -1.6], st: st(1114, { face: "shock", arms: "shrug" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 2.4, 3.0], look: [0, 0.8, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 2.2, 2.5], look: [0, 0.8, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(stampTxt("SU YOK!", 360, "#d0302a", 150, X.span(f, sw(2) - 2, sw(2) + 6)));
      break;
    }
    case "bend": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.2, 4], look: [0, 1.6, -30], fov: 50 }, { f: sh.f1, pos: [0, 1.2, 3.4], look: [0, 1.6, -30], fov: 50 }]);
      const p = X.span(f, sw(5) - 3, sw(10) + 6);
      overlay = all(heat(X.span(f, sh.f0, sh.f0 + 10)), ray(p), line("YERE YAKIN HAVA", 300, "#ffffff", 100, X.span(f, sh.f0, sh.f0 + 6)), line("ÇOK SICAK", 410, "#ff6a3a", 110, X.span(f, sw(3) - 3, sw(3) + 5)), card("IŞIK BÜKÜLÜR", "Sıcak katmandan geçerken yön değiştirir", X.span(f, sw(10) - 3, sw(10) + 6)));
      break;
    }
    case "sky": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 0.9, 4], look: [0, 1.0, -30], fov: 50 }, { f: sh.f1, pos: [0, 0.9, 2.5], look: [0, 1.0, -30], fov: 50 }]);
      focusPt = [0, 1, -20];
      overlay = all(line("GÖKYÜZÜNÜN MAVİSİ", 300, "#ffffff", 96, X.span(f, sh.f0, sh.f0 + 6)), line("YERE YANSIR GİBİ", 410, "#6ac0ff", 100, X.span(f, sw(2) - 3, sw(2) + 5)), bubble("BEYİN: SU!", X.back(X.span(f, sw(7), sw(7) + 10)), 700, 1400, "#2a6ad0", 64));
      break;
    }
    case "photo": {
      const S2 = Math.round(E.words[SW[sh.i] + 3].e * E.fps) + 6, sn = sw(3);
      if (f < S2) {
        A.push({ id: "gezgin", pos: [0.3, 0, -1.6], st: st(1114, { face: "happy", arms: "holdR", prop: { kind: "phone" } }) });
        flash = f > sn ? 0.7 * (1 - X.span(f, sn, sn + 8)) : 0;
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.2, 1.9, 2.4], look: [-0.4, 1.4, -10], fov: 50 }, { f: S2, pos: [1.0, 1.9, 2.0], look: [-0.4, 1.4, -10], fov: 50 }]);
        focusPt = [0.3, 1.7, -1.6];
        overlay = all(line("FOTOĞRAFINI BİLE", 310, "#ffffff", 108, X.span(f, sh.f0, sh.f0 + 6)), line("ÇEKEBİLİRSİN", 430, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      } else {
        cam = E.camAt(f, [{ f: S2, pos: [0, 1.2, 3], look: [0, 1.4, -30], fov: 50 }, { f: sh.f1, pos: [0, 1.25, 2.5], look: [0, 1.4, -30], fov: 50 }]);
        overlay = all(tint("#0e1220", 0.55), polaroid(f, X.back(X.span(f, S2, S2 + 14))), line("KAMERA DA GÖRÜR", 300, "#ffffff", 110, X.span(f, S2 + 10, S2 + 16)));
      }
      break;
    }
    case "road": {
      R.roadMir.material.opacity = 0.6 + 0.2 * Math.sin(f / 4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX - 0.6, 1.3, 4], look: [RX, 0.9, -60], fov: 50 }, { f: sh.f1, pos: [RX - 0.6, 1.3, 1], look: [RX, 0.9, -60], fov: 50 }], { ease: (q) => q });
      overlay = all(heat(0.6), line("SICAK ASFALTTAKİ SU", 300, "#ffffff", 96, X.span(f, sh.f0, sh.f0 + 6)), line("AYNI ŞEY: SERAP", 410, ACC, 110, X.span(f, sw(6) - 3, sw(6) + 5)));
      break;
    }
    case "you": {
      A.push({ id: "gezgin", pos: [0, 0, -1.6], st: st(1114, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [0.6, 2.5, -1.6], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.6], look: [0, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.9, 2.2], look: [0, 1.4, -3], fov: 50 }]);
      focusPt = [0, 1.7, -1.6];
      overlay = all(line("SEN HİÇ SERAP", 310, "#ffffff", 112), line("GÖRDÜN MÜ?", 435, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "gezgin", pos: [0, 0, -1.6], st: st(1114, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.2], look: [0, 1.4, -3], fov: 50 }, { f: LOOP, pos: [0.5, 1.9, 2.5], look: [-0.2, 1.4, -8], fov: 50 }]);
        focusPt = [0, 1.7, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.3, 1.7, -1.6];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// sıcak katman (alt kısımda kırmızımsı titreşen bant)
const heat = (a) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080, y0 = 1040 * k; g.save(); g.globalAlpha = Math.min(1, a); const gr = g.createLinearGradient(0, y0 - 200 * k, 0, y0 + 260 * k); gr.addColorStop(0, "rgba(255,90,40,0)"); gr.addColorStop(1, "rgba(255,90,40,.45)"); g.fillStyle = gr; g.fillRect(0, y0 - 200 * k, w, 460 * k); g.restore(); };
// ışık yolu: gökten aşağı iner, sıcak katmanda bükülüp göze (sağ alt) gelir
const ray = (p) => (g, w) => {
  if (p <= 0.01) return; const k = w / 1080; g.save(); g.strokeStyle = "#fff27a"; g.lineWidth = 12 * k; g.lineCap = "round"; g.setLineDash([30 * k, 16 * k]);
  const P = (u) => { const x = 140 + 800 * u, y = 600 + 520 * Math.sin(u * Math.PI) - 80 * u; return [x * k, y * k]; };
  g.beginPath(); for (let i = 0; i <= 60 * p; i++) { const [x, y] = P(i / 60); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
  if (p > 0.95) { g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.ellipse(950 * k, 520 * k, 60 * k, 36 * k, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INKC; g.beginPath(); g.arc(935 * k, 520 * k, 18 * k, 0, 7); g.fill(); }
  g.restore();
};
const polaroid = (f, a) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(540 * k, 860 * k); g.rotate(-0.06); g.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.fillRect(-330 * k, -360 * k, 660 * k, 760 * k); g.strokeRect(-330 * k, -360 * k, 660 * k, 760 * k);
  const gr = g.createLinearGradient(0, -310 * k, 0, 250 * k); gr.addColorStop(0, "#4a8ae0"); gr.addColorStop(0.55, "#cfe4f8"); gr.addColorStop(0.56, "#e8c88a"); gr.addColorStop(1, "#d8b070"); g.fillStyle = gr; g.fillRect(-290 * k, -320 * k, 580 * k, 570 * k);
  g.fillStyle = "rgba(150,210,250,.85)"; g.beginPath(); g.ellipse(0, 10 * k, 260 * k, 34 * k, 0, 0, 7); g.fill();
  g.fillStyle = INKC; g.font = FONT(900, 44 * k); g.textAlign = "center"; g.fillText("SERAP · ÇÖL", 0, 330 * k); g.restore();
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
