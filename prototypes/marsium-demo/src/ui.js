// PROTOTYPE - NOT FOR PRODUCTION
// ---------- ekranlar ----------
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const ICO = {
  ore: '<path d="M12 2l7 7-7 13L5 9z"/><path d="M5 9h14M12 2v20" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.4"/>',
  mal: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/>',
  kol: '<circle cx="12" cy="8" r="5.4"/><path d="M3.5 21c0-5 3.800-7 8.500-7s8.500 2 8.500 7z"/><path d="M9 7.500h6" stroke="rgba(0,0,0,.45)" stroke-width="2.600" stroke-linecap="round"/>',
  rocket: '<path d="M12 1.500c4 3 5 7 5 11l3 4v4l-5-2.500H9L4 20.500v-4l3-4c0-4 1-8 5-11z"/><circle cx="12" cy="9" r="2" fill="rgba(0,0,0,.4)"/>',
  hangar: '<path d="M14.500 3a6 6 0 00-5.800 7.600L2.500 16.800a2 2 0 000 2.900l1.800 1.800a2 2 0 002.900 0l6.200-6.200A6 6 0 0021 7.800l-3.700 3.700-3.500-1.300L12.500 6.700 16.200 3a6 6 0 00-1.700 0z"/>',
  raid: '<circle cx="5" cy="6" r="3.500"/><circle cx="19" cy="6" r="3.500"/><path d="M4 9.500h16l-4 5H8z"/><path d="M12 14.500l3.500 3.500-3.500 5-3.500-5z"/>',
  lock: '<path d="M6 10V7a6 6 0 0112 0v3h1.500v12h-15V10zM9 10h6V7a3 3 0 00-6 0z" fill-rule="evenodd"/>',
  on: '<path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8.500a5 5 0 010 7M18.500 5.500a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  off: '<path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16.500 9.500l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  ori: '<path d="M4 2h7a2 2 0 012 2v5h7a2 2 0 012 2v7a2 2 0 01-2 2H9v-2h11v-7H4a2 2 0 01-2-2V4a2 2 0 012-2z" fill-rule="evenodd"/><path d="M16 2a6 6 0 015 5M21.500 3.500V7h-3.500M7 21a5 5 0 01-4-4.500M2 20v-3.500h3.500" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',
  play: '<path d="M4 3h16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2zm6 5v8l7-4z" fill-rule="evenodd"/>',
  up: '<path d="M12 3l8 9h-5v9H9v-9H4z"/>',
  gem: '<path d="M7 3h10l5 6.500L12 22 2 9.500z"/><path d="M2 9.500h20M7 3l5 19 5-19M7.500 9.500L12 3l4.500 6.500" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.200"/>',
  merkez: '<path d="M10.800 1h2.400v4h-2.400z"/><path d="M5 6h14l-2 5H7z"/><path d="M8 12h8v9H8z"/><path d="M3 19h18v3H3z"/>',
  dron: '<circle cx="5" cy="6" r="3.600"/><circle cx="19" cy="6" r="3.600"/><path d="M4 8.500l8 3 8-3v3l-4 4v3a4 4 0 01-8 0v-3l-4-4z"/>',
  iskele: '<path d="M3 2h3v20H3zM6 6h6v2H6zM6 12h5v2H6z"/><path d="M17 3c3 2.500 3.500 6 3.500 9v5h-7v-5c0-3 .5-6.500 3.500-9zM13 18h8l1 4h-10z"/>',
  shop: '<path d="M4 3h16l2 6a3 3 0 01-5 2 3.400 3.400 0 01-5 0 3.400 3.400 0 01-5 0 3 3 0 01-5-2z"/><path d="M4 13h16v8H4z"/><path d="M13 15h4v6h-4z" fill="rgba(0,0,0,.4)"/>',
  ally: '<circle cx="12" cy="6.500" r="4"/><circle cx="4.800" cy="9" r="3"/><circle cx="19.200" cy="9" r="3"/><path d="M5.500 21c0-5.500 2.500-8.500 6.500-8.500s6.500 3 6.500 8.500z"/><path d="M0 19c0-3.500 1.500-6 5-6-1 1.600-1.500 3.600-1.500 6zM24 19c0-3.500-1.500-6-5-6 1 1.600 1.500 3.600 1.500 6z"/>',
  clock: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1.200 4.500v5l3.600 2.200-1.200 2-4.800-3V6.500z" fill-rule="evenodd"/>',
  eye: '<path d="M12 5c5 0 8.700 4 10 7-1.300 3-5 7-10 7S3.300 15 2 12c1.300-3 5-7 10-7zm0 3a4 4 0 100 8 4 4 0 000-8z" fill-rule="evenodd"/><circle cx="12" cy="12" r="2"/>',
  ok: '<path d="M9.500 19L3 12.500l2.500-2.500 4 4L18.500 5 21 7.500z"/>', bolt: '<path d="M14 1L4 13.500h6L8.500 23 20 9.500h-7z"/>',
  kubbe: '<path d="M3 18a9 9 0 0118 0z"/><path d="M2 18h20v3H2z"/>', maden: '<path d="M10 3h4l5 18h-3.500L12 8 8.500 21H5z"/><circle cx="12" cy="4.500" r="3.500"/>',
  depo: '<path d="M4 8c0-3 3-5 4-5s4 2 4 5v13H4zM13.500 11c0-2 2-4 3.200-4S20 9 20 11v10h-6.500z"/>', sera: '<path d="M12 21v-8C7 13 4 10 4 5c5 0 8 3 8 7 0-5 3-8 8-8 0 6-3 9-8 9"/>', kalkan: '<path d="M12 2l9 3.500V11c0 6-4 9.500-9 11.500C7 20.500 3 17 3 11V5.500z"/>'
};
const ico = (k, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${ICO[k]}</svg>`;
const COIN = '<span class="coin s"></span>', GEM = `<span class="gem">${ico('gem')}</span>`;
// süre yazısı: en büyük iki birim
function dur(ms) { const m = Math.max(1, Math.ceil(ms / 6e4)), h = Math.floor(m / 60), d = Math.floor(h / 24); return d ? `${d} gün${h % 24 ? ` ${h % 24} sa` : ''}` : h ? `${h} sa${m % 60 ? ` ${m % 60} dk` : ''}` : `${m} dk`; }
const WHO = {
  defne: { n: 'Defne Ural', r: 'Liman kulesi', c: ['#ffb24a', '#5a3214', '#ffe2b8'] },
  moon: { n: 'Selin Ardıç', r: 'Selen Birliği', c: ['#dfe6ff', '#3f66d8', '#5fd4ff'] },
  mars: { n: 'Tamar Kaya', r: 'Kızıl Öncüler', c: ['#ffe3cf', '#b8342a', '#ffb052'] },
  pusula: { n: 'PUSULA', r: 'Koloni yapay zekası' }
};
function ava(w) {
  if (w === 'pusula') return `<svg class="ava" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#1d1840"/><circle cx="32" cy="32" r="22" fill="none" stroke="var(--acc)" stroke-width="4"/><path d="M32 13l7 19H25z" fill="#ff5a6a"/><path d="M32 51l7-19H25z" fill="#f4f1ff"/><circle cx="32" cy="32" r="4" fill="#1d1840"/></svg>`;
  const [a, b, v] = WHO[w].c;
  return `<svg class="ava" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="${b}"/><path d="M12 62c0-12 8-17 20-17s20 5 20 17z" fill="${a}"/><circle cx="32" cy="27" r="17" fill="${a}"/><rect x="19" y="19" width="26" height="16" rx="8" fill="#1b1636"/><path d="M23 24c3-3 8-3 11-2" stroke="${v}" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="12" y="23" width="5" height="10" rx="2.500" fill="${v}"/><rect x="47" y="23" width="5" height="10" rx="2.500" fill="${v}"/></svg>`;
}
const D = () => Eco.SIDES[G.side];
// ---------- konuşma balonu ----------
let talkQ = [], talkCb = null;
function talk(list, cb) { talkQ = list.slice(); talkCb = cb || null; nextTalk(); }
function nextTalk() {
  const q = talkQ.shift(), el = $('talk');
  if (!q) { el.hidden = true; const cb = talkCb; talkCb = null; if (cb) cb(); return; }
  const w = WHO[q.w]; el.innerHTML = `${ava(q.w)}<span><b>${w.n}</b><i>${w.r}</i><span class="tx">${esc(q.t)}</span>${q.r ? `<span class="rw">+${fmt(q.r)} ${COIN}${q.gem ? ` +${q.gem} ${GEM}` : ''}</span>` : ''}<em>${talkQ.length ? 'Devam' : 'Tamam'}</em></span>`;
  el.hidden = false; reanim(el, 'in'); Snd.play('ui');
}
$('talk').addEventListener('click', nextTalk);

const jobLeft = k => (Eco.jobOf(G, k) || { left: 0 }).left;
// ---------- alt sayfa ----------
let sheetKind = null, sheetData = null;
const sheetEl = $('sheet');
function openSheet(kind, html, data = null) { sheetKind = kind; sheetData = data; sheetEl.className = 'sheet s-' + kind; sheetEl.innerHTML = html; $('ov').className = 'ov o-' + kind; $('ov').hidden = false; sheetEl.scrollTop = 0; game.classList.toggle('scout', ['raid', 'ally', 'hangar', 'prep'].includes(kind)); game.classList.add('sh'); drawBanner(); }
const LOCKED = ['result', 'raidAsk', 'raidEnd', 'end', 'report', 'away'];
function closeSheet(force) { if ($('ov').hidden || !force && LOCKED.includes(sheetKind)) return false; $('ov').hidden = true; game.classList.remove('scout', 'sh'); if (sheetKind === 'help' && mode === 'flight' && S && S.phase === 'play') countIn(3); HG.key = ''; sheetKind = null; sheetData = null; drawBanner(); return true; }
$('ov').addEventListener('pointerdown', e => { if (e.target === $('ov') && closeSheet()) checkGoals(); });
const head = (t, sub = '') => `<header><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-a="close" type="button" aria-label="Kapat">×</button></header>`;
const pips = (l, n) => `<span class="pips" aria-label="Seviye ${l}/${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</span>`;

// ---------- rota seçimi ----------
const ROUTE_LV = { merkez: 4, kubbe: 4, maden: 3, depo: 3, sera: 3, kalkan: 3, dron: 3, iskele: 3 };
function showRoute() {
  mode = 'route'; document.body.dataset.side = '';
  syncColony('moon', ROUTE_LV, 50, .7); syncColony('mars', ROUTE_LV, 50, .7);
  const card = (k, t) => `<button class="rt ${k}" data-k="${k}" type="button"><b>${Eco.SIDES[k].name}</b><span>${t}</span><em>${ico('ore')} ${Eco.SIDES[k].ore}</em></button>`;
  $('route').innerHTML = `${card('moon', 'Selen Birliği. Hesap bilir, pazarlık sever.')}<h1>Marsium<span>Moon vs Mars</span></h1>${card('mars', 'Kızıl Öncüler. Tozu yutar, ev kurar.')}`;
  $('route').insertAdjacentHTML('beforeend', `<button class="ori ob" type="button">${ico('ori')}<span></span></button>`); drawOri(); $('route').hidden = false; $('hub').hidden = $('flightUI').hidden = true; layout();
}
$('route').addEventListener('click', e => {
  const b = e.target.closest('[data-k]'); if (!b) return; Snd.wake(); Snd.play('go');
  G = Eco.fresh(b.dataset.k); for (const k in thumbs) delete thumbs[k]; $('route').hidden = true; save(); toColony();
  const s = D();
  talk([
    { w: 'defne', t: `Kaptan, burası Liman kulesi. Rotan ${s.name}. Orada bir avuç insan, bir kazma ve çok iyimser bir plan var.` },
    { w: G.side, t: G.side === 'moon' ? `Hoş geldin ortak. Plan şu: ${s.ore} kaz, Dünya'ya sat, şehir kur. Kazmamız var, gerisi sende.` : `Hoş geldin öncü. Burada eve dönmeyi değil, ev yapmayı öğreniyoruz. Önce malzeme lazım.` },
    { w: 'pusula', t: 'Ben PUSULA. İlk seferin yakıtı bedava. İkinciyi sormayın.' }
  ]);
});

// ---------- koloni ----------
// built: yeni biten binalar sahnede tek tek yükselir
let buildQ = [];
function syncMine(built = []) { const b = { ...G.b }; for (const k of built) b[k]--; syncColony(G.side, b, G.pop, G.ore / Eco.oreCap(G), G.jobs.map(j => j.k), Eco.shieldOn(G)); }
function toColony(built = []) {
  mode = 'colony'; world = G.side; S = null; endArrive(); endRaid(); clearFx(); closeSheet(true); Snd.engine(0);
  document.body.dataset.side = G.side; $('flightUI').hidden = true; $('ringW').hidden = true; $('raidUI').hidden = true; $('hub').hidden = false; $('pops').innerHTML = '';
  buildQ = built.slice(); syncMine(built); hub.idle = 9; makeTags(); layout(); drawHub(true); if (!buildQ.length) checkGoals();
}
function raise(k) {
  setBuilding(COLS[G.side], k, G.b[k], true); setJobs(COLS[G.side], G.jobs.map(j => j.k)); burst(tmpV.set(CC.x + SLOT[k][0], 10, CC.z + SLOT[k][1]), 60, 2.4, .5, WORLDS[G.side].dust); Snd.play('build'); buildHold = { k, t: 2.1 }; pop(`${Eco.BUILD[k].name} seviye ${G.b[k]}`, '#4ee07a');
}
const GLINE = [
  { w: 'side', moon: "Kolonistler indi. İlk soruları 'Dönüş bileti var mı?' oldu. Çok güldük.", mars: 'Kolonistler indi. Çantaları boşalttık, içinden bir kolonist daha çıktı.' },
  { w: 'pusula', t: 'Kuyu çalışıyor. Kazmayı emekliye ayırdım. Duygusal bir törendi.' },
  { w: 'defne', t: 'Maden Liman\'da. Alıcı tartıyı iki kez kontrol etti, ikisinde de sen haklıydın.' },
  { w: 'side', moon: 'Kubbe şişti ortak. İçeride kask çıkarılabiliyor, saçlar bir felaket.', mars: 'Kubbe hazır öncü. İçeride hava var, dışarıda karakter.' },
  { w: 'side', moon: 'Kamp köy oldu ortak. Muhtarlık için üç aday var, ikisi PUSULA.', mars: 'Kamp köy oldu öncü. Artık komşumuz var, demek ki gürültü şikâyetimiz de var.' },
  { w: 'pusula', t: 'Roket güçlendi. Eski parçalardan seraya korkuluk yaptım. Burada karga yok, yine de işe yarıyor.' },
  { w: 'defne', t: 'İttifaka hoş geldin. Yardım istemek serbest, çay getirmek zorunlu.' },
  { w: 'defne', t: 'Kervansaray geçti. Birkaç sandık dışında zarar gören yok. Haftaya yine gelir.' },
  { w: 'defne', t: 'Yük istasyona yanaştı. Kapıyı ilk çalışta buldun, bu bir rekor.' },
  { w: 'pusula', t: 'Artık kasabayız. İkinci inşaat ekibi geldi. İlk trafik cezasını rover\'a kestim. İtiraz etti.' },
  { w: 'side', moon: 'Kule dikildi ortak. Artık depoya bakan önce bize bakacak.', mars: 'Kule dikildi öncü. Gelen dronlara önce selam, sonra lazer.' },
  { w: 'defne', t: 'Yeni roket pistte. Çizmeden getir, boyası hâlâ yaş.' },
  { w: 'side', moon: 'Şehir oldu ortak. Dünya\'dan bakınca ışığımız görünüyor. Faturası da öyle.', mars: 'Şehir oldu öncü. Buraya gelirken bir plan vardı, şimdi bir adres var.' },
  { w: 'pusula', t: 'Metropol. İlk gün bir kazmamız vardı. Kazmayı müzeye koydum, bilet 5 coin.' }
];
function checkGoals() {
  if (mode !== 'colony' || !$('talk').hidden || buildHold || buildQ.length || sheetKind) return;
  const i = G.goal, q = Eco.claimGoal(G); if (!q) return;
  const l = GLINE[i], w = l.w === 'side' ? G.side : l.w; Snd.play('win'); save(); drawHub(true);
  talk([{ w, t: l.t || l[G.side], r: q.r, gem: q.gem }], () => { if (i === Eco.GOALS.length - 1 && !G.done) { G.done = true; save(); showEnd(); } else checkGoals(); });
}
let tagEl = {};
function makeTags() { $('tags').innerHTML = Eco.BKEYS.map(k => `<button class="tag" data-k="${k}" type="button"></button>`).join(''); tagEl = {}; for (const b of $('tags').children) tagEl[b.dataset.k] = b; }
$('tags').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) act(b.dataset.k); });
function placeTags() {
  const show = mode === 'colony' && !sheetKind; $('tags').hidden = !show; if (!show) return;
  const W = game.clientWidth, H = game.clientHeight, L = land(), lo = L ? H - 8 : $('dock').offsetTop - 6, hi = L ? 58 : 210, xl = L ? $('stock').offsetWidth + 44 : 34, xr = L ? $('dock').offsetWidth + 44 : 34;
  for (const k of Eco.BKEYS) { tmpV.set(CC.x + SLOT[k][0], (COLS[G.side].top[k] || 14) + 7, CC.z + SLOT[k][1]).project(camH); const el = tagEl[k], x = (tmpV.x * .5 + .5) * W, y = (-tmpV.y * .5 + .5) * H; el.hidden = tmpV.z > 1 || y < hi || y > lo + 20; el.style.transform = `translate(-50%,-100%) translate(${clamp(x, xl, W - xr).toFixed(1)}px,${Math.min(y, lo).toFixed(1)}px)`; }
}
let hubT = 0;
const setH = (el, h) => { if (el._h !== h) { el._h = h; el.innerHTML = h; } };
function drawHub() {
  const now = Date.now(), c = Eco.colony(G), oc = Eco.oreCap(G), pc = Eco.popCap(G), full = G.ore >= oc, s = D();
  $('gn').textContent = short(G.gem);
  setH($('badge'), `<b class="lv num">${c.lv}</b><span><strong>${s.name} ${c.name}</strong><i class="bar"><i style="width:${c.p * 100}%"></i></i></span>`);
  setH($('stock'), `<div class="${full ? 'full' : ''}">${ico('ore', 'o')}<span><b class="num">${fmt(Math.floor(G.ore))}</b><small>${full ? 'depo dolu' : `/ ${fmt(oc)} ${s.ore}`}</small></span></div><div>${ico('mal', 'm')}<span><b class="num">${fmt(G.mal)}</b><small>malzeme</small></span></div><div>${ico('kol', 'k')}<span><b class="num">${fmt(G.pop)}</b><small>/ ${fmt(pc)} kolonist</small></span></div>`);
  const q = Eco.GOALS[G.goal]; $('goal').hidden = !q; if (q) setH($('goal'), `<span><small>Görev ${G.goal + 1}/${Eco.GOALS.length}</small><b>${esc(q.t)}</b><i>${esc(q.how)}</i></span><em>+${q.r} ${COIN}${q.gem ? `<br>+${q.gem} ${GEM}` : ''}</em>`);
  // açık etkiler
  const ch = []; if (Eco.shieldOn(G)) ch.push(`<button data-a="shop" data-k="kalkan" class="on" type="button">${ico('kalkan')}${dur(G.shield - now)}</button>`); else if (G.raid.att.length) ch.push(`<button data-a="shop" data-k="kalkan" class="al" type="button">${ico('kalkan')}Akın bekleniyor</button>`);
  if (G.fx.uretim > now) ch.push(`<button data-a="shop" data-k="guc" type="button">${ico('bolt')}2x ${dur(G.fx.uretim - now)}</button>`); if (G.fx.ekip > 0) ch.push(`<button data-a="shop" data-k="guc" type="button">${ico('clock')}Usta ekip ${G.fx.ekip}</button>`);
  if (Eco.revenge(G)) ch.push(`<button data-a="raid" class="al" type="button">${ico('raid')}İntikam hakkı</button>`);
  setH($('chips'), ch.join(''));
  const rl = Eco.raidLeft(G), ro = Eco.raidOpen(G), wl = Eco.weekLeft(), up = Eco.canUp(G), g = q ? q.go : '', w = Eco.warWeek(G), cl = G.ally && Eco.WAR[w.got] && w.pts >= Eco.WAR[w.got].at;
  const sm = (a, ic, n, sub, dot, lk) => `<button class="sm ${g === a ? 'hint' : ''} ${lk ? 'lk' : ''}" data-a="${a}" type="button">${ico(lk ? 'lock' : ic)}<b>${n}</b><small>${sub}</small>${dot ? `<i class="dot">${dot === true ? '' : dot}</i>` : ''}</button>`;
  setH($('dock'), `<button class="fly ${g === 'supply' ? 'hint' : ''}" data-a="supply" type="button">${ico('kol')}<b>İkmal getir</b><small>Liman'dan ${s.to}</small></button><button class="fly ore ${g === 'mine' ? 'hint' : ''}" data-a="mine" type="button">${ico('ore')}<b>Maden sat</b><small>${s.from} Liman'a</small></button><div class="row">${sm('hangar', 'hangar', 'Hangar', up ? 'Yükselt' : 'Roketler', up)}${sm('raid', 'raid', 'Yağma', !ro ? 'Köy olunca' : rl ? `${rl} hak` : `${wl.d ? wl.d + ' gün' : wl.h + ' sa'}`, ro && (Eco.revenge(G) ? '!' : rl || 0), !ro)}${sm('ally', 'ally', 'İttifak', G.b.merkez < 2 ? 'Köy olunca' : G.ally ? `İstasyon ${Eco.station(G).lv}` : 'Katıl', cl || G.b.merkez > 1 && !G.ally, G.b.merkez < 2)}${sm('shop', 'shop', 'Mağaza', Eco.dailyReady(G) ? 'Hediyen var' : 'Kalkan, güç', Eco.dailyReady(G))}</div>`);
  for (const k of Eco.BKEYS) {
    const st = Eco.buildState(G, k), l = G.b[k], hint = g === k && !st.job, el = tagEl[k], j = st.job; if (!el) continue;
    setH(el, st.locked && !l ? ico('lock') : `${ico(k)}<span class="num">${l || '+'}</span>${j ? `<em><i style="width:${(j.need - j.left) / j.need * 100}%"></i></em>` : st.ok ? `<i class="ar">${ico('up')}</i>` : ''}`);
    el.className = `tag${st.ok ? ' can' : ''}${j ? ' job' : ''}${st.locked && !l ? ' lk' : ''}${hint ? ' hint' : ''}`; el.setAttribute('aria-label', `${Eco.BUILD[k].name}, seviye ${l}${j ? ', inşaat sürüyor' : ''}`);
  }
}
$('dock').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
$('chips').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a, b.dataset.k); });
$('gems').addEventListener('click', () => { if (mode === 'colony' && !LOCKED.includes(sheetKind)) act('shop', 'elmas'); });
$('goal').addEventListener('click', () => { const q = Eco.GOALS[G.goal]; if (q) act(q.go); });
function act(a, k) {
  Snd.wake(); if (!$('talk').hidden) return nextTalk(); Snd.play('ui'); if (buildHold) buildHold.t = 0;
  if (a === 'supply' || a === 'mine') openPrep(a); else if (a === 'hangar') openHangar(); else if (a === 'raid') openRaid(); else if (a === 'ally') openAlly(); else if (a === 'shop') openShop(k); else if (Eco.BUILD[a]) openBuild(a);
}

// ---------- bina ----------
const bname = k => Eco.BUILD[k].name;
function openBuild(k) {
  const B = Eco.BUILD[k], l = G.b[k], st = Eco.buildState(G, k), need = k === 'maden' && l < 5 ? Eco.WORK[l + 1] : 0, j = st.job, lack = st.max ? 0 : Math.max(0, st.cost - G.mal), first = !st.max && st.miss[0], opens = k === 'merkez' && l < 5 ? Eco.BKEYS.filter(q => Eco.UNLOCK[q] === l + 1) : [];
  const req = (ok, t, a) => `<${ok || !a ? 'div' : `button data-a="${a}" type="button"`} class="rq ${ok ? 'ok' : ''}">${ico(ok ? 'ok' : 'lock')}<span>${t}</span>${ok || !a ? '' : '<b>Git</b>'}</${ok || !a ? 'div' : 'button'}>`;
  let h = head(B.name, B.d) + `<div class="lvrow">${pips(l, Eco.BMAX)}<span>${l ? `Seviye ${l}` : 'Henüz kurulmadı'}</span></div><div class="cmp"><div><small>Şimdi</small><b>${B.e(l)}</b></div>${st.max ? '' : `<div class="nx"><small>Seviye ${l + 1}</small><b>${B.e(l + 1)}</b></div>`}</div>`;
  if (opens.length) h += `<p class="dim">Seviye ${l + 1} açar: ${opens.map(bname).join(', ')}${l === 2 ? ' ve ikinci inşaat ekibi' : ''}.</p>`;
  if (k === 'maden' && l && Eco.staff(G) < 1) h += `<p class="warn">Kuyu %${Math.round((.25 + .75 * Eco.staff(G)) * 100)} hızda. Tam hız için ${Eco.WORK[l]} kolonist gerekiyor.</p>`; else if (need && !j) h += `<p class="dim">Seviye ${l + 1} tam hız için ${need} kolonist ister.</p>`;
  if (st.max) h += '<p class="okk">En yüksek seviyede.</p>';
  else if (j) h += `<div class="jobp"><div><b>İnşaat sürüyor</b><span>${j.left} vardiya kaldı</span></div><i class="bar"><i style="width:${(j.need - j.left) / j.need * 100}%"></i></i><small>Roket varınca 1, itici sağlam inince 1 vardiya biter.</small></div><div class="two"><button class="go alt" data-a="help" data-k="${k}" type="button" ${j.help || !G.ally ? 'disabled' : ''}>Yardım iste<small>${!G.ally ? 'ittifak gerekir' : j.help ? 'yardım geldi' : 'ittifaktan 1 vardiya'}</small></button><button class="go gemb" data-a="rush" data-k="${k}" type="button">Hemen bitir<small>${GEM} ${Eco.rushCost(j)} elmas</small></button></div>`;
  else {
    const rs = k === 'merkez' ? Object.entries(Eco.NEED[l + 1]).map(([q, v]) => req(G.b[q] >= v, `${bname(q)} seviye ${v}`, q)) : st.miss.length ? [req(false, `Komuta Merkezi seviye ${st.miss[0].lv}`, 'merkez')] : [];
    if (st.busy && !first) rs.push(req(false, `${Eco.crews(G) > 1 ? 'Bütün ekipler' : 'İnşaat ekibi'} meşgul: ${G.jobs.map(q => bname(q.k)).join(', ')}`, G.jobs[0].k));
    h += (rs.length ? `<div class="rqs">${rs.join('')}</div>` : '') + `<button class="go" data-a="build" data-k="${k}" type="button" ${st.ok ? '' : 'disabled'}>${l ? 'Yükselt' : 'Kur'}<small>${ico('mal')} ${st.cost} malzeme${st.time ? ` · ${ico('clock')} ${st.time} vardiya` : ' · hemen biter'}</small></button>${lack && !first ? `<button class="lnk" data-a="supply" type="button">${lack} malzeme eksik. Liman'dan getir</button>` : st.time && !first ? '<p class="dim c">Roket varınca 1, itici sağlam inince 1 vardiya biter. Saat beklemezsin.</p>' : ''}`;
  }
  openSheet('build', h, k);
}

// ---------- sefer hazırlığı ----------
let PR = null;
function openPrep(dir) {
  if (dir === 'mine' && G.ore < 1) { pop('Depoda maden yok, kuyu kazsın', '#ff8a3d'); Snd.play('no'); return; }
  if (dir === 'ally' && G.mal < 1) { pop("Depoda malzeme yok, önce Liman'dan getir", '#ff8a3d'); Snd.play('no'); return; }
  Eco.fixSel(G); PR = Eco.suggest(G, dir); drawPrep();
}
function drawPrep() {
  const dir = PR.dir, s = D(), sl = (k, n, ic) => `<label class="sl"><span>${ico(ic, ic[0])} ${n}</span><b class="num" id="v-${k}"></b><input id="r-${k}" type="range" min="0" step="1" data-k="${k}"></label>`;
  const rk = Object.entries(Eco.ROCKETS).map(([k, r]) => { const own = Eco.ownRocket(G, k); return `<button class="ch ${PR.rocket === k ? 'on' : ''} ${own ? '' : 'lk'}" data-a="${own ? 'pr' : 'hangar'}" data-k="${k}" type="button"><b>${r.name}</b><small>${own ? `${Eco.cap(G, k)} yer · ${Eco.ups(G, k).kademe} kademe` : `${ico('lock')} ${fmt(r.price)} coin`}</small></button>`; }).join('');
  const bk = Object.entries(Eco.BOOSTERS).map(([k, b]) => { const n = Eco.liveBoosters(G, k), lf = b.base ? [] : G.boosters[k].filter(v => v > 0); return `<button class="ch ${PR.booster === k ? 'on' : ''} ${n ? '' : 'lk'}" data-a="${n ? 'pb' : 'hangar'}" data-k="${k}" data-t="itici" type="button"><b>${b.name.replace(' itici', '')}</b><small>${b.base ? 'hep var' : n ? `${Math.min(...lf)}/5 ömür` : `${ico('lock')} hangarda`}</small></button>`; }).join('');
  const T = { supply: ['İkmal seferi', `Liman'dan ${s.to}`], mine: ['Maden seferi', `${s.from} Liman'a, birim başına ${Eco.T.ORE_PRICE} coin`], ally: ['İttifak seferi', `${s.from} yörüngedeki istasyona`] }[dir];
  const bo = [['nisan', 'sefer'], ['parasut', 'koruma']].filter(([k]) => G.items[k] || G.fx[k]).map(([k, u]) => `<button class="bo ${G.fx[k] ? 'on' : ''}" data-a="useP" data-k="${k}" type="button" ${G.items[k] ? '' : 'disabled'}><img src="${thumb(k)}" alt=""><span><b>${Eco.ITEMS[k].name}</b><small>${G.fx[k] ? `açık, ${G.fx[k]} ${u}` : `${G.items[k]} adet, dokun kullan`}</small></span></button>`).join('');
  const sc = sheetKind === 'prep' ? sheetEl.scrollTop : 0; showRocket(PR.rocket, PR.booster);
  openSheet('prep', head(...T) + `<h3>Roket</h3><div class="chs">${rk}</div><div class="hh"><h3>${G.assist ? 'İtici' : `İtici: sen indir, iniş coini ${Eco.T.MANUAL} kat`}</h3><button class="asw" data-a="asst" type="button" aria-pressed="${G.assist}">İniş yardımı <span class="tgl ${G.assist ? '' : 'off'}"></span></button></div><div class="chs">${bk}</div>${bo ? `<div class="bos">${bo}</div>` : ''}<h3 class="hy">Yük</h3><div class="sls">${dir === 'supply' ? sl('kol', 'Kolonist', 'kol') + sl('mal', 'Malzeme', 'mal') : dir === 'ally' ? sl('mal', 'Malzeme', 'mal') : sl('ore', s.ore, 'ore')}</div><div class="load"><i id="ldf"></i><em></em></div><div class="risk" id="risk"></div><div class="sum" id="sum"></div><button class="go" data-a="launch" id="goL" type="button">Fırlat<small id="goS"></small></button>`); sheetEl.scrollTop = sc;
  for (const i of sheetEl.querySelectorAll('input')) i.addEventListener('input', () => { setLoad(i.dataset.k, +i.value); });
  refreshPrep();
}
// kaydırıcılar birbirini ve cüzdanı aşamaz
function setLoad(k, v) {
  const l = Eco.limits(G, PR.dir, PR.rocket), P = Eco.T.PRICE; PR[k] = Math.max(0, Math.min(v, l[k]));
  if (PR.dir === 'supply') { const o = k === 'kol' ? 'mal' : 'kol'; PR[o] = Math.max(0, Math.min(PR[o], l[o], l.room - PR[k], Math.floor((l.money - PR[k] * P[k]) / P[o]))); }
  refreshPrep();
}
const RTXT = ['Hafif yük, birkaç hata affeder.', 'Dolu yük, çoğu ayırma iyi olmalı.', 'Aşırı yük, neredeyse her ayırma iyi olmalı.', 'Çılgın yük, ancak kusursuz seri kurtarır.'];
function refreshPrep() {
  const l = Eco.limits(G, PR.dir, PR.rocket), load = Eco.loadOf(PR), cap = Eco.cap(G, PR.rocket), rk = Eco.risk(Eco.power(G, PR)), fee = Eco.fuelFee(G, PR.rocket, PR.dir), cost = Eco.buyCost(PR);
  for (const k of { supply: ['kol', 'mal'], mine: ['ore'], ally: ['mal'] }[PR.dir]) { const i = $('r-' + k); i.max = Math.max(1, l[k]); i.disabled = !l[k]; i.value = PR[k]; $('v-' + k).textContent = fmt(PR[k]); i.style.setProperty('--p', (l[k] ? PR[k] / l[k] * 100 : 0) + '%'); }
  $('ldf').style.width = Math.min(100, load / l.room * 100) + '%'; const lb = sheetEl.querySelector('.load'); lb.dataset.r = rk.k; lb.style.setProperty('--cp', cap / l.room * 100 + '%');
  $('risk').dataset.r = rk.k; $('risk').innerHTML = `<b>${rk.t}</b><span>${load}/${cap} yer${load > cap ? ', kapasite aşıldı' : ''}. ${RTXT[rk.k]}</span>`;
  $('sum').innerHTML = PR.dir === 'supply' ? `<span>Yük bedeli ve yakıt</span><b>${fmt(cost + fee)} ${COIN}</b><span>Ulaşırsa ödeme</span><b class="gn">+${fmt(Eco.payout(PR, fee))} ${COIN}</b>${!l.kol && G.pop >= Eco.popCap(G) ? '<p>Kolonistlere yer yok. Yaşam kubbesini büyüt.</p>' : ''}` : PR.dir === 'ally' ? `<span>Ulaşırsa ödeme</span><b class="gn">+${fmt(Eco.payout(PR, fee))} ${COIN}</b><span>Hafta puanı</span><b class="gn">+${fmt(load * 3)}</b><span>Yakıt</span><b>${fee ? fmt(fee) + ' ' + COIN : 'bedava'}</b>` : `<span>Ulaşırsa</span><b class="gn">+${fmt(PR.ore * Eco.T.ORE_PRICE)} ${COIN}</b><span>Yakıt</span><b>${fee ? fmt(fee) + ' ' + COIN : 'bedava'}</b>`;
  $('goL').disabled = load < 1 || G.coin < fee + cost; $('goS').innerHTML = G.coin < fee ? 'yakıta coin yetmiyor, Serçe seç' : load < 1 ? PR.dir === 'supply' && G.coin < Eco.T.PRICE.mal + fee ? 'coin yetmiyor, önce maden sat' : 'önce yük koy' : PR.dir === 'supply' ? `toplam ${fmt(fee + cost)} coin` : PR.dir === 'ally' ? `${fmt(load)} malzeme istasyona` : `${fmt(load)} ${D().ore} yola çıkar`;
}
function launch() {
  G.sel.rocket = PR.rocket; G.sel.booster = PR.booster; const m = Eco.start(G, PR); if (!m) { Snd.play('no'); return; }
  closeSheet(true); save(); mode = 'flight'; $('hub').hidden = true; $('tags').hidden = true; $('flightUI').hidden = false; $('pops').innerHTML = ''; newFlight(m); layout(); Snd.play('ui');
}

// ---------- sefer sonucu ----------
const JOKE = {
  boom: ['Roket patladı. İyi tarafından bak, artık çok daha hafif.', 'Roketi bulduk. Birkaç yerde birden.'],
  slow: ['Yörüngeye az kaldı. Yük şu an okyanusta tatil yapıyor.', 'Hız yetmedi. Yerçekimi bugün çok ısrarcıydı.'],
  crash: ['Yük ulaştı ama itici piste değil krateri kazmaya indi.', 'İtici indi. Hepsi aynı anda değil.'],
  good: ['Her şey yolunda. Raporda yazacak kötü bir şey bulamadım, rahatsız oldum.', 'Temiz sefer. Bunu kutlamak için bir ışığı yaktım. Sonra söndürdüm, fatura.']
};
let lastRep = null;
function finishFlight() {
  S.fin = true;                                       // sefer bir kez hesaplanır
  const a = S.asc, b = S.bst, arrived = a.mode === 'done' && a.result === 'orbit';
  const r = lastRep = Eco.finish(G, MS, { boom: a.mode === 'boom', arrived, landed: b.pts > 0, coins: S.coins, V: a.V, need: C.ORBIT, alt: a.A, score: S.score });
  r.score = S.score; r.b = b; r.hits = a.hits; r.V = a.V; S.coins = 0; save();
  $('flightUI').hidden = $('ringW').hidden = true; Snd.engine(0);
  if (arrived) { syncMine(r.built); startArrive(MS, showResult); } else showResult();
}
function showResult() {
  const r = lastRep, m = MS, B = Eco.BOOSTERS[m.booster], Rk = Eco.ROCKETS[m.rocket], rows = [];
  const kus = r.hits.filter(q => q === 'perfect').length, guz = r.hits.filter(q => q === 'great').length, iyi = r.hits.filter(q => q === 'good').length;
  if (r.sale) rows.push([`${fmt(m.ore)} ${oreName()} satıldı`, `+${fmt(r.sale)}`, 'gn']);
  if (r.arrived && m.kol) rows.push(['Kolonist katıldı', `+${m.kol}`, 'gn']);
  if (r.arrived && m.mal) rows.push([m.dir === 'ally' ? 'Malzeme istasyonda' : 'Malzeme depoda', `+${m.mal}`, 'gn']);
  if (r.pay) rows.push(['Teslimat ödemesi', `+${fmt(r.pay)}`, 'gn']);
  if (r.speed) rows.push(['Hız primi', `+${fmt(r.speed)}`]);
  rows.push([`Ustalık: ${[[kus, 'mükemmel'], [guz, 'harika'], [iyi, 'iyi']].filter(q => q[0]).map(q => q.join(' ')).join(', ') || 'yok'}`, `+${fmt(r.skill)}`]);
  if (m.fee) rows.push(['Yakıt', `-${fmt(m.fee)}`, 'dim']); if (m.cost) rows.push(['Yük bedeli', `-${fmt(m.cost)}`, 'dim']);
  if (!r.arrived) rows.push([cargoText(m), r.saved ? 'paraşütle kurtuldu' : 'kayboldu', r.saved ? 'gn' : 'bd']);
  if (r.boom) rows.push([Rk.name, r.lostRocket ? 'kaybedildi, yükseltmeleri kaldı' : r.saved && !Rk.base ? 'paraşütle kurtuldu' : 'garajda yenisi var', r.lostRocket ? 'bd' : 'dim']);
  rows.push([B.name, r.landed ? `${LTXT[r.b.result].toLocaleLowerCase('tr-TR')}, ${Math.round(r.b.touch.r)} m` : r.lostBooster ? 'kaybedildi' : 'yenisi geldi', r.landed ? 'gn' : 'bd']);
  if (man.used && r.landed) rows.push(['Elle iniş', `iniş coini ${Eco.T.MANUAL} kat`, 'gn']);
  if (!B.base && r.landed) rows.push(['İtici ömrü', r.deadBooster ? 'bitti, hangarda yenile' : `${m.bLeft}/5 kaldı`, r.deadBooster ? 'bd' : 'dim']);
  for (const k of r.built) rows.push([`${bname(k)} seviye ${G.b[k]}`, 'inşaat bitti', 'gn']); if (r.jobs > r.built.length && r.work) rows.push(['İnşaat', `${r.work} vardiya ilerledi`, 'gn']);
  if (G.b.merkez > 1 && r.pts) rows.push(['Ay-Mars haftası', `+${fmt(r.pts)} puan`]);
  const t = r.boom ? 'Roket patladı' : !r.arrived ? 'Hız yetmedi' : m.dir === 'mine' ? 'Maden satıldı' : m.dir === 'ally' ? 'İstasyona yanaştın' : 'İkmal ulaştı', jk = JOKE[r.boom ? 'boom' : !r.arrived ? 'slow' : r.landed ? 'good' : 'crash'];
  $('pops').innerHTML = '';
  openSheet('result', `<h2 class="${r.arrived ? 'gn' : 'bd'}">${t}</h2><div class="big num"><span id="rtot">+${fmt(r.total)}</span> <span class="coin"></span></div>${r.record ? `<p class="rec">Yeni irtifa rekoru: ${fmt(G.high)} km</p>` : ''}<dl>${rows.map(x => `<dt>${esc(x[0])}</dt><dd class="${x[2] || ''}">${esc(x[1])}</dd>`).join('')}</dl><div class="joke">${ava('pusula')}<p>${esc(jk[G.st.flights % jk.length])}</p></div><div class="acts">${r.total > 0 ? `<button class="go adb" data-a="ad2" type="button">${ico('play')} Reklam izle, coini 2 katla</button>` : ''}<button class="go" data-a="home" type="button">Koloniye dön</button></div>`, r.built);
  Snd.play(r.arrived ? 'coin' : 'bad');
}

// ---------- hangar ----------
let htab = 'guc', hsel = '';                         // hsel: yükseltilen roket
function openHangar(t) { if (t) htab = t; if (sheetKind !== 'hangar') hsel = G.sel.rocket; drawHangar(); }
function drawHangar(grow) {
  if (!hsel || !Eco.ownRocket(G, hsel)) hsel = 'serce'; const U = Eco.ups(G, hsel); showRocket(hsel, G.sel.booster, grow);
  const tabs = [['guc', 'Güçlendir'], ['roket', 'Roketler'], ['itici', 'İticiler']], st = sheetKind === 'hangar' ? sheetEl.scrollTop : 0; let h = '';
  if (htab === 'guc') h = `<div class="chs hs">${Eco.RKEYS.map(k => { const own = Eco.ownRocket(G, k); return `<button class="ch ${k === hsel ? 'on' : ''} ${own ? '' : 'lk'}" data-a="${own ? 'hs' : 'tab'}" data-k="${own ? k : 'roket'}" type="button"><b>${Eco.ROCKETS[k].name}</b><small>${own ? `${Eco.ups(G, k).kademe} kademe` : `${ico('lock')} satın al`}</small></button>`; }).join('')}</div><p class="dim">Yükseltmeler yalnız ${Eco.ROCKETS[hsel].name} roketine işler.</p>` + Object.entries(Eco.UPG).map(([k, u]) => { const l = U[k], c = Eco.nextUp(G, k, hsel), mx = c === null; return `<div class="it ${k === 'kademe' ? 'kd' : ''}"><div><b>${u.name}</b>${pips(l, k === 'kademe' ? Eco.KMAX : 5)}<small>${u.d}. ${mx ? u.e(l) : `Sıradaki ${u.e(l + 1)}`}</small></div>${mx ? '<span class="mx">Tamam</span>' : `<button class="buy" data-a="up" data-k="${k}" type="button" ${G.coin >= c ? '' : 'disabled'}>${COIN}${fmt(c)}</button>`}</div>`; }).join('');
  if (htab === 'roket') h = Object.entries(Eco.ROCKETS).map(([k, r]) => `<div class="it"><img class="th" src="${thumb('r_' + k)}" alt=""><div><b>${r.name}</b><em>${r.base ? 'hep senin' : G.rockets[k] ? `${G.rockets[k]} adet` : 'yok'}</em><small>${Eco.cap(G, k)} yer, ${Eco.ups(G, k).kademe} kademe, sefer yakıtı ${r.fuel} coin. ${r.d}</small></div>${r.base ? '' : `<button class="buy" data-a="br" data-k="${k}" type="button" ${G.coin >= r.price ? '' : 'disabled'}>${COIN}${fmt(r.price)}</button>`}</div>`).join('');
  if (htab === 'itici') h = Object.entries(Eco.BOOSTERS).map(([k, b]) => { const a = b.base ? [] : G.boosters[k], dead = Eco.deadIdx(G, k) >= 0; return `<div class="it"><img class="th" src="${thumb('b_' + k)}" alt=""><div><b>${b.name}</b><em>${b.base ? 'hep senin' : a.length ? `${a.length} adet` : 'yok'}</em><small>${b.d}</small>${a.length ? `<div class="lives">${a.map(v => `<span class="${v ? '' : 'dead'}">${pips(v, 5)}</span>`).join('')}</div>` : ''}${dead ? `<div class="two"><button class="buy" data-a="rn" data-k="${k}" type="button" ${G.coin >= Eco.renewCost(k) ? '' : 'disabled'}>Yenile ${COIN}${Eco.renewCost(k)}</button><button class="buy alt" data-a="sl" data-k="${k}" type="button">Sat +${Eco.sellGain(k)}</button></div>` : ''}</div>${b.base ? '' : `<button class="buy" data-a="bb" data-k="${k}" type="button" ${G.coin >= b.price ? '' : 'disabled'}>${COIN}${fmt(b.price)}</button>`}</div>`; }).join('') + '<p class="dim">Satın alınan itici 5 sefer dayanır. Ömrü bitince yenileyebilir ya da satabilirsin. Kötü inerse kaybolur.</p>';
  openSheet('hangar', head('Hangar') + `<nav>${tabs.map(([k, n]) => `<button class="${k === htab ? 'on' : ''}" data-a="tab" data-k="${k}" type="button">${n}</button>`).join('')}</nav>${h}`); sheetEl.scrollTop = st;
}

function showEnd() { openSheet('end', `<h2 class="gn">Metropolü kurdun!</h2><p>${D().at} bir avuç insanla başladın, şimdi ışıkları Dünya'dan görünen bir metropolün var.</p><dl><dt>Sefer</dt><dd>${G.st.flights}</dd><dt>Sağlam inen itici</dt><dd>${G.st.landed}</dd><dt>Satılan ${D().ore}</dt><dd>${fmt(G.st.sold)}</dd><dt>İrtifa rekoru</dt><dd>${fmt(G.high)} km</dd></dl><button class="go" data-a="stay" type="button">Büyütmeye devam et</button>`); Snd.play('win'); }

sheetEl.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const a = t.dataset.a, k = t.dataset.k; Snd.wake();
  const buy = ok => { Snd.play(ok ? 'buy' : 'no'); if (ok) { save(); drawHangar(); drawHub(); } };
  if (a === 'close' || a === 'stay') { closeSheet(true); Snd.play('ui'); checkGoals(); }
  else if (a === 'build') { const st = Eco.build(G, k); if (st) { closeSheet(true); if (st.done) raise(k); else { setJobs(COLS[G.side], G.jobs.map(j => j.k)); Snd.play('build'); buildHold = { k, t: 1.7 }; pop(`İskele kuruldu: ${jobLeft(k)} vardiya`, '#ffd23f'); } save(); drawHub(); } }
  else if (a === 'help') { const l = Eco.askHelp(G, k); if (l) { const m = Eco.mates(G).filter(q => !q.me)[G.st.flights % 5]; pop(`${m.n} yardıma geldi: 1 vardiya bitti`, '#4ee07a'); Snd.play('buy'); save(); if (l.length) { closeSheet(true); raise(k); } else openBuild(k); drawHub(); } }
  else if (a === 'rush') { const c = Eco.rushCost(Eco.jobOf(G, k)); if (G.gem < c) return needGem(c); if (Eco.rush(G, k)) { Snd.play('gem'); save(); closeSheet(true); raise(k); drawHub(); } }
  else if (Eco.BUILD[a]) { Snd.play('ui'); openBuild(a); }
  else if (a === 'useP') { if (Eco.useItem(G, k)) { Snd.play('gem'); save(); const o = { ...PR }; drawPrep(); PR = o; refreshPrep(); } }
  else if (a === 'pr') { PR.rocket = k; const l = Eco.limits(G, PR.dir, k); if (PR.dir === 'mine') PR.ore = Math.min(l.ore, Eco.cap(G, k)); else if (PR.dir === 'ally') PR.mal = Math.min(l.mal, Eco.cap(G, k)); else { G.sel.rocket = k; const s = Eco.suggest(G, PR.dir); PR.kol = s.kol; PR.mal = s.mal; } Snd.play('ui'); drawPrep(); }
  else if (a === 'pb') { PR.booster = k; Snd.play('ui'); drawPrep(); }
  else if (a === 'launch') launch();
  else if (a === 'supply') openPrep('supply');
  else if (a === 'hangar') openHangar(t.dataset.t || 'roket');
  else if (a === 'tab') { htab = k; Snd.play('ui'); sheetEl.scrollTop = 0; drawHangar(); }
  else if (a === 'hs') { hsel = k; Snd.play('ui'); drawHangar(); }
  else if (a === 'up') { const ok = Eco.upgrade(G, k, hsel); Snd.play(ok ? k === 'kademe' ? 'build' : 'buy' : 'no'); if (ok) { save(); drawHangar(k === 'kademe'); drawHub(); if (k === 'kademe') pop(`${Eco.ROCKETS[hsel].name} büyüdü: ${Eco.ups(G, hsel).kademe} kademe`, '#4ee07a'); } }
  else if (a === 'br') { const ok = Eco.buyRocket(G, k); if (ok) hsel = k; buy(ok); } else if (a === 'bb') buy(Eco.buyBooster(G, k));
  else if (a === 'rn') buy(Eco.renewBooster(G, k)); else if (a === 'sl') buy(Eco.sellBooster(G, k));
  else if (a === 'home') { const b = Array.isArray(sheetData) ? sheetData : []; closeSheet(true); toColony(b); }
  else if (ACT[a]) ACT[a](k, t);
  else if (a === 'wipe') { if (t.dataset.s) { try { localStorage.removeItem(SAVE); } catch (_) {} G = null; closeSheet(true); showRoute(); } else { t.dataset.s = 1; t.textContent = 'Emin misin? Bütün koloni silinir'; } }
});
$('help').addEventListener('click', () => { if (['raid', 'arrive', 'defend'].includes(mode) || LOCKED.includes(sheetKind)) return; Snd.play('ui'); Snd.engine(0); openSheet('help', $('helpT').innerHTML + `<button class="go" data-a="close" type="button">Anladım</button>${mode === 'colony' ? '<h3>Demo araçları</h3><div class="dt"><button class="buy alt" data-a="dAway" type="button">8 saat sonra dön</button><button class="buy alt" data-a="dCoin" type="button">+5.000 coin</button><button class="buy alt" data-a="dGem" type="button">+500 elmas</button><button class="buy alt" data-a="dCity" type="button">Koloniyi büyüt</button></div><button class="lnk" data-a="wipe" type="button">Baştan başla, yeniden Ay ya da Mars seç</button>' : ''}`); });
function drawSnd() { $('snd').innerHTML = ico(Snd.on ? 'on' : 'off'); }
$('snd').addEventListener('click', () => { Snd.on = !Snd.on; try { localStorage.setItem('coc-ses', Snd.on ? '1' : '0'); } catch (e) {} drawSnd(); Snd.play('ui'); });
function layout() { $('game').dataset.mode = mode; drawBanner(); }
