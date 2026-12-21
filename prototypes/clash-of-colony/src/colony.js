// ---------- Ay ve Mars: zemin, ufuk, fırlatma ve iniş pistleri, büyüyen koloni ----------
const CC = { x: -66, z: -205 };                       // koloninin merkezi: kalkışta roketin arkasında görünür
const SLOT = { kubbe: [0, 0], maden: [-44, -46], depo: [40, -60], sera: [-34, 56], kalkan: [38, 40] };
const LOOK = {
  moon: { ground: 0x8c94b0, low: 0x6c7598, rock: 0x7d86a6, far: [0x747ea2, 0x5a6592, 0x3f4a7c], wall: 0xf1f4ff, trim: 0x3f66d8, acc: 0x5fd4ff, ore: 0x4fd0ff, metal: 0x59648f, glass: 0x9fdcff },
  mars: { ground: 0xb5613f, low: 0x8a4230, rock: 0x9c4f35, far: [0xa65439, 0x8c4236, 0x7a3b3c], wall: 0xfff0e2, trim: 0xc23a2c, acc: 0xffb052, ore: 0xff3550, metal: 0x6d3a35, glass: 0xffd9b0 }
};
const G3 = { box: (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl: (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n), dome: r => new THREE.SphereGeometry(r, 20, 10, 0, 6.284, 0, 1.571) };
const glowC = {}, glassC = {};
const glow = c => glowC[c] || (glowC[c] = new THREE.MeshBasicMaterial({ color: c }));
const glass = (c, o = .38) => glassC[c + '_' + o] || (glassC[c + '_' + o] = new THREE.MeshToonMaterial({ color: c, gradientMap: grad, transparent: true, opacity: o, depthWrite: false }));
function put(g, m, x = 0, y = 0, z = 0) { m.position.set(x, y, z); g.add(m); return m; }
function crystal(g, col, x, z, s) { const m = put(g, mesh(new THREE.OctahedronGeometry(s, 0), col), x, s * .8, z); m.scale.set(.7, 1.5, .7); m.rotation.set(R(-.3, .3), R(0, 3), R(-.3, .3)); return m; }

function padSet(g, P, L) {
  const p = put(g, mesh(G3.cyl(30, 33, 1.4, 20), L.metal), 0, .7, 0); p.receiveShadow = true;
  put(g, mesh(new THREE.RingGeometry(23, 25, 32), glow(L.acc), false), 0, 1.5, 0).rotation.x = -Math.PI / 2;
  put(g, mesh(G3.box(5, 90, 5), L.trim), -13, 45, 0);
  for (const y of [28, 52, 76]) put(g, mesh(G3.box(9, 1.4, 2), L.trim), -8, y, 0);
  const b = put(g, mesh(G3.cyl(P.r, P.r + 1.5, 1, 32), L.metal), P.x, .5, P.z); b.receiveShadow = true;
  put(g, mesh(new THREE.RingGeometry(P.r - 2.4, P.r - 1, 40), glow(L.acc), false), P.x, 1.1, P.z).rotation.x = -Math.PI / 2;
  for (const a of [1, -1]) put(g, mesh(G3.box(P.r * 1.3, .3, 2), 0xffd23f, false), P.x, 1.1, P.z).rotation.y = a * Math.PI / 4;
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; put(g, mesh(G3.cyl(.5, .5, 5, 6), 0xf4f1ff), P.x + Math.cos(a) * (P.r + 4), 2.5, P.z + Math.sin(a) * (P.r + 4)); put(g, mesh(new THREE.SphereGeometry(1.1, 8, 6), glow(L.acc), false), P.x + Math.cos(a) * (P.r + 4), 5.6, P.z + Math.sin(a) * (P.r + 4)); }
}
const clearOf = (x, z, r) => Math.hypot(x, z) > 60 + r && Math.hypot(x - C.PAD.x, z - C.PAD.z) > 50 + r && Math.hypot(x - CC.x, z - CC.z) > 105 + r;
function ridge(g, w, h, n, col, x, z, ry, jag) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); const st = w / n;
  for (let i = 0; i < n; i++) {
    const x0 = -w / 2 + i * st, a = h * R(.5, 1.3);
    if (jag) { s.lineTo(x0 + st * .22, a * .9); s.lineTo(x0 + st * R(.5, .7), a); s.lineTo(x0 + st * .82, a * .35); s.lineTo(x0 + st, h * R(.05, .2)); }
    else s.quadraticCurveTo(x0 + st / 2, a * 1.2, x0 + st, h * R(.05, .3));
  }
  s.lineTo(w / 2, 0); s.closePath();
  const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 60, bevelEnabled: false, curveSegments: 6 }), col, false); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m);
}

function makeLand(side) {
  const g = new THREE.Group(), L = LOOK[side]; scene.add(g); WORLDS[side].g = g; g.visible = false;
  const gr = new THREE.Mesh(new THREE.CircleGeometry(120000, 64), new THREE.MeshToonMaterial({ color: L.ground, map: gtex, gradientMap: grad })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; g.add(gr);
  ridge(g, 9000, 300, 10, L.far[0], 0, -2300, 0, side === 'mars'); ridge(g, 15000, 760, 9, L.far[1], 0, -4300, 0, side === 'mars'); ridge(g, 26000, 1700, 8, L.far[2], 0, -8000, 0, false);
  ridge(g, 9000, 340, 9, L.far[0], -3200, 0, Math.PI / 2, side === 'mars'); ridge(g, 9000, 340, 9, L.far[0], 3200, 0, Math.PI / 2, side === 'mars'); ridge(g, 9000, 340, 9, L.far[0], 0, 3200, 0, side === 'mars');
  if (side === 'moon') {                               // kraterler: yassı halka ve koyu taban
    const n = 90, rim = new THREE.InstancedMesh(new THREE.TorusGeometry(1, .2, 6, 22), M(L.rock), n), bed = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 22), M(L.low), n), o = new THREE.Object3D();
    rim.receiveShadow = bed.receiveShadow = true; rim.castShadow = true;
    for (let i = 0; i < n; i++) { let x, z, r; do { r = i < 26 ? R(8, 26) : R(24, 120); const a = R(0, 6.283), d = i < 26 ? R(100, 520) : R(420, 2600); x = Math.cos(a) * d - 60; z = Math.sin(a) * d - 120; } while (!clearOf(x, z, r)); o.position.set(x, .6, z); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.set(r, r, r * .5); o.updateMatrix(); rim.setMatrixAt(i, o.matrix); o.position.y = .5 + i * .004; o.updateMatrix(); bed.setMatrixAt(i, o.matrix); }
    g.add(rim, bed);
    const e = new THREE.Group(); e.position.set(-1500, 2100, -7200); g.add(e);   // gökte Dünya
    put(e, new THREE.Mesh(new THREE.SphereGeometry(430, 28, 18), new THREE.MeshToonMaterial({ color: 0x3f8fe0, gradientMap: grad, fog: false })));
    for (const [a, b, s] of [[.4, .3, 190], [1.2, -.4, 150], [-.5, -.1, 220], [.1, .9, 130], [-.9, .6, 120]]) { const c = put(e, new THREE.Mesh(new THREE.SphereGeometry(s, 10, 7), new THREE.MeshToonMaterial({ color: s > 200 ? 0xf4fbff : 0x63c06a, gradientMap: grad, fog: false }))); c.position.setFromSphericalCoords(428 - s * .55, 1.57 - b, a); c.scale.set(1, .7, 1); }
    WORLDS[side].orb = e;
  } else {                                             // masa dağları ve kaya kemerleri
    for (let i = 0; i < 26; i++) { let x, z, r; do { r = R(26, 110); const a = R(0, 6.283), d = R(380, 2300); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (!clearOf(x, z, r + 40)); let y = 0, k = 1; for (let j = 0; j < 3; j++) { const h = R(18, 60); const c = mesh(G3.cyl(r * k * .86, r * k, h, 9), j % 2 ? L.low : L.rock); c.castShadow = true; put(g, c, x, y + h / 2, z); y += h; k *= .84; } }
    for (const [x, z, r, c] of [[-1700, -6900, 120, 0xfff0d8], [900, -7400, 60, 0xffe2c4]]) put(g, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: true, opacity: .75 })), x, 2300 + r, z);
  }
  { const n = 260, rk = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), M(L.rock), n), o = new THREE.Object3D(); rk.castShadow = rk.receiveShadow = true;
    for (let i = 0; i < n; i++) { let x, z; const s = R(1, 4) * (i % 9 ? 1 : 2.6); do { const a = R(0, 6.283), d = 60 + Math.pow(Math.random(), 1.6) * 1500; x = Math.cos(a) * d - 50; z = Math.sin(a) * d - 110; } while (!clearOf(x, z, s)); o.position.set(x, s * .35, z); o.rotation.set(R(0, 3), R(0, 3), 0); o.scale.set(s, s * .7, s); o.updateMatrix(); rk.setMatrixAt(i, o.matrix); } g.add(rk); }
  padSet(g, C.PAD, L);
  // yollar: rampa -> koloni -> pist
  for (const [ax, az, bx, bz] of [[-24, -24, CC.x + 14, CC.z + 78], [C.PAD.x + 26, C.PAD.z - 14, CC.x - 70, CC.z + 30]]) { const l = Math.hypot(bx - ax, bz - az), m = mesh(G3.box(l, .3, 8), L.low, false); put(g, m, (ax + bx) / 2, .3, (az + bz) / 2).rotation.y = -Math.atan2(bz - az, bx - ax); }
  const fl = put(g, mesh(G3.cyl(90, 93, .6, 40), L.low, false), CC.x, .3, CC.z); fl.receiveShadow = true;
  return g;
}

// ---------- binalar: seviye arttıkça gözle görülür büyür ----------
const BMAKE = {
  kubbe(g, l, L) {
    if (!l) { for (const [x, z, a] of [[-9, 4, .3], [9, -2, -.5], [1, -13, 1]]) { const t = put(g, new THREE.Group(), x, 0, z); t.rotation.y = a; put(t, mesh(G3.cyl(3.4, 5.4, 7, 8), L.wall), 0, 4.5, 0); put(t, mesh(G3.cyl(1.4, 3.4, 2.4, 8), L.trim), 0, 9.2, 0); for (let k = 0; k < 4; k++) { const q = put(t, mesh(G3.box(.6, 5, .6), L.metal), Math.cos(k * 1.571) * 5.6, 2, Math.sin(k * 1.571) * 5.6); q.rotation.z = -Math.cos(k * 1.571) * .5; q.rotation.x = Math.sin(k * 1.571) * .5; } put(t, mesh(G3.box(1.8, 3, .4), glow(L.acc), false), 0, 4.2, 4.6); } return 14; }
    const r = 15 + l * 2.6;
    put(g, mesh(G3.cyl(r + 1, r + 2, 4, 24), L.wall), 0, 2, 0); put(g, mesh(G3.cyl(r + 1.2, r + 1.2, 1, 24), L.trim), 0, 4.2, 0);
    for (let i = 0; i < 4 + l * 2; i++) { const a = i * 2.4, d = r * (.18 + .55 * ((i * .37) % 1)), h = 4 + (i * 7 % 5) * 1.1 + l * .8; const b = put(g, mesh(G3.box(4, h, 4), i % 3 ? L.wall : L.trim), Math.cos(a) * d, 4 + h / 2, Math.sin(a) * d); b.rotation.y = a; put(b, mesh(G3.box(4.2, .9, 4.2), glow(0xffe08a), false), 0, h * .12, 0); }
    const dm = put(g, new THREE.Mesh(G3.dome(r), glass(L.glass, .34)), 0, 4.4, 0); dm.renderOrder = 3;
    for (let k = 0; k < 3; k++) { const t = put(g, mesh(new THREE.TorusGeometry(r, .42, 6, 30, Math.PI), L.wall), 0, 4.4, 0); t.rotation.y = k * Math.PI / 3; }
    put(g, mesh(G3.box(7, 6, 6), L.trim), 0, 3, r + 3); put(g, mesh(G3.box(4, 4, .4), glow(L.acc), false), 0, 2.6, r + 6.1);
    for (let i = 1; i < l; i++) { const a = -.5 + i * 1.35, d = r + 11, q = put(g, new THREE.Group(), Math.cos(a) * d, 0, Math.sin(a) * d); put(q, mesh(G3.cyl(7, 7.6, 3, 18), L.wall), 0, 1.5, 0); put(q, mesh(G3.box(4, 5, 4), 0xffd9a0), 0, 5, 0); const s = put(q, new THREE.Mesh(G3.dome(6.8), glass(L.glass, .34)), 0, 3.2, 0); s.renderOrder = 3; const tb = put(g, mesh(G3.cyl(1.8, 1.8, 11, 10), L.wall), Math.cos(a) * (r + 3), 2.6, Math.sin(a) * (r + 3)); tb.rotation.set(0, -a, Math.PI / 2, 'YXZ'); }
    if (l > 3) { put(g, mesh(G3.cyl(.5, .9, 16, 8), L.wall), 0, r + 12, 0); put(g, mesh(new THREE.SphereGeometry(1.8, 10, 8), glow(L.acc), false), 0, r + 21, 0); }
    return r + 14;
  },
  maden(g, l, L) {
    for (let i = 0; i < 4 + l * 2; i++) { const a = 2.2 + i * .33; crystal(g, L.ore, Math.cos(a) * (15 + i % 3 * 3), Math.sin(a) * (15 + i % 3 * 3), 1.6 + (i * 5 % 4) * .55 + l * .2); }
    if (!l) { put(g, mesh(new THREE.CircleGeometry(8, 18), L.metal, false), 0, .8, 0).rotation.x = -Math.PI / 2; const k = put(g, mesh(G3.cyl(.4, .4, 10, 6), 0xd9a860), 6, 4.6, 5); k.rotation.z = -.5; put(g, mesh(G3.box(3.4, 3.8, .5), L.metal), 3.6, 1.6, 5); return 10; }
    const h = 20 + l * 5;
    put(g, mesh(G3.cyl(13, 14, 2, 8), L.metal), 0, 1, 0); put(g, mesh(new THREE.CircleGeometry(7, 20), glow(0x120c1e), false), 0, 2.1, 0).rotation.x = -Math.PI / 2;
    for (let k = 0; k < 4; k++) { const a = k * 1.571 + .785, m = put(g, mesh(G3.cyl(.8, 1.1, h * 1.04, 6), L.trim), Math.cos(a) * 6.4, h / 2 + 1.5, Math.sin(a) * 6.4); m.rotation.set(-Math.sin(a) * .22, 0, Math.cos(a) * .22); }
    for (const y of [.38, .7]) put(g, mesh(G3.box(12 * (1.3 - y), .9, 12 * (1.3 - y)), L.wall), 0, h * y, 0);
    put(g, mesh(G3.box(9, 3, 9), L.wall), 0, h + 2.4, 0);
    const w = put(g, new THREE.Group(), 0, h + 9, 0); put(w, mesh(new THREE.TorusGeometry(5.4, .7, 6, 20), L.trim)); for (let k = 0; k < 3; k++) put(w, mesh(G3.box(10, .6, .6), L.wall)).rotation.z = k * 1.047; g.userData.spin = [w, 1.2 + l * .3];
    const lift = put(g, mesh(G3.box(4, 4, 4), glow(L.ore), false), 0, 6, 0); g.userData.lift = [lift, h - 4];
    if (l > 1) { const c = put(g, mesh(G3.box(24, 1.2, 4), L.metal), 15, 7, -5); c.rotation.z = .35; put(g, mesh(G3.box(7, 6, 7), L.wall), 25, 3, -5); }
    for (let i = 3; i <= l; i++) { const x = -14 + (i - 3) * 13, z = -18, q = put(g, new THREE.Group(), x, 0, z); put(q, mesh(G3.cyl(3.4, 4.2, 9, 8), L.wall), 0, 4.5, 0); put(q, mesh(new THREE.ConeGeometry(2.6, 7, 8), L.ore), 0, 12, 0); put(q, mesh(G3.cyl(4.3, 4.3, 1.4, 8), L.trim), 0, 8, 0); }
    return h + 16;
  },
  depo(g, l, L) {
    const n = Math.max(1, l), h = l ? 13 + l * 2.2 : 5, r = l ? 6.2 : 4.6; g.userData.fill = [];
    put(g, mesh(G3.box(34, 1.2, 26), L.metal), 0, .6, 0);
    for (let i = 0; i < n; i++) {
      const [x, z] = n === 1 ? [0, 0] : [[-9, -5], [9, -5], [-9, 9], [9, 9], [0, 2]][i];
      put(g, mesh(G3.cyl(r + .7, r + .9, 2, 16), L.trim), x, 2, z);
      const f = put(g, new THREE.Mesh(G3.cyl(r - .5, r - .5, 1, 14), glow(L.ore)), x, 3, z); g.userData.fill.push([f, h]);
      const t = put(g, new THREE.Mesh(G3.cyl(r, r, h, 16, 1, true), glass(L.wall, .36)), x, 3 + h / 2, z); t.renderOrder = 3;
      for (let k = 0; k < 4; k++) put(g, mesh(G3.box(.8, h, .8), L.wall), x + Math.cos(k * 1.571 + .785) * r, 3 + h / 2, z + Math.sin(k * 1.571 + .785) * r);
      if (l) { put(g, mesh(G3.dome(r + .6), L.wall), x, 3 + h, z); put(g, mesh(G3.cyl(1.1, 1.1, 2.4, 8), L.trim), x, 3 + h + r + .6, z); }
    }
    return h + 16;
  },
  sera(g, l, L) {
    if (!l) { put(g, mesh(G3.box(22, .8, 14), L.low), 0, .5, 0); for (let i = 0; i < 6; i++) { const x = -8 + i % 3 * 8, z = i < 3 ? -3.4 : 3.4; put(g, mesh(new THREE.ConeGeometry(.9, 2.6, 6), 0x5fc46a), x, 2, z); } put(g, mesh(G3.box(.4, 5, .4), L.wall), -11, 2.5, 7); put(g, mesh(G3.box(5, 2.6, .4), 0x5fc46a), -11, 5.4, 7); return 8; }
    const len = 26 + l * 3, r = 6.4;
    for (let i = 0; i < l; i++) {
      const z = (i - (l - 1) / 2) * 12.4, q = put(g, new THREE.Group(), 0, 0, z);
      put(q, mesh(G3.box(len + 1, 1.6, r * 2 + .8), L.wall), 0, .8, 0); put(q, mesh(G3.box(len - 2, .6, r * 1.6), 0x6a4632, false), 0, 1.8, 0);
      for (let k = 0; k < len / 3.4; k++) for (const s of [-1, 1]) { const x = -len / 2 + 2.6 + k * 3.4; put(q, mesh(new THREE.ConeGeometry(1.3, 4.2, 6), k % 2 ? 0x4fb85c : 0x7bd06a), x, 4, s * 2.6); if ((k + i) % 2) put(q, mesh(new THREE.SphereGeometry(.7, 7, 5), glow(0xff5a44), false), x + 1, 4.2, s * 3.4); }
      const t = put(q, new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18, 1, true, 0, Math.PI), glass(0xbff5c9, .3)), 0, 1.6, 0); t.rotation.set(0, 0, Math.PI / 2); t.renderOrder = 3; t.material.side = THREE.DoubleSide;
      for (const x of [-1, 0, 1]) { const a = put(q, mesh(new THREE.TorusGeometry(r, .35, 5, 18, Math.PI), L.wall), x * len / 2, 1.6, 0); a.rotation.y = Math.PI / 2; }
    }
    return 18;
  },
  kalkan(g, l, L) {
    if (!l) { put(g, mesh(G3.cyl(7, 8, 1.4, 6), L.metal), 0, .7, 0); put(g, mesh(G3.box(.6, 7, .6), L.wall), 0, 4, 0); const s = put(g, mesh(G3.box(6, 4, .5), L.trim), 0, 7, 0); put(s, mesh(G3.box(4, .8, .6), glow(0xffd23f), false)); return 12; }
    const h = 16 + l * 5;
    put(g, mesh(G3.cyl(8.5, 10, 3, 6), L.metal), 0, 1.5, 0); put(g, mesh(G3.cyl(2.6, 5, h, 6), L.wall), 0, 3 + h / 2, 0); put(g, mesh(G3.cyl(4.6, 3, 3, 6), L.trim), 0, 3 + h, 0);
    put(g, mesh(new THREE.IcosahedronGeometry(3.4 + l * .3, 1), glow(L.acc), false), 0, h + 9, 0);
    const o = put(g, new THREE.Group(), 0, h + 9, 0); for (let i = 0; i < Math.min(3, l); i++) { const t = put(o, mesh(new THREE.TorusGeometry(6.5 + i * 2, .4, 6, 28), L.wall)); t.rotation.set(1.57 + i * .5, i * .7, 0); } g.userData.orbit = o;
    for (let i = 0; i < l; i++) { const a = i * 1.257 + .4, q = put(g, mesh(G3.cyl(.7, 1, 6 + i, 6), L.metal), Math.cos(a) * 13, 3, Math.sin(a) * 13); put(q, mesh(new THREE.SphereGeometry(1.2, 8, 6), glow(L.acc), false), 0, 4 + i / 2, 0); }
    return h + 20;
  }
};

const COLS = {};
function makeColony(side) {
  const L = LOOK[side], g = new THREE.Group(); g.position.set(CC.x, .6, CC.z); WORLDS[side].g.add(g);
  const c = { side, g, L, b: {}, lv: {}, top: {}, pop: 0, fill: 0, pulse: {}, t: R(0, 50) };
  // yürüyen kolonistler
  const N = 40, body = new THREE.InstancedMesh(G3.cyl(1, 1.3, 3.2, 8), M(L.wall), N), head = new THREE.InstancedMesh(new THREE.SphereGeometry(1.35, 10, 8), M(L.trim), N), vis = new THREE.InstancedMesh(new THREE.SphereGeometry(.95, 8, 6), glow(0xffe08a), N);
  body.castShadow = true; for (const m of [body, head, vis]) { m.frustumCulled = false; g.add(m); }
  c.ppl = { N, m: [body, head, vis], d: Array.from({ length: N }, (_, i) => ({ r: 37 + (i % 5) * 1.6 + (i % 7 === 0 ? 44 : 0), a: i * 2.4, w: (i % 2 ? 1 : -1) * R(.03, .07), f: R(6, 9) })) };
  const rv = new THREE.Group(); put(rv, mesh(G3.box(8, 2.6, 5), L.wall), 0, 3, 0); put(rv, mesh(G3.box(3, 2.4, 4.4), L.trim), 2.2, 5.2, 0); c.rvOre = put(rv, mesh(G3.box(3.6, 2, 3.8), glow(L.ore), false), -1.8, 5, 0); for (const x of [-2.8, 2.8]) for (const z of [-2.6, 2.6]) put(rv, mesh(G3.cyl(1.5, 1.5, 1, 10), 0x2b2740), x, 1.5, z).rotation.x = Math.PI / 2; g.add(rv); c.rover = rv;
  COLS[side] = c;
  for (const k of Eco.BKEYS) setBuilding(c, k, 0);
  return c;
}
// Hareketsiz parçaları malzemeye göre tek ağda birleştirir: telefonda çizim sayısı düşük kalır.
function bake(g) {
  const u = g.userData, live = new Set([u.spin && u.spin[0], u.lift && u.lift[0], u.orbit, u.lamp, ...(u.fill || []).map(f => f[0])]), by = new Map(), out = [];
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert();
  (function walk(o) { for (const c of o.children) { if (live.has(c)) { if (o === g) out.push(c); continue; } if (c.isMesh) { const k = c.material.uuid + c.castShadow; if (!by.has(k)) by.set(k, []); by.get(k).push(c); } walk(c); } })(g);
  const keep = [...live].filter(Boolean); for (const list of by.values()) {
    const P = [], N = [], U = [], nm = new THREE.Matrix3(), m4 = new THREE.Matrix4(), v = new THREE.Vector3();
    for (const m of list) { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, p = q.attributes.position, n = q.attributes.normal, w = q.attributes.uv; m4.multiplyMatrices(inv, m.matrixWorld); nm.getNormalMatrix(m4); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m4); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); U.push(w ? w.getX(i) : 0, w ? w.getY(i) : 0); } m.geometry.dispose(); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    const r = new THREE.Mesh(bg, list[0].material); r.castShadow = list[0].castShadow; r.receiveShadow = true; r.renderOrder = list[0].renderOrder; out.push(r);
  }
  while (g.children.length) g.remove(g.children[0]); for (const o of [...keep, ...out]) if (o.parent !== g) g.add(o);
}
function setBuilding(c, k, l, pop = false) {
  if (c.lv[k] === l) return;
  if (c.b[k]) { c.g.remove(c.b[k]); c.b[k].traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const b = new THREE.Group(), [x, z] = SLOT[k]; b.position.set(x, 0, z); c.top[k] = BMAKE[k](b, l, c.L); bake(b); c.g.add(b); c.b[k] = b; c.lv[k] = l;
  if (pop) c.pulse[k] = 1;
}
function syncColony(side, lv, pop, fill) { const c = COLS[side]; for (const k of Eco.BKEYS) setBuilding(c, k, lv[k]); c.pop = pop; c.fill = fill; }
const pO = new THREE.Object3D();
function updateColony(c, dt) {
  c.t += dt; const n = Math.min(c.ppl.N, Math.ceil(c.pop * .6));
  c.ppl.m.forEach(m => { m.count = n; });
  for (let i = 0; i < n; i++) {
    const d = c.ppl.d[i]; d.a += d.w * dt; const bob = Math.abs(Math.sin(c.t * d.f)) * .9;
    pO.position.set(Math.cos(d.a) * d.r, 1.8 + bob, Math.sin(d.a) * d.r); pO.rotation.set(0, -d.a + (d.w > 0 ? 0 : Math.PI), 0); pO.updateMatrix(); c.ppl.m[0].setMatrixAt(i, pO.matrix);
    pO.position.y += 2.7; pO.updateMatrix(); c.ppl.m[1].setMatrixAt(i, pO.matrix); pO.translateZ(.62); pO.updateMatrix(); c.ppl.m[2].setMatrixAt(i, pO.matrix);
  }
  c.ppl.m.forEach(m => { m.instanceMatrix.needsUpdate = true; });
  c.rover.visible = c.lv.maden > 0;
  { const u = (c.t * .05) % 1, f = u < .5 ? u * 2 : 2 - u * 2, k = f * f * (3 - 2 * f), a = SLOT.maden, b = SLOT.depo; c.rover.position.set(a[0] + 18 + (b[0] - a[0] - 38) * k, 0, a[1] - 26 - Math.sin(k * 3.14) * 14); c.rover.rotation.y = u < .5 ? 0 : Math.PI; c.rvOre.visible = u < .5; }
  for (const k in c.b) {
    const u = c.b[k].userData;
    if (u.spin) u.spin[0].rotation.z += u.spin[1] * dt;
    if (u.lift) u.lift[0].position.y = 4 + (u.lift[1] - 4) * (.5 - .5 * Math.cos(c.t * .9));
    if (u.orbit) { u.orbit.rotation.y += dt * .7; u.orbit.rotation.x = Math.sin(c.t * .5) * .3; }
    if (u.fill) for (const [f, h] of u.fill) { const y = Math.max(.02, c.fill) * (h - .6); f.scale.y = y; f.position.y = 3 + y / 2; }
    if (c.pulse[k] > 0) { c.pulse[k] = Math.max(0, c.pulse[k] - dt * 1.3); const p = 1 - c.pulse[k], s = p < 1 ? 1 - Math.pow(2, -9 * p) * Math.cos(p * 11) : 1; c.b[k].scale.set(1, Math.max(.05, s), 1); }
  }
}
for (const s of ['moon', 'mars']) { makeLand(s); makeColony(s); }
