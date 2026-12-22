// ---------- roket modelleri ----------
// yukarıdan aşağı sönen alev dokusu
function fadeTex(stops) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
  for (const [o, col] of stops) g.addColorStop(o, col); x.fillStyle = g; x.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(c);
}
const flameTex = fadeTex([[0, 'rgba(255,196,84,1)'], [.35, 'rgba(255,138,48,.95)'], [.75, 'rgba(255,92,40,.45)'], [1, 'rgba(255,80,40,0)']]);
const coreTex = fadeTex([[0, 'rgba(255,255,240,1)'], [.55, 'rgba(255,240,150,.95)'], [1, 'rgba(255,214,90,0)']]);
const trailTex = fadeTex([[0, 'rgba(255,226,130,.85)'], [.12, 'rgba(255,190,80,.6)'], [.5, 'rgba(255,150,70,.22)'], [1, 'rgba(255,140,90,0)']]);
const flameMat = t => new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide });
function flameMesh(r) {
  const g = new THREE.Group();
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .12, r * 9, 14, 1, true), flameMat(flameTex));
  const i = new THREE.Mesh(new THREE.CylinderGeometry(r * .62, r * .05, r * 5.5, 12, 1, true), flameMat(coreTex));
  o.position.y = -r * 4.5; i.position.y = -r * 2.75; i.renderOrder = 2; o.renderOrder = 1;
  g.add(o, i); g.visible = false; return g;
}
function trailMesh(r) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .7, r * .15, 1, 12, 1, true), flameMat(trailTex)); m.visible = false; return m; }
// kademe arası etek: üstteki kademenin memesini örter, ayrılınca alt kademeyle gider
const NZH = 1.4, skirtMat = new THREE.MeshToonMaterial({ color: 0x3a3552, map: tex, gradientMap: grad, side: THREE.DoubleSide });
function interstage(r, y) {
  const g = new THREE.Group(); g.position.y = y;
  const wall = mesh(new THREE.CylinderGeometry(r * .97, r, NZH, 24, 1, true), skirtMat); wall.position.y = NZH / 2; g.add(wall);
  const deck = mesh(new THREE.CircleGeometry(r * .96, 24), 0x211d36, false); deck.rotation.x = -Math.PI / 2; deck.position.y = .06; g.add(deck);
  const tank = mesh(new THREE.SphereGeometry(r * .6, 12, 6, 0, 6.284, 0, 1.571), 0x8d88a8, false); tank.scale.y = .5; tank.position.y = .08; g.add(tank);
  return g;
}
function stageMesh(h, r, band, fins, bell = .85, skin = 0xf6f3ff) {
  const g = new THREE.Group();
  const nozzle = mesh(new THREE.CylinderGeometry(r * .45, r * bell, 2.2, 18), 0x4a4658); nozzle.position.y = 1.1; g.add(nozzle);
  const body = mesh(new THREE.CylinderGeometry(r, r, h, 24), skin); body.position.y = 2.2 + h / 2; g.add(body);
  const b = mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, Math.max(1.2, h * .1), 24), band); b.position.y = 2.2 + h * .84; g.add(b);
  if (fins) for (let k = 0; k < 4; k++) {
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(4.2, 0); s.lineTo(0, 9); s.closePath();
    const f = mesh(new THREE.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }), band); f.position.set(r * .9, 2.4, -.17);
    const hold = new THREE.Group(); hold.add(f); hold.rotation.y = k * Math.PI / 2 + Math.PI / 4; g.add(hold);
  }
  g.add(interstage(r, h + 2.2)); g.userData.h = h + 2.2;
  return g;
}
// modül: kısa, iki renk bantlı, küçük motorlu
function moduleMesh(band, r = 1.72, skin = 0xf6f3ff) {
  const g = new THREE.Group(), h = 5.6;
  const nz = mesh(new THREE.CylinderGeometry(r * .4, r * .62, 1.4, 18), 0x4a4658); nz.position.y = .7; g.add(nz);
  const body = mesh(new THREE.CylinderGeometry(r, r, h, 24), skin); body.position.y = 1.4 + h / 2; g.add(body);
  for (const y of [1.4 + .5, 1.4 + h - .5]) { const b = mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, .8, 24), band); b.position.y = y; g.add(b); }
  const win = new THREE.Group(); win.rotation.y = .42; win.position.y = 1.4 + h / 2; g.add(win);   // kapsül camıyla aynı hizada küçük lomboz
  const rim = mesh(new THREE.TorusGeometry(.5, .13, 8, 18), 0xb9b4cf, false), pane = mesh(new THREE.CircleGeometry(.5, 18), 0x2b2350, false); rim.position.z = r * 1.01; pane.position.z = r * 1.02; win.add(rim, pane);
  g.add(interstage(r, h + 1.4)); g.userData.h = h + 1.4;
  return g;
}
const rocket = new THREE.Group(); scene.add(rocket);
const BANDS = [0xff4b6e, 0x5fe0ff, 0xffd23f, 0x8a6bff, 0x4ee07a, 0xff8a3d];
// her roket sınıfının kendi boyası ve gövde kalınlığı
const glassMat = new THREE.MeshPhongMaterial({ color: 0x3fb4e8, emissive: 0x14507a, specular: 0xffffff, shininess: 90 });
const RLOOK = {
  serce: { k: 1, skin: 0xf6f3ff, bands: BANDS, nose: 0xff4b6e, trim: 0xffd23f, cap: { w: 1.1, cabin: 3.6, tip: 6.6, pw: 1.75, win: 1, fins: 0, fin: 0 } },
  atmaca: { k: 1.22, skin: 0xe6f1ff, bands: [0x2f7bff, 0x5fe0ff], nose: 0x2f7bff, trim: 0xf6f3ff, cap: { w: 1.04, cabin: 4, tip: 9, pw: 1.5, win: 1.1, fins: 4, fin: 1.6 } },
  kartal: { k: 1.48, skin: 0x39345c, bands: [0xffc23a, 0xff8a3d], nose: 0xffc23a, trim: 0xff8a3d, cap: { w: 1.22, cabin: 5, tip: 8, pw: 2.1, win: 1.35, fins: 3, fin: 2 } }
};
const BLOOK = {
  temel: { skin: 0xf6f3ff, band: 0xff4b6e },
  celik: { skin: 0xa9b6cf, band: 0x2f7bff },
  titan: { skin: 0x45406b, band: 0xffc23a }
};
// mağazadan alınan boyalar bütün roketlere uygulanır, yalnızca görünümü değiştirir
const PAINTL = {
  altin: { skin: 0xffc93c, bands: [0xfff3cf, 0x9a6200], nose: 0xfff3cf, trim: 0x9a6200 }, neon: { skin: 0x211a4a, bands: [0xff3ea5, 0x3ef0ff], nose: 0xff3ea5, trim: 0x3ef0ff }, karbon: { skin: 0x2b2f3c, bands: [0xe9edf8, 0xff5a3c], nose: 0x171a22, trim: 0xff5a3c }
};
const look = k => ({ ...RLOOK[k], ...(PAINTL[G && G.sel.paint] || {}) });
let RST = [], RY = [], TOPY = 0, nose = null;
const rFlame = flameMesh(1.5);
const rTrail = trailMesh(1.5);
// gövdeyi kurar; motor seviyesi memeyi, kargo seviyesi burnu büyütür
function setRocket(kind = 'serce', boosterKind = 'temel', up = {}) {
  for (const s of nose ? [...RST, nose] : []) s.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  while (rocket.children.length) rocket.remove(rocket.children[0]);
  const L = look(kind), B = BLOOK[boosterKind], bell = .85 + .09 * (up.motor || 0), fr = 1.72 * L.k * (1 + .07 * (up.cargo || 0));
  RST = [stageMesh(30, 1.85 * L.k, B.band, true, bell, B.skin)]; RY = [];
  for (let i = 1; i < C.N; i++) RST.push(moduleMesh(L.bands[(i - 1) % L.bands.length], 1.72 * L.k, L.skin));
  for (let k = 0; k < 4; k++) { const f = mesh(new THREE.BoxGeometry(2.2, 2.6, .35), 0x6b6680), h = new THREE.Group(); h.rotation.y = k * Math.PI / 2; f.position.set(0, 27.6, 1.85 * L.k + .25); h.add(f); RST[0].add(h); }   // katlı ızgara kanatlar
  for (const s of RST) bake(s);                        // parçaları birleştir: telefonda daha az çizim
  let y = 0; for (const s of RST) { s.position.y = y; RY.push(y); y += s.userData.h; rocket.add(s); }
  nose = noseMesh(fr, L); nose.position.y = y; rocket.add(nose, rFlame, rTrail);
  TOPY = y + nose.userData.h; rFlame.scale.setScalar(1); setBooster(boosterKind, up);
}
// kapsül: motorlu servis bölümü, camlı kabin ve sivrilen burun. Son ayırmadan sonra tek başına uçar.
function noseMesh(r, L) {
  const g = new THREE.Group(), N = L.cap, R1 = r * N.w, yB = NZH, yC = yB + 1.9, yN = yC + N.cabin, top = yN + N.tip, dark = 0x3a3552, metal = 0xb9b4cf;
  const at = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); return o; };
  const lathe = (pts, col) => { const m = mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 28), col); g.add(m); return m; };
  const ring = (rad, y, w, col) => { const t = mesh(new THREE.TorusGeometry(rad, w, 8, 28), col, false); t.rotation.x = Math.PI / 2; return at(t, 0, y, 0); };
  at(mesh(new THREE.CylinderGeometry(r * .3, r * .6, NZH, 14), 0x4a4658), 0, NZH / 2, 0);
  // servis bölümü: koyu ısı kalkanı, gövde, dört yön iticisi
  lathe([[0, yB], [r * .9, yB], [r, yB + .25], [r, yB + 1.3], [R1, yC]], L.skin); ring(r * 1.01, yB + .28, .16, dark);
  for (let k = 0; k < 4; k++) { const h = new THREE.Group(); h.rotation.y = k * Math.PI / 2 + Math.PI / 4; const b = mesh(new THREE.BoxGeometry(.5, .8, .7), dark); b.position.set(r * 1.06, yB + .95, 0); h.add(b); for (const s of [-1, 1]) { const n = mesh(new THREE.CylinderGeometry(.1, .2, .3, 8), metal, false); n.position.set(r * 1.06, yB + .95 + s * .5, 0); if (s < 0) n.rotation.x = 0; else n.rotation.x = Math.PI; h.add(n); } g.add(h); }
  // kabin
  lathe([[R1, yC], [R1 * 1.02, yC + N.cabin * .5], [R1, yN]], L.skin); ring(R1 * 1.01, yC, .15, L.nose); ring(R1 * 1.01, yN, .2, L.trim);
  // burun: yuvarlak omuzlu sivri kavis, iki renkli
  const og = u => R1 * Math.pow(Math.max(0, 1 - Math.pow(u, N.pw)), .8), cut = .74, seg = (a, b) => Array.from({ length: 13 }, (_, i) => { const u = a + (b - a) * i / 12; return [Math.max(.02, og(u)), yN + u * N.tip]; });
  lathe(seg(0, cut), L.nose); lathe(seg(cut, .985), L.trim); ring(og(cut) * 1.02, yN + cut * N.tip, .1, dark);
  at(mesh(new THREE.CylinderGeometry(.07, .12, 1.7, 8), metal), 0, top + .55, 0); const lamp = at(new THREE.Mesh(new THREE.SphereGeometry(.24, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff5a4a })), 0, top + 1.45, 0);
  // büyük ön cam ve yan lombozlar
  const yW = yC + N.cabin * .52, port = (a, s) => {
    const h = new THREE.Group(); h.rotation.y = a; h.position.y = yW;
    const rim = mesh(new THREE.TorusGeometry(s, s * .2, 10, 24), metal, false); rim.position.z = R1 * 1.01; h.add(rim);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(s, 20, 10, 0, 6.284, 0, 1.571), glassMat); gl.rotation.x = Math.PI / 2; gl.scale.y = .42; gl.position.z = R1 * .99; h.add(gl);
    const shine = new THREE.Mesh(new THREE.CircleGeometry(s * .2, 12), new THREE.MeshBasicMaterial({ color: 0xffffff })); shine.position.set(-s * .34, s * .36, R1 * .99 + s * .42); shine.scale.y = .7; h.add(shine); g.add(h);
  };
  port(.42, N.win); port(.42 - Math.PI / 2, N.win * .55); port(.42 + Math.PI / 2, N.win * .55);
  // panel birleşimleri ve sınıfa özgü parçalar
  for (const a of [1.3, -.45, 2.9]) { const p = mesh(new THREE.BoxGeometry(.09, N.cabin * .9, .09), dark, false); at(p, Math.sin(a) * R1 * 1.02, yC + N.cabin / 2, Math.cos(a) * R1 * 1.02); }
  for (let k = 0; k < N.fins; k++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(N.fin, -.5); s.lineTo(N.fin, .5); s.lineTo(0, N.fin * 1.5); s.closePath(); const f = mesh(new THREE.ExtrudeGeometry(s, { depth: .24, bevelEnabled: false }), L.nose), h = new THREE.Group(); f.position.set(R1 * .96, yC + .2, -.12); h.add(f); h.rotation.y = .42 + Math.PI / N.fins + k * Math.PI * 2 / N.fins; g.add(h); }
  g.userData = { h: top, lamp }; bake(g); return g;
}

const booster = new THREE.Group(); scene.add(booster);
let bBody = null;
function setBooster(kind, up = {}) {
  if (bBody) booster.remove(bBody);
  const B = BLOOK[kind]; bBody = stageMesh(38, 1.85, B.band, true, .85 + .09 * (up.motor || 0), B.skin); bBody.rotation.y = Math.PI / 4; booster.add(bBody);   // kuyruk kanatları ayakların arasına gelsin
}
const legs = [];
for (let k = 0; k < 4; k++) {
  const piv = new THREE.Group(); piv.position.y = 9; piv.rotation.y = k * Math.PI / 2 + Math.PI / 4;
  const arm = new THREE.Group(); arm.position.x = 1.85; piv.add(arm);
  const leg = mesh(new THREE.BoxGeometry(.7, 12, 1), 0x34304a); leg.position.y = -6; arm.add(leg);
  booster.add(piv); legs.push(arm);
}
const gfins = [];
for (let k = 0; k < 4; k++) { const f = mesh(new THREE.BoxGeometry(2.6, 2.6, .4), 0x6b6680); const h = new THREE.Group(); h.rotation.y = k * Math.PI / 2; f.position.set(0, 36, 2.6); h.add(f); booster.add(h); gfins.push(f); }
const bFlame = flameMesh(1.3); booster.add(bFlame);
const bGlow = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0, depthWrite: false })); bGlow.scale.set(1, .6, 1); booster.add(bGlow);
booster.visible = false;
const UP = new THREE.Vector3(0, 1, 0), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpV3 = new THREE.Vector3();

// düşeceği yer halkası
const ringM = new THREE.Mesh(new THREE.RingGeometry(7, 11, 32), new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: .85, depthWrite: false }));
ringM.rotation.x = -Math.PI / 2; ringM.position.y = 1.6; ringM.visible = false; scene.add(ringM);
const ringDot = new THREE.Mesh(new THREE.CircleGeometry(2.4, 16), ringM.material); ringDot.rotation.x = -Math.PI / 2; ringDot.position.y = 1.7; scene.add(ringDot); ringDot.visible = false;

// duman ve parça havuzları
const puffGeo = new THREE.IcosahedronGeometry(1, 0), puffs = [];
for (let i = 0; i < 170; i++) { const m = new THREE.Mesh(puffGeo, new THREE.MeshToonMaterial({ color: 0xffffff, map: tex, gradientMap: grad, transparent: true, opacity: 0 })); m.visible = false; scene.add(m); puffs.push({ m, life: 0, max: 1, s: 1, v: new THREE.Vector3() }); }
let pi = 0;
// rel: roketle birlikte yükselen duman; ayrılma efektleri kadrajda kalsın diye
function puff(pos, vel, s, col = 0xffffff, rel = false) { const p = puffs[pi = (pi + 1) % puffs.length]; p.m.material.color.setHex(col); p.rel = rel; p.life = p.max = rel ? R(.5, 1.1) : R(1.1, 2.2); p.s = s; p.m.position.copy(pos); p.v.copy(vel); p.m.visible = true; p.m.rotation.set(R(0, 3), R(0, 3), 0); }
const confGeo = new THREE.PlaneGeometry(1, .7), conf = [];
const CCOL = [0xf6f3ff, 0xff4b6e, 0xff8a3d, 0xffd23f, 0x5fe0ff, 0x4a4658];
for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(confGeo, new THREE.MeshBasicMaterial({ color: CCOL[i % CCOL.length], side: THREE.DoubleSide })); m.visible = false; scene.add(m); conf.push({ m, life: 0, v: new THREE.Vector3(), w: new THREE.Vector3(), floor: -1e9 }); }
function burst(pos, n, sc, floor = -1e9, dust = 0xffffff) {
  let k = 0;
  for (const c of conf) { if (c.life > 0) continue; c.rel = false; c.life = R(2, 4); c.m.visible = true; c.m.position.copy(pos); c.m.scale.setScalar(sc * R(.6, 1.6)); c.v.set(R(-1, 1), R(-.3, 1.2), R(-1, 1)).multiplyScalar(sc * 9); c.w.set(R(-6, 6), R(-6, 6), R(-6, 6)); c.floor = floor; if (++k >= n) break; }
  if (dust !== null) for (let i = 0; i < 14; i++) puff(pos, tmpV.set(R(-1, 1), R(-.5, 1), R(-1, 1)).multiplyScalar(sc * 3), sc * 2.5, dust);
}
// ---------- kademe ayrılması ----------
// Biten kademe rokete göre izlenir: cıvatalar patlar, gaz iticileri iter, üst motorun alevi savurur, kademe takla atarak düşer.
const drops = [], SEP = { push: 8, grav: 9, blast: 15, vz: -13, life: 6 };
const flash = new THREE.Mesh(new THREE.RingGeometry(.72, 1, 32), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false }));
flash.rotation.x = -Math.PI / 2; flash.visible = false; scene.add(flash); let flashT = 9, flashY = 0;
function dropStage(i, ry) {
  const g = RST[i].clone(), h = RST[i].userData.h, r = i ? 1.72 : 1.85, side = i % 2 ? 1 : -1;
  // dönüş merkezi gövdenin ortası olsun
  const piv = new THREE.Group(); g.visible = true; g.position.set(0, -h / 2, 0); piv.add(g); scene.add(piv);
  drops.push({ g: piv, i, h, r, t: 0, lit: false, x: 0, y: RY[i] + h / 2, z: 0, vx: side * R(2.2, 3.2), vy: -SEP.push, w: side * (i ? R(.9, 1.5) : .5), wx: i ? R(-.5, .5) : -.25, side });
  piv.position.set(0, ry + RY[i] + h / 2, 0);
  flashT = 0; flashY = RY[i] + h + NZH;
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; puff(tmpV.set(Math.cos(a) * r, ry + flashY, Math.sin(a) * r), tmpV2.set(Math.cos(a) * R(16, 26), R(-5, 2), Math.sin(a) * R(16, 26)), R(.7, 1.2), 0xffffff, true); }
  let n = 0; for (const c of conf) { if (c.life > 0) continue; const a = R(0, 6.283); c.rel = true; c.life = R(.8, 1.5); c.m.visible = true; c.m.position.set(Math.cos(a) * r, ry + flashY, Math.sin(a) * r); c.m.scale.setScalar(R(.3, .6)); c.v.set(Math.cos(a) * R(8, 20), R(-6, 6), Math.sin(a) * R(8, 20)); c.w.set(R(-9, 9), R(-9, 9), 0); c.floor = -1e9; if (++n >= 12) break; }
}
function igniteOver() { const d = drops[drops.length - 1]; if (d && !d.lit) { d.lit = true; d.litT = 0; } }
function updateDrops(dt, ry) {
  flashT += dt; const fu = flashT / .32; flash.visible = fu < 1; if (fu < 1) { flash.position.y = ry + flashY; flash.scale.setScalar(2 + 11 * fu); flash.material.opacity = 1 - fu; }
  for (const d of drops) {
    d.t += dt; let a = d.t > .25 ? SEP.grav : 0;
    if (d.lit) { d.litT += dt; if (d.litT < .7) a += SEP.blast * (1 - d.litT / .7); }
    d.vy -= a * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += SEP.vz * dt * clamp((d.t - .4) / .8);
    const sp = clamp((d.t - .3) / 1.1); d.g.rotation.z += d.w * sp * dt; d.g.rotation.x += d.wx * sp * dt; d.g.position.set(d.x, ry + d.y, d.z);
    const topAt = k => tmpV.set(0, d.h / 2 * k, 0).applyEuler(d.g.rotation).add(d.g.position);
    // ayrılma gaz iticileri
    if (d.t < .55) for (const s of [-1, 1]) puff(topAt(.8).add(tmpV3.set(s * d.r, 0, .6)), tmpV2.set(s * 20, 7, 3), .55, 0xffffff, true);
    // üst motorun alevi kademenin tepesine çarpıp yanlara dağılır
    if (d.lit && d.litT < .45) { const q = R(0, 6.283); puff(topAt(1), tmpV2.set(Math.cos(q) * 26, -4, Math.sin(q) * 26), 1.1, d.litT < .18 ? 0xffc36a : 0xf3ecdf, true); }
    // boşalan motordan ince duman izi
    if (d.t > .5 && d.t < 3.6 && Math.random() < .55) puff(topAt(-1), tmpV2.set(R(-1.5, 1.5), 7, R(-1.5, 1.5)), d.i ? .7 : 1.15, 0xd9d3e6, true);
    if (ry + d.y < d.h * .4 && !d.end) { d.end = true; burst(tmpV.set(d.x, 4, d.z), 24, 1.1, .5, WORLDS[world].dust); }
    if (d.end || d.t > SEP.life) { scene.remove(d.g); d.end = true; }
  }
  for (let i = drops.length - 1; i >= 0; i--) if (drops[i].end) drops.splice(i, 1);
}
