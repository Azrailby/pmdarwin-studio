// 1347'de Avrupa'da Yaşasaydın Kara Ölüm'den Kurtulur muydun? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica, CDC.
// PLAN:
// hook — alacakaranlıkta ortaçağ sokağı, meşaleler; ortada endişeli köylü, ayaklarının dibinde fareler koşuşur; "1347'DE AVRUPA'DA YAŞASAYDIN…"; ölçer "KURTULMA ŞANSIN 2/3"
// plague — üç köylü yan yana; üçüncüsü soluklaşıp silinir (beden yok); 2D insan simgeleri, biri gri "1/3"; "KARA ÖLÜM · 1347–1351"
// fleas — fıçı üstünde fare, büyüteçte pire; "PİRELER TAŞIDI"; sessiz arada omuz silken köylüler "KİMSE BİLMİYORDU"
// quarantine — limanda demirli gemiler bekler, sayaç 1→40 "40 GÜN"; kart "QUARANTA = KIRK (İtalyanca)"
// you — düşünen köylü "SEN OLSAN NE YAPARDIN?"; sessiz arada seçenekler "KAÇ? · SAKLAN? · BEKLE?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 33, CTA_Y = 0.068;

const NAMES = ["hook", "plague", "fleas", "quarantine", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const HB = [0, 0, -160];
let R = {};

function rat(E) {
  const M = (c) => E.mat(c), g = E.group(null, [0, -50, 0]);
  E.sphere(0.13, M("#5a5450"), [0, 0.1, 0], { parent: g, seg: 12, scale: [1.6, 0.9, 1] });
  E.sphere(0.07, M("#5a5450"), [0.2, 0.12, 0], { parent: g, seg: 10, scale: [1.4, 1, 1] }); E.sphere(0.02, M("#e8a0a0"), [0.3, 0.12, 0], { parent: g, seg: 6 });
  for (const z of [-0.04, 0.04]) E.sphere(0.035, M("#c89090"), [0.17, 0.2, z], { parent: g, seg: 6 });
  const t = E.cyl(0.012, 0.006, 0.32, M("#c89090"), [-0.32, 0.08, 0], { parent: g, center: true, rot: [0, 0, Math.PI / 2 - 0.2], seg: 5 });
  return g;
}
export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.cobble ? T.cobble("#8a8070") : T.stone("#8a8070"), 600, 0.25, [0, -0.02, 0]);
  S.row(-20, 20, -7, { d: 6 }); S.row(-20, 20, 7.5, { d: 6, rot: Math.PI });
  R.torches = []; for (const [x, z] of [[-2.2, -3.9], [2.4, -3.9], [-5, -3.9], [5.5, -3.9]]) { E.cyl(0.04, 0.04, 0.5, E.mat("#4a3020"), [x, 2.2, z], { seg: 6 }); const fl = E.sphere(0.11, E.flat("#ffb040"), [x, 2.8, z], { seg: 10 }); fl.userData.noink = true; R.torches.push(fl); }
  for (const x of [-1.1, 1.5]) { const d = E.box(0.06, 0.9, 0.06, E.flat("#c02a2a"), [x, 1.0, -3.93]); const d2 = E.box(0.6, 0.06, 0.06, E.flat("#c02a2a"), [x, 1.42, -3.93]); }
  R.barrel = S.barrel(1.4, -2.6, 0.9);
  R.rats = []; for (let i = 0; i < 4; i++) R.rats.push(rat(E));
  // liman
  const t = T.water("#2a5a7a").clone(); t.needsUpdate = true; t.repeat.set(40, 30);
  E.plane(300, 200, E.mat("#ffffff", { map: t }), [0, 0.03, HB[2] - 100], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(24, 0.5, 6, E.mat("#7a5a3a", { map: T.planks("#7a5a3a") }), [0, 0, HB[2] + 3]);
  R.ships = []; for (let i = 0; i < 3; i++) R.ships.push(S.boat([-3, 3, -1][i], HB[2] - 20 - i * 14, { s: 1.4, rot: Math.PI / 2, col: ["#6a3a20", "#5a4030", "#7a4a2a"][i] }));
  for (let i = 0; i < 5; i++) E.box(0.8, 1.8, 0.8, E.mat("#9a8a70"), [-10 + i * 5, 0, HB[2] + 5]);
  for (const [id, sh, seed] of [["koylu", "#8a6a4a", 1144], ["k2", "#6a7a4a", 1145], ["k3", "#7a5a6a", 1146]]) E.actor(id, { skin: "#e8b890", shirt: sh, apron: "#c8b89a", pants: "#4a3a2a", hair: id === "k3" ? "bun" : "short", hairCol: "#4a2a1a", hat: id === "koylu" ? "beret" : null, hatCol: "#5a3a2a", seed });
}

function reset() { R.rats.forEach((r) => hide(r)); R.torches.forEach((t, i) => t.scale.setScalar(1 + 0.15 * Math.sin(Date.now() * 0 + i))); }
const DUSK = (X) => ({ ...X.LIGHTS.dramatic, fogNear: 20, fogFar: 90 });
const HOOK_CAM = { pos: [0.3, 1.9, 2.4], look: [0, 1.3, -3], fov: 50 };
const hookOv = (a = 1) => all(line("1347'DE AVRUPA'DA YAŞASAYDIN", 300, "#ffffff", 74, a), line("KARA ÖLÜM'DEN", 405, "#ff7a5a", 110, a), line("KURTULUR MUYDUN?", 520, ACC, 104, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = DUSK(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  R.torches.forEach((t, i) => t.scale.setScalar(1 + 0.18 * Math.sin(f / 3 + i * 2)));
  const ratsRun = (t) => R.rats.forEach((r, i) => { const q = pm(t / 70 + i * 0.27); put(r, -2.2 + q * 4.4, 0, -0.9 - i * 0.35, 0, 1.2); r.rotation.y = 0; r.position.y = 0.02 * Math.abs(Math.sin(t / 2 + i)); });
  const koylu = (o, pos = [0, 0, -1.6], stz = st) => A.push({ id: "koylu", pos, st: stz(1144, o) });
  const hookScene = (t, stz) => { koylu({ face: "scared", arms: "shrug" }, [0, 0, -1.6], stz); ratsRun(t); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.25, 1.85, 2.0], look: [0, 1.3, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.6, -1.6];
      overlay = all(hookOv(1), meter("KURTULMA ŞANSIN", 0.67 * X.smooth(X.span(f, sw(7), sw(10) + 6)), X.span(f, sw(7) - 4, sw(7) + 4), "2/3", ["#ff4a3a", "#ffc23a", "#ffc23a"]));
      break;
    }
    case "plague": {
      const fade = X.smooth(X.span(f, sw(10), sw(13) + 4));
      A.push({ id: "k2", pos: [-1.0, 0, -2.0], st: st(1145, { face: "sad", arms: "hang" }) }, { id: "koylu", pos: [0, 0, -2.0], st: st(1144, { face: "sad", arms: "hang" }) });
      if (fade < 0.98) A.push({ id: "k3", pos: [1.0, 0, -2.0], st: st(1146, { face: "sad", arms: "hang" }), tint: fade > 0.02 ? `rgb(${Math.round(255 - 150 * fade)},${Math.round(255 - 150 * fade)},${Math.round(255 - 130 * fade)})` : undefined, scale: 1 - 0.02 * fade });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.9, 2.8], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0, 1.9, 2.4], look: [0, 1.3, -3], fov: 50 }]);
      focusPt = [0, 1.5, -2];
      overlay = all(line("KARA ÖLÜM", 300, "#ffffff", 120, X.span(f, sh.f0, sh.f0 + 6)), line("1347 – 1351", 415, "#ff8a6a", 90, X.span(f, sh.f0 + 4, sh.f0 + 10)), people3(X.span(f, sw(5) - 3, sw(5) + 6), fade), line("NÜFUSUN 1/3'Ü", 1560, ACC, 96, X.span(f, sw(11) - 3, sw(11) + 5)));
      break;
    }
    case "fleas": {
      const S2 = Math.round(E.words[SW[sh.i] + 7].e * E.fps) + 6;
      if (f < S2) {
        put(R.rats[0], 1.4, 0.98, -2.6, 0.4, 1.6);
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.1, 1.8, 0.6], look: [1.3, 1.0, -2.6], fov: 50 }, { f: S2, pos: [1.2, 1.7, 0.2], look: [1.4, 1.1, -2.6], fov: 50 }]);
        focusPt = [1.4, 1.1, -2.6];
        overlay = all(line("FARELERDEKİ", 300, "#ffffff", 110, X.span(f, sh.f0, sh.f0 + 6)), line("PİRELER TAŞIDI", 415, "#ff8a6a", 110, X.span(f, sw(2) - 3, sw(2) + 5)), loupe(f, 760, 1300, X.span(f, sw(2) - 3, sw(2) + 8)));
      } else {
        A.push({ id: "k2", pos: [-0.8, 0, -1.8], st: st(1145, { face: "think", arms: "shrug" }) }, { id: "koylu", pos: [0.6, 0, -1.6], st: st(1144, { face: "nervous", arms: "shrug" }) });
        FX.push({ kind: "question", pos: [-0.5, 2.6, -1.8], size: 0.32 }, { kind: "question", pos: [0.9, 2.6, -1.6], size: 0.32 });
        cam = E.camAt(f, [{ f: S2, pos: [0, 1.9, 2.6], look: [0, 1.3, -3], fov: 50 }, { f: sh.f1, pos: [0, 1.9, 2.2], look: [0, 1.3, -3], fov: 50 }]);
        focusPt = [0, 1.5, -1.7];
        overlay = all(line("KİMSE", 300, "#ffffff", 120, X.span(f, S2 - 20, S2 - 14)), line("BİLMİYORDU", 420, ACC, 120, X.span(f, S2 - 14, S2 - 8)));
      }
      break;
    }
    case "quarantine": {
      light = { ...DUSK(X), fogNear: 40, fogFar: 220 };
      R.ships.forEach((s, i) => { s.position.y = 0.15 * Math.sin(f / 20 + i); s.rotation.z = 0.03 * Math.sin(f / 25 + i); });
      const n = Math.max(1, Math.round(40 * X.smooth(X.span(f, sw(6), sw(8) + 10))));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 4, HB[2] + 12], look: [0, 3, HB[2] - 30], fov: 50 }, { f: sh.f1, pos: [2, 3.5, HB[2] + 8], look: [0, 3, HB[2] - 30], fov: 50 }]);
      overlay = all(line("KARANTİNA", 300, "#ffffff", 120, X.span(f, sh.f0, sh.f0 + 6)), card("QUARANTA = KIRK", "İtalyanca 'kırk gün'", X.span(f, sw(3) - 3, sw(3) + 6) * (1 - X.span(f, sw(6) - 6, sw(6)))), f >= sw(6) - 3 ? bigNum(n + " GÜN", 1450, ACC, 170, X.span(f, sw(6) - 3, sw(6) + 4)) : null, line("GEMİLER LİMANDA BEKLER", 412, "#8ad0ff", 72, X.span(f, sw(6) - 3, sw(6) + 5)));
      break;
    }
    case "you": {
      const S2 = Math.round(E.words[SW[sh.i] + 3].e * E.fps) + 8;
      koylu({ face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.6, 2.5, -1.6], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.6], look: [0, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.9, 2.1], look: [0, 1.4, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 116), line("NE YAPARDIN?", 415, ACC, 116, X.span(f, sw(2) - 3, sw(2) + 5)),
        bullets(["KAÇARDIM", "SAKLANIRDIM", "40 GÜN BEKLERDİM"], 1330, [X.span(f, S2, S2 + 6), X.span(f, S2 + 25, S2 + 31), X.span(f, S2 + 50, S2 + 56)], "#ffffff", "rgba(40,30,60,.9)", 58));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        koylu({ face: "happy", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.1], look: [0, 1.4, -3], fov: 50 }, { f: LOOP, pos: [0.3, 1.9, 2.4], look: [0, 1.4, -3], fov: 50 }]);
        focusPt = [0, 1.6, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.6, -1.6];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back), meter("KURTULMA ŞANSIN", 0, 0, "2/3"));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// üç insan simgesi; üçüncüsü grileşir (2D, alt)
const people3 = (a, g3) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  for (let i = 0; i < 3; i++) { const x = (300 + i * 240) * k, y = 1400 * k, c = i === 2 ? `rgba(${Math.round(255 - 140 * g3)},${Math.round(210 - 90 * g3)},${Math.round(90 + 30 * g3)},1)` : "#ffd24a";
    g.fillStyle = c; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(x, y - 70 * k, 42 * k, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x - 60 * k, y - 20 * k, 120 * k, 110 * k, [50 * k, 50 * k, 10 * k, 10 * k]); g.fill(); g.stroke(); }
  g.restore(); };
// büyüteçte pire (2D)
const loupe = (f, x, y, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, s = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s, s);
  g.strokeStyle = "#6b4428"; g.lineWidth = 30 * k; g.lineCap = "round"; g.beginPath(); g.moveTo(120 * k, 120 * k); g.lineTo(230 * k, 230 * k); g.stroke();
  g.fillStyle = "#f4ecd8"; g.strokeStyle = INKC; g.lineWidth = 16 * k; g.beginPath(); g.arc(0, 0, 170 * k, 0, 7); g.fill(); g.stroke();
  const j = 8 * Math.sin(f / 3) * k; g.fillStyle = "#6a3a1a"; g.beginPath(); g.ellipse(0, j, 70 * k, 46 * k, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(-62 * k, -20 * k + j, 26 * k, 22 * k, 0, 0, 7); g.fill();
  g.strokeStyle = "#4a2a10"; g.lineWidth = 7 * k; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo((-20 + i * 30) * k, 30 * k + j); g.lineTo((-40 + i * 40) * k, 80 * k + j); g.lineTo((-20 + i * 46) * k, 100 * k + j); g.stroke(); }
  g.fillStyle = INKC; g.font = FONT(900, 40 * k); g.textAlign = "center"; g.fillText("PİRE", 0, -110 * k); g.restore(); };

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
