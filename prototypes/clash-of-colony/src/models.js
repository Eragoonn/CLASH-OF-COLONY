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
function stageMesh(h, r, band, fins, bell = .85, skin = 0xf6f3ff) {
  const g = new THREE.Group();
  const nozzle = mesh(new THREE.CylinderGeometry(r * .45, r * bell, 2.2, 10), 0x4a4658); nozzle.position.y = 1.1; g.add(nozzle);
  const body = mesh(new THREE.CylinderGeometry(r, r, h, 10), skin); body.position.y = 2.2 + h / 2; g.add(body);
  const b = mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, Math.max(1.2, h * .1), 10), band); b.position.y = 2.2 + h * .84; g.add(b);
  if (fins) for (let k = 0; k < 4; k++) {
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(4.2, 0); s.lineTo(0, 9); s.closePath();
    const f = mesh(new THREE.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }), band); f.position.set(r * .9, 2.4, -.17);
    const hold = new THREE.Group(); hold.add(f); hold.rotation.y = k * Math.PI / 2 + Math.PI / 4; g.add(hold);
  }
  g.userData.h = h + 2.2;
  return g;
}
// modül: kısa, iki renk bantlı, küçük motorlu
function moduleMesh(band, r = 1.72, skin = 0xf6f3ff) {
  const g = new THREE.Group(), h = 5.6;
  const nz = mesh(new THREE.CylinderGeometry(r * .4, r * .62, 1.4, 10), 0x4a4658); nz.position.y = .7; g.add(nz);
  const body = mesh(new THREE.CylinderGeometry(r, r, h, 10), skin); body.position.y = 1.4 + h / 2; g.add(body);
  for (const y of [1.4 + .5, 1.4 + h - .5]) { const b = mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, .8, 10), band); b.position.y = y; g.add(b); }
  const win = mesh(new THREE.BoxGeometry(.9, .9, .3), 0x2b2350, false); win.position.set(0, 1.4 + h / 2, r); g.add(win);
  g.userData.h = h + 1.4;
  return g;
}
const rocket = new THREE.Group(); scene.add(rocket);
const BANDS = [0xff4b6e, 0x5fe0ff, 0xffd23f, 0x8a6bff, 0x4ee07a, 0xff8a3d];
// her roket sınıfının kendi boyası ve gövde kalınlığı
const RLOOK = {
  serce: { k: 1, skin: 0xf6f3ff, bands: BANDS, nose: 0xff4b6e },
  atmaca: { k: 1.22, skin: 0xe6f1ff, bands: [0x2f7bff, 0x5fe0ff], nose: 0x2f7bff },
  kartal: { k: 1.48, skin: 0x39345c, bands: [0xffc23a, 0xff8a3d], nose: 0xffc23a }
};
const BLOOK = {
  temel: { skin: 0xf6f3ff, band: 0xff4b6e },
  celik: { skin: 0xa9b6cf, band: 0x2f7bff },
  titan: { skin: 0x45406b, band: 0xffc23a }
};
let RST = [], RY = [], TOPY = 0, nose = null;
const rFlame = flameMesh(1.5);
const rTrail = trailMesh(1.5);
// gövdeyi kurar; motor seviyesi memeyi, kargo seviyesi burnu büyütür
function setRocket(kind = 'serce', boosterKind = 'temel', up = {}) {
  while (rocket.children.length) rocket.remove(rocket.children[0]);
  const L = RLOOK[kind], B = BLOOK[boosterKind], bell = .85 + .09 * (up.motor || 0), fr = 1.72 * L.k * (1 + .07 * (up.cargo || 0));
  RST = [stageMesh(30, 1.85 * L.k, B.band, true, bell, B.skin)]; RY = [];
  for (let i = 1; i < C.N; i++) RST.push(moduleMesh(L.bands[(i - 1) % L.bands.length], 1.72 * L.k, L.skin));
  let y = 0; for (const s of RST) { s.position.y = y; RY.push(y); y += s.userData.h; rocket.add(s); }
  nose = noseMesh(fr, L); nose.position.y = y; rocket.add(nose, rFlame, rTrail);
  TOPY = y + 8; rFlame.scale.setScalar(1); setBooster(boosterKind, up);
}
function noseMesh(r, L) {
  const g = new THREE.Group();
  const c = mesh(new THREE.CylinderGeometry(r, 1.72 * L.k, 1.6, 12), L.skin); c.position.y = .8; g.add(c);
  const n = mesh(new THREE.ConeGeometry(r, 7, 12), L.nose); n.position.y = 1.6 + 3.5; g.add(n);
  const w = mesh(new THREE.CylinderGeometry(.72, .72, .3, 12), 0xbfe3f2, false); w.rotation.x = Math.PI / 2 - .2; w.position.set(0, 3, r * .82); g.add(w);
  return g;
}

const booster = new THREE.Group(); scene.add(booster);
let bBody = null;
function setBooster(kind, up = {}) {
  if (bBody) booster.remove(bBody);
  const B = BLOOK[kind]; bBody = stageMesh(38, 1.85, B.band, false, .85 + .09 * (up.motor || 0), B.skin); booster.add(bBody);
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
for (let i = 0; i < 120; i++) { const m = new THREE.Mesh(puffGeo, new THREE.MeshToonMaterial({ color: 0xffffff, map: tex, gradientMap: grad, transparent: true, opacity: 0 })); m.visible = false; scene.add(m); puffs.push({ m, life: 0, max: 1, s: 1, v: new THREE.Vector3() }); }
let pi = 0;
function puff(pos, vel, s, col = 0xffffff) { const p = puffs[pi = (pi + 1) % puffs.length]; p.m.material.color.setHex(col); p.life = p.max = R(1.1, 2.2); p.s = s; p.m.position.copy(pos); p.v.copy(vel); p.m.visible = true; p.m.rotation.set(R(0, 3), R(0, 3), 0); }
const confGeo = new THREE.PlaneGeometry(1, .7), conf = [];
const CCOL = [0xf6f3ff, 0xff4b6e, 0xff8a3d, 0xffd23f, 0x5fe0ff, 0x4a4658];
for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(confGeo, new THREE.MeshBasicMaterial({ color: CCOL[i % CCOL.length], side: THREE.DoubleSide })); m.visible = false; scene.add(m); conf.push({ m, life: 0, v: new THREE.Vector3(), w: new THREE.Vector3(), floor: -1e9 }); }
function burst(pos, n, sc, floor = -1e9, dust = 0xffffff) {
  let k = 0;
  for (const c of conf) { if (c.life > 0) continue; c.life = R(2, 4); c.m.visible = true; c.m.position.copy(pos); c.m.scale.setScalar(sc * R(.6, 1.6)); c.v.set(R(-1, 1), R(-.3, 1.2), R(-1, 1)).multiplyScalar(sc * 9); c.w.set(R(-6, 6), R(-6, 6), R(-6, 6)); c.floor = floor; if (++k >= n) break; }
  for (let i = 0; i < 14; i++) puff(pos, tmpV.set(R(-1, 1), R(-.5, 1), R(-1, 1)).multiplyScalar(sc * 3), sc * 2.5, dust);
}
const drops = [];
function dropStage(i, y) { const g = RST[i].clone(); g.position.set(0, y + RY[i], 0); scene.add(g); drops.push({ g, v: -14, vx: R(-4, 4), w: R(-1.2, 1.2), life: 4 }); }
