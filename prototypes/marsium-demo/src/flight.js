// PROTOTYPE - NOT FOR PRODUCTION
// ---------- uçuş: Kademe Kaptanı v3'ün kalkış ve itici iniş ekranı ----------
let lastPr = null, camYaw = 0, camPitch = .25, dragT = 99, shake = 0;
const drag = { id: null, x: 0, y: 0 }, camCM = new THREE.Vector3();
let S = null, view = 'rocket', overT = 0, swapT = 0, predT = 0, hudT = 0, ringT = 0;
let MS = null, world = 'earth';                       // MS: bu seferin yükü ve roketi, world: kalkış yeri
let prevRy = 0, camLow = 0, camLift = 0, sepMsg = 0; // roket kamerası, düşen kademeyi de kadraja alır
const inp = { tap: false, tilt: { x: 0, z: 0 } };
const keys = new Set();

function newFlight(m) {
  MS = m; world = m.dir === 'supply' ? 'earth' : G.side; m.dest = m.dir === 'supply' ? G.side : m.dir === 'ally' ? 'ally' : 'earth';
  Object.assign(C, { N: m.n, MOT: m.mot, ACCM: m.th, ZW: m.zw, FUELM: m.fuel, HKM: m.heat, VS: VS0.map(v => v * m.legs), HS: HS0 * m.legs, TIP: TIP0 * m.legs }); Object.assign(C.LAND_COIN, LC0);
  setRocket(m.rocket, m.booster, m.n); rocket.rotation.set(0, 0, 0); man.on = man.used = false; hands(0, 0, false);
  const P0 = planets[0], pc = { earth: [0x3f8fe0, 0x63c06a], moon: [0xc9cfe6, 0x7d86a8], mars: [0xff6a3d, 0xb8402a], ally: [0xe9edf8, 0x4ee07a] }[m.dest];
  P0.body.material.color.setHex(pc[0]); P0.band.material.color.setHex(pc[1]); P0.glow.material.color.setHex(pc[0]);
  S = Logic.create(); view = 'rocket'; overT = 0; swapT = 0; ringT = 0; shake = 0; boosterDead = false;
  for (const s of RST) s.visible = true;
  rocket.visible = true; rocket.position.set(0, 0, 0); booster.visible = false; clearFx();
  $('pops').innerHTML = ''; $('pip').hidden = true; $('mid').hidden = false;
  $('tapS').innerHTML = `Dokun, başla<small>${G.st.flights <= 1 ? 'Halka boşalırken en sondaki parlak dilimde dokun' : `${placeTo(m.dest)} ${cargoText(m)}`}</small>`;
  camCM.ok = false; camYaw = 0; camPitch = .25; drag.id = null; dragT = 99; inp.tap = false;
}
// ---------- elle iniş: iniş yardımı kapalıyken sol parmak gövdeyi eğer, sağ parmak motoru yakar ----------
const LC0 = { ...C.LAND_COIN }, VS0 = C.VS.slice(), HS0 = C.HS, TIP0 = C.TIP, man = { x: 0, y: 0, eng: false, on: false, used: false, t: 0 };
function hands(x, y, eng) { man.x = x; man.y = y; man.eng = eng; const k = $('joy').firstElementChild; k.style.left = 35 + x * 42 + 'px'; k.style.top = 35 + y * 42 + 'px'; $('eng').classList.toggle('on', eng); }
{
  const j = $('joy'), e = $('eng'); let jid = null, eid = null;
  const mv = ev => { const p = loc(ev); let x = (p.x - j.offsetLeft - 64) / 64, y = (p.y - j.offsetTop - 64) / 64; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } hands(x, y, man.eng); };
  j.addEventListener('pointerdown', ev => { ev.preventDefault(); jid = ev.pointerId; j.setPointerCapture(jid); mv(ev); }); j.addEventListener('pointermove', ev => { if (ev.pointerId === jid) mv(ev); });
  const jup = ev => { if (ev.pointerId === jid) { jid = null; hands(0, 0, man.eng); } }; j.addEventListener('pointerup', jup); j.addEventListener('pointercancel', jup);
  e.addEventListener('pointerdown', ev => { ev.preventDefault(); eid = ev.pointerId; e.setPointerCapture(eid); hands(man.x, man.y, true); });
  const eup = ev => { if (ev.pointerId === eid) { eid = null; hands(man.x, man.y, false); } }; e.addEventListener('pointerup', eup); e.addEventListener('pointercancel', eup);
  for (const q of [j, e]) q.addEventListener('contextmenu', ev => ev.preventDefault());
}
function setAssist(v) {
  G.assist = v; save(); Snd.play('ui'); if (mode !== 'flight' || !S) return; const b = S.bst;
  if (v && b.ph === 'man') { if (b.p.y > C.LB_Z[3] * Logic.idealIgn(b) * 1.35) b.ph = 'glide'; else { b.ph = 'burn'; b.lbFull = true; } man.on = false; hands(0, 0, false); Object.assign(C.LAND_COIN, LC0); }
  else if (!v && b.ph === 'lb') { b.ring = null; b.ph = 'glide'; }
}
$('asst').addEventListener('click', () => setAssist(!G.assist));
function stepManual(dt) {
  const b = S.bst; if (b.done) man.on = false;
  if (!G.assist && b.on && b.ph === 'glide') { b.ph = 'man'; b.ring = null; man.on = man.used = true; man.t = 0; view = 'booster'; for (const k in LC0) if (Number.isFinite(LC0[k])) C.LAND_COIN[k] = LC0[k] * Eco.T.MANUAL; pop('Kumanda sende: piste eğil, motorla yavaşla', '#5fe0ff'); }
  if (b.ph !== 'man') return; man.t += dt; const k = readTilt(), j = k ? { x: k.x * 2, z: k.z * 2 } : camRel({ x: man.x, z: man.y }); b.man = { x: j.x, z: j.z, on: man.eng };
}
function clearFx() {
  for (const d of drops) scene.remove(d.g); drops.length = 0; flash.visible = false; flashT = 9; prevRy = 0; camLow = 0; camLift = 0; sepMsg = 0;
  for (const c of conf) { c.life = 0; c.m.visible = false; }
  for (const p of puffs) { p.life = 0; p.m.visible = false; }
}
const placeTo = d => d === 'earth' ? "Liman'a" : d === 'ally' ? 'İstasyona' : Eco.SIDES[d].to;
const placeName = d => d === 'earth' ? 'Liman' : d === 'ally' ? 'İstasyon' : Eco.SIDES[d].name;
const oreName = () => Eco.SIDES[G.side].ore;
function cargoText(m) { return m.dir === 'mine' ? `${fmt(m.ore)} ${oreName()}` : [m.kol && `${m.kol} kolonist`, m.mal && `${m.mal} malzeme`].filter(Boolean).join(' ve '); }

// ---------- giriş ----------
function tap() {
  if (mode !== 'flight' || !S || !$('ov').hidden || holdT > 0) return false;
  if (S.phase === 'ready' || Logic.activeRing(S)) { inp.tap = true; return true; }
  return false;
}
function swap() { if (!S || !S.bst.on) return; view = view === 'rocket' ? 'booster' : 'rocket'; swapT = -3; }
$('pip').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); swap(); });
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); Snd.wake();
  if (mode !== 'flight') return scenePress(e);
  if (tap()) return;                         // halka varken dokunuş halkaya gider
  if (view === 'booster' && S && S.bst.on) { const p = loc(e); drag.id = e.pointerId; drag.x = p.x; drag.y = p.y; try { cv.setPointerCapture(e.pointerId); } catch (_) {} }
});
cv.addEventListener('pointermove', e => {
  if (mode !== 'flight') return sceneDrag(e);
  if (drag.id !== e.pointerId) return;
  const p = loc(e), dx = p.x - drag.x, dy = p.y - drag.y; drag.x = p.x; drag.y = p.y;
  camYaw -= dx * .009; camPitch = clamp(camPitch + dy * .006, -.15, 1.35); dragT = 0;
});
const dragEnd = e => { sceneRelease(e); if (drag.id === e.pointerId) drag.id = null; };
cv.addEventListener('pointerup', dragEnd); cv.addEventListener('pointercancel', dragEnd);
function lookAtPad() { if (!S || !S.bst.on) return; const b = S.bst; camYaw = Math.atan2(b.p.x - C.PAD.x, b.p.z - C.PAD.z); camPitch = .35; dragT = 99; }
$('bLook').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); lookAtPad(); });
for (const el of [$('pip'), cv]) el.addEventListener('contextmenu', e => e.preventDefault());
const TK = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input')) return;
  if (mode === 'raid' && $('ov').hidden && e.code === 'Space') { e.preventDefault(); if (!e.repeat) raidTap(); return; }
  if (mode !== 'flight' || !$('ov').hidden) { if (e.code === 'Escape') closeSheet(); return; }
  if (TK.includes(e.code)) { e.preventDefault(); keys.add(e.code); return; }
  if (man.on && e.code === 'Space') { e.preventDefault(); hands(man.x, man.y, true); return; }
  if (e.repeat) return;
  if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); tap(); }
  else if (e.code === 'KeyC' || e.code === 'Tab') { e.preventDefault(); swap(); }
});
addEventListener('keyup', e => { keys.delete(e.code); if (man.on && e.code === 'Space') hands(man.x, man.y, false); });
addEventListener('blur', () => { keys.clear(); hands(0, 0, false); });
function camRel(t) { const c = Math.cos(camYaw), s = Math.sin(camYaw); return { x: c * t.x + s * t.z, z: -s * t.x + c * t.z }; }
function readTilt() {
  const k = c => keys.has(c) ? 1 : 0;
  const x = k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft'), z = k('KeyS') + k('ArrowDown') - k('KeyW') - k('ArrowUp');
  const m = Math.hypot(x, z); if (!m) return null;
  return camRel({ x: x / m * .5, z: z / m * .5 });
}
// ---------- olaylar ----------
// patlama: gövde boyunca (y0..y1) sıralanan sarı, turuncu ve kırmızı ateş topları, içinden saçılan parçalar
const FIRE = [0xffd23f, 0xff8a3d, 0xff4b2e];
function fireball(x, y0, y1, z, sc, floor) {
  for (let i = 0; i < 54; i++) {
    tmpV.set(x + R(-2, 2) * sc, R(y0, y1), z + R(-2, 2) * sc);
    puff(tmpV, tmpV2.set(R(-1, 1), R(-.6, 1), R(-1, 1)).multiplyScalar(sc * R(3, 9)), sc * R(.9, 2.2), FIRE[i % 3]);
  }
  for (let i = 0; i < 7; i++) burst(new THREE.Vector3(x, y0 + (y1 - y0) * i / 6, z), 10, sc, floor, null);
}
const GTXT = { perfect: ['MÜKEMMEL', '#c6ff4a'], great: ['HARİKA', '#5fe07a'], good: ['İYİ', '#ffd23f'], late: ['KAÇTI', '#ff6b5e'], early: ['KÖTÜ', '#ff8a7a'] };
const RCAP = { bb: 'Sonda kes', en: 'Sonda kes', lb: 'Sonda ateşle' };
const LTXT = { kusursuz: 'Tam merkeze iniş', yumusak: 'Pistin içine iniş', kenar: 'Pistin kenarına iniş', sert: 'Sert ama sağlam iniş', disari: 'Sağlam indi ama pistin dışına', kirildi: 'Çok hızlı çarptı, kırıldı', devrildi: 'Eğik ya da kayarak indi, devrildi', kacti: 'Halka kaçtı, itici patladı', yandi: 'Atmosferde çok hızlıydı, ısınıp yandı' };
function pop(t, c = '#f4f1ff') { const d = document.createElement('div'); d.className = 'pop'; d.textContent = t; d.style.color = c; const box = $('pops'); while (box.children.length > 1) box.firstChild.remove(); box.appendChild(d); setTimeout(() => d.remove(), 2300); }
function reanim(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
const ringEl = $('ring');
let landCoin = 0;
let boostT = 0;                               // iyi ayırmadan sonra alevin büyüdüğü süre
const BOOST = { perfect: 1.1, great: .6, good: .25 };
function ringHitFx(q, coin, combo, dv, miss) {
  const [t, c] = GTXT[q];
  const g = $('grade'); g.textContent = t; g.style.color = c;
  if (dv !== undefined) { const d = document.createElement('small'); d.textContent = dv > 0 ? `+${dv.toFixed(1).replace('.', ',')} km/s` : 'yalpalıyor'; g.appendChild(d); boostT = BOOST[q] || 0; }
  if (miss !== undefined && q !== 'late') { const d = document.createElement('small'); d.textContent = miss ? `hedef ${Math.round(miss)} m kaydı` : 'tam hedefte'; g.appendChild(d); } reanim(g, 'on');
  const cp = $('cpop'); if (coin) { cp.innerHTML = `+${fmt(coin)} <span class="coin s"></span>`; reanim(cp, 'on'); }
  const cb = $('combo'); cb.hidden = combo < 2; cb.textContent = `Seri x${combo}`;
  ringEl.style.setProperty('--gc', c); const ok = q !== 'late' && q !== 'early'; ringEl.classList.toggle('flash', ok); ringEl.classList.toggle('miss', !ok);
  ringT = .55;
}
function rocketY() { return S ? S.asc.A * VIS : 0; }
function handle() {
  for (const e of S.ev) {
    if (e.t === 'go') { $('mid').hidden = true; shake = 1; Snd.play('go'); }
    if (e.t === 'hit') { ringHitFx(e.q, e.coin, e.combo, e.dv, e.miss); Snd.hit(e.q, e.combo); shake = Math.max(shake, e.ring === 'asc' ? ({ perfect: .75, great: .5, good: .35 }[e.q] || .9) : .2); }
    if (e.t === 'sep') {
      RST[e.i].visible = false; dropStage(e.i, rocketY()); Snd.play('sep');
      if (e.i === 0) { $('pip').hidden = false; reanim($('pip'), 'blink'); sepMsg = 1.5; }
    }
    if (e.t === 'boom') { rocket.visible = false; shake = 1.4; Snd.boom(1); view = 'rocket'; swapT = 1 - C.BOOM_HOLD; fireball(0, rocketY() + RY[S.asc.i], rocketY() + TOPY, 0, 1.7); pop('Halka bitti, roket patladı', '#ff6b5e'); ringEl.classList.add('miss'); ringT = .6; }
    if (e.t === 'ign') { shake = .35; igniteOver(); }
    if (e.t === 'orbit') { pop(e.ok ? `${placeName(MS.dest)} rotasındayız!` : 'Hız yetmedi, yük geri düştü', e.ok ? '#4ee07a' : '#ff8a3d'); Snd.play(e.ok ? 'win' : 'bad'); }
    if (e.t === 'ring' && e.kind !== 'lb') pop(e.kind === 'bb' ? 'Geri dönüş: halkanın sonunda motoru kes' : 'Giriş: yavaşla, halkanın sonunda kes', '#5fe0ff');
    if (e.t === 'ring' && e.kind === 'lb') pop('İniş: halkanın sonunda motoru ateşle', '#5fe0ff');
    if (e.t === 'landcoin') { landCoin = e.coin; const cp = $('cpop'); cp.innerHTML = `+${fmt(e.coin)} <span class="coin s"></span>`; }
    if (e.t === 'land') {
      const b = S.bst, ok = b.pts > 0;
      pop(LTXT[e.r] + (ok ? ` (${fmt(Math.round(b.touch.r))} m)` : ''), !ok ? '#ff4b4b' : e.r === 'kenar' || e.r === 'disari' ? '#ffd23f' : '#4ee07a');
      if (ok) { pop(`İniş +${fmt(landCoin)} coin`, '#ffd23f'); Snd.play('land'); }
      if (!ok) { booster.visible = false; Snd.boom(.8); fireball(b.p.x, Math.max(4, b.p.y), Math.max(8, b.p.y + 30), b.p.z, 1.5, .5); }
    }
  }
}

// ---------- güncelleme ----------
let boosterDead = false, rocksOn = false;
function updateFx(dt, dy = 0) {
  for (const p of puffs) { if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.m.visible = false; continue; } const u = 1 - p.life / p.max; p.m.position.addScaledVector(p.v, dt); if (p.rel) p.m.position.y += dy; p.v.multiplyScalar(1 - dt * 1.5); p.m.scale.setScalar(p.s * (1 + u * 2.5)); p.m.material.opacity = .9 * (1 - u); }
  for (const c of conf) { if (c.life <= 0) continue; c.life -= dt; c.v.y -= 9.8 * dt * 1.5; c.m.position.addScaledVector(c.v, dt); if (c.rel) c.m.position.y += dy; if (c.m.position.y < c.floor) { c.m.position.y = c.floor; c.v.multiplyScalar(.3); } else { c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; } if (c.life <= 0) c.m.visible = false; }
}
function updateWorld(dt, t) {
  const a = S ? S.asc : null, b = S ? S.bst : null;
  const ry = rocketY();
  rocket.position.y = ry + (a && a.mode === 'done' ? Math.sin(t * 1.5) * 2 : 0);
  const burning = mode === 'flight' && S && S.phase === 'play' && (a.mode === 'burn' || a.mode === 'coast' && a.gt < .1);
  rFlame.visible = rTrail.visible = !!burning;
  if (burning) {
    rFlame.position.y = RY[Math.min(a.i, C.N - 1)];
    boostT = Math.max(0, boostT - dt); const k = (a.i ? .85 : 1.25 * (1 + .3 * (C.MOT - 1))) * (1 + .35 * Math.min(1, boostT)); rFlame.scale.set(k, R(.85, 1.2) * k * (1 + Math.min(1.2, a.V * .06)) * (1 + Math.min(1, boostT)), k);
    if (ry < 3000 && Math.random() < .7) puff(tmpV.set(R(-1, 1), ry + RY[a.i] - 4, R(-1, 1)), tmpV2.set(R(-6, 6), -30, R(-6, 6)), a.i ? 2 : 3.5, WORLDS[world].dust);
    const tl = 12 + Math.min(190, a.V * 16); rTrail.scale.set(k, tl, k); rTrail.position.y = rFlame.position.y - 5 - tl / 2;
    if (ry < 60 && Math.random() < .9) { const q = R(0, 6.283); puff(tmpV.set(Math.cos(q) * 8, 2, Math.sin(q) * 8), tmpV2.set(Math.cos(q) * 34, 3, Math.sin(q) * 34), 4.5, WORLDS[world].dust); }
  }
  if (mode === 'flight' && S && S.phase === 'ready' && Math.random() < .25) puff(tmpV.set(R(-6, 6), 2, R(-6, 6)), tmpV2.set(R(-10, 10), 2, R(-10, 10)), 2.5);
  // itici
  boosterDead = !!(b && b.done && b.pts === 0);
  if (b && b.on) {
    booster.position.set(b.p.x, b.p.y, b.p.z);
    tmpV.set(b.b.x, b.b.y, b.b.z); booster.quaternion.setFromUnitVectors(UP, tmpV);
    const fa = b.done ? 0 : (b.cmd || 0) * .55 * Math.min(1, (b.fin || 0) * 3 + .15);
    bGlow.material.opacity = b.done ? 0 : Math.min(.8, Math.max(0, (b.heat || 0) - .08) * 1.1); bGlow.visible = bGlow.material.opacity > .01;
    gfins.forEach((f, k) => { f.rotation.z = THREE.MathUtils.lerp(f.rotation.z, k % 2 ? fa : -fa, Math.min(1, dt * 6)); });
    const open = b.legs || b.done;
    for (const l of legs) l.rotation.z = THREE.MathUtils.lerp(l.rotation.z, open ? -.62 : -.04, Math.min(1, dt * 4));
    bFlame.visible = b.burn;
    if (b.burn) {
      const th = b.thr || 1; bFlame.scale.set(.6 + th * .4, R(.85, 1.2) * (.35 + th * .65), .6 + th * .4);
      if (Math.random() < .8) puff(tmpV.set(b.p.x - b.b.x * 3, b.p.y - b.b.y * 3, b.p.z - b.b.z * 3), tmpV2.set(b.v.x * .5 - b.b.x * 25, b.v.y * .5 - b.b.y * 25, b.v.z * .5 - b.b.z * 25), 2.4);
    }
    // üstteki gaz iticileri ince havada dönüşte puf atar
    if (!b.done && (b.cmd || 0) > .3 && (b.fin || 0) < .4 && !b.burn && Math.random() < .5) {
      const top = C.CM + 21; tmpV.set(b.p.x + b.b.x * top, b.p.y + b.b.y * top, b.p.z + b.b.z * top);
      puff(tmpV, tmpV2.set(R(-12, 12) + b.v.x * .6, R(-4, 4) + b.v.y * .6, R(-12, 12) + b.v.z * .6), .7);
    }
    if (!b.done && b.p.y < 60 && b.burn && Math.random() < .5) puff(tmpV.set(b.p.x + R(-6, 6), 1.5, b.p.z + R(-6, 6)), tmpV2.set(R(-15, 15), 2, R(-15, 15)), 3, WORLDS[world].dust);
    predT -= dt;
    if (!b.done && predT <= 0) { predT = .15; const pr = Logic.predict(b, 70); lastPr = pr; ringM.position.x = ringDot.position.x = pr.x; ringM.position.z = ringDot.position.z = pr.z; }
    const err = lastPr ? Math.hypot(lastPr.x - C.PAD.x, lastPr.z - C.PAD.z) : 999;
    const br = b.ring && b.ring.kind === 'bb' ? Logic.grade(b.ring.bar, b.ring.z) : null;
    ringM.material.color.setHex(br === 'perfect' ? 0x4ee07a : br === 'great' ? 0x5fe07a : br === 'good' ? 0xffd23f : br ? 0xff8a3d : err < C.PAD.r ? 0x4ee07a : 0xff8a3d);
    ringM.visible = ringDot.visible = !b.done && b.p.y > 25;
  } else { ringM.visible = ringDot.visible = false; }
  updateFx(dt, ry - prevRy); updateDrops(dt, ry); prevRy = ry;
  if (sepMsg > 0 && (sepMsg -= dt) <= 0 && S) pop('İtici ayrıldı, küçük pencerede', '#5fe0ff');   // ayrılma görünsün diye biraz bekler
  // akan kayalar: yükseklik arttıkça görünür, rokete göre aşağı akar
  const rk = clamp((ry - 9000) / 9000);
  rocksOn = rk > 0;
  if (rocksOn) {
    rockD.forEach((d, i) => {
      const yl = ((d.y - ry * .55) % 1400 + 1400) % 1400 - 500;
      tmpO.position.set(d.x, ry + yl, d.z); tmpO.rotation.set(d.r + t * .3, d.r * 2 + t * .2, 0); tmpO.scale.setScalar(d.s * rk); tmpO.updateMatrix(); rocks.setMatrixAt(i, tmpO.matrix);
    });
    rocks.instanceMatrix.needsUpdate = true;
  }
  // roket kamerası: kalan yığını kadrajlar
  const st = a ? (a.mode === 'burn' ? a.i : Math.min(C.N - 1, a.i + 1)) : 0;
  const lowY = a && (a.mode === 'coast' || a.mode === 'done') ? TOPY - 13 : RY[st];
  // yeni ayrılan kademe bir süre kadrajda tutulur, kamera biraz yükselip aşağı bakar
  let lowT = lowY, liftT = 0;
  for (const d of drops) { const w = d.t < 1.7 ? 1 : clamp(1 - (d.t - 1.7) / .9); lowT = Math.min(lowT, lowY + (Math.max(d.y - d.h / 2, lowY - 52) - lowY) * w); liftT = Math.max(liftT, w); }
  const ck = Math.min(1, dt * 4.5); camLow += (lowT - camLow) * ck; camLift += (liftT - camLift) * Math.min(1, dt * 2.6);
  const mid = ry + (camLow + TOPY) / 2;
  const dist = (62 + (TOPY - camLow) * .55) * (land() ? .8 : 1) + camLift * 8;
  camR.position.set(dist * .42, mid - 6 + Math.min(14, ry * .002) + camLift * 30, dist);
  if (shake > 0) { shake = Math.max(0, shake - dt * 1.1); const q = shake * shake * 1.6; camR.position.x += R(-q, q); camR.position.y += R(-q, q); }
  camR.lookAt(0, mid + 5 + camLift * 3, 0);
  if (nose) nose.userData.lamp.visible = t % 1.1 < .55;
  const sway = a && mode === 'flight' ? a.sway : 0;     // kötü ayırma roketi yalpalatır
  rocket.rotation.z = burning || sway > .02 ? Math.sin(t * 1.3) * .012 * Math.min(1, a.A / 40) + Math.sin(t * 7) * .075 * sway : rocket.rotation.z * .95;
  if (b && b.on) {
    dragT += dt;
    if (dragT > 4 && !b.done) { const want = Math.atan2(b.p.x - C.PAD.x, b.p.z - C.PAD.z); let d = want - camYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camYaw += d * Math.min(1, dt * .6); }
    const cmx = b.p.x + b.b.x * C.CM, cmy = b.p.y + b.b.y * C.CM, cmz = b.p.z + b.b.z * C.CM;
    if (!camCM.ok) { camCM.set(cmx, cmy, cmz); camCM.ok = true; } else camCM.lerp(tmpV3.set(cmx, cmy, cmz), Math.min(1, dt * 5));
    const sy = Math.sin(camYaw), cy = Math.cos(camYaw), cp = Math.cos(camPitch), spp = Math.sin(camPitch), RAD = land() ? 84 : 110;
    camB.position.set(camCM.x + sy * cp * RAD, Math.max(7, camCM.y + spp * RAD), camCM.z + cy * cp * RAD);
    camB.lookAt(camCM.x - sy * 30, Math.max(2, camCM.y - 18), camCM.z - cy * 30);
  }
}
function setEnv(cam, w = WORLDS[world]) {
  const alt = cam.position.y, u = Math.pow(clamp((alt - 2500) / 30000), .7);
  skyC.copy(w.skyC).lerp(w.spaceC, u); scene.fog.color.copy(skyC);
  scene.fog.near = w.fog[0] + alt * .6; scene.fog.far = w.fog[1] + alt * 3;
  hemi.color.setHex(w.hemi[0]); hemi.groundColor.setHex(w.hemi[1]); hemi.intensity = w.hemi[2]; sun.color.setHex(w.sun[0]); sun.intensity = w.sun[1];
  stars.material.opacity = Math.max(w.base, clamp((u - .2) * 1.6));
  nebula.material.opacity = Math.max(w.base * .55, clamp((u - .15) * 1.3)); nebula.visible = nebula.material.opacity > .01;
  nebula.position.copy(cam.position); stars.position.copy(cam.position);
  space.visible = u > .25;
  if (space.visible) for (const p of planets) {
    const span = 9000, yl = ((p.phase - alt * .045) % span + span) % span - span * .35;
    p.g.position.set(cam.position.x + p.ox, cam.position.y + yl, cam.position.z + p.oz); p.g.rotation.y += .0008;
  }
}
function showWorld(k) { for (const n in WORLDS) WORLDS[n].g.visible = n === k; }
function sunAt(x, y, z) { sun.position.set(x + 260, y + 520, z + 360); sun.target.position.set(x, y, z); }
function renderCam(cam) {
  const isB = cam === camB, b = S && S.bst;
  booster.visible = isB && !!(b && b.on) && !boosterDead;
  rocket.visible = !isB && !(S && S.asc.mode === 'boom');
  for (const d of drops) d.g.visible = !isB; if (isB) flash.visible = false; else if (flashT < .32) flash.visible = true;
  rocks.visible = !isB && rocksOn;
  if (isB) sunAt(b.p.x, b.p.y, b.p.z); else sunAt(0, rocketY() + 30, 0);
  showWorld(world); setEnv(cam); R3.render(scene, cam);
}
function renderFlight() {
  const w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return;
  const sz = R3.getSize(tmpV2); if (sz.x !== w || sz.y !== h) R3.setSize(w, h, false);
  const b = S && S.bst, pipOn = !!(b && b.on) && !$('pip').hidden;
  const mainCam = view === 'booster' && pipOn ? camB : camR, pipCam = mainCam === camR ? camB : camR;
  R3.setScissorTest(true);
  R3.setViewport(0, 0, w, h); R3.setScissor(0, 0, w, h);
  mainCam.aspect = w / h; mainCam.updateProjectionMatrix();
  renderCam(mainCam);
  if (pipOn && $('pip').offsetWidth) {
    const el = $('pip'), bw = 2, pw = el.offsetWidth - bw * 2, ph = el.offsetHeight - bw * 2, x = el.offsetLeft + bw, y = h - el.offsetTop - el.offsetHeight + bw;
    R3.setViewport(x, y, pw, ph); R3.setScissor(x, y, pw, ph);
    pipCam.aspect = pw / ph; pipCam.updateProjectionMatrix();
    renderCam(pipCam);
  }
  R3.setScissorTest(false);
}

// ---------- arayüz ----------
const RC = 2 * Math.PI * 44;
const rz = [0, 1, 2, 3].map(i => ringEl.querySelector('.z' + i)), spkG = ringEl.querySelector('.spk');
function arc(el, a, b) { a = clamp(a); b = clamp(b); el.style.strokeDasharray = `${Math.max(0, b - a) * RC} ${RC}`; el.style.strokeDashoffset = `${-a * RC}`; }
// Halka saat 12'ye doğru boşalır. left: kalan pay. Mükemmel dilim en sonda, saat 12'nin hemen sağındadır.
const SPK = Array.from({ length: 14 }, (_, i) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); spkG.appendChild(c); return { c, i }; });
function fillRing(z, left) {
  const e = [1, 1 - z.a, 1 - z.m, 1 - z.pa, 0];
  rz.forEach((el, i) => { const b = Math.min(left, e[i]); el.style.display = b > e[i + 1] ? '' : 'none'; if (b > e[i + 1]) arc(el, e[i + 1], b); });
  // yanan uçtan dökülen kıvılcımlar
  const an = left * Math.PI * 2, t = performance.now() / 1000; spkG.style.display = left > .004 ? '' : 'none';
  for (const { c, i } of SPK) {
    const k = (t * 1.7 + i * .618) % 1, r = 36 + (i * 7.3) % 17, back = an + k * .75;
    c.setAttribute('cx', (Math.sin(back) * r + Math.sin(i * 9) * 3 * k).toFixed(1)); c.setAttribute('cy', (-Math.cos(back) * r + 13 * k * k).toFixed(1));
    c.setAttribute('r', (2.4 * (1 - k) + .3).toFixed(2)); c.style.setProperty('--c', k < .25 ? '#fff0a0' : k < .6 ? '#ffb13d' : '#ff5a3a'); c.setAttribute('opacity', (1 - k * k).toFixed(2));
  }
}
let lastRing = null;
function lab(txt, cls = '') { return `<div class="lab ${cls}">${txt}</div>`; }
const PH = { flip: 'Takla: itici geri dönüşe dönüyor', bb: 'Geri dönüş yanışı', coast2: 'Süzülüş: giriş yanışı yaklaşıyor', en: 'Giriş yanışı', glide: 'Kanatçıklarla süzülme', man: 'Elle iniş: piste eğil, motoru bas', lb: 'İniş yanışına hazır ol', burn: 'İniş yanışı: bacaklar açılıyor', end: 'İniş bitti' };
function drawRing(r) {
  const combo = mode === 'flight' ? S.combo : 0;
  const rw = $('ringW');
  if (r) {
    if (!lastRing || lastRing.kind !== r.kind || lastRing.i !== r.i) { ringEl.classList.remove('flash', 'miss'); $('combo').hidden = combo < 2; if (combo >= 2) $('combo').textContent = `Seri x${combo}`; }
    lastRing = r; rw.hidden = false;
    $('ringCap').textContent = r.kind === 'asc' ? `Kademe ${r.i + 1}/${C.N}` : RCAP[r.kind];
    fillRing(r.z, 1 - r.bar);
    if (ringT <= 0) ringEl.classList.remove('flash', 'miss');
  } else {
    if (ringT <= 0) { rw.hidden = true; lastRing = null; }
    else spkG.style.display = 'none';
  }
}
function updateFlightUI(dt) {
  if ($('game').dataset.view !== view) $('game').dataset.view = view;
  const a = S.asc, b = S.bst, play = S.phase === 'play';
  const bview = view === 'booster' && b.on;
  // sayaç, coin
  $('score').textContent = fmt(S.score);
  $('bs').textContent = fmt(G.best);
  $('best').hidden = S.phase !== 'ready' || !G.best;
  $('cn').textContent = fmt(G.coin + S.coins);
  // halka
  ringT -= dt; drawRing(Logic.activeRing(S));
  // pencere yazısı
  if (b.on) {
    const slow = S.asc.mode === 'burn' || S.asc.mode === 'gap';
    $('pcap').textContent = bview ? (a.mode === 'boom' ? 'Roket (patladı)' : a.mode === 'done' ? (a.result === 'orbit' ? 'Roket · yörüngede' : 'Roket') : `Roket · kademe ${Math.min(C.N, a.i + 1)}/${C.N}`) : `İtici · ${fmt(Math.max(0, b.p.y))} m`;
    $('ptap').textContent = bview ? 'Dokun, rokete dön' : 'Dokun, iticiye geç';
  }
  $('bLook').hidden = !(play && bview && !b.done) || man.on;
  const el = man.on && bview && play; $('joy').hidden = $('eng').hidden = !el; game.classList.toggle('el', el);
  if (el) $('eng').classList.toggle('now', !man.eng && b.p.y < 1.45 * Logic.idealIgn(b) && -b.v.y > 4);
  $('asst').hidden = !(play && bview && !b.done); $('asst').lastElementChild.className = G.assist ? 'tgl' : 'tgl off';
  // HUD
  hudT -= dt;
  if (hudT <= 0) {
    hudT = .1;
    let h = '';
    if (bview) {
      const vs = -b.v.y, hs = Math.hypot(b.v.x, b.v.z), dpad = Math.hypot(b.p.x - C.PAD.x, b.p.z - C.PAD.z), ht = b.heat || 0;
      if (!b.done) h += lab(PH[b.ph] || '', 'ph');
      h += lab(`İrtifa <b>${fmt(Math.max(0, b.p.y))} m</b>`);
      h += lab(`Düşüş <b>${vs < 0 ? '↑' : ''}${fmt(Math.abs(vs))} m/s</b>`, vs <= C.VS[2] ? 'ok' : vs < 40 ? 'warn' : 'bad');
      h += lab(`Pist <b>${fmt(dpad)} m</b>`, dpad <= C.PAD.r ? 'ok' : '');
      h += `<div class="mlab">Yakıt</div><div class="mtr"><i style="width:${(b.fuel / b.fuel0 * 100).toFixed(1)}%;background:${b.fuel < 2 ? '#ff4b4b' : '#ff8a3d'}"></i></div>`;
      h += `<div class="mlab">Isı</div><div class="mtr"><i style="width:${Math.min(100, ht * 100).toFixed(1)}%;background:${ht < .35 ? '#4ee07a' : ht < .7 ? '#ffd23f' : '#ff4b4b'}"></i></div>`;
    } else if (play) {
      const u = Math.min(1, a.V / (C.ORBIT * 1.25)), g = 1 / 1.25;
      h += `<div class="spd"><div><b class="num">${fmt(a.V, 1)}</b> km/s</div><div class="bar"><i style="width:${(u * 100).toFixed(1)}%" class="${a.V >= C.ORBIT ? 'ok' : ''}"></i><em style="left:${g * 100}%"></em></div><small>${a.V >= C.ORBIT ? 'Varış hızı tamam' : `Varış için ${fmt(C.ORBIT, 1)}`}</small></div>`;
    }
    $('hud').innerHTML = h;
  }
  // pist oku
  const arr = $('arrow');
  if (bview && !b.done) {
    tmpV.set(C.PAD.x, 2, C.PAD.z).project(camB);
    const W = game.clientWidth, H = game.clientHeight, behind = tmpV.z > 1, T0 = land() ? 60 : 130, B0 = land() ? 40 : 90;
    let sx = (tmpV.x * .5 + .5) * W, sy = (-tmpV.y * .5 + .5) * H;
    if (behind) { sx = W - sx; sy = H - sy; }
    const off = behind || sx < 20 || sx > W - 20 || sy < T0 || sy > H - B0;
    arr.hidden = !off;
    if (off) { const cx = W / 2, cy = H / 2, ang = Math.atan2(sy - cy, sx - cx), ex = clamp(cx + Math.cos(ang) * W, 26, W - 26), ey = clamp(cy + Math.sin(ang) * H, T0 + 10, H - B0 - 10); arr.style.left = (ex - 12) + 'px'; arr.style.top = (ey - 12) + 'px'; arr.style.transform = `rotate(${ang + Math.PI / 2}rad)`; }
  } else arr.hidden = true;
}
