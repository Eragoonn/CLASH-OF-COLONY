// ---------- yer: kıyı, tepeler, rampa, pist ----------
const ground = new THREE.Mesh(new THREE.CircleGeometry(120000, 64), new THREE.MeshToonMaterial({ color: 0x86c468, map: gtex, gradientMap: grad }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; earth.add(ground);
const sea = mesh(new THREE.PlaneGeometry(100000, 240000), 0x2f78c0, false); sea.rotation.x = -Math.PI / 2; sea.position.set(2700 + 50000, .4, 0); earth.add(sea);
const sand = mesh(new THREE.PlaneGeometry(140, 240000), 0xe9d49b, false); sand.rotation.x = -Math.PI / 2; sand.position.set(2640, .5, 0); earth.add(sand);
function hills(w, h, n, col, z, x = 0, ry = 0) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0);
  const step = w / n;
  for (let i = 0; i < n; i++) { const x0 = -w / 2 + i * step; s.quadraticCurveTo(x0 + step / 2, h * R(.6, 1.4), x0 + step, h * R(.05, .3)); }
  s.lineTo(w / 2, 0); s.closePath();
  const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 80, bevelEnabled: false, curveSegments: 6 }), col, false);
  m.position.set(x, 0, z); m.rotation.y = ry; earth.add(m);
}
hills(9000, 260, 9, 0x72b15a, -2300);
hills(14000, 650, 8, 0x5b984f, -4200);
hills(26000, 1600, 7, 0x7f93b8, -8000);
hills(9000, 300, 8, 0x66a556, 0, -3200, Math.PI / 2);
{
  const n = 320, tm = new THREE.InstancedMesh(new THREE.ConeGeometry(7, 22, 6), M(0x3c8a48), n), d = new THREE.Object3D();
  tm.castShadow = true; tm.receiveShadow = true;
  for (let i = 0; i < n; i++) {
    let x, z;
    do { const a = R(0, 6.283), r = R(110, 3400); x = Math.cos(a) * r; z = Math.sin(a) * r; } while (x > 2550 || Math.hypot(x - C.PAD.x, z - C.PAD.z) < 70 || Math.hypot(x, z) < 90);
    const s = R(.7, 1.5); d.position.set(x, 11 * s, z); d.scale.set(s, s, s); d.updateMatrix(); tm.setMatrixAt(i, d.matrix);
  }
  earth.add(tm);
}
{ const dx = C.PAD.x, dz = C.PAD.z, L = Math.hypot(dx, dz); const road = mesh(new THREE.BoxGeometry(L, .4, 9), 0xd9c39a, false); road.position.set(dx / 2, .3, dz / 2); road.rotation.y = -Math.atan2(dz, dx); earth.add(road); }
// fırlatma rampası ve kulesi
{ const p = mesh(new THREE.CylinderGeometry(30, 32, 1.4, 16), 0x9c98a8); p.position.y = .7; earth.add(p);
  const tw = mesh(new THREE.BoxGeometry(5, 100, 5), 0x6a5acd); tw.position.set(-11, 50, 0); earth.add(tw);
  for (const y of [30, 55, 80]) { const arm = mesh(new THREE.BoxGeometry(8, 1.4, 2), 0x6a5acd); arm.position.set(-6, y, 0); earth.add(arm); }
  const pole = mesh(new THREE.CylinderGeometry(.5, .5, 40, 6), 0xf4f1ff); pole.position.set(18, 20, 10); earth.add(pole);
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.lineTo(12, -4); fs.lineTo(0, -8); fs.closePath();
  const flag = mesh(new THREE.ExtrudeGeometry(fs, { depth: .3, bevelEnabled: false }), 0x5fe0ff); flag.position.set(18.4, 40, 10); earth.add(flag); }
// iniş pisti
{ const P = C.PAD, g = new THREE.Group(); g.position.set(P.x, 0, P.z);
  const base = mesh(new THREE.CylinderGeometry(P.r, P.r + 1.5, 1, 32), 0x8e8a99); base.position.y = .5; g.add(base);
  const ring = mesh(new THREE.RingGeometry(P.r - 2.4, P.r - 1, 40), 0x5fe0ff, false); ring.rotation.x = -Math.PI / 2; ring.position.y = 1.05; g.add(ring);
  for (const a of [1, -1]) { const b = mesh(new THREE.BoxGeometry(P.r * 1.3, .3, 2), 0xffd23f, false); b.position.y = 1.1; b.rotation.y = a * Math.PI / 4; g.add(b); }
  const pole = mesh(new THREE.CylinderGeometry(.6, .6, 80, 6), 0xf4f1ff); pole.position.set(P.r + 4, 40, 0); g.add(pole);
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.lineTo(16, -5); fs.lineTo(0, -10); fs.closePath();
  const flag = mesh(new THREE.ExtrudeGeometry(fs, { depth: .4, bevelEnabled: false }), 0xff8a3d); flag.position.set(P.r + 4.5, 80, 0); g.add(flag);
  earth.add(g); }
// bulutlar
function cloud(x, y, z, s) {
  const g = new THREE.Group(), n = 3 + (Math.random() * 3 | 0);
  for (let i = 0; i < n; i++) { const r = R(.5, 1) * s; const d = mesh(new THREE.CylinderGeometry(r, r, 3, 14), 0xffffff, false); d.rotation.x = Math.PI / 2; d.position.set((i - n / 2) * s * .8 + R(-s * .2, s * .2), R(-s * .25, s * .35), R(-4, 4)); g.add(d); }
  g.position.set(x, y, z); earth.add(g);
}
for (let i = 0; i < 46; i++) cloud(R(-2600, 2600), R(320, 1800), R(-2400, 700), R(14, 30));
for (let i = 0; i < 14; i++) cloud(R(-6000, 6000), R(3000, 7000), R(-9000, -1500), R(60, 120));

