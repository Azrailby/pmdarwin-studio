// Fıçıyla Niagara Şelalesinden Düşsen Yaşar mısın? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica, Niagara Parks.
// Annie Edson Taylor temsilî karakterdir (gerçek kişi birebir benzetilmez).
// Not: seslendirmede P01→P02 arası ~10 sn sessiz (TTS artığı sound.json voice_mute ile susturuldu); ara müzikli montajla doldu.
// PLAN:
// hook — kapalı fıçı şelalenin kenarında sallanıyor, aşağıda köpüren su ve sis; soru kartı
// annie — nehir kıyısında fıçısının yanında yaşlı öğretmen: '1901' · '63 YAŞINDA ÖĞRETMEN' · 'İLK KİŞİ!';
//         sessiz montaj: fıçıya girer, kapak kapanır → fıçı akıntıda kenara sürüklenir → kenarda 3·2·1
// fall — fıçı içi kesit: yastıklar arasında Annie 'YASTIKLAR'; 'elli'de fıçı şelaleden düşer, '≈50 METRE' oku, sıçrama
// wound — kıyıda açık fıçı, başında küçük bant, baş dönmesi yıldızları 'KÜÇÜK BİR YARAYLA ÇIKTI'
// said — Annie parmak sallar, 'KİMSE BUNU BİR DAHA YAPMASIN!' balonu
// you — kıyıda fıçının yanında düşünen genç 'SEN OLSAN DENER MİYDİN?'
// cta — genç el sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "annie", "fall", "wound", "said", "you", "cta"];
const INKC = "#101a22", ACC = "#ffd24a", CARDBG = "rgba(12,20,28,.88)", SUBC = "#e4eef6";
const BAD = "#e04a3a", OK = "#3ac46a";
const H = 12, IX = 60, SX = 5, SZ = 7; // şelale yüksekliği, fıçı içi seti, kıyı
let R = {};

function fallTex(E) {
  const t = canvasTex(E, 256, 512, (c, w, h) => { c.fillStyle = "#5ab0e0"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { c.fillStyle = hsh(i, 1) > 0.5 ? "rgba(255,255,255,.55)" : "rgba(200,235,255,.45)"; const x = hsh(i, 2) * w, y = hsh(i, 3) * h, ww = 2 + hsh(i, 4) * 5, hh = 80 + hsh(i, 5) * 220; c.beginPath(); c.roundRect(x, y, ww, hh, ww / 2); c.fill(); c.beginPath(); c.roundRect(x, y - h, ww, hh, ww / 2); c.fill(); } });
  t.wrapS = t.wrapT = E.THREE.RepeatWrapping; t.repeat.set(4, 2); return t;
}
function riverTex(E) {
  const t = canvasTex(E, 256, 256, (c, w, h) => { c.fillStyle = "#3a8ac8"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 4; c.lineCap = "round";
    for (let i = 0; i < 30; i++) { const x = hsh(i, 6) * w, y = hsh(i, 7) * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y + 15, x, y + 30); c.stroke(); } });
  t.wrapS = t.wrapT = E.THREE.RepeatWrapping; return t;
}
function barrel(E) {
  const { T } = E; const g = E.group(null, [0, -50, 0]); const U = g.userData;
  const WD = E.mat("#a8743e", { map: T.planks("#a8743e", 8) }), BAND = E.mat("#4a4a52");
  const body = new E.THREE.Mesh(new E.THREE.CylinderGeometry(0.42, 0.42, 1.1, 20, 1, true), E.mat("#a8743e", { map: T.planks("#a8743e", 8), side: E.THREE.DoubleSide })); body.position.y = 0.55; E.add(body, g);
  E.cyl(0.41, 0.41, 0.02, E.mat("#2a1a10"), [0, 0.7, 0], { parent: g, seg: 20 });
  E.sphere(0.44, WD, [0, 0.55, 0], { parent: g, scale: [1, 0.12, 1], seg: 18 });
  for (const y of [0.15, 0.55, 0.95]) E.cyl(0.445, 0.445, 0.07, BAND, [0, y - 0.035, 0], { parent: g, seg: 20 });
  U.lid = E.group(g, [0, 1.1, 0]); E.cyl(0.4, 0.4, 0.06, E.mat("#8a5a2e", { map: T.wood("#8a5a2e") }), [0, 0, 0], { parent: U.lid, seg: 20 });
  E.box(0.08, 0.08, 0.3, BAND, [0, 0.06, 0], { parent: U.lid });
  return g;
}

export function build(E) {
  const { THREE, S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  // uçurum bloğu (üst kıyı) + kaya yüzü
  const ROCK = E.mat("#7a7268", { map: T.stone("#7a7268") }), GR = E.mat("#6a9a4a", { map: T.grass("#6a9a4a") });
  E.box(80, H, 60, [ROCK, ROCK, GR, ROCK, ROCK, ROCK], [0, 0, -30]);
  // üst nehir + akan şelale perdesi + kenar dudağı
  R.rtex = riverTex(E); R.rtex.repeat.set(4, 16);
  E.plane(16, 60, E.mat("#ffffff", { map: R.rtex }), [0, H + 0.03, -30], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  R.ftex = fallTex(E);
  R.curtain = E.plane(16, H + 0.2, E.mat("#ffffff", { map: R.ftex }), [0, H / 2, 0.12], { noShadow: true });
  E.cyl(0.18, 0.18, 16, E.mat("#8ad0f4"), [0, H - 0.05, 0.05], { center: true, rot: [0, 0, Math.PI / 2] });
  // alt havuz + köpük + sis
  R.ptex = riverTex(E); R.ptex.repeat.set(12, 12);
  E.plane(80, 80, E.mat("#ffffff", { map: R.ptex }), [0, 0.03, 40], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 12; i++) E.sphere(0.9 + hsh(i, 8) * 0.8, E.mat("#f4faff"), [-7.5 + i * 1.35, 0.1, 0.9 + hsh(i, 9)], { scale: [1, 0.35, 0.8], seg: 12 });
  R.mist = []; for (let i = 0; i < 14; i++) { const m = E.sphere(1.2 + hsh(i, 10) * 1.2, E.flat("#f4f8ff", { transparent: true, opacity: 0.45 }), [-8 + i * 1.2, 1.0 + hsh(i, 11) * 2, 2 + hsh(i, 12) * 1.5], { seg: 12 }); m.userData.noink = true; m.castShadow = false; m.material.depthWrite = false; R.mist.push(m); }
  // kıyı kayaları, ağaçlar, tekne
  for (const [x, z, s] of [[SX, SZ, 1], [-4, 8, 1]]) E.box(4.2 * s, 0.4, 3, ROCK, [x, 0, z]);
  for (let i = 0; i < 8; i++) E.sphere(0.5 + hsh(i, 13) * 0.6, ROCK, [-12 + i * 3.4, 0.1, 3.2 + hsh(i, 14) * 1.5], { scale: [1.3, 0.6, 1], seg: 10 });
  for (let i = 0; i < 9; i++) S.tree(-22 + i * 5.5, -6 - hsh(i, 15) * 8, { s: 1.4, col: "#3f6a34" }).position.y = H;
  for (let i = 0; i < 6; i++) S.tree(-16 + i * 6.5, 16 + hsh(i, 16) * 4, { s: 1.3, col: "#4a7a3a" });
  S.clouds({ n: 6, y: 34, z: -110 });
  S.boat(1.2, 10.5, { col: "#c8503a", s: 0.4, rot: 0.3 });
  // fıçı içi kesit seti
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 2.3, 28, 1, true, Math.PI / 2, Math.PI), E.mat("#8a5a30", { map: T.planks("#8a5a30", 10), side: THREE.DoubleSide })); inner.position.set(IX, 1.15, 0); E.add(inner);
  E.cyl(1.05, 1.05, 0.06, E.mat("#6a4422"), [IX, 0, 0], { seg: 28 });
  for (const y of [0.4, 1.9]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 0.1, 28, 1, true, Math.PI / 2, Math.PI), E.mat("#4a4a52", { side: THREE.DoubleSide })); b.position.set(IX, y, 0); E.add(b); }
  const PL = ["#e88aa8", "#8ac0e8", "#f0d070", "#a8d890", "#e8a870"];
  for (let i = 0; i < 7; i++) { const a = Math.PI * (0.55 + i * 0.13); E.sphere(0.32, E.mat(PL[i % 5]), [IX + Math.cos(a) * 0.75, 0.3 + (i % 3) * 0.42, -Math.abs(Math.sin(a)) * 0.6], { scale: [1.2, 0.7, 0.9], seg: 14 }); }
  for (const x of [-0.55, 0.55]) E.sphere(0.3, E.mat(PL[(x > 0) + 2]), [IX + x, 0.25, 0.35], { scale: [1.1, 0.75, 1], seg: 14 });
  R.bar = barrel(E);
  R.lidOff = E.cyl(0.4, 0.4, 0.06, E.mat("#8a5a2e", { map: T.wood("#8a5a2e") }), [SX + 1.0, 0.4, SZ + 0.5], { seg: 20 }); R.lidOff.rotation.z = 0.25;
  R.band = E.box(0.16, 0.06, 0.02, E.mat("#f2dcc0"), [0, -50, 0], { center: true });
  E.actor("annie", { skin: "#f6dcc0", shirt: "#3a2a4a", dress: "#3a2a4a", hair: "bun", hairCol: "#b8b8b8", glasses: true, seed: 1311 });
  E.actor("genc", { skin: "#e9c3a0", shirt: "#2a8a6a", pants: "#2a3a5a", hair: "short", hairCol: "#2a1a10", seed: 1312 });
}

function reset() { hide(R.band); }
const DAYL = (X) => ({ ...X.LIGHTS.day, sunI: 1.5, el: 45, az: -30, vig: 0.3 });
const HOOK_CAM = { pos: [2.6, H + 2.5, 3.7], look: [0.2, H + 0.4, -0.6], fov: 46 };
const hookOv = (a = 1) => hookQ("FIÇIYLA NİAGARA'DAN", "DÜŞSEN YAŞAR MISIN?", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; const sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = DAYL(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, H, 0];
  reset();
  // su animasyonu (kare 0 ile son kare aynı olsun diye döngü fazı END'e bağlı)
  const ph = (f % END) / END;
  R.ftex.offset.y = ph * 12; R.rtex.offset.y = -ph * 10; R.ptex.offset.y = -ph * 6;
  R.mist.forEach((m, i) => { m.position.y = 1.2 + hsh(i, 11) * 2 + 0.3 * Math.sin(ph * Math.PI * 2 * 3 + i); });
  const annie = (x, y, z, o = {}, ff = f, ex = {}) => A.push({ id: "annie", pos: [x, y, z], scale: ex.scale, st: { blink: E.blink(ff, 1311), ...E.idle(ff, 1311), face: "determined", arms: "hang", ...o } });
  const genc = (x, z, o = {}, ff = f) => A.push({ id: "genc", pos: [x, 0.4, z], st: { blink: E.blink(ff, 1312), ...E.idle(ff, 1312), face: "think", arms: "hang", ...o } });
  const barAt = (x, y, z, rz = 0, lid = 1) => { put(R.bar, x, y, z, 0, 1); R.bar.rotation.set(0, 0.3, rz); R.bar.userData.lid.visible = lid > 0; R.bar.userData.lid.position.y = 1.1 + (1 - lid) * 0.6; };
  const hookScene = (ff) => { const p = ((ff / 26) % 1 + 1) % 1; barAt(0.2, H - 0.05, -0.55, 0.06 * Math.sin(p * Math.PI * 2)); };

  switch (sh.name) {
    case "hook": {
      hookScene(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [2.3, H + 2.3, 3.2], look: [0.2, H + 0.4, -0.6], fov: 46 }], { creep: 0 });
      overlay = all(hookOv(), note("≈50 METRE!", 1, 540, 1440, "#ffffff", BAD));
      break;
    }
    case "annie": {
      const M0 = WF(E, 20) + 12, M1 = M0 + 95, M2 = M1 + 110; // montaj: gir, sürüklen, kenar
      if (f < M0) {
        barAt(-5.2, H, -4, 0, 1);
        annie(-6.1, H, -3.6, { face: "smug", arms: "hip" });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-5.4, H + 1.3, 0.2], look: [-5.6, H + 1.0, -4], fov: 46 }, { f: M0, pos: [-5.5, H + 1.3, -0.6], look: [-5.6, H + 1.0, -4], fov: 46 }]);
        focusPt = [-5.6, H + 1, -4];
        overlay = all(bigNum("1901", 330, ACC, 170, X.back(X.span(f, sw(0) - 2, sw(0) + 6))), line("63 YAŞINDA ÖĞRETMEN", 470, "#ffffff", 80, X.span(f, sw(4) - 2, sw(4) + 5)),
          card("ANNIE TAYLOR", "Temsilî çizim", X.span(f, sw(8) - 3, sw(8) + 5)), stampTxt("İLK KİŞİ!", 1150, BAD, 110, X.span(f, sw(12) - 2, sw(12) + 6), -0.08));
      } else if (f < M1) {
        const g = X.smooth(X.span(f, M0, M0 + 22));
        barAt(-5.2, H, -4, 0, 1);
        R.bar.userData.lid.position.y = 1.1 + 1.6 * (1 - X.smooth(X.span(f, M0 + 46, M0 + 62)));
        const sink = X.smooth(X.span(f, M0 + 24, M0 + 44));
        if (f < M0 + 44) annie(-6.1 + 0.9 * g, H + 1.1 * g - 1.6 * sink, -3.6 - 0.4 * g, { face: sink > 0 ? "happy" : "determined", arms: g > 0.5 ? "up" : "hang", legs: g > 0 && g < 1 ? "walk" : "stand", phase: f / 8 }, f, { scale: 1 - 0.3 * g });
        cam = E.camAt(f, [{ f: M0, pos: [-4.6, H + 2.4, -0.4], look: [-5.3, H + 1.1, -4], fov: 46 }, { f: M1, pos: [-4.6, H + 2.6, -1.0], look: [-5.2, H + 0.9, -4], fov: 46 }]);
        focusPt = [-5.2, H + 0.6, -4];
        overlay = all(line("FIÇIYA GİRDİ", 300, "#ffffff", 120), note("KAPAK KAPANDI!", X.back(X.span(f, M0 + 60, M0 + 68)), 540, 1440, "#ffffff", "#1a4a8a"));
      } else if (f < M2) {
        const p = X.span(f, M1, M2), z = -22 + 20.5 * p, bob = 0.06 * Math.sin(f * 0.25);
        barAt(0.6 * Math.sin(p * 5), H - 0.35 + bob, z, 0.08 * Math.sin(f * 0.2));
        cam = E.camAt(f, [{ f: M1, pos: [4.5, H + 2.4, -16], look: [0, H, -21], fov: 46 }, { f: M2, pos: [4.2, H + 2.2, 4.5], look: [0, H, -2], fov: 46 }]);
        focusPt = [0, H, z];
        overlay = all(line("AKINTIYA", 300, "#ffffff", 120), line("BIRAKILDI", 415, ACC, 120, X.span(f, M1 + 6, M1 + 12)), note("ŞELALEYE DOĞRU →", X.span(f, M1 + 20, M1 + 28), 540, 1440, "#ffffff", BAD));
      } else {
        hookScene(f);
        cam = E.camAt(f, [{ f: M2, pos: [3.2, H + 2.9, 4.4], look: [0.2, H + 0.4, -0.6], fov: 46 }, { f: sh.f1, pos: [2.6, H + 2.5, 3.7], look: [0.2, H + 0.4, -0.6], fov: 46 }]);
        const n = 3 - Math.floor((f - M2) / ((sh.f1 - M2) / 3)), q = (((f - M2) / ((sh.f1 - M2) / 3)) % 1);
        overlay = all(line("KENARDA!", 300, "#ffffff", 120), bigNum(String(Math.max(1, n)), 1440, BAD, 200 * (1 + 0.25 * (1 - X.easeOut(q))), 1));
      }
      break;
    }
    case "fall": {
      const D = sw(5) - 3; // elli
      if (f < D) {
        annie(IX, 0.06, -0.15, { face: "determined", arms: "cross", legs: "sit" }, f, { scale: 0.78 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [IX, 1.25, 2.6], look: [IX, 0.85, -0.3], fov: 46 }, { f: D, pos: [IX, 1.2, 2.1], look: [IX, 0.8, -0.3], fov: 46 }]);
        focusPt = [IX, 0.8, 0]; light = { ...X.LIGHTS.interior, sunI: 0.9 };
        overlay = all(line("FIÇININ İÇİNE", 300, "#ffffff", 110), line("YASTIKLAR!", 415, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      } else {
        const t = Math.max(0, f - D - 6) / 30, y = H - 0.05 - 5.2 * t * t, z = -0.55 + 1.6 * t;
        const Sp = Math.round((D + 6) + 30 * Math.sqrt((H - 0.05) / 5.2));
        if (f < Sp) barAt(0.2, y, z, -1.2 * t);
        else { const s = (f - Sp) / 30; barAt(0.4, -0.9 + Math.min(0.5, s * 0.6) + 0.05 * Math.sin(f * 0.3), 1.6 + s * 0.4, 0.3); if (s < 0.6) FX.push({ kind: "puff", pos: [0.4, 0.8, 1.8], size: 3.2, t: Math.min(0.99, s * 1.6) }); }
        cam = E.camAt(f, [{ f: D, pos: [10, 7.5, 15], look: [0, 6, 0.5], fov: 46 }, { f: sh.f1, pos: [9, 6.5, 14], look: [0, 5.2, 0.5], fov: 46 }]);
        focusPt = [0, 6, 0];
        flash = f >= Sp ? 0.3 * (1 - X.span(f, Sp, Sp + 8)) : 0;
        overlay = all(line("≈50 METRE", 300, ACC, 130), arrow2d(150, 520, 150, 1230, "#ffffff", X.span(f, D, D + 10), 18), arrow2d(150, 1230, 150, 520, "#ffffff", X.span(f, D, D + 10), 18), note("DÜŞTÜ!", X.back(X.span(f, Sp, Sp + 8)), 540, 1440, "#ffffff", BAD));
      }
      break;
    }
    case "wound": {
      barAt(SX + 0.9, 0.4, SZ - 0.5, 0, 0);
      annie(SX - 0.1, 0.4, SZ, { face: "nervous", arms: "facepalm" });
      put(R.band, SX - 0.1, 2.06, SZ + 0.16, 0, 1); R.band.rotation.z = 0.3;
      FX.push({ kind: "stars", pos: [SX - 0.1, 2.3, SZ + 0.1], size: 0.7, t: f / 30 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 0.4, 1.7, SZ + 4.0], look: [SX + 0.2, 1.3, SZ], fov: 46 }, { f: sh.f1, pos: [SX + 0.3, 1.7, SZ + 3.7], look: [SX + 0.2, 1.3, SZ], fov: 46 }]);
      focusPt = [SX, 1.5, SZ];
      overlay = all(line("KÜÇÜK BİR YARAYLA", 300, "#ffffff", 100), line("ÇIKTI!", 415, OK, 130, X.span(f, sw(4) - 3, sw(4) + 5)), mark(true, 900, 1440, X.span(f, sw(4), sw(4) + 8), 0.8));
      break;
    }
    case "said": {
      const K = sw(3) - 2; // kimse
      barAt(SX + 0.9, 0.4, SZ - 0.5, 0, 0);
      annie(SX - 0.1, 0.4, SZ, { face: f < K ? "talk" : "angry", talk: E.talk(f), arms: f < K ? "hang" : "point", headTilt: f >= K ? 6 * Math.sin(f * 0.5) : 0 });
      put(R.band, SX - 0.1, 2.06, SZ + 0.16, 0, 1); R.band.rotation.z = 0.3;
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 0.1, 1.7, SZ + 4.0], look: [SX - 0.05, 1.3, SZ], fov: 46 }, { f: sh.f1, pos: [SX + 0.05, 1.7, SZ + 3.6], look: [SX - 0.05, 1.3, SZ], fov: 46 }]);
      focusPt = [SX, 1.6, SZ];
      overlay = all(line("SONRA ŞÖYLE DEDİ:", 300, "#ffffff", 100, X.span(f, sh.f0, sh.f0 + 6)), bubble("KİMSE BUNU BİR DAHA YAPMASIN!", X.back(X.span(f, K, K + 10)), 540, 470, "#c0302a", 64));
      break;
    }
    case "you": {
      barAt(-4 + 0.9, 0.4, 8 - 0.4, 0, 1);
      genc(-4.2, 8, { face: "think", arms: "chin" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-3.7, 1.7, 12.0], look: [-3.8, 1.3, 8], fov: 46 }, { f: sh.f1, pos: [-3.75, 1.7, 11.7], look: [-3.8, 1.3, 8], fov: 46 }]);
      focusPt = [-4, 1.4, 8];
      const Q = sw(3);
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 120), line("DENER MİYDİN?", 415, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)),
        note("DENERDİM!", X.back(X.span(f, Q - 4, Q + 4)), 290, 1440, "#ffffff", "#1a6a3a"), note("ASLA!", X.back(X.span(f, Q + 4, Q + 12)), 780, 1440, "#ffffff", BAD));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        barAt(-4 + 0.9, 0.4, 8 - 0.4, 0, 1);
        genc(-4.2, 8, { face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-3.75, 1.7, 11.7], look: [-3.8, 1.3, 8], fov: 46 }, { f: LOOP, pos: [-3.7, 1.75, 12.0], look: [-3.8, 1.3, 8], fov: 46 }]);
        focusPt = [-4, 1.4, 8];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 600, 420));
      } else {
        hookScene(f - END);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#eef6ff", 0.4 * (1 - back)), hookOv(back), note("≈50 METRE!", back, 540, 1440, "#ffffff", BAD));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// büyük ✓ / ✗ işareti (2D)
const mark = (ok, x, y, a, s = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, b = 1 + 0.15 * Math.sin(Math.min(1, a) * Math.PI); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * b, s * b); g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = ok ? OK : BAD; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.arc(0, 0, 70 * k, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 18 * k; g.beginPath();
  if (ok) { g.moveTo(-32 * k, 2 * k); g.lineTo(-8 * k, 28 * k); g.lineTo(34 * k, -24 * k); } else { g.moveTo(-28 * k, -28 * k); g.lineTo(28 * k, 28 * k); g.moveTo(28 * k, -28 * k); g.lineTo(-28 * k, 28 * k); } g.stroke(); g.restore(); };
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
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
