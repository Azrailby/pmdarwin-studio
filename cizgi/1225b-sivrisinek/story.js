// Sivrisinek neden hep seni seçer — PMDARWIN (Barış anlatıcı sesi). Kaynak: De Obaldia ve ark. 2022, Cell.
// Kan / ısırık izi çizilmez; ısırık yalnız ünlem ve kaşınma ile.
export const meta = { fps: 30 };
const BEGEN_KELIME = 17, CTA_Y = 0.068;

const NAMES = ["hook", "luck", "find", "study", "magnet", "years", "future"];
const INKC = "#14121c", ACC = "#ff7a4a", CARDBG = "rgba(20,18,28,.88)", SUBC = "#f0ecf8";
const KX = 0;    // oda
const LX = 40;   // laboratuvar
let R = {};

function makeMosq(E) {
  const g = E.group(null, [0, -50, 0]), b = E.mat("#3a3230"), l = E.mat("#5a4a40");
  E.sphere(0.03, b, [-0.04, 0, 0], { parent: g, seg: 10, scale: [2.2, 0.8, 0.8] });
  E.sphere(0.022, b, [0.03, 0.005, 0], { parent: g, seg: 10 });
  E.sphere(0.016, b, [0.06, 0.01, 0], { parent: g, seg: 8 });
  for (const s of [-1, 1]) E.sphere(0.008, E.mat("#e04a4a"), [0.07, 0.016, s * 0.01], { parent: g, seg: 6 });
  const pr = E.cyl(0.002, 0.002, 0.06, l, [0.095, 0.0, 0], { parent: g, seg: 4, center: true }); pr.rotation.z = Math.PI / 2 + 0.4;
  g.userData.wings = [];
  for (const s of [-1, 1]) { const w = E.group(g, [0.0, 0.02, s * 0.01]); const m = E.sphere(0.04, E.mat("#d8e8ff", { transparent: true, opacity: 0.45 }), [-0.02, 0, s * 0.03], { parent: w, seg: 10, scale: [1.4, 0.12, 0.6] }); m.userData.noink = true; g.userData.wings.push(w); }
  for (let i = 0; i < 6; i++) { const lg = E.cyl(0.0018, 0.0018, 0.09, l, [0.01 - (i % 3) * 0.02, -0.03, (i < 3 ? 1 : -1) * 0.02], { parent: g, seg: 4, center: true }); lg.rotation.x = (i < 3 ? 1 : -1) * 0.6; }
  return g;
}
function makeMagnet(E) {
  const g = E.group(null, [0, -50, 0]);
  const arc = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.22, 0.07, 10, 30, Math.PI), E.mat("#d83a3a")); E.add(arc, g);
  for (const s of [-1, 1]) { E.box(0.14, 0.18, 0.14, E.mat("#d83a3a"), [s * 0.22, -0.18, 0], { parent: g }); E.box(0.145, 0.08, 0.145, E.mat("#d8dce4"), [s * 0.22, -0.26, 0], { parent: g }); }
  g.rotation.z = Math.PI; return g;
}
function skinTex(E) { return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#f0b898"; c.fillRect(0, 0, w, h); let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); c.strokeStyle = "rgba(180,110,90,.35)"; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 * (r() - 0.5), y + 20 * (r() - 0.5)); c.stroke(); } c.fillStyle = "rgba(160,90,70,.4)"; for (let i = 0; i < 120; i++) { c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 2, 0, 7); c.fill(); } }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 3.2, wall: T.wallpaper("#2a3a5a", "#304468", "dots"), floor: T.planks("#7a5a3a") });
  E.ground(T.planks("#7a5a3a"), 20, 0.25, [KX, -0.01, 0]);
  const sofa = E.mat("#8a4a5a"); E.box(2.4, 0.45, 0.9, sofa, [KX, 0, -2.2]); E.box(2.4, 0.6, 0.25, sofa, [KX, 0.45, -2.55]); E.box(0.25, 0.65, 0.9, sofa, [KX - 1.2, 0, -2.2]); E.box(0.25, 0.65, 0.9, sofa, [KX + 1.2, 0, -2.2]);
  S.hangLamp(KX, 3.0, -1.2, {}); S.frame(KX - 1.6, 2.1, -2.95, { w: 0.8, h: 0.6, kind: "landscape" });
  R.mosq = []; for (let i = 0; i < 8; i++) R.mosq.push(makeMosq(E));
  R.magnet = makeMagnet(E);
  // laboratuvar (LX)
  S.room({ x: LX, w: 8, d: 6, h: 3.4, wall: T.tiles("#e8f0f4", "#c8dce8", 8), floor: T.tiles("#d8e0e8", "#c0ccd8", 6), window: false });
  E.ground(T.tiles("#d8e0e8", "#c0ccd8", 6), 30, 0.25, [LX, -0.01, 0]);
  S.table(LX, -1.0, { w: 2.4, d: 1.0, col: "#e8e8e8" });
  R.cages = [-0.6, 0.6].map((dx) => { const c = E.box(0.7, 0.55, 0.55, E.mat("#e8f4ff", { transparent: true, opacity: 0.22 }), [LX + dx, 0.95, -1.0]); c.userData.noink = true; E.box(0.72, 0.03, 0.57, E.mat("#8a96a8"), [LX + dx, 0.95, -1.0]); return c; });
  R.samples = [-0.6, 0.6].map((dx, i) => E.cyl(0.12, 0.12, 0.03, E.mat(i ? "#f0c0a0" : "#e8b898"), [LX + dx, 0.98, -1.0], { seg: 18 }));
  R.skin = E.plane(3.2, 3.2, E.mat("#ffffff", { map: skinTex(E) }), [LX, 2.0, -2.9], { noShadow: true });
  R.drops = []; for (let i = 0; i < 26; i++) R.drops.push(E.sphere(0.07, E.mat("#ffd24a", { emissive: "#c09010", glow: 0.4, transparent: true, opacity: 0.9 }), [0, -50, 0], { seg: 10 }));
  E.actor("mert", { skin: "#e8b890", shirt: "#e8a030", pants: "#3a4a6a", hair: "spiky", hairCol: "#2a1a10", seed: 1291 });
  E.actor("zeynep", { skin: "#f0c8a8", shirt: "#5a9ad0", dress: true, pants: "#5a9ad0", hair: "long", hairCol: "#6a3a1a", seed: 1292 });
  E.actor("prof", { skin: "#c88a60", shirt: "#f4f4f4", pants: "#3a3a4a", hair: "bun", hairCol: "#1a1010", glasses: true, seed: 1293 });
  E.actor("mertYasli", { skin: "#e8b890", shirt: "#e8a030", pants: "#3a4a6a", hair: "short", hairCol: "#c8c8c8", moustache: true, seed: 1294 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.magnet, ...R.mosq, ...R.drops); R.skin.visible = false; }
// sivrisinekler (cx,cy,cz) etrafında vızıldar
function buzz(f, n, cx, cy, cz, rad = 0.35, s = 1.6, sp = 1) {
  for (let i = 0; i < n; i++) { const a = f * 0.09 * sp + i * 2.1, m = R.mosq[i]; put(m, cx + Math.cos(a) * rad + 0.05 * Math.sin(f * 0.7 + i), cy + 0.12 * Math.sin(a * 1.7 + i), cz + Math.sin(a) * rad * 0.6, -a - Math.PI / 2, s);
    m.userData.wings.forEach((w, j) => (w.rotation.x = (j ? 1 : -1) * (0.2 + 0.6 * Math.abs(Math.sin(f * 2.7 + i))))); }
}

// kanca: kanepede ikisi; sivrisinekler hep Mert'in başında
const HOOK_CAM = { pos: [KX + 0.1, 1.45, 1.9], look: [KX, 1.3, -1.6], fov: 48 };
function hookScene(E, lf, A, FX, st0) {
  A.push({ id: "mert", pos: [KX - 0.55, 0, -1.6], st: { face: "angry", arms: "up", legs: "sit", look: 0.2, blink: 0, bob: 0, tilt: 0, headTilt: 5 * Math.sin(lf / 6) } });
  A.push({ id: "zeynep", pos: [KX + 0.6, 0, -1.7], st: { face: "happy", arms: "hang", legs: "sit", look: -0.4, blink: 0, bob: 0, tilt: 0, headTilt: 0 }, flip: true });
  buzz(lf, 3, KX - 0.55, 1.75, -1.4, 0.38, 2.2);
}
const hookOv = (a = 1) => hookQ("SİVRİSİNEK NEDEN", "HEP SENİ ISIRIR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      if (f > sw(6) - 2) FX.push({ kind: "exclaim", pos: [KX - 0.3, 2.15, -1.5], size: 0.3 * X.back(X.span(f, sw(6) - 2, sw(6) + 6)) });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [KX + 0.1, 1.45, 1.5], look: [KX, 1.3, -1.6], fov: 48 }], { creep: 0 });
      focusPt = [KX, 1.3, -1.6];
      overlay = hookOv();
      break;
    }
    case "luck": {
      A.push({ id: "mert", pos: [KX - 0.1, 0, -1.6], st: st(1291, { face: "sad", arms: "shrug", legs: "sit" }) });
      buzz(f, 2, KX - 0.1, 1.8, -1.4, 0.35, 2.2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX - 0.1, 1.4, 1.2], look: [KX - 0.1, 1.35, -1.6], fov: 48 }, { f: sh.f1, pos: [KX - 0.1, 1.4, 1.0], look: [KX - 0.1, 1.35, -1.6], fov: 48 }]);
      focusPt = [KX - 0.1, 1.35, -1.6];
      overlay = all(stampTxt("ŞANSSIZLIK DEĞİL", 440, "#c0302a", 110, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.06));
      break;
    }
    case "find": {
      // sivrisineğin gözünden: önde dev sivrisinek, arkada Mert; ısı haritası
      A.push({ id: "mert", pos: [KX - 0.55, 0, -1.6], st: st(1291, { face: "nervous", arms: "hang", legs: "sit", look: 0.3 }) });
      A.push({ id: "zeynep", pos: [KX + 0.6, 0, -1.7], st: st(1292, { face: "smile", arms: "hang", legs: "sit" }), flip: true });
      const t = X.span(f, sh.f0, sh.f1);
      const mq = R.mosq[0]; put(mq, KX + 0.36 - t * 0.1, 1.5 + 0.03 * Math.sin(f / 3), 0.05 - t * 0.2, Math.PI + 0.3, 3); mq.userData.wings.forEach((w, j) => (w.rotation.x = (j ? 1 : -1) * (0.2 + 0.6 * Math.abs(Math.sin(f * 2.7)))));
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.4, 1.55, 1.4], look: [KX - 0.3, 1.35, -1.6], fov: 50 }, { f: sh.f1, pos: [KX + 0.3, 1.5, 1.1], look: [KX - 0.4, 1.35, -1.6], fov: 50 }]);
      focusPt = [KX - 0.4, 1.4, -1.6];
      const heat = (g, w, h) => { const a = 0.32 * X.span(f, sw(3) - 4, sw(3) + 6); if (a <= 0) return; const k = w / 1080, gr = g.createRadialGradient(w * 0.3, h * 0.55, 20 * k, w * 0.3, h * 0.55, 420 * k); gr.addColorStop(0, `rgba(255,60,20,${a * 1.6})`); gr.addColorStop(0.5, `rgba(255,200,40,${a})`); gr.addColorStop(1, "rgba(40,60,200,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
      overlay = all(heat, line("SİVRİSİNEK SENİ", 330, "#ffffff", 120), line("BÖYLE BULUR:", 450, ACC, 120), bullets(["CO₂ (NEFES)", "VÜCUT ISISI", "KOKU"], 1330, [X.span(f, sw(2) - 3, sw(2) + 4), X.span(f, sw(3) - 3, sw(3) + 4), X.span(f, sw(6) - 3, sw(6) + 4)]));
      break;
    }
    case "study": {
      const B1 = sw(5) - 3, B2 = sw(8) - 3; // "derisinde" → deri yakın; "çok daha fazla" → kafesler
      if (f < B1) {
        A.push({ id: "prof", pos: [LX - 0.55, 0, -0.3], st: st(1293, { face: "think", arms: "holdR", prop: { kind: "magnifier" }, look: 0.6 }) });
        buzz(f, 4, LX + 0.6, 1.2, -1.0, 0.18, 2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.1, 1.6, 2.8], look: [LX, 1.3, -0.8], fov: 48 }, { f: B1, pos: [LX - 0.1, 1.6, 2.4], look: [LX, 1.3, -0.8], fov: 48 }]);
        focusPt = [LX - 0.3, 1.3, -0.8];
        overlay = all(line("BİLİM İNSANLARI", 330, "#ffffff", 120), line("DERİYİ İNCELEDİ", 450, "#5ab0ff", 120));
      } else if (f < B2) {
        R.skin.visible = true;
        const n = Math.floor(26 * X.span(f, B1 + 4, B2 - 4));
        R.drops.forEach((d, i) => { if (i >= n) return; put(d, LX - 1.2 + ((i * 53) % 100) / 100 * 2.4, 0.9 + ((i * 37) % 100) / 100 * 2.2, -2.85, 0, 1 + 0.15 * Math.sin(f / 6 + i)); });
        cam = E.camAt(f, [{ f: B1, pos: [LX, 2.0, 0.6], look: [LX, 2.0, -2.9], fov: 48 }, { f: B2, pos: [LX, 2.0, 0.2], look: [LX, 2.0, -2.9], fov: 48 }], { creep: 0.03 });
        focusPt = [LX, 2, -2.9];
        overlay = all(line("DERİDEKİ BELİRLİ", 330, "#ffffff", 120), line("YAĞ ASİTLERİ", 450, "#ffd24a", 130, X.span(f, sw(6) - 3, sw(6) + 6)));
      } else {
        // iki kafes: sivrisinekler birine üşüşüyor
        R.mosq.forEach((m, i) => { const left = i < 1; const cx = LX + (left ? -0.6 : 0.6), a = f * 0.12 + i * 1.3; put(m, cx + Math.cos(a) * 0.15, 1.12 + 0.06 * Math.sin(a * 1.6), -1.0 + Math.sin(a) * 0.12, -a, 1.6); m.userData.wings.forEach((w, j) => (w.rotation.x = (j ? 1 : -1) * (0.2 + 0.6 * Math.abs(Math.sin(f * 2.7 + i))))); });
        cam = E.camAt(f, [{ f: B2, pos: [LX + 0.25, 1.55, 2.0], look: [LX + 0.25, 1.1, -1.0], fov: 46 }, { f: sh.f1, pos: [LX + 0.25, 1.5, 1.8], look: [LX + 0.25, 1.1, -1.0], fov: 46 }]);
        focusPt = [LX, 1.1, -1];
        const bars = (g, w) => { const k = w / 1080, p = X.smooth(X.span(f, B2 + 4, B2 + 24)); g.save(); g.fillStyle = "rgba(20,18,28,.85)"; g.beginPath(); g.roundRect(120 * k, 1390 * k, 840 * k, 210 * k, 24 * k); g.fill();
          [["A", 0.12, "#8ab0e0"], ["B", 1, "#ff7a4a"]].forEach(([t, v, col], i) => { const y = (1420 + i * 90) * k; g.fillStyle = col; g.fillRect(260 * k, y, 640 * k * v * p, 60 * k); g.font = FONT(900, 44 * k); g.fillStyle = "#fff"; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText("DERİ " + t, 240 * k, y + 32 * k); }); g.restore(); };
        overlay = all(line("BAZI İNSANLARDA", 330, "#ffffff", 120), line("ÇOK DAHA FAZLA", 450, "#ffd24a", 130), bars);
      }
      break;
    }
    case "magnet": {
      A.push({ id: "mert", pos: [KX - 0.1, 0, -1.4], st: st(1291, { face: "shock", arms: "holdR", look: 0.4 }) });
      put(R.magnet, KX + 0.38, 1.55, -1.1, 0, 1); R.magnet.rotation.set(0, 0, Math.PI / 2);
      const t = X.span(f, sh.f0, sh.f1);
      R.mosq.forEach((m, i) => { const r = 1.6 - t * 1.0 + 0.1 * Math.sin(f / 5 + i), a = i * 0.8 - 1.2 + 0.1 * Math.sin(f / 7 + i); put(m, KX + 0.55 + Math.cos(a) * r, 1.6 + Math.sin(a) * r * 0.6, -1.0 + 0.2 * Math.sin(i), Math.PI, 2); m.userData.wings.forEach((w, j) => (w.rotation.x = (j ? 1 : -1) * (0.2 + 0.6 * Math.abs(Math.sin(f * 2.7 + i))))); });
      FX.push({ kind: "lines", pos: [KX + 0.75, 1.6, -0.9], size: 0.6, t: pm(f / 10) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.25, 1.65, 2.2], look: [KX + 0.2, 1.55, -1.3], fov: 48 }, { f: sh.f1, pos: [KX + 0.25, 1.65, 1.8], look: [KX + 0.2, 1.55, -1.3], fov: 48 }]);
      focusPt = [KX + 0.2, 1.55, -1.3];
      overlay = all(line("BU İNSANLAR", 330, "#ffffff", 120), line("SİVRİSİNEK MIKNATISI", 450, ACC, 105, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "years": {
      A.push({ id: "mert", pos: [KX, 0, -1.4], st: st(1291, { face: "nervous", arms: "hip" }) });
      buzz(f, 3, KX, 1.85, -1.2, 0.4, 2);
      FX.push({ kind: "lines", pos: [KX + 0.5, 1.5, -1.3], size: 0.5, t: pm(f / 12) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [KX + 0.1, 1.6, 2.2], look: [KX, 1.55, -1.4], fov: 48 }, { f: sh.f1, pos: [KX + 0.1, 1.6, 1.9], look: [KX, 1.55, -1.4], fov: 48 }]);
      focusPt = [KX, 1.55, -1.4];
      const cal = (g, w) => { const k = w / 1080, n = 1 + Math.floor(X.span(f, sw(3) - 4, sh.f1 - 4) * 4.99); g.save(); g.translate(540 * k, 1480 * k); g.fillStyle = "#fff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(-150 * k, -110 * k, 300 * k, 220 * k, 18 * k); g.fill(); g.stroke(); g.fillStyle = "#e04a3a"; g.fillRect(-150 * k, -110 * k, 300 * k, 60 * k); g.font = FONT(900, 40 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText("YIL", 0, -80 * k); g.fillStyle = INKC; g.font = FONT(900, 110 * k); g.fillText(String(n), 0, 30 * k); g.restore(); };
      overlay = all(line("BU KOKU", 330, "#ffffff", 120), line("YILLARCA DEĞİŞMİYOR", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)), cal);
      break;
    }
    case "future": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const B = sw(5) - 3; // "yıllar sonra"
        A.push({ id: f < B ? "mert" : "mertYasli", pos: [KX - 0.1, 0, -1.4], st: st(1291, { face: f < B ? "nervous" : "angry", arms: f < B ? "hang" : "up" }) });
        buzz(f, f < B ? 1 : 2, KX - 0.1, 1.9, -1.2, 0.35, 2.2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [KX, 1.55, 2.2], look: [KX - 0.05, 1.5, -1.4], fov: 48 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [KX, 1.5, -1.4];
        overlay = all(line("SENİ BUGÜN SEÇEN", 330, "#ffffff", 115), line("YILLAR SONRA DA SEÇECEK", 450, ACC, 100, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [KX, 1.3, -1.6];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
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
