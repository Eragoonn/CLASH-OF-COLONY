// ---------- binalar: her seviye yeni parçalarla gözle görülür büyür ----------
// k(geometri, renk, tür, x, y, z): binaya parça ekler. ışık(x, y, z, boy, renk): parıltı noktası.
function kitFor(g, side) {
  const Q = PAL[side], L = g.userData.glows = []; g.userData.live = g.userData.live || [];
  const k = (geo, c = 'hull', kind = 'hull', x = 0, y = 0, z = 0, to = g) => put(to, mesh(geo, P(side, c, kind)), x, y, z);
  const lamp = (geo, c, x, y, z, to = g) => put(to, mesh(geo, glow(c), false), x, y, z);
  const spot = (x, y, z, s, c = Q.acc) => L.push([x, y, z, s, c]);
  // gövde çevresinde ışıklı pencere sırası
  const wins = (r, y, n, w = 1.6, h = 1.5, c = Q.warm, x = 0, z = 0, skip = 0) => { for (let i = 0; i < n; i++) { if (skip && i % skip === 0) continue; const a = i / n * 6.283, m = lamp(G3.box(w, h, .5), c, x + Math.sin(a) * r, y, z + Math.cos(a) * r); m.rotation.y = a; } };
  const ring = (r, w, y, c = 'trim', kind = 'hull', x = 0, z = 0) => { const m = k(new THREE.TorusGeometry(r, w, 8, 36), c, kind, x, y, z); m.rotation.x = Math.PI / 2; return m; };
  const base = (r, n = 8, x = 0, z = 0) => { const m = k(drum(r, 1.8, .6, n), 'dark', 'hull', x, 2.4, z); m.rotation.y = Math.PI / n; const t = k(drum(r - 1.6, .5, .15, n), 'slab', 'matte', x, 4.1, z); t.rotation.y = Math.PI / n; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.283; const q = lamp(G3.box(2.4, .35, .3), Q.warm, x + Math.sin(a) * (r * Math.cos(Math.PI / n) + .05), 3.5, z + Math.cos(a) * (r * Math.cos(Math.PI / n) + .05)); q.rotation.y = a; } };
  const dish = (x, y, z, r, ry = 0) => { const h = put(g, new THREE.Group(), x, y, z); h.rotation.y = ry; k(G3.cyl(.3, .4, r, 6), 'metal', 'metal', 0, r / 2, 0, h); const b = put(h, new THREE.Group(), 0, r, 0); b.rotation.x = .85; k(turn([[.01, 0], [r * .55, r * .13], [r, r * .46], [r * .95, r * .5], [r * .5, r * .2], [.01, r * .1]], 22), 'hull', 'hull', 0, 0, 0, b); k(G3.cyl(.12, .12, r * .75, 5), 'metal', 'metal', 0, r * .4, 0, b); lamp(new THREE.SphereGeometry(r * .1, 8, 6), Q.acc, 0, r * .8, 0, b); };
  const mast = (x, y, z, h) => { k(G3.cyl(.18, .4, h, 6), 'metal', 'metal', x, y + h / 2, z); lamp(new THREE.SphereGeometry(.55, 8, 6), 0xff5a4a, x, y + h + .3, z); spot(x, y + h + .3, z, 9, 0xff5a4a); };
  return { Q, k, lamp, spot, wins, ring, base, dish, mast, g };
}
const live = (g, o) => { g.userData.live.push(o); return o; };
const FLOOR = 4.6;                                     // binaların oturduğu döşeme yüksekliği

const BMAKE = {
  merkez(g, l, side) {
    const { Q, k, lamp, spot, wins, ring, base, dish, mast } = kitFor(g, side); base(25 + l * .6, 12);
    const T = [null, [[15, 9]], [[16, 9], [10, 9]], [[17, 10], [11.5, 11], [7.5, 9]], [[18, 10], [12.5, 13], [8.5, 14]], [[18.5, 11], [13, 14], [9, 17], [6, 13]]][l]; let y = FLOOR;
    T.forEach(([r, h], i) => {
      k(drum(r, h, .9, 36, r * .93), i % 2 ? 'hull2' : 'hull', 'hull', 0, y, 0); ring(r * .985, .42, y + 1.1); wins(r * .96, y + h * .52, Math.round(r * 1.5), 1.5, 1.7, Q.warm, 0, 0, 4); if (h > 11) wins(r * .945, y + h * .76, Math.round(r * 1.5), 1.5, 1.2, Q.warm, 0, 0, 3);
      k(drum(r * .97, 1.3, .4, 36, r * .86), 'trim', 'hull', 0, y + h, 0); y += h + 1.3;
      if (!i) for (let j = 0; j < 6; j++) { const a = j / 6 * 6.283 + .52, b = k(rb(2.6, h + 2, 4.6), 'hull2', 'hull', Math.sin(a) * r, y - h / 2 - 1, Math.cos(a) * r); b.rotation.y = a; const t = k(rb(2.8, .8, 5), 'trim', 'hull', Math.sin(a) * r, y + .4, Math.cos(a) * r); t.rotation.y = a; }
    });
    // komuta köprüsü: çepeçevre cam
    const cr = [0, 9, 8.5, 9.5, 11, 9][l]; k(turn([[.01, 0], [cr * .55, 0], [cr, 3], [cr, 3.6], [.01, 3.6]], 32), 'dark', 'hull', 0, y, 0); const gl = put(g, new THREE.Mesh(turn([[cr * .97, 0], [cr * .9, 3.4]], 32), glow(Q.acc)), 0, y + 3.6, 0); gl.castShadow = false; for (let j = 0; j < 12; j++) { const a = j / 12 * 6.283, b = k(G3.box(.4, 3.6, .5), 'dark', 'hull', Math.sin(a) * cr * .945, y + 5.3, Math.cos(a) * cr * .945); b.rotation.y = a; b.rotation.order = 'YXZ'; b.rotation.x = -.02 * cr; }
    k(turn([[.01, 0], [cr * .98, 0], [cr, .7], [cr * .6, 2.6], [.01, 3]], 32), 'hull', 'hull', 0, y + 7, 0); spot(0, y + 5, cr, 26); spot(cr, y + 5, 0, 18); y += 10;
    // giriş kapısı ve rampa
    k(rb(10, 8, 7), 'hull', 'hull', 0, FLOOR + 3.6, T[0][0] + 1); k(rb(11, 1.2, 8), 'trim', 'hull', 0, FLOOR + 8, T[0][0] + 1); lamp(G3.box(5.6, 5, .4), Q.acc, 0, FLOOR + 2.8, T[0][0] + 4.5); const rm = k(rb(8, .6, 8), 'metal', 'metal', 0, 3.7, T[0][0] + 8.6); rm.rotation.x = .16; spot(0, FLOOR + 3, T[0][0] + 6, 22);
    // yan modüller
    if (l > 1) for (const s of [-1, 1]) { const x = s * (T[0][0] + 7), c = k(turn([[.01, 0], [3.2, .4], [4.4, 1.8], [4.4, 10], [3.2, 11.4], [.01, 11.8]], 20), 'hull', 'hull', x, FLOOR + 4.6, -6); c.rotation.x = Math.PI / 2; for (const z of [-3.4, 3.4]) { const q = k(new THREE.TorusGeometry(4.5, .35, 6, 20), 'trim', 'hull', x, FLOOR + 4.6, z); } k(rb(6, 3, 5), 'dark', 'hull', x, FLOOR + 1, 0); lamp(new THREE.SphereGeometry(1.4, 12, 8), Q.warm, x, FLOOR + 4.6, 5.4).scale.z = .3; spot(x, FLOOR + 4.6, 6.4, 10, Q.warm); }
    dish(-T[0][0] * .55, FLOOR + T[0][1] + 1.2, T[0][0] * .45 * (l > 1 ? 1.35 : 1), 3 + l * .4, .5); mast(T[0][0] * .6, FLOOR + T[0][1] + 1, 6 + l, 6 + l * 2);
    if (l > 2) { mast(-2.4, y - 1, 0, 9 + l * 2); mast(2.2, y - 1, -1, 5 + l); for (let j = 0; j < 4; j++) { const a = j * 1.571 + .785, s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(9, 0); s.lineTo(7.6, 3); s.lineTo(0, 24 + l * 2); s.closePath(); const h = put(g, new THREE.Group()); h.rotation.y = a; const f = k(new THREE.ExtrudeGeometry(s, { depth: 1.4, bevelEnabled: true, bevelSize: .3, bevelThickness: .3, bevelSegments: 1 }), 'trim', 'hull', T[1][0] * .9, FLOOR + T[0][1], -.7, h); } }
    if (l > 3) { const h = live(g, put(g, new THREE.Group(), 0, y - (l > 4 ? 14 : 12), 0)); put(h, mesh(new THREE.TorusGeometry(17, .8, 10, 60), P(side, 'metal', 'metal'))).rotation.x = Math.PI / 2; for (let j = 0; j < 8; j++) { const a = j * .785, b = put(h, mesh(rb(3, 1.8, 2.2), P(side, 'hull')), Math.sin(a) * 17, 0, Math.cos(a) * 17); b.rotation.y = a; const q = put(h, mesh(G3.box(1.8, .7, .3), glow(Q.acc), false), Math.sin(a) * 18.3, 0, Math.cos(a) * 18.3); q.rotation.y = a; } g.userData.halo = h; }
    if (l > 4) { const o = live(g, put(g, new THREE.Group(), 0, y + 24, 0)); const m = put(o, mesh(new THREE.OctahedronGeometry(4.4, 0), P(side, 'ore', 'gem'))); m.scale.y = 1.5; g.userData.gem = o; spot(0, y + 24, 0, 60); lamp(G3.cyl(.35, .9, 18, 8), Q.acc, 0, y + 9, 0); }
    return y + (l > 4 ? 34 : l > 2 ? 18 : 6);
  },
  kubbe(g, l, side) {
    const { Q, k, lamp, spot, wins, ring, base, dish } = kitFor(g, side);
    if (!l) { base(15, 8); for (const [x, z, a] of [[-6, 3, .3], [6, 2, -.5], [0, -7, 1]]) { const t = put(g, new THREE.Group(), x, FLOOR, z); t.rotation.y = a; k(turn([[.01, 0], [4.8, 0], [4.8, 1], [3.6, 4.6], [1.4, 6.2], [.01, 6.4]], 10), 'hull', 'hull', 0, 0, 0, t); k(rb(2.8, 3.6, 2), 'trim', 'hull', 0, 1.8, 4, t); lamp(G3.box(1.5, 2.4, .3), Q.warm, 0, 1.6, 5.1, t); } spot(0, 7, 6, 18, Q.warm); return 15; }
    const r = 12.5 + l * 1.75; base(r + 3.4, 12);
    k(drum(r + 1.2, 3.6, .5, 40), 'hull', 'hull', 0, FLOOR, 0); ring(r + 1.1, .4, FLOOR + 3); wins(r + 1.05, FLOOR + 1.6, 22, 1.6, 1, Q.warm); k(drum(r + .2, .5, .1, 40), 0x6fb55a, 'matte', 0, FLOOR + 3.4, 0);
    // içerideki mahalle: yollar, evler, ağaçlar
    const y0 = FLOOR + 3.9; for (let i = 0; i < 4 + l * 3; i++) { const a = i * 2.4, d = r * (.12 + .66 * ((i * .37) % 1)), h = (3 + (i * 7 % 5) * 1.3 + l * 1.1) * (1.25 - d / r * .7), w = 2.6 + i % 3 * .7, x = Math.cos(a) * d, z = Math.sin(a) * d, b = put(g, new THREE.Group(), x, y0, z); b.rotation.y = a; k(rb(w, h, w, .4), i % 3 ? 'hull' : 'hull2', 'hull', 0, h / 2, 0, b); k(rb(w + .3, .6, w + .3, .2), 'trim', 'hull', 0, h, 0, b); for (let f = 1.2; f < h - .8; f += 1.7) for (const s of [0, 1]) { const q = lamp(G3.box(w * .72, .65, w + .12), Q.warm, 0, f, 0, b); q.rotation.y = s * 1.571; } }
    for (let i = 0; i < 9 + l * 3; i++) { const a = i * 1.9 + .8, d = r * (.35 + .55 * ((i * .61) % 1)), s = .8 + (i % 3) * .3, x = Math.cos(a) * d, z = Math.sin(a) * d; k(G3.cyl(.2, .3, 1.2, 5), 0x7a5236, 'matte', x, y0 + .5, z); k(new THREE.IcosahedronGeometry(1.25 * s, 1), i % 2 ? 0x57b45e : 0x86cf63, 'matte', x, y0 + 1.7 * s + .5, z); }
    const dm = put(g, new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, 0, 6.284, 0, 1.571), dome(side)), 0, FLOOR + 3.6, 0); dm.renderOrder = 4; dm.scale.y = .92; live(g, dm);
    // jeodezik kafes
    { const s = new THREE.IcosahedronGeometry(r * 1.003, 2), p = s.attributes.position, seen = new Set(), A = new THREE.Vector3(), B = new THREE.Vector3(); for (let i = 0; i < p.count; i += 3) for (let e = 0; e < 3; e++) { A.fromBufferAttribute(p, i + e); B.fromBufferAttribute(p, i + (e + 1) % 3); if (A.y < -.2 || B.y < -.2) continue; const m = A.clone().add(B).multiplyScalar(.5), key = [m.x, m.y, m.z].map(v => Math.round(v * 20)).join(); if (seen.has(key)) continue; seen.add(key); const ln = A.distanceTo(B), b = put(g, new THREE.Mesh(G3.box(.26, ln, .26), P(side, 'hull')), m.x, FLOOR + 3.6 + m.y * .92, m.z); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); } }
    k(rb(8, 6.6, 7), 'hull', 'hull', 0, FLOOR + 3, r + 2.6); k(rb(9, 1, 8), 'trim', 'hull', 0, FLOOR + 6.5, r + 2.6); lamp(G3.box(4.4, 4, .4), Q.acc, 0, FLOOR + 2.4, r + 6.2); spot(0, FLOOR + 3, r + 7, 18);
    for (let i = 1; i < l; i++) { const a = [2.5, .55, 3.7, 5.6][i - 1], d = r + 7.5, x = Math.cos(a) * d, z = Math.sin(a) * d; k(drum(6, 3, .5, 24), 'hull', 'hull', x, 2.4, z); ring(6, .3, 4.8, 'trim', 'hull', x, z); k(rb(3.4, 4.4, 3.4), 'hull2', 'hull', x, 7, z); wins(1.8, 7, 4, 2, 1, Q.warm, x, z); const q = put(g, new THREE.Mesh(new THREE.SphereGeometry(5.6, 28, 14, 0, 6.284, 0, 1.571), dome(side)), x, 5.3, z); q.renderOrder = 4; live(g, q); spot(x, 8, z, 13, Q.warm); }
    spot(0, FLOOR + 9, 0, 50, Q.warm); if (l > 3) { k(drum(2, 1.6, .3, 16), 'trim', 'hull', 0, FLOOR + 3 + r * .92, 0); k(G3.cyl(.2, .5, 9, 6), 'metal', 'metal', 0, FLOOR + 8 + r * .92, 0); lamp(new THREE.SphereGeometry(.8, 10, 8), Q.acc, 0, FLOOR + 13 + r * .92, 0); spot(0, FLOOR + 13 + r * .92, 0, 16); }
    return FLOOR + r + 10;
  },
  maden(g, l, side) {
    const { Q, k, lamp, spot, wins, ring, base, dish, mast } = kitFor(g, side), gem = P(side, 'ore', 'gem');
    for (let i = 0; i < 5 + l * 3; i++) { const a = 2.1 + i * .29, d = 19 + i % 3 * 2.4; crystal(g, 0, Math.cos(a) * d, Math.sin(a) * d, 1.5 + (i * 5 % 4) * .6 + l * .22, gem).position.y += 2.3; if (i % 3 === 0) spot(Math.cos(a) * d, 6, Math.sin(a) * d, 17, Q.ore); }
    if (!l) { base(12, 8); lamp(new THREE.CircleGeometry(6, 24), 0x120c1e, 0, 4.7, 0).rotation.x = -Math.PI / 2; crystal(g, 0, 0, 0, 2.4, gem).position.y = 5; spot(0, 7, 0, 22, Q.ore); const q = k(G3.cyl(.4, .4, 11, 6), 0xd9a860, 'matte', 7, 8.6, 5); q.rotation.z = -.5; k(rb(5.4, 1, 1), 'metal', 'metal', 9.6, 13.2, 5).rotation.z = -.5; return 16; }
    base(17, 10); const h = 19 + l * 4.4, y = FLOOR;
    k(turn([[7, 0], [10, 0], [10, 2.4], [9, 3], [7, 3], [6.6, 0]], 28), 'dark', 'hull', 0, y, 0); lamp(new THREE.CircleGeometry(7, 28), 0x0c0816, 0, y + .5, 0).rotation.x = -Math.PI / 2; lamp(new THREE.TorusGeometry(7, .3, 6, 30), Q.ore, 0, y + 2.6, 0).rotation.x = Math.PI / 2; spot(0, y + 2, 0, 40, Q.ore);
    // dört ayaklı kule: çapraz destekler
    const top = 3.4, bot = 8.6, at = (c, t) => { const s = bot + (top - bot) * t; return new THREE.Vector3([-1, 1, 1, -1][c] * s, y + h * t, [-1, -1, 1, 1][c] * s); }, bar = (a, b, w, n, kd) => { const d = b.clone().sub(a), m = k(rb(w, d.length(), w, w * .2), n, kd, ...a.clone().add(b).multiplyScalar(.5).toArray()); m.quaternion.setFromUnitVectors(UP, d.normalize()); };
    for (let c = 0; c < 4; c++) { bar(at(c, 0), at(c, 1), 1.5, 'trim', 'hull'); const N = 3 + (l > 2 ? 1 : 0); for (let i = 0; i < N; i++) { bar(at(c, i / N), at((c + 1) % 4, i / N), .7, 'hull', 'hull'); bar(at(c, i / N), at((c + 1) % 4, (i + 1) / N), .5, 'metal', 'metal'); } }
    k(rb(10, 3.4, 10), 'hull', 'hull', 0, y + h + 1.2, 0); k(rb(10.8, 1, 10.8), 'trim', 'hull', 0, y + h + 3.2, 0); wins(5.1, y + h + 1.2, 4, 7, 1, Q.warm);
    const w = live(g, put(g, new THREE.Group(), 0, y + h + 9.4, 0)); put(w, mesh(new THREE.TorusGeometry(5, .7, 10, 30), P(side, 'metal', 'metal'))); for (let i = 0; i < 4; i++) put(w, mesh(rb(9.6, .6, .6), P(side, 'trim'))).rotation.z = i * .785; put(w, mesh(G3.cyl(1.2, 1.2, 2, 14), P(side, 'dark'))).rotation.x = Math.PI / 2; g.userData.spin = [w, 1.1 + l * .3]; for (const s of [-1, 1]) bar(new THREE.Vector3(s * 2, y + h + 3, s * 1.6), new THREE.Vector3(0, y + h + 9.4, s * 1.6), .9, 'hull', 'hull');
    const lf = live(g, put(g, new THREE.Group(), 0, 6, 0)); put(lf, mesh(rb(4.6, 3, 4.6), P(side, 'dark'))); for (const [a, b] of [[-1, 0], [1, .6], [0, -1]]) crystal(lf, 0, a, b, 1.2, gem).position.y = 2.4; g.userData.lift = [lf, h - 2];
    // taşıyıcı bant ve ayıklama binası
    if (l > 1) { bar(new THREE.Vector3(7, y + 11, -3), new THREE.Vector3(20, y + 4.4, -9), 2.6, 'metal', 'metal'); k(rb(9, 8, 8), 'hull', 'hull', 23, y + 3, -10); k(rb(9.8, 1, 8.8), 'trim', 'hull', 23, y + 7.2, -10); lamp(G3.box(5, 2, .3), Q.warm, 23, y + 3.6, -5.8); lamp(G3.box(3, 1.4, .3), Q.ore, 23, y + 1, -5.8); spot(23, y + 3, -5, 15, Q.warm); }
    for (let i = 3; i <= l; i++) { const x = -15 + (i - 3) * 11, z = -21; k(turn([[.01, 0], [4, 0], [4, 9], [1.4, 13], [.01, 13]], 20), 'hull', 'hull', x, 2.4, z); ring(4.05, .3, 9, 'trim', 'hull', x, z); wins(4, 6, 6, 1, 3, Q.ore, x, z); spot(x, 7, z + 4, 13, Q.ore); k(pipe([[x, 15, z], [x, 18, z + 3], [x * .4, 16, z + 9], [x * .3, 10, z + 13]], .6), 'metal', 'metal'); }
    if (l > 3) mast(4, y + h + 3.6, -4, 8); return y + h + 17;
  },
  depo(g, l, side) {
    const { Q, k, lamp, spot, ring, base, wins } = kitFor(g, side), n = Math.max(1, l), h = l ? 13 + l * 2 : 5, r = l ? 5.7 : 4.4; g.userData.fill = [];
    if (l < 3) base(l < 2 ? 12 : 17, 8); else { k(rb(33, 2, 30, .7), 'dark', 'hull', 0, 3.2, 0); k(rb(31, .6, 28, .2), 'slab', 'matte', 0, 4.4, 0); for (const s of [-1, 1]) lamp(G3.box(24, .35, .3), Q.warm, 0, 3.5, s * 15.02); }
    const S = n === 1 ? [[0, 0]] : n === 2 ? [[-7.4, 0], [7.4, 0]] : [[-8.6, -6.6], [8.6, -6.6], [-8.6, 7.4], [8.6, 7.4], [0, .4]];
    for (let i = 0; i < n; i++) {
      const [x, z] = S[i], H = h + (i === 4 ? 6 : 0), y = FLOOR; k(turn([[.01, 0], [r + 1.4, 0], [r + 1.4, 1.2], [r + .5, 2.6], [.01, 2.6]], 26), 'trim', 'hull', x, y, z);
      const f = put(g, new THREE.Mesh(drum(r - .7, 1, .02, 22), P(side, 'ore', 'gem')), x, y + 2.6, z); live(g, f); g.userData.fill.push([f, H, y + 2.6]);
      const t = live(g, put(g, new THREE.Mesh(G3.cyl(r, r, H, 30, 1, true), dome(side, Q.glass, .13)), x, y + 2.6 + H / 2, z)); t.renderOrder = 4; for (const u of [.02, .34, .67, .98]) ring(r + .1, .32, y + 2.6 + H * u, 'hull', 'hull', x, z);
      for (let a = 0; a < 6; a++) k(rb(.8, H, .8), 'hull', 'hull', x + Math.cos(a * 1.047) * r, y + 2.6 + H / 2, z + Math.sin(a * 1.047) * r);
      k(turn([[.01, 4.6], [1.6, 4.4], [r * .8, 2.6], [r + .7, 0], [r + .7, -.8], [.01, -.8]].reverse(), 28), 'hull', 'hull', x, y + 3 + H, z); ring(r + .7, .35, y + 2.6 + H, 'trim', 'hull', x, z); k(drum(1.3, 1.6, .3, 12), 'trim', 'hull', x, y + 7.2 + H, z); lamp(G3.cyl(.6, .6, .6, 8), Q.acc, x, y + 9.1 + H, z); spot(x, y + 2 + H * .5, z + r, 22, Q.ore);
    }
    if (l > 1) { for (let i = 1; i < Math.min(n, 4); i++) { const a = S[i - 1], b = S[i], y = FLOOR + h * .72; k(pipe([[a[0], y, a[1] + r], [(a[0] + b[0]) / 2, y + 1, Math.max(a[1], b[1]) + r + 2.4], [b[0], y, b[1] + r]], .7), 'metal', 'metal'); } }
    // kasa: kalın kapılı zırhlı oda
    if (l > 1) { const z = l < 3 ? 12 : 17; k(rb(10, 7, 6), 'dark', 'hull', 0, 5.8, z); const d = k(drum(2.7, 1, .3, 24), 'metal', 'metal', 0, 5.8, z + 2.9); d.rotation.x = Math.PI / 2; for (let a = 0; a < 3; a++) k(rb(4, .5, .5), 'trim', 'hull', 0, 5.8, z + 4.1).rotation.z = a * 1.047; lamp(new THREE.TorusGeometry(2.9, .16, 6, 28), 0x4ee07a, 0, 5.8, z + 3.3); spot(0, 6, z + 4, 11, 0x4ee07a); }
    return FLOOR + h + 14 + (l > 4 ? 6 : 0);
  },
  sera(g, l, side) {
    const { Q, k, lamp, spot, ring, base } = kitFor(g, side), pink = 0xff7ad9;
    if (!l) { k(rb(24, 1.6, 17, .5), 'dark', 'hull', 0, 3, 0); k(rb(22, .8, 15, .2), 'soil', 'matte', 0, 3.8, 0); for (let i = 0; i < 10; i++) { const x = -8 + i % 5 * 4, z = i < 5 ? -3.6 : 3.6; k(new THREE.IcosahedronGeometry(1, 1), 0x5fc46a, 'matte', x, 4.9, z); } k(rb(6, 3, .5), 0x5fc46a, 'hull', -8, 8, 8); k(G3.cyl(.2, .2, 5, 5), 'metal', 'metal', -8, 5, 8); return 12; }
    const len = 23 + l * 2.2, r = 5.4, W = 11.6; k(rb(len + 6, 2, l * W + 4, .7), 'dark', 'hull', 0, 3.3, 0); for (const s of [-1, 1]) lamp(G3.box(len, .35, .3), Q.warm, 0, 3.6, s * (l * W / 2 + 2.02));
    const pm = P(side, 0x4fb85c, 'matte'), pm2 = P(side, 0x8fdc6e, 'matte');
    for (let i = 0; i < l; i++) {
      const z = (i - (l - 1) / 2) * W, q = put(g, new THREE.Group(), 0, FLOOR - .4, z); k(rb(len + .8, 1.8, r * 2 + .5, .4), 'hull', 'hull', 0, .8, 0, q); k(G3.box(len - 1.4, .6, r * 1.7), 'soil', 'matte', 0, 1.6, 0, q);
      for (let c = 0; c < len / 2.7 - 1; c++) for (const s of [-1, 0, 1]) { const x = -len / 2 + 2.6 + c * 2.7, t = (c + i + s) % 3; const b = put(q, new THREE.Mesh(new THREE.IcosahedronGeometry(t ? .95 : 1.15, 0), t ? pm : pm2), x, 2.7, s * 2.9); b.scale.y = t ? 1.7 : .9; if ((c + s + i) % 2 === 0) lamp(new THREE.IcosahedronGeometry(.42, 0), i % 2 ? 0xffc23a : 0xff5a44, x + .7, 3.6, s * 2.9 + .6, q); }
      for (const s of [-1, 1]) { lamp(G3.box(len - 3, .22, .4), pink, 0, r + .4, s * 1.7, q); }
      const t = live(g, put(g, new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, true, 0, Math.PI), dome(side, 0xc4ffe0, .09)), 0, FLOOR + 1.3, z)); t.rotation.set(0, 0, Math.PI / 2); t.renderOrder = 4;
      for (let c = 0; c <= 4; c++) { const a = put(q, mesh(new THREE.TorusGeometry(r, .3, 6, 20, Math.PI), P(side, 'hull')), -len / 2 + c * len / 4, 1.7, 0); a.rotation.y = Math.PI / 2; } k(G3.box(len, .4, .4), 'hull', 'hull', 0, r + 1.7, 0, q);
      for (const s of [-1, 1]) { const e = k(turn([[.01, 0], [r, 0], [r, .5], [.01, .5]], 24), 'hull2', 'hull', s * len / 2, 1.7, 0, q); e.rotation.z = -s * Math.PI / 2; } lamp(G3.box(.4, 3.4, 2.6), Q.acc, len / 2 + .7, 2.6, 0, q); spot(-len * .22, FLOOR + 5, z, 25, pink); spot(len * .24, FLOOR + 5, z, 25, pink);
    }
    if (l > 1) { const x = -len / 2 - 7; k(turn([[.01, 0], [3.8, 0], [3.8, 8], [2.4, 10.6], [.01, 11]], 20), 'hull', 'hull', x, 2.4, 0); ring(3.85, .3, 9.6, 'trim', 'hull', x, 0); lamp(G3.box(.3, 4, 1.6), 0x5fd4ff, x + 3.8, 7, 0); k(pipe([[x, 12, 0], [x + 3, 14, 0], [x + 7, 12, 0]], .5), 'metal', 'metal'); }
    return 18;
  },
  kalkan(g, l, side) {
    const { Q, k, lamp, spot, ring, base, wins } = kitFor(g, side);
    if (!l) { base(11, 6); k(rb(1, 8, 1), 'metal', 'metal', 0, 8, 0); k(rb(8, 5.4, .8), 'trim', 'hull', 0, 12, 0); lamp(G3.box(5, 1, .9), 0xffd23f, 0, 12.6, 0); return 18; }
    const h = 17 + l * 4.6, y = FLOOR, top = y + h + 9; base(15, 6);
    k(turn([[.01, 0], [9, 0], [8, 3.4], [4.4, 6], [3, h * .62], [4.4, h], [.01, h]], 6), 'hull', 'hull', 0, y, 0); k(turn([[.01, 0], [9.3, 0], [8.7, 1.6], [.01, 1.6]], 6), 'trim', 'hull', 0, y, 0); for (let i = 0; i < 6; i++) { const a = i * 1.047 + .524, q = lamp(G3.box(.7, h * .5, .3), Q.acc, Math.sin(a) * 3.15, y + h * .46, Math.cos(a) * 3.15); q.rotation.y = a; }
    k(drum(6.2, 1.8, .5, 6, 5), 'dark', 'hull', 0, y + h, 0); ring(5, .5, y + h + 2, 'trim');
    // çekirdeği tutan taç yaprakları
    for (let i = 0; i < 6; i++) { const u = put(g, new THREE.Group(), 0, y + h + 1.6, 0); u.rotation.y = i * 1.047; const p = k(rb(.9, 9 + l * .5, 2.4, .35), i % 2 ? 'hull' : 'trim', 'hull', 5.8, 4, 0, u); p.rotation.z = -.38; }
    const core = live(g, put(g, new THREE.Mesh(new THREE.IcosahedronGeometry(3 + l * .3, 2), glow(Q.acc)), 0, top, 0)); g.userData.core = core; spot(0, top, 0, 46 + l * 8);
    const o = live(g, put(g, new THREE.Group(), 0, top, 0)); for (let i = 0; i < Math.min(3, l); i++) { const t = put(o, mesh(new THREE.TorusGeometry(7.6 + i * 2, .42, 8, 44), P(side, 'metal', 'metal'))); t.rotation.set(1.57 + i * .5, i * .7, 0); for (const s of [0, 1.571, 3.142, 4.712]) put(t, mesh(rb(1.6, 1.1, 1.1), glow(Q.acc), false), Math.cos(s) * (7.6 + i * 2), Math.sin(s) * (7.6 + i * 2), 0); } g.userData.orbit = o;
    // çevredeki enerji direkleri
    for (let i = 0; i < l + 1; i++) { const a = i / (l + 1) * 6.283 + .5, x = Math.cos(a) * 13, z = Math.sin(a) * 13; k(turn([[.01, 0], [1.7, 0], [1.1, 2], [.8, 7], [1.3, 8], [.01, 8]], 8), 'hull2', 'hull', x, y - .4, z); lamp(new THREE.SphereGeometry(1.15, 12, 8), Q.acc, x, y + 8.6, z); spot(x, y + 8.6, z, 16); if (l > 2) k(pipe([[x, 4.4, z], [x * .8, 5, z * .8], [x * .55, 5, z * .55]], .45), 'metal', 'metal'); }
    return top + 14;
  },
  dron(g, l, side) {
    const { Q, k, lamp, spot, ring, base, wins, mast } = kitFor(g, side);
    if (!l) { base(12, 8); lamp(new THREE.RingGeometry(5, 5.8, 32), 0xffd23f, 0, 4.75, 0).rotation.x = -Math.PI / 2; for (let i = 0; i < 4; i++) { const a = i * 1.571 + .785; k(new THREE.ConeGeometry(.9, 2.4, 10), 0xff8a3d, 'hull', Math.cos(a) * 8, 5.8, Math.sin(a) * 8); } return 12; }
    k(rb(26, 2, 40, .7), 'dark', 'hull', 0, 3.3, 0); k(rb(24, .5, 38, .2), 'slab', 'matte', 0, 4.3, 0);
    // kavisli hangar
    const z0 = -10; const sh = new THREE.Shape(); sh.moveTo(-10, 0); sh.lineTo(-10, 5); sh.quadraticCurveTo(-9.4, 12.4, 0, 13); sh.quadraticCurveTo(9.4, 12.4, 10, 5); sh.lineTo(10, 0); sh.closePath();
    k(new THREE.ExtrudeGeometry(sh, { depth: 14, bevelEnabled: true, bevelSize: .5, bevelThickness: .5, bevelSegments: 2, curveSegments: 14 }), 'hull', 'hull', 0, FLOOR, z0 - 7); for (const z of [-6.4, 0, 6.4]) { const s2 = new THREE.Shape(sh.getPoints(14).map(p => p.multiplyScalar(1.05))); k(new THREE.ExtrudeGeometry(s2, { depth: 1.1, bevelEnabled: false, curveSegments: 14 }), 'trim', 'hull', 0, FLOOR - .2, z0 + z - .5); }
    lamp(G3.box(14, 7, .4), 0x141a3c, 0, FLOOR + 3.6, z0 + 7.7); for (let i = 0; i < 5; i++) lamp(G3.box(13, .35, .3), Q.warm, 0, FLOOR + 1.2 + i * 1.4, z0 + 7.95); spot(0, FLOOR + 4, z0 + 9, 30, Q.warm);
    // iniş pedleri ve park etmiş dronlar
    const N = Math.min(5, l + 1), pos = [[-6, 5], [6, 5], [-6, 15], [6, 15], [0, 10]]; g.userData.bob = [];
    for (let i = 0; i < N; i++) { const [x, z] = pos[i]; k(drum(4.3, .5, .15, 26), 'road', 'matte', x, FLOOR - .1, z); lamp(new THREE.RingGeometry(3.5, 3.9, 30), Q.acc, x, FLOOR + .48, z).rotation.x = -Math.PI / 2; const d = live(g, put(g, droneMesh(side).g, x, FLOOR + 2, z)); d.scale.setScalar(.72); g.userData.bob.push([d, FLOOR + 2, i]); spot(x, FLOOR + 1.6, z, 10); }
    if (l > 2) { k(turn([[.01, 0], [2.6, 0], [2, 12], [4, 14], [4, 17], [3, 18.4], [.01, 18.6]], 20), 'hull', 'hull', 15.6, 2.4, -14); wins(3.95, 17.9, 10, 2, 1.8, Q.acc, 15.6, -14); mast(15.6, 20.8, -14, 6 + l); spot(15.6, 18, -10, 15); }
    if (l > 4) { k(rb(9, 6, 12), 'hull2', 'hull', -16, 6, -10); k(rb(9.6, 1, 12.6), 'trim', 'hull', -16, 9.4, -10); lamp(G3.box(.3, 2, 8), Q.warm, -11.4, 6.4, -10); }
    return 23 + (l > 2 ? 10 : 0);
  },
  iskele(g, l, side) {
    const { Q, k, lamp, spot, ring, base, mast } = kitFor(g, side);
    if (!l) { base(14, 12); for (const a of [.785, -.785]) lamp(G3.box(16, .3, 2), 0xffd23f, 0, 4.75, 0).rotation.y = a; return 12; }
    base(17, 16); ring(12.5, .3, FLOOR + .2, 'trim'); lamp(new THREE.RingGeometry(10.4, 11.2, 44), Q.acc, 0, FLOOR + .1, 0).rotation.x = -Math.PI / 2; k(turn([[3.4, 0], [6, 0], [5.2, 2.6], [3.8, 2.6], [3.4, 0]], 24), 'dark', 'hull', 0, FLOOR, 0);
    const h = 24 + l * 4.6; // kafes kule
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k(rb(.9, h, .9, .2), 'trim', 'hull', -11 + x * 2.2, FLOOR + h / 2, z * 2.2); for (let y = 2; y < h; y += 5) { k(rb(5.6, .5, 5.6, .15), 'metal', 'metal', -11, FLOOR + y, 0); for (const s of [-1, 1]) { const b = k(rb(.4, 6, .4, .1), 'hull', 'hull', -11, FLOOR + y + 2.4, s * 2.2); b.rotation.z = s * .72; } } k(rb(7, 2.6, 7), 'hull', 'hull', -11, FLOOR + h + 1, 0); mast(-11, FLOOR + h + 2, 0, 6);
    for (const u of [.42, .78]) { k(rb(8, 1.2, 2), 'hull', 'hull', -5.8, FLOOR + h * u, 0); lamp(G3.box(6, .2, .3), Q.warm, -5.8, FLOOR + h * u, 1.05); }
    // rampadaki roket seviyeyle büyür
    const rh = 12 + l * 3.4, rr = 2 + l * .16, y = FLOOR + 3; k(turn([[.01, 0], [rr, 0], [rr, rh], [.01, rh]], 26), 'hull', 'hull', 0, y, 0); k(turn([[.01, 7], [.7, 5.6], [rr * .8, 2.4], [rr, 0], [.01, 0]].reverse(), 26), 'trim', 'hull', 0, y + rh, 0); for (const u of [.2, .62]) ring(rr + .05, .26, y + rh * u, 'trim'); k(turn([[.01, 0], [rr * .9, 0], [rr * .5, 2], [.01, 2]], 18), 'dark', 'hull', 0, y - 1.8, 0); for (let i = 0; i < 4; i++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(3.4, -1.4); s.lineTo(3.4, 1.2); s.lineTo(0, 6); s.closePath(); const u = put(g, new THREE.Group(), 0, y, 0); u.rotation.y = i * 1.571 + .785; k(new THREE.ExtrudeGeometry(s, { depth: .4, bevelEnabled: false }), 'trim', 'hull', rr * .9, 1, -.2, u); } lamp(new THREE.SphereGeometry(rr * .45, 14, 10), Q.acc, 0, y + rh * .8, rr * .78); spot(0, y + rh * .8, rr + 1, 12);
    for (let i = 0; i < 2; i++) { const s = i ? 1 : -1; if (l > 2) { k(rb(1, rh * .8, 1.6, .3), 'hull2', 'hull', 0, y + rh * .3, s * (rr + 1.4)); k(turn([[.01, 0], [1.3, 0], [1.3, rh * .6], [.01, rh * .6 + 2.4]], 16), 'hull', 'hull', 0, y, s * (rr + 1.5)); } }
    // yakıt küreleri
    for (let i = 0; i < Math.min(3, l); i++) { const x = 10 + (i % 2) * 7, z = -7 + i * 6.6; k(new THREE.SphereGeometry(3.4, 22, 16), 'hull', 'hull', x, FLOOR + 5, z); ring(3.45, .3, FLOOR + 5, 'trim', 'hull', x, z); for (let a = 0; a < 4; a++) k(G3.cyl(.25, .3, 4.4, 5), 'metal', 'metal', x + Math.cos(a * 1.571) * 2.6, FLOOR + 1.6, z + Math.sin(a * 1.571) * 2.6); k(pipe([[x - 3, FLOOR + 3, z], [x - 6, FLOOR + .8, z * .5], [4, FLOOR + 1, 0]], .4), 'metal', 'metal'); }
    for (let i = 0; i < 8; i++) { const a = i * .785; lamp(new THREE.SphereGeometry(.5, 8, 6), i % 2 ? 0xff5a4a : Q.warm, Math.cos(a) * 15.4, FLOOR + .6, Math.sin(a) * 15.4); spot(Math.cos(a) * 15.4, FLOOR + .8, Math.sin(a) * 15.4, 7, i % 2 ? 0xff5a4a : Q.warm); }
    return FLOOR + h + 14;
  }
};

// ---------- dron: hem üste park eder hem yağmaya uçar ----------
function droneMesh(side) {
  const g = new THREE.Group(), Q = PAL[side], pr = [], p = (geo, c, kd, x, y, z) => put(g, mesh(geo, P(side, c, kd)), x, y, z);
  p(turn([[.01, 0], [2.2, .2], [3.1, 1], [2.6, 1.9], [1.4, 2.4], [.01, 2.5]], 22), 'hull', 'hull', 0, -.8, 0).scale.z = 1.15; p(turn([[.01, 0], [3.12, 0], [3.12, .34], [.01, .34]], 22), 'trim', 'hull', 0, .05, 0).scale.z = 1.15; p(new THREE.SphereGeometry(1.35, 18, 12), 'dark', 'metal', 0, 1, 1.1);
  const eye = put(g, new THREE.Mesh(new THREE.SphereGeometry(.72, 14, 10), new THREE.MeshBasicMaterial({ color: Q.acc })), 0, .1, 3.3);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const a = p(rb(4, .6, .9, .25), 'dark', 'hull', x * 3.6, .5, z * 2.4); a.rotation.y = -x * z * .55; const t = p(new THREE.TorusGeometry(2.1, .32, 8, 24), 'hull', 'hull', x * 5.4, .7, z * 3.6); t.rotation.x = Math.PI / 2; p(G3.cyl(.5, .5, 1, 10), 'trim', 'hull', x * 5.4, .6, z * 3.6); const b = put(g, new THREE.Mesh(new THREE.CircleGeometry(1.85, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false })), x * 5.4, .8, z * 3.6); b.rotation.x = -Math.PI / 2; pr.push(b); put(g, new THREE.Mesh(new THREE.SphereGeometry(.24, 6, 5), glow(x < 0 ? 0xff5a4a : 0x4ee07a)), x * 7.6, .7, z * 3.6); }
  return { g, pr, eye };
}

const COLS = {};
function makeColony(side) {
  const g = new THREE.Group(), Q = PAL[side]; g.position.set(CC.x, 0, CC.z); WORLDS[side].g.add(g);
  const c = { side, g, L: LOOK[side], b: {}, lv: {}, top: {}, pop: 0, fill: 0, pulse: {}, jobs: {}, t: R(0, 50), hit: 9 };
  // yürüyen kolonistler: gövde, kask, altın vizör, sırt çantası
  const N = 40, parts = [[turn([[.01, 0], [.9, 0], [1.2, .8], [1.15, 2.4], [.7, 3.1], [.01, 3.2]], 12), P(side, 'hull')], [new THREE.SphereGeometry(1.2, 16, 12), P(side, 'hull')], [new THREE.SphereGeometry(.98, 14, 10), P(side, 0xffb938, 'metal')], [rb(1.5, 2, .9, .25), P(side, 'trim')]].map(([q, m]) => { const o = new THREE.InstancedMesh(q, m, N); o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; });
  c.ppl = { N, m: parts, d: Array.from({ length: N }, (_, i) => ({ r: i % 3 ? 37 : 34.6 + (i % 5) * 1.3, a: i * 2.4, w: (i % 2 ? 1 : -1) * R(.03, .07), f: R(6, 9) })) };
  const rv = new THREE.Group(), p = (geo, n, kd, x, y, z) => put(rv, mesh(geo, P(side, n, kd)), x, y, z); p(rb(9, 2, 5, .5), 'hull', 'hull', 0, 3, 0); p(rb(3.4, 2.8, 4.4, .6), 'dark', 'metal', 2.6, 5, 0); p(rb(4.6, .6, 5.2, .2), 'trim', 'hull', -2, 4.2, 0); c.rvOre = put(rv, new THREE.Group(), -2, 4.6, 0); for (const [a, b] of [[-.9, .8], [.8, .3], [0, -1]]) crystal(c.rvOre, 0, a, b, 1.1, P(side, 'ore', 'gem')); for (const x of [-3, 0, 3]) for (const z of [-2.7, 2.7]) { const w = p(G3.cyl(1.4, 1.4, 1, 16), 0x23243c, 'matte', x, 1.5, z); w.rotation.x = Math.PI / 2; p(G3.cyl(.6, .6, 1.1, 10), 'metal', 'metal', x, 1.5, z).rotation.x = Math.PI / 2; } for (const z of [-1.4, 1.4]) put(rv, mesh(new THREE.SphereGeometry(.4, 8, 6), glow(0xfff1c4), false), 4.5, 3.4, z); rv.add(glowSet([[5, 3.4, 0, 16, 0xfff1c4]])); g.add(rv); c.rover = rv;
  c.shield = put(g, new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, 6.284, 0, 1.571), shieldMat), 0, 2, 0); c.shield.scale.set(PLAT * .86, 74, PLAT * 1.04); c.shield.renderOrder = 6; c.shield.visible = false; c.shK = 0;
  COLS[side] = c;
  for (const k of Eco.BKEYS) setBuilding(c, k, k === 'merkez' ? 1 : 0);
  return c;
}
// Hareketsiz parçaları malzemeye göre tek ağda birleştirir: telefonda çizim sayısı düşük kalır.
// Gövde malzemelerinde panel dokusu ölçekli oturtulur ve yere yakın yüzeyler hafif karartılır.
function bake(g) {
  const u = g.userData, liveS = new Set([u.lamp, ...(u.live || [])]), by = new Map(), out = [];
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert();
  (function walk(o) { for (const c of o.children) { if (liveS.has(c)) { if (o === g) out.push(c); continue; } if (c.isMesh) { const k = c.material.uuid + c.castShadow; if (!by.has(k)) by.set(k, []); by.get(k).push(c); } walk(c); } })(g);
  const keep = [...liveS].filter(Boolean), nm = new THREE.Matrix3(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), fn = new THREE.Vector3(), tri = [0, 1, 2].map(() => new THREE.Vector3());
  for (const list of by.values()) {
    const mt = list[0].material, pb = mt.isMeshStandardMaterial, pan = mt.map === panelTex; let n = 0; const gs = list.map(m => { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry; n += q.attributes.position.count; return q; });
    const Pn = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), Cn = pb ? new Float32Array(n * 3) : null; let o = 0;
    list.forEach((m, mi) => { const q = gs[mi], p = q.attributes.position, nn = q.attributes.normal, w = q.attributes.uv, tint = .96 + (mi * 37 % 9) * .008; m4.multiplyMatrices(inv, m.matrixWorld); nm.getNormalMatrix(m4);
      for (let i = 0; i < p.count; i += 3) { for (let j = 0; j < 3; j++) { const e = o + i + j; tri[j].fromBufferAttribute(p, i + j).applyMatrix4(m4); Pn.set([tri[j].x, tri[j].y, tri[j].z], e * 3); v.fromBufferAttribute(nn, i + j).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], e * 3); if (w) U.set([w.getX(i + j), w.getY(i + j)], e * 2); }
        if (pan) { fn.crossVectors(a.subVectors(tri[1], tri[0]), b.subVectors(tri[2], tri[0])); const ax = Math.abs(fn.x), ay = Math.abs(fn.y), az = Math.abs(fn.z); for (let j = 0; j < 3; j++) { const t = tri[j], e = (o + i + j) * 2; U[e] = (ay >= ax && ay >= az ? t.x : ax > az ? t.z : t.x) / 26; U[e + 1] = (ay >= ax && ay >= az ? t.z : t.y) / 26; } }
        if (pb) for (let j = 0; j < 3; j++) { const e = (o + i + j) * 3, y = Pn[e + 1], ny = N[e + 1], s = clamp((y - 1.5) / 13), ao = (.66 + .34 * s * (2 - s)) * (ny < -.3 ? .72 : 1) * tint; Cn[e] = ao; Cn[e + 1] = ao; Cn[e + 2] = Math.min(1, ao * 1.03); } }
      o += p.count; m.geometry.dispose(); });
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(Pn, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(U, 2)); if (pb) bg.setAttribute('color', new THREE.BufferAttribute(Cn, 3));
    const r = new THREE.Mesh(bg, pb ? lit(mt) : mt); r.castShadow = list[0].castShadow; r.receiveShadow = true; r.renderOrder = list[0].renderOrder; out.push(r);
  }
  while (g.children.length) g.remove(g.children[0]); for (const o of [...keep, ...out]) if (o.parent !== g) g.add(o);
}
const BR = { merkez: 30, kubbe: 30, maden: 28, depo: 25, sera: 28, kalkan: 20, dron: 24, iskele: 23 };
function setBuilding(c, k, l, pop = false) {
  if (c.lv[k] === l) return;
  if (c.b[k]) { c.g.remove(c.b[k]); c.b[k].traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const b = new THREE.Group(), [x, z] = SLOT[k]; b.position.set(x, 0, z); c.top[k] = BMAKE[k](b, l, c.side); bake(b);
  b.add(put(new THREE.Group(), blob(BR[k] * 1.15, 0x04051a, .5), 0, 2.62, 0)); if (b.userData.glows.length) b.add(glowSet(b.userData.glows)); c.g.add(b); c.b[k] = b; c.lv[k] = l;
  if (pop) c.pulse[k] = 1;
}
// ---------- inşaat iskelesi, vinç ve kaynak ışığı ----------
const rigs = {};
function makeRig(side, k, h) {
  const g = new THREE.Group(), y = 0xffc23a, r = BR[k] * .74, H = Math.min(46, h * .82), p = (geo, c, kd, a, b, d, to = g) => put(to, mesh(geo, P(side, c, kd)), a, b, d); g.userData.live = [];
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p(rb(.9, H, .9, .2), y, 'hull', x * r, H / 2 + 2.4, z * r);
  for (let i = 1; i <= 4; i++) { const Y = 2.4 + H * i / 4; for (const s of [-1, 1]) { p(rb(r * 2, .6, .6, .15), y, 'hull', 0, Y, s * r); p(rb(.6, .6, r * 2, .15), y, 'hull', s * r, Y, 0); } if (i % 2) { p(G3.box(r * 2, .35, 3), 0xb98a52, 'matte', 0, Y + .3, r); p(G3.box(3, .35, r * 2), 0xb98a52, 'matte', r, Y + .3, 0); } } for (const s of [-1, 1]) { const b = p(rb(.45, Math.hypot(r * 2, H / 2), .45, .1), 'metal', 'metal', 0, 2.4 + H * .5, s * r); b.rotation.z = s * Math.atan2(r * 2, H / 2); }
  p(rb(2.4, H + 16, 2.4, .4), y, 'hull', r + 4, (H + 16) / 2 + 2.4, -r - 2); const arm = put(g, new THREE.Group(), r + 4, H + 19, -r - 2); g.userData.live.push(arm); p(rb(r * 2.1, 1.6, 1.6, .3), y, 'hull', -r * .7, 0, 0, arm); p(rb(4, 3.4, 3, .5), 'dark', 'hull', r * .45, -.4, 0, arm); p(rb(2.8, 3, 2.8, .4), 'hull', 'hull', 0, 1.6, 0, arm); const hook = put(arm, new THREE.Group(), -r * 1.3, 0, 0); p(G3.cyl(.12, .12, 11, 5), 'dark', 'hull', 0, -5.5, 0, hook); p(rb(4.6, 3, 4.6, .4), 'trim', 'hull', 0, -12, 0, hook);
  bake(g); g.userData.arm = arm; const sp = glowSet([[0, 0, 0, 30, 0xbfe8ff]]); g.add(sp); g.userData.spark = sp; g.userData.r = r; g.userData.h = H; return g;
}
function setJobs(c, list) {
  for (const k in c.jobs) if (!list.includes(k)) { c.g.remove(c.jobs[k]); c.jobs[k].traverse(o => { if (o.geometry) o.geometry.dispose(); }); delete c.jobs[k]; }
  for (const k of list) if (!c.jobs[k]) { const r = makeRig(c.side, k, c.top[k]); r.position.set(SLOT[k][0], 0, SLOT[k][1]); c.g.add(r); c.jobs[k] = r; }
}
function syncColony(side, lv, pop, fill, jobs = [], shield = false) { const c = COLS[side]; for (const k of Eco.BKEYS) setBuilding(c, k, lv[k] || (k === 'merkez' ? 1 : 0)); c.pop = pop; c.fill = fill; setJobs(c, jobs); c.shOn = shield; if (!shield) c.shK = 0; }
const pO = new THREE.Object3D();
function updateColony(c, dt) {
  c.t += dt; const n = Math.min(c.ppl.N, Math.ceil(c.pop * .6)), [mx, mz] = SLOT.merkez;
  c.ppl.m.forEach(m => { m.count = n; });
  for (let i = 0; i < n; i++) {
    const d = c.ppl.d[i]; d.a += d.w * dt; const bob = Math.abs(Math.sin(c.t * d.f)) * .7, m = c.ppl.m;
    pO.position.set(mx + Math.cos(d.a) * d.r * .8, 2.7 + bob, mz + 6 + Math.sin(d.a) * d.r); pO.rotation.set(0, -d.a + (d.w > 0 ? 0 : Math.PI), 0); pO.updateMatrix(); m[0].setMatrixAt(i, pO.matrix);
    pO.translateZ(-1.2); pO.position.y += 1.9; pO.updateMatrix(); m[3].setMatrixAt(i, pO.matrix); pO.translateZ(1.2); pO.position.y += 2; pO.updateMatrix(); m[1].setMatrixAt(i, pO.matrix); pO.translateZ(.42); pO.updateMatrix(); m[2].setMatrixAt(i, pO.matrix);
  }
  c.ppl.m.forEach(m => { m.instanceMatrix.needsUpdate = true; });
  c.rover.visible = c.lv.maden > 0;
  { const u = (c.t * .05) % 1, f = u < .5 ? u * 2 : 2 - u * 2, q = f * f * (3 - 2 * f), a = SLOT.maden, b = SLOT.depo; c.rover.position.set(a[0] + 20 + (b[0] - a[0] - 42) * q, 2.4, a[1] + 27 + Math.sin(q * 3.14) * 2); c.rover.rotation.y = u < .5 ? 0 : Math.PI; c.rvOre.visible = u < .5; }
  for (const k in c.b) {
    const u = c.b[k].userData;
    if (u.spin) u.spin[0].rotation.z += u.spin[1] * dt;
    if (u.lift) u.lift[0].position.y = 6 + (u.lift[1] - 6) * (.5 - .5 * Math.cos(c.t * .9));
    if (u.orbit) { u.orbit.rotation.y += dt * .7; u.orbit.rotation.x = Math.sin(c.t * .5) * .3; }
    if (u.core) u.core.scale.setScalar(1 + Math.sin(c.t * 3) * .06);
    if (u.halo) u.halo.rotation.y += dt * .22; if (u.gem) { u.gem.rotation.y += dt * .8; u.gem.children[0].position.y = Math.sin(c.t * 1.4) * 1.2; }
    if (u.bob) for (const [d, y, i] of u.bob) d.position.y = y + (i % 2 ? Math.max(0, Math.sin(c.t * .5 + i * 2)) * 5 : 0) + Math.sin(c.t * 1.8 + i) * .15;
    if (u.fill) for (const [f, h, y] of u.fill) f.scale.y = Math.max(.02, c.fill) * (h - .6);
    if (c.pulse[k] > 0) { c.pulse[k] = Math.max(0, c.pulse[k] - dt * 1.3); const p = 1 - c.pulse[k], s = p < 1 ? 1 - Math.pow(2, -9 * p) * Math.cos(p * 11) : 1; c.b[k].scale.set(1, Math.max(.05, s), 1); }
  }
  for (const k in c.jobs) { const u = c.jobs[k].userData; u.arm.rotation.y = Math.sin(c.t * .4 + SLOT[k][0]) * .7 + .5; const q = Math.floor(c.t * .55), on = Math.sin(c.t * 47) + Math.sin(c.t * 31) > .2 && c.t * .55 % 1 < .7; u.spark.visible = on; u.spark.position.set((q * 37 % 20 / 10 - 1) * u.r, 6 + (q * 53 % 10) / 10 * u.h * .8, u.r * (q % 2 ? 1 : .6)); }
  c.hit += dt; c.shK += ((c.shOn ? 1 : 0) - c.shK) * Math.min(1, dt * 1.6); c.shield.visible = c.shK > .02; if (c.shield.visible) { const m = shieldMat.uniforms; m.t.value = c.t; m.k.value = c.shK; m.c.value.setHex(PAL[c.side].acc); m.ht.value = c.hit; }
}
function shieldHit(c, x, y, z) { shieldMat.uniforms.hp.value.set(x, y, z); c.hit = 0; }
for (const s of ['moon', 'mars']) { makeLand(s); makeColony(s); }
