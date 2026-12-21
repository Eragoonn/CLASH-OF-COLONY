// ---------- Ay ve Mars: zemin, ufuk, fırlatma ve iniş pistleri, koloni platformu ----------
const CC = { x: -66, z: -215 };                       // koloninin merkezi: kalkışta roketin arkasında görünür
const SLOT = { merkez: [0, -6], kubbe: [-42, 40], maden: [-45, -58], depo: [44, -52], sera: [46, 46], kalkan: [0, -96], dron: [-52, -8], iskele: [2, 92] };
const LOOK = {
  moon: { ground: 0x98a1c0, low: 0x6c7598, rock: 0x7d86a6, far: [0x747ea2, 0x5a6592, 0x3f4a7c], wall: 0xf1f4ff, trim: 0x3f66d8, acc: 0x5fd4ff, ore: 0x4fd0ff, metal: 0x59648f, glass: 0x9fdcff },
  mars: { ground: 0xc26a45, low: 0x8a4230, rock: 0x9c4f35, far: [0xa65439, 0x8c4236, 0x7a3b3c], wall: 0xfff0e2, trim: 0xc23a2c, acc: 0xffb052, ore: 0xff3550, metal: 0x6d3a35, glass: 0xffd9b0 }
};
const G3 = { box: (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl: (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n), dome: r => new THREE.SphereGeometry(r, 20, 10, 0, 6.284, 0, 1.571) };
const glowC = {};
const glow = c => glowC[c] || (glowC[c] = new THREE.MeshBasicMaterial({ color: c }));
function put(g, m, x = 0, y = 0, z = 0) { m.position.set(x, y, z); g.add(m); return m; }
function crystal(g, col, x, z, s, mat) { const m = put(g, mesh(new THREE.OctahedronGeometry(s, 0), mat || col), x, s * .8, z); m.scale.set(.7, 1.5, .7); m.rotation.set(R(-.3, .3), R(0, 3), R(-.3, .3)); return m; }

// zemin dokusu: üst üste binen gürültü, küçük kraterler ve çakıl; kabartma için aynı desenin yüksekliği
function soilTex(side) {
  const n = 512, h = new Float32Array(n * n), wrap = v => (v % n + n) % n;
  for (const [cell, amp] of [[128, .5], [64, .26], [32, .16], [16, .1], [8, .08]]) {
    const m = n / cell, v = Array.from({ length: m * m }, Math.random), s = t => t * t * (3 - 2 * t);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x / cell | 0, Y = y / cell | 0, u = s(x / cell - X), w = s(y / cell - Y), a = v[Y * m + X], b = v[Y * m + (X + 1) % m], c = v[(Y + 1) % m * m + X], d = v[(Y + 1) % m * m + (X + 1) % m]; h[y * n + x] += amp * (a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w); }
  }
  const pit = (cx, cy, r, k) => { for (let y = -r * 1.5 | 0; y <= r * 1.5; y++) for (let x = -r * 1.5 | 0; x <= r * 1.5; x++) { const d = Math.hypot(x, y) / r; if (d < 1.5) h[wrap(cy + y) * n + wrap(cx + x)] += k * (d < 1 ? (d * d - 1) * .55 + .28 * d * d : .28 * (1.5 - d) * 2); } };
  if (side === 'moon') for (let i = 0; i < 46; i++) pit(R(0, n) | 0, R(0, n) | 0, i < 6 ? R(24, 44) : R(4, 15), i < 6 ? .5 : .4);
  else for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] += .09 * Math.sin((y + 14 * Math.sin(x / n * 6.283 * 2)) / n * 6.283 * 14);   // rüzgâr izleri
  for (let i = 0; i < 260; i++) pit(R(0, n) | 0, R(0, n) | 0, R(1.5, 3), -.35);
  const mk = f => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n); for (let i = 0; i < n * n; i++) { const v = f(h[i], i); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  return [mk(v => 176 + v * 78), mk(v => 60 + v * 130)];
}

function padSet(g, P0, L, side) {
  const p = put(g, mesh(drum(32, 1.6, .6, 36), P(side, 'slab', 'matte')), 0, 0, 0); p.receiveShadow = true;
  put(g, mesh(new THREE.RingGeometry(23, 25, 48), glow(L.acc), false), 0, 1.7, 0).rotation.x = -Math.PI / 2;
  // kafes kule
  const T = P(side, 'trim'), H = 92; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(g, mesh(G3.box(.9, H, .9), T), -13 + x * 2.6, H / 2, z * 2.6);
  for (let y = 4; y < H; y += 8) { put(g, mesh(G3.box(6, .7, 6), P(side, 'metal', 'metal')), -13, y, 0); for (const s of [-1, 1]) { const b = put(g, mesh(G3.box(.5, 9.4, .5), T), -13, y + 4, s * 2.6); b.rotation.z = s * .56; } }
  for (const y of [28, 52, 76]) put(g, mesh(rb(9, 1.6, 2.4), P(side, 'hull')), -8, y, 0);
  put(g, mesh(new THREE.SphereGeometry(1.1, 10, 8), glow(0xff5a4a), false), -13, H + 1, 0);
  const b = put(g, mesh(drum(P0.r + 1.5, 1.05, .4, 44), P(side, 'slab', 'matte')), P0.x, 0, P0.z); b.receiveShadow = true;
  put(g, mesh(new THREE.RingGeometry(P0.r - 2.4, P0.r - 1, 48), glow(L.acc), false), P0.x, 1.12, P0.z).rotation.x = -Math.PI / 2;
  for (const a of [1, -1]) put(g, mesh(G3.box(P0.r * 1.3, .3, 2), 0xffd23f, false), P0.x, 1.1, P0.z).rotation.y = a * Math.PI / 4;
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; put(g, mesh(G3.cyl(.5, .5, 5, 6), P(side, 'hull')), P0.x + Math.cos(a) * (P0.r + 4), 2.5, P0.z + Math.sin(a) * (P0.r + 4)); put(g, mesh(new THREE.SphereGeometry(1.1, 8, 6), glow(L.acc), false), P0.x + Math.cos(a) * (P0.r + 4), 5.6, P0.z + Math.sin(a) * (P0.r + 4)); }
}
const PLAT = 128;                                      // koloni platformunun yarıçapı (derinlik yönünde)
const clearOf = (x, z, r) => Math.hypot(x, z) > 60 + r && Math.hypot(x - C.PAD.x, z - C.PAD.z) > 50 + r && Math.hypot((x - CC.x) * 1.25, z - CC.z) > PLAT + 14 + r;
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
  const g = new THREE.Group(), L = LOOK[side], Q = PAL[side]; scene.add(g); WORLDS[side].g = g; g.visible = false;
  const [st, sb] = soilTex(side); for (const t of [st, sb]) t.repeat.set(1100, 1100);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(120000, 64), new THREE.MeshStandardMaterial({ color: L.ground, map: st, bumpMap: sb, bumpScale: 2.2, roughness: .96, metalness: 0 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; g.add(gr);
  ridge(g, 9000, 300, 10, L.far[0], 0, -2300, 0, side === 'mars'); ridge(g, 15000, 760, 9, L.far[1], 0, -4300, 0, side === 'mars'); ridge(g, 26000, 1700, 8, L.far[2], 0, -8000, 0, false);
  ridge(g, 9000, 340, 9, L.far[0], -3200, 0, Math.PI / 2, side === 'mars'); ridge(g, 9000, 340, 9, L.far[0], 3200, 0, Math.PI / 2, side === 'mars'); ridge(g, 9000, 340, 9, L.far[0], 0, 3200, 0, side === 'mars');
  const soil = new THREE.MeshStandardMaterial({ color: L.rock, roughness: .95, metalness: 0, flatShading: true });
  if (side === 'moon') {                               // kraterler: yükselen kenar ve koyu taban
    const n = 90, rim = new THREE.InstancedMesh(new THREE.TorusGeometry(1, .22, 8, 30), new THREE.MeshStandardMaterial({ color: L.ground, roughness: .96, metalness: 0, map: st }), n), bed = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 30), new THREE.MeshStandardMaterial({ color: 0x66708f, roughness: 1, metalness: 0 }), n), o = new THREE.Object3D();
    rim.receiveShadow = bed.receiveShadow = true; rim.castShadow = true;
    for (let i = 0; i < n; i++) { let x, z, r; do { r = i < 26 ? R(8, 26) : R(24, 120); const a = R(0, 6.283), d = i < 26 ? R(100, 520) : R(420, 2600); x = Math.cos(a) * d - 60; z = Math.sin(a) * d - 120; } while (!clearOf(x, z, r)); o.position.set(x, .4, z); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.set(r, r, r * .42); o.updateMatrix(); rim.setMatrixAt(i, o.matrix); o.position.y = .5 + i * .004; o.updateMatrix(); bed.setMatrixAt(i, o.matrix); }
    g.add(rim, bed);
    const e = new THREE.Group(); e.position.set(-1500, 2100, -7200); g.add(e);   // gökte Dünya
    put(e, new THREE.Mesh(new THREE.SphereGeometry(430, 28, 18), new THREE.MeshToonMaterial({ color: 0x3f8fe0, gradientMap: grad, fog: false })));
    for (const [a, b, s] of [[.4, .3, 190], [1.2, -.4, 150], [-.5, -.1, 220], [.1, .9, 130], [-.9, .6, 120]]) { const c = put(e, new THREE.Mesh(new THREE.SphereGeometry(s, 10, 7), new THREE.MeshToonMaterial({ color: s > 200 ? 0xf4fbff : 0x63c06a, gradientMap: grad, fog: false }))); c.position.setFromSphericalCoords(428 - s * .55, 1.57 - b, a); c.scale.set(1, .7, 1); }
    put(e, new THREE.Mesh(new THREE.SphereGeometry(470, 28, 18), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, vertexShader: NV, fragmentShader: 'varying vec3 vN,vV,vP;void main(){float f=pow(clamp(-dot(normalize(vN),vV)*1.6,0.,1.),2.);gl_FragColor=vec4(.35,.65,1.,f*.7);}' })));
  } else {                                             // masa dağları
    for (let i = 0; i < 26; i++) { let x, z, r; do { r = R(26, 110); const a = R(0, 6.283), d = R(380, 2300); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (!clearOf(x, z, r + 40)); let y = 0, k = 1; for (let j = 0; j < 3; j++) { const h = R(18, 60); const c = mesh(G3.cyl(r * k * .86, r * k, h, 9), j % 2 ? L.low : L.rock); c.castShadow = true; put(g, c, x, y + h / 2, z); y += h; k *= .84; } }
    for (const [x, z, r, c] of [[-1700, -6900, 120, 0xfff0d8], [900, -7400, 60, 0xffe2c4]]) put(g, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: true, opacity: .75 })), x, 2300 + r, z);
  }
  { const n = 300, geo = new THREE.IcosahedronGeometry(1, 1), p = geo.attributes.position, off = {}; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(); const s = off[k] || (off[k] = R(.78, 1.15)); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } geo.computeVertexNormals();
    const rk = new THREE.InstancedMesh(geo, soil, n), o = new THREE.Object3D(); rk.castShadow = rk.receiveShadow = true;
    for (let i = 0; i < n; i++) { let x, z; const s = R(1, 4) * (i % 9 ? 1 : 2.6); do { const a = R(0, 6.283), d = 60 + Math.pow(Math.random(), 1.6) * 1500; x = Math.cos(a) * d - 50; z = Math.sin(a) * d - 110; } while (!clearOf(x, z, s)); o.position.set(x, s * .3, z); o.rotation.set(R(0, 3), R(0, 3), 0); o.scale.set(s, s * .7, s); o.updateMatrix(); rk.setMatrixAt(i, o.matrix); } g.add(rk); }
  const pads = new THREE.Group(); g.add(pads); padSet(pads, C.PAD, L, side); bake(pads);
  // platform: katmanlı temel, ışıklı kenar, merkezden binalara yollar
  const base = new THREE.Group(); base.position.set(CC.x, 0, CC.z); g.add(base); const list = [];
  const el = (geo, mat, y) => { const m = put(base, mesh(geo, mat), 0, y, 0); m.scale.x = .8; return m; };
  put(base, blob(PLAT * 1.35, 0x05061c, side === 'moon' ? .5 : .42), 0, .15, 0).scale.x = .84;
  el(turn([[.01, 0], [PLAT + 5, 0], [PLAT + 3.4, 1.5], [.01, 1.5]], 64), P(side, 'road', 'matte'), 0);
  el(turn([[.01, 0], [PLAT, 0], [PLAT, 1.7], [PLAT - 1, 2.3], [.01, 2.3]], 64), P(side, 'slab', 'matte'), .2);
  const ring = (a, b, y, m) => { const q = put(base, mesh(new THREE.RingGeometry(a, b, 64), m, false), 0, y, 0); q.rotation.x = -Math.PI / 2; q.scale.x = .8; return q; };
  ring(PLAT - 5, PLAT - 3.6, 2.56, glow(Q.line)); ring(33, 41, 2.56, P(side, 'road', 'matte')); ring(41, 41.7, 2.6, glow(Q.line)); ring(32.2, 33, 2.6, glow(Q.line));
  for (const k of Eco.BKEYS) if (k !== 'merkez') { const [x, z] = SLOT[k], dx = x - SLOT.merkez[0], dz = z - SLOT.merkez[1], l = Math.hypot(dx, dz), r = put(base, mesh(G3.box(l - 30, .3, 9), P(side, 'road', 'matte'), false), x - dx / l * (l - 30) / 2, 2.45, z - dz / l * (l - 30) / 2); r.rotation.y = -Math.atan2(dz, dx); for (const s of [-1, 1]) { const q = put(base, mesh(G3.box(l - 34, .34, .45), glow(Q.line), false), r.position.x - s * dz / l * 4.6, 2.46, r.position.z + s * dx / l * 4.6); q.rotation.y = r.rotation.y; } }
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283, x = Math.cos(a) * (PLAT - 1.5) * .8, z = Math.sin(a) * (PLAT - 1.5); put(base, mesh(rb(1.5, 3, 1.5), P(side, 'dark')), x, 3.4, z); put(base, mesh(G3.box(1, .8, 1), glow(i % 2 ? Q.acc : Q.warm), false), x, 5.1, z); list.push([x, 5.4, z, 9, i % 2 ? Q.acc : Q.warm]); }
  // yol kenarı lambaları
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .3, x = Math.cos(a) * 34 * .98, z = Math.sin(a) * 45 - 4; put(base, mesh(G3.cyl(.3, .45, 9, 6), P(side, 'metal', 'metal')), x, 6.6, z); put(base, mesh(rb(2.4, .7, 1), P(side, 'dark')), x, 11.2, z); put(base, mesh(G3.box(1.8, .25, .8), glow(Q.warm), false), x, 10.8, z); list.push([x, 10.6, z, 13, Q.warm]); }
  // rampa -> koloni -> pist yolları
  for (const [ax, az, bx, bz] of [[-24, -24, 16, PLAT - 6], [C.PAD.x + 26, C.PAD.z - 14, -PLAT * .72, 40]]) { const X = bx + CC.x, Z = bz + CC.z, l = Math.hypot(X - ax, Z - az), m = mesh(G3.box(l, .3, 9), P(side, 'road', 'matte'), false); put(base, m, (ax + X) / 2 - CC.x, .35, (az + Z) / 2 - CC.z).rotation.y = -Math.atan2(Z - az, X - ax); }
  bake(base); base.add(glowSet(list));
  return g;
}
