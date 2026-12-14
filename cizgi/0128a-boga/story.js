// Boğa Gerçekten Kırmızıya mı Saldırır? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Scientific American, MythBusters deneyi.
// PLAN:
// hook — arena: kırmızı pelerine doğru hücum eden boğa, pelerini tutan gösterici; "BOĞA KIRMIZIYA / MI SALDIRIR?"
// no — boğa durur; büyük "EFSANE!" damgası
// see — boğanın gözünden: dürbün maskesi, renk solar (kırmızı pelerin soluk gri-kahve); "KIRMIZIYI AYIRT EDEMEZ"
// cape — pelerin yakın planı sallanır, boğa burnundan solur, "HAREKET!"
// exp — deney: mavi, sonra beyaz pelerin sallanır, boğa aynı öfkeyle hücum eder; "MAVİ ✓ · BEYAZ ✓ · AYNI ÖFKE"
// crowd — tribünler: seyirciler coşar; "KIRMIZI SEYİRCİLER İÇİN"; sessiz arada kalabalık yakın + kart
// you — gösterici düşünür; "SEN DE RENGE SALDIRDIĞINI MI SANIYORDUN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "no", "see", "cape", "exp", "crowd", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const CP = [0.15, 0, -3]; // pelerin merkezi (taban)
let R = {};

function bull(E) {
  const g = E.group(null, [0, -50, 0]); const B = E.mat("#3a2a22"), H = E.mat("#f2ead8");
  E.sphere(1, B, [0, 1.15, 0], { parent: g, scale: [1.15, 0.62, 0.55], seg: 22 });
  E.sphere(0.48, B, [0.75, 1.35, 0], { parent: g, scale: [1, 0.95, 0.95], seg: 18 });
  const head = E.group(g, [1.2, 1.15, 0]);
  E.sphere(0.32, B, [0.12, 0, 0], { parent: head, scale: [1.2, 0.9, 0.85], seg: 18 });
  E.sphere(0.16, E.mat("#5a4038"), [0.46, -0.08, 0], { parent: head, scale: [0.7, 0.8, 1.1], seg: 12 });
  for (const z of [0.16, -0.16]) { E.sphere(0.05, E.mat("#ffffff"), [0.32, 0.1, z * 1.3], { parent: head, seg: 8 }); E.sphere(0.028, E.mat("#0a0a0a"), [0.36, 0.1, z * 1.38], { parent: head, seg: 6 }); }
  for (const s of [1, -1]) { const hn = E.cone(0.06, 0.42, H, [0, 0, 0], { parent: head, seg: 10 }); hn.position.set(0.05, 0.22, s * 0.24); hn.rotation.set(s * -1.0, 0, -0.35); }
  const legs = []; for (const [x, z] of [[0.7, 0.28], [0.7, -0.28], [-0.7, 0.28], [-0.7, -0.28]]) { const l = E.group(g, [x, 0.95, z]); E.cyl(0.1, 0.08, 0.95, B, [0, -0.95, 0], { parent: l, seg: 10 }); E.cyl(0.09, 0.09, 0.08, E.mat("#1a1414"), [0, -0.95, 0], { parent: l, seg: 10 }); legs.push(l); }
  const tail = E.cyl(0.025, 0.02, 0.7, B, [-1.15, 0.85, 0], { parent: g, seg: 6 }); tail.rotation.z = -0.3;
  g.userData = { legs, head }; return g;
}
function bPose(o, run, ph, headDown = 0) { const u = o.userData; u.legs.forEach((l, i) => (l.rotation.z = run * 0.5 * Math.sin(ph + [0, Math.PI, Math.PI, 0][i]))); u.head.rotation.z = -0.45 * headDown; u.head.position.y = 1.15 - 0.15 * headDown; }
function capeMk(E) { const g = E.group(null, [0, -50, 0]); const strips = []; for (let i = 0; i < 7; i++) { const s = E.box(0.16, 0.95, 0.02, E.mat("#d8202a"), [0, 0, 0], { parent: g, center: true }); strips.push(s); } g.userData = { strips }; return g; }
// pelerin: x, y(üst kenar), z, renk, dalga
function capeAt(c, x, y, z, col, t, amp = 1) { put(c, x, y, z, 0, 1); c.userData.strips.forEach((s, i) => { const u = i / 6; s.position.set(-0.5 + i * 0.15, -0.48 - 0.06 * Math.sin(t / 3 + u * 4) * amp, 0.12 * Math.sin(t / 3 + u * 3) * amp * u); s.rotation.y = 0.5 * Math.cos(t / 3 + u * 3) * amp * u; s.material = c.userData.mats[col]; }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#d9b47a"), 600, 0.25, [0, -0.02, 0]);
  const RW = 13;
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; const b = E.box(1.75, 1.4, 0.3, E.mat(i % 2 ? "#e8b84a" : "#f4eee0"), [Math.cos(a) * RW, 0, Math.sin(a) * RW]); b.rotation.y = -a + Math.PI / 2; }
  R.crowd = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, rr = RW + 1.5 + r * 1.3; const st = E.box(1.5, 0.6, 1.3, E.mat("#b8a890"), [Math.cos(a) * rr, 1.0 + r * 0.6, Math.sin(a) * rr]); st.rotation.y = -a + Math.PI / 2;
    if (hsh(i, r) < 0.8) { const p = E.sphere(0.28, E.mat(["#e84a4a", "#4a8ae8", "#f4d04a", "#6ac46a", "#f4f4f4", "#c46ad0"][(i + r) % 6]), [Math.cos(a) * rr, 1.9 + r * 0.6, Math.sin(a) * rr], { seg: 10 }); R.crowd.push([p, 1.9 + r * 0.6, i * 1.7 + r]); } }
  S.clouds({ n: 5, y: 35, z: -120 });
  R.bull = bull(E);
  R.cape = capeMk(E); R.cape.userData.mats = { red: E.mat("#d8202a"), blue: E.mat("#2a5ad8"), white: E.mat("#f6f6f0"), dull: E.mat("#8a8272") };
  R.cape2 = capeMk(E); R.cape2.userData.mats = R.cape.userData.mats;
  E.actor("gosterici", { skin: "#e0b08a", shirt: "#f0d060", pants: "#2a2a4a", jacket: "#2a2a4a", hair: "short", hairCol: "#1a1410", seed: 1281 });
}

function reset() { hide(R.cape2); }
const HOOK_CAM = { pos: [-0.3, 1.6, 4.4], look: [-0.3, 1.15, -3], fov: 50 };
const hookOv = (a = 1) => all(line("BOĞA KIRMIZIYA", 300, "#ffffff", 100, a), line("MI SALDIRIR?", 415, "#ff5a4a", 124, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const we = (n) => Math.round(E.words[n].e * E.fps);
  let cam, light = { ...X.LIGHTS.day, el: 40, az: -50 }, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, grade = null;
  reset();
  R.crowd.forEach(([p, y, s]) => (p.position.y = y + 0.12 * Math.max(0, Math.sin(f / 4 + s))));
  const man = (stz, o = {}) => A.push({ id: "gosterici", pos: [CP[0] + 0.75, 0, CP[2] - 0.15], st: stz(1281, { face: "determined", arms: "point", ...o }) });
  const hookScene = (t, stz) => {
    const x = -1.55 + 0.008 * Math.max(0, t);
    put(R.bull, x, 0, CP[2] + 0.1, 0, 0.85); bPose(R.bull, 1, t / 3, 1);
    FX.push({ kind: "dust", t: pm(t / 12), pos: [x - 1.0, 0.25, CP[2] + 0.4], size: 1.2 }, { kind: "anger", pos: [x + 1.2, 1.7, CP[2] + 0.1], size: 0.4 });
    capeAt(R.cape, CP[0], 1.55, CP[2], "red", t, 1);
    man(stz, { face: "scared", arms: "point" });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [-0.25, 1.5, 3.6], look: [-0.25, 1.15, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1, -3];
      overlay = hookOv();
      break;
    }
    case "no": {
      put(R.bull, -1.0, 0, CP[2] + 0.1, 0, 0.85); bPose(R.bull, 0, 0, 0.3);
      capeAt(R.cape, CP[0], 1.55, CP[2], "red", f, 0.4); man(st, { face: "wow", arms: "hang" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.25, 1.5, 3.4], look: [-0.25, 1.15, -3], fov: 50 }, { f: sh.f1, pos: [-0.25, 1.5, 3.0], look: [-0.25, 1.15, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1, -3]; flash = 0.5 * (1 - X.span(f, sh.f0, sh.f0 + 6));
      overlay = all(hookOv(1 - X.span(f, sh.f0, sh.f0 + 4)), stampTxt("EFSANE!", 400, "#c0302a", 150, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.1));
      break;
    }
    case "see": {
      const S = sw(5) - 3; // "o rengi soluk"
      const dull = X.span(f, S, S + 14);
      put(R.bull, -2.6, 0, CP[2] + 1.6, -0.5, 0.85); bPose(R.bull, 0, 0, 0.2);
      capeAt(R.cape, CP[0], 1.55, CP[2], dull > 0.5 ? "dull" : "red", f, 0.5); man(st, { face: "neutral", arms: "point" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.3, 1.45, 0.2], look: [0.3, 1.2, -3], fov: 46 }, { f: sh.f1, pos: [-1.1, 1.45, -0.4], look: [0.3, 1.2, -3], fov: 46 }]);
      focusPt = [CP[0], 1.1, CP[2]];
      grade = { uSat: 1.12 - 0.95 * dull };
      overlay = all(scope(1), line("BOĞANIN GÖZÜNDEN", 300, "#ffffff", 96), line(dull > 0.3 ? "SOLUK BİR TON!" : "KIRMIZIYI AYIRT EDEMEZ", 420, ACC, 88, 1), card("KIRMIZI ≠ KIRMIZI", "Boğa bu rengi soluk görür", X.span(f, S + 10, S + 18)));
      break;
    }
    case "cape": {
      put(R.bull, -1.6, 0, CP[2] + 0.2, 0, 0.85); bPose(R.bull, 0.15, f / 4, 0.8 + 0.2 * Math.sin(f / 5));
      FX.push({ kind: "puff", t: pm(f / 14), pos: [-0.35, 1.05, CP[2] + 0.25], size: 0.45 });
      capeAt(R.cape, CP[0], 1.55, CP[2], "red", f * 2.2, 1.6); man(st, { face: "determined", arms: "point" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.6, 1.3, 0.2], look: [-0.3, 1.15, -3], fov: 50 }, { f: sh.f1, pos: [-0.6, 1.3, -0.3], look: [-0.3, 1.15, -3], fov: 50 }]);
      focusPt = [-0.5, 1.1, -3];
      overlay = all(line("ONU KIZDIRAN:", 300, "#ffffff", 100), line("HAREKET!", 420, "#ff5a4a", 140, X.back(X.span(f, sw(2) - 3, sw(2) + 7))));
      break;
    }
    case "exp": {
      const Bl = sw(4) - 3, Wh = sw(7) - 3, Ch = sw(10) - 3; // mavi, beyaz, aynı öfkeyle
      const col = f < Wh ? "blue" : "white";
      const x = -2.2 + 1.3 * X.smooth(X.span(f, Ch - 10, sh.f1));
      put(R.bull, x, 0, CP[2] + 0.1, 0, 0.85); bPose(R.bull, f > Ch - 10 ? 1 : 0.2, f / 3, f > Ch - 10 ? 1 : 0.6);
      if (f > Ch - 10) FX.push({ kind: "dust", t: pm(f / 10), pos: [x - 1.0, 0.25, CP[2] + 0.4], size: 1.1 }, { kind: "anger", pos: [x + 1.2, 1.75, CP[2] + 0.1], size: 0.4 });
      capeAt(R.cape, CP[0], 1.55, CP[2], col, f * 2, f >= Bl ? 1.4 : 0.3); man(st, { face: "nervous", arms: "point" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.5, 1.55, 4.2], look: [-0.5, 1.1, -3], fov: 50 }, { f: sh.f1, pos: [-0.4, 1.5, 3.6], look: [-0.4, 1.1, -3], fov: 50 }]);
      focusPt = [-0.5, 1, -3];
      overlay = all(line("DENEYLERDE", 300, "#ffffff", 110), bullets(["MAVİ PELERİN  ✓", "BEYAZ PELERİN  ✓", "AYNI ÖFKEYLE SALDIRDI"], 1360, [X.span(f, Bl, Bl + 7), X.span(f, Wh, Wh + 7), X.span(f, Ch, Ch + 7)], "#ffffff", "rgba(14,20,30,.88)", 52));
      break;
    }
    case "crowd": {
      const Q = we(39) + 8;
      put(R.bull, -2.4, 0, -4, 0.3, 0.85); bPose(R.bull, 0, 0, 0.3);
      capeAt(R.cape, CP[0], 1.55, CP[2], "red", f * 1.5, 1); man(st, { face: "happy", arms: "cheer" });
      if (f < Q) cam = E.camAt(f, [{ f: sh.f0, pos: [0, 4.5, 8.0], look: [0, 1.5, -4], fov: 50 }, { f: Q, pos: [0, 4.0, 6.5], look: [0, 1.5, -4], fov: 50 }]);
      else { cam = E.camAt(f, [{ f: Q, pos: [3.0, 2.6, -1.0], look: [8, 3.0, -12], fov: 50 }, { f: sh.f1, pos: [3.4, 2.6, -1.6], look: [8, 3.0, -12], fov: 50 }]); FX.push({ kind: "burst", t: pm(f / 16), pos: [7, 4.2, -11], size: 2.0 }, { kind: "hearts", t: pm(f / 20), pos: [5.6, 3.6, -9], size: 1.4 }); }
      focusPt = [0, 1.5, -4];
      overlay = all(line("KIRMIZI PELERİN", 300, "#ffffff", 100), line("SEYİRCİLER İÇİN", 420, ACC, 108, X.span(f, sw(3) - 3, sw(3) + 5)), f >= Q ? card("KIRMIZI = GÖSTERİ", "Heyecanı seyirci hisseder, boğa değil", X.span(f, Q, Q + 8)) : null);
      break;
    }
    case "you": {
      put(R.bull, -1.8, 0, CP[2] - 0.6, 0.4, 0.85); bPose(R.bull, 0, 0, 0.1);
      capeAt(R.cape, CP[0] + 0.25, 1.55, CP[2] - 0.6, "red", f, 0.3);
      A.push({ id: "gosterici", pos: [0.55, 0, CP[2] + 0.6], st: st(1281, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [0.95, 2.4, CP[2] + 0.6], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.75, 1.6], look: [0.2, 1.6, -3], fov: 50 }, { f: sh.f1, pos: [0.2, 1.75, 1.3], look: [0.2, 1.6, -3], fov: 50 }]);
      focusPt = [0.55, 1.7, CP[2] + 0.6];
      overlay = all(line("SEN DE RENGE", 300, "#ffffff", 110), line("SALDIRDIĞINI MI SANIYORDUN?", 410, ACC, 78, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.bull, -1.8, 0, CP[2] - 0.6, 0.4, 0.85); bPose(R.bull, 0, 0, 0.1);
        capeAt(R.cape, CP[0] + 0.25, 1.55, CP[2] - 0.6, "red", f, 0.3);
        A.push({ id: "gosterici", pos: [0.55, 0, CP[2] + 0.6], st: st(1281, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.75, 1.3], look: [0.2, 1.6, -3], fov: 50 }, { f: LOOP, pos: [0.1, 1.6, 2.6], look: [0.1, 1.3, -3], fov: 50 }]);
        focusPt = [0.55, 1.7, CP[2] + 0.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 420));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -3];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return { ...fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y), grade: grade || { uSat: light.sat } };
}
// dürbün/göz maskesi
const scope = (a) => (g, w, h) => { g.save(); g.globalAlpha = 0.82 * a; g.fillStyle = "#0a0a12"; g.beginPath(); g.rect(0, 0, w, h); g.ellipse(w / 2, h * 0.48, w * 0.47, h * 0.3, 0, 0, 7); g.fill("evenodd"); g.restore(); };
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
