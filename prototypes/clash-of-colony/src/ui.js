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
  up: '<path d="M12 3l8 9h-5v9H9v-9H4z"/>',
  kubbe: '<path d="M3 18a9 9 0 0118 0z"/><path d="M2 18h20v3H2z"/>', maden: '<path d="M10 3h4l5 18h-3.500L12 8 8.500 21H5z"/><circle cx="12" cy="4.500" r="3.500"/>',
  depo: '<path d="M4 8c0-3 3-5 4-5s4 2 4 5v13H4zM13.500 11c0-2 2-4 3.200-4S20 9 20 11v10h-6.500z"/>', sera: '<path d="M12 21v-8C7 13 4 10 4 5c5 0 8 3 8 7 0-5 3-8 8-8 0 6-3 9-8 9"/>', kalkan: '<path d="M12 2l9 3.500V11c0 6-4 9.500-9 11.500C7 20.500 3 17 3 11V5.500z"/>'
};
const ico = (k, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${ICO[k]}</svg>`;
const COIN = '<span class="coin s"></span>';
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
  const w = WHO[q.w]; el.innerHTML = `${ava(q.w)}<span><b>${w.n}</b><i>${w.r}</i><span class="tx">${esc(q.t)}</span>${q.r ? `<span class="rw">+${fmt(q.r)} ${COIN}</span>` : ''}<em>${talkQ.length ? 'Devam' : 'Tamam'}</em></span>`;
  el.hidden = false; reanim(el, 'in'); Snd.play('ui');
}
$('talk').addEventListener('click', nextTalk);

// ---------- alt sayfa ----------
let sheetKind = null, sheetData = null;
const sheetEl = $('sheet');
function openSheet(kind, html, data = null) { sheetKind = kind; sheetData = data; sheetEl.className = 'sheet s-' + kind; sheetEl.innerHTML = html; sheetEl.scrollTop = 0; $('ov').className = 'ov o-' + kind; $('ov').hidden = false; }
const LOCKED = ['result', 'raidAsk', 'raidEnd', 'end'];
function closeSheet(force) { if ($('ov').hidden || !force && LOCKED.includes(sheetKind)) return false; $('ov').hidden = true; sheetKind = null; return true; }
$('ov').addEventListener('pointerdown', e => { if (e.target === $('ov')) closeSheet(); });
const head = (t, sub = '') => `<header><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-a="close" type="button" aria-label="Kapat">×</button></header>`;
const pips = (l, n) => `<span class="pips" aria-label="Seviye ${l}/${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</span>`;

// ---------- rota seçimi ----------
function showRoute() {
  mode = 'route'; document.body.dataset.side = '';
  syncColony('moon', { kubbe: 3, maden: 3, depo: 3, sera: 2, kalkan: 2 }, 50, .7); syncColony('mars', { kubbe: 3, maden: 3, depo: 3, sera: 2, kalkan: 2 }, 50, .7);
  const card = (k, t) => `<button class="rt ${k}" data-k="${k}" type="button"><b>${Eco.SIDES[k].name}</b><span>${t}</span><em>${ico('ore')} ${Eco.SIDES[k].ore}</em></button>`;
  $('route').innerHTML = `${card('moon', 'Selen Birliği. Hesap bilir, pazarlık sever.')}<h1><span>Clash of</span> Colony</h1>${card('mars', 'Kızıl Öncüler. Tozu yutar, ev kurar.')}`;
  $('route').hidden = false; $('hub').hidden = $('flightUI').hidden = true; layout();
}
$('route').addEventListener('click', e => {
  const b = e.target.closest('[data-k]'); if (!b) return; Snd.wake(); Snd.play('go');
  G = Eco.fresh(b.dataset.k); $('route').hidden = true; save(); toColony();
  const s = D();
  talk([
    { w: 'defne', t: `Kaptan, burası Liman kulesi. Rotan ${s.name}. Orada bir avuç insan, bir kazma ve çok iyimser bir plan var.` },
    { w: G.side, t: G.side === 'moon' ? `Hoş geldin ortak. Plan şu: ${s.ore} kaz, Dünya'ya sat, şehir kur. Kazmamız var, gerisi sende.` : `Hoş geldin öncü. Burada eve dönmeyi değil, ev yapmayı öğreniyoruz. Önce malzeme lazım.` },
    { w: 'pusula', t: 'Ben PUSULA. İlk seferin yakıtı bedava. İkinciyi sormayın.' }
  ]);
});

// ---------- koloni ----------
function toColony(msg) {
  mode = 'colony'; world = G.side; S = null; endArrive(); endRaid(); clearFx(); closeSheet(true); Snd.engine(0);
  document.body.dataset.side = G.side; $('flightUI').hidden = true; $('ringW').hidden = true; $('raidUI').hidden = true; $('hub').hidden = false; $('pops').innerHTML = '';
  syncColony(G.side, G.b, G.pop, G.ore / Eco.oreCap(G)); hub.idle = 9; makeTags(); layout(); drawHub(true); checkGoals();
}
const GLINE = [
  { w: 'side', moon: "Kolonistler indi. İlk soruları 'Dönüş bileti var mı?' oldu. Çok güldük.", mars: 'Kolonistler indi. Çantaları boşalttık, içinden bir kolonist daha çıktı.' },
  { w: 'pusula', t: 'Kuyu çalışıyor. Kazmayı emekliye ayırdım. Duygusal bir törendi.' },
  { w: 'defne', t: 'Maden Liman\'da. Alıcı tartıyı iki kez kontrol etti, ikisinde de sen haklıydın.' },
  { w: 'pusula', t: 'Roket güçlendi. Eski parçalardan seraya korkuluk yaptım. Ay\'da ve Mars\'ta karga yok, yine de işe yarıyor.' },
  { w: 'defne', t: 'Kervansaray geçti. Birkaç sandık dışında zarar gören yok. Haftaya yine gelir.' },
  { w: 'side', moon: 'Kamp köy oldu ortak. Muhtarlık için üç aday var, ikisi PUSULA.', mars: 'Kamp köy oldu öncü. Artık komşumuz var, demek ki gürültü şikâyetimiz de var.' },
  { w: 'defne', t: 'Yeni roket pistte. Çizmeden getir, boyası hâlâ yaş.' },
  { w: 'pusula', t: 'Artık kasabayız. İlk trafik cezasını rover\'a kestim. İtiraz etti.' },
  { w: 'side', moon: 'Şehir oldu ortak. Dünya\'dan bakınca ışığımız görünüyor. Faturası da öyle.', mars: 'Şehir oldu öncü. Buraya gelirken bir plan vardı, şimdi bir adres var.' }
];
function checkGoals() {
  if (mode !== 'colony' || !$('talk').hidden) return;
  const i = G.goal, q = Eco.claimGoal(G); if (!q) return;
  const l = GLINE[i], w = l.w === 'side' ? G.side : l.w; Snd.play('win'); save(); drawHub(true);
  talk([{ w, t: l.t || l[G.side], r: q.r }], () => { if (i === Eco.GOALS.length - 1 && !G.done) { G.done = true; save(); showEnd(); } else checkGoals(); });
}
let tagEl = {};
function makeTags() { $('tags').innerHTML = Eco.BKEYS.map(k => `<button class="tag" data-k="${k}" type="button"></button>`).join(''); tagEl = {}; for (const b of $('tags').children) tagEl[b.dataset.k] = b; }
$('tags').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) openBuild(b.dataset.k); });
function placeTags() {
  const show = mode === 'colony' && !sheetKind; $('tags').hidden = !show; if (!show) return;
  const W = game.clientWidth, H = game.clientHeight;
  for (const k of Eco.BKEYS) { tmpV.set(CC.x + SLOT[k][0], (COLS[G.side].top[k] || 14) + 6, CC.z + SLOT[k][1]).project(camH); const el = tagEl[k], x = (tmpV.x * .5 + .5) * W, y = (-tmpV.y * .5 + .5) * H; el.hidden = tmpV.z > 1 || y < 150; el.style.transform = `translate(-50%,-100%) translate(${clamp(x, 44, W - 44).toFixed(1)}px,${y.toFixed(1)}px)`; }
}
let hubT = 0, hubKey = '';
const setH = (el, h) => { if (el._h !== h) { el._h = h; el.innerHTML = h; } };
function drawHub(force) {
  const c = Eco.colony(G), oc = Eco.oreCap(G), pc = Eco.popCap(G), full = G.ore >= oc, s = D();
  setH($('badge'), `<b class="lv num">${c.lv}</b><span><strong>${s.name} ${c.name}</strong><i class="bar"><i style="width:${c.next ? (c.n - c.from) / (c.next[0] - c.from) * 100 : 100}%"></i></i></span>`);
  setH($('stock'), `<div class="${full ? 'full' : ''}">${ico('ore', 'o')}<span><b class="num">${fmt(Math.floor(G.ore))}</b><small>${full ? 'depo dolu' : `/ ${fmt(oc)} ${s.ore}`}</small></span></div><div>${ico('mal', 'm')}<span><b class="num">${fmt(G.mal)}</b><small>malzeme</small></span></div><div>${ico('kol', 'k')}<span><b class="num">${fmt(G.pop)}</b><small>/ ${fmt(pc)} kolonist</small></span></div>`);
  const q = Eco.GOALS[G.goal]; $('goal').hidden = !q; if (q) setH($('goal'), `<span><small>Görev ${G.goal + 1}/${Eco.GOALS.length}</small><b>${esc(q.t)}</b><i>${esc(q.how)}</i></span><em>+${q.r} ${COIN}</em>`);
  const rr = Eco.raidReady(G), ro = Eco.raidOpen(G), wl = Eco.weekLeft(), up = Object.keys(G.up).some(k => G.up[k] < Eco.UCOST.length && G.coin >= Eco.UCOST[G.up[k]]);
  const g = q ? q.go : '';
  setH($('dock'), `<button class="fly ${g === 'supply' ? 'hint' : ''}" data-a="supply" type="button">${ico('kol')}<b>İkmal getir</b><small>Liman'dan ${s.to}</small></button><button class="fly ore ${g === 'mine' ? 'hint' : ''}" data-a="mine" type="button">${ico('ore')}<b>Maden sat</b><small>${s.from} Liman'a</small></button><button class="sm ${g === 'hangar' ? 'hint' : ''}" data-a="hangar" type="button">${ico('hangar')}<span><b>Hangar</b><small>${up ? 'Güçlendirme hazır' : 'Roketler ve iticiler'}</small></span></button><button class="sm ${g === 'raid' ? 'hint' : ''}" data-a="raid" type="button">${ico(ro ? 'raid' : 'lock')}<span><b>Kervansaray</b><small>${!ro ? 'İlk satıştan sonra' : rr ? 'Bu hafta geçiyor' : `${wl.d} gün ${wl.h} sa sonra`}</small></span></button>`);
  for (const k of Eco.BKEYS) { const st = Eco.buildState(G, k), l = G.b[k], hint = g === k || g === 'build' && st.ok; setH(tagEl[k], `${ico(k)}<span class="num">${l || '+'}</span>${st.ok ? `<i>${ico('up')}</i>` : ''}`); tagEl[k].className = `tag${st.ok ? ' can' : ''}${l ? '' : ' new'}${hint && st.ok ? ' hint' : ''}`; tagEl[k].setAttribute('aria-label', `${Eco.BUILD[k].name}, seviye ${l}`); }
}
$('dock').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
$('goal').addEventListener('click', () => { const q = Eco.GOALS[G.goal]; if (q) { if (q.go === 'build') pop('Yeşil oklu binaya dokun ya da malzeme getir', '#ffd23f'); else act(q.go); } });
function act(a) {
  Snd.wake(); Snd.play('ui');
  if (a === 'supply' || a === 'mine') openPrep(a); else if (a === 'hangar') openHangar(); else if (a === 'raid') openRaid(); else if (Eco.BUILD[a]) openBuild(a);
}

// ---------- bina ----------
function openBuild(k) {
  const B = Eco.BUILD[k], l = G.b[k], st = Eco.buildState(G, k), need = k === 'maden' && l < 5 ? Eco.WORK[l + 1] : 0;
  openSheet('build', head(B.name, B.d) + `<div class="lvrow">${pips(l, Eco.BMAX)}<span>${l ? `Seviye ${l}` : 'Henüz kurulmadı'}</span></div><div class="cmp"><div><small>Şimdi</small><b>${B.e(l)}</b></div>${st.max ? '' : `<div class="nx"><small>Seviye ${l + 1}</small><b>${B.e(l + 1)}</b></div>`}</div>${k === 'maden' && l && Eco.staff(G) < 1 ? `<p class="warn">Kuyu %${Math.round((.25 + .75 * Eco.staff(G)) * 100)} hızda. Tam hız için ${Eco.WORK[l]} kolonist gerekiyor.</p>` : need ? `<p class="dim">Seviye ${l + 1} tam hız için ${need} kolonist ister.</p>` : ''}${st.max ? '<p class="okk">En yüksek seviyede.</p>' : `<button class="go" data-a="build" data-k="${k}" type="button" ${st.ok ? '' : 'disabled'}>${l ? 'Yükselt' : 'Kur'}<small>${ico('mal')} ${st.cost} malzeme</small></button>${st.ok ? '' : `<button class="lnk" data-a="supply" type="button">${st.cost - G.mal} malzeme eksik. Liman'dan getir</button>`}`}`, k);
}

// ---------- sefer hazırlığı ----------
let PR = null;
function openPrep(dir) {
  if (dir === 'mine' && G.ore < 1) { pop('Depoda maden yok, kuyu kazsın', '#ff8a3d'); Snd.play('no'); return; }
  Eco.fixSel(G); PR = Eco.suggest(G, dir); drawPrep();
}
function drawPrep() {
  const dir = PR.dir, s = D(), sl = (k, n, ic) => `<label class="sl"><span>${ico(ic, ic[0])} ${n}</span><b class="num" id="v-${k}"></b><input id="r-${k}" type="range" min="0" step="1" data-k="${k}"></label>`;
  const rk = Object.entries(Eco.ROCKETS).map(([k, r]) => { const own = Eco.ownRocket(G, k); return `<button class="ch ${PR.rocket === k ? 'on' : ''} ${own ? '' : 'lk'}" data-a="${own ? 'pr' : 'hangar'}" data-k="${k}" type="button"><b>${r.name}</b><small>${own ? `${Eco.cap(G, k)} yer${r.base ? '' : ` · ${G.rockets[k]} adet`}` : `${ico('lock')} ${fmt(r.price)} coin`}</small></button>`; }).join('');
  const bk = Object.entries(Eco.BOOSTERS).map(([k, b]) => { const n = Eco.liveBoosters(G, k), lf = b.base ? [] : G.boosters[k].filter(v => v > 0); return `<button class="ch ${PR.booster === k ? 'on' : ''} ${n ? '' : 'lk'}" data-a="${n ? 'pb' : 'hangar'}" data-k="${k}" data-t="itici" type="button"><b>${b.name.replace(' itici', '')}</b><small>${b.base ? 'hep var' : n ? `${Math.min(...lf)}/5 ömür` : `${ico('lock')} hangarda`}</small></button>`; }).join('');
  openSheet('prep', head(dir === 'supply' ? 'İkmal seferi' : 'Maden seferi', dir === 'supply' ? `Liman'dan ${s.to}` : `${s.from} Liman'a, birim başına ${Eco.T.ORE_PRICE} coin`) + `<h3>Roket</h3><div class="chs">${rk}</div><h3>İtici</h3><div class="chs">${bk}</div><h3>Yük</h3>${dir === 'supply' ? sl('kol', 'Kolonist', 'kol') + sl('mal', 'Malzeme', 'mal') : sl('ore', s.ore, 'ore')}<div class="load"><i id="ldf"></i><em></em></div><div class="risk" id="risk"></div><div class="sum" id="sum"></div><button class="go" data-a="launch" id="goL" type="button">Fırlat<small id="goS"></small></button>`);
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
  const l = Eco.limits(G, PR.dir, PR.rocket), load = Eco.loadOf(PR), cap = Eco.cap(G, PR.rocket), th = Eco.thrust(G, load, PR.rocket, PR.booster), rk = Eco.risk(th), fee = Eco.fuelFee(G, PR.rocket), cost = Eco.buyCost(PR);
  for (const k of PR.dir === 'supply' ? ['kol', 'mal'] : ['ore']) { const i = $('r-' + k); i.max = Math.max(1, l[k]); i.disabled = !l[k]; i.value = PR[k]; $('v-' + k).textContent = fmt(PR[k]); i.style.setProperty('--p', (l[k] ? PR[k] / l[k] * 100 : 0) + '%'); }
  $('ldf').style.width = Math.min(100, load / l.room * 100) + '%'; sheetEl.querySelector('.load').dataset.r = rk.k;
  $('risk').dataset.r = rk.k; $('risk').innerHTML = `<b>${rk.t}</b><span>${load}/${cap} yer${load > cap ? ', kapasite aşıldı' : ''}. ${RTXT[rk.k]}</span>`;
  $('sum').innerHTML = PR.dir === 'supply' ? `<span>Yük bedeli</span><b>${fmt(cost)} ${COIN}</b><span>Yakıt</span><b>${fee ? fmt(fee) + ' ' + COIN : 'bedava'}</b>${!l.kol && G.pop >= Eco.popCap(G) ? '<p>Kolonistlere yer yok. Yaşam kubbesini büyüt.</p>' : ''}` : `<span>Ulaşırsa</span><b class="gn">+${fmt(PR.ore * Eco.T.ORE_PRICE)} ${COIN}</b><span>Yakıt</span><b>${fee ? fmt(fee) + ' ' + COIN : 'bedava'}</b>`;
  $('goL').disabled = load < 1 || G.coin < fee + cost; $('goS').innerHTML = G.coin < fee ? 'yakıta coin yetmiyor, Serçe seç' : load < 1 ? PR.dir === 'supply' && G.coin < Eco.T.PRICE.mal + fee ? 'coin yetmiyor, önce maden sat' : 'önce yük koy' : PR.dir === 'supply' ? `toplam ${fmt(fee + cost)} coin` : `${fmt(load)} ${D().ore} yola çıkar`;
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
  if (arrived) { syncColony(G.side, G.b, G.pop, G.ore / Eco.oreCap(G)); startArrive(MS, showResult); } else showResult();
}
function showResult() {
  const r = lastRep, m = MS, B = Eco.BOOSTERS[m.booster], Rk = Eco.ROCKETS[m.rocket], rows = [];
  const kus = r.hits.filter(q => q === 'perfect').length, iyi = r.hits.filter(q => q === 'good').length;
  if (r.sale) rows.push([`${fmt(m.ore)} ${oreName()} satıldı`, `+${fmt(r.sale)}`, 'gn']);
  if (r.arrived && m.kol) rows.push(['Kolonist katıldı', `+${m.kol}`, 'gn']);
  if (r.arrived && m.mal) rows.push(['Malzeme depoda', `+${m.mal}`, 'gn']);
  if (r.speed) rows.push(['Hız primi', `+${fmt(r.speed)}`]);
  rows.push([`Ustalık: ${kus} kusursuz, ${iyi} iyi`, `+${fmt(r.skill)}`]);
  if (m.fee) rows.push(['Yakıt', `-${fmt(m.fee)}`, 'dim']); if (m.cost) rows.push(['Yük bedeli', `-${fmt(m.cost)}`, 'dim']);
  if (!r.arrived) rows.push([cargoText(m), 'kayboldu', 'bd']);
  if (r.boom) rows.push([Rk.name, r.lostRocket ? 'stoktan düştü' : 'garajda yenisi var', r.lostRocket ? 'bd' : 'dim']);
  rows.push([B.name, r.landed ? LTXT[r.b.result].toLocaleLowerCase('tr-TR') : r.lostBooster ? 'kaybedildi' : 'yenisi geldi', r.landed ? 'gn' : 'bd']);
  if (!B.base && r.landed) rows.push(['İtici ömrü', r.deadBooster ? 'bitti, hangarda yenile' : `${m.bLeft}/5 kaldı`, r.deadBooster ? 'bd' : 'dim']);
  const t = r.boom ? 'Roket patladı' : !r.arrived ? 'Hız yetmedi' : m.dir === 'mine' ? 'Maden satıldı' : 'İkmal ulaştı', jk = JOKE[r.boom ? 'boom' : !r.arrived ? 'slow' : r.landed ? 'good' : 'crash'];
  $('pops').innerHTML = '';
  openSheet('result', `<h2 class="${r.arrived ? 'gn' : 'bd'}">${t}</h2><div class="big num">+${fmt(r.total)} <span class="coin"></span></div>${r.record ? `<p class="rec">Yeni irtifa rekoru: ${fmt(G.high)} km</p>` : ''}<dl>${rows.map(x => `<dt>${esc(x[0])}</dt><dd class="${x[2] || ''}">${esc(x[1])}</dd>`).join('')}</dl><div class="joke">${ava('pusula')}<p>${esc(jk[G.st.flights % jk.length])}</p></div><button class="go" data-a="home" type="button">Koloniye dön</button>`);
  Snd.play(r.arrived ? 'coin' : 'bad');
}

// ---------- hangar ----------
let htab = 'guc';
function openHangar(t) { if (t) htab = t; drawHangar(); }
function drawHangar() {
  const tabs = [['guc', 'Güçlendir'], ['roket', 'Roketler'], ['itici', 'İticiler']], st = sheetKind === 'hangar' ? sheetEl.scrollTop : 0; let h = '';
  if (htab === 'guc') h = Object.entries(Eco.UPG).map(([k, u]) => { const l = G.up[k], c = Eco.UCOST[l], mx = c === undefined; return `<div class="it"><div><b>${u.name}</b>${pips(l, 5)}<small>${u.d}. ${mx ? u.e(l) : `Sıradaki ${u.e(l + 1)}`}</small></div>${mx ? '<span class="mx">Tamam</span>' : `<button class="buy" data-a="up" data-k="${k}" type="button" ${G.coin >= c ? '' : 'disabled'}>${COIN}${fmt(c)}</button>`}</div>`; }).join('');
  if (htab === 'roket') h = Object.entries(Eco.ROCKETS).map(([k, r]) => `<div class="it"><i class="rk ${k}">${ico('rocket')}</i><div><b>${r.name}</b><em>${r.base ? 'hep senin' : G.rockets[k] ? `${G.rockets[k]} adet` : 'yok'}</em><small>${Eco.cap(G, k)} yer, sefer yakıtı ${r.fuel} coin. ${r.d}</small></div>${r.base ? '' : `<button class="buy" data-a="br" data-k="${k}" type="button" ${G.coin >= r.price ? '' : 'disabled'}>${COIN}${fmt(r.price)}</button>`}</div>`).join('');
  if (htab === 'itici') h = Object.entries(Eco.BOOSTERS).map(([k, b]) => { const a = b.base ? [] : G.boosters[k], dead = Eco.deadIdx(G, k) >= 0; return `<div class="it"><div><b>${b.name}</b><em>${b.base ? 'hep senin' : a.length ? `${a.length} adet` : 'yok'}</em><small>${b.d}</small>${a.length ? `<div class="lives">${a.map(v => `<span class="${v ? '' : 'dead'}">${pips(v, 5)}</span>`).join('')}</div>` : ''}${dead ? `<div class="two"><button class="buy" data-a="rn" data-k="${k}" type="button" ${G.coin >= Eco.renewCost(k) ? '' : 'disabled'}>Yenile ${COIN}${Eco.renewCost(k)}</button><button class="buy alt" data-a="sl" data-k="${k}" type="button">Sat +${Eco.sellGain(k)}</button></div>` : ''}</div>${b.base ? '' : `<button class="buy" data-a="bb" data-k="${k}" type="button" ${G.coin >= b.price ? '' : 'disabled'}>${COIN}${fmt(b.price)}</button>`}</div>`; }).join('') + '<p class="dim">Satın alınan itici 5 sefer dayanır. Ömrü bitince yenileyebilir ya da satabilirsin. Kötü inerse kaybolur.</p>';
  openSheet('hangar', head('Hangar') + `<nav>${tabs.map(([k, n]) => `<button class="${k === htab ? 'on' : ''}" data-a="tab" data-k="${k}" type="button">${n}</button>`).join('')}</nav>${h}`); sheetEl.scrollTop = st;
}

// ---------- Kervansaray ----------
let practice = false;
function openRaid(again) {
  if (!Eco.raidOpen(G)) { pop('Kervansaray ilk maden satışından sonra uğrar', '#ff8a3d'); Snd.play('no'); return; }
  const r = Eco.SIDES[D().rival], rdy = Eco.raidReady(G) || again === true, wl = Eco.weekLeft(), sum = Eco.T.RAID_LOOT.reduce((n, _, i) => n + Eco.raidLoot(G, i), 0);
  practice = !Eco.raidReady(G);
  openSheet('raid', head('Kervansaray geçiyor', 'Haftada bir, iki koloni arasında') + (rdy ? `<p>Eski yük istasyonu bu hafta ${r.name} ile aranızdan geçiyor. Antlaşma açık: birkaç saatliğine depolara dron dalışı serbest, insanlara dokunmak yasak.${practice ? ' Bu bir deneme dalışı, depolar değişmez.' : ''}</p><dl><dt>5 dronla en çok ganimet</dt><dd class="gn">${fmt(sum)} maden</dd><dt>Yakalanırsan</dt><dd class="bd">ganimetin yarısı gider</dd><dt>${r.name} da sana dalar</dt><dd class="bd">-${fmt(Eco.raidLoss(G))} maden</dd></dl><button class="go red" data-a="raidGo" type="button">Dronları gönder<small>Açık Sinyal</small></button>${practice ? '' : '<button class="lnk" data-a="silent" type="button">Bu hafta katılma. Depom dokunulmaz kalsın (Sessiz Sinyal)</button>'}` : `<p>Bu haftaki hakkını kullandın. Sıradaki geçiş ${wl.d} gün ${wl.h} saat sonra.</p><button class="lnk" data-a="again" type="button">Beklemeden deneme dalışı yap (ganimet sayılmaz)</button>`) + '<p class="dim">Demoda rakip koloniyi yapay zeka yönetir.</p>');
}
function goRaid() { closeSheet(true); $('hub').hidden = true; $('tags').hidden = true; $('raidUI').hidden = false; startRaid(); drawLoot(); pop(`${Eco.SIDES[D().rival].name} deposu göründü. Yeşilde dal!`, '#ffd23f'); }
function drawLoot() { setH($('loot'), `<small>Ganimet</small><b class="num">${fmt(RD.loot)}</b><span>${drones.map((d, i) => `<i class="${d.st === 'out' ? 'ok' : d.st === 'hit' ? 'no' : i === RD.i && RD.ph === 'ring' ? 'now' : ''}"></i>`).join('')}</span>`); }
function showRaidAsk() { const n = Eco.raidLoot(G, RD.i); openSheet('raidAsk', `<h2>Ganimet ${fmt(RD.loot)}</h2><p>Sıradaki dron ${fmt(n)} maden daha alabilir ama halkası daha hızlı. Yakalanırsa ganimetin yarısı gider.</p><div class="two"><button class="go alt" data-a="raidHome" type="button">Eve dön</button><button class="go red" data-a="raidMore" type="button">Bir dron daha</button></div>`); }
function showRaidEnd() {
  const r = Eco.raidEnd(G, RD.loot, RD.caught, undefined, practice), rv = Eco.SIDES[D().rival]; save();
  openSheet('raidEnd', `<h2 class="${r.net >= 0 ? 'gn' : 'bd'}">${RD.caught ? 'Kalkana takıldın' : 'Dronlar döndü'}</h2>${practice ? '<p>Deneme dalışıydı, depolar değişmedi.</p>' : ''}<div class="big num">${r.net >= 0 ? '+' : ''}${fmt(r.net)} ${ico('ore', 'o')}</div><dl><dt>Eve gelen ganimet</dt><dd class="gn">+${fmt(r.got)}</dd><dt>${rv.name} dronlarının aldığı</dt><dd class="bd">-${fmt(r.lost)}</dd></dl><div class="joke">${ava(D().rival)}<p>${D().rival === 'moon' ? 'Not aldım ortak. Faizi haftaya konuşuruz.' : 'Güzel daldın. Depoyu süpürmeyi unutmuşsun ama.'}</p></div><button class="go" data-a="home" type="button">Koloniye dön</button>`);
  Snd.play(r.net >= 0 ? 'win' : 'bad');
}
function showEnd() { openSheet('end', `<h2 class="gn">Şehri kurdun!</h2><p>${D().at} bir avuç insanla başladın, şimdi ışıkları Dünya'dan görünen bir şehrin var.</p><dl><dt>Sefer</dt><dd>${G.st.flights}</dd><dt>Sağlam inen itici</dt><dd>${G.st.landed}</dd><dt>Satılan ${D().ore}</dt><dd>${fmt(G.st.sold)}</dd><dt>İrtifa rekoru</dt><dd>${fmt(G.high)} km</dd></dl><button class="go" data-a="stay" type="button">Büyütmeye devam et</button>`); Snd.play('win'); }

sheetEl.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const a = t.dataset.a, k = t.dataset.k; Snd.wake();
  const buy = ok => { Snd.play(ok ? 'buy' : 'no'); if (ok) { save(); drawHangar(); drawHub(); } };
  if (a === 'close' || a === 'stay') { closeSheet(true); Snd.play('ui'); checkGoals(); }
  else if (a === 'build') { const st = Eco.build(G, k); if (st) { closeSheet(true); setBuilding(COLS[G.side], k, G.b[k], true); burst(tmpV.set(CC.x + SLOT[k][0], 10, CC.z + SLOT[k][1]), 60, 2.4, .5, WORLDS[G.side].dust); Snd.play('build'); buildHold = { k, t: 1.9 }; save(); drawHub(true); } }
  else if (a === 'pr') { PR.rocket = k; const l = Eco.limits(G, PR.dir, k); if (PR.dir === 'mine') PR.ore = Math.min(l.ore, Eco.cap(G, k)); else { G.sel.rocket = k; const s = Eco.suggest(G, PR.dir); PR.kol = s.kol; PR.mal = s.mal; } Snd.play('ui'); drawPrep(); }
  else if (a === 'pb') { PR.booster = k; Snd.play('ui'); drawPrep(); }
  else if (a === 'launch') launch();
  else if (a === 'supply') openPrep('supply');
  else if (a === 'hangar') openHangar(t.dataset.t || 'roket');
  else if (a === 'tab') { htab = k; Snd.play('ui'); sheetEl.scrollTop = 0; drawHangar(); }
  else if (a === 'up') buy(Eco.upgrade(G, k)); else if (a === 'br') buy(Eco.buyRocket(G, k)); else if (a === 'bb') buy(Eco.buyBooster(G, k));
  else if (a === 'rn') buy(Eco.renewBooster(G, k)); else if (a === 'sl') buy(Eco.sellBooster(G, k));
  else if (a === 'home') { closeSheet(true); toColony(); }
  else if (a === 'raidGo') goRaid(); else if (a === 'raidMore') { closeSheet(true); nextDrone(); } else if (a === 'raidHome') { closeSheet(true); RD.ph = 'end'; showRaidEnd(); }
  else if (a === 'silent') { Eco.raidSilent(G); save(); closeSheet(true); Snd.play('ui'); drawHub(true); checkGoals(); }
  else if (a === 'again') openRaid(true);
  else if (a === 'wipe') { if (t.dataset.s) { try { localStorage.removeItem(SAVE); } catch (_) {} closeSheet(true); showRoute(); } else { t.dataset.s = 1; t.textContent = 'Emin misin? Bütün koloni silinir'; } }
});
$('help').addEventListener('click', () => { if (mode === 'raid' || mode === 'arrive' || LOCKED.includes(sheetKind)) return; Snd.play('ui'); openSheet('help', $('helpT').innerHTML + `<button class="go" data-a="close" type="button">Anladım</button>${mode === 'colony' ? '<button class="lnk" data-a="wipe" type="button">Baştan başla, yeniden Ay ya da Mars seç</button>' : ''}`); });
function drawSnd() { $('snd').innerHTML = ico(Snd.on ? 'on' : 'off'); }
$('snd').addEventListener('click', () => { Snd.on = !Snd.on; try { localStorage.setItem('coc-ses', Snd.on ? '1' : '0'); } catch (e) {} drawSnd(); Snd.play('ui'); });
function layout() { $('game').dataset.mode = mode; }
