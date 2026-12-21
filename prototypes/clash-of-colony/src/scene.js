const $ = id => document.getElementById(id);
const C = Logic.C;
const R = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fmt = (v, d = 0) => v.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const short = v => v < 1e4 ? fmt(Math.floor(v)) : fmt(Math.floor(v / 100) / 10, v < 1e5 ? 1 : 0) + 'B';   // B: bin
const game = $('game'), cv = $('gl');
const VIS = 12;                                  // kalkış: oyun km -> sahne metresi

if (!window.THREE) { $('load').textContent = '3B kütüphanesi yüklenemedi. Bağlantını kontrol edip sayfayı yenile.'; throw new Error('no three'); }
$('load').hidden = true;

// ---------- sahne ----------
const R3 = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
R3.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const skyC = new THREE.Color();
scene.background = skyC;
scene.fog = new THREE.Fog(0x8fd0ee, 900, 8000);
const camR = new THREE.PerspectiveCamera(52, .56, 1, 250000), camB = new THREE.PerspectiveCamera(58, .56, 1, 250000);

function paperCanvas() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), im = x.createImageData(256, 256);
  for (let i = 0; i < im.data.length; i += 4) { const v = 232 + Math.random() * 23; im.data[i] = v; im.data[i + 1] = v - 1; im.data[i + 2] = v - 4; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0);
  return c;
}
const pcan = paperCanvas();
const tex = new THREE.CanvasTexture(pcan); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
const gtex = new THREE.CanvasTexture(pcan); gtex.wrapS = gtex.wrapT = THREE.RepeatWrapping; gtex.repeat.set(700, 700);
const grad = new THREE.DataTexture(new Uint8Array([95, 180, 255]), 3, 1, THREE.LuminanceFormat);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const matCache = {};
function M(col) { return matCache[col] || (matCache[col] = new THREE.MeshToonMaterial({ color: col, map: tex, gradientMap: grad })); }
function mesh(geo, col, shadow = true) { const m = new THREE.Mesh(geo, typeof col === 'number' ? M(col) : col); m.castShadow = shadow; m.receiveShadow = true; return m; }

const hemi = new THREE.HemisphereLight(0xfff4e6, 0x6a5a8a, .62); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, .85);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 140, bottom: -140, near: 10, far: 3000 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = .6;
scene.add(sun, sun.target);

// ---------- dünyalar: her fırlatma alanı bir grup, her birinin kendi göğü ve ışığı ----------
// Fırlatma ve iniş kuralları üçünde de aynıdır; yalnızca görünüm değişir.
const earth = new THREE.Group(); scene.add(earth);
const WORLDS = {
  earth: { g: earth, sky: 0x8fd0ee, space: 0x0b0820, base: 0, hemi: [0xfff4e6, 0x6a5a8a, .62], sun: [0xffffff, .85], fog: [900, 8000], dust: 0xffffff },
  moon: { g: null, sky: 0x17234f, space: 0x080b22, base: .75, hemi: [0xdfe8ff, 0x55608f, .66], sun: [0xffffff, .8], fog: [1500, 11000], dust: 0xcfd6ea },
  mars: { g: null, sky: 0xdf9c6c, space: 0x1c0a18, base: 0, hemi: [0xffe6d2, 0x7c3a34, .6], sun: [0xfff0dc, .74], fog: [500, 6500], dust: 0xe8a478 }
};
for (const w of Object.values(WORLDS)) { w.skyC = new THREE.Color(w.sky); w.spaceC = new THREE.Color(w.space); }
