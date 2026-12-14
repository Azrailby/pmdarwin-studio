// Orta Çağ'da İnsanlar Dünya'yı Düz mü Sanıyordu? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica, Smithsonian.
// Gerçek kişiler temsilî karakter.
// PLAN:
// hook — uzayda düz disk Dünya, kenarından şelale gibi akan okyanus, kenara yaklaşan minik gemi; "ORTA ÇAĞ'DA İNSANLAR DÜNYA'YI DÜZ MÜ SANIYORDU?"
// myth — disk küreye dönüşür; "EFSANE!" damgası + "SONRADAN ÇIKMIŞ"
// greek — Eski Yunan avlusunda dikilitaşın gölgesini ölçen âlim; "ESKİ YUNANLILAR ÇEVRESİNİ ÖLÇTÜ"
// medieval — kütüphanede küre tutan Orta Çağ âlimi; "OKUMUŞ İNSANLAR DA BİLİYORDU"
// columbus — masada küre başında kaptan ve âlimler; 2D küçük/büyük küre; "ŞEKİL DEĞİL, BÜYÜKLÜK"
// right — itiraz eden âlimler sevinir, onay; "HAKLI OLAN İTİRAZ EDENLERDİ" + kart "Dünya, sandığından büyüktü"
// you — düşünen âlim; "SEN DE ÖYLE Mİ ÖĞRENMİŞTİN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 28, CTA_Y = 0.068;

const NAMES = ["hook", "myth", "greek", "medieval", "columbus", "right", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SP = 200, GX = 60, LX = -60;
let R = {};

function earthTex(g, w, h) { g.fillStyle = "#2a6ad0"; g.fillRect(0, 0, w, h); g.fillStyle = "#4aa05a"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(hsh(i, 1) * w, (0.2 + hsh(i, 2) * 0.6) * h, 30 + hsh(i, 3) * 60, 20 + hsh(i, 4) * 40, hsh(i, 5) * 3, 0, 7); g.fill(); } }
export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.sand("#d8c8a0"), 600, 0.25, [0, -0.02, 0]);
  // uzay: disk + küre
  const et = canvasTex(E, 1024, 512, earthTex);
  R.disc = E.group(null, [0, SP, -10]);
  const top = E.cyl(3, 3, 0.3, [E.mat("#bfe8ff"), E.mat("#ffffff", { map: et }), E.mat("#2a4a7a")], [0, 0, 0], { parent: R.disc, seg: 48 });
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; const fall = E.box(0.75, 1.2 + hsh(i, 1) * 0.8, 0.06, E.mat("#cfeeff", { transparent: true, opacity: 0.8 }), [Math.cos(a) * 3.02, -0.9 - hsh(i, 1) * 0.4, Math.sin(a) * 3.02], { parent: R.disc, center: true }); fall.rotation.y = -a + Math.PI / 2; }
  R.ship = S.boat(0, 0, { s: 0.12, col: "#7a4a2a" }); R.disc.add(R.ship); R.ship.position.set(1.8, 0.15, 1.4); R.ship.rotation.y = -0.7;
  R.globe = E.sphere(3, E.mat("#ffffff", { map: et }), [0, -50, 0], { seg: 48 });
  // Yunan avlusu (x = GX)
  for (let i = 0; i < 6; i++) E.cyl(0.28, 0.32, 4, E.mat("#f4efe4", { map: T.marble("#f4efe4") }), [GX - 3 + i * 1.2, 0, -5], { seg: 14 });
  E.box(7.5, 0.4, 1, E.mat("#f4efe4"), [GX, 4, -5]);
  E.box(0.35, 2.6, 0.35, E.mat("#d8c8a0", { map: T.stone("#d8c8a0") }), [GX + 0.7, 0, -2.2]); E.cone(0.25, 0.3, E.mat("#d8c8a0"), [GX + 0.7, 2.6, -2.2], { seg: 4 });
  const sh = E.plane(0.35, 1.6, E.mat("#5a4a3a", { transparent: true, opacity: 0.5 }), [GX + 0.7 + 0.8, 0.02, -2.2], { rot: [-Math.PI / 2, 0, Math.PI / 2] }); sh.castShadow = false;
  // kütüphane (x = LX)
  S.room({ x: LX, w: 9, d: 8, wall: T.stone("#a89878"), floor: T.planks("#6b4428"), window: true, door: false });
  for (const x of [-3.2, -1.6, 1.6, 3.2]) S.shelf(LX + x, -3.7);
  S.table(LX, -1.9, { w: 2.4, d: 1.0, col: "#5a3a1a" });
  R.desk = E.group(null, [LX, 0.95, -1.9]); E.cyl(0.04, 0.08, 0.15, E.mat("#8a6a2a"), [0, 0, 0], { parent: R.desk, seg: 10 }); E.sphere(0.28, E.mat("#ffffff", { map: et }), [0, 0.42, 0], { parent: R.desk, seg: 28 });
  E.actor("yunan", { skin: "#e9c3a0", shirt: "#f4f0e4", dress: "#f4f0e4", hair: "short", hairCol: "#5a4a3a", beard: "#5a4a3a", seed: 1341 });
  E.actor("keşiş", { skin: "#f6dcc0", shirt: "#6a4a2a", dress: "#6a4a2a", hair: "short", hairCol: "#8a6a4a", glasses: true, seed: 1342 });
  E.actor("kaptan", { skin: "#f6dcc0", shirt: "#c8b080", jacket: "#8a2a2a", pants: "#3a3a3a", hat: "bowler", hatCol: "#2a2a2a", hair: "long", hairCol: "#c8c8c8", seed: 1343 });
  E.actor("alim2", { skin: "#e9c3a0", shirt: "#3a3a6a", dress: "#3a3a6a", hair: "short", hairCol: "#e8e8e8", beard: "#e8e8e8", seed: 1344 });
}

function reset() { hide(R.globe); R.disc.visible = true; R.disc.scale.setScalar(1); }
const SPACE = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -40, el: 35, hemiI: 0.7, amb: 0.3, top: "#03051a", bot: "#1a2a5a", fog: "#03051a", fogNear: 300, fogFar: 900, sat: 1.1 });
const HOOK_CAM = { pos: [0, SP + 4.6, 1.5], look: [0, SP - 0.9, -10], fov: 50 };
const hookOv = (a = 1) => all(line("ORTA ÇAĞ'DA İNSANLAR", 300, "#ffffff", 92, a), line("DÜNYA'YI DÜZ MÜ", 410, ACC, 108, a), line("SANIYORDU?", 520, ACC, 112, a));
const stars = (f) => (g, w, h) => { g.save(); g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) { g.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i)); g.beginPath(); g.arc(hsh(i, 1) * w, hsh(i, 2) * h * 0.5, (1 + hsh(i, 3) * 2) * w / 1080, 0, 7); g.fill(); } g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = SPACE(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t) => { R.disc.rotation.y = t / 300; };

  switch (sh.name) {
    case "hook": {
      hookScene(f); R.ground.visible = false;
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, SP + 4.0, 0.5], look: [0, SP - 0.9, -10], fov: 50 }], { creep: 0 });
      overlay = all(stars(f), hookOv(1));
      break;
    }
    case "myth": {
      R.ground.visible = false;
      const m = X.smooth(X.span(f, sh.f0 + 6, sh.f0 + 30)); R.disc.rotation.y = f / 300;
      if (m < 0.5) R.disc.scale.set(1 - m, 1, 1 - m); else { R.disc.visible = false; put(R.globe, 0, SP, -10, f / 200, 0.4 + 0.6 * (m - 0.5) * 2); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SP + 4.0, 0.5], look: [0, SP - 0.9, -10], fov: 50 }, { f: sh.f1, pos: [0, SP + 0.5, 5.0], look: [0, SP - 0.5, -10], fov: 50 }]);
      overlay = all(stars(f), line("HAYIR!", 300, "#ffffff", 130, X.span(f, sh.f0, sh.f0 + 6)), stampTxt("EFSANE!", 1420, "#c02a2a", 140, X.span(f, sw(5) - 2, sw(5) + 8)), card("SONRADAN ÇIKMIŞ BİR HİKÂYE", "", X.span(f, sw(3) - 3, sw(3) + 6) * 0));
      break;
    }
    case "greek": {
      light = "golden";
      A.push({ id: "yunan", pos: [GX - 0.35, 0, -1.9], st: st(1341, { face: "think", arms: "point" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [GX + 0.3, 1.7, 2.2], look: [GX + 0.3, 1.4, -3], fov: 52 }, { f: sh.f1, pos: [GX + 0.3, 1.7, 1.8], look: [GX + 0.3, 1.4, -3], fov: 52 }]);
      focusPt = [GX, 1.4, -2];
      overlay = all(line("ESKİ YUNANLILAR", 300, "#ffffff", 104, X.span(f, sh.f0, sh.f0 + 6)), line("ÇEVRESİNİ ÖLÇTÜ!", 412, ACC, 108, X.span(f, sw(7) - 3, sw(7) + 5)), card("DÜNYA YUVARLAK", "Bunu biliyorlardı (temsilî çizim)", X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "medieval": {
      light = { ...X.LIGHTS.interior, sunI: 0.8, warm: 0.06 };
      A.push({ id: "keşiş", pos: [LX - 0.6, 0, -2.6], st: st(1342, { face: "happy", arms: "present" }) });
      R.desk.rotation.y = f / 40;
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.2, 1.7, 1.0], look: [LX - 0.2, 1.35, -3], fov: 50 }, { f: sh.f1, pos: [LX - 0.2, 1.7, 0.6], look: [LX - 0.2, 1.35, -3], fov: 50 }]);
      focusPt = [LX, 1.3, -2];
      overlay = all(line("ORTA ÇAĞ'DA OKUMUŞ", 300, "#ffffff", 92, X.span(f, sh.f0, sh.f0 + 6)), line("İNSANLAR DA BİLİYORDU", 412, ACC, 86, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "columbus": {
      light = { ...X.LIGHTS.interior, sunI: 0.8, warm: 0.06 };
      A.push({ id: "kaptan", pos: [LX - 0.7, 0, -2.7], st: st(1343, { face: "smug", arms: "point" }) });
      A.push({ id: "alim2", pos: [LX + 0.7, 0, -2.7], st: st(1344, { face: "angry", arms: "cross" }) });
      R.desk.rotation.y = f / 40;
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 1.8, 1.6], look: [LX, 1.45, -3], fov: 52 }, { f: sh.f1, pos: [LX, 1.8, 1.2], look: [LX, 1.45, -3], fov: 52 }]);
      focusPt = [LX, 1.5, -2.3];
      overlay = all(line("KOLOMB'LA TARTIŞILAN:", 300, "#ffffff", 88, X.span(f, sh.f0, sh.f0 + 6)), line("ŞEKİL DEĞİL, BÜYÜKLÜK!", 412, ACC, 88, X.span(f, sw(3) - 3, sw(3) + 5)), globes(X.span(f, sw(5) - 3, sw(5) + 8)), card("TEMSİLÎ ÇİZİM", "Kaptan ve itiraz eden âlimler", X.span(f, sh.f0 + 4, sh.f0 + 10) * (1 - X.span(f, sw(5) - 8, sw(5) - 3))));
      break;
    }
    case "right": {
      light = { ...X.LIGHTS.interior, sunI: 0.8, warm: 0.06 };
      A.push({ id: "kaptan", pos: [LX - 0.7, 0, -2.7], st: st(1343, { face: "nervous", arms: "shrug" }) });
      A.push({ id: "alim2", pos: [LX + 0.7, 0, -2.7], st: st(1344, { face: "laugh", arms: "cheer" }) });
      FX.push({ kind: "check", t: 0, pos: [LX + 0.7, 2.75, -2.6], size: 0.4 * X.back(X.span(f, sw(2) - 3, sw(2) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 1.8, 1.2], look: [LX, 1.45, -3], fov: 52 }, { f: sh.f1, pos: [LX + 0.2, 1.8, 0.9], look: [LX + 0.2, 1.45, -3], fov: 52 }]);
      focusPt = [LX, 1.5, -2.3];
      overlay = all(line("HAKLI OLAN", 300, "#ffffff", 120, X.span(f, sw(2) - 3, sw(2) + 5)), line("İTİRAZ EDENLERDİ!", 412, "#5ad07a", 104, X.span(f, sw(5) - 3, sw(5) + 5)), card("DÜNYA SANDIĞINDAN BÜYÜKTÜ", "Kolomb mesafeyi küçük hesaplamıştı", X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "you": {
      light = { ...X.LIGHTS.interior, sunI: 0.8, warm: 0.06 };
      A.push({ id: "keşiş", pos: [LX, 0, -1.3], st: st(1342, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [LX + 0.6, 2.6, -1.3], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 1.9, 2.4], look: [LX, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [LX + 0.3, 1.9, 2.0], look: [LX, 1.4, -3], fov: 50 }]);
      focusPt = [LX, 1.6, -1.3];
      overlay = all(line("SEN DE ÖYLE Mİ", 300, "#ffffff", 108), line("ÖĞRENMİŞTİN?", 415, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = { ...X.LIGHTS.interior, sunI: 0.8, warm: 0.06 };
        A.push({ id: "keşiş", pos: [LX, 0, -1.3], st: st(1342, { face: "happy", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 1.9, 2.0], look: [LX, 1.4, -3], fov: 50 }, { f: LOOP, pos: [LX + 0.2, 1.7, 2.6], look: [LX, 1.4, -3], fov: 50 }]);
        focusPt = [LX, 1.6, -1.3];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        hookScene(0); R.ground.visible = false;
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(stars(0), tint("#ffffff", 0.4 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  if (!["hook", "myth"].includes(sh.name) && !(sh.name === "cta" && f >= END - 21)) R.ground.visible = true;
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
const globes = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(80 * k, 1330 * k, 920 * k, 300 * k, 26 * k); g.fill();
  const dr = (x, r, t, c) => { g.fillStyle = "#2a6ad0"; g.strokeStyle = "#fff"; g.lineWidth = 6 * k; g.beginPath(); g.arc(x * k, 1460 * k, r * k, 0, 7); g.fill(); g.stroke(); g.fillStyle = c; g.font = FONT(900, 36 * k); g.textAlign = "center"; g.fillText(t, x * k, 1600 * k); };
  dr(300, 60, "KOLOMB'UN HESABI", "#ffb03a"); dr(740, 110, "GERÇEK DÜNYA", "#7ae07a"); g.restore(); };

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
