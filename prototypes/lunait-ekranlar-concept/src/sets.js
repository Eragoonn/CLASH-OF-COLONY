// PROTOTYPE - NOT FOR PRODUCTION
// ---------- Lunait sahneleri: hangar içi, rampa, uzay ve Ay ----------
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, envMap: ENV.moon, roughness: .6, metalness: .2, envMapIntensity: .5, ...o });
const GOLD = new THREE.MeshStandardMaterial({ color: 0xf0a016, emissive: 0x9a5600, emissiveIntensity: .28, metalness: .35, roughness: .28, envMap: ENV.mars, envMapIntensity: .7 }), GOLD2 = Object.assign(GOLD.clone(), { color: new THREE.Color(0xffc53a) });
const flat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, fog: false });
const gradSky = (a, b, c, d) => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) }, c: { value: new THREE.Color(c) }, s: { value: new THREE.Vector3(...d).normalize() } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,c,s;varying vec3 p;void main(){vec3 d=normalize(p);float h=clamp(d.y*1.9,0.,1.);vec3 k=mix(c,b,smoothstep(0.,.3,h));k=mix(k,a,smoothstep(.22,.95,h));float q=max(0.,dot(d,s));k+=vec3(1.,.86,.6)*(pow(q,320.)*1.2+pow(q,12.)*.28);gl_FragColor=vec4(k,1.);}' });

// yıldızı ayrı, yumuşak bulutsu: düşük çözünürlüklü yıldız lekeleri görünmesin
nebula.material.map = (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#0a0b2c'; x.fillRect(0, 0, 1024, 512); const k = ['70,70,220,', '40,150,230,', '150,60,210,', '60,110,255,']; for (let i = 0; i < 60; i++) { const X = R(0, 1024), Y = R(40, 470), r = R(50, 190), l = k[i % 4], a = R(.08, .2); for (const o of [0, X > 512 ? -1024 : 1024]) { const g = x.createRadialGradient(X + o, Y, 0, X + o, Y, r); g.addColorStop(0, `rgba(${l}${a})`); g.addColorStop(1, `rgba(${l}0)`); x.fillStyle = g; x.fillRect(X + o - r, Y - r, r * 2, r * 2); } } return new THREE.CanvasTexture(c); })();
{ const n = 5200, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = R(-1, 1), t = R(0, 6.283), q = Math.sqrt(1 - u * u); a.set([Math.cos(t) * q * 5e4, u * 5e4, Math.sin(t) * q * 5e4], i * 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const m = new THREE.Points(g, stars.material); stars.add(m); }
WORLDS.earth.sun[1] = .74; WORLDS.earth.hemi[2] = .54;

// --- hangar içi ---
const HS = new THREE.Scene(), HC = new THREE.PerspectiveCamera(30, .46, 1, 4000);
const hSpot = {};
{
  HS.background = new THREE.Color(0x0a1030); HS.fog = new THREE.Fog(0x101a48, 240, 560);
  HS.add(new THREE.HemisphereLight(0x9db4ff, 0x1a1c44, .5));
  const k = new THREE.DirectionalLight(0xfff2de, .92); k.position.set(-46, 90, 80); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); Object.assign(k.shadow.camera, { left: -60, right: 60, top: 90, bottom: -20, near: 10, far: 260 }); k.shadow.bias = -.0006; k.shadow.normalBias = .4; HS.add(k);
  const rim = new THREE.DirectionalLight(0x4aa8ff, .75); rim.position.set(60, 40, -70); HS.add(rim); const p1 = new THREE.PointLight(0x3f9bff, .8, 120); p1.position.set(0, 10, 26); HS.add(p1);
  const wall = std(0x27336f), dark = std(0x141b44), trim = std(0x3f55b0, { metalness: .5, roughness: .4 }), H = HS;
  const f = put(H, new THREE.Mesh(new THREE.CircleGeometry(300, 60), std(0x18214f, { roughness: .38, metalness: .35, envMapIntensity: .35 })), 0, 0, 0); f.rotation.x = -1.571; f.receiveShadow = true;
  for (let i = -7; i < 8; i++) { const l = put(H, new THREE.Mesh(new THREE.PlaneGeometry(.35, 300), flat(0x2c3b86)), i * 14, .05, -40); l.rotation.x = -1.571; }
  // döner platform
  put(H, mesh(drum(17, 2, .5, 64), std(0x34428c, { metalness: .4 })), 0, 0, 0); put(H, mesh(drum(13.5, .7, .25, 64), std(0x1a2256, { metalness: .5 })), 0, 2, 0);
  hSpot.ring = put(H, new THREE.Mesh(new THREE.TorusGeometry(15.4, .28, 8, 90), flat(0x5fd4ff)), 0, 2.15, 0); hSpot.ring.rotation.x = 1.571; const gl = blob(31, 0x2f7bff, .55, true); gl.position.y = .12; H.add(gl);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = put(H, mesh(rb(2.6, 1.1, .7, .2), std(i % 2 ? 0xffc83a : 0x222a5e)), Math.sin(a) * 17.1, 1, Math.cos(a) * 17.1); b.rotation.y = a; }
  // arka kapı: Ay görünür
  put(H, new THREE.Mesh(new THREE.PlaneGeometry(150, 130), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 768; c.height = 664; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 664); g.addColorStop(0, '#0a0f3a'); g.addColorStop(.6, '#2a3f9a'); g.addColorStop(1, '#6f8bf0'); x.fillStyle = g; x.fillRect(0, 0, 768, 664); for (let i = 0; i < 240; i++) { x.fillStyle = `rgba(255,255,255,${R(.25, 1)})`; x.fillRect(R(0, 768), R(0, 520), 2, 2); } const m = x.createRadialGradient(500, 170, 10, 520, 190, 150); m.addColorStop(0, '#f7f9ff'); m.addColorStop(.8, '#b9c4e8'); m.addColorStop(1, '#8d9ac8'); x.shadowColor = '#cfe0ff'; x.shadowBlur = 60; x.fillStyle = m; x.beginPath(); x.arc(520, 190, 128, 0, 7); x.fill(); x.shadowBlur = 0; for (const [a, b, r] of [[470, 150, 26], [560, 230, 34], [540, 120, 16], [610, 170, 20], [470, 240, 18], [505, 200, 11]]) { x.fillStyle = 'rgba(120,134,180,.5)'; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = '#1b2866'; x.beginPath(); x.moveTo(0, 664); x.lineTo(0, 560); for (let i = 0; i <= 12; i++) x.quadraticCurveTo(i * 64 - 32, 520 + (i * 37 % 50), i * 64, 566); x.lineTo(768, 664); x.fill(); return new THREE.CanvasTexture(c); })(), fog: false })), 0, 58, -96);
  for (const s of [-1, 1]) { put(H, mesh(rb(44, 150, 8, 2), wall), s * 78, 70, -86); put(H, mesh(rb(5, 150, 10, 1.5), trim), s * 55, 70, -84); for (let i = 0; i < 6; i++) put(H, new THREE.Mesh(G3.box(1.1, 12, .4), flat(i % 2 ? 0x5fd4ff : 0x2f7bff)), s * 55, 14 + i * 22, -78.4); put(H, mesh(rb(6, 150, 170, 1), wall), s * 70, 70, 0); for (let i = 0; i < 5; i++) { put(H, mesh(rb(5, 150, 4, 1), trim), s * 65.6, 70, -66 + i * 30); put(H, new THREE.Mesh(G3.box(.3, 1.2, 20), flat(0x3f7bff)), s * 66.4, 44, -51 + i * 30); } }
  put(H, mesh(rb(120, 9, 10, 2), trim), 0, 122, -84); put(H, mesh(rb(118, 5, 7, 1), dark), 0, 2, -86);
  for (let i = 0; i < 5; i++) { put(H, mesh(rb(150, 3, 3, .5), dark), 0, 112, -60 + i * 26); put(H, new THREE.Mesh(G3.box(26, .6, 2), flat(0xdfeaff)), (i % 2 ? 18 : -18), 110, -60 + i * 26); }
  // servis kolları, varil ve sandıklar
  const Y = std(0xffc23a, { roughness: .45 });
  for (const s of [-1, 1]) { put(H, mesh(rb(2.6, 60, 2.6, .5), Y), s * 27, 30, -14); for (const y of [20, 38, 54]) { put(H, mesh(rb(11, 1.3, 2, .4), Y), s * 21, y, -13); put(H, mesh(rb(1.6, 2.4, 3, .4), dark), s * 15.4, y, -12); } for (let y = 6; y < 58; y += 6) { const b = put(H, mesh(G3.box(.5, 8, .5), trim), s * 27, y, -12.4); b.rotation.z = (y / 6 % 2 ? 1 : -1) * .35; } }
  const crate2 = (x, y, z, w, c) => { put(H, mesh(rb(w, w * .8, w, .4), std(c)), x, y + w * .4, z); put(H, mesh(rb(w + .3, .8, w + .3, .2), dark), x, y + w * .4, z); };
  crate2(-29, 0, 12, 7, 0xe08a35); crate2(-31, 5.6, 11, 5, 0x3f7bff); crate2(-24, 0, 20, 4.6, 0x4ab8d8); crate2(30, 0, 8, 7, 0x3f7bff); for (const [x, z] of [[25, 17], [28.6, 19.5]]) { put(H, mesh(drum(1.9, 5, .3, 24), std(0xe2445a, { metalness: .4 })), x, 0, z); }
}
// alçakta gök geçişli, yüksekte düz renk
const setEnv0 = setEnv; setEnv = (cam, w = WORLDS[world]) => { setEnv0(cam, w); const lo = w === WORLDS.earth && cam.position.y < 2500 && mode === 'flight'; skyE.visible = lo; if (lo) { skyE.position.copy(cam.position); scene.fog.color.setHex(0xc6e2f6); } };
let hRocket = null, hKind = '';
function hangarView(kind, o = {}) {
  if (hKind !== kind) { if (hRocket) HS.remove(hRocket); hRocket = lRocket(kind); hKind = kind; hRocket.position.y = 2.7; HS.add(hRocket); }
  hRocket.rotation.y = o.yaw ?? -.35; if (o.focus) { HC.position.set(...o.pos); HC.lookAt(...o.focus); } else { const d = o.d ?? 128, up = o.y ?? 28; HC.position.set(o.x ?? 0, o.cy ?? 15, d); HC.lookAt(0, up, 0); }
  HC.fov = o.fov ?? 30; gl2(HS, HC);
}
function gl2(sc, cam) { const w = cv.clientWidth, h = cv.clientHeight; R3.setSize(w, h, false); R3.setScissorTest(false); R3.setViewport(0, 0, w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); R3.render(sc, cam); }

// --- şeffaf zeminli roket resmi ---
function rimg(kind, w = 300, h = 520, o = {}) {
  const s = new THREE.Scene(), g = lRocket(kind); s.add(new THREE.HemisphereLight(0xe4eaff, 0x4a3f7a, .55)); const a = new THREE.DirectionalLight(0xfff4e0, .9), b = new THREE.DirectionalLight(0x6fa8ff, .6); a.position.set(-40, 60, 60); b.position.set(60, 20, -50); s.add(a, b);
  const q = new THREE.Group(); g.position.y = -g.userData.h / 2; q.add(g); g.rotation.y = o.yaw ?? -.3; const t = new THREE.Group(); t.add(q); t.rotation.z = o.tilt ?? 0; t.rotation.x = .08; s.add(t);
  if (o.dark) g.traverse(m => { if (m.isMesh) m.material = flat(0x0c1338); });
  const c = new THREE.PerspectiveCamera(16, w / h, 1, 2000), D = (g.userData.h / 2 + 4) / Math.tan(8 * Math.PI / 180) * (o.k ?? 1); c.position.set(0, o.py ?? 0, D); c.lookAt(0, o.py ?? 0, 0); c.near = D - 45; c.far = D + 45; c.updateProjectionMatrix(); return shot(s, c, w, h);
}
function shot(s, c, w, h) {
  const rt = new THREE.WebGLRenderTarget(w * 2, h * 2), px = new Uint8Array(w * h * 16), oc = R3.getClearColor(new THREE.Color()).clone(), oa = R3.getClearAlpha();
  R3.setScissorTest(false); R3.setRenderTarget(rt); R3.setClearColor(0, 0); R3.clear(); R3.render(s, c); R3.readRenderTargetPixels(rt, 0, 0, w * 2, h * 2, px); R3.setRenderTarget(null); R3.setClearColor(oc, oa); rt.dispose();
  const k = document.createElement('canvas'), n = document.createElement('canvas'); k.width = w * 2; k.height = h * 2; n.width = w; n.height = h; const x = k.getContext('2d'), im = x.createImageData(w * 2, h * 2); for (let y = 0; y < h * 2; y++) im.data.set(px.subarray((h * 2 - 1 - y) * w * 8, (h * 2 - y) * w * 8), y * w * 8); x.putImageData(im, 0, 0);
  const z = n.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(k, 0, 0, w, h); return n.toDataURL('image/png');
}

// --- rampa: kıyıdaki fırlatma alanı ---
const skyE = new THREE.Mesh(new THREE.SphereGeometry(90000, 40, 24), gradSky(0x2f6fe0, 0x7fc4ff, 0xffe2bd, [-.55, .3, -.8])); skyE.renderOrder = -3; skyE.visible = false; scene.add(skyE);
const wipe = () => { for (const o of [lander, cargoG, booster, rocks, ringM, ringDot, flash, skyE, finale, padG]) if (o) o.visible = false; for (const m of hideE) m.visible = true; for (const m of earth.children) if (m.isInstancedMesh) m.visible = true; for (const k in SKYG) SKYG[k].visible = false; clearFx(); rFlame.visible = rTrail.visible = false; rocket.rotation.set(0, 0, 0); rocket.position.set(0, 0, 0); };
var finale = null, padG, hideE = [];
// Lunait'in kıyı rampası: deniz, kafes kule, yakıt tankları ve kontrol binası
padG = new THREE.Group(); padG.visible = false; scene.add(padG);
{
  const con = std(0xaeb4c8, { metalness: 0, roughness: .85 }), red = std(0xff5f48, { roughness: .45 }), wht = std(0xf4f7ff, { roughness: .4 }), nav = std(0x2b3a86, { roughness: .45 }), met = std(0x8d97b8, { metalness: .7, roughness: .35 }), p = (g, m, x, y, z) => put(padG, mesh(g, m), x, y, z);
  const sea2 = put(padG, new THREE.Mesh(new THREE.PlaneGeometry(60000, 2230), new THREE.MeshStandardMaterial({ color: 0x1f86d6, roughness: .28, metalness: .1, envMap: ENV.moon, envMapIntensity: .5 })), 0, .9, -1225); sea2.rotation.x = -1.571;
  const foam = put(padG, new THREE.Mesh(new THREE.PlaneGeometry(60000, 5), flat(0xf4fdff, .9)), 0, 1, -110); foam.rotation.x = -1.571; const sd = put(padG, new THREE.Mesh(new THREE.PlaneGeometry(60000, 34), new THREE.MeshToonMaterial({ color: 0xe9cf95, gradientMap: grad, map: gtex })), 0, .8, -96); sd.rotation.x = -1.571; sd.receiveShadow = true;
  p(drum(34, 2.6, .8, 64), con, 0, -.6, 0); p(drum(21, .7, .2, 64), std(0x6d7590, { roughness: .8 }), 0, 2, 0); p(drum(9, .5, .2, 48), std(0x343a58), 0, 2.6, 0); const r1 = put(padG, new THREE.Mesh(new THREE.RingGeometry(18.6, 19.8, 64), flat(0xffc83a)), 0, 2.75, 0); r1.rotation.x = -1.571;
  for (let i = 0; i < 4; i++) { const h = new THREE.Group(); h.rotation.y = i * 1.571 + .785; padG.add(h); put(h, mesh(rb(5, 1.6, 2, .4), met), 7.4, 3.4, 0); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; p(rb(2.4, 1.4, .8, .2), i % 2 ? red : wht, Math.sin(a) * 31.5, 2.6, Math.cos(a) * 31.5).rotation.y = a; }
  // kafes kule
  const X = -17, W = 3.2, H = 66; for (const a of [-1, 1]) for (const b of [-1, 1]) p(rb(.9, H, .9, .15), red, X + a * W, H / 2 + 2, b * W);
  for (let i = 0; i < 11; i++) { const y = 4 + i * 6; for (const s of [-1, 1]) { p(G3.box(W * 2, .6, .6), i % 2 ? wht : red, X, y, s * W); p(G3.box(.6, .6, W * 2), i % 2 ? wht : red, X + s * W, y, 0); const d = p(G3.box(.42, 8.6, .42), red, X, y + 3, s * W); d.rotation.z = (i % 2 ? 1 : -1) * .8; const e = p(G3.box(.42, 8.6, .42), red, X + s * W, y + 3, 0); e.rotation.x = (i % 2 ? 1 : -1) * .8; } }
  p(rb(8.4, 1.4, 8.4, .3), wht, X, H + 2, 0); p(rb(5, 4, 5, .6), nav, X, H + 5, 0); put(padG, new THREE.Mesh(new THREE.SphereGeometry(.7, 12, 10), flat(0xff4a3a)), X, H + 8.6, 0); p(new THREE.CylinderGeometry(.18, .18, 9, 8), wht, X + 2, H + 10, 0);
  for (const [y, l] of [[22, 9], [37, 9.4]]) { p(rb(l, 1.6, 2.2, .4), wht, X + 3 + l / 2, y, 0); p(rb(1.4, 2.6, 3, .4), nav, X + 3 + l, y, 0); } p(rb(8.4, 3.4, 3.6, .7), wht, X + 7, 50, 0); for (const z of [1.82]) put(padG, new THREE.Mesh(rb(6.4, 1, .1, .05), flat(0x7fd4ff)), X + 7, 50.4, z);
  // küre tanklar, yıldırımlık, kontrol binası
  for (const [x, z, c] of [[27, -42, wht], [41, -48, wht]]) { p(new THREE.SphereGeometry(6, 32, 20), c, x, 9.6, z); hoop(padG, 6.08, 9.6, .28, red).position.set(x, 9.6, z); for (let i = 0; i < 5; i++) { const a = i * 1.257; p(new THREE.CylinderGeometry(.35, .35, 9, 8), met, x + Math.cos(a) * 4.6, 4.5, z + Math.sin(a) * 4.6); } }
  for (const [x, z] of [[-44, -40], [52, -66]]) { p(new THREE.CylinderGeometry(.35, .8, 74, 8), wht, x, 37, z); put(padG, new THREE.Mesh(new THREE.SphereGeometry(.7, 10, 8), flat(0xff4a3a)), x, 74, z); }
  p(rb(24, 8, 12, 1.2), wht, -62, 4, -60); p(rb(15, 5, 9, 1), nav, -62, 10, -60); put(padG, new THREE.Mesh(rb(14, 1.8, .2, .1), flat(0x8fdcff)), -62, 10.4, -55.4); const ds = p(new THREE.SphereGeometry(4, 24, 10, 0, 6.284, 0, .9), wht, -70, 17, -60); ds.rotation.set(2.3, .4, 0); ds.material = wht.clone(); ds.material.side = THREE.DoubleSide;
}
hideE = earth.children.filter(o => o.isMesh && !o.isInstancedMesh && ((Math.hypot(o.position.x, o.position.z) < 40 && o.position.y > .5 && o.geometry.type !== 'CircleGeometry')));
function padView(kind, o = {}) {
  wipe(); padG.visible = true; for (const m of hideE) m.visible = false; for (const m of earth.children) if (m.isInstancedMesh) m.visible = !!o.trees; LK = kind; setRocket(); rocket.visible = true; rocket.position.y = 3.6; rocket.rotation.y = o.yaw ?? -.3; showWorld('earth'); setEnv(camH, WORLDS.earth); skyE.visible = true; skyE.position.set(0, 0, 0); stars.material.opacity = 0; nebula.visible = false; space.visible = false;
  scene.fog.color.setHex(0xcfe4f5); scene.fog.near = 500; scene.fog.far = 9000; sunAt(0, 0, 0); sun.position.set(-260, 420, 330); sun.intensity = o.sun ?? .74; hemi.intensity = o.hemi ?? .5;
  camH.fov = o.fov ?? 32; camH.position.set(...(o.pos ?? [22, 13, 128])); camH.lookAt(...(o.at ?? [0, 26, 0])); fullView(camH); R3.render(scene, camH);
}

// --- Ay: ilk Lunait ---
function buildFinale() {
  const g = new THREE.Group(), B = { r: 5 }; finale = g; WORLDS.moon.g.add(g);
  // kraterin içinde parlayan maden damarı
  const lum = new THREE.MeshStandardMaterial({ color: 0x1579d6, emissive: 0x0c49b8, emissiveIntensity: .42, roughness: .1, metalness: .15, envMap: ENV.moon, envMapIntensity: .9, flatShading: true });
  const big = (x, z, s, rx, rz, h = 2.4) => { const m = put(g, new THREE.Mesh(turn([[.01, 0], [s, .2 * s], [s * .82, s * h], [.01, s * (h + .9)]], 6), lum), x, 0, z); m.rotation.set(rx, x * 1.7 + z, rz); m.castShadow = true; };
  big(0, 0, 4.6, .05, -.06, 3.1); big(-6.4, 2.4, 2.6, .1, .42, 2.6); big(6, 1.8, 2.9, .1, -.4, 2.5); big(-3.2, 5.2, 1.7, .4, .3); big(3.6, 5.6, 1.5, .42, -.25); big(-9.6, 4.6, 1.3, .2, .6); big(9.8, 4.8, 1.4, .2, -.6);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, r = 14 + (i % 3) * 1.5, m = put(g, mesh(new THREE.IcosahedronGeometry(R(1.6, 3.4), 1), std(0x8992b4, { flatShading: true, roughness: 1, metalness: 0 })), Math.sin(a) * r, .2, Math.cos(a) * r - 1); m.scale.y = .6; if (Math.cos(a) > .55) m.scale.multiplyScalar(.45); }
  g.add(Object.assign(blob(34, 0x2f9bff, .42, true), {})); g.children[g.children.length - 1].position.y = .7; const L = new THREE.PointLight(0x4fd0ff, .9, 90); L.position.set(0, 14, 12); g.add(L);
  g.add(glowSet([[0, 11, 3, 52, 0x123f88], ...Array.from({ length: 30 }, () => [R(-16, 16), R(3, 30), R(-6, 12), R(.8, 2.2), 0xbdf0ff])]));
  // kaptan ve bayrak
  const as = new THREE.Group(); put(g, as, -8.5, .4, 21); const q = (geo, m, x, y, z) => put(as, mesh(geo, m), x, y, z), W = std(0xf6f8ff, { roughness: .45 }), O = std(0xff7a2e, { roughness: .5 });
  q(turn([[.01, 0], [1.25, 0], [1.5, .9], [1.4, 2.9], [.9, 3.7], [.01, 3.8]], 22), W, 0, 2, 0); for (const s of [-1, 1]) { q(rb(.95, 2.4, 1.2, .35), W, s * .68, 1.1, 0); q(rb(1.05, .7, 1.7, .25), O, s * .68, .3, .2); } q(new THREE.SphereGeometry(1.5, 26, 18), W, 0, 6.9, 0); q(new THREE.SphereGeometry(1.24, 26, 18), std(0xffb938, { metalness: .8, roughness: .15, envMapIntensity: 1.2 }), .25, 6.9, -.5); q(rb(2, 2.7, 1, .3), O, 0, 4, 1.45); q(new THREE.TorusGeometry(1.35, .18, 8, 26), O, 0, 5.8, 0).rotation.x = 1.571; const ar = q(rb(.8, 2.9, .8, .3), W, 1.75, 4.9, -.4); ar.rotation.z = -2.2; const al = q(rb(.8, 2.6, .8, .3), W, -1.6, 4, 0); al.rotation.z = -.35; as.rotation.y = -.35; as.scale.setScalar(1.15);
  put(g, mesh(new THREE.CylinderGeometry(.14, .14, 12, 8), std(0xdfe6ff, { metalness: .8 })), 6.4, 6, 22); const fc = document.createElement('canvas'); fc.width = 320; fc.height = 200; const x = fc.getContext('2d'); x.fillStyle = '#2f6bff'; x.fillRect(0, 0, 320, 200); x.fillStyle = '#ffc83a'; x.fillRect(0, 160, 320, 40); crest2(x, 90, 82, 52, '#f6f8ff', '#2ab4ff'); x.fillStyle = '#fff'; x.font = '44px "Russo One"'; x.fillText('LUNAIT', 156, 98); put(g, mesh(new THREE.PlaneGeometry(6, 3.75), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(fc), roughness: .7, side: THREE.DoubleSide })), 9.5, 10, 22);
  // inen kapsül
  const cp = new THREE.Group(); put(g, cp, -16, 4.6, -52); const n = lNose('anka', 3.7); cp.add(n); spin(cp, 4, .785, p => { const l = add(p, rb(.7, 9, 1, .2), LM(DARK, 'dark'), 5, -.6, 0); l.rotation.z = .55; add(p, drum(1.6, .5, .15, 20), LM(METAL, 'metal'), 7.4, -4.6, 0); }); cp.scale.setScalar(1.55); cp.position.y = 7.2;
  g.position.set(0, .4, 0);
}
function moonView(o = {}) {
  wipe(); if (!finale) buildFinale(); rocket.visible = false; showWorld('moon'); COLS.moon.g.visible = false; for (const c of WORLDS.moon.g.children) if (c !== finale && c !== COLS.moon.g && c.isGroup && c.position.x === CC.x) c.visible = false; finale.visible = true; finale.position.set(640, .4, 700);
  setEnv(camH, WORLDS.moon); colonyLight('moon', 640, 700, 0); scene.fog.near = 900; scene.fog.far = 9000; skyC.setHex(0x0c1338); hemi.intensity = .42; sun.intensity = .8; sun.position.set(540, 260, 900); { const e = WORLDS.moon.g.children.find(c => c.isGroup && c.position.z === -7200); if (e) { e.position.x = 900; e.position.y = 1560; } } nebula.visible = true; nebula.material.opacity = .55; stars.material.opacity = 1; sun.target.position.set(640, 0, 700);
  camH.fov = 40; camH.position.set(...(o.pos ?? [640, 14, 800])); camH.lookAt(...(o.at ?? [640.5, 21.5, 690])); fullView(camH); glowPts.uniforms.h.value = cv.height / (2 * Math.tan(camH.fov * Math.PI / 360)); R3.render(scene, camH);
}
