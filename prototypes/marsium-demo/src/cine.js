// PROTOTYPE - NOT FOR PRODUCTION
// ---------- ara sahneler: koloni kamerası, varış ve yağma ----------
const camH = new THREE.PerspectiveCamera(46, .56, 1, 250000);
const hub = { yaw: -.3, pitch: .47, dist: 392, idle: 9, id: null, x: 0, y: 0, moved: 0, fx: 0, fz: 0, fk: 0, zoom: 1, zs: 1, pts: new Map(), pd: 0 };
// yatayda ekran geniş ve alçaktır; sahneler kısa kenara sığsın diye kamera yaklaşır
const kisa = k => land() ? k : 1;
// k: hangi binaya yaklaşılacak (0: genel görünüm)
function hubCam(cam, side, dt, o = {}) {
  const f = o.focus ? 1 : 0; hub.fk += (f - hub.fk) * Math.min(1, dt * 3.5); hub.zs += (hub.zoom - hub.zs) * Math.min(1, dt * 8);
  if (o.focus) { hub.fx += (SLOT[o.focus][0] - hub.fx) * Math.min(1, dt * 5); hub.fz += (SLOT[o.focus][1] - hub.fz) * Math.min(1, dt * 5); }
  const k = hub.fk, d = (hub.dist * hub.zs * (1 - k) + 205 * k) * kisa(.58), cx = CC.x + hub.fx * k, cz = CC.z + hub.fz * k, cp = Math.cos(hub.pitch);
  // görünen alanın ortası ekranın üst yarısında kalır; alt yarı düğmelere ayrılır
  const drop = (o.drop ?? .05) * d;
  cam.position.set(cx + Math.sin(hub.yaw) * cp * d, 14 + Math.sin(hub.pitch) * d, cz + Math.cos(hub.yaw) * cp * d);
  cam.lookAt(cx + Math.sin(hub.yaw) * drop * .55, 12 - drop * .25 * (1 - k * .2) + k * 8, cz + Math.cos(hub.yaw) * drop * .55);
}
// yağma hedefi: rakip koloninin çevresinde keşif turu
let scT = 0;
function scoutCam(dt) { scT += dt; const a = -.4 + Math.sin(scT * .16) * .5, d = 400 * kisa(.6); camH.userData.up = land() ? 0 : .245; camH.position.set(CC.x + Math.sin(a) * d, 215 * kisa(.6), CC.z + Math.cos(a) * d); camH.lookAt(CC.x, 14, CC.z); }
function scenePress(e) {
  if (mode !== 'colony') { if (mode === 'arrive') arrive.t = Math.max(arrive.t, ARR.end - .2); else if (mode === 'raid') raidTap(); else if (mode === 'defend') DF.t = Math.max(DF.t, 5.2); return; }
  const p = loc(e); hub.pts.set(e.pointerId, [p.x, p.y]); if (hub.pts.size === 2) { const [a, b] = [...hub.pts.values()]; hub.pd = Math.hypot(a[0] - b[0], a[1] - b[1]); hub.moved = 99; }
  hub.id = e.pointerId; hub.x = p.x; hub.y = p.y; if (hub.pts.size === 1) hub.moved = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {}
}
function sceneDrag(e) {
  if (!hub.pts.has(e.pointerId)) return; const p = loc(e); hub.pts.set(e.pointerId, [p.x, p.y]); hub.idle = 0;
  if (hub.pts.size === 2) { const [a, b] = [...hub.pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (hub.pd > 0) hub.zoom = clamp(hub.zoom * hub.pd / d, .5, 1.35); hub.pd = d; return; }
  if (hub.id !== e.pointerId) return; const dx = p.x - hub.x, dy = p.y - hub.y; hub.x = p.x; hub.y = p.y; hub.moved += Math.abs(dx) + Math.abs(dy); hub.yaw -= dx * .006; hub.pitch = clamp(hub.pitch + dy * .004, .16, 1.15);
}
// sahnede bir binaya dokununca paneli açılır
function sceneRelease(e) {
  if (!hub.pts.delete(e.pointerId)) return; hub.pd = 0; if (hub.pts.size) { const [id, q] = [...hub.pts][0]; hub.id = id; hub.x = q[0]; hub.y = q[1]; return; }
  if (hub.id !== e.pointerId) return; hub.id = null; if (hub.moved >= 6 || e.type === 'pointercancel') return; if (closeSheet()) return;
  if (!$('talk').hidden) return nextTalk();
  const p = loc(e), r = { width: ORI.W, height: ORI.H }, X = p.x / ORI.W * 2 - 1, Y = 1 - p.y / ORI.H * 2; let best = null, bd = .16;
  for (const k of Eco.BKEYS) for (const u of [.2, .6]) { tmpV.set(CC.x + SLOT[k][0], COLS[G.side].top[k] * u, CC.z + SLOT[k][1]).project(camH); const d = Math.hypot((tmpV.x - X) * r.width / r.height, tmpV.y - Y); if (d < bd) { bd = d; best = k; } } if (best) { Snd.wake(); Snd.play('ui'); openBuild(best); }
}
cv.addEventListener('wheel', e => { if (mode !== 'colony') return; e.preventDefault(); hub.zoom = clamp(hub.zoom * (1 + e.deltaY * .001), .5, 1.35); hub.idle = 0; }, { passive: false });

// keep: vitrindeki roket görünür kalır
function renderScene(cam, w, sx, sy, isSun, keep) {
  world = w; rocket.visible = !!keep; booster.visible = rocks.visible = ringM.visible = ringDot.visible = false; showWorld(w); setEnv(cam, WORLDS[w]); sunAt(sx, 0, sy);
  if (sx === CC.x || isSun) colonyLight(w, sx, sy, isSun || 0);
  glowPts.uniforms.h.value = cv.height * (mode === 'route' && !land() ? .5 : 1) / (2 * Math.tan(cam.fov * Math.PI / 360)); R3.render(scene, cam);
}
// koloni ışığı: alçak yan güneş, uzun gölge ve renkli dolgu
const CLIGHT = { moon: { sun: 0xfff4e2, si: 1.02, sky: 0x8ea6ff, gnd: 0x343b66, hi: .5, bg: 0x101a40, fog: [420, 4200] }, mars: { sun: 0xffd9ae, si: 1.02, sky: 0xffb28a, gnd: 0x4a1f22, hi: .46, bg: 0xb8684a, fog: [360, 3600] } };
function colonyLight(w, x, z, y) { const L = CLIGHT[w]; if (!L) return; sun.position.set(x - 300, y + 330, z + 210); sun.target.position.set(x, y, z); sun.color.setHex(L.sun); sun.intensity = L.si; hemi.color.setHex(L.sky); hemi.groundColor.setHex(L.gnd); hemi.intensity = L.hi; if (!y) { skyC.setHex(L.bg); scene.fog.color.copy(skyC); scene.fog.near = L.fog[0]; scene.fog.far = L.fog[1]; } }
function fullView(cam) {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
  const sz = R3.getSize(tmpV2); if (sz.x !== w || sz.y !== h) R3.setSize(w, h, false);
  R3.setScissorTest(false); R3.setViewport(0, 0, w, h); cam.aspect = w / h; const up = cam.userData.up || 0, sx = cam.userData.sx || 0; if (up || sx) cam.setViewOffset(w, h, Math.round(sx * w), Math.round(up * h), w, h); else if (cam.view) cam.clearViewOffset(); cam.updateProjectionMatrix(); return true;
}

// ---------- varış: kapsül hedefe iner, yük boşalır ----------
const lander = new THREE.Group(); scene.add(lander); lander.visible = false;
const lFlame = flameMesh(1.7), lLegs = []; let lBody = null;
const cargoG = new THREE.Group(); scene.add(cargoG); cargoG.visible = false;
const ARR = { down: 3.1, out: 3.6, end: 6.2 };
const arrive = { t: 0, on: false, cb: null, m: null, items: [] };
function startArrive(m, cb) {
  Object.assign(arrive, { t: 0, m, cb, landed: false }); mode = 'arrive'; world = m.dest === 'ally' ? G.side : m.dest; if (m.dest === 'ally') syncStation(G.side, Eco.station(G).lv);
  while (lander.children.length) lander.remove(lander.children[0]); lLegs.length = 0;
  const lr = LR[m.rocket].r; lBody = capsuleBody(m.rocket); lander.add(lBody, lFlame);
  for (let k = 0; k < 4; k++) { const p = new THREE.Group(); p.rotation.y = k * 1.571 + .785; const a = new THREE.Group(); a.position.set(lr * .95, 3, 0); p.add(a); put(a, mesh(G3.box(.5, 6, .7), 0x34304a), 0, -3, 0); lander.add(p); lLegs.push(a); }
  lander.scale.setScalar(1.7); lFlame.visible = true;
  while (cargoG.children.length) cargoG.remove(cargoG.children[0]); arrive.items = [];
  const add = (o, i, n, r) => { cargoG.add(o); const a = .55 + i / Math.max(1, n) * 2.6; arrive.items.push({ o, x: Math.sin(a) * r, z: Math.cos(a) * r, d: i * .09 }); };
  const S1 = LOOK[G.side], nk = Math.min(9, Math.ceil(m.kol / 2)), nm = Math.min(9, Math.ceil(m.mal / 5)), no = Math.min(16, Math.ceil(m.ore / 4));
  for (let i = 0; i < nk; i++) { const o = new THREE.Group(); const q = (geo, c, kd, y, z) => put(o, mesh(geo, P(G.side, c, kd)), 0, y, z); q(turn([[.01, 0], [.9, 0], [1.2, .8], [1.15, 2.4], [.7, 3.1], [.01, 3.2]], 12), 'hull', 'hull', .3, 0); q(new THREE.SphereGeometry(1.2, 16, 12), 'hull', 'hull', 4.3, 0); q(new THREE.SphereGeometry(.98, 14, 10), 0xffb938, 'metal', 4.3, .42); q(rb(1.5, 2, .9, .25), 'trim', 'hull', 2.2, -1.2); add(o, i, nk, 19); }
  for (let i = 0; i < nm; i++) { const o = new THREE.Group(); put(o, mesh(rb(4, 3.4, 4, .4), P(G.side, i % 2 ? 0xe8a53a : 0xd98f3a)), 0, 1.7, 0); put(o, mesh(rb(4.3, .7, 4.3, .2), P(G.side, 'trim')), 0, 1.8, 0); put(o, mesh(rb(.7, 3.6, 4.3, .2), P(G.side, 'dark')), 0, 1.7, 0); add(o, i, nm, 27); }
  for (let i = 0; i < no; i++) { const o = new THREE.Group(); crystal(o, 0, 0, 0, 1.7 + i % 3 * .4, P(G.side, 'ore', 'gem')); add(o, i, no, 18 + i % 2 * 7); }
  cargoG.visible = false; clearFx();
}
function updateArrive(dt) {
  const A = arrive; A.t += dt; if (A.m.dir === 'ally') return updateDock(dt); const u = clamp(A.t / ARR.down), e = 1 - Math.pow(1 - u, 2.2), y = 1.4 + 210 * (1 - e);
  lander.visible = true; lander.position.set(0, y + 1.4, 0); lFlame.visible = u < 1; lFlame.scale.set(1, R(.8, 1.15), 1);
  for (const l of lLegs) l.rotation.z = -.62 * clamp(u * 3 - 1);
  if (u < 1 && y < 60) { const q = R(0, 6.283); puff(tmpV.set(Math.cos(q) * 7, 2, Math.sin(q) * 7), tmpV2.set(Math.cos(q) * 30, 3, Math.sin(q) * 30), 4, WORLDS[A.m.dest].dust); }
  Snd.engine(u < 1 ? .5 : 0);
  if (u >= 1 && !A.landed) { A.landed = true; cargoG.visible = true; Snd.play('land'); pop(A.m.dir === 'mine' ? `${fmt(A.m.ore)} ${oreName()} Liman'da!` : `${cargoText(A.m)} ulaştı!`, '#4ee07a'); burst(tmpV.set(0, 26, 0), 46, 1.3, .5, WORLDS[A.m.dest].dust); }
  for (const i of A.items) { const k = clamp((A.t - ARR.down - .25 - i.d) / .8), s = k * k * (3 - 2 * k); i.o.position.set(i.x * s, 1.4 + Math.sin(k * 3.14) * 7, i.z * s); i.o.scale.setScalar(Math.max(.01, s)); if (k >= 1 && A.m.kol) i.o.position.y += Math.abs(Math.sin(A.t * 6 + i.d * 40)) * .7; }
  const a = .02 + A.t * .05, d = (142 - u * 20) * kisa(.72), cy = Math.max(12, y * .8); camH.position.set(Math.sin(a) * d, cy + 26, Math.cos(a) * d); camH.lookAt(0, Math.max(6, y + 2), 0);
  if (A.t >= ARR.end) { const cb = A.cb; A.cb = null; if (cb) cb(); }
}
function endArrive() { lander.visible = cargoG.visible = false; lander.rotation.set(0, 0, 0); }

// ---------- ittifak istasyonu: yörüngede, seviyesiyle büyür ----------
const STA = { y: 24000, g: null, key: '' };
function syncStation(side, lv) {
  const key = side + lv; if (STA.key === key) return; if (STA.g) { WORLDS[STA.side].g.remove(STA.g); STA.g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const g = new THREE.Group(), list = g.userData.live = [], { Q, k, lamp, spot } = kitFor(g, side); g.userData.live = list; STA.key = key; STA.side = side; STA.g = g; g.position.set(CC.x, STA.y, CC.z);
  const can = (r, len, x, y, z, ax, c = 'hull') => { const m = k(turn([[.01, 0], [r * .7, 0], [r, r * .4], [r, len - r * .4], [r * .7, len], [.01, len]], 28), c, 'hull', x, y, z); if (ax === 'x') m.rotation.z = -Math.PI / 2; if (ax === 'z') m.rotation.x = Math.PI / 2; for (const u of [.2, .8]) { const t = k(new THREE.TorusGeometry(r + .05, .35, 8, 30), 'trim', 'hull', x + (ax === 'x' ? len * u : 0), y + (ax ? 0 : len * u), z + (ax === 'z' ? len * u : 0)); if (!ax) t.rotation.x = Math.PI / 2; if (ax === 'x') t.rotation.y = Math.PI / 2; } return m; };
  can(6, 26, 0, -13, 0); for (const y of [-6, 0, 6]) for (let i = 0; i < 10; i++) { const a = i * .628; const q = lamp(G3.box(1.7, 1.3, .3), Q.warm, Math.sin(a) * 6, y, Math.cos(a) * 6); q.rotation.y = a; } spot(0, 0, 7, 40, Q.warm);
  k(turn([[.01, 0], [4, 0], [2.6, 3], [2.6, 5], [.01, 5]], 24), 'dark', 'hull', 0, 13, 0); lamp(new THREE.TorusGeometry(2.8, .3, 8, 26), 0x4ee07a, 0, 18, 0).rotation.x = Math.PI / 2; spot(0, 18.4, 0, 22, 0x4ee07a);
  // güneş panelleri
  const cell = P(side, 0x20409a, 'metal'), pan = (x, y) => { const s = Math.sign(x); k(rb(18, .9, .9, .2), 'metal', 'metal', s * 14, y, 0); for (const z of [-1, 1]) { const b = put(g, new THREE.Mesh(rb(22, .5, 9, .15), P(side, 'hull')), x + s * 8, y, z * 5.4); for (let i = 0; i < 6; i++) put(b, new THREE.Mesh(G3.box(3.1, .6, 8), cell), -9 + i * 3.6, 0, 0); } }; pan(26, 0); pan(-26, 0);
  if (lv > 0) { can(4, 18, 5, -8, 0, 'z'); can(4, 14, -4, 7, 5, 'z', 'hull2'); spot(5, -8, 19, 14); }
  if (lv > 1) { pan(26, -16); pan(-26, -16); k(rb(1.4, 20, 1.4, .3), 'metal', 'metal', 0, -20, 0); can(4.6, 10, 0, -34, 0); }
  if (lv > 2) { const h = put(g, new THREE.Group()); list.push(h); const add = (geo, c, kd, x = 0, y = 0, z = 0) => put(h, mesh(geo, P(side, c, kd)), x, y, z); add(new THREE.TorusGeometry(30, 3, 16, 90), 'hull', 'hull').rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(30, 3.15, 6, 90, 6.283), 'trim', 'hull', 0, 0, 0).scale.set(1, 1, .18); h.children[1].rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = i * 1.047, b = add(rb(24, 1.6, 1.6, .4), 'metal', 'metal', Math.cos(a) * 17, 0, Math.sin(a) * 17); b.rotation.y = -a; } for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283, q = put(h, new THREE.Mesh(G3.box(1.9, 1.1, .4), glow(i % 5 ? Q.warm : Q.acc)), Math.sin(a) * 33, 0, Math.cos(a) * 33); q.rotation.y = a; } g.userData.halo = h; }
  if (lv > 3) { const d = put(g, new THREE.Mesh(new THREE.SphereGeometry(9, 40, 20, 0, 6.284, 0, 1.571), dome(side)), 0, -39.4, 0); d.rotation.x = Math.PI; d.renderOrder = 4; list.push(d); k(drum(9, 1, .3, 30), 0x6fb55a, 'matte', 0, -39.6, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 2 + i * .7; k(new THREE.IcosahedronGeometry(1.4, 1), 0x57b45e, 'matte', Math.cos(a) * r, -41, Math.sin(a) * r); } spot(0, -44, 0, 40, 0x9dffb0); }
  if (lv > 4) { for (const s of [-1, 1]) { can(5, 24, s * 14, 14, -4); k(rb(16, 2, 2, .5), 'metal', 'metal', s * 8, 16, -4); lamp(new THREE.OctahedronGeometry(3, 0), Q.ore, s * 14, 43, -4); spot(s * 14, 43, -4, 40, Q.ore); } }
  bake(g); g.add(glowSet(g.userData.glows)); WORLDS[side].g.add(g); g.visible = false;
}
// istasyonun arkası: yıldızlar ve aşağıda kavisli gezegen
const SKYG = {};
for (const [k, c, a] of [['moon', 0x9aa6cc, 0x7fb4ff], ['mars', 0xb9583a, 0xffa070]]) {
  const g = new THREE.Group(), p = [], cl = []; for (let i = 0; i < 1400; i++) { const u = R(-1, 1), q = R(0, 6.283), r = Math.sqrt(1 - u * u), b = R(.35, 1); p.push(Math.cos(q) * r * 30000, u * 30000, Math.sin(q) * r * 30000); cl.push(b, b, b); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 2.4, sizeAttenuation: false, vertexColors: true, fog: false })));
  const t = soilTex(k)[0]; t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 7); const pl = put(g, new THREE.Mesh(new THREE.SphereGeometry(5000, 96, 64), new THREE.MeshStandardMaterial({ map: t, color: c, roughness: 1, fog: false })), 0, -5260, 0); pl.rotation.z = 1.2;
  put(g, new THREE.Mesh(new THREE.SphereGeometry(5160, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(a) } }, vertexShader: NV, fragmentShader: 'uniform vec3 c;varying vec3 vN,vV,vP;void main(){float d=abs(dot(normalize(vN),vV));gl_FragColor=vec4(c,smoothstep(0.,.36,d)*.75);}' })), 0, -5260, 0);
  g.visible = false; scene.add(g); SKYG[k] = g;
}
let staT = 0;
function stationCam(dt, high) { staT += dt; const a = .5 + staT * .06, d = 168 * kisa(.74); STA.g.visible = true; if (STA.g.userData.halo) STA.g.userData.halo.rotation.y += dt * .14; camH.userData.up = high; camH.position.set(CC.x + Math.sin(a) * d, STA.y + (high > 0 ? 78 : 34), CC.z + Math.cos(a) * d); camH.lookAt(CC.x, STA.y, CC.z); }
function renderStation() {
  const w = WORLDS[STA.side].g, vis = w.children.map(o => o.visible), k = SKYG[STA.side]; world = STA.side; booster.visible = rocket.visible = rocks.visible = ringM.visible = ringDot.visible = false; showWorld(STA.side); setEnv(camH, WORLDS[STA.side]);
  for (const o of w.children) o.visible = o === STA.g; k.visible = true; k.position.set(CC.x, STA.y, CC.z); colonyLight(STA.side, CC.x, CC.z, STA.y); hemi.intensity = .34; skyC.setHex(0x060818); scene.fog.near = 9e4; scene.fog.far = 1e5;
  glowPts.uniforms.h.value = cv.height / (2 * Math.tan(camH.fov * Math.PI / 360)); R3.render(scene, camH); k.visible = false; w.children.forEach((o, i) => { o.visible = vis[i]; }); STA.g.visible = false;
}
// ittifak seferi: kapsül istasyonun üst kapısına yanaşır
function updateDock(dt) {
  const A = arrive, u = clamp(A.t / 3.4), e = 1 - Math.pow(1 - u, 2.4), y = STA.y + 19 + 150 * (1 - e); stationCam(dt, -.16 * (1 - u * .5)); lander.visible = true; lander.position.set(CC.x + 60 * (1 - e), y, CC.z + 40 * (1 - e)); lander.rotation.z = -.5 * (1 - e);
  lFlame.visible = u < .92 && Math.sin(A.t * 22) > -.4; lFlame.scale.set(.6, R(.3, .5), .6); for (const l of lLegs) l.rotation.z = 0; Snd.engine(u < .92 ? .25 : 0);
  if (u >= 1 && !A.landed) { A.landed = true; Snd.play('land'); pop(`${fmt(A.m.mal)} malzeme istasyonda!`, '#4ee07a'); burst(tmpV.set(CC.x, STA.y + 20, CC.z), 30, .8, -1e9, 0xffffff); }
  if (A.t >= 5.4) { const cb = A.cb; A.cb = null; if (cb) cb(); }
}

// ---------- yağma: dronlar rakibin deposuna sırayla dalar ----------
const RD = { ph: 'off', i: 0, n: 3, t: 0, ring: null, loot: 0, caught: false, armor: false, tg: null, kind: 'week' };
const DR = {}; let drones = [];
for (const sd of ['moon', 'mars']) DR[sd] = Array.from({ length: 5 }, () => {
  const { g: d, pr, eye } = droneMesh(sd), rv = Eco.SIDES[sd].rival, box = put(d, new THREE.Group(), 0, -3.4, 0); for (const [a, b] of [[-.8, .6], [.8, .2], [0, -.9]]) crystal(box, 0, a, b, 1.2, P(rv, 'ore', 'gem')).position.y = 0; box.visible = false;
  const beam = put(d, new THREE.Mesh(new THREE.ConeGeometry(4.4, 15, 24, 1, true), new THREE.MeshBasicMaterial({ color: PAL[sd].acc, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })), 0, -8.6, 0); beam.visible = false; beam.renderOrder = 5;
  d.add(glowSet([[0, .1, 4.4, 9, PAL[sd].acc], [0, -1.4, 0, 12, PAL[sd].acc]])); d.scale.setScalar(.8); d.visible = false; scene.add(d); return { g: d, pr, box, eye, beam, st: 'wait', t: 0 };
});
const zapM = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); zapM.visible = false; scene.add(zapM); let zapT = 0;
// kalkan kulesinden drona enerji atışı
function zap(side, to) { const c = COLS[side], y = (c.top.kalkan || 30) - 14; tmpV.set(CC.x + SLOT.kalkan[0], y, CC.z + SLOT.kalkan[1]); tmpV2.copy(to).sub(tmpV); zapM.position.copy(tmpV).addScaledVector(tmpV2, .5); zapM.scale.set(1, tmpV2.length(), 1); zapM.quaternion.setFromUnitVectors(UP, tmpV2.normalize()); zapM.material.color.setHex(PAL[side].acc); zapM.visible = true; zapT = .28; }
const depotY = c => (c.top.depo || 20) - 4;
function spinDrones(dt) { zapT -= dt; if (zapT <= 0) zapM.visible = false; for (const d of drones) for (const p of d.pr) p.rotation.z += dt * 30; }
function startRaid(tg, kind) {
  const rv = tg.side; syncColony(rv, tg.b, tg.pop, clamp(tg.ore / 650 * 1.2 + .3, .3, .95)); drones = DR[G.side].slice(0, kind === 'rev' ? 3 : Eco.drones(G));
  Object.assign(RD, { ph: 'intro', i: 0, n: drones.length, t: 0, loot: 0, caught: false, ring: null, tg, kind, armor: kind !== 'try' && G.fx.zirh > 0 }); mode = 'raid'; world = rv; clearFx(); $('pops').innerHTML = '';
  for (const d of drones) { d.st = 'wait'; d.t = 0; d.g.visible = true; d.g.rotation.set(0, 0, 0); d.box.visible = d.beam.visible = false; }
}
function nextDrone() { RD.ph = 'ring'; const q = Eco.raidRing(RD.i, RD.tg.b.kalkan); RD.ring = { kind: 'raid', i: RD.i, t: 0, T: q.T, bar: 0, z: q.z }; drones[RD.i].st = 'dive'; drones[RD.i].t = 0; }
function raidTap() {
  if (RD.ph !== 'ring' || !RD.ring) return;
  const q = Logic.grade(RD.ring.bar, RD.ring.z), ok = q !== 'early'; raidHit(ok, q);
}
function raidHit(ok, q) {
  const d = drones[RD.i]; RD.ring = null; RD.t = 0; d.beam.visible = false;
  if (ok) { let n = Eco.raidLoot(G, RD.tg, RD.i); n = Math.round(n * (q === 'perfect' ? 1.25 : q === 'great' ? 1.1 : 1)); RD.loot += n; d.st = 'out'; d.t = 0; d.box.visible = true; RD.i++; RD.ph = 'got'; Snd.hit(q, RD.i); ringHitFx(q, 0, 0); pop(`Dron ${RD.i}: +${n} ${Eco.SIDES[RD.tg.side].ore}`, '#4ee07a'); }
  else if (RD.armor) { RD.armor = false; G.fx.zirh = Math.max(0, G.fx.zirh - 1); save(); zap(RD.tg.side, d.g.position); Snd.play('zap'); shake = .4; ringHitFx(q || 'late', 0, 0); d.st = 'wait'; RD.ph = 'retry'; pop('Dron zırhı darbeyi tuttu. Aynı dron yeniden dalıyor', '#ffd23f'); }
  else { d.st = 'hit'; d.t = 0; RD.caught = true; RD.ph = 'fail'; zap(RD.tg.side, d.g.position); Snd.play('zap'); Snd.boom(.5); shake = .8; ringHitFx(q || 'late', 0, 0); burst(tmpV.copy(d.g.position), 40, 1.1, 3); pop(q === 'early' ? 'Erken daldı, kule vurdu!' : 'Geç kaldı, kule vurdu!', '#ff6b5e'); }
}
function updateRaid(dt) {
  RD.t += dt; const dx = CC.x + SLOT.depo[0], dz = CC.z + SLOT.depo[1], top = depotY(COLS[RD.tg.side]);
  if (RD.ph === 'intro' && RD.t > 2.6) nextDrone(); if (RD.ph === 'retry' && RD.t > 1.3) nextDrone();
  if (RD.ph === 'ring') { const r = RD.ring; r.t += dt; r.bar = Math.min(1, r.t / r.T); if (r.t >= r.T + Logic.C.GRACE) raidHit(false, 'late'); }
  if (RD.ph === 'got' && RD.t > 1.15) { if (RD.i >= RD.n) { RD.ph = 'end'; showRaidEnd(); } else { RD.ph = 'ask'; showRaidAsk(); } }
  if (RD.ph === 'fail' && RD.t > 1.7) { RD.ph = 'end'; showRaidEnd(); }
  drones.forEach((d, i) => {
    d.t += dt; const g = d.g, sd = (i % 3 - 1) * 17 + (i > 2 ? 8 : 0), hx = dx + 30 + .81 * sd, hy = 54 + (i > 2 ? 12 : 0) + Math.sin(RD.t * 1.7 + i) * 2.4, hz = dz + 45 - .58 * sd;
    if (d.st === 'wait') { tmpV.set(hx, hy, hz); if (RD.ph === 'intro') tmpV.z += 160 * Math.pow(1 - clamp(RD.t / 2.4), 2); g.position.lerp(tmpV, RD.ph === 'intro' ? 1 : Math.min(1, dt * 4)); g.rotation.set(.12, 3.6, 0); }
    else if (d.st === 'dive' && RD.ring) { const k = RD.ring.bar, a = k * 5.2 + i; tmpV.set(dx + Math.cos(a) * 23 * (1 - k * .75), top + 34 - 20 * k * k, dz + Math.sin(a) * 23 * (1 - k * .75) + 10 * (1 - k)); g.position.lerp(tmpV, Math.min(1, dt * 5)); g.rotation.set(.3, -a, 0); d.beam.visible = k > .45; d.beam.material.opacity = .1 + .22 * k; }
    else if (d.st === 'out') { const k = clamp(d.t / 1.6); tmpV.set(dx + 60 + 130 * k, top + 30 + 90 * k, dz + 130 * k); g.position.lerp(tmpV, Math.min(1, dt * 3)); g.rotation.set(-.2, .8, 0); }
    else if (d.st === 'hit') { g.position.y = Math.max(4, g.position.y - dt * 26 * Math.min(1, d.t)); g.rotation.z += dt * 5 * Math.max(0, 1.4 - d.t); if (Math.random() < .5) puff(g.position, tmpV2.set(R(-4, 4), 10, R(-4, 4)), 1.4, 0x6b6680); }
  }); spinDrones(dt);
  const intro = RD.ph === 'intro' ? 1 - clamp(RD.t / 2.6) : 0, ie = intro * intro, a = .62 + Math.sin(RD.t * .15) * .08 - ie * .9; let sx = 0, sy = 0; if (shake > 0) { shake = Math.max(0, shake - dt * 1.2); sx = R(-1, 1) * shake * 1.6; sy = R(-1, 1) * shake * 1.6; }
  const dd = (165 + ie * 190) * kisa(.8); camH.position.set(dx + Math.sin(a) * dd + sx, 92 * kisa(.85) + ie * 70 + sy, dz + Math.cos(a) * dd); camH.lookAt(dx * (1 - ie) + CC.x * ie, 26, dz * (1 - ie) + CC.z * ie);
}
function endRaid() { RD.ph = 'off'; DF.on = false; zapM.visible = false; for (const s in DR) for (const d of DR[s]) d.g.visible = false; }

// ---------- sana gelen akın: kalkan ya da kule karşılar, yoksa depoya dalarlar ----------
const DF = { on: false, t: 0, r: null, cb: null, st: 0 };
function startDefend(r, cb) {
  const s = Eco.SIDES[G.side].rival; drones = DR[s].slice(0, 3); Object.assign(DF, { on: true, t: 0, r, cb, st: 0 }); mode = 'defend'; world = G.side; clearFx(); $('hub').hidden = $('tags').hidden = true; $('pops').innerHTML = '';
  syncColony(G.side, G.b, G.pop, G.ore / Eco.oreCap(G), G.jobs.map(j => j.k), r.kind === 'kalkan' || Eco.shieldOn(G) && r.kind !== 'yağma'); if (r.kind === 'kalkan') { COLS[G.side].shOn = true; COLS[G.side].shK = 1; }
  for (const d of drones) { d.st = 'in'; d.g.visible = true; d.box.visible = d.beam.visible = false; } pop(`${r.name} dronları geliyor!`, '#ff8a3d'); Snd.play('alarm');
}
function updateDefend(dt) {
  DF.t += dt; const t = DF.t, c = COLS[G.side], k = DF.r.kind, dx = CC.x + SLOT.depo[0], dz = CC.z + SLOT.depo[1], top = depotY(c), stop = k === 'kalkan' ? .62 : k === 'kule' ? .8 : 1;
  drones.forEach((d, i) => { const g = d.g, q = clamp((t - .3 - i * .25) / 2.4) * stop, e = q * (2 - q) ; if (d.st === 'in') { g.position.set(dx + 130 * (1 - e) + (i - 1) * 13, top + 12 + 90 * (1 - e), dz + 150 * (1 - e) + (i % 2) * 9); g.rotation.set(.25, 3.9, 0);
      if (q >= stop) { if (k === 'kalkan') { tmpV.copy(g.position).sub(tmpV2.set(CC.x, 2, CC.z)); shieldHit(c, tmpV.x / c.shield.scale.x, tmpV.y / c.shield.scale.y, tmpV.z / c.shield.scale.z); d.st = 'bo'; Snd.play('zap'); shake = .4; burst(tmpV2.copy(g.position), 16, .7, 3); } else if (k === 'kule') { zap(G.side, g.position); d.st = 'fall'; Snd.play('zap'); burst(tmpV2.copy(g.position), 18, .8, 3); } else { d.st = 'grab'; d.beam.visible = true; } d.t = 0; } }
    d.t += dt; if (d.st === 'bo') { g.position.x += dt * (60 + i * 14); g.position.y += dt * 26; g.position.z += dt * 80; g.rotation.z += dt * 7; } if (d.st === 'fall') { g.position.y = Math.max(5, g.position.y - dt * 40 * d.t); g.rotation.z += dt * 6 * Math.max(0, 1.3 - d.t); if (Math.random() < .4) puff(g.position, tmpV2.set(0, 9, 0), 1.3, 0x6b6680); }
    if (d.st === 'grab' && d.t > .9) { d.st = 'out'; d.beam.visible = false; d.box.visible = k === 'yağma'; d.t = 0; } if (d.st === 'out') { g.position.x += dt * 50 * d.t; g.position.y += dt * 34 * d.t; g.position.z += dt * 70 * d.t; } }); spinDrones(dt);
  const a = .5 + t * .03, dd = 350 * kisa(.6); shake = Math.max(0, shake - dt * 1.2); camH.position.set(CC.x + Math.sin(a) * dd + R(-1, 1) * shake * 1.4, 170 * kisa(.62), CC.z + Math.cos(a) * dd); camH.lookAt(CC.x + 44, 22, CC.z - 18);
  if (t > 5.6 && DF.cb) { const cb = DF.cb; DF.cb = null; endRaid(); cb(); }
}
