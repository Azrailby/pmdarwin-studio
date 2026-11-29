// Karadeniz'in oksijensiz dibi — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "how", "layers", "top", "bottom", "nomix", "oxygen", "worms", "end"];
const INKC = "#0a1020", ACC = "#ffd36a", CARDBG = "rgba(8,16,32,.88)", SUBC = "#cfe8ff";
const KX = 100;
let R = {}, UNDER = null, DEEP = null;

function makeWreck(E, x, z, rot = 0, s = 1) {
  const g = S_boat(E, x, z, rot, s);
  return g;
}
function S_boat(E, x, z, rot, s) {
  const g = E.S.boat(x, z, { col: "#5a3a22", s, rot });
  g.traverse((o) => { if (o.isMesh && o.geometry.type === "PlaneGeometry") o.visible = false; });
  // dümen küreği + yatay direk
  const oar = E.box(0.12 * s, 1.6 * s, 0.05 * s, E.mat("#6a4a2a"), [-3.0 * s, 0.2 * s, 0.6 * s], { parent: g }); oar.rotation.z = 0.5;
  E.box(0.08 * s, 0.08 * s, 2.2 * s, E.mat("#6a4a2a"), [0, 4.2 * s, 0], { parent: g, center: true });
  return g;
}
function makeFish(E, col) {
  const g = E.group(null, [0, -50, 0]); const m = E.mat(col);
  const b = E.sphere(0.12, m, [0, 0, 0], { parent: g, seg: 12 }); b.scale.set(1.6, 1, 0.6);
  const t = E.cone(0.1, 0.16, m, [-0.22, -0.08, 0], { parent: g, seg: 4 }); t.rotation.z = Math.PI / 2; t.position.set(-0.2, 0, 0);
  E.sphere(0.025, E.mat("#ffffff"), [0.12, 0.03, 0.06], { parent: g, seg: 6 });
  return g;
}
function makeWorm(E) {
  const g = E.group(null, [0, -50, 0]); const m = E.mat("#e8c08a");
  for (let i = 0; i < 5; i++) E.sphere(0.09 - i * 0.008, m, [-i * 0.12, 0, 0], { parent: g, seg: 10 });
  for (const ez of [-0.04, 0.04]) { E.sphere(0.03, E.mat("#ffffff"), [0.05, 0.05, ez + 0.05], { parent: g, seg: 6 }); }
  return g;
}
function makeMicrobe(E, col) {
  const g = E.group(null, [0, -50, 0]); E.sphere(0.13, E.mat(col), [0, 0, 0], { parent: g, seg: 14 });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const c = E.cyl(0.01, 0.01, 0.12, E.mat(col), [Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0], { parent: g, seg: 4, center: true }); c.rotation.z = a - Math.PI / 2; }
  for (const ex of [-0.04, 0.04]) E.sphere(0.03, E.mat("#ffffff"), [ex, 0.03, 0.12], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  UNDER = { ...L.day, sky: "#7fb0cc", top: "#0a2236", bot: "#1a4a6a", fog: "#0c2a40", fogNear: 6, fogFar: 32, sunI: 1.0, hemiI: 1.0, amb: 0.3, sat: 1.0, vig: 0.5 };
  DEEP = { ...UNDER, top: "#100a24", bot: "#1a1236", fog: "#140e2a", fogNear: 6, fogFar: 34, sunI: 1.0, hemiI: 1.1 };
  E.ground(T.sand("#5a5a6a"), 600, 0.3);
  // ---- dip + gemi (x=0) ----
  R.ship = S_boat(E, 0, -3, 0.5, 0.8);
  for (let i = 0; i < 7; i++) E.sphere(0.3 + (i % 3) * 0.2, E.mat("#4a4a5a"), [-5 + i * 1.6, 0, -6 - (i % 2) * 2], { scale: [1.4, 0.5, 1] });
  R.rov = E.group(null, [0, -50, 0]);
  E.box(0.7, 0.4, 0.5, E.mat("#f0b030"), [0, 0, 0], { parent: R.rov, center: true });
  E.box(0.75, 0.08, 0.55, E.mat("#2a2a2a"), [0, 0.24, 0], { parent: R.rov, center: true });
  E.sphere(0.08, E.mat("#fff6c4", { emissive: "#ffe27a", glow: 3 }), [0, -0.05, -0.27], { parent: R.rov, seg: 10 });
  const beam = E.cone(1.2, 4.5, E.mat("#fff2b0", { emissive: "#ffe27a", glow: 0.6, transparent: true, opacity: 0.14 }), [0, 0, 0], { parent: R.rov, seg: 20 });
  beam.rotation.x = -Math.PI / 2; beam.position.set(0, -0.05, -2.5); beam.userData.noink = true; beam.castShadow = false;
  R.bubbles = []; for (let i = 0; i < 8; i++) { const b = E.sphere(0.04, E.mat("#e0f6ff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.bubbles.push(b); }
  // müze: diğer batıklar
  R.museum = []; for (let i = 0; i < 4; i++) { const w = S_boat(E, -7 + i * 4.5, -12 - (i % 2) * 4, -0.4 + i * 0.5, 0.6); R.museum.push(w); }
  R.plaques = []; for (let i = 0; i < 4; i++) R.plaques.push(E.label(T.sign(["MÖ 400", "BİZANS", "OSMANLI", "ORTA ÇAĞ"][i], { bg: "#fbf3dc", fg: "#3a2a1a", size: 150 }), 1.4, 0.5, [-7 + i * 4.5, 3.6, -11 - (i % 2) * 4]));
  // ---- kesit (x=KX) ----
  E.box(8, 2.4, 0.4, E.mat("#5fb8e0"), [KX, 3.2, -1.2]);
  E.box(8, 3.2, 0.4, E.mat("#3a1a5a"), [KX, 0, -1.2]);
  R.line = E.box(8, 0.06, 0.45, E.mat("#ffe27a", { emissive: "#ffc23a", glow: 1.2 }), [KX, 3.17, -1.15]);
  E.box(8, 0.5, 0.42, E.mat("#2a1a3a"), [KX, -0.3, -1.2]);
  E.box(8, 2.5, 0.3, E.mat("#7ac0e8"), [KX, 5.6, -1.6]);
  R.fish = []; for (let i = 0; i < 5; i++) R.fish.push(makeFish(E, ["#ffb04a", "#ff7a6a", "#ffe27a", "#9aff8a", "#ffb04a"][i]));
  R.worms = [makeWorm(E), makeWorm(E)]; R.microbes = [makeMicrobe(E, "#8aff9a"), makeMicrobe(E, "#ffa0e0")];
  R.mini = S_boat(E, KX + 1.6, -0.8, 0.3, 0.18); R.mini.position.y = 0.2;
}

const layerTag = (txt, y, col, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.font = `900 ${64 * k}px CizgiFont, Nunito, sans-serif`; const tw = g.measureText(txt).width; g.fillStyle = "rgba(8,16,32,.8)"; g.beginPath(); g.roundRect(540 * k - tw / 2 - 30 * k, (y - 50) * k, tw + 60 * k, 100 * k, 20 * k); g.fill();
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, y * k); g.restore(); };
const flowArrows = (pts, col, a, f) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 16 * k; g.lineCap = "round"; g.setLineDash([40 * k, 26 * k]); g.lineDashOffset = -f * 3 * k;
  g.beginPath(); g.moveTo(pts[0][0] * k, pts[0][1] * k); g.quadraticCurveTo(pts[1][0] * k, pts[1][1] * k, pts[2][0] * k, pts[2][1] * k); g.stroke(); g.setLineDash([]);
  const [x, y] = pts[2], [px, py] = pts[1], an = Math.atan2(y - py, x - px); g.translate(x * k, y * k); g.rotate(an); g.beginPath(); g.moveTo(10 * k, 0); g.lineTo(-30 * k, -26 * k); g.lineTo(-30 * k, 26 * k); g.fill(); g.restore(); };
const o2 = (a, off) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(860 * k, 1180 * k);
  g.beginPath(); g.arc(0, 0, 80 * k, 0, 7); g.fillStyle = off ? "#4a4a5a" : "#3ab0ff"; g.fill(); g.lineWidth = 8 * k; g.strokeStyle = "#fff"; g.stroke();
  g.fillStyle = "#fff"; g.font = `900 ${64 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("O2", 0, 4 * k);
  if (off) { g.strokeStyle = "#e63946"; g.lineWidth = 14 * k; g.beginPath(); g.moveTo(-70 * k, 70 * k); g.lineTo(70 * k, -70 * k); g.stroke(); } g.restore(); };

function reset() { hide(R.bubbles, R.fish, R.worms, R.microbes); R.rov.position.y = -50; R.line.scale.set(1, 1, 1); }

const HOOK_CAM = { pos: [2.6, 3.0, 8.5], look: [0, 1.8, -3], fov: 46 };
function hookScene(E, lf) {
  R.rov.position.set(2.0 + 0.05 * Math.sin(lf / 20), 3.3 + 0.05 * Math.sin(lf / 13), 0.2); R.rov.rotation.set(-0.3, 0.45, 0);
  R.bubbles.forEach((b, i) => { const q = ((((lf + i * 11) % 80) + 80) % 80) / 80; b.visible = true; b.position.set(1.9 + (i % 4) * 0.12, 3.5 + q * 3, 0.2 + (i % 2) * 0.1); });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = UNDER, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const under = (a = 0.3) => tint("#0a1028", a);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [2.3, 2.9, 7.6], look: [0, 1.8, -3], fov: 46 }], { creep: 0 });
      light = DEEP; focusPt = [0, 0, -3];
      overlay = all(under(), line("ÇÜRÜMEDİ", 330, ACC, 150), line("2.400 YIL", 470, "#ffffff", 90));
      break;
    }
    case "how": {
      hookScene(E, f);
      const a = 0.4 + X.smooth(X.span(f, sh.f0, sh.f1)) * 1.2;
      cam = { pos: [Math.sin(a) * 6, 2.4, -3 + Math.cos(a) * 6], look: [0, 1.4, -3], fov: 46 };
      light = DEEP; focusPt = [0, 0, -3];
      overlay = all(under(), line("NASIL?", 330, ACC, 190, 1, X.back(X.span(f, sh.f0, sh.f0 + 10)) || 0.001));
      break;
    }
    case "layers": case "top": case "bottom": case "nomix": case "oxygen": case "worms": {
      const nm = sh.name;
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 2.8, 7.4], look: [KX, 2.6, -1], fov: 50 }, { f: sh.f1, pos: [KX, 2.8, 6.9], look: [KX, 2.6, -1], fov: 50 }]);
      light = "day"; focusPt = [KX, 0, -1];
      const ov = [];
      if (nm === "layers") ov.push(layerTag("2 KAT", 1000, "#ffffff", X.back(X.span(f, sw(2) - 2, sw(2) + 6))));
      if (nm === "top") ov.push(flowArrows([[120, 560], [380, 700], [620, 700]], "#bff0ff", X.span(f, sh.f0, sh.f0 + 8), f), layerTag("AZ TUZLU · HAFİF", 780, "#bff0ff", X.span(f, sw(5) - 4, sw(5) + 4)), card("Nehirlerden", "Tuna, Dinyeper, Dinyester..."));
      if (nm === "bottom") ov.push(flowArrows([[980, 700], [900, 1050], [560, 1200]], "#d8a0ff", X.span(f, sh.f0, sh.f0 + 8), f), layerTag("TUZLU · AĞIR", 1060, "#e8c8ff", X.span(f, sw(4) - 4, sw(4) + 4)), card("Akdeniz'den", "Boğaz'dan dibe kayar"));
      if (nm === "nomix") { R.line.scale.set(1, 1 + 0.6 * Math.abs(Math.sin(f / 6)), 1); ov.push(card("Neredeyse hiç karışmıyor", "iki katman ayrı kalır")); }
      { const lowF = nm === "oxygen" || nm === "worms";
        R.fish.forEach((fi, i) => { const a = f / 40 + i * 1.3; put(fi, KX - 2.4 + ((f / 50 + i * 0.9) % 4.8), (lowF ? 3.45 : 4.15 + 0.3 * (i % 3)) + 0.25 * Math.sin(a), -0.8, 0, 1.6); }); }
      if (nm === "oxygen" || nm === "worms") {
        if (nm === "oxygen") ov.push(layerTag("150 M", 1000, "#ffe27a", X.span(f, sw(3) - 4, sw(3) + 4)), o2(X.span(f, sw(6) - 4, sw(6) + 2), f > sw(6) + 10)); // "elli", "oksijen"
      }
      if (nm === "worms") {
        const crs = [];
        [...R.worms, ...R.microbes].forEach((m, i) => {
          const ph = ((f - sh.f0) / 50 + i * 0.25) % 1; const dip = Math.sin(ph * Math.PI); // inip geri döner
          put(m, KX - 1.8 + i * 1.2, 3.9 - 0.75 * dip, -0.85, 0, 2.2); m.rotation.z = i < 2 ? -0.8 * dip : 0;
          if (dip > 0.9) crs.push(i);
        });
        crs.forEach((i) => FX.push({ kind: "cross", pos: [KX - 1.8 + i * 1.2, 2.75, -0.7], size: 0.45 }));
        ov.push(card("Tahta kurtları, mikroplar", "oksijensiz suda yaşayamaz"));
      }
      if (nm === "layers" || nm === "oxygen") ov.push(card(nm === "oxygen" ? "150 m altı" : "Karadeniz kesiti", nm === "oxygen" ? "oksijen yok" : "üst: az tuzlu · alt: tuzlu"));
      overlay = all(...ov);
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      hookScene(E, f - (END - 1));
      if (f < LOOP) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [-1, 4.5, 6], look: [-1, 1.5, -12], fov: 50 }, { f: LOOP, pos: [2.0, 3.2, 8.0], look: [0, 1.7, -3.5], fov: 48 }], { creep: 0 });
        overlay = all(under(0.22), line("GEMİ MÜZESİ", 330, ACC, 140, X.span(f, sw(5) - 4, sw(5) + 4)));
      } else {
        cam = E.camAt(f, [{ f: LOOP, pos: [2.0, 3.2, 8.0], look: [0, 1.7, -3.5], fov: 48 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(under(0.22 + 0.08 * back), line("GEMİ MÜZESİ", 330, ACC, 140, 1 - back), line("ÇÜRÜMEDİ", 330, ACC, 150, back), line("2.400 YIL", 470, "#ffffff", 90, back));
      }
      light = f < LOOP ? UNDER : [UNDER, DEEP, back]; focusPt = [0, 0, -4];
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman ----------
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["']?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]);
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; } return s; };
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.86 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub, 30, k, w * 0.78, 700); const sw = g.measureText(sub).width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, 112 * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = `900 ${ts * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${ss * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => { // damga: büyükten oturur
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });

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
