// Derinkuyu yeraltı şehri — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "y1963", "tunnel", "depth", "rooms", "crowd", "door"];
const INKC = "#2a1a0a", ACC = "#ffd36a", CARDBG = "rgba(40,24,10,.88)", SUBC = "#ffe8c8";
const TUF = "#e8c89a", CX = 100, TX = 200, SX = 300, DX = 400;
let R = {};

function makeHammer(E) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.03, 0.035, 1.0, E.mat("#8a5a36"), [0, 0, 0], { parent: g, seg: 8 });
  E.box(0.28, 0.14, 0.14, E.mat("#5a5a64"), [0, 1.0, 0], { parent: g, center: true });
  return g;
}
function makeLantern(E) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.07, 0.08, 0.16, E.mat("#ffe08a", { emissive: "#ffb040", glow: 2.0 }), [0, 0, 0], { parent: g, seg: 10 });
  E.cone(0.09, 0.08, E.mat("#3a2a1a"), [0, 0.16, 0], { parent: g, seg: 10 });
  const l = new E.THREE.PointLight(0xffb060, 3, 5, 2); l.position.set(0, 0.1, 0); g.add(l);
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#d8b888"), 600, 0.25);
  // ---- bodrum (x=0) ----
  const st = E.mat(TUF, { map: T.stone("#d8b888") });
  E.box(2.6, 3, 0.4, st, [-1.9, 0, -2]); E.box(2.6, 3, 0.4, st, [2.1, 0, -2]); E.box(1.4, 1.4, 0.4, st, [0.1, 1.6, -2]); E.box(1.4, 0.35, 0.4, st, [0.1, 0, -2]);
  E.box(0.2, 3, 5, st, [-3.1, 0, 0.3]); E.box(0.2, 3, 5, st, [3.1, 0, 0.3]); E.box(6.4, 0.2, 5, E.mat("#c8a878"), [0, 3, 0.3]);
  // deliğin arkası: sıcak ışıklı tünel
  E.box(1.6, 0.2, 5, E.mat("#b8946a"), [0.1, 0.15, -4.6]); E.box(0.2, 2, 5, E.mat("#c89a6a"), [-0.7, 0.2, -4.6]); E.box(0.2, 2, 5, E.mat("#c89a6a"), [0.9, 0.2, -4.6]); E.box(1.8, 0.2, 5, E.mat("#a8845a"), [0.1, 1.6, -4.6]);
  E.plane(1.6, 1.6, E.mat("#ffd890", { emissive: "#ffb040", glow: 1.4 }), [0.1, 1.0, -7.0], { noShadow: true });
  const pl = new E.THREE.PointLight(0xffb060, 6, 8, 2); pl.position.set(0.1, 1.0, -3.0); E.scene.add(pl);
  R.rubble = []; for (let i = 0; i < 10; i++) { const r = E.box(0.18 + (i % 3) * 0.08, 0.12, 0.16, st, [-0.6 + (i * 0.17) % 1.4, 0, -1.6 + (i % 4) * 0.12]); r.rotation.y = i; }
  R.hammer = makeHammer(E);
  S.shelf(-2.3, 0.2, { rot: Math.PI / 2 });
  // ---- Kapadokya (x=CX) ----
  for (let i = 0; i < 12; i++) { const x = CX - 8 + (i * 1.47) % 16, z = -6 - (i % 4) * 3, h = 2.5 + (i % 3) * 1.2; E.cone(0.8, h, E.mat(["#e8c89a", "#f0d4a8", "#d8b080"][i % 3]), [x, 0, z], { seg: 12 }); const cap = E.sphere(0.45, E.mat("#8a6a4a"), [x, h - 0.1, z], { seg: 10 }); cap.scale.set(1.2, 0.6, 1.2); }
  S.mountains({ z: -120, col: "#c8a880" });
  E.cyl(0.07, 0.07, 2.2, E.mat("#8a6a46"), [CX + 0.8, 0, -1.5], { seg: 8 }); E.label(T.sign("DERİNKUYU", { bg: "#fbf3dc", fg: "#2a1a0a" }), 2.0, 0.75, [CX + 0.8, 2.4, -1.44], { lit: false });
  S.building(CX - 2.5, -3, { w: 3.5, d: 3, floors: 1, wall: "#e8d4b0", roof: "#a8604a", chimney: false });
  // ---- tünel + odalar (x=TX) ----
  for (let i = 0; i < 10; i++) { E.box(0.3, 2.4, 1.2, st, [TX - 1.0, 0, -i * 1.2]); E.box(0.3, 2.4, 1.2, st, [TX + 1.0, 0, -i * 1.2]); }
  E.box(2.3, 0.3, 12, E.mat("#c8a878"), [TX, 2.4, -5.5]); E.box(2.3, 0.05, 12, E.mat("#b8946a"), [TX, 0, -5.5]);
  R.rooms = []; for (let i = 0; i < 3; i++) { const p = E.plane(0.9, 1.6, E.mat("#ffd890", { emissive: "#ffb040", glow: 1.2 }), [TX + (i % 2 ? 0.84 : -0.84), 0.85, -2 - i * 3], { rot: [0, i % 2 ? -Math.PI / 2 : Math.PI / 2, 0], noShadow: true }); p.scale.setScalar(0.001); R.rooms.push(p); }
  R.lantern = makeLantern(E);
  // ---- kesit (x=SX) ----
  E.box(14, 50, 0.6, E.mat("#c8a070", { map: T.stone("#c8a070") }), [SX, -48, -2.4]);
  S.building(SX + 0.5, -3.5, { w: 3, d: 2, floors: 1, wall: "#e8d4b0", roof: "#a8604a", chimney: false });
  R.floors = []; for (let i = 0; i < 18; i++) { const y = -1.2 - i * 1.25; const fl = E.box(i % 2 ? 4.2 : 3.6, 0.9, 0.3, E.mat("#5a3a22"), [SX + (i % 2 ? -0.5 : 0.4), y, -2.0]); R.floors.push(fl); const rp = E.box(0.25, 1.4, 0.25, E.mat("#7a5232"), [SX + (i % 2 ? 1.6 : -1.5), y - 0.2, -1.95]); rp.rotation.z = i % 2 ? 0.5 : -0.5; }
  // oda ikonları
  R.icons = [];
  const goat = E.group(null, [SX - 1.0, -3.65, -1.7]); const gm = E.mat("#f4efe4"); const gb = E.sphere(0.2, gm, [0, 0.25, 0], { parent: goat, seg: 12 }); gb.scale.set(1.5, 1, 0.8); E.sphere(0.1, gm, [0.28, 0.38, 0], { parent: goat, seg: 10 }); for (const lx of [-0.15, 0.15]) E.cyl(0.03, 0.03, 0.2, gm, [lx, 0, 0], { parent: goat, seg: 6 }); R.icons.push(goat);
  const well = E.group(null, [SX + 0.6, -4.9, -1.7]); E.cyl(0.25, 0.25, 0.35, E.mat("#8a8a8a"), [0, 0, 0], { parent: well, seg: 14 }); E.cyl(0.2, 0.2, 0.02, E.mat("#4fb8e0"), [0, 0.34, 0], { parent: well, seg: 14 }); R.icons.push(well);
  const wine = E.group(null, [SX - 0.6, -6.15, -1.7]); for (let i = 0; i < 3; i++) { const a = E.sphere(0.16, E.mat("#b8643a"), [i * 0.35, 0.2, 0], { parent: wine, seg: 12 }); a.scale.set(1, 1.3, 1); E.cyl(0.05, 0.06, 0.1, E.mat("#b8643a"), [i * 0.35, 0.38, 0], { parent: wine, seg: 8 }); } R.icons.push(wine);
  const church = E.group(null, [SX + 0.5, -7.4, -1.7]); E.box(0.8, 0.5, 0.1, E.mat("#f0d8b0"), [0, 0, 0], { parent: church }); const arch = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.4, 0.06, 8, 20, Math.PI), E.mat("#f0d8b0")); arch.position.y = 0.5; E.add(arch, church); E.box(0.05, 0.25, 0.05, E.mat("#c9a24a"), [0, 0.95, 0], { parent: church }); E.box(0.15, 0.05, 0.05, E.mat("#c9a24a"), [0, 1.08, 0], { parent: church, center: true }); R.icons.push(church);
  // ---- taş kapı (x=DX) ----
  E.box(6, 3, 0.4, st, [DX - 2.2, 0, -2]); E.box(6, 3, 0.4, st, [DX + 2.4, 0, -2]); E.box(1.2, 0.8, 0.4, st, [DX + 0.1, 2.2, -2]);
  E.plane(1.2, 2.2, E.mat("#ffd890", { emissive: "#ffb040", glow: 1.0 }), [DX + 0.1, 1.1, -3.5], { noShadow: true });
  R.stone = E.cyl(1.15, 1.15, 0.35, E.mat("#c8a878", { map: T.stone("#b89868") }), [0, 0, 0], { seg: 28, center: true }); R.stone.rotation.x = Math.PI / 2; R.stone.position.y = -50;
  // ---- karakterler ----
  E.actor("man", { skin: "#e9c3a0", hair: "short", hairCol: "#2a1d16", moustache: "#2a1d16", shirt: "#c84a3a", pants: "#3a3a4a", hat: "cap", hatCol: "#5a4a3a", seed: 63 });
  for (let i = 0; i < 6; i++) E.actor("p" + i, { skin: ["#e9c3a0", "#f6dcc0", "#c98f66"][i % 3], hair: ["short", "long", "bun"][i % 3], hairCol: "#2a1d16", shirt: ["#8a6a4a", "#6a4a3a", "#a87a4a"][i % 3], pants: "#5a4a3a", dress: i % 3 === 1 ? "#7a4a3a" : null, seed: 90 + i * 3 });
}

function reset() { hide(R.hammer, R.lantern); R.rooms.forEach((r) => r.scale.setScalar(0.001)); R.icons.forEach((ic) => ic.scale.setScalar(1)); R.stone.position.y = -50; R.floors.forEach((fl) => fl.material.color.set("#5a3a22")); }

const HOOK_CAM = { pos: [0.1, 1.7, 3.9], look: [0.0, 1.3, -2], fov: 46 };
function hookScene(E, lf, A) {
  A.push({ id: "man", pos: [-0.55, 0, -0.6], st: { face: "wow", arms: [[30, 120], [40, 110]], look: 0.6, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  put(R.hammer, -0.25, 0.85, -0.45, 0, 1); R.hammer.rotation.set(0, 0, -0.9 + 0.03 * Math.sin(lf / 15));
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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.6, 3.3], look: [0.0, 1.3, -2.5], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -1];
      overlay = line("DUVARIN ARKASI", 330, ACC, 130);
      break;
    }
    case "y1963": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX, 2.2, 6], look: [CX, 2.4, -6], fov: 50 }, { f: sh.f1, pos: [CX + 0.6, 2.0, 5], look: [CX + 0.3, 2.4, -6], fov: 50 }]);
      light = "golden"; focusPt = [CX, 0, -4];
      overlay = all(line("1963", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8)), card("Nevşehir · Derinkuyu", "Kapadokya"));
      break;
    }
    case "tunnel": {
      const p = X.span(f, sh.f0, sh.f1);
      const z = X.lerp(0.5, -6.5, p);
      A.push({ id: "man", pos: [TX + 0.1, 0, z], yaw: Math.PI, st: st(63, { face: "wow", arms: "holdR", legs: "walk", phase: f / 22 }) });
      put(R.lantern, TX + 0.35, 1.3, z - 0.1, 0, 1.3);
      [sw(3), sw(6), sw(9)].forEach((wf, i) => R.rooms[i].scale.setScalar(Math.max(0.001, X.back(X.span(f, wf - 4, wf + 8))))); // "tünel", "oda", "oda daha"
      cam = { pos: [TX + 0.2, 1.75, z + 3.4], look: [TX, 1.3, z - 4], fov: 50 };
      focusPt = [TX, 0, z];
      break;
    }
    case "depth": {
      const p = X.smooth(X.span(f, sh.f0 + 4, sh.f1 - 6)), n = Math.max(1, Math.round(18 * X.span(f, sw(8), sw(10) + 6))); // "on sekiz"
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX, 1.5, 9], look: [SX, -1, -2], fov: 50 }, { f: sh.f1, pos: [SX, -12, 18], look: [SX, -12, -2], fov: 60 }], { creep: 0 });
      light = "day"; focusPt = [SX, -10, -2];
      overlay = all(line("85 M", 330, ACC, 160, X.span(f, sw(2) - 4, sw(2) + 4)), line(`${n}. KAT`, 470, "#ffffff", 100, X.span(f, sw(8) - 4, sw(8) + 2)));
      break;
    }
    case "rooms": {
      const ws = [sw(0), sw(1), sw(2), sw(5)]; // ahırlar, kuyular, şarap, kiliseler
      R.icons.forEach((ic, i) => ic.scale.setScalar(Math.max(0.001, X.back(X.span(f, ws[i] - 4, ws[i] + 6)))));
      let ci = 0; ws.forEach((w, i) => { if (f >= w - 4) ci = i; });
      const ic = R.icons[ci].position;
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX, -4.5, 5], look: [SX, -5, -2], fov: 50 }, { f: sh.f1, pos: [SX, -5.5, 4.4], look: [SX, -5.8, -2], fov: 50 }]);
      FX.push({ kind: "sparkle", pos: [ic.x + 0.3, ic.y + 0.7, -1.4], size: 0.5, t: f / 12 });
      light = "day"; focusPt = [SX, -5, -2];
      overlay = card(["Ahırlar", "Kuyular", "Şarap mahzenleri", "Kiliseler"][ci], "18 katlı yer altı şehri");
      break;
    }
    case "crowd": {
      const n = Math.round(20000 * X.easeOut(X.span(f, sh.f0 + 4, sw(2) + 10)));
      for (let i = 0; i < 6; i++) { const q = ((f - sh.f0) / 70 + i / 6) % 1; A.push({ id: "p" + i, pos: [TX + X.lerp(-0.45, 0.45, (i % 2)), 0, X.lerp(1.0, -8, q)], yaw: Math.PI, st: st(90 + i * 3, { face: "neutral", arms: "hang", legs: "walk", phase: f / 20 + i }) }); }
      R.rooms.forEach((r) => r.scale.setScalar(1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 0.3, 2.0, 3.2], look: [TX, 1.2, -5], fov: 50 }, { f: sh.f1, pos: [TX + 0.3, 2.0, 2.6], look: [TX, 1.2, -5], fov: 50 }]);
      focusPt = [TX, 0, -3];
      overlay = all(line(n.toLocaleString("tr-TR"), 330, ACC, 150), card("20.000 kişi", "hayvanlarıyla birlikte"));
      break;
    }
    case "door": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const r = X.smooth(X.span(f, sh.f0 + 6, sw(4) + 6)); // "yuvarlak"
        R.stone.position.set(DX + X.lerp(2.0, 0.1, r), 1.15, -1.75); R.stone.rotation.set(Math.PI / 2, 0, 0); R.stone.rotateY(-r * 3);
        if (r > 0.92) FX.push({ kind: "dust", pos: [DX + 0.1, 0.3, -1.4], size: 1.6, t: X.span(f, sw(4) + 4, sw(4) + 30) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 0.2, 1.6, 3.4], look: [DX + 0.2, 1.3, -2], fov: 46 }, { f: LOOP, pos: [DX + 0.2, 1.6, 3.0], look: [DX + 0.2, 1.3, -2], fov: 46 }]);
        shake(sw(4) + 6, 0.06, 10); focusPt = [DX, 0, -2];
        overlay = card("Dev yuvarlak taş kapılar", "içeriden yuvarlanıp kapatılırdı");
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, 1.6, 3.3], look: [0.0, 1.3, -2.5], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1];
        overlay = line("DUVARIN ARKASI", 330, ACC, 130, back);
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
