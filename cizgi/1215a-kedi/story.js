// Yüksekten düşen kediler — PMDARWIN (Barış anlatıcı sesi). Kaynak: Whitney & Mehlhaff 1987, JAVMA.
// Görsel güvenlik: yara/kan yok; düşüş sembolik, kedi her sahnede sağlam.
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "low", "vets", "seven", "why", "right", "chute", "net"];
const INKC = "#101826", ACC = "#ffb43a", CARDBG = "rgba(14,22,36,.88)", SUBC = "#dce8ff";
const VX = 40; // veteriner kliniği
const FZ = -1.4; // düşen kedinin cepheden uzaklığı (z)
let R = {};

// kedi: gövde x ekseni boyunca (baş +x); bacaklar kalça pivotlu → spread ile paraşüt
function makeCat(E, col = "#e8913a", belly = "#fbe9d2") {
  const g = E.group(null, [0, -50, 0]), b = E.group(g, [0, 0, 0]), C = E.mat(col), W = E.mat(belly), D = E.mat("#1b1410"), P = E.mat("#f29aa0");
  E.sphere(0.12, C, [0, 0, 0], { parent: b, seg: 20, scale: [1.75, 0.95, 0.95] });
  E.sphere(0.1, W, [0.02, -0.04, 0], { parent: b, seg: 16, scale: [1.6, 0.7, 0.8] });
  const head = E.group(b, [0.23, 0.08, 0]);
  E.sphere(0.1, C, [0, 0, 0], { parent: head, seg: 20, scale: [1, 0.92, 1.05] });
  E.sphere(0.05, W, [0.07, -0.03, 0], { parent: head, seg: 12, scale: [0.8, 0.7, 1.1] });
  E.sphere(0.012, P, [0.115, -0.005, 0], { parent: head, seg: 8 });
  for (const s of [-1, 1]) {
    const ear = E.cone(0.04, 0.08, C, [0, 0, 0], { parent: head, seg: 8 }); ear.position.set(0.0, 0.07, s * 0.055); ear.rotation.set(s * 0.35, 0, -0.15);
    E.sphere(0.018, D, [0.085, 0.03, s * 0.04], { parent: head, seg: 10, scale: [0.6, 1.2, 1] });
    E.sphere(0.006, E.mat("#ffffff"), [0.095, 0.038, s * 0.036], { parent: head, seg: 6 });
  }
  const tail = E.group(b, [-0.2, 0.03, 0]); const tm = E.cyl(0.022, 0.016, 0.26, C, [0, 0, 0], { parent: tail, seg: 8 }); tm.rotation.z = 0; tail.rotation.z = 0.9;
  g.userData.legs = [];
  for (const [x, z] of [[0.13, 0.06], [0.13, -0.06], [-0.12, 0.06], [-0.12, -0.06]]) {
    const hip = E.group(b, [x, -0.05, z]); E.cyl(0.026, 0.022, 0.15, C, [0, -0.15, 0], { parent: hip, seg: 8 }); E.sphere(0.028, W, [0, -0.15, 0], { parent: hip, seg: 8, scale: [1.2, 0.7, 1] });
    hip.userData.fx = Math.sign(x); hip.userData.sz = Math.sign(z); g.userData.legs.push(hip);
  }
  g.userData.b = b; g.userData.tail = tail;
  return g;
}
// poz: roll (sırt üstü = π), spread 0..1 (bacaklar yana), tuck 0..1 (bacaklar gövde altında toplanır)
function catPose(c, roll = 0, spread = 0, tuck = 0, f = 0) {
  c.userData.b.rotation.set(roll, 0, 0);
  c.userData.legs.forEach((l) => { l.rotation.set(-l.userData.sz * (spread * 1.25 + 0.05), 0, l.userData.fx * (spread * 0.6 - tuck * 0.5)); });
  c.userData.tail.rotation.z = 0.9 - spread * 0.7 + 0.15 * Math.sin(f / 6);
}

function labelTex(E, txt, col) { return canvasTex(E, 512, 160, (g, w, h) => { g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 10; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 30); g.fill(); g.stroke(); g.font = FONT(900, 92); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.lineWidth = 12; g.strokeText(txt, w / 2, h / 2 + 4); g.fillText(txt, w / 2, h / 2 + 4); }); }

// yaralanma grafiği (sembolik): 2..12+ kat; 7'ye kadar artar, sonra azalır
const CH = [0.25, 0.38, 0.52, 0.66, 0.8, 0.92, 0.74, 0.58, 0.46, 0.38, 0.32];
function drawChart(g, w, h, p, hl) {
  g.fillStyle = "#f8f6ef"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a3446"; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.font = FONT(900, 60); g.fillStyle = "#2a3446"; g.textAlign = "center"; g.fillText("YARALANMA", w / 2, 82);
  const x0 = 90, y0 = h - 110, bw = (w - 150) / CH.length;
  g.lineWidth = 6; g.beginPath(); g.moveTo(x0, 120); g.lineTo(x0, y0); g.lineTo(w - 50, y0); g.stroke();
  CH.forEach((v, i) => { const q = Math.max(0, Math.min(1, p * CH.length - i)); const bh = v * (y0 - 150) * q; g.fillStyle = i < 6 ? "#e8604a" : (hl ? "#3ab06a" : "#7ab0e0");
    g.fillRect(x0 + 12 + i * bw, y0 - bh, bw - 18, bh); g.fillStyle = "#2a3446"; g.font = FONT(900, 34); g.fillText(i === CH.length - 1 ? "12+" : String(i + 2), x0 + 3 + i * bw + bw / 2, y0 + 44); });
  g.font = FONT(800, 36); g.fillText("KAT", w / 2, y0 + 92);
  if (hl) { const x = x0 + 12 + 5.5 * bw + bw / 2 - 9; g.strokeStyle = "#1f8a4a"; g.setLineDash([16, 12]); g.lineWidth = 8; g.beginPath(); g.moveTo(x, 130); g.lineTo(x, y0); g.stroke(); g.setLineDash([]); }
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.stone("#9a9a96"), 600, 0.3, [0, -0.02, 0]);
  S.building(0, -6, { w: 12, d: 6, floors: 8, fh: 3.2, wall: "#e9d6b0", roof: "#b8503a", shutter: "#3f6a8a", cols: 4, flatRoof: true });
  S.building(-13, -8, { w: 10, d: 6, floors: 6, wall: "#c9a48a", flatRoof: true, cols: 3 });
  S.building(13, -8, { w: 10, d: 6, floors: 7, wall: "#b8c4c8", flatRoof: true, cols: 3 });
  for (let i = 0; i < 5; i++) S.tree(-7 + i * 3.5, 2.5 + (i % 2), { s: 1.0 });
  S.clouds({ n: 7, y: 45 });
  // 7. kat penceresi + tel (son sahne)
  R.win = E.group(null, [-1.6, 0, -2.9]);
  E.box(1.5, 1.4, 0.1, E.mat("#2a3446"), [0, 18.6, 0], { parent: R.win });
  E.box(1.36, 1.26, 0.05, E.mat("#6a8aa8"), [0, 18.67, 0.04], { parent: R.win });
  E.box(1.7, 0.12, 0.45, E.mat("#f4efe4"), [0, 18.52, 0.15], { parent: R.win });
  R.net = E.group(R.win, [0, 0, 0.36]);
  for (let i = 0; i <= 10; i++) { E.cyl(0.006, 0.006, 1.36, E.mat("#d8dde4"), [-0.68 + i * 0.136, 18.64, 0], { parent: R.net, seg: 4 }); }
  for (let j = 0; j <= 10; j++) { const c = E.cyl(0.006, 0.006, 1.36, E.mat("#d8dde4"), [0, 18.64 + j * 0.136, 0], { parent: R.net, seg: 4, center: true }); c.rotation.z = Math.PI / 2; }
  E.box(1.46, 0.04, 0.04, E.mat("#9aa4b0"), [0, 19.98, 0], { parent: R.net }); E.box(1.46, 0.04, 0.04, E.mat("#9aa4b0"), [0, 18.62, 0], { parent: R.net });
  // 3D etiketler
  R.lab7 = E.label(labelTex(E, "7. KAT", "#e8604a"), 2.4, 0.75, [0, -50, 0], { lit: false });
  R.lab2 = E.label(labelTex(E, "2. KAT", "#3a7ac0"), 2.4, 0.75, [0, -50, 0], { lit: false });
  // klinik
  S.room({ x: VX, w: 9, d: 7, h: 3.4, wall: T.tiles("#eef4f4", "#d6e6e6", 6), floor: T.tiles("#dfe6ea", "#c8d2d8", 6), door: false, window: false });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [VX, -0.03, 0]);
  E.box(1.6, 0.9, 0.8, E.mat("#c8d2dc", { map: T.metal("#c8d2dc") }), [VX, 0, -1.2]);
  E.box(1.66, 0.06, 0.86, E.mat("#8a9aa8"), [VX, 0.9, -1.2]);
  R.chartTex = canvasTex(E, 1024, 768, (g, w, h) => drawChart(g, w, h, 0, false)); R.chartP = -1;
  E.label(R.chartTex, 2.0, 1.5, [VX + 2.4, 1.85, -3.4], { lit: false });
  E.box(2.1, 0.08, 0.1, E.mat("#5a4a3a"), [VX + 2.4, 1.06, -3.38]);
  for (let i = 0; i < 5; i++) E.box(1.0, 0.08, 0.5, E.mat("#b88a5a"), [VX - 3.2 + i * 1.1, 0.5, -3.0]);
  // kediler
  R.cat = makeCat(E); R.cat2 = makeCat(E, "#5a5a62", "#e8e8ea");
  R.cats = []; const cols = [["#e8913a", "#fbe9d2"], ["#3a3236", "#f4f0ec"], ["#c8c0b0", "#ffffff"], ["#a86a3a", "#f0d8b8"], ["#7a7a82", "#e8e8ea"], ["#f0e4d0", "#ffffff"]];
  for (let i = 0; i < 6; i++) R.cats.push(makeCat(E, ...cols[i]));
  E.actor("vet", { skin: "#e9c3a0", shirt: "#ffffff", jacket: "#f4f8fa", pants: "#3a5a7a", hair: "bun", hairCol: "#4a2a18", glasses: true, seed: 211 });
  E.actor("sahip", { skin: "#c98f66", shirt: "#3a8a6a", pants: "#3a3a4a", hair: "short", hairCol: "#1a1a1a", seed: 212 });
}

function reset() { hide(R.cat, R.cat2, R.lab7, R.lab2, ...R.cats); }
function catAt(c, x, y, z, yaw, s, roll, spread, tuck, f) { put(c, x, y, z, yaw, s); catPose(c, roll, spread, tuck, f); }
function chart(p, hl) { const k = Math.round(p * 60) + (hl ? 1000 : 0); if (k === R.chartP) return; R.chartP = k; const t = R.chartTex; drawChart(t.userData.c.getContext("2d"), 1024, 768, p, hl); t.needsUpdate = true; }

// kanca: kedi 7. kat hizasından düşüyor, kamera onunla iniyor (lf < 0 → biraz daha yukarıda)
const HY = 19.6;
const hookY = (lf) => HY - lf * 0.035;
const hookCam = (lf) => { const y = hookY(lf); return { pos: [1.85, y + 0.55, FZ + 2.1], look: [1.0, y - 0.15, FZ], fov: 46 }; };
function hookScene(E, lf) { const y = hookY(lf); catAt(R.cat, 1.0, y, FZ, 0.6, 1, 0.35 + 0.3 * Math.sin(lf / 9), 0.45, 0, lf); R.cat.rotation.z = -0.35; }
const wind = (a, f) => (g, w, h) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a * 0.5; g.strokeStyle = "#ffffff"; g.lineWidth = 5 * w / 1080; for (let i = 0; i < 9; i++) { const x = ((i * 137) % 1000 + 40) * w / 1080, y = ((((i * 311 - f * 40) % 1600) + 1600) % 1600 + 200) * h / 1920; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 140 * h / 1920); g.stroke(); } g.restore(); };
const counter = (n, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.font = FONT(900, 170 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 20 * k; g.strokeStyle = INKC; const t = String(n); g.strokeText(t, w / 2, 560 * k); g.fillStyle = ACC; g.fillText(t, w / 2, 560 * k); g.font = FONT(900, 70 * k); g.lineWidth = 14 * k; g.strokeText("KEDİ", w / 2, 680 * k); g.fillStyle = "#fff"; g.fillText("KEDİ", w / 2, 680 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset(); R.net.visible = true; R.net.scale.y = 1; R.net.position.y = 0;

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = hookCam(f); cam = E.camAt(f, [{ f: 0, ...cam }, { f: 1, ...cam }], { creep: 0 });
      focusPt = [1.0, hookY(f), FZ];
      overlay = all(hookQ("7. KATTAN DÜŞEN KEDİ", "NEDEN DAHA AZ YARALANIR?"), wind(1, f));
      break;
    }
    case "low": {
      // geniş plan: 7. kattan ve 2. kattan düşen iki kedi (çizgi film ölçeği)
      const t = X.span(f, sh.f0, sh.f1);
      catAt(R.cat, -2.2, 19.8 - t * 3.5, FZ, 0.5, 5, 0.3 * Math.sin(f / 8), 0.3, 0, f);
      catAt(R.cat2, 2.4, 5.6 - t * 1.2, FZ, -0.5, 5, 0.2 * Math.sin(f / 7), 0.0, 0.3, f);
      put(R.lab7, 1.3, 19.8 - t * 3.5, FZ + 0.3, 0, 1.6); put(R.lab2, -1.1, 5.8 - t * 1.2, FZ + 0.3, 0, 1.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 15.8, 21], look: [0, 15.6, -2], fov: 58 }, { f: sh.f1, pos: [0, 15.3, 20], look: [0, 15.1, -2], fov: 58 }]);
      focusPt = [0, 12, -2];
      overlay = all(line("ALÇAKTAN DÜŞENDEN", 330, "#ffffff", 100), line("DAHA AZ YARA?", 445, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "vets": {
      // 7.3–18.8 sn: sesin 8 sn sessizliği alt vuruşlarla doldurulur
      const B1 = sh.f0 + 115, B2 = sh.f0 + 230;
      if (f < B1) {
        catAt(R.cat, VX + 0.1, 0.96, -1.2, -0.3, 1, 0, 0, 0.5, f);
        A.push({ id: "vet", pos: [VX - 0.75, 0, -1.4], st: st(211, { face: "think", arms: "holdR", prop: { kind: "paper" }, look: 0.6 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 0.3, 1.65, 2.2], look: [VX - 0.2, 1.3, -1.3], fov: 48 }, { f: B1, pos: [VX + 0.2, 1.55, 1.7], look: [VX - 0.2, 1.25, -1.3], fov: 48 }]);
        focusPt = [VX - 0.2, 1.2, -1.3];
        overlay = all(line("VETERİNERLER", 330, "#ffffff", 120), counter(Math.round(132 * X.smooth(X.span(f, sw(3), sw(6)))), X.span(f, sw(2), sw(3))));
      } else if (f < B2) {
        R.cats.forEach((c, i) => catAt(c, VX - 3.2 + i * 1.1, 0.68, -2.95, -0.4 + 0.15 * Math.sin(i), 1.1, 0, 0, 0.5, f + i * 7));
        cam = E.camAt(f, [{ f: B1, pos: [VX - 2.8, 1.45, 0.4], look: [VX - 2.5, 0.75, -3.0], fov: 46 }, { f: B2, pos: [VX + 1.4, 1.45, 0.4], look: [VX + 1.7, 0.75, -3.0], fov: 46 }], { creep: 0 });
        focusPt = [VX, 0.75, -3];
        overlay = all(line("132 KEDİ", 330, ACC, 140), line("TEK TEK İNCELENDİ", 455, "#ffffff", 90));
      } else {
        chart(X.span(f, B2 + 5, sh.f1 - 10), false);
        A.push({ id: "vet", pos: [VX + 1.0, 0, -2.7], st: st(211, { face: "think", arms: "chin", look: 0.7 }) });
        cam = E.camAt(f, [{ f: B2, pos: [VX + 1.9, 1.7, 0.8], look: [VX + 2.1, 1.7, -3.4], fov: 48 }, { f: sh.f1, pos: [VX + 2.1, 1.75, 0.3], look: [VX + 2.3, 1.75, -3.4], fov: 48 }]);
        focusPt = [VX + 2.3, 1.8, -3.4];
        overlay = all(line("KAÇ KATTAN?", 330, "#ffffff", 120), line("NE KADAR YARA?", 450, ACC, 100));
      }
      break;
    }
    case "seven": {
      chart(1, f > sw(4) - 4);
      A.push({ id: "vet", pos: [VX + 1.0, 0, -2.7], st: st(211, { face: f > sw(4) ? "wow" : "talk", arms: "point", talk: E.talk(f), look: 0.7 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 2.1, 1.75, 0.3], look: [VX + 2.3, 1.75, -3.4], fov: 48 }, { f: sh.f1, pos: [VX + 2.4, 1.85, -0.6], look: [VX + 2.4, 1.85, -3.4], fov: 46 }]);
      focusPt = [VX + 2.4, 1.85, -3.4];
      overlay = all(line("7 KATTAN SONRA", 330, "#ffffff", 120), line("YARALANMA AZALIYOR", 450, "#5ad08a", 100, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "why": {
      catAt(R.cat, VX + 0.1, 0.96, -1.2, -0.5, 1, 0, 0, 0.5, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 0.7, 1.15, -0.1], look: [VX + 0.25, 1.08, -1.2], fov: 44 }, { f: sh.f1, pos: [VX + 0.6, 1.13, -0.3], look: [VX + 0.25, 1.08, -1.2], fov: 44 }]);
      focusPt = [VX + 0.25, 1.08, -1.2];
      overlay = all(line("SEBEBİ ŞU", 330, ACC, 150));
      break;
    }
    case "right": {
      // sırt üstü başlar, havada döner, ayakları aşağı gelir
      const t = X.span(f, sw(0), sw(6) + 6), y = 15 - (f - sh.f0) * 0.03;
      catAt(R.cat, 0, y, FZ, 0.2, 1, Math.PI * (1 - X.smooth(t)), 0, 0.6 * (1 - t), f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, y + 0.1, FZ + 1.6], look: [0, y, FZ], fov: 46 }, { f: sh.f0 + 1, pos: [0.15, y + 0.1, FZ + 1.6], look: [0, y, FZ], fov: 46 }], { creep: 0 });
      focusPt = [0, y, FZ];
      FX.push({ kind: "lines", pos: [0.0, y + 0.45, FZ - 0.1], size: 0.6, t: f / 30 });
      overlay = all(line("1 · HAVADA DÖNER", 330, ACC, 110), stampTxt("AYAKLAR AŞAĞI", 1100, "#2a7ae0", 80, X.span(f, sw(4), sw(4) + 8), 0.06));
      break;
    }
    case "chute": {
      const relax = X.span(f, sw(3) - 2, sw(3) + 10), spread = X.smooth(X.span(f, sw(5) - 4, sw(8)));
      const y = 12 - (f - sh.f0) * (0.035 - 0.012 * spread);
      catAt(R.cat, 0, y, FZ, 0.0, 1, 0, Math.max(0.15 * relax, spread), 0, f);
      const cpos = [1.45, y + 0.75, FZ + 0.35];
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.8, y + 0.1, FZ + 1.4], look: [0, y, FZ], fov: 46 }, { f: sh.f0 + 1, pos: [0.8, y + 0.1, FZ + 1.4], look: [0, y, FZ], fov: 46 }], { creep: 0 });
      if (f > sw(5)) cam = E.camAt(f, [{ f: 0, pos: cpos, look: [0, y + 0.05, FZ], fov: 48 }, { f: 1, pos: cpos, look: [0, y + 0.05, FZ], fov: 48 }], { creep: 0 });
      focusPt = [0, y, FZ];
      FX.push({ kind: "lines", pos: [0.0, y + 0.5, FZ - 0.1], size: 0.6, t: f / 30 });
      overlay = all(line("2 · SON HIZDA GEVŞER", 330, "#ffffff", 100), line("PARAŞÜT GİBİ AÇILIR", 450, ACC, 110, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "net": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        catAt(R.cat2, -1.75, 18.83, -2.85, 0.3, 1, 0, 0, 0.5, f);
        const tn = X.span(f, sh.f0, sw(4));
        R.net.visible = tn > 0.02; R.net.scale.y = Math.max(0.01, X.smooth(tn));
        R.net.position.y = 19.98 * (1 - R.net.scale.y);
        cam = E.camAt(f, [{ f: sh.f0, pos: [-0.9, 19.3, -0.6], look: [-1.6, 19.0, -2.9], fov: 46 }, { f: LOOP, pos: [-1.1, 19.35, -1.0], look: [-1.6, 19.1, -2.9], fov: 46 }]);
        focusPt = [-1.6, 19.1, -2.9];
        overlay = all(line("AMA YİNE DE", 330, "#ffffff", 110), line("PENCERELERE TEL TAKIN", 450, "#5ad08a", 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        hookScene(E, f - (END - 1));
        const hc = hookCam(f - (END - 1)), p0 = [-1.1, 19.35, -1.0], l0 = [-1.6, 19.1, -2.9];
        const pos = p0.map((v, i) => v + (hc.pos[i] - v) * back), look = l0.map((v, i) => v + (hc.look[i] - v) * back);
        cam = E.camAt(f, [{ f: 0, pos, look, fov: 46 }, { f: 1, pos, look, fov: 46 }], { creep: 0 });
        focusPt = [1.0, hookY(f - (END - 1)), FZ];
        overlay = all(hookQ("7. KATTAN DÜŞEN KEDİ", "NEDEN DAHA AZ YARALANIR?", back), wind(back, f - (END - 1)));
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
