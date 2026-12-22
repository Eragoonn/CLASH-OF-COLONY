// PROTOTYPE - NOT FOR PRODUCTION
// ---------- Küçük gezegenler: on ayrı dünya, üsleri ve kapsül inişi ----------
// Yükseklik eşiği (km) ve teslimat katı: denge.cjs ile aynı tablo
const PL = {
  yosun: ['Yosun', 1000, 1.5, 'Ağaçlı ve sulak', ['#12407a', '#2f8fd0', '#8fe0c8']], kumul: ['Kumul', 4000, 1.7, 'Kum tepeleri', ['#3b1d4f', '#b2543f', '#ffc27a']],
  buzul: ['Buzul', 6500, 1.9, 'Buz dikitleri', ['#0b2a63', '#2f7fd6', '#c4f1ff']], mantar: ['Mantar', 8000, 2.1, 'Dev mantarlar', ['#1c1150', '#5b2fb0', '#e08ad6']],
  koz: ['Köz', 9500, 2.4, 'Yanardağ ve lav', ['#1a0a22', '#6d1f2f', '#ff8a4a']], halka: ['Halka', 11000, 2.7, 'Taş halkalı', ['#1a1450', '#46489c', '#ffd49a']],
  pamuk: ['Pamuk', 12500, 3, 'Şeker bulutları', ['#2a2a7c', '#8a6ad8', '#ffc4e4']], disli: ['Dişli', 14500, 3.4, 'Terk edilmiş makine', ['#0b1838', '#28507e', '#8fc8d8']],
  kristal: ['Kristal', 16500, 3.8, 'Renkli kristaller', ['#0a1240', '#1f5a94', '#7ff0e0']], ay: ['Ay', 19000, 4.5, 'İlk Lunait burada', ['#070b2a', '#1c2c7a', '#6f8bf0']]
};
const PLK = Object.keys(PL), pn = (() => { // yumuşak 3B gürültü
  const h = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }, f = t => t * t * (3 - 2 * t), m = (a, b, t) => a + (b - a) * t;
  return (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), a = f(x - X), b = f(y - Y), c = f(z - Z), g = (i, j, k) => h(X + i, Y + j, Z + k); return m(m(m(g(0, 0, 0), g(1, 0, 0), a), m(g(0, 1, 0), g(1, 1, 0), a), b), m(m(g(0, 0, 1), g(1, 0, 1), a), m(g(0, 1, 1), g(1, 1, 1), a), b), c) * 2 - 1; };
})();
const fbm = (v, s, o) => pn(v.x * s + o, v.y * s, v.z * s) * .65 + pn(v.x * s * 2.1, v.y * s * 2.1 + o, v.z * s * 2.1) * .35;
const GR = 10;
const dirOf = (la, lo) => new THREE.Vector3(Math.sin(la) * Math.sin(lo), Math.cos(la), Math.sin(la) * Math.cos(lo));
// yüzeye dik yerleştirir: la tepeden açı, lo önden dönüş
function on(g, la, lo, o, r = GR, s = 1) { const d = dirOf(la, lo), h = new THREE.Group(); h.position.copy(d).multiplyScalar(r); h.quaternion.setFromUnitVectors(UP, d); h.add(o); h.scale.setScalar(s); g.add(h); return h; }
// h: yön -> yükseklik (yarıçap farkı), c: (yön, yükseklik) -> renk
function globe(h, c, o = {}) {
  const g = new THREE.IcosahedronGeometry(1, o.d ?? 26), p = g.attributes.position, v = new THREE.Vector3(), col = new Float32Array(p.count * 3), k = new THREE.Color(), hs = [];
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const pad = Math.max(0, Math.min(1, (v.y - .955) / .02)), H = h(v) * (1 - pad) + .06 * pad; hs.push([v.clone(), H]); p.setXYZ(i, v.x * (GR + H), v.y * (GR + H), v.z * (GR + H)); }
  for (let i = 0; i < p.count; i += 3) { const H = (hs[i][1] + hs[i + 1][1] + hs[i + 2][1]) / 3; v.copy(hs[i][0]).add(hs[i + 1][0]).add(hs[i + 2][0]).normalize(); k.set(c(v, H)); for (let j = 0; j < 3; j++) k.toArray(col, (i + j) * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: o.ro ?? .85, metalness: o.me ?? .05, envMap: ENV.moon, envMapIntensity: .35 })); m.castShadow = m.receiveShadow = true; return m;
}
const ms = (geo, c, o) => mesh(geo, std(c, o)), glo = (c, e, i = .7) => std(c, { emissive: e, emissiveIntensity: i, roughness: .15, flatShading: true });
const rnd2 = s => () => (s = s * 16807 % 2147483647) / 2147483647;
// tepeyi (üs alanı) boş bırakarak n parça serper
const scat = (n, seed, f, lo = .42, hi = 2.4) => { const r = rnd2(seed); for (let i = 0; i < n; i++) f(lo + (hi - lo) * r(), r() * 6.283, .7 + r() * .7, i, r); };
const PLM = {
  yosun(g) {
    const h = v => { const n = fbm(v, 2.1, 3); return n > -.2 ? .18 + (n + .2) * .8 : -.35; }; g.add(globe(h, (v, H) => H < .16 ? '#e8d48c' : H < .5 ? '#6fd05a' : '#46a84a')); put(g, new THREE.Mesh(new THREE.SphereGeometry(GR + .02, 60, 40), std(0x2f9be8, { roughness: .2, metalness: .1 })));
    scat(70, 5, (la, lo, s, i) => { const d = dirOf(la, lo), H = h(d); if (H < .2) return; const t = new THREE.Group(); put(t, ms(new THREE.CylinderGeometry(.1, .14, .6, 6), 0x8a5a36), 0, .3, 0); if (i % 3) { put(t, ms(new THREE.ConeGeometry(.55, 1.1, 7), 0x2f9a4a, { flatShading: true }), 0, 1, 0); put(t, ms(new THREE.ConeGeometry(.42, .9, 7), 0x3fb457, { flatShading: true }), 0, 1.55, 0); } else put(t, ms(new THREE.IcosahedronGeometry(.62, 1), 0x7fdc5a, { flatShading: true }), 0, 1.05, 0); on(g, la, lo, t, GR + H - .05, s); });
  },
  kumul(g) {
    const h = v => Math.abs(Math.sin(v.y * 7 + fbm(v, 1.4, 9) * 5)) * .55 - .1; g.add(globe(h, (v, H) => H > .3 ? '#ffd27c' : H > .1 ? '#f2b25c' : '#dd9248'));
    scat(20, 8, (la, lo, s, i) => { const t = new THREE.Group(), G = 0x4fae5a; if (i % 2) { put(t, ms(lth([[.22, 0], [.26, .4], [.26, 1.5], [.14, 1.75], [.01, 1.8]], 9), G)); for (const q of [-1, 1]) { put(t, ms(rb(.55, .2, .2, .08), G), q * .36, .8 + q * .15, 0); put(t, ms(lth([[.13, 0], [.14, .6], [.01, .75]], 8), G), q * .6, .75 + q * .15, 0); } } else { put(t, ms(new THREE.IcosahedronGeometry(.6, 0), 0xb4643c, { flatShading: true }), 0, .1, 0); put(t, ms(new THREE.IcosahedronGeometry(.35, 0), 0xc9784a, { flatShading: true }), .55, 0, .2); } on(g, la, lo, t, GR + .1, s * 1.1); });
    for (const [la, lo, s] of [[.95, .75, 1.3], [1.1, .42, .85], [1.3, 5.3, 1.5]]) { const p = ms(new THREE.ConeGeometry(1.5, 1.8, 4), 0xffe0a0, { flatShading: true }); p.position.y = .8; on(g, la, lo, p, GR, s); }
  },
  buzul(g) {
    const h = v => { const n = fbm(v, 2.6, 5); return n > .1 ? .35 + n * .9 : n * .25; }; g.add(globe(h, (v, H) => H > .5 ? '#e6f3fc' : H > .25 ? '#c6e6f8' : H > -.02 ? '#a9dcff' : '#6fbcf2', { ro: .35 }));
    const I = std(0x9fe6ff, { roughness: .08, metalness: .1, emissive: 0x2a86d8, emissiveIntensity: .28, flatShading: true }); scat(26, 14, (la, lo, s, i, r) => { const t = new THREE.Group(); for (let k = 0; k < 4; k++) { const c = put(t, mesh(new THREE.ConeGeometry(.28 + .12 * (k === 0), 1 + (k === 0) * 1.5, 5), I), (r() - .5) * .9 * (k > 0), .5 + (k === 0) * .6, (r() - .5) * .9 * (k > 0)); c.rotation.set((r() - .5) * .5, r() * 3, (r() - .5) * .5); } on(g, la, lo, t, GR + .05, s * 1.1); });
    for (const [la, lo] of [[.72, .8], [.9, 5.6]]) { const t = new THREE.Group(); put(t, ms(new THREE.SphereGeometry(.85, 20, 10, 0, 6.284, 0, 1.571), 0xffffff, { roughness: .4 })); put(t, ms(rb(.6, .6, .8, .2), 0xdff4ff), 0, .28, .8); on(g, la, lo, t, GR + .15); }
  },
  mantar(g) {
    g.add(globe(v => fbm(v, 1.9, 21) * .7, (v, H) => H > .16 ? '#8a5fd8' : H > -.1 ? '#6f47c2' : '#54329c'));
    scat(30, 31, (la, lo, s, i) => { const t = new THREE.Group(), c = [0xff4f6a, 0xffb23a, 0x36d0c0][i % 3]; put(t, ms(lth([[.26, 0], [.2, .7], [.24, 1.3], [.01, 1.3]], 12), 0xfff0dc)); put(t, ms(lth([[.01, 1.05], [.95, 1.1], [1, 1.3], [.8, 1.75], [.4, 2.02], [.01, 2.1]], 20), c, { roughness: .4 })); for (let k = 0; k < 6; k++) { const a = k * 1.05; put(t, ms(new THREE.SphereGeometry(.14, 8, 6), 0xffffff), Math.sin(a) * .68, 1.8, Math.cos(a) * .68); } on(g, la, lo, t, GR + .05, s * (i < 5 ? 1.7 : 1)); });
  },
  koz(g) {
    const n = v => Math.abs(fbm(v, 2, 40)), h = v => n(v) < .06 ? -.2 : .1 + n(v) * .8; const m = globe(h, (v, H) => H < 0 ? '#ff7a1e' : H < .22 ? '#6b3038' : H < .4 ? '#4a2430' : '#38202c'); g.add(m); put(g, new THREE.Mesh(new THREE.SphereGeometry(GR + .02, 60, 40), flat(0xff8a24)));
    const vol = (la, lo, s) => { const t = new THREE.Group(); put(t, ms(lth([[2, 0], [1.3, 1], [.75, 2], [.55, 2.1], [.4, 1.8]], 12), 0x4a2836, { flatShading: true })); put(t, new THREE.Mesh(new THREE.CircleGeometry(.52, 16), flat(0xffc23a)), 0, 1.95, 0).rotation.x = -1.571; for (let k = 0; k < 3; k++) { const a = k * 2.1 + .4, l = put(t, new THREE.Mesh(rb(.24, 1.9, .16, .08), flat(0xff7a1e)), Math.sin(a) * 1.1, 1.1, Math.cos(a) * 1.1); l.rotation.set(-Math.cos(a) * .58, 0, Math.sin(a) * .58); } for (let k = 0; k < 5; k++) put(t, ms(new THREE.IcosahedronGeometry(.35 + k * .14, 1), 0x7a5a6a, { flatShading: true }), Math.sin(k * 2) * .3, 2.6 + k * .55, Math.cos(k * 2) * .3); on(g, la, lo, t, GR - .1, s); }; vol(.72, 5.55, .95); vol(1.05, .7, 1.25); vol(1.7, 5.9, .9);
    scat(24, 44, (la, lo, s) => on(g, la, lo, ms(new THREE.IcosahedronGeometry(.42, 0), 0x2c1a26, { flatShading: true }), GR + .2, s));
  },
  halka(g) {
    const B = ['#f6d6a0', '#e8a765', '#d9854f', '#f0bf82', '#c96f48']; g.add(globe(v => Math.sin(v.y * 14) * .12, v => B[Math.abs(Math.floor(v.y * 7 + fbm(v, 1.5, 3) * .6 + 7)) % 5], { ro: .6 }));
    const rg = new THREE.Group(); rg.rotation.set(.2, 0, -.2); g.add(rg); for (const [a, b, c, o] of [[13.4, 15.2, 0xffe3b4, .9], [15.6, 17.4, 0xd99a68, .8], [17.7, 18.5, 0xfff0d0, .6]]) { const r = put(rg, new THREE.Mesh(new THREE.RingGeometry(a, b, 90), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, transparent: true, opacity: o, roughness: .9 }))); r.rotation.x = -1.571; }
    const r = rnd2(9); for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = 13.6 + r() * 4.8, q = put(rg, ms(new THREE.IcosahedronGeometry(.12 + r() * .3, 0), i % 2 ? 0xe8b888 : 0xb87a58, { flatShading: true }), Math.sin(a) * d, (r() - .5) * .4, Math.cos(a) * d); q.rotation.set(a, a, 0); }
    scat(14, 12, (la, lo, s) => { const t = new THREE.Group(); put(t, ms(lth([[.7, 0], [.5, .8], [.62, 1.2], [.3, 1.6], [.01, 1.7]], 7), 0xc26a48, { flatShading: true })); on(g, la, lo, t, GR, s); });
  },
  pamuk(g) {
    g.add(globe(v => fbm(v, 1.7, 60) * .6, (v, H) => H > .14 ? '#ffd9ee' : H > -.08 ? '#ffb6dc' : '#f394cc', { ro: .7 }));
    const puffy = (c, s) => { const t = new THREE.Group(); for (const [x, y, z, r] of [[0, .75, 0, .75], [.6, .55, .1, .52], [-.6, .5, 0, .55], [.1, .5, .6, .5], [0, 1.2, -.1, .5]]) put(t, ms(new THREE.IcosahedronGeometry(r, 2), c, { roughness: .9 }), x, y, z); t.scale.setScalar(s); return t; };
    scat(24, 70, (la, lo, s, i) => { const t = new THREE.Group(); put(t, ms(new THREE.CylinderGeometry(.09, .09, 1.2, 8), i % 2 ? 0xffffff : 0xff6fa8), 0, .6, 0); put(t, puffy([0xffffff, 0xa6e4ff, 0xffe48a][i % 3], .72), 0, 1, 0); on(g, la, lo, t, GR + .02, s); });
    for (const [x, y, z, s] of [[-11.5, 5, 3, 1.7], [12, 1, 4, 2], [-9.8, -5, 8, 1.4]]) put(g, puffy(0xffffff, s), x, y, z);
  },
  disli(g) {
    g.add(globe(v => { const a = Math.floor(v.x * 5 + 9) + Math.floor(v.y * 5 + 9) * 3 + Math.floor(v.z * 5 + 9) * 7; return (a % 3) * .16 - .1; }, (v, H) => H > .15 ? '#93a8c4' : H > 0 ? '#6f86a8' : '#4c6286', { ro: .5, me: .22 }));
    const gear = (r, c) => { const t = new THREE.Group(); put(t, ms(drum(r, .34, .06, 30), c, { metalness: .6, roughness: .35 })); for (let k = 0; k < 10; k++) { const a = k * .628, b = put(t, ms(rb(r * .3, .34, r * .3, .05), c, { metalness: .6, roughness: .35 }), Math.sin(a) * r * 1.08, .17, Math.cos(a) * r * 1.08); b.rotation.y = a; } put(t, ms(drum(r * .36, .5, .05, 20), 0x2c3c60)); return t; };
    scat(17, 80, (la, lo, s, i) => on(g, la, lo, gear(.95, [0xe89a3c, 0xc9d3e4, 0xd0663c][i % 3]), GR + .12, s * 1.2)); scat(16, 91, (la, lo, s, i) => { const t = new THREE.Group(); put(t, ms(new THREE.CylinderGeometry(.09, .16, 1.9, 8), 0xdfe8f6, { metalness: .6 }), 0, .95, 0); put(t, new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), flat(i % 2 ? 0x5fffd0 : 0xffc83a)), 0, 2, 0); on(g, la, lo, t, GR + .1, s); });
  },
  kristal(g) {
    g.add(globe(v => fbm(v, 2.2, 90) * .7, (v, H) => H > .15 ? '#3a78a8' : H > -.08 ? '#2b5a92' : '#1f4078', { ro: .5 }));
    const C = [glo(0x4ff0e0, 0x14a8b0), glo(0xff7ad8, 0xb82a90), glo(0x9a8bff, 0x5038d8)]; scat(28, 100, (la, lo, s, i, r) => { const t = new THREE.Group(); for (let k = 0; k < 4; k++) { const q = put(t, mesh(turn([[.01, 0], [.24, .1], [.27, 1 + (k === 0) * 1.1], [.01, 1.5 + (k === 0) * 1.3]], 6), C[i % 3]), (k > 0) * (r() - .5) * .8, 0, (k > 0) * (r() - .5) * .8); q.rotation.set((k > 0) * (r() - .5) * 1.1, 0, (k > 0) * (r() - .5) * 1.1); } on(g, la, lo, t, GR + .02, s * 1.15); });
  },
  ay(g) {
    const r = rnd2(123), cr = Array.from({ length: 34 }, (_, i) => [dirOf(.36 + r() * 2.5, r() * 6.283), .1 + r() * (i < 8 ? .26 : .1)]); const h = v => { let H = fbm(v, 2.4, 8) * .22; for (const [d, w] of cr) { const a = v.angleTo(d) / w; if (a < 1) H -= .45 * w * 4 * (1 - a * a); else if (a < 1.35) H += .5 * w * (1.35 - a) * 5; } return H; };
    g.add(globe(h, (v, H) => H > .18 ? '#f1f4ff' : H > -.05 ? '#cfd6ec' : H > -.2 ? '#a9b3d2' : '#8691b8', { d: 34, ro: .95 }));
    const L = glo(0x2f9bff, 0x0c55d0, .8); scat(15, 130, (la, lo, s, i, q) => { const t = new THREE.Group(); for (let k = 0; k < 3; k++) { const c = put(t, mesh(turn([[.01, 0], [.24, .1], [.26, .9 + (k === 0) * .9], [.01, 1.3 + (k === 0) * 1.1]], 6), L), (k > 0) * (q() - .5) * .8, 0, (k > 0) * (q() - .5) * .8); c.rotation.set((k > 0) * (q() - .5) * 1.1, 0, (k > 0) * (q() - .5) * 1.1); } on(g, la, lo, t, GR + .02, s * 1.1); });
  }
};
// kaptan ve astronot: kask, sırt çantası, turuncu bot
function astro(c = 0xff7a2e) { const a = new THREE.Group(), W = std(0xf6f8ff, { roughness: .45 }), O = std(c, { roughness: .5 }), q = (g, m, x, y, z) => put(a, mesh(g, m), x, y, z); q(lth([[.01, 0], [.3, 0], [.36, .25], [.33, .7], [.01, .85]], 14), O, 0, .3, 0); for (const s of [-1, 1]) { q(rb(.24, .4, .3, .08), O, s * .17, .2, 0); const h = q(rb(.17, .55, .18, .07), O, s * .42, .78, .04); h.rotation.z = s * .4; } q(new THREE.SphereGeometry(.46, 18, 14), W, 0, 1.42, 0); q(new THREE.SphereGeometry(.38, 18, 14), std(0x5f86a8, { metalness: .6, roughness: .15, envMapIntensity: 1.3 }), 0, 1.42, .14); q(rb(.5, .62, .24, .08), W, 0, .82, -.34); return a; }
const crate = c => { const t = new THREE.Group(); put(t, ms(rb(.95, .8, .95, .1), c)); put(t, ms(rb(1, .16, 1, .04), 0x2b3a86)); put(t, ms(rb(.18, .84, 1, .04), 0x2b3a86)); return t; };
// iniş pisti ve üs: lv 0 boş gezegen, 1 küçük üs, 2 kurulmuş üs
function baseOn(g, lv, crew = 0, crates = 0) {
  const T = GR + .06, b = new THREE.Group(); b.position.y = T; g.add(b); put(b, ms(drum(2.1, .3, .1, 40), 0x3a4a86, { metalness: .4 })); const r = put(b, new THREE.Mesh(new THREE.RingGeometry(1.5, 1.72, 40), flat(0xffd23f)), 0, .32, 0); r.rotation.x = -1.571; for (let i = 0; i < 8; i++) { const a = i * .785 + .39; put(b, new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6), flat(i % 2 ? 0xff5a4a : 0x6ff0ff)), Math.sin(a) * 1.98, .34, Math.cos(a) * 1.98); }
  const dome = (la, lo, s, c) => { const t = new THREE.Group(); put(t, ms(drum(1.05, .4, .1, 28), c)); put(t, ms(new THREE.SphereGeometry(.92, 26, 14, 0, 6.284, 0, 1.571), 0xeaf6ff, { roughness: .12, metalness: .2, envMapIntensity: 1 }), 0, .38, 0); for (let i = 0; i < 3; i++) { const h = put(t, ms(new THREE.TorusGeometry(.93, .05, 6, 30, 3.1416), c), 0, .38, 0); h.rotation.y = i * 1.047; } put(t, ms(rb(.5, .55, .4, .1), c), 0, .28, .95); on(g, la, lo, t, GR + .1, s); };
  if (lv > 0) { dome(.42, 5.35, 1, 0x2f6bff); const f = new THREE.Group(); put(f, ms(new THREE.CylinderGeometry(.05, .05, 2.6, 6), 0xdfe6ff), 0, 1.3, 0); put(f, mesh(new THREE.PlaneGeometry(1.2, .75), std(0xff7a2e, { side: THREE.DoubleSide, emissive: 0xff5a10, emissiveIntensity: .55 })), .62, 2.2, 0); on(g, .3, 1.1, f, GR + .1); }
  if (lv > 1) { dome(.5, .95, 1.15, 0xff7a2e); dome(.62, 5.9, .8, 0x35c867); const t = new THREE.Group(); put(t, ms(rb(.7, 2.3, .7, .12), 0xf4f7ff), 0, 1.15, 0); put(t, ms(rb(1.1, .5, 1.1, .12), 0x2b3a86), 0, 2.4, 0); put(t, new THREE.Mesh(rb(1.12, .18, 1.12, .04), flat(0x8fe8ff)), 0, 2.42, 0); on(g, .42, 2.6, t, GR + .05, 1); }
  const r2 = rnd2(77); for (let i = 0; i < crew; i++) { const a = i / Math.max(1, crew - 1) * 2 - 1, q = astro([0xff7a2e, 0x2f7bff, 0x35c867][i % 3]); q.rotation.y = -a * .7 + r2() * .3; on(g, .27 + (i % 2) * .06, a * 1.0, q, GR + .1, .62); } for (let i = 0; i < crates; i++) { const q = crate([0xffb23a, 0x4ab8d8, 0xe2445a][i % 3]); q.position.y = .42 + Math.floor(i / 4) * .82; q.rotation.y = r2(); on(g, .33 + (i % 2) * .09, .62 + (i % 4) * .22 + (i % 4 > 1 ? 3.95 : 0), q, GR + .05, .56); }
}
const PC = {}; function miniP(k, lv = 0, crew = 0, crates = 0) { const g = new THREE.Group(); if (!PC[k]) { PC[k] = new THREE.Group(); PLM[k](PC[k]); } g.add(PC[k]); if (lv >= 0) baseOn(g, lv, crew, crates); return g; }
function pLight(s, k) { s.add(new THREE.HemisphereLight(0xe0e8ff, 0x3a2f7a, .55)); const a = new THREE.DirectionalLight(0xfff1da, .95), b = new THREE.DirectionalLight(0x7fb0ff, .55); a.position.set(-26, 40, 34); a.castShadow = true; a.shadow.mapSize.set(2048, 2048); Object.assign(a.shadow.camera, { left: -24, right: 24, top: 30, bottom: -24, near: 5, far: 120 }); a.shadow.bias = -.0008; a.shadow.normalBias = .05; b.position.set(40, 10, -30); s.add(a, b); }
// şeffaf zeminli gezegen resmi
const pimg = {}, PI = (k, w = 160, dark = 0) => pimg[k + w + dark] || (pimg[k + w + dark] = (() => { const s = new THREE.Scene(), g = miniP(k, -1), t = new THREE.Group(); t.add(g); s.add(t); pLight(s); t.rotation.set(.28, -.2, 0); const c = new THREE.PerspectiveCamera(20, 1, 20, 160), hl = k === 'halka'; c.position.set(0, 0, hl ? 104 : k === 'pamuk' ? 88 : 77); c.lookAt(0, 0, 0); const u = shot(s, c, w, w); t.remove(g); return u; })());
// gök: gezegenin rengine göre üç renkli geçiş, bulutsu ve yıldızlar
const PSKY = {}; function pSky(k) { if (PSKY[k]) return PSKY[k]; const c = document.createElement('canvas'), W = 780, H = 1688; c.width = W; c.height = H; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H), q = PL[k][4], r = rnd2(k.length * 77 + 5); g.addColorStop(0, q[0]); g.addColorStop(.62, q[1]); g.addColorStop(1, q[2]); x.fillStyle = g; x.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { const X = r() * W, Y = r() * H * .7, R0 = 120 + r() * 300, m = x.createRadialGradient(X, Y, 0, X, Y, R0); x.globalAlpha = .1 + r() * .12; m.addColorStop(0, q[i % 2 + 1]); m.addColorStop(1, q[1] + '00'); x.fillStyle = m; x.fillRect(X - R0, Y - R0, R0 * 2, R0 * 2); } for (let i = 0; i < 260; i++) { x.globalAlpha = .3 + r() * .7; x.fillStyle = '#fff'; x.beginPath(); x.arc(r() * W, r() * H * .8, .7 + r() * r() * 2.6, 0, 7); x.fill(); } x.globalAlpha = 1; return PSKY[k] = new THREE.CanvasTexture(c); }
// iniş kapsülü: roketin burnu, dört ayak ve küçük motor
function capsule(kind, legs = 1) { const g = new THREE.Group(), n = lNose(kind, 3.7); g.add(n); if (legs > .02) for (let i = 0; i < 4; i++) { const h = put(g, new THREE.Group()); h.rotation.y = i * 1.571 + .785; const a = put(h, ms(rb(.6, 6.4, .8, .2), 0x2b3a5e), 4.2, -.4, 0); a.rotation.z = .55 * legs; put(h, ms(drum(1.2, .45, .15, 20), 0xdfe6ff), 4.2 + 1.8 * legs, -3.3, 0); } bellMesh(g, 0, 0, 2, 1.6).position.y = -1.6; g.userData.flame = flameMesh(1.7); g.userData.flame.position.y = -1.5; g.add(g.userData.flame); return g; }
/** Gezegen sahnesi. o: lv, crew, crates, ship (roket türü), y (pist üstü yükseklik), tilt, fire, pos, at, fov, spin */
function planetView(k, o = {}) {
  const s = new THREE.Scene(), t = new THREE.Group(), g = miniP(k, o.lv ?? 1, o.crew ?? 0, o.crates ?? 0); s.background = pSky(k); t.add(g); s.add(t); t.rotation.set(o.tip ?? .2, o.spin ?? 0, 0); pLight(s);
  const at = new THREE.Mesh(new THREE.SphereGeometry(GR * 1.1, 48, 30), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(PL[k][4][2]) } }, vertexShader: 'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;varying vec3 n,v;void main(){float f=pow(clamp(dot(n,v),0.,1.),1.6);gl_FragColor=vec4(c*f*1.5,1.);}' })); s.add(at);
  if (o.ship) { const c = capsule(o.ship, o.legs ?? 1), sc = .26; c.scale.setScalar(sc); const top = GR + .36 + 3.55 * sc; t.add(c); c.position.set(o.x ?? 0, top + (o.y ?? 0), 0); c.rotation.set(0, .4, o.tilt ?? 0); const f = c.userData.flame; f.visible = !!o.fire; if (o.fire) { f.scale.set(1.2, 1.2 * o.fire, 1.2); const l = new THREE.PointLight(0xffa040, 1.1, 14); l.position.set(o.x ?? 0, top + (o.y ?? 0) - 2, 1); t.add(l); if ((o.y ?? 0) < 3) for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1.4 + (i % 7) * .32 * (1 + (o.puff ?? .5)); put(t, new THREE.Mesh(new THREE.IcosahedronGeometry(.28 + (i % 4) * .13, 1), new THREE.MeshToonMaterial({ color: 0xffffff, transparent: true, opacity: .8, gradientMap: grad, fog: false })), Math.sin(a) * r, GR + .35 + (i % 5) * .16, Math.cos(a) * r); } } }
  const c = new THREE.PerspectiveCamera(o.fov ?? 34, .46, .5, 300); c.position.set(...(o.pos ?? [0, 12, 48])); c.lookAt(...(o.at ?? [0, 9, 0])); gl2(s, c); t.remove(g);
}
