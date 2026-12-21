// ---------- ara sahneler: koloni kamerası, varış ve yağma ----------
const camH = new THREE.PerspectiveCamera(46, .56, 1, 250000);
const hub = { yaw: -.32, pitch: .43, dist: 318, idle: 9, id: null, x: 0, y: 0, moved: 0, fx: 0, fz: 0, fk: 0, zoom: 0 };
// k: hangi binaya yaklaşılacak (0: genel görünüm)
function hubCam(cam, side, dt, o = {}) {
  const f = o.focus ? 1 : 0; hub.fk += (f - hub.fk) * Math.min(1, dt * 3.5);
  if (o.focus) { hub.fx += (SLOT[o.focus][0] - hub.fx) * Math.min(1, dt * 5); hub.fz += (SLOT[o.focus][1] - hub.fz) * Math.min(1, dt * 5); }
  const k = hub.fk, d = (hub.dist + 12 * Eco.colony(G).lv) * (1 - .42 * k), cx = CC.x + hub.fx * k, cz = CC.z + hub.fz * k, cp = Math.cos(hub.pitch);
  // görünen alanın ortası ekranın üst yarısında kalır; alt yarı düğmelere ayrılır
  const drop = (o.drop ?? .06) * d;
  cam.position.set(cx + Math.sin(hub.yaw) * cp * d, 14 + Math.sin(hub.pitch) * d, cz + Math.cos(hub.yaw) * cp * d);
  cam.lookAt(cx + Math.sin(hub.yaw) * drop * .55, 8 - drop * .25 * (1 - k * .2), cz + Math.cos(hub.yaw) * drop * .55);
}
function scenePress(e) { if (mode !== 'colony') { if (mode === 'arrive') arrive.t = Math.max(arrive.t, ARR.end - .2); else if (mode === 'raid') raidTap(); return; } hub.id = e.pointerId; hub.x = e.clientX; hub.y = e.clientY; hub.moved = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} }
function sceneDrag(e) { if (hub.id !== e.pointerId) return; const dx = e.clientX - hub.x, dy = e.clientY - hub.y; hub.x = e.clientX; hub.y = e.clientY; hub.moved += Math.abs(dx) + Math.abs(dy); hub.yaw -= dx * .006; hub.pitch = clamp(hub.pitch + dy * .004, .2, 1.1); hub.idle = 0; }
function sceneRelease(e) { if (hub.id === e.pointerId) { hub.id = null; if (hub.moved < 6) closeSheet(); } }

function renderScene(cam, w, sx, sy, isSun) {
  world = w; booster.visible = rocket.visible = rocks.visible = ringM.visible = ringDot.visible = false; showWorld(w); setEnv(cam, WORLDS[w]); sunAt(sx, 0, sy); R3.render(scene, cam);
}
function fullView(cam) {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
  const sz = R3.getSize(tmpV2); if (sz.x !== w || sz.y !== h) R3.setSize(w, h, false);
  R3.setScissorTest(false); R3.setViewport(0, 0, w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); return true;
}

// ---------- varış: kapsül hedefe iner, yük boşalır ----------
const lander = new THREE.Group(); scene.add(lander); lander.visible = false;
const lFlame = flameMesh(1.7), lLegs = []; let lBody = null;
const cargoG = new THREE.Group(); scene.add(cargoG); cargoG.visible = false;
const ARR = { down: 3.1, out: 3.6, end: 6.2 };
const arrive = { t: 0, on: false, cb: null, m: null, items: [] };
function startArrive(m, cb) {
  Object.assign(arrive, { t: 0, m, cb, landed: false }); mode = 'arrive'; world = m.dest;
  while (lander.children.length) lander.remove(lander.children[0]); lLegs.length = 0;
  const L = RLOOK[m.rocket]; lBody = moduleMesh(L.bands[0], 1.72 * L.k, L.skin); const n = noseMesh(1.72 * L.k * (1 + .07 * G.up.cargo), L); n.position.y = lBody.userData.h; lander.add(lBody, n, lFlame);
  for (let k = 0; k < 4; k++) { const p = new THREE.Group(); p.rotation.y = k * 1.571 + .785; const a = new THREE.Group(); a.position.set(1.7 * L.k, 3, 0); p.add(a); put(a, mesh(G3.box(.5, 6, .7), 0x34304a), 0, -3, 0); lander.add(p); lLegs.push(a); }
  lander.scale.setScalar(1.7); lFlame.visible = true;
  while (cargoG.children.length) cargoG.remove(cargoG.children[0]); arrive.items = [];
  const add = (o, i, n, r) => { cargoG.add(o); const a = .55 + i / Math.max(1, n) * 2.6; arrive.items.push({ o, x: Math.sin(a) * r, z: Math.cos(a) * r, d: i * .09 }); };
  const S1 = LOOK[G.side], nk = Math.min(9, Math.ceil(m.kol / 2)), nm = Math.min(9, Math.ceil(m.mal / 5)), no = Math.min(16, Math.ceil(m.ore / 4));
  for (let i = 0; i < nk; i++) { const o = new THREE.Group(); put(o, mesh(G3.cyl(1, 1.3, 3.2, 8), S1.wall), 0, 1.8, 0); put(o, mesh(new THREE.SphereGeometry(1.35, 10, 8), S1.trim), 0, 4.5, 0); put(o, mesh(new THREE.SphereGeometry(.95, 8, 6), glow(0xffe08a), false), 0, 4.5, .62); add(o, i, nk, 19); }
  for (let i = 0; i < nm; i++) { const o = new THREE.Group(); put(o, mesh(G3.box(4, 3.4, 4), i % 2 ? 0xe8b04a : 0xd98f3a), 0, 1.7, 0); put(o, mesh(G3.box(4.2, .6, 4.2), S1.trim), 0, 1.8, 0); add(o, i, nm, 27); }
  for (let i = 0; i < no; i++) { const o = new THREE.Group(); crystal(o, S1.ore, 0, 0, 1.7 + i % 3 * .4); add(o, i, no, 18 + i % 2 * 7); }
  cargoG.visible = false; clearFx();
}
function updateArrive(dt) {
  const A = arrive; A.t += dt; const u = clamp(A.t / ARR.down), e = 1 - Math.pow(1 - u, 2.2), y = 1.4 + 210 * (1 - e);
  lander.visible = true; lander.position.set(0, y + 1.4, 0); lFlame.visible = u < 1; lFlame.scale.set(1, R(.8, 1.15), 1);
  for (const l of lLegs) l.rotation.z = -.62 * clamp(u * 3 - 1);
  if (u < 1 && y < 60) { const q = R(0, 6.283); puff(tmpV.set(Math.cos(q) * 7, 2, Math.sin(q) * 7), tmpV2.set(Math.cos(q) * 30, 3, Math.sin(q) * 30), 4, WORLDS[A.m.dest].dust); }
  Snd.engine(u < 1 ? .5 : 0);
  if (u >= 1 && !A.landed) { A.landed = true; cargoG.visible = true; Snd.play('land'); pop(A.m.dir === 'mine' ? `${fmt(A.m.ore)} ${oreName()} Liman'da!` : `${cargoText(A.m)} ulaştı!`, '#4ee07a'); burst(tmpV.set(0, 26, 0), 46, 1.3, .5, WORLDS[A.m.dest].dust); }
  for (const i of A.items) { const k = clamp((A.t - ARR.down - .25 - i.d) / .8), s = k * k * (3 - 2 * k); i.o.position.set(i.x * s, 1.4 + Math.sin(k * 3.14) * 7, i.z * s); i.o.scale.setScalar(Math.max(.01, s)); if (k >= 1 && A.m.kol) i.o.position.y += Math.abs(Math.sin(A.t * 6 + i.d * 40)) * .7; }
  const a = .02 + A.t * .05, d = 142 - u * 20, cy = Math.max(12, y * .8); camH.position.set(Math.sin(a) * d, cy + 26, Math.cos(a) * d); camH.lookAt(0, Math.max(6, y + 2), 0);
  if (A.t >= ARR.end) { const cb = A.cb; A.cb = null; if (cb) cb(); }
}
function endArrive() { lander.visible = cargoG.visible = false; }

// ---------- yağma: dronlar rakibin deposuna sırayla dalar ----------
const RD = { ph: 'off', i: 0, t: 0, ring: null, loot: 0, wait: 0, caught: false, bar: 0 };
const drones = [];
for (let i = 0; i < 5; i++) {
  const d = new THREE.Group(), pr = []; const hull = put(d, mesh(new THREE.BoxGeometry(5, 1.6, 4), 0xf1f4ff)); put(d, mesh(new THREE.BoxGeometry(2, 1, 2), 0x2b2740), 0, 1.1, .6); const eye = put(d, new THREE.Mesh(new THREE.SphereGeometry(.7, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5fd4ff })), 0, .1, 2.2);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { put(d, mesh(new THREE.BoxGeometry(2.6, .5, .5), 0x4a4658), x * 3, .3, z * 1.8).rotation.y = -x * z * .6; const p = put(d, new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, .14, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .45 })), x * 4.4, .9, z * 2.8); pr.push(p); }
  const box = put(d, new THREE.Group(), 0, -2.4, 0); put(box, mesh(new THREE.OctahedronGeometry(1.8, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))).scale.y = 1.4; box.visible = false;
  d.scale.setScalar(.8); d.visible = false; scene.add(d); drones.push({ g: d, pr, box, eye, hull, st: 'wait', t: 0 });
}
const depotY = () => { const c = COLS[Eco.SIDES[G.side].rival]; return (c.top.depo || 20) - 2; };
function startRaid() {
  const rv = Eco.SIDES[G.side].rival, lv = Eco.colony(G).lv;
  // rakip koloni oyuncunun seviyesine göre kurulur (demo: rakip yapay)
  syncColony(rv, { kubbe: Math.min(5, lv + 1), maden: Math.min(5, lv + 1), depo: Math.min(5, lv + 1), sera: Math.min(5, lv), kalkan: Math.min(5, lv) }, 20 + lv * 12, .85);
  Object.assign(RD, { ph: 'intro', i: 0, t: 0, loot: 0, caught: false, ring: null }); mode = 'raid'; world = rv; clearFx(); $('pops').innerHTML = '';
  for (const d of drones) { d.st = 'wait'; d.t = 0; d.g.visible = true; d.g.rotation.set(0, 0, 0); d.box.visible = false; d.box.children[0].material.color.setHex(LOOK[rv].ore); d.eye.material.color.setHex(LOOK[G.side].acc); }
}
function nextDrone() { RD.ph = 'ring'; const q = Eco.raidRing(RD.i); RD.ring = { kind: 'raid', i: RD.i, t: 0, T: q.T, bar: 0, z: q.z }; drones[RD.i].st = 'dive'; drones[RD.i].t = 0; }
function raidTap() {
  if (RD.ph !== 'ring' || !RD.ring) return;
  const q = Logic.grade(RD.ring.bar, RD.ring.z), ok = q === 'perfect' || q === 'good'; raidHit(ok, q);
}
function raidHit(ok, q) {
  const d = drones[RD.i]; RD.ring = null; RD.t = 0;
  if (ok) { let n = Eco.raidLoot(G, RD.i); if (q === 'perfect') n = Math.round(n * 1.25); RD.loot += n; d.st = 'out'; d.t = 0; d.box.visible = true; RD.i++; RD.ph = 'got'; Snd.hit(q, RD.i); ringHitFx(q, 0, 0); pop(`Dron ${RD.i}: +${n} ${Eco.SIDES[Eco.SIDES[G.side].rival].ore}`, '#4ee07a'); }
  else { d.st = 'hit'; d.t = 0; RD.caught = true; RD.ph = 'fail'; Snd.play('zap'); Snd.boom(.5); shake = .8; ringHitFx(q || 'late', 0, 0); burst(tmpV.copy(d.g.position), 40, 1.1, .5); pop(q === 'early' ? 'Erken daldı, kalkan çarptı!' : 'Geç kaldı, kalkan çarptı!', '#ff6b5e'); }
}
function updateRaid(dt) {
  RD.t += dt; const dx = CC.x + SLOT.depo[0], dz = CC.z + SLOT.depo[1], top = depotY();
  if (RD.ph === 'intro' && RD.t > 2) nextDrone();
  if (RD.ph === 'ring') { const r = RD.ring; r.t += dt; r.bar = Math.min(1, r.t / r.T); if (r.bar >= 1) raidHit(false, 'late'); }
  if (RD.ph === 'got' && RD.t > 1.15) { if (RD.i >= 5) { RD.ph = 'end'; showRaidEnd(); } else { RD.ph = 'ask'; showRaidAsk(); } }
  if (RD.ph === 'fail' && RD.t > 1.7) { RD.ph = 'end'; showRaidEnd(); }
  drones.forEach((d, i) => {
    d.t += dt; const g = d.g, sd = (i % 3 - 1) * 15 + (i > 2 ? 7 : 0), hx = dx + 32 + .81 * sd, hy = 52 + (i > 2 ? 11 : 0) + Math.sin(RD.t * 1.7 + i) * 2.4, hz = dz + 45 - .58 * sd;
    if (d.st === 'wait') { tmpV.set(hx, hy, hz); if (RD.ph === 'intro') tmpV.z += 160 * Math.pow(1 - clamp(RD.t / 2), 2); g.position.lerp(tmpV, RD.ph === 'intro' ? 1 : Math.min(1, dt * 4)); g.rotation.x = .12; }
    else if (d.st === 'dive' && RD.ring) { const k = RD.ring.bar, a = k * 5.2 + i; tmpV.set(dx + Math.cos(a) * 34 * (1 - k * .75), top + 34 - 24 * k * k, dz + Math.sin(a) * 34 * (1 - k * .75) + 10 * (1 - k)); g.position.lerp(tmpV, Math.min(1, dt * 5)); g.rotation.set(.3, -a, 0); }
    else if (d.st === 'out') { const k = clamp(d.t / 1.6); tmpV.set(dx + 60 + 130 * k, top + 30 + 90 * k, dz + 130 * k); g.position.lerp(tmpV, Math.min(1, dt * 3)); g.rotation.set(-.2, .8, 0); }
    else if (d.st === 'hit') { g.position.y = Math.max(2, g.position.y - dt * 26 * Math.min(1, d.t)); g.rotation.z += dt * 5 * Math.max(0, 1.4 - d.t); if (Math.random() < .5) puff(g.position, tmpV2.set(R(-4, 4), 10, R(-4, 4)), 1.4, 0x6b6680); }
    for (const p of d.pr) p.rotation.y += dt * 30;
  });
  const a = .62 + Math.sin(RD.t * .15) * .08; let sx = 0, sy = 0; if (shake > 0) { shake = Math.max(0, shake - dt * 1.2); sx = R(-1, 1) * shake * 1.6; sy = R(-1, 1) * shake * 1.6; }
  camH.position.set(dx + Math.sin(a) * 165 + sx, 92 + sy, dz + Math.cos(a) * 165); camH.lookAt(dx, 26, dz);
}
function endRaid() { RD.ph = 'off'; for (const d of drones) d.g.visible = false; }
