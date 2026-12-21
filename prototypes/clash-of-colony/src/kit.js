// ---------- koloni malzemeleri: ışık yansıtan gövde, cam, enerji ve parıltı ----------
// Uçuş ekranı çizgi film malzemesini (M) kullanır; koloni bu dosyadaki fiziksel malzemeleri kullanır.
const PAL = {
  moon: { hull: 0xeef2fb, hull2: 0xb4bfdb, dark: 0x2a3358, metal: 0x8b97ba, trim: 0x2f6bff, acc: 0x5fd4ff, warm: 0xffd58a, ore: 0x37c8ff, glass: 0x9fe0ff, slab: 0x5f6a92, road: 0x4a5480, line: 0x8fd8ff, soil: 0x5a4434 },
  mars: { hull: 0xfdeedd, hull2: 0xd9b69c, dark: 0x3d2226, metal: 0xa8877a, trim: 0xe0432c, acc: 0xffb052, warm: 0xffdf9a, ore: 0xff3d5c, glass: 0xffdcb4, slab: 0x7d4434, road: 0x5e3029, line: 0xffc27a, soil: 0x4a2c20 }
};
// yansıma için küçük stüdyo: gök geçişi, sıcak ve soğuk ışık kutuları
const ENV = {};
{
  const pm = new THREE.PMREMGenerator(R3);
  for (const [k, top, mid, low, key] of [['moon', 0x24346e, 0x8fa4e0, 0x3a4166, 0xffffff], ['mars', 0x7c4a4a, 0xf0b288, 0x5e2c22, 0xfff0d8]]) {
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(50, 24, 16), c = [], a = new THREE.Color(top), b = new THREE.Color(mid), d = new THREE.Color(low), q = new THREE.Color();
    for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 50; q.copy(b).lerp(y > 0 ? a : d, Math.min(1, Math.abs(y) * 1.7)); c.push(q.r, q.g, q.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    for (const [x, y, z, w, h, col] of [[22, 30, 22, 20, 14, key], [-34, 14, 10, 8, 22, key], [0, 10, -38, 40, 5, mid]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.4), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    ENV[k] = pm.fromScene(s, .02).texture;
  }
}
// gövde panelleri: ince birleşim çizgileri ve perçinler
const panelTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512);
  const cut = (X, Y, W, H, n) => { if (n && W > 90 && (W > H || Math.random() < .35)) { const k = Math.round(W * R(.35, .65) / 32) * 32; if (k > 0 && k < W) { cut(X, Y, k, H, n - 1); cut(X + k, Y, W - k, H, n - 1); return; } } if (n && H > 90) { const k = Math.round(H * R(.35, .65) / 32) * 32; if (k > 0 && k < H) { cut(X, Y, W, k, n - 1); cut(X, Y + k, W, H - k, n - 1); return; } }
    const v = 236 + Math.random() * 19 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(X, Y, W, H); x.strokeStyle = 'rgba(40,50,90,.34)'; x.lineWidth = 3; x.strokeRect(X, Y, W, H); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 1.5; x.strokeRect(X + 3, Y + 3, W - 5, H - 5);
    x.fillStyle = 'rgba(40,50,90,.3)'; for (const [a, b] of [[9, 9], [W - 9, 9], [9, H - 9], [W - 9, H - 9]]) x.fillRect(X + a - 1.5, Y + b - 1.5, 3, 3); if (Math.random() < .22 && W > 60 && H > 60) { x.fillStyle = 'rgba(40,50,90,.2)'; for (let i = 0; i < 4; i++) x.fillRect(X + W * .3, Y + H * .35 + i * 8, W * .4, 4); } };
  cut(0, 0, 512, 512, 5); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
})();
const pbr = {};
// kind: hull (boyalı gövde), metal, matte (zemin, yol)
function P(side, name, kind = 'hull') {
  const k = side + name + kind; if (pbr[k]) return pbr[k];
  const o = { hull: { roughness: .42, metalness: .08, envMapIntensity: .55 }, metal: { roughness: .32, metalness: .75, envMapIntensity: .95 }, matte: { roughness: .9, metalness: 0, envMapIntensity: .3 }, gem: { roughness: .12, metalness: .1, envMapIntensity: 1.3 } }[kind];
  const c = typeof name === 'number' ? name : PAL[side][name], m = new THREE.MeshStandardMaterial({ color: c, envMap: ENV[side], ...o });
  if (kind !== 'gem') m.map = panelTex; if (kind === 'gem') { m.emissive.setHex(c); m.emissiveIntensity = .45; m.flatShading = true; }
  return pbr[k] = m;
}
const lit = m => m.userData.vc || (m.userData.vc = Object.assign(m.clone(), { vertexColors: true }));   // birleştirilen parçalar: köşe renginde gölgelenme

// ---------- geometri ----------
// köşesi yumuşatılmış kutu: ışığı kenarında yakalar
function rb(w, h, d, r = Math.min(w, h, d) * .14) {
  const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], v = [0, 0, 0], q = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const a = [p.getX(i), p.getY(i), p.getZ(i)];
    for (let k = 0; k < 3; k++) { const s = Math.sign(a[k]) || 1, e = Math.abs(a[k]) > .4; v[k] = s * (e ? H[k] : H[k] - r); }
    const c = v.map((x, k) => clamp(x, -(H[k] - r), H[k] - r)); q.set(v[0] - c[0], v[1] - c[1], v[2] - c[2]).normalize(); p.setXYZ(i, c[0] + q.x * r, c[1] + q.y * r, c[2] + q.z * r); n.setXYZ(i, q.x, q.y, q.z);
  }
  return g;
}
// döner gövde; sert kenarlarda gölgelenme bozulmasın diye her köşeye destek noktası ekler
function turn(pts, n = 28) {
  const o = []; pts.forEach((p, i) => { const add = (a, b, k) => o.push(new THREE.Vector2(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)); if (i) { add(p, pts[i - 1], .04); } o.push(new THREE.Vector2(p[0], p[1])); if (i < pts.length - 1) add(p, pts[i + 1], .04); });
  return new THREE.LatheGeometry(o, n);
}
const drum = (r, h, b = .5, n = 28, r2 = r) => turn([[.01, 0], [r - b, 0], [r, b], [r2, h - b], [r2 - b, h], [.01, h]], n);
const pipe = (pts, r = .5, n = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .15), n, r, 8);

// ---------- cam ve enerji kabuğu ----------
const NV = 'varying vec3 vN,vV,vP;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);vP=position;gl_Position=projectionMatrix*m;}';
const glassM = {};
function dome(side, col = PAL[side].glass, base = .1) {
  const k = side + col + base; return glassM[k] || (glassM[k] = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(col) }, b: { value: base }, e: { value: ENV[side] } }, vertexShader: NV,
    fragmentShader: 'uniform vec3 c;uniform float b;varying vec3 vN,vV,vP;void main(){vec3 n=normalize(vN);float d=abs(dot(n,vV)),f=pow(1.-d,2.6);vec3 h=normalize(vV+vec3(.45,.75,.5));float s=pow(max(dot(n,h),0.),90.)+.35*smoothstep(.86,.9,dot(n,normalize(vec3(-.5,.62,.6))))*smoothstep(.985,.95,dot(n,normalize(vec3(-.5,.62,.6))));gl_FragColor=vec4(mix(c,vec3(1.),f*.35+s),clamp(b+f*.62+s*.8,0.,.95));}' }));
}
// kalkan: altıgen desenli enerji kubbesi, darbe noktasından dalga yayılır
const shieldMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(0x5fd4ff) }, t: { value: 0 }, k: { value: 1 }, hp: { value: new THREE.Vector3(0, 1, 0) }, ht: { value: 9 } }, vertexShader: NV,
  fragmentShader: `uniform vec3 c,hp;uniform float t,k,ht;varying vec3 vN,vV,vP;
float hexa(vec2 p){p*=vec2(1.,.57735);vec2 a=abs(fract(p)-.5),b=abs(fract(p+.5)-.5);p.x*=1.;vec2 q=abs(mod(p,1.)-.5);return min(abs(max(a.x*1.5+a.y,a.y*2.)-1.),abs(max(b.x*1.5+b.y,b.y*2.)-1.));}
void main(){vec3 p=normalize(vP);float f=pow(1.-abs(dot(normalize(vN),vV)),2.2);vec2 u=vec2(atan(p.z,p.x)*5.7296,asin(clamp(p.y,-1.,1.))*9.);
vec2 r=vec2(1.,1.732),h=r*.5,a=mod(u,r)-h,b=mod(u-h,r)-h,g=dot(a,a)<dot(b,b)?a:b;float e=.5-max(abs(g.x),dot(abs(g),normalize(vec2(1.,1.732))));float l=1.-smoothstep(.0,.07,e);vec2 id=u-g;float w=.5+.5*sin(id.x*1.7+id.y*2.3+t*1.6);
float d=distance(p,normalize(hp)),wv=exp(-pow((d-ht*1.1)*7.,2.))*max(0.,1.-ht*.8);
float base=smoothstep(0.,.12,p.y)*.0+1.;gl_FragColor=vec4(c*(1.+wv*1.5),k*base*(f*.55+l*(.10+.22*f+.12*w)+.03+wv*(.5+l)));}` });

// parıltı: ışık kaynaklarının çevresindeki yumuşak hale (tek çizim çağrısı)
const glowPts = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { h: { value: 900 }, a: { value: 1 } },
  vertexShader: 'attribute float s;attribute vec3 color;varying vec3 vC;uniform float h;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vC=color;gl_PointSize=min(256.,s*h/-m.z);gl_Position=projectionMatrix*m;}',
  fragmentShader: 'uniform float a;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.,g=max(0.,1.-d);gl_FragColor=vec4(vC,a*(g*g*.55+pow(g,8.)*.6));}' });
function glowSet(list) {
  const g = new THREE.BufferGeometry(), p = [], s = [], c = [], q = new THREE.Color(); for (const [x, y, z, r, col] of list) { p.push(x, y, z); s.push(r); q.setHex(col); c.push(q.r, q.g, q.b); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(s, 1)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = new THREE.Points(g, glowPts); m.renderOrder = 5; return m;
}
// binanın yere değdiği yerdeki yumuşak gölge ve yerdeki ışık havuzu
const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.55, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
function blob(r, col, o, add = false) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: blobTex, color: col, transparent: true, opacity: o, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; return m; }
