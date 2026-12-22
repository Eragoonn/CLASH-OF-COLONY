// PROTOTYPE - NOT FOR PRODUCTION
// ---------- Marsium roketleri: Lunait'in gövde kalıpları, tarafın kendi boyası ve kademe sayısıyla büyüyen boy ----------
// Ay filosu mavi ve gri, Mars filosu kızıl ve kum rengidir. Böylece iki oyunun roketleri mağazada karışmaz.
const LIV = {
  moon: { serce: { skin: '#f4f7ff', c1: '#2f6bff', c2: '#7fe0ff', ink: '#1b2f6e' }, atmaca: { skin: '#c4cfe8', c1: '#22388c', c2: '#5fd4ff', ink: '#16295e' }, kartal: { skin: '#232b55', c1: '#8fbcff', c2: '#f4f7ff', ink: '#cfe2ff' } },
  mars: { serce: { skin: '#fff1e2', c1: '#e5482f', c2: '#ffb84a', ink: '#6b1d14' }, atmaca: { skin: '#eeb588', c1: '#96281a', c2: '#ffe0b0', ink: '#5a1a12' }, kartal: { skin: '#5e1c18', c1: '#ff8f3d', c2: '#ffe2b8', ink: '#ffd9a8' } }
};
const PLIV = { altin: { skin: '#ffc93c', c1: '#9a6200', c2: '#fff3cf', ink: '#6b4300' }, neon: { skin: '#211a4a', c1: '#ff3ea5', c2: '#3ef0ff', ink: '#3ef0ff' }, karbon: { skin: '#2b2f3c', c1: '#ff5a3c', c2: '#e9edf8', ink: '#e9edf8' } };
const BLIV = { celik: { skin: '#a9b6cf', c1: '#3c5fa8', c2: '#e6eeff', ink: '#1b2f5e' }, titan: { skin: '#3b3668', c1: '#ffc23a', c2: '#fff3d2', ink: '#ffd874' } };
const mRC = {}, mBC = {}, MODH = MH + GP;                 // MODH: bir kademenin boyu
const liv = (kind, bo) => (bo && BLIV[bo]) || PLIV[G && G.sel.paint] || LIV[G ? G.side : 'moon'][kind];
const livKey = (kind, bo) => kind + (BLIV[bo] ? bo : '') + (G ? G.side + G.sel.paint : 'moon');
// kalıplar rengi LR tablosundan okur; boya yalnız parça yapılırken değişir
function painted(kind, bo, make) { const D = LR[kind], o = { ...D }; Object.assign(D, liv(kind, bo)); try { return make(); } finally { Object.assign(D, o); } }
/** Kademeleri ve burnu kurar. n: kademe sayısı (itici dahil). */
function mRocket(kind, bo = 'temel', n = Eco.ups(G, kind).kademe) {
  const id = livKey(kind, bo) + n; if (mRC[id]) return mRC[id];
  const r = LR[kind].r, st = [painted(kind, bo, () => lBooster(kind))]; for (let i = 1; i < n; i++) st.push(painted(kind, '', () => lModule(kind, i, r * LTAPER(i))));
  const nose = painted(kind, '', () => lNose(kind, r * LTAPER(n - 1))); let y = 0; for (const s of st) y += s.userData.h; return mRC[id] = { st, nose, y, h: y + nose.userData.h };
}
setRocket = function (kind = 'serce', bo = 'temel', n) {
  const q = mRocket(kind, bo, n); while (rocket.children.length) rocket.remove(rocket.children[0]); RST = q.st; nose = q.nose; RY = []; let y = 0;
  for (const s of RST) { RY.push(y); s.visible = true; s.scale.set(1, 1, 1); s.position.set(0, y, 0); y += s.userData.h; rocket.add(s); }
  nose.position.set(0, y, 0); rocket.add(nose, rFlame, rTrail); TOPY = y + nose.userData.h; setBooster(kind, bo);
};
setBooster = function (kind, bo) {
  const id = livKey(kind, bo); if (bBody) booster.remove(bBody); bBody = mBC[id] || (mBC[id] = painted(kind, bo, () => lBooster(kind, true))); bBody.scale.setScalar(1.35); booster.add(bBody);
  for (const l of legs) l.visible = false; for (const f of gfins) f.visible = false;
};
rFlame.children.forEach(c => c.scale.set(1.7, 1.25, 1.7));
/** Varış kapsülü: roketin burnu ve açılan dört ayak. */
function capsuleBody(kind) { return painted(kind, '', () => lNose(kind, LR[kind].r)); }
// mağaza ve hangar resimleri de aynı modellerden çekilir
function rocketFig(g, kind, n, bo) { const q = mRocket(kind, bo, n); let y = 0; for (const s of [...q.st, q.nose]) { const c = s.clone(); c.visible = true; c.scale.set(1, 1, 1); c.position.set(0, y, 0); y += s.userData.h; g.add(c); } g.rotation.set(0, -.4, -.3); }
for (const k of Eco.RKEYS) TB['r_' + k] = g => rocketFig(g, k, Eco.ROCKETS[k].n);
for (const k in Eco.BOOSTERS) TB['b_' + k] = g => { g.add(painted('serce', k, () => lBooster('serce', true))); g.rotation.set(0, -.4, -.25); };
for (const k of ['', ...Object.keys(PLIV)]) TB['p_' + k] = g => { const o = G.sel.paint; G.sel.paint = k; rocketFig(g, 'atmaca', 3); G.sel.paint = o; };

{ // coin, reklam ve başlangıç paketi resimleri
  const pc = (g, geo, c, kd, x = 0, y = 0, z = 0) => put(g, new THREE.Mesh(geo, P('moon', c, kd)), x, y, z);
  const coin = (g, x, y, z, t = 0, a = 0) => { const m = pc(g, drum(1, .3, .1, 26), 0xffc42e, 'metal', x, y, z); m.rotation.set(t, a, 0); put(m, new THREE.Mesh(drum(.68, .06, .03, 22), P('moon', 0xffe27a, 'metal')), 0, .29, 0); };
  const heap = (g, n, r, y) => { for (let i = 0; i < n; i++) { const u = i / n, q = r * Math.sqrt(1 - u); coin(g, Math.cos(i * 2.4) * q, y + u * r * .8, Math.sin(i * 2.4) * q * .7, Math.sin(i * 3) * .5, i); } };
  const screen = g => { pc(g, rb(6, 4, .5, .3), 'dark', 'hull'); pc(g, rb(5.3, 3.3, .3, .2), 0x2f7bff, 'hull', 0, 0, .22); const s = new THREE.Shape([[-.75, 1], [1.05, 0], [-.75, -1]].map(q => new THREE.Vector2(...q))); pc(g, new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2 }), 'hull', 'hull', 0, 0, .4); };
  TB.c1 = g => heap(g, 7, 1.5, 0);
  TB.c2 = g => { for (let k = 0; k < 3; k++) for (let i = 0; i < 4 + k; i++) coin(g, (k - 1) * 2.3, i * .42, k === 1 ? .9 : -.4, 0, i); heap(g, 6, 1.5, 0); };
  TB.c3 = g => { pc(g, rb(6, 2.2, 4, .35), 0x2f7bff, 'hull', 0, -1.3, 0); pc(g, rb(6.2, .5, 4.2, .14), 0xffc42e, 'metal', 0, -.3, 0); for (const x of [-2, 2]) pc(g, rb(.5, 2.4, 4.2, .12), 0xffc42e, 'metal', x, -1.3, 0); heap(g, 26, 2.6, .2); };
  TB.reklam = g => { screen(g); coin(g, 2.4, -1.7, 1.2, 1.2); g.rotation.set(-.1, -.35, 0); };
  TB.noads = g => { screen(g); const c = pc(g, new THREE.TorusGeometry(2.5, .34, 12, 44), 0xff4b3e, 'hull', 0, 0, 1.1), l = pc(g, rb(4.8, .62, .5, .15), 0xff4b3e, 'hull', 0, 0, 1.1); l.rotation.z = -.785; c.scale.set(1, 1, .8); };
  const old = TB.baslangic; TB.baslangic = g => { old(g); const o = g.children[0]; while (o.children.length) o.remove(o.children[0]); const q = new THREE.Group(); rocketFig(q, 'serce', 3); q.scale.setScalar(.62); o.add(q); };
}

// ---------- roket vitrini: hangarda ve sefer hazırlığında roket koloninin rampasında durur ----------
const HG = { key: '', t: 0, grow: 1 };
function showRocket(kind, bo, grow) { const n = Eco.ups(G, kind).kademe, k = livKey(kind, bo) + n; if (HG.key === k && !grow) return; HG.key = k; HG.grow = grow ? 0 : 1; clearFx(); setRocket(kind, bo, n); }
function hangarCam(dt) {
  HG.t += dt; const L = land(), n = RST.length;
  if (HG.grow < 1) { HG.grow = Math.min(1, HG.grow + dt / .8); const u = HG.grow, e = 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2); RST[n - 1].scale.set(.6 + .4 * e, Math.max(.01, e), .6 + .4 * e); nose.position.y = RY[n - 1] + MODH * e; }
  rocket.position.set(0, 0, 0); rocket.rotation.set(0, HG.t * .25, 0); rFlame.visible = rTrail.visible = false; if (nose) nose.userData.lamp.visible = HG.t % 1.1 < .55;
  // roket, sayfanın boş bıraktığı alana sığar; boyu uzadıkça kadrajda da büyür
  const f = L ? .8 : clamp(1 - sheetEl.offsetHeight / game.clientHeight, .2, .6), hg = 34 + TOPY * .42, a = .35 + Math.sin(HG.t * .2) * .12, d = hg / (.66 * f); if (!L) camH.userData.up = (1 - f) / 2 - .03;
  camH.position.set(Math.sin(a) * d, hg * .5 + d * .06, Math.cos(a) * d); camH.lookAt(0, TOPY * .5 + 2, 0);
}
function renderHangar() { renderScene(camH, G.side, 0, 0, false, true); }
