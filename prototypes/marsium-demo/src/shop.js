// PROTOTYPE - NOT FOR PRODUCTION
// ---------- mağaza ----------
// Demoda para alınmaz: ₺ fiyatlı ürünler "deneme ödemesi" onayıyla verilir. Kart ya da hesap bilgisi istenmez.
let stab = 'firsat', armed = '';
const tl = v => '₺' + v.toLocaleString('tr-TR', { minimumFractionDigits: 2 });
const near = g => `yaklaşık ₺${fmt(Math.round(g * Eco.TL))}`;
function openShop(t) { if (t) stab = t; armed = ''; drawShop(); }
const card = (k, name, sub, btn, cls = '') => `<div class="pc ${cls}"><img src="${thumb(k)}" alt=""><b>${name}</b><small>${sub}</small>${btn}</div>`;
// 100 elmas ve üstü iki dokunuş ister: yanlışlıkla harcanmaz
const gemBtn = (a, k, c, o = {}) => `<button class="buy gemb" data-a="${a}" data-k="${k}" type="button" ${o.off ? 'disabled' : ''}>${o.off || (armed === a + k ? `Onayla ${GEM}${c}` : `${GEM}${c}`)}</button>`;
const tlBtn = k => `<button class="buy tl-b" data-a="pay" data-k="${k}" type="button">${tl(Eco.PACKS[k].tl)}</button>`;
function drawShop() {
  const now = Date.now(), st = sheetKind === 'shop' ? sheetEl.scrollTop : 0, on = Eco.shieldOn(G); let h = '';
  if (stab === 'firsat') {
    const rd = Eco.dailyReady(G), n = 8 + (Eco.cardOn(G) ? Eco.PACKS.kart.day : 0), S = Eco.PACKS.baslangic, K = Eco.PACKS.kart;
    h += `<div class="of free"><img src="${thumb('hediye')}" alt=""><div><b>Günün hediyesi</b><small>${n} elmas. Her gün bedava.</small></div><button class="buy" data-a="daily" type="button" ${rd ? '' : 'disabled'}>${rd ? 'Al' : 'Yarın yine'}</button></div>`;
    const al = Eco.adLeft(G); h += `<div class="of free"><img src="${thumb('reklam')}" alt=""><div><b>Reklam izle, coin kazan</b><small>${fmt(Eco.adCoin(G))} coin. ${al ? `Bugün ${al} hakkın var.` : 'Bugünkü hakların bitti.'}</small></div><button class="buy adb" data-a="adCoin" type="button" ${al ? '' : 'disabled'}>${al ? `${ico('play')}İzle` : 'Yarın yine'}</button></div>`;
    if (!G.own.baslangic) h += `<div class="of big1"><img src="${thumb('baslangic')}" alt=""><div><b>${S.name}</b><small>${S.gem} elmas, ${fmt(S.coin)} coin, 1 gün kalkan, 2 usta ekip, 1 nişan mikroçipi. Bir kez alınır.</small>${tlBtn('baslangic')}</div></div>`;
    h += `<div class="of card1"><img src="${thumb('kart')}" alt=""><div><b>${K.name}</b><small>Hemen ${K.gem} elmas, ${K.days} gün boyunca her gün ${K.day} elmas daha. Sen yokken kuyu ${Eco.T.OFF_H} yerine ${Eco.T.OFF_CARD} saat çalışır. Kendiliğinden yenilenmez.</small>${Eco.cardOn(G) ? `<em class="gn">${dur(G.card - now)} kaldı</em>` : tlBtn('kart')}</div></div>`;
    if (!G.noads) h += `<div class="of"><img src="${thumb('noads')}" alt=""><div><b>${Eco.PACKS.noads.name}</b><small>Üstteki reklam şeridi kalıcı olarak kalkar. Ödüllü reklamlar isteğe bağlı kalır. Bir kez alınır.</small>${tlBtn('noads')}</div></div>`;
    h += `<div class="of"><img src="${thumb('kadro')}" alt=""><div><b>Ek inşaat ekibi</b><small>Kalıcı. Aynı anda bir bina daha yükselir.</small>${G.crew ? '<em class="gn">Senin</em>' : gemBtn('crew', '', Eco.T.CREW_GEM)}</div></div>`;
  }
  if (stab === 'kalkan') {
    h += `<div class="shs ${on ? 'on' : ''}">${ico('kalkan')}<div><b>${on ? `Kalkan açık: ${dur(G.shield - now)}` : 'Kalkan kapalı'}</b><small>${on ? 'Gelen akınlar depoya giremez. Sen yine yağmaya çıkabilirsin.' : `Kasa ${fmt(Eco.vault(G))} madeni hep korur. Kasanın dışında ${fmt(Eco.exposed(G))} madenin var.`}</small></div></div><div class="pcs n3">${Object.entries(Eco.SHIELDS).map(([k, s]) => { const cd = Eco.shieldCd(G, k, now); return card(k, s.name.replace('Kalkan ', ''), near(s.gem), gemBtn('shield', k, s.gem, { off: cd ? dur(cd).split(' ').slice(0, 2).join(' ') : '' })); }).join('')}</div><p class="dim">Süreler üst üste eklenir. Aynı boy kalkan yeniden alınmadan önce ${Object.values(Eco.SHIELDS).map(s => s.cd).join(', ')} gün bekler. Yağmalanınca ${Eco.T.FREE_SHIELD} saat bedava kalkan gelir. Yağmaya hiç katılmazsan sana da akın gelmez.</p>`;
  }
  if (stab === 'guc') {
    h += Object.entries(Eco.ITEMS).map(([k, I]) => { const act = I.h ? G.fx[k] > now ? dur(G.fx[k] - now) : '' : G.fx[k] ? `${G.fx[k]} kaldı` : ''; return `<div class="it"><img class="th" src="${thumb(k)}" alt=""><div><b>${I.name}</b>${act ? `<em>açık, ${act}</em>` : ''}<small>${I.d}</small></div><div class="vb">${G.items[k] ? `<button class="buy alt" data-a="useI" data-k="${k}" type="button">Kullan ${G.items[k]}</button>` : ''}${gemBtn('item', k, I.gem)}</div></div>`; }).join('');
    h += `<h3>Sandıklar</h3><div class="pcs">${Object.entries(Eco.CRATES).map(([k, c]) => card(k, `${fmt(c.v(G))} ${c.u}`, c.name, gemBtn('crate', k, c.gem))).join('')}</div><h3>Roket boyası (yalnız görünüm)</h3><div class="pcs n4">${card('p_', 'Klasik', 'senin', G.sel.paint ? '<button class="buy alt" data-a="paint" data-k="" type="button">Sür</button>' : '<em class="gn">Seçili</em>')}${Object.entries(Eco.PAINTS).map(([k, c]) => card('p_' + k, c.name.split(' ')[0], G.own[k] ? 'senin' : near(c.gem), G.sel.paint === k ? '<em class="gn">Seçili</em>' : G.own[k] ? `<button class="buy alt" data-a="paint" data-k="${k}" type="button">Sür</button>` : gemBtn('buyPaint', k, c.gem))).join('')}</div>`;
  }
  if (stab === 'elmas') { const base = Eco.PACKS.g80.tl / 80; h += `<h3>Coin</h3><div class="pcs n3">${['c1', 'c2', 'c3'].map(k => card(k, `${fmt(Eco.PACKS[k].coin)} coin`, Eco.PACKS[k].name, tlBtn(k), k === 'c2' ? 'hot' : '')).join('')}</div><h3>Elmas</h3><div class="pcs">${['g80', 'g500', 'g1200', 'g2500'].map(k => { const q = Eco.PACKS[k], b = Math.round((base * q.gem / q.tl - 1) * 100); return card(k, `${fmt(q.gem)} elmas`, b > 4 ? `aynı paraya %${b} fazla` : q.name, tlBtn(k), k === 'g500' ? 'hot' : ''); }).join('')}</div><p class="dim">Elmas görevlerden, günlük hediyeden ve Ay-Mars haftasından da kazanılır.</p>`; }
  openSheet('shop', head('Mağaza', `${fmt(G.gem)} elmasın var`) + `<nav class="n4">${[['firsat', 'Fırsat'], ['kalkan', 'Kalkan'], ['guc', 'Güç'], ['elmas', 'Kasa']].map(([k, n]) => `<button class="${k === stab ? 'on' : ''}" data-a="sTab" data-k="${k}" type="button">${n}</button>`).join('')}</nav>${h}<p class="demo">Demo mağazası: gerçek para alınmaz, fiyatlar örnektir. Rastgele sandık yok, her ürünün içeriği yazar.</p>`); sheetEl.scrollTop = st;
}
function needGem(c) { Snd.play('no'); openShop('elmas'); pop(`${fmt(c - G.gem)} elmas eksik`, '#ff8a3d'); }
function gemBuy(a, k, c, fn, msg) {
  if (G.gem < c) return needGem(c); if (c >= 100 && armed !== a + k) { armed = a + k; Snd.play('ui'); drawShop(); return; }
  armed = ''; if (!fn()) { Snd.play('no'); return; } Snd.play('gem'); save(); drawShop(); drawHub(); pop(msg, '#4ee07a');
}
ACT.sTab = k => { stab = k; armed = ''; Snd.play('ui'); sheetEl.scrollTop = 0; drawShop(); };
ACT.daily = () => { const n = Eco.daily(G); if (n) { Snd.play('gem'); save(); drawShop(); drawHub(); pop(`+${n} elmas`, '#c79bff'); } };
ACT.shield = k => gemBuy('shield', k, Eco.SHIELDS[k].gem, () => { const ok = Eco.buyShield(G, k); if (ok) { COLS[G.side].shOn = true; COLS[G.side].hit = 0; } return ok; }, 'Kalkan açıldı');
ACT.item = k => gemBuy('item', k, Eco.ITEMS[k].gem, () => Eco.buyItem(G, k), `${Eco.ITEMS[k].name} çantanda`);
ACT.useI = k => { if (Eco.useItem(G, k)) { Snd.play('gem'); save(); drawShop(); drawHub(); pop(`${Eco.ITEMS[k].name} açıldı`, '#4ee07a'); } };
ACT.crate = k => gemBuy('crate', k, Eco.CRATES[k].gem, () => Eco.buyCrate(G, k), `+${fmt(Eco.CRATES[k].v(G))} ${Eco.CRATES[k].u}`);
ACT.crew = () => gemBuy('crew', '', Eco.T.CREW_GEM, () => Eco.buyCrew(G), 'Yeni ekip iş başında');
ACT.buyPaint = k => gemBuy('buyPaint', k, Eco.PAINTS[k].gem, () => Eco.buyPaint(G, k), `${Eco.PAINTS[k].name} senin`);
ACT.paint = k => { G.sel.paint = k; Snd.play('buy'); save(); drawShop(); };
// deneme ödemesi onayı
ACT.pay = k => {
  const q = Eco.PACKS[k], l = [q.gem && `${fmt(q.gem)} elmas`, q.noads && 'Üstteki reklam şeridi kalkar', q.noads && 'Ödüllü reklamlar isteğe bağlı kalır', q.coin && `${fmt(q.coin)} coin`, q.shield && `${q.shield} saat kalkan`, ...Object.entries(q.items || {}).map(([i, n]) => `${n} ${Eco.ITEMS[i].name.toLocaleLowerCase('tr-TR')}`), q.day && `${q.days} gün boyunca her gün ${q.day} elmas`].filter(Boolean);
  Snd.play('ui'); openSheet('pay', head(q.name, 'Satın alma onayı') + `<img class="pi" src="${thumb(k)}" alt=""><ul>${l.map(x => `<li>${ico('ok')}${x}</li>`).join('')}</ul><div class="demo b">Deneme ödemesi: gerçek para alınmaz, kart bilgisi istenmez.</div><button class="go" data-a="payOk" data-k="${k}" type="button">Deneme olarak al<small>gerçek oyunda ${tl(q.tl)}</small></button><button class="lnk" data-a="shopBack" type="button">Vazgeç</button>`);
};
ACT.shopBack = () => { Snd.play('ui'); drawShop(); };
ACT.payOk = k => { if (Eco.grant(G, k)) { Snd.play('win'); save(); syncMine(); drawShop(); drawHub(); pop(k === 'noads' ? 'Reklam şeridi kalktı' : Eco.PACKS[k].coin && !Eco.PACKS[k].gem ? `+${fmt(Eco.PACKS[k].coin)} coin` : `${Eco.PACKS[k].name} açıldı`, '#c79bff'); } };

// ---------- reklam: hepsi örnektir, ağdan reklam çekilmez ----------
// Şerit yalnız kolonide ve sefer sonucunda görünür; uçuş, iniş ve yağmada kapalıdır.
function drawBanner() { const on = !!(G && Eco.banner(G) && (mode === 'colony' || sheetKind === 'result')); $('bn').hidden = !on; game.classList.toggle('bn', on); }
let adT = 0, adCb = null;
function showAd(cb) { if (adCb) return; adCb = cb; adT = 3; Snd.engine(0); $('adv').hidden = false; $('advN').textContent = '3'; }
function adTick(dt) { if (!adCb) return; adT -= dt; $('advN').textContent = Math.max(1, Math.ceil(adT)); if (adT <= 0) { const cb = adCb; adCb = null; $('adv').hidden = true; cb(); } }
ACT.ad2 = () => { const r = lastRep; if (r.x2) return; showAd(() => { const n = Eco.double(G, r); if (!n) return; save(); Snd.play('coin'); if (sheetKind !== 'result') return; $('rtot').textContent = `+${fmt(r.total * 2)}`; const b = sheetEl.querySelector('.adb'); if (b) b.remove(); pop(`+${fmt(n)} coin`, '#ffd23f'); }); };
ACT.adCoin = () => { if (!Eco.adLeft(G)) return; showAd(() => { const n = Eco.adTake(G); if (!n) return; save(); Snd.play('coin'); if (sheetKind === 'shop') drawShop(); drawHub(); pop(`+${fmt(n)} coin`, '#ffd23f'); }); };
$('bn').addEventListener('click', () => { if (mode === 'colony' && !LOCKED.includes(sheetKind)) { Snd.wake(); openShop('firsat'); } });

// ---------- dönüş ekranı: sen yokken kuyu maden, kolonistler coin kazandı ----------
let aw = null;
function welcome() {
  const a = Eco.away(G); save(); if (a.s < 600 || a.coin + a.ore < 1) return false; aw = a; const h = Math.floor(a.h), m = Math.round((a.h - h) * 60), s = D();
  openSheet('away', `<h2>Tekrar hoş geldin!</h2><p class="dim">${h ? `${h} saat` : ''}${m ? ` ${m} dakika` : ''} boyunca koloni çalıştı.</p><div class="big num"><span id="awc">+${fmt(a.coin)}</span> <span class="coin"></span></div><dl><dt>${fmt(a.pop)} kolonistin kazandığı</dt><dd class="gn">+${fmt(a.coin)} coin</dd><dt>Kuyunun çıkardığı</dt><dd class="gn">+${fmt(a.ore)} ${s.ore}</dd></dl><p class="dim">En çok ${Eco.T.OFF_H} saat birikir. Daha çok kolonist daha çok coin kazandırır.</p><div class="acts">${a.coin ? `<button class="go adb" data-a="adAway" type="button">${ico('play')} Reklam izle, coini 2 katla</button>` : ''}<button class="go" data-a="awOk" type="button">Koloniye gir</button></div>`);
  Snd.play('coin'); drawHub(); return true;
}
ACT.adAway = () => showAd(() => { if (!aw || aw.x2) return; aw.x2 = true; G.coin += aw.coin; save(); Snd.play('coin'); if (sheetKind === 'away') { $('awc').textContent = `+${fmt(aw.coin * 2)}`; const b = sheetEl.querySelector('.adb'); if (b) b.remove(); } pop(`+${fmt(aw.coin)} coin`, '#ffd23f'); });
ACT.awOk = () => { closeSheet(true); Snd.play('ui'); if (!checkIncoming(false)) checkGoals(); };
ACT.asst = () => { setAssist(!G.assist); const o = { ...PR }; drawPrep(); PR = o; refreshPrep(); };

// ---------- demo araçları ----------
ACT.dAway = () => { closeSheet(true); G.last = Date.now() - 8 * Eco.H; G.ore = Math.min(G.ore, Eco.oreCap(G) * .2); if (G.pop < 1) { pop('Önce koloniye kolonist getir', '#ff8a3d'); return; } welcome(); };
ACT.dCoin = () => { G.coin += 5000; save(); Snd.play('coin'); pop('+5.000 coin', '#ffd23f'); };
ACT.dGem = () => { G.gem += 500; save(); Snd.play('gem'); drawHub(); pop('+500 elmas', '#c79bff'); };
ACT.dCity = () => { const l = Math.min(Eco.BMAX, G.b.merkez + 1); for (const k of Eco.BKEYS) if (Eco.UNLOCK[k] <= l) G.b[k] = Math.max(G.b[k], l); G.jobs = []; G.pop = Math.max(G.pop, Math.min(Eco.popCap(G), Eco.WORK[l])); G.mal += 20; G.st.mine = Math.max(1, G.st.mine); save(); closeSheet(true); syncMine(); drawHub(true); Snd.play('build'); pop(`${D().name} ${Eco.colony(G).name}`, '#4ee07a'); };
