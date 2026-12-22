// PROTOTYPE - NOT FOR PRODUCTION
// ---------- uçuş, elle iniş, gezegene iniş ve ana döngü ----------
let Q = null, F = null;                                // Q: bu uçuşun yükü, F: uçuş ekranının durumu
const LC0 = { ...C.LAND_COIN }, VS0 = C.VS.slice(), HS0 = C.HS, TIP0 = C.TIP; C.ORBIT = 0; // Lunait'te varış hızı yoktur, yükseklik gezegeni belirler
PH.man = 'Elle iniş: piste eğil, motoru bas';
const KPC = { perfect: 'p', great: 'h', good: 'g', early: 'k', late: 'k' };
function begin(acc) { G.acc = acc; save(); draft = Rules.cap(G); launchL(); }
function launchL() {
  const d = draft || Rules.cap(G), m = (Q = Rules.start(G, d.a, d.m), Rules.mods(G)); save(); shownCoin = null; Snd.play('ui');
  C.VS = VS0.map(v => v * m.legs); C.HS = HS0 * m.legs; C.TIP = TIP0 * m.legs; Object.assign(C.LAND_COIN, LC0);
  wipe(); bg('fl', null); LK = G.rocket; C.N = m.n; C.MOT = m.mot; cur = 'ucus'; game.dataset.scr = 'ucus'; mode = 'flight'; game.classList.add('fl'); game.classList.remove('el'); $('flightUI').hidden = false; rFlame.children.forEach(c => c.scale.set(1.7, 1.25, 1.7)); padG.position.y = -3.4;
  newFlight({ dir: 'supply', rocket: G.rocket, booster: 'temel', ...m, kol: Q.a, mal: Q.m }); padG.visible = true; for (const o of hideE) o.visible = false; landCoin = 0;
  F = { tut: !G.seen.tut, paused: false, cd: 0, kp: -1, alt: -9, snap: '', joy: { x: 0, y: 0 }, eng: false, man: false, manT: 0, coach: '', coin: -1 };
  $('tapS').innerHTML = `Dokun, başla<small>${Q.a} astronot${Q.m ? `, ${Q.m} malzeme` : ''} hazır</small>`; tr($('tapS'));
  LL.innerHTML = `<div class="ui" id="fo">${sT()}<div class="hd"><div class="kp">${'<i></i>'.repeat(C.N)}</div><div class="pill r"><span class="coin"></span><span id="fcn">0</span></div><span class="rb2" data-a="pause" aria-label="Duraklat" style="font:800 19px/1 'Baloo 2'">II</span></div><div id="fal"></div><div class="asst" data-a="asst" hidden><span>İniş<br>yardımı</span><span class="tgl"></span></div><div class="joy" hidden><i></i></div><div class="eng" hidden>${ico('bolt')}MOTOR<small>basılı tut</small></div><div class="coach" hidden>${av('#ff7a2e')}<span></span></div></div>`;
  LL.style.pointerEvents = 'none'; a11y(LL); tr(LL); bindHands();
}
const fq = s => LL.querySelector('#fo ' + s);
// sol parmak kolu, sağ parmak motoru tutar; ikisi aynı anda çalışır
function bindHands() {
  const j = fq('.joy'), k = j.firstChild, e = fq('.eng'); let id = null;
  const mv = ev => { const r = j.getBoundingClientRect(), R0 = r.width / 2; let x = (ev.clientX - r.left - R0) / R0, y = (ev.clientY - r.top - R0) / R0; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } F.joy = { x, y }; knob(k, x, y); }, up = ev => { if (ev.pointerId !== id) return; id = null; F.joy = { x: 0, y: 0 }; knob(k, 0, 0); };
  j.addEventListener('pointerdown', ev => { ev.preventDefault(); id = ev.pointerId; j.setPointerCapture(id); mv(ev); }); j.addEventListener('pointermove', ev => { if (ev.pointerId === id) mv(ev); }); j.addEventListener('pointerup', up); j.addEventListener('pointercancel', up); knob(k, 0, 0);
  const off = () => { if (F) F.eng = false; e.classList.remove('on'); }; e.addEventListener('pointerdown', ev => { ev.preventDefault(); e.setPointerCapture(ev.pointerId); F.eng = true; e.classList.add('on'); }); e.addEventListener('pointerup', off); e.addEventListener('pointercancel', off); e.addEventListener('contextmenu', ev => ev.preventDefault());
}
const knob = (k, x, y) => { k.style.left = 32 + x * 42 + 'px'; k.style.top = 32 + y * 42 + 'px'; };
addEventListener('keydown', e => { if (mode !== 'flight' || !F || !S) return; if (e.code === 'Space' && F.man && !F.paused) { e.preventDefault(); F.eng = true; fq('.eng').classList.add('on'); } if (e.code === 'Escape' && !F.paused) pauseL(1); });
addEventListener('keyup', e => { if (e.code === 'Space' && F && F.man) { F.eng = false; const b = fq('.eng'); if (b) b.classList.remove('on'); } });
function setAssist(v) {
  G.assist = v; save(); if (mode !== 'flight' || !S) return; const b = S.bst;
  if (v && b.ph === 'man') { F.man = false; F.eng = false; if (b.p.y > C.LB_Z[3] * Logic.idealIgn(b) * 1.35) b.ph = 'glide'; else { b.ph = 'burn'; b.lbFull = true; } Object.assign(C.LAND_COIN, LC0); }
  else if (!v && b.ph === 'lb') { b.ring = null; b.ph = 'glide'; } Snd.play('ui');
}
function coach(t, y) { const c = fq('.coach'); if (!c || F.coach === t) return; F.coach = t; c.hidden = !t; if (t) { c.lastChild.innerHTML = t; c.style.top = y + 'px'; tr(c); } }
const CT = { 0: 'Halka boşalıyor. En sondaki <b style="color:#5b8a00">parlak dilimde</b> ekrana dokun!', 1: 'Harika! Her kademede aynısını yap, <b style="color:#5b8a00">sona kadar</b> bekle.', bb: 'İtici eve dönüyor. Halkanın sonunda dokun, motor kapansın.', en: 'Şimdi yavaşlıyor. Yine halkanın sonunda dokun.', lb: 'Son iş: halkanın sonunda dokun, itici piste insin!' };

function flightTick(dt, t) {
  if (F.paused) return; if (F.cd > 0) { const n = Math.ceil(F.cd); F.cd -= dt; const e = $('cdn'); if (F.cd <= 0) { if (e) e.remove(); } else if (Math.ceil(F.cd) !== n && e) { e.textContent = Math.ceil(F.cd); Snd.play('ui'); } return; }
  const b = S.bst, a = S.asc, r = Logic.activeRing(S); let k = 1;
  if (F.tut && r) { const id = r.kind === 'asc' ? r.i : r.kind, stop = r.z.pa + .002; if (id === 0) k = r.bar >= stop ? 0 : 1; else if (id === 1 || r.kind !== 'asc') k = r.bar >= r.z.a ? .3 : .75; coach(CT[id] || '', r.kind === 'asc' ? 612 : 548); ringEl.classList.toggle('now', !k); } else if (F.tut) { coach('', 0); ringEl.classList.remove('now'); }
  // elle iniş: süzülmeden yere kadar kumanda oyuncudadır
  if (!G.assist && b.ph === 'glide') { b.ph = 'man'; b.ring = null; view = 'booster'; swapT = -99; C.LAND_COIN.center = LC0.center * Rules.T.MANUAL; C.LAND_COIN.edge = LC0.edge * Rules.T.MANUAL; C.LAND_COIN.out = LC0.out * Rules.T.MANUAL; if (!F.man) { F.man = true; F.manT = 0; } }
  if (b.ph === 'man') { const kt = readTilt(), j = kt ? { x: kt.x * 2, z: kt.z * 2 } : camRel({ x: F.joy.x, z: F.joy.y }); b.man = { x: j.x, z: j.z, on: F.eng }; F.manT += dt; if (!G.seen.man) coach(F.manT < 6 ? 'Sol parmağınla piste eğil. Sağ parmağınla <b style="color:#c2410c">motoru basılı tut</b>, yavaşla.' : '', 470); if (F.manT > 6 && !G.seen.man) { G.seen.man = 1; save(); } }
  Logic.step(S, dt * k, { tap: inp.tap }); inp.tap = false;
  const ev = S.ev; for (const e of ev) {
    if (e.t === 'orbit') { const p = Rules.planetAt(a.A); pop(`${PL[p][0]} göründü!`, '#4ee07a'); Snd.play('win'); }
    if (G.set.vib && navigator.vibrate) try { if (e.t === 'hit') navigator.vibrate(e.q === 'perfect' ? 25 : 12); if (e.t === 'boom') navigator.vibrate([90, 40, 160]); if (e.t === 'land') navigator.vibrate(60); } catch (_) {}
  }
  S.ev = ev.filter(e => e.t !== 'orbit'); handle();
  if (S.phase === 'play' && b.on) {
    swapT += dt; const off = a.mode !== 'burn' && a.mode !== 'gap';
    if (view === 'rocket' && off && !b.done && swapT > 1 && (a.mode !== 'coast' || a.gt > 1.2)) { view = 'booster'; swapT = 0; }
    if (view === 'booster' && b.done && !off && swapT > 2) { view = 'rocket'; swapT = 0; }
  }
  Snd.engine(S.phase === 'play' ? view === 'booster' ? (b.burn ? .45 * (b.thr || 1) + .2 : .03) : a.mode === 'burn' ? .55 + Math.min(.45, a.V * .03) : 0 : S.phase === 'ready' ? .06 : 0);
  updateWorld(dt, t); updateFlightUI(dt); overlay();
  if (a.mode === 'boom' && !F.snap && a.gt > .5) { const p = $('pip').hidden, v = view; $('pip').hidden = true; view = 'rocket'; renderFlight(); F.snap = cv.toDataURL('image/jpeg', .82); $('pip').hidden = p; view = v; }
  if (S.phase === 'over') { overT += dt; if (overT > 1.7) endFlight(); }
}
// uçuş üstündeki Lunait göstergeleri
function overlay() {
  const a = S.asc, b = S.bst, bv = view === 'booster' && b.on, man = b.ph === 'man' && bv; $('best').hidden = true; $('score').textContent = fmt(Math.round(a.A)); $('score').style.visibility = b.on && a.mode === 'boom' && bv ? 'hidden' : '';
  const n = a.hits.length * 10 + (a.mode === 'burn' && S.phase === 'play' ? 1 : 0); if (n !== F.kp) { F.kp = n; [...fq('.kp').children].forEach((e, i) => e.className = KPC[a.hits[i]] || (i === a.i && n % 10 ? 'c' : '')); }
  if (S.coins !== F.coin) { F.coin = S.coins; $('fcn').textContent = fmt(S.coins); }
  const al = $('fal'); al.hidden = bv || a.mode === 'boom';
  if (!al.hidden) { let i = -1; while (i < 9 && a.A >= PL[PLK[i + 1]][1]) i++; if (i !== F.alt) { if (F.alt > -9 && i > F.alt && S.phase === 'play') Snd.play('coin'); F.alt = i; al.innerHTML = ALT(a.A); tr(al); } else { const a0 = Math.max(0, Math.min(6, i - 1)), W = 92, lo = i < 0 ? 0 : PL[PLK[i]][1], hi = PL[PLK[Math.min(9, i + 1)]][1], f = Math.min(1, (a.A - lo) / Math.max(1, hi - lo)), x = i < 0 ? 8 + f * 26 : 46 + (i - a0) * W + f * W; al.querySelector('s').style.width = x - 12 + 'px'; al.querySelector('.alt>i').style.left = x + 'px'; } }
  const as = fq('.asst'); as.hidden = !bv || b.done || S.phase !== 'play'; as.lastChild.className = `tgl ${G.assist ? '' : 'off'}`;
  fq('.joy').hidden = fq('.eng').hidden = !man; game.classList.toggle('el', man); if (man) { $('bLook').hidden = true; fq('.eng').classList.toggle('now', !F.eng && b.p.y < 1.45 * Logic.idealIgn(b) && -b.v.y > 4); } else if (F.man && b.ph !== 'man') { F.man = false; if (!G.seen.man) coach('', 0); }
  if (F.tut) $('bLook').hidden = true; if (a.mode === 'done' && bv) $('pcap').textContent = 'Roket yolunda'; if (G.lang !== 'tr') for (const e of ['pops', 'hud', 'ringCap', 'grade', 'pcap', 'ptap', 'combo', 'bLook']) tr($(e));
}
function flightOff() { mode = 'x'; game.classList.remove('fl', 'el'); $('ringW').hidden = $('flightUI').hidden = true; $('pops').innerHTML = ''; $('grade').classList.remove('on'); $('cpop').classList.remove('on'); $('combo').hidden = true; delete game.dataset.view; Snd.engine(0); rFlame.children.forEach(c => c.scale.set(1, 1, 1)); padG.position.y = 0; const e = $('cdn'); if (e) e.remove(); }
function endFlight() {
  const boom = S.asc.mode === 'boom', b = S.bst, land = b.pts > 0 ? landCoin : 0; rep = Rules.finish(G, Q, { boom, alt: S.asc.A, ring: S.coins - land, land }); rep.b = b; rep.rocket = Q.rocket; G.seen.tut = 1; shownCoin = null; save(); const snap = F.snap; flightOff();
  if (!boom) return landPlanet(); Snd.play('bad'); go('kayip'); if (snap) { const i = document.createElement('img'); i.src = snap; i.alt = ''; i.className = 'snap'; LL.firstChild.prepend(i); LL.style.background = `url(${snap}) center/100% 100%`; }
}

// ---------- gezegene iniş animasyonu ----------
let LT = 0, LP = null;
function landPlanet() {
  const k = rep.planet, p = G.pl[k], had = Math.min(3, Math.ceil(Math.max(0, p.a - rep.a) / 4)), box0 = Math.min(3, Math.ceil(Math.max(0, p.m - rep.m) / 12)); planetStage(k, rep.rocket, p.built && !rep.base ? 2 : 1);
  LP = { k, had, n: Math.min(7, had + rep.a), box0, m: Math.min(8, box0 + rep.m), st: -1, res: 0 }; LT = 0; cur = 'inis'; game.dataset.scr = 'inis'; put_(''); BGK = 'land'; BG = landTick;
}
function landText(st) {
  const k = LP.k, h = st === 0 ? `<div class="ttl"><small>${fmt(rep.alt)} km yükseldin</small><h2 class="t">${TO[k]} iniyorsun</h2></div>` : st === 1 ? `<div class="ttl"><h2 class="t">${PL[k][0]}</h2></div>` : `<div class="ttl"><h2 class="t">Teslim edildi!</h2></div><div class="dlv"><span>${im('astro')}${rep.a}</span>${rep.m ? `<span>${im('yuk')}${rep.m}</span>` : ''}<span class="g"><span class="coin" style="width:30px;height:30px"></span>+${fmt(rep.pay)}</span></div>`;
  put_(`${sT()}${h}<div data-a="skip" aria-label="Geç" style="position:absolute;inset:0"></div>`); LL.firstChild.classList.add(st === 1 ? 'st1' : 'opn');
}
const LD = 5.6;
function landTick(dt, t) {
  LT += dt; const u = Math.min(1, LT / LD), a = easeS(u / .62), z = easeS((u - .1) / .55), dn = u > .62, w = Math.max(0, (u - .66) / .3), top = 1 - Math.pow(1 - Math.min(1, u / .62), 2.2), v = LP;
  const st = u < .46 ? 0 : u < .9 ? 1 : 2; if (st !== v.st && !v.res) { v.st = st; landText(st); if (st === 2) Snd.play('coin'); } if (dn && !v.dn) { v.dn = 1; Snd.play('land'); } if (!v.res) Snd.engine(dn ? 0 : .25 + .3 * a);
  const R0 = v.res ? easeS((v.res += dt) / .9) : 0, mx = (p, q) => p + (q - p) * R0;
  planetDraw({ crew: v.had + (dn ? w * (v.n - v.had) * 1.15 : 0), walk: v.had, crates: v.box0 + (dn ? w * (v.m - v.box0) * 1.1 : 0), x: (1 - top) * 5.6, y: (1 - top) * 11.5, tilt: -.5 * (1 - easeS(u / .5)), fire: dn ? 0 : .7 + .5 * a + .12 * Math.sin(t * 40), dust: dn ? 1 - clamp((u - .62) / .12) : undefined, legs: .15 + .85 * easeS((u - .2) / .25), puff: .4 + u * 2, spin: v.res ? Math.sin((v.res - .02) * .25) * .16 : 0, pos: [0, mx(15 + 4 * z, 21), mx(47 - 21 * z, 44)], at: [0, mx(9 + 1.8 * z, 3.6), 0], fov: 38 - z * (1 - R0) });
  if (LT > LD + 1.7 && !v.res) result();
}
function result() { LP.res = .02; LT = Math.max(LT, LD); go('sonuc'); Snd.engine(0); Snd.play('win'); }
ACTS.skip = () => { if (LP.res) return; if (LT < LD * .95) LT = LD * .95; else result(); };

// ---------- duraklatma ----------
function pauseHtml() { let e = $('pz'); if (!e) { e = document.createElement('div'); e.id = 'pz'; e.className = 'ui'; LL.appendChild(e); } e.innerHTML = modal(`<h2 class="t">Uçuş durdu</h2><p class="sub">Halka da durdu. Devam edince 3 saniye geri sayım başlar.</p><div class="rw"${A('pset', 'snd')} style="text-align:left;margin-top:16px">${ico('on')}<div><b>Ses</b></div><span class="tgl ${G.set.snd ? '' : 'off'}"></span></div><div class="rw"${A('pset', 'as')} style="text-align:left">${ico('iskele')}<div><b>İniş yardımı</b></div><span class="tgl ${G.assist ? '' : 'off'}"></span></div>${btn('DEVAM ET', '', 'resume').replace('class="', 'style="margin-top:18px" class="')}${btn('Rampaya dön', Q.cost ? 'Yükleme gideri geri gelmez' : '', 'quit', '', 'd m').replace('class="', 'style="margin-top:14px" class="')}`); a11y(e); tr(e); }
function pauseL(on) {
  if (mode !== 'flight' || S.phase === 'over' || on && F.paused) return; F.paused = !!on;
  if (on) { Snd.engine(0); game.classList.remove('fl', 'el'); $('fo').hidden = true; pauseHtml(); LL.style.pointerEvents = 'auto'; F.eng = false; const c = $('cdn'); if (c) c.remove(); F.cd = 0; }
  else { $('pz').remove(); $('fo').hidden = false; game.classList.add('fl'); LL.style.pointerEvents = 'none'; if (S.phase === 'play') { F.cd = 3; const e = document.createElement('div'); e.id = 'cdn'; e.textContent = 3; game.appendChild(e); } last = performance.now(); }
}
function quitL() { S.fin = true; G.seen.tut = 1; flightOff(); save(); go('hangar'); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); Snd.engine(0); if (mode === 'flight' && S && S.phase === 'play') pauseL(1); } else last = performance.now(); }); addEventListener('pagehide', save);

// ---------- müzik: yavaş ve kısık akorlar, tarayıcıda üretilir ----------
const Mus = (() => {
  let ac = null, g = null, on = true, next = 0, i = 0; const CH = [[220, 277.2, 329.6], [185, 220, 277.2], [146.8, 220, 293.7], [164.8, 246.9, 329.6]];
  const tick = () => { if (!ac || !on || ac.state !== 'running') return; while (next < ac.currentTime + 1) { const c = CH[i++ % 4]; if (next < ac.currentTime) next = ac.currentTime + .1; c.forEach((f, n) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = n ? 'sine' : 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, next); v.gain.linearRampToValueAtTime(n ? .05 : .035, next + 1.6); v.gain.linearRampToValueAtTime(0, next + 5.4); o.connect(v); v.connect(g); o.start(next); o.stop(next + 5.5); }); next += 4; } };
  setInterval(tick, 500);
  return { wake() { if (!on) return; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); g = ac.createGain(); g.gain.value = .5; g.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } }, set on(v) { on = v; if (g) g.gain.value = v && !document.hidden ? .5 : 0; if (v && ac) this.wake(); }, get on() { return on; } };
})();
addEventListener('pointerdown', () => { Snd.wake(); Mus.wake(); }, { passive: true }); document.addEventListener('visibilitychange', () => { Mus.on = G.set.mus; });

// ---------- döngü ve açılış ----------
let acc = 0, blind = false;                            // blind: otomatik denemede çizimi atlar
function step(dt, t) {
  if (mode === 'flight') { flightTick(dt, t); if (mode === 'flight' && !F.paused && !blind) renderFlight(); return; }
  if (!BG || blind) return; acc += dt; if (cur !== 'inis' && acc < .03) return; const d = acc; acc = 0; BG(d, t);   // menüler saniyede 30 kare çizilir
}
function frame(now) { requestAnimationFrame(frame); const ms = now - last; last = now; if (paused) return; if (mode === 'flight' || cur === 'inis') pace(ms); step(Math.min(.05, ms / 1000), now / 1000); }
async function boot() {
  await Promise.all(['20px "Russo One"', '700 20px "Baloo 2"', '800 20px "Baloo 2"'].map(f => document.fonts.load(f, 'LUNAITğış'))).catch(() => {}); fit(); addEventListener('resize', fit);
  const s = load(); if (s) G = s; applySet(); applyLang(); if (navigator.onLine === false) G.off = true; else if (G.off) Rules.online(G);
  go('acilis'); paused = false; requestAnimationFrame(t => { last = t; frame(t); });
  const job = [...PLK.map(k => () => { pimg[k + 1600] = PI(k, PBIG); }), ...['u_motor', 'u_saat', 'u_yakit', 'u_isi', 'u_ayak', 'u_bolme', 'astro', 'yuk', 'c1', 'c2', 'c3', 'c4', 'noads', 'hediye'].map(k => () => thumb(k)), ...LKEYS.map(k => () => rk(k, 160, 316, { tilt: -.14, k: 1.04 })), skySprites];
  for (let i = 0; i < job.length; i++) { job[i](); const b = $('ldb'); if (b) b.style.width = 4 + 96 * (i + 1) / job.length + '%'; await new Promise(r => setTimeout(r, 12)); }
  if (window.LUNAIT_TEST) return; await new Promise(r => setTimeout(r, 300)); awayW = Rules.away(G, Date.now());
  if (!G.st.flights) go('giris'); else if (awayW.coin >= 1 && awayW.h >= .05) go('hosgeldin', awayW); else go('hangar');
}
window.lunait = { miss, get G() { return G; }, set G(v) { G = v; }, get S() { return S; }, get F() { return F; }, get cur() { return cur; }, get mode() { return mode; }, get rep() { return rep; }, set rep(v) { rep = v; }, get view() { return view; }, go, step, tap, Rules, Logic, ACTS, SCN, launchL, landPlanet, setDraft: v => { draft = v; }, pause: v => { paused = v; }, get calls() { return R3.info.render; }, blind: v => { blind = v; }, landTo: v => { LT = v; } };
boot();
