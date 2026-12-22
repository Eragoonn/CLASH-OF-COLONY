// PROTOTYPE - NOT FOR PRODUCTION
// ---------- canlı sahneler: roket önbelleği, gezegen inişi, uçuşta geçen gezegenler ----------
const RKC = {}, BSC = {};
setRocket = function () {
  const q = RKC[LK] || (RKC[LK] = lRocket(LK).userData); while (rocket.children.length) rocket.remove(rocket.children[0]);
  RST = q.st; nose = q.nose; RY = []; let y = 0; for (const s of RST) { RY.push(y); s.visible = true; s.position.set(0, y, 0); y += s.userData.h; rocket.add(s); }
  nose.position.y = y; rocket.add(nose, rFlame, rTrail); TOPY = y + nose.userData.h; setBooster();
};
setBooster = function () { if (bBody) booster.remove(bBody); bBody = BSC[LK] || (BSC[LK] = lBooster(LK, true)); bBody.scale.setScalar(1.35); booster.add(bBody); for (const l of legs) l.visible = false; for (const f of gfins) f.visible = false; };

// ---------- arka plan: BG her karede çizer, aynı anahtar yeniden kurulmaz ----------
let BG = null, BGK = '';
function bg(key, make) { if (BGK === key) return; BGK = key; BG = null; BG = make ? make() : null; }
function bgPad(kind, o = {}) {
  const p = { pos: [21, 16, 192], at: [0, 23.5, 0], yaw: -.12, ...o };
  bg('pad' + kind + JSON.stringify(o), () => { padView(kind, p); return (dt, t) => { camH.position.set(p.pos[0] + Math.sin(t * .3) * p.pos[2] * .022, p.pos[1] + Math.sin(t * .23) * .8, p.pos[2]); camH.lookAt(...p.at); if (nose) nose.userData.lamp.visible = t % 1.1 < .55; if (fullView(camH)) R3.render(scene, camH); }; });
}
function bgHangar(kind, o) { bg('hangar' + kind + JSON.stringify(o), () => (dt, t) => hangarView(kind, { ...o, yaw: (o.yaw ?? -.35) + Math.sin(t * .35) * .22 })); }
function bgMoon() { bg('moon', () => { moonView(); return (dt, t) => { camH.position.set(640 + Math.sin(t * .25) * 3, 14, 800); camH.lookAt(640.5, 21.5, 690); if (fullView(camH)) R3.render(scene, camH); }; }); }

// ---------- gezegen sahnesi: ekrandaki görüntünün hareketli hali ----------
let PS = null;
const easeS = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const setOn = (h, la, lo, r = GR) => { const d = dirOf(la, lo); h.position.copy(d).multiplyScalar(r); h.quaternion.setFromUnitVectors(UP, d); };
function planetStage(k, ship, lv) {
  if (PS) { PS.t.remove(PS.g); PS.at.material.dispose(); PS.at.geometry.dispose(); }
  const s = new THREE.Scene(), t = new THREE.Group(), g = miniP(k, lv, 0, 0); s.background = pSky(k); t.add(g); s.add(t); t.rotation.x = .2; pLight(s);
  const at = new THREE.Mesh(new THREE.SphereGeometry(GR * 1.1, 48, 30), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(PL[k][4][2]) } }, vertexShader: 'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;varying vec3 n,v;void main(){float f=pow(clamp(dot(n,v),0.,1.),1.6);gl_FragColor=vec4(c*f*1.5,1.);}' })); s.add(at);
  const r2 = rnd2(77), crew = [], box = [], puff = [];
  for (let i = 0; i < 7; i++) { const a = i / 6 * 2 - 1, h = new THREE.Group(), q = astro([0xff7a2e, 0x2f7bff, 0x35c867][i % 3]); q.rotation.y = -a * .7 + r2() * .3; h.add(q); h.scale.setScalar(.62); g.add(h); crew.push({ h, q, la: .27 + (i % 2) * .06, lo: a, y: q.rotation.y }); }
  for (let i = 0; i < 8; i++) { const h = new THREE.Group(), q = crate([0xffb23a, 0x4ab8d8, 0xe2445a][i % 3]); q.position.y = .42 + Math.floor(i / 4) * .82; q.rotation.y = r2(); h.add(q); g.add(h); setOn(h, .33 + (i % 2) * .09, .62 + (i % 4) * .22 + (i % 4 > 1 ? 3.95 : 0), GR + .05); box.push(h); }
  let cap = null, lt = null; if (ship) {
    cap = capsule(ship, 1); cap.scale.setScalar(.26); t.add(cap); lt = new THREE.PointLight(0xffa040, 0, 14); t.add(lt);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, m = put(t, new THREE.Mesh(new THREE.IcosahedronGeometry(.28 + (i % 4) * .13, 1), new THREE.MeshToonMaterial({ color: 0xffffff, transparent: true, opacity: .8, gradientMap: grad, fog: false }))); puff.push({ m, a, i }); }
  }
  PS = { k, s, t, g, at, crew, box, puff, cap, lt, cam: new THREE.PerspectiveCamera(34, .46, .5, 300) };
}
/** o: crew ve crates (kesirli sayı, sırayla belirir), walk (gemiden yürüyerek çıkan ilk sıra), x, y, tilt, fire, legs, puff, spin, pos, at, fov */
function planetDraw(o) {
  const p = PS, c = p.cam; p.t.rotation.y = o.spin || 0;
  p.crew.forEach((q, i) => { const u = clamp((o.crew ?? 0) - i), w = i >= (o.walk ?? 99) ? easeS(u) : 1; q.h.visible = u > 0; if (!u) return; setOn(q.h, w < 1 ? .1 + (q.la - .1) * w : q.la, q.lo, GR + (w < .5 ? .4 : .1) + (w < 1 ? Math.abs(Math.sin(w * 16)) * .16 : 0)); q.q.rotation.y = q.y + (w < 1 ? Math.sin(w * 30) * .15 : 0); });
  p.box.forEach((h, i) => { const u = clamp((o.crates ?? 0) - i); h.visible = u > 0; h.scale.setScalar(.56 * (u < 1 ? Math.max(.01, 1.15 * Math.sin(u * 2.1)) : 1)); });
  if (p.cap) {
    const top = GR + .36 + 3.55 * .26, x = o.x ?? 0, y = o.y ?? 0, L = o.legs ?? 1, f = p.cap.userData.flame, fire = o.fire || 0; p.cap.position.set(x, top + y, 0); p.cap.rotation.set(0, .4, o.tilt ?? 0);
    for (let i = 1; i < 5; i++) { const h = p.cap.children[i]; h.children[0].rotation.z = .55 * L; h.children[1].position.x = 4.2 + 1.8 * L; }
    f.visible = fire > 0; f.scale.set(1.2, 1.2 * fire, 1.2); p.lt.intensity = fire ? 1.1 : 0; p.lt.position.set(x, top + y - 2, 1);
    for (const q of p.puff) { const n = o.dust ?? (fire && y < 3 ? 1 : 0), r = 1.4 + (q.i % 7) * .32 * (1 + (o.puff ?? .5)); q.m.visible = n > .02; q.m.material.opacity = .8 * n; q.m.position.set(Math.sin(q.a) * r, GR + .35 + (q.i % 5) * .16 + (1 - n) * .8, Math.cos(q.a) * r); }
  }
  c.fov = o.fov ?? 34; c.position.set(...(o.pos ?? [0, 12, 48])); c.lookAt(...(o.at ?? [0, 9, 0])); gl2(p.s, c);
}
function bgPlanet(k, lv, o) { bg('pl' + k + lv + JSON.stringify(o), () => { planetStage(k, null, lv); return (dt, t) => planetDraw({ ...o, spin: Math.sin(t * .22) * .22 }); }); }

// ---------- uçuşta geçen gezegenler: her biri kendi yüksekliğinde yanından geçilir ----------
const PSP = {}, PFR = { halka: .546, pamuk: .644 }, PBIG = 400;
for (const p of planets) space.remove(p.g);
function skySprites() {
  PLK.forEach((k, i) => { if (PSP[k]) return; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.TextureLoader().load(PI(k)), transparent: true, depthWrite: false, fog: false })), big = i % 3 === 0, r = big ? 820 : 520; m.scale.setScalar(2 * r / (PFR[k] || .735)); m.userData = { ox: (i % 2 ? 1 : -1) * (big ? 2050 : 1500), oz: big ? -8800 : -7600 }; PSP[k] = m; space.add(m); });
}
const setEnvL = setEnv; setEnv = (cam, w) => { setEnvL(cam, w); if (!space.visible || mode !== 'flight') return; const y = cam.position.y; for (const k of PLK) { const m = PSP[k]; if (!m) continue; const d = (Rules.PLANETS[k][0] * VIS - y) * .13; m.visible = Math.abs(d) < 6500; m.position.set(cam.position.x + m.userData.ox, y + d, cam.position.z + m.userData.oz); } };

// ---------- uçuşun çizimi: sahne büyütülerek gösterildiği için pencere ölçüsü yerleşimden okunur ----------
renderFlight = function () {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const z = R3.getSize(tmpV2); if (z.x !== w || z.y !== h) R3.setSize(w, h, false);
  const b = S && S.bst, pip = $('pip'), on = !!(b && b.on) && !pip.hidden, main = view === 'booster' && on ? camB : camR, sub = main === camR ? camB : camR;
  R3.setScissorTest(true); R3.setViewport(0, 0, w, h); R3.setScissor(0, 0, w, h); main.aspect = w / h; main.updateProjectionMatrix(); renderCam(main);
  if (on) { const g = game.getBoundingClientRect(), r = pip.getBoundingClientRect(), x = (r.left - g.left) / ZK + 2, y = (g.bottom - r.bottom) / ZK + 2, pw = r.width / ZK - 4, ph = r.height / ZK - 4; R3.setViewport(x, y, pw, ph); R3.setScissor(x, y, pw, ph); sub.aspect = pw / ph; sub.updateProjectionMatrix(); renderCam(sub); }
  R3.setScissorTest(false);
};
