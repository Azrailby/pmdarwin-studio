// Vesna Vulović — PMDARWIN (Barış anlatıcı sesi). Hassas: kaza anı/ölüm görselleştirilmez, saygılı ton.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "y1972", "explode", "lost", "inside", "snow", "hospital", "survived", "record"];
const INKC = "#0e1428", ACC = "#ffd36a", CARDBG = "rgba(14,20,40,.88)", SUBC = "#d8e4ff";
const SKY = 100, SN = 200, HO = 300, RC = 400;
let R = {}, NIGHT = null;

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function makeJet(E) { // jenerik yolcu uçağı, iki parça (logo yok)
  const g = E.group(null, [0, -50, 0]); const wm = E.mat("#e8ecf2"), bm = E.mat("#3a5a9a");
  const front = E.group(g, [0, 0, 0]), back = E.group(g, [0, 0, 0]);
  const f1 = E.cyl(0.35, 0.35, 2.4, wm, [0, 0, 0], { parent: front, seg: 16, center: true }); f1.rotation.z = Math.PI / 2; f1.position.x = 0.9;
  const nose = E.sphere(0.35, wm, [2.1, 0, 0], { parent: front, seg: 16 }); nose.scale.set(1.4, 1, 1);
  E.box(0.9, 0.05, 4.2, wm, [0.6, -0.1, 0], { parent: front, center: true });
  for (let i = 0; i < 6; i++) E.sphere(0.05, E.mat("#2a3a5a"), [0.2 + i * 0.35, 0.12, 0.34], { parent: front, seg: 8 });
  E.box(2.4, 0.06, 0.04, bm, [0.9, 0.02, 0.35], { parent: front, center: true });
  const b1 = E.cyl(0.35, 0.2, 1.6, wm, [0, 0, 0], { parent: back, seg: 16, center: true }); b1.rotation.z = Math.PI / 2; b1.position.x = -1.1;
  E.box(0.6, 1.0, 0.06, bm, [-1.7, 0.6, 0], { parent: back, center: true });
  E.box(0.5, 0.05, 1.4, wm, [-1.7, 1.05, 0], { parent: back, center: true });
  for (const sz of [-0.4, 0.4]) { const e = E.cyl(0.13, 0.13, 0.5, E.mat("#9aa4b0"), [-1.0, 0.25, sz], { parent: back, seg: 10, center: true }); e.rotation.z = Math.PI / 2; }
  g.userData.front = front; g.userData.back = back;
  return g;
}

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  NIGHT = { ...L.night, sunI: 1.0, hemiI: 1.1, amb: 0.35, top: "#060c24", bot: "#1a2a5a", fog: "#101a3a", fogNear: 40, fogFar: 300 };
  E.ground(T.grass("#5a7a4a"), 600, 0.25);
  // ---- kabin (x=0) ----
  S.room({ x: 0, w: 4, d: 4, h: 2.6, wall: T.plaster("#e8e4dc"), floor: T.carpet("#3a4a7a"), window: false, door: false });
  const sky = canvasTex(E, 512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#3a7ad8"); gr.addColorStop(1, "#bcdcff"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(60 + i * 55, 380 + (i % 3) * 20, 80, 40, 0, 0, 7); g.fill(); } });
  R.winTex = sky;
  for (const wx of [-0.5, 0.6]) {
    const fr = E.sphere(0.36, E.mat("#d8d4cc"), [wx, 1.75, -1.97], { seg: 20 }); fr.scale.set(1, 1.35, 0.08);
    const gl = E.sphere(0.29, E.mat("#ffffff", { map: sky, emissive: "#88aaff", glow: 0.25 }), [wx, 1.75, -1.94], { seg: 20 }); gl.scale.set(1, 1.35, 0.06);
  }
  for (let i = 0; i < 2; i++) { const s = E.group(null, [-1.3 + i * 2.6, 0, -0.6]); E.box(0.6, 0.5, 0.6, E.mat("#3a4a7a"), [0, 0.2, 0], { parent: s }); E.box(0.6, 1.0, 0.15, E.mat("#3a4a7a"), [0, 0.4, -0.3], { parent: s }); }
  // ---- gece göğü (x=SKY, y yüksek) ----
  R.stars = []; for (let i = 0; i < 80; i++) { const s = E.sphere(0.04 + (i % 3) * 0.02, E.flat("#ffffff"), [SKY - 12 + (i * 3.17) % 24, 60 + (i * 1.73) % 18, -18 - (i % 5) * 2], { seg: 6 }); s.userData.noink = true; }
  for (let i = 0; i < 5; i++) E.cloud(SKY - 10 + i * 5, 58, -8 - (i % 2) * 4, 0.6, i + 3);
  R.jet = makeJet(E);
  R.boom = E.sphere(0.5, E.mat("#fff2b0", { emissive: "#ffb040", glow: 2.5, transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 16 }); R.boom.userData.noink = true;
  // gövde parçası (düşen)
  R.piece = E.group(null, [0, -50, 0]);
  const pc = E.cyl(0.9, 0.9, 1.6, E.mat("#e8ecf2", { side: E.THREE.DoubleSide }), [0, 0, 0], { parent: R.piece, seg: 20, center: true, rot: [0, 0, Math.PI / 2] });
  pc.geometry = new E.THREE.CylinderGeometry(0.9, 0.9, 1.6, 20, 1, true, Math.PI * 0.25, Math.PI * 1.5);
  E.box(0.5, 0.45, 0.5, E.mat("#3a4a7a"), [0, -0.75, -0.2], { parent: R.piece });
  // ---- karlı yamaç (x=SN) ----
  const snow = E.mat("#f4f8fc");
  const slope = E.box(20, 0.5, 20, snow, [SN, -1, -8]); slope.rotation.x = 0.18;
  E.plane(30, 30, snow, [SN, 0.02, -5], { rot: [-Math.PI / 2, 0, 0] });
  for (let i = 0; i < 16; i++) { const tr = S.tree(SN - 7 + (i * 1.9) % 14, -3 - (i % 4) * 3, { type: "pine", s: 1.1 + (i % 3) * 0.2, col: "#2f5a4a" }); tr.position.y = -0.4 + (i % 4) * 0.55; E.cone(0.9, 0.6, snow, [SN - 7 + (i * 1.9) % 14, tr.position.y + 3.0 * (1.1 + (i % 3) * 0.2) * 0.9, -3 - (i % 4) * 3], { seg: 8 }); }
  // ---- hastane (x=HO) ----
  S.room({ x: HO, w: 5, d: 5, h: 3, wall: T.plaster("#e4eef2"), floor: T.tiles("#e8eef0", "#c8d8de", 6), window: true, door: false });
  E.box(2.2, 0.55, 1.0, E.mat("#d8e0e6"), [HO, 0, -0.9]); E.box(2.2, 0.15, 1.0, E.mat("#ffffff"), [HO, 0.55, -0.9]); E.box(0.1, 1.0, 1.0, E.mat("#a8b8c4"), [HO - 1.1, 0, -0.9]);
  R.monitor = E.group(null, [HO + 0.95, 0, -1.6]); E.cyl(0.03, 0.03, 1.3, E.mat("#8a9aa8"), [0, 0, 0], { parent: R.monitor, seg: 6 }); E.box(0.6, 0.45, 0.12, E.mat("#2a3440"), [0, 1.3, 0], { parent: R.monitor });
  R.screen = document.createElement("canvas"); R.screen.width = 512; R.screen.height = 384; R.screenTex = new E.THREE.CanvasTexture(R.screen); R.screenTex.colorSpace = E.THREE.SRGBColorSpace;
  E.plane(0.52, 0.37, E.flat("#ffffff", { map: R.screenTex }), [0, 1.525, 0.065], { parent: R.monitor, noShadow: true });
  // ---- rekor (x=RC) ----
  S.room({ x: RC, w: 5, d: 5, h: 3.2, wall: T.wallpaper("#2a3a6a", "#24345e", "stripe"), floor: T.planks("#7a5a3a"), window: false, door: false });
  S.table(RC, -1.2, { w: 1.6, d: 0.8, col: "#5a3a20", cloth: "#7a1a2a" });
  R.cup = E.group(null, [RC - 0.3, 0.95, -1.2]); const gold = E.mat("#f2c23a", { emissive: "#8a5a00", glow: 0.4 });
  E.cyl(0.18, 0.22, 0.12, gold, [0, 0, 0], { parent: R.cup, seg: 16 }); E.cyl(0.04, 0.05, 0.3, gold, [0, 0.12, 0], { parent: R.cup, seg: 10 }); E.cyl(0.26, 0.1, 0.35, gold, [0, 0.42, 0], { parent: R.cup, seg: 18 });
  E.label(T.sign("DÜNYA REKORU", { bg: "#fbf3dc", fg: "#1a2a5a", size: 120, sub: "10.160 M · paraşütsüz düşüş", subSize: 56, h: 512 }), 1.3, 0.65, [RC + 0.1, 2.0, -2.45]);
  // ---- karakter ----
  E.actor("vesna", { skin: "#f6dcc0", hair: "bun", hairCol: "#6a4a2a", shirt: "#f4f0ea", jacket: "#3a5a9a", pants: "#3a5a9a", hat: "beret", hatCol: "#3a5a9a", seed: 21 });
  E.actor("vesnaH", { skin: "#f6dcc0", hair: "bun", hairCol: "#6a4a2a", shirt: "#bcd8e8", pants: "#f4f4f4", shoes: "#f4f4f4", hat: "turban", hatCol: "#f4f4f4", hatBand: "#f4f4f4", seed: 21 });
}

const gauge = (txt, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "rgba(14,20,40,.82)"; g.beginPath(); g.roundRect(620 * k, 560 * k, 400 * k, 110 * k, 20 * k); g.fill();
  g.strokeStyle = "#ffd36a"; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(650 * k, 640 * k); g.lineTo(675 * k, 585 * k); g.lineTo(700 * k, 640 * k); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `900 ${54 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(txt, 720 * k, 616 * k); g.restore(); };
const dots28 = (f, f0, keep) => (g, w) => { const k = w / 1080; g.save();
  for (let i = 0; i < 28; i++) { const col = i % 7, row = Math.floor(i / 7), x = (250 + col * 97) * k, y = (640 + row * 110) * k;
    const fade = i === 13 ? 1 : 1 - 0.85 * Math.min(1, Math.max(0, (f - f0 - (i * 1.3)) / 20));
    g.globalAlpha = fade; g.beginPath(); g.arc(x, y, (i === 13 ? 30 : 22) * k, 0, 7); g.fillStyle = i === 13 ? "#ffe27a" : "#cfd8ff"; g.fill();
    if (i === 13 && keep) { g.globalAlpha = 0.35 + 0.25 * Math.sin(f / 6); g.beginPath(); g.arc(x, y, 50 * k, 0, 7); g.fill(); } }
  g.restore(); };

function drawScreen(f, mode) { // EKG
  const g = R.screen.getContext("2d"), w = 512, h = 384; g.fillStyle = "#06140c"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#3aff8a"; g.lineWidth = 6; g.beginPath();
  for (let x = 0; x <= w; x += 4) { const u = (x + f * 6) % 160; let y = h / 2; if (mode > 0) { if (u > 60 && u < 70) y -= 120 * mode * Math.sin(((u - 60) / 10) * Math.PI); else if (u > 72 && u < 80) y += 40 * mode * Math.sin(((u - 72) / 8) * Math.PI); } x ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); R.screenTex.needsUpdate = true;
}
function reset() { R.jet.position.y = -50; R.boom.position.y = -50; R.piece.position.y = -50; R.jet.userData.front.position.set(0, 0, 0); R.jet.userData.back.position.set(0, 0, 0); R.jet.userData.back.rotation.set(0, 0, 0); }

const HOOK_CAM = { pos: [0.1, 1.55, 2.6], look: [0.05, 1.5, -1.2], fov: 44 };
function hookScene(E, lf, A) {
  A.push({ id: "vesna", pos: [0.05, 0, -1.0], st: { face: "happy", arms: "hip", blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  R.winTex.offset.x = lf * 0.002;
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.55, 2.3], look: [0.05, 1.5, -1.2], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -1];
      overlay = all(line("PARAŞÜTSÜZ", 330, ACC, 140), gauge("10.160 M"));
      break;
    }
    case "y1972": case "explode": {
      const ex = sh.name === "explode";
      const x = SKY + X.lerp(-2.5, 1.0, X.span(f, SHOTS[1][0], SHOTS[3][0]));
      R.jet.position.set(x, 64, -6); R.jet.rotation.set(0, 0.25, 0.04 * Math.sin(f / 20));
      if (ex) {
        const b = sw(5); // "patlamayla"
        const sep = X.easeOut(X.span(f, b + 4, sh.f1));
        R.jet.userData.back.position.set(-0.6 * sep, -0.8 * sep, 0); R.jet.userData.back.rotation.z = 0.6 * sep;
        R.jet.userData.front.position.set(0.3 * sep, -0.3 * sep, 0);
        const bo = X.span(f, b - 2, b + 18);
        if (bo > 0 && bo < 1) { R.boom.position.set(x - 1.5, 64.2, -5.9); R.boom.scale.setScalar(0.3 + 1.2 * Math.sin(bo * Math.PI)); }
        if (f >= b - 2 && f < b + 6) flash = 0.35 * (1 - (f - b + 2) / 8);
      }
      cam = E.camAt(f, [{ f: sh.f0, pos: [x - 0.2, 65.2, 6.5], look: [x - 0.2, 64, -6], fov: 46 }, { f: sh.f1, pos: [x - 0.2, 65.0, 5.0], look: [x - 0.2, 64, -6], fov: 46 }]);
      if (ex) shake(sw(5), 0.12, 14);
      light = NIGHT; focusPt = [SKY, 60, -6];
      overlay = ex ? null : line("1972", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8));
      if (!ex) overlay = all(overlay, card("26 Ocak 1972", "Çekoslovakya üzeri, gece"));
      break;
    }
    case "lost": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [SKY, 66, 4], look: [SKY, 68, -18], fov: 46 }, { f: sh.f1, pos: [SKY, 66, 3.5], look: [SKY, 68, -18], fov: 46 }]);
      light = NIGHT; focusPt = [SKY, 60, -10];
      overlay = all(tint("#060c24", 0.35), dots28(f, sh.f0 + 10, f > sh.f0 + 60), card("28 kişiden", "yalnızca biri kurtuldu"));
      break;
    }
    case "inside": {
      const p = X.span(f, sh.f0, sh.f1), rz = 0.4 * Math.sin(f / 30);
      R.piece.position.set(SKY, 62 - 0.5 * p, -2); R.piece.rotation.set(0, 0.5, rz);
      A.push({ id: "vesna", pos: [SKY - 0.05, 61.3 - 0.5 * p, -1.75], roll: -rz, scale: 0.75, blob: false, st: st(21, { face: "sleep", arms: "hang", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [SKY + 1.0, 62.3, 2.0], look: [SKY, 61.8, -2], fov: 46 }, { f: sh.f1, pos: [SKY + 0.9, 61.6, 1.6], look: [SKY, 61.3, -2], fov: 46 }]);
      light = NIGHT; focusPt = [SKY, 60, -2];
      overlay = gauge(`${Math.round(10160 * (1 - 0.6 * p)).toLocaleString("tr-TR")} M`);
      break;
    }
    case "snow": {
      const land = X.easeOut(X.span(f, sh.f0, sw(3) + 6)); // "ağaçlık"
      R.piece.position.set(SN + X.lerp(-3, 0.2, land), X.lerp(5, 0.55, land), -1.2); R.piece.rotation.set(0.1, 0.6, X.lerp(1.2, 0.25, land));
      if (land > 0.92) FX.push({ kind: "puff", pos: [SN + 0.2, 0.7, -0.8], size: 2.0, t: X.span(f, sw(3), sw(3) + 26) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [SN + 0.6, 2.3, 4.5], look: [SN, 1.4, -1.2], fov: 50 }, { f: sh.f1, pos: [SN + 0.6, 1.9, 3.8], look: [SN, 0.9, -1.2], fov: 50 }]);
      shake(sw(3) + 4, 0.08, 10); light = "day"; focusPt = [SN, 0, -2.5];
      overlay = all(tint("#cfe0ff", 0.08), card("Karlı, ağaçlık yamaç", "kar ve ağaçlar düşüşü yumuşattı"));
      break;
    }
    case "hospital": case "survived": {
      const ok = sh.name === "survived";
      drawScreen(f, ok ? 1 : 0.35);
      A.push({ id: "vesnaH", pos: [HO - 1.0, 1.0, -0.9], roll: Math.PI / 2, blob: false, st: st(21, { face: ok && f > sh.f0 + 8 ? "happy" : "sleep", arms: "hang", blink: 0 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HO + 0.3, 1.9, 2.8], look: [HO + 0.3, 1.0, -1], fov: 46 }, { f: sh.f1, pos: [HO + 0.3, 1.8, 2.4], look: [HO + 0.3, 1.0, -1], fov: 46 }]);
      light = ok ? ["interior", "golden", X.span(f, sh.f0, sh.f1) * 0.6] : "interior"; focusPt = [HO, 0, -1];
      overlay = ok ? line("AMA YAŞADI", 330, ACC, 140, X.span(f, sh.f0, sh.f0 + 8)) : all(tint("#9ab8d0", 0.1), stampTxt("KOMA", 330, "#3a5a9a", 140, X.span(f, sw(6) - 2, sw(6) + 6)), card("Kafatası ve iki bacak kırık", "yaklaşık 27 gün koma"));
      break;
    }
    case "record": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.cup.rotation.y = f / 30;
        FX.push({ kind: "sparkle", pos: [RC - 0.3, 1.8, -1.0], size: 0.6, t: t / 14 });
        A.push({ id: "vesna", pos: [RC + 0.55, 0, -1.6], st: st(21, { face: "happy", arms: "present" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [RC, 1.7, 2.8], look: [RC, 1.5, -1.5], fov: 46 }, { f: LOOP, pos: [RC, 1.7, 2.4], look: [RC, 1.5, -1.5], fov: 46 }]);
        focusPt = [RC, 0, -1.4];
        overlay = line("REKOR", 330, ACC, 160, X.span(f, sw(7) - 4, sw(7) + 4));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, 1.55, 2.3], look: [0.05, 1.5, -1.2], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1];
        overlay = all(line("PARAŞÜTSÜZ", 330, ACC, 140, back), gauge("10.160 M", back));
      }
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
