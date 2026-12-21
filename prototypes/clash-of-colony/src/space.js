// ---------- uzay: nebula kubbesi, yıldızlar, gezegenler, kayalar ----------
function nebulaCanvas() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#07051a'); g.addColorStop(.5, '#120a32'); g.addColorStop(1, '#07051a');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  const cols = ['rgba(150,60,220,', 'rgba(60,200,230,', 'rgba(230,80,170,', 'rgba(90,110,255,', 'rgba(80,220,170,'];
  for (let i = 0; i < 70; i++) {
    const cx = R(0, 1024), cy = R(60, 452), r = R(40, 190), col = cols[i % cols.length];
    for (const ox of [0, cx > 512 ? -1024 : 1024]) {
      const rg = x.createRadialGradient(cx + ox, cy, 0, cx + ox, cy, r); rg.addColorStop(0, col + R(.08, .2) + ')'); rg.addColorStop(1, col + '0)');
      x.fillStyle = rg; x.fillRect(cx + ox - r, cy - r, r * 2, r * 2);
    }
  }
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,${240 + R(0, 15) | 0},${220 + R(0, 35) | 0},${R(.3, 1)})`; const s = Math.random() < .06 ? 2 : 1; x.fillRect(R(0, 1024), R(0, 512), s, s); }
  return c;
}
const nebTex = new THREE.CanvasTexture(nebulaCanvas());
const nebula = new THREE.Mesh(new THREE.SphereGeometry(60000, 32, 16), new THREE.MeshBasicMaterial({ map: nebTex, side: THREE.BackSide, transparent: true, opacity: 0, depthWrite: false, fog: false }));
nebula.renderOrder = -1; scene.add(nebula);
const stars = (() => { const n = 700, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const t = R(0, 6.283), p = R(-1.2, 1.4), r = 50000; a[i * 3] = Math.cos(t) * Math.cos(p) * r; a[i * 3 + 1] = Math.sin(p) * r; a[i * 3 + 2] = Math.sin(t) * Math.cos(p) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff6e8, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); scene.add(m); return m; })();
// gezegenler: kameraya göre uzakta, yükseldikçe yavaşça aşağı kayar (paralaks)
const space = new THREE.Group(); scene.add(space);
const planets = [];
function planet(col, col2, r, ox, oz, phase, ringC) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), new THREE.MeshToonMaterial({ color: col, gradientMap: grad, fog: false }));
  body.material.flatShading = true; g.add(body);
  const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, r * .08, 6, 40), new THREE.MeshToonMaterial({ color: col2, gradientMap: grad, fog: false })); band.rotation.x = Math.PI / 2 + .3; g.add(band);
  if (ringC) { const rg = new THREE.Mesh(new THREE.RingGeometry(r * 1.4, r * 2.1, 48), new THREE.MeshBasicMaterial({ color: ringC, side: THREE.DoubleSide, transparent: true, opacity: .55, fog: false, depthWrite: false })); rg.rotation.x = 1.2; g.add(rg); }
  const glow = new THREE.Mesh(new THREE.SphereGeometry(r * 1.18, 24, 12), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .16, fog: false, depthWrite: false, side: THREE.BackSide })); g.add(glow);
  space.add(g); planets.push({ g, ox, oz, phase, body, band, glow });
}
planet(0xff7a3d, 0xc2452a, 900, -2600, -9000, 0, 0);
planet(0x7c6cff, 0xb9a8ff, 520, 2300, -7000, 4200, 0xffd9a8);
planet(0x3fd0c0, 0x1f8a8a, 360, -900, -5200, 8800, 0);
// akan kayalar
const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M(0x5a4f6e), 40); rocks.castShadow = false; scene.add(rocks);
const rockD = Array.from({ length: 40 }, () => ({ x: R(-90, 90) || 30, z: R(-160, -20), y: R(0, 1400), s: R(1.5, 6), r: R(0, 6) }));
for (const d of rockD) if (Math.abs(d.x) < 14) d.x += Math.sign(d.x || 1) * 20;
const tmpO = new THREE.Object3D();

