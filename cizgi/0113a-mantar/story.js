// Zehirli Mantar Yesen Ne Zaman Anlarsın? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Sağlık Bakanlığı UZEM (114).
// PLAN:
// hook — ormanda sepetli toplayıcı, elinde soluk yeşil şapkalı mantar, etrafta mantarlar; "ZEHİRLİ MANTAR YESEN NE ZAMAN ANLARSIN?"
// sneaky — mantar yakın plan, kurukafa işareti, "KÖYGÖÇÜREN"; sessiz arada masum görünen mantar sırası "SİNSİ"
// symptoms — dev saat hızla döner "6–12 SAAT SONRA", sonra hasta görünen toplayıcı: "KUSMA · İSHAL"
// fine — toplayıcı gülümser "KENDİNİ İYİ HİSSEDERSİN"
// liver — "SAHTE İYİLEŞME" damgası, karaciğer simgesi kırmızılaşır "ZEHİR KARACİĞERE SALDIRIR"
// dont — elindeki mantara kırmızı çarpı "DOĞADAN TOPLADIĞIN MANTARI YEME"
// call — telefonla arar, "ŞÜPHE VARSA HEMEN 114"
// you — düşünen toplayıcı "SEN OLSAN NE YAPARDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "sneaky", "symptoms", "fine", "liver", "dont", "call", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
let R = {};

function mush(E, s = 1, cap = "#b8c890") {
  const g = E.group(null, [0, -50, 0]), T3 = E.THREE;
  E.cyl(0.05 * s, 0.07 * s, 0.32 * s, E.mat("#f4f0e4"), [0, 0, 0], { parent: g, seg: 10 });
  E.cyl(0.08 * s, 0.07 * s, 0.03 * s, E.mat("#f4f0e4"), [0, 0.2 * s, 0], { parent: g, seg: 10 });
  const c = new T3.Mesh(new T3.SphereGeometry(0.2 * s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), E.mat(cap)); c.position.y = 0.3 * s; c.scale.y = 0.7; g.add(c);
  E.cyl(0.2 * s, 0.2 * s, 0.01 * s, E.mat("#ffffff"), [0, 0.3 * s, 0], { parent: g, seg: 16 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.grass("#3f6a34"), 600, 0.25, [0, -0.02, 0]);
  for (let i = 0; i < 16; i++) S.tree(-20 + i * 2.7 + hsh(i, 1) * 2, -5 - hsh(i, 2) * 10, { type: i % 2 ? "round" : "pine", s: 1.1 + hsh(i, 3) * 0.5, col: "#2f5a2a" });
  R.ring = []; for (let i = 0; i < 9; i++) { const m = mush(E, 1.2 + hsh(i, 4) * 0.6); R.ring.push(m); }
  R.big = mush(E, 3);
  R.hand = mush(E, 0.8);
  E.actor("toplayici", { skin: "#f0c8a0", shirt: "#c8803a", jacket: "#6a8a4a", pants: "#4a3a2a", hat: "beret", hatCol: "#8a3a2a", seed: 1131 });
}

function reset() { hide(R.big, R.hand, ...R.ring); }
const HOOK_CAM = { pos: [0.4, 1.85, 2.6], look: [0, 1.3, -3], fov: 50 };
const hookOv = (a = 1) => all(line("ZEHİRLİ MANTAR YESEN", 300, "#ffffff", 92, a), line("NE ZAMAN ANLARSIN?", 410, ACC, 100, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const ring = () => R.ring.forEach((m, i) => put(m, -1.4 + (i % 5) * 0.7 + hsh(i, 7) * 0.2, 0, -1.0 - Math.floor(i / 5) * 1.5 - hsh(i, 8) * 0.3, 0, 0.6 + hsh(i, 4) * 0.4));
  const picker = (o, stz = st) => { A.push({ id: "toplayici", pos: [0, 0, -1.6], st: stz(1131, o) }); };
  const holding = () => put(R.hand, 0.42, 1.0, -1.45, 0, 1);
  const hookScene = (t, stz) => { ring(); picker({ face: "happy", arms: "holdR" }, stz); holding(); FX.push({ kind: "sparkle", t: pm(t / 20), pos: [0.45, 1.45, -1.4], size: 0.4 }); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, 1.85, 2.2], look: [0, 1.3, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.6, -1.6];
      overlay = all(hookOv(1));
      break;
    }
    case "sneaky": {
      const S2 = Math.round(E.words[SW[sh.i] + 5].e * E.fps) + 6;
      ring();
      if (f < S2) {
        put(R.big, 0, 0, -0.5, 0, 1);
        FX.push({ kind: "skull", pos: [0.4, 1.15, -0.3], size: 0.4 * X.back(X.span(f, sw(2), sw(2) + 10)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.3, 2.4], look: [0, 0.7, -0.5], fov: 50 }, { f: S2, pos: [0.15, 1.2, 1.8], look: [0, 0.7, -0.5], fov: 50 }]);
        overlay = all(line("EN TEHLİKELİSİ", 300, "#ffffff", 110, X.span(f, sh.f0, sh.f0 + 6)), line("KÖYGÖÇÜREN", 420, "#ff6a5a", 130, X.span(f, sw(2) - 3, sw(2) + 5)), card("SOLUK YEŞİL ŞAPKA", "Masum görünür", X.span(f, sw(3), sw(3) + 6)));
      } else {
        cam = E.camAt(f, [{ f: S2, pos: [-1.6, 0.8, 1.6], look: [0.2, 0.3, -1.4], fov: 50 }, { f: sh.f1, pos: [1.2, 0.8, 1.6], look: [-0.2, 0.3, -1.4], fov: 50 }]);
        overlay = all(stampTxt("SİNSİ!", 360, "#d0302a", 150, X.span(f, S2, S2 + 8)), card("BELİRTİLER GEÇ BAŞLAR", "Hemen fark etmezsin", X.span(f, S2 + 20, S2 + 26)));
      }
      break;
    }
    case "symptoms": {
      const S2 = sw(9) - 3; // "kusma"
      if (f < S2) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.2], look: [0, 1.3, -3], fov: 50 }, { f: S2, pos: [0.3, 1.85, 2.0], look: [0, 1.3, -3], fov: 50 }]);
        overlay = all(tint("#0e1220", 0.85), clock2d((f - sh.f0) * 0.3), line("YEDİKTEN", 300, "#ffffff", 110, X.span(f, sh.f0, sh.f0 + 6)), line("6–12 SAAT SONRA", 1480, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 5)));
      } else {
        picker({ face: "sad", arms: "hang", sweat: 1 });
        FX.push({ kind: "sweat", pos: [0.45, 2.2, -1.5], size: 0.24 });
        cam = E.camAt(f, [{ f: S2, pos: [0.3, 1.85, 2.4], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.85, 2.1], look: [0, 1.3, -3], fov: 50 }]);
        focusPt = [0, 1.6, -1.6];
        light = { ...E.X.LIGHTS.day, sat: 0.6 };
        overlay = all(tint("#6a8a3a", 0.12), bullets(["KUSMA", "İSHAL"], 1380, [X.span(f, sw(9), sw(9) + 5), X.span(f, sw(10), sw(10) + 5)], "#ffffff", "rgba(14,20,30,.85)", 64));
      }
      break;
    }
    case "fine": {
      picker({ face: "grin", arms: "cheer" });
      FX.push({ kind: "sparkle", t: pm(f / 20), pos: [0, 2.6, -1.6], size: 0.6 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.4], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.85, 2.1], look: [0, 1.3, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(line("SONRA", 300, "#ffffff", 120, X.span(f, sh.f0, sh.f0 + 6)), line("KENDİNİ İYİ HİSSEDERSİN", 410, "#3ad06a", 88, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "liver": {
      picker({ face: "happy", arms: "hang" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.1], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.85, 1.9], look: [0, 1.3, -3], fov: 50 }]);
      const L = sw(5) - 3; // "zehir"
      overlay = all(stampTxt("SAHTE İYİLEŞME", 340, "#d0302a", 110, X.span(f, sw(2) - 2, sw(2) + 6)), f > L ? tint("#0e1220", 0.88 * X.span(f, L, L + 8)) : null, liver(f, X.span(f, L, L + 10), X.span(f, sw(8) - 3, sh.f1)), f > L ? line("ZEHİR KARACİĞERE SALDIRIR", 1480, "#ff6a5a", 76, X.span(f, sw(8) - 3, sw(8) + 5)) : null);
      break;
    }
    case "dont": {
      ring(); picker({ face: "determined", arms: "holdR" }); holding();
      FX.push({ kind: "cross", pos: [0.45, 1.6, -1.35], size: 0.5 * X.back(X.span(f, sw(3) - 3, sw(3) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.45, 1.7, 1.4], look: [0.2, 1.2, -1.6], fov: 50 }, { f: sh.f1, pos: [0.4, 1.65, 1.1], look: [0.2, 1.2, -1.6], fov: 50 }]);
      focusPt = [0.3, 1.3, -1.5];
      overlay = all(line("DOĞADAN TOPLADIĞIN", 300, "#ffffff", 96, X.span(f, sh.f0, sh.f0 + 6)), line("MANTARI YEME", 410, "#ff6a5a", 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "call": {
      picker({ face: "determined", arms: "holdR", prop: { kind: "phone" } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.4], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.85, 2.0], look: [0, 1.3, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(line("ŞÜPHE VARSA BEKLEME", 300, "#ffffff", 92, X.span(f, sh.f0, sh.f0 + 6)), bigNum("114", 1500, "#ff6a5a", 220, X.back(X.span(f, sw(3) - 3, sw(3) + 8))), line("ZEHİR DANIŞMA", 1650, "#ffffff", 70, X.span(f, sw(3), sw(3) + 6)));
      break;
    }
    case "you": {
      picker({ face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.6, 2.5, -1.6], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.6], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.85, 2.2], look: [0, 1.3, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(line("SEN OLSAN", 310, "#ffffff", 120), line("NE YAPARDIN?", 435, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        picker({ face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.85, 2.2], look: [0, 1.3, -3], fov: 50 }, { f: LOOP, pos: [0.4, 1.85, 2.5], look: [0, 1.3, -3], fov: 50 }]);
        focusPt = [0, 1.6, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.6, -1.6];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
const clock2d = (spin) => (g, w) => {
  const k = w / 1080, cx = 540 * k, cy = 900 * k, r = 300 * k; g.save(); g.fillStyle = "#f2f0e6"; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.strokeStyle = ACC; g.lineWidth = 14 * k; g.stroke();
  g.fillStyle = INKC; g.font = FONT(900, 50 * k); g.textAlign = "center"; g.textBaseline = "middle"; for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i), cx + Math.sin(a) * r * 0.8, cy - Math.cos(a) * r * 0.8); }
  g.strokeStyle = INKC; g.lineCap = "round"; g.lineWidth = 16 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(spin / 12) * r * 0.5, cy - Math.cos(spin / 12) * r * 0.5); g.stroke();
  g.lineWidth = 10 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(spin) * r * 0.7, cy - Math.cos(spin) * r * 0.7); g.stroke(); g.restore();
};
const liver = (f, a, red) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(540 * k, 900 * k); const s = 1 + 0.04 * Math.sin(f / 4) * red; g.scale(s, s);
  const c1 = [176, 90, 70], c2 = [220, 40, 30], c = c1.map((v, i) => Math.round(v + (c2[i] - v) * red));
  g.fillStyle = `rgb(${c.join(",")})`; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.moveTo(-330 * k, -60 * k); g.quadraticCurveTo(-200 * k, -260 * k, 150 * k, -200 * k); g.quadraticCurveTo(360 * k, -160 * k, 320 * k, -40 * k); g.quadraticCurveTo(120 * k, 160 * k, -150 * k, 200 * k); g.quadraticCurveTo(-380 * k, 120 * k, -330 * k, -60 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.font = FONT(900, 60 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("KARACİĞER", 0, -10 * k); g.restore();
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
