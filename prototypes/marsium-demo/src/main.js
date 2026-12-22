// PROTOTYPE - NOT FOR PRODUCTION
// ---------- kayıt ve döngü ----------
const SAVE = 'marsium-demo-v1';
let sxk = 0;                                         // yatayda panel açılınca sahne sola kayar
let G = null, mode = 'route', buildHold = null, saveT = 0;
function save() { if (!G) return; G.last = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (e) {} }
function load() { try { return Eco.revive(JSON.parse(localStorage.getItem(SAVE) || 'null')); } catch (e) { return null; } }

let last = performance.now(), paused = false, incT = 0;
function update(dt, t) {
  if (game.dataset.mode !== mode) layout();
  if (adCb) return adTick(dt); if (holding(dt)) return;
  if (G && mode !== 'route') { Eco.tick(G, dt); saveT += dt; if (saveT > 8 && mode === 'colony') { saveT = 0; save(); } }
  if (mode === 'flight' && sheetKind !== 'help') {
    stepManual(dt); Logic.step(S, dt, { tap: inp.tap, tilt: view === 'booster' && !man.on ? readTilt() : null }); inp.tap = false; handle();
    const a = S.asc, b = S.bst;
    if (S.phase === 'play' && b.on) {                  // kalkış bitince iticiye, itici bitince rokete geç
      swapT += dt; const off = a.mode !== 'burn' && a.mode !== 'gap';
      if (view === 'rocket' && off && !b.done && swapT > 1 && (a.mode !== 'coast' || a.gt > 1.2))   // son ayrılma da görünsün
        { view = 'booster'; swapT = 0; }
      if (man.on) swapT = 0;
      if (view === 'booster' && b.done && !off && swapT > 2) { view = 'rocket'; swapT = 0; }
    }
    const thr = view === 'booster' ? (b.burn ? .45 * (b.thr || 1) + .2 : .03) : a.mode === 'burn' ? .55 + Math.min(.45, a.V * .03) : 0; Snd.engine(S.phase === 'play' ? thr : S.phase === 'ready' ? .06 : 0);
    if (S.phase === 'over') { overT += dt; if (overT > 1.8 && !S.fin) { finishFlight(); return; } }
  }
  camH.userData.up = 0; sxk += ((land() && sheetKind && mode !== 'route' ? .245 : 0) - sxk) * Math.min(1, dt * 9); camH.userData.sx = sxk;
  if (mode === 'flight') { updateWorld(dt, t); updateFlightUI(dt); }
  else {
    ringT -= dt; updateFx(dt);
    if (mode === 'arrive') updateArrive(dt);
    if (mode === 'raid') { updateRaid(dt); drawRing(RD.ring); drawLoot(); }
    if (mode === 'defend') updateDefend(dt);
    if (mode === 'colony') {
      hub.idle += dt; if (hub.idle > 4 && !sheetKind && !buildHold) { const w = -.32 + Math.sin(t * .11) * .3; hub.yaw += (w - hub.yaw) * Math.min(1, dt * .5); hub.pitch += (.43 - hub.pitch) * Math.min(1, dt * .4); }
      const f = sheetKind === 'build' ? sheetData : buildHold ? buildHold.k : null;
      if (buildHold && (buildHold.t -= dt) <= 0) { buildHold = null; if (!buildQ.length) checkGoals(); }
      if (!buildHold && buildQ.length && !sheetKind && (hub.fk < .02 || buildQ.go)) { buildQ.go = true; const k = buildQ.shift(); raise(k); }
      if ((incT += dt) > 3 && !sheetKind && !buildHold && !buildQ.length && $('talk').hidden) { incT = 0; if (checkIncoming(true)) return; }
      if (sheetKind === 'raid') scoutCam(dt); else if (sheetKind === 'ally') stationCam(dt, land() ? 0 : .22); else if (sheetKind === 'hangar' || sheetKind === 'prep') hangarCam(dt); else hubCam(camH, G.side, dt, { focus: f, drop: sheetKind === 'build' ? .3 : .07 });
      hubT -= dt; if (hubT <= 0) { hubT = .25; COLS[G.side].fill = G.ore / Eco.oreCap(G); COLS[G.side].pop = G.pop; COLS[G.side].shOn = Eco.shieldOn(G); drawHub(); }
      placeTags();
    }
    $('cn').textContent = short(G ? G.coin : 0);
  }
  for (const s of ['moon', 'mars']) if (mode === 'route' || world === s || sheetKind === 'raid') updateColony(COLS[s], dt);
}
function draw() {
  if (mode === 'flight') return renderFlight();
  if (mode === 'route') {
    if (!fullView(camH)) return; const w = cv.clientWidth, h = cv.clientHeight, hh = Math.floor(h / 2);
    R3.setScissorTest(true);
    for (const [i, s] of ['mars', 'moon'].entries()) { const L = land(), W = L ? Math.ceil(w / 2) : w, H = L ? h : hh, x = L && !i ? w - W : 0, y = L ? 0 : i * hh; R3.setViewport(x, y, W, H); R3.setScissor(x, y, W, H); camH.aspect = W / H; camH.updateProjectionMatrix(); const a = -.32 + Math.sin(last / 9000 + i * 2) * .3, d = 250; camH.position.set(CC.x + Math.sin(a) * d, 104, CC.z + Math.cos(a) * d); camH.lookAt(CC.x, L ? 14 : i ? 26 : 2, CC.z); renderScene(camH, s, CC.x, CC.z); }
    R3.setScissorTest(false); return;
  }
  if (!fullView(camH)) return;
  if (mode === 'arrive') return arrive.m.dest === 'ally' ? renderStation() : renderScene(camH, arrive.m.dest, 0, 0);
  if (mode === 'colony' && sheetKind === 'ally') return renderStation();
  if (mode === 'colony' && (sheetKind === 'hangar' || sheetKind === 'prep')) return renderHangar();
  renderScene(camH, mode === 'raid' ? world : mode === 'colony' && sheetKind === 'raid' ? D().rival : G.side, CC.x, CC.z);
}
// yavaş telefonda çözünürlük kademeli düşer: önce akıcılık
const perf = { n: 0, t: 0, lv: 0 };
function pace(ms) {
  if (ms > 250) { perf.n = perf.t = 0; return; } perf.n++; perf.t += ms; if (perf.t < 2500) return; const avg = perf.t / perf.n; perf.n = perf.t = 0;
  if (avg > 27 && perf.lv < 2) { perf.lv++; fit(); if (perf.lv === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } }
}
function frame(now) { requestAnimationFrame(frame); const ms = now - last, dt = Math.min(.05, ms / 1000); last = now; if (paused) return; pace(ms); update(dt, now / 1000); draw(); }
function start(d) {
  try { Snd.on = localStorage.getItem('coc-ses') !== '0'; } catch (e) {} drawSnd();
  G = Eco.revive(d && d.G) || load(); $('load').hidden = true;
  fit(); if (G) { toColony(); if (welcome()) { /* dönüş ekranı açıldı */ } else if (!$('talk').hidden) incT = -5; else checkIncoming(false); } else showRoute();
  requestAnimationFrame(t => { last = t; frame(t); });
}
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { save(); Snd.engine(0); return; } last = performance.now();
  if (mode === 'flight' && S && S.phase === 'play' && !sheetKind || mode === 'raid' && RD.ph === 'ring') countIn(3); else if (mode === 'colony' && !sheetKind && $('talk').hidden && !buildHold && !buildQ.length) welcome();
});
window.game_ = { HG, hands, man, setAssist, welcome, fit, ORI, get hold() { return holdT; }, get calls() { return R3.info.render; }, get G() { return G; }, set G(v) { G = v; }, get S() { return S; }, get mode() { return mode; }, get RD() { return RD; }, Eco, Logic, toColony, openPrep, openRaid, openAlly, openShop, drawShop, checkIncoming, startDefend, thumb, sheet: (a, k) => ACT[a](k), DF, get arrive() { return arrive; }, launch, update, draw, act, openBuild, openHangar, tap, raidTap, pause: v => { paused = v; }, startArrive, hub };
window.claude?.hot?.snapshot?.(() => ({ G }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
