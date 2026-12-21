// ---------- kayıt ve döngü ----------
const SAVE = 'coc-koloni-v5';
let G = null, mode = 'route', buildHold = null, saveT = 0;
function save() { if (!G) return; G.last = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (e) {} }
function load() { try { return Eco.revive(JSON.parse(localStorage.getItem(SAVE) || 'null')); } catch (e) { return null; } }

let last = performance.now(), paused = false;
function update(dt, t) {
  if (game.dataset.mode !== mode) layout();
  if (G && mode !== 'route') { Eco.tick(G, dt); saveT += dt; if (saveT > 8 && mode === 'colony') { saveT = 0; save(); } }
  if (mode === 'flight' && sheetKind !== 'help') {
    Logic.step(S, dt, { tap: inp.tap, tilt: view === 'booster' ? readTilt() : null }); inp.tap = false; handle();
    const a = S.asc, b = S.bst;
    if (S.phase === 'play' && b.on) {                  // kalkış bitince iticiye, itici bitince rokete geç
      swapT += dt; const off = a.mode !== 'burn' && a.mode !== 'gap';
      if (view === 'rocket' && off && !b.done && swapT > 1 && (a.mode !== 'coast' || a.gt > 1.2))   // son ayrılma da görünsün
        { view = 'booster'; swapT = 0; }
      if (view === 'booster' && b.done && !off && swapT > 2) { view = 'rocket'; swapT = 0; }
    }
    const thr = view === 'booster' ? (b.burn ? .45 * (b.thr || 1) + .2 : .03) : a.mode === 'burn' ? .55 + Math.min(.45, a.V * .03) : 0; Snd.engine(S.phase === 'play' ? thr : S.phase === 'ready' ? .06 : 0);
    if (S.phase === 'over') { overT += dt; if (overT > 1.8 && !S.fin) { finishFlight(); return; } }
  }
  if (mode === 'flight') { updateWorld(dt, t); updateFlightUI(dt); }
  else {
    ringT -= dt; updateFx(dt);
    if (mode === 'arrive') updateArrive(dt);
    if (mode === 'raid') { updateRaid(dt); drawRing(RD.ring); drawLoot(); }
    if (mode === 'colony') {
      hub.idle += dt; if (hub.idle > 4 && !sheetKind && !buildHold) { const w = -.32 + Math.sin(t * .11) * .3; hub.yaw += (w - hub.yaw) * Math.min(1, dt * .5); hub.pitch += (.43 - hub.pitch) * Math.min(1, dt * .4); }
      const f = sheetKind === 'build' ? sheetData : buildHold ? buildHold.k : null;
      if (buildHold && (buildHold.t -= dt) <= 0) { buildHold = null; checkGoals(); }
      hubCam(camH, G.side, dt, { focus: f, drop: sheetKind === 'build' ? .3 : 0 });
      hubT -= dt; if (hubT <= 0) { hubT = .25; COLS[G.side].fill = G.ore / Eco.oreCap(G); COLS[G.side].pop = G.pop; drawHub(); }
      placeTags();
    }
    $('cn').textContent = fmt(G ? G.coin : 0);
  }
  for (const s of ['moon', 'mars']) if (mode === 'route' || world === s) updateColony(COLS[s], dt);
}
function draw() {
  if (mode === 'flight') return renderFlight();
  if (mode === 'route') {
    if (!fullView(camH)) return; const w = cv.clientWidth, h = cv.clientHeight, hh = Math.floor(h / 2);
    R3.setScissorTest(true);
    for (const [i, s] of ['mars', 'moon'].entries()) { R3.setViewport(0, i * hh, w, hh); R3.setScissor(0, i * hh, w, hh); camH.aspect = w / hh; camH.updateProjectionMatrix(); const a = -.32 + Math.sin(last / 9000 + i * 2) * .3, d = 250; camH.position.set(CC.x + Math.sin(a) * d, 104, CC.z + Math.cos(a) * d); camH.lookAt(CC.x, i ? 26 : 2, CC.z); renderScene(camH, s, CC.x, CC.z); }
    R3.setScissorTest(false); return;
  }
  if (!fullView(camH)) return;
  if (mode === 'arrive') renderScene(camH, arrive.m.dest, 0, 0); else if (mode === 'raid') renderScene(camH, world, CC.x, CC.z); else renderScene(camH, G.side, CC.x, CC.z);
}
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now; if (paused) return; update(dt, now / 1000); draw(); }
function start(d) {
  try { Snd.on = localStorage.getItem('coc-ses') !== '0'; } catch (e) {} drawSnd();
  G = Eco.revive(d && d.G) || load(); $('load').hidden = true;
  if (G) { if (G.last) Eco.tick(G, clamp((Date.now() - G.last) / 1000, 0, 8 * 3600)); toColony(); } else showRoute();
  requestAnimationFrame(t => { last = t; frame(t); });
}
addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); Snd.engine(0); } });
window.game_ = { get calls() { return R3.info.render; }, get G() { return G; }, set G(v) { G = v; }, get S() { return S; }, get mode() { return mode; }, get RD() { return RD; }, Eco, Logic, toColony, openPrep, launch, update, draw, act, openBuild, openHangar, tap, raidTap, pause: v => { paused = v; }, startArrive, hub };
window.claude?.hot?.snapshot?.(() => ({ G }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
