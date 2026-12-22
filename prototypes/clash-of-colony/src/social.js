// ---------- Kervansaray: hedef seçimi, yağma, gelen akın ----------
const ACT = {};
const RT = { list: [], i: 0, kind: 'week' };          // seçim ekranındaki hedefler
const rivalName = () => Eco.SIDES[D().rival].name;
function openRaid(sel) {
  if (!Eco.raidOpen(G)) { pop(G.b.merkez < 2 ? 'Kervansaray köylere uğrar: Komuta Merkezi seviye 2' : 'Kervansaray ilk maden satışından sonra uğrar', '#ff8a3d'); Snd.play('no'); return; }
  const rv = Eco.revenge(G); RT.list = (rv ? [rv] : []).concat(Eco.raidList(G)); RT.i = typeof sel === 'number' ? sel : rv ? 0 : Math.max(0, RT.list.findIndex(t => !G.raid.hit.includes(t.id))); drawRaid();
}
// seçilen rakip koloni arkada gerçek 3B hâliyle görünür
function drawRaid() {
  const t = RT.list[RT.i], left = Eco.raidLeft(G), wl = Eco.weekLeft(), hit = !t.rev && G.raid.week === Eco.weekKey() && G.raid.hit.includes(t.id), spied = t.rev || G.raid.week === Eco.weekKey() && G.raid.spy.includes(t.id), max = Eco.raidMax(G, t), week = !t.rev && left > 0 && !hit, exp = Eco.exposed(G), first = week && !(G.raid.week === Eco.weekKey() && G.raid.hit.length), n = t.rev ? 3 : Eco.drones(G);
  syncColony(t.side, t.b, t.pop, clamp(t.ore / 650 + .3, .3, .95));
  const tabs = RT.list.map((q, i) => `<button class="tg ${i === RT.i ? 'on' : ''}" data-a="rSel" data-k="${i}" type="button"><i class="num">${q.lv}</i><b>${q.name}</b><small>${q.rev ? 'İntikam' : G.raid.week === Eco.weekKey() && G.raid.hit.includes(q.id) ? 'vuruldu' : Eco.KIND[q.lv - 1]}</small></button>`).join('');
  const zirh = G.fx.zirh ? `<div class="rq ok">${ico('ok')}<span>Dron zırhı takılı: ilk hata affedilir</span></div>` : G.items.zirh ? `<button class="rq" data-a="rZirh" type="button">${ico('kalkan')}<span>Dron zırhın var (${G.items.zirh})</span><b>Tak</b></button>` : '';
  openSheet('raid', head('Kervansaray', t.rev ? 'Sana dalan koloniye karşılık hakkın' : left ? `Bu hafta ${left} dalış hakkın var` : G.raid.silent && G.raid.week === Eco.weekKey() ? `Bu hafta Sessiz Sinyal'desin. Sonraki geçiş ${wl.d} gün ${wl.h} sa sonra` : `Bu haftaki hakların bitti. Sonraki geçiş ${wl.d} gün ${wl.h} sa sonra`) +
    `<div class="tgs n${RT.list.length}">${tabs}</div><div class="cmp"><div><small>En çok ganimet</small><b>${spied ? `${fmt(max)} ${ico('ore', 'o')}` : `${fmt(Math.floor(max * .06) * 10)} - ${fmt(Math.ceil(max * .15) * 10)} ${ico('ore', 'o')}`}</b></div><div><small>Kalkan kulesi</small><b>${spied ? t.b.kalkan ? `seviye ${t.b.kalkan}` : 'yok' : 'bilinmiyor'}</b></div><div><small>Senin</small><b>${n} dron</b></div></div>` +
    (spied ? '' : `<button class="rq" data-a="rSpy" type="button">${ico('eye')}<span>Casus dron tam sayıları söyler</span><b>${Eco.T.SPY} ${COIN}</b></button>`) + zirh +
    (first ? `<p class="${Eco.shieldOn(G) || !exp ? 'dim' : 'warn'}">İlk dalışla Açık Sinyal'e geçersin: bu hafta sana da akın gelir. ${Eco.shieldOn(G) ? `Kalkanın ${dur(G.shield - Date.now())} daha açık.` : exp ? `Şu an ${fmt(exp)} madenin kasanın dışında.` : 'Bütün madenin kasada, çalınamaz.'}</p>` : '<p class="dim">Yakalanan dron ganimetin yarısını düşürür. İstediğin an eve dönebilirsin.</p>') +
    (t.rev || week ? `<button class="go red" data-a="rGo" data-k="${t.rev ? 'rev' : 'week'}" type="button">${t.rev ? 'İntikam al' : 'Dronları gönder'}</button>` : `<button class="go alt" data-a="rGo" data-k="try" type="button">Deneme dalışı<small>ganimet sayılmaz, hak harcamaz</small></button>`) +
    (first ? '<button class="lnk" data-a="rSilent" type="button">Bu hafta katılma, depom dokunulmaz kalsın (Sessiz Sinyal)</button>' : ''), 'raid');
}
ACT.rSel = k => { Snd.play('ui'); RT.i = +k; drawRaid(); };
ACT.rSpy = () => { if (Eco.spy(G, RT.list[RT.i].id)) { Snd.play('buy'); save(); drawRaid(); } else { Snd.play('no'); pop('Coin yetmiyor', '#ff8a3d'); } };
ACT.rZirh = () => { if (Eco.useItem(G, 'zirh')) { Snd.play('gem'); save(); drawRaid(); } };
ACT.rSilent = () => { Eco.raidSilent(G); save(); closeSheet(true); Snd.play('ui'); drawHub(); checkGoals(); };
ACT.rGo = k => { const t = RT.list[RT.i]; RT.kind = k; if (k === 'week') Eco.raidBegin(G); save(); closeSheet(true); $('hub').hidden = $('tags').hidden = true; $('raidUI').hidden = false; startRaid(t, k); layout(); drawLoot(); pop(`${t.name} göründü. Halka bitmeden, en sonda dokun!`, '#ffd23f'); };
ACT.raidMore = () => { closeSheet(true); nextDrone(); };
ACT.raidHome = () => { closeSheet(true); RD.ph = 'end'; showRaidEnd(); };
function drawLoot() { setH($('loot'), `<small>${RD.tg ? RD.tg.name : ''}</small><b class="num">${fmt(RD.loot)}</b><span>${drones.map((d, i) => `<i class="${d.st === 'out' ? 'ok' : d.st === 'hit' ? 'no' : i === RD.i && RD.ph === 'ring' ? 'now' : ''}"></i>`).join('')}</span>${RD.armor ? `<em>${ico('kalkan')} zırh takılı</em>` : ''}`); }
function showRaidAsk() { const n = Eco.raidLoot(G, RD.tg, RD.i); openSheet('raidAsk', `<h2>Ganimet ${fmt(RD.loot)}</h2><p>Sıradaki dron ${fmt(n)} maden daha alabilir ama halkası daha hızlı. Yakalanırsa ganimetin yarısı düşer.</p><div class="two"><button class="go alt" data-a="raidHome" type="button">Eve dön</button><button class="go red" data-a="raidMore" type="button">Bir dron daha</button></div>`); }
function showRaidEnd() {
  const t = RD.tg, tr = RD.kind === 'try', r = Eco.raidEnd(G, t, RD.loot, RD.caught, RD.kind), left = Eco.raidLeft(G); save();
  openSheet('raidEnd', `<h2 class="${RD.caught ? 'bd' : 'gn'}">${RD.caught ? 'Kuleye yakalandın' : 'Dronlar döndü'}</h2><div class="big num">+${fmt(tr ? 0 : r.got)} ${ico('ore', 'o')}</div>${tr ? `<p>Deneme dalışıydı: ${fmt(r.got)} maden sayılmadı.</p>` : `<dl><dt>Toplanan</dt><dd>${fmt(RD.loot)}</dd>${RD.caught ? `<dt>Yolda düşen</dt><dd class="bd">-${fmt(RD.loot - r.got)}</dd>` : ''}<dt>Ay-Mars haftası</dt><dd class="gn">+${fmt(r.pts)} puan</dd><dt>Kalan hak</dt><dd>${left}</dd></dl>`}<div class="joke">${ava(D().rival)}<p>${D().rival === 'moon' ? 'Not aldım ortak. Faizi haftaya konuşuruz.' : 'Güzel daldın. Depoyu süpürmeyi unutmuşsun ama.'}</p></div>${left && !tr ? '<button class="go red" data-a="rAgain" type="button">Başka hedef</button><button class="lnk" data-a="home" type="button">Koloniye dön</button>' : '<button class="go" data-a="home" type="button">Koloniye dön</button>'}`);
  Snd.play(RD.caught ? 'bad' : 'win');
}
ACT.rAgain = () => { closeSheet(true); toColony(); closeSheet(true); openRaid(); };
// vakti gelen akınlar: oyuncu ekrandaysa savunma sahnesi oynar, değilse rapor gösterilir
function checkIncoming(live) {
  const l = Eco.incoming(G); if (!l.length) return false; save();
  if (live && l.length === 1) startDefend(l[0], () => { toColony(); showReport(l); }); else showReport(l);
  layout(); return true;
}
const RKIND = { kalkan: ['Kalkanın durdurdu', 'gn'], kule: ['Kalkan kulesi püskürttü', 'gn'], boş: ['Maden kasadaydı, eli boş döndü', 'gn'], yağma: ['Depoya daldı', 'bd'] };
function showReport(l) {
  const lost = l.reduce((n, r) => n + Math.max(0, r.lost), 0), ok = !lost; for (const s in COLS) COLS[s].hit = 9;
  openSheet('report', `<h2 class="${ok ? 'gn' : 'bd'}">${ok ? 'Koloni korundu' : `${fmt(lost)} maden çalındı`}</h2><dl>${l.map(r => `<dt><b>${esc(r.name)}</b> <small class="dim">seviye ${r.lv}</small></dt><dd class="${RKIND[r.kind][1]}">${RKIND[r.kind][0]}${r.lost > 0 ? ` -${fmt(r.lost)}` : r.lost < 0 ? ` +${-r.lost}` : ''}</dd>`).join('')}</dl><p class="dim">${ok ? `Kasadaki ${fmt(Eco.vault(G))} maden hiçbir zaman çalınamaz.` : `Kasan ${fmt(Eco.vault(G))} madeni korudu. Depon ${Eco.T.FREE_SHIELD} saat bedava kalkan aldı.`}</p>${Eco.revenge(G) ? '<button class="go red" data-a="raidRev" type="button">İntikam al<small>24 saat geçerli, hak harcamaz</small></button>' : ''}<button class="${Eco.revenge(G) ? 'lnk' : 'go'}" data-a="close" type="button">Tamam</button>`);
  Snd.play(ok ? 'win' : 'bad'); drawHub(); syncMine();
}
ACT.raidRev = () => { closeSheet(true); openRaid(0); };

// ---------- ittifak: ortak istasyon ve Ay-Mars haftası ----------
let atab = 'ist';
function openAlly(t) {
  if (G.b.merkez < 2) { pop('İttifaklar köyleri kabul eder: Komuta Merkezi seviye 2', '#ff8a3d'); Snd.play('no'); return; }
  if (t) atab = t; syncStation(G.side, G.ally ? Eco.station(G).lv : 2); drawAlly();
}
function drawAlly() {
  const s = D(), st = sheetKind === 'ally' ? sheetEl.scrollTop : 0;
  if (!G.ally) return openSheet('ally', head('Bir ittifak seç', 'Üyeler birlikte yörünge istasyonu kurar') + Eco.ALLIES[G.side].map((a, i) => `<button class="al" data-a="join" data-k="${i}" type="button"><i class="flg f${i}">${ico(['kalkan', 'ore', 'ally'][i])}</i><span><b>${a.n}</b><small>${a.d}</small></span><em>Katıl</em></button>`).join('') + '<p class="dim">İttifak üyeleri inşaata yardım eder. Demoda üyeleri yapay zeka oynatır.</p>', 'ally');
  const a = Eco.ALLIES[G.side][G.ally.id]; let h = head(a.n, 'Ortak istasyon') + `<nav class="n2"><button class="${atab === 'ist' ? 'on' : ''}" data-a="aTab" data-k="ist" type="button">İstasyon</button><button class="${atab === 'war' ? 'on' : ''}" data-a="aTab" data-k="war" type="button">Ay-Mars haftası</button></nav>`;
  if (atab === 'ist') {
    const q = Eco.station(G), ms = Eco.mates(G), me = ms.findIndex(m => m.me), top = ms.slice(0, 4); if (me > 3) top[3] = ms[me];
    h += `<div class="jobp"><div><b>İstasyon seviye ${q.lv}</b><span>${q.next ? `${fmt(q.sum)} / ${fmt(q.next)} malzeme` : 'tamamlandı'}</span></div><i class="bar"><i style="width:${q.next ? (q.sum - q.from) / (q.next - q.from) * 100 : 100}%"></i></i><small>${q.lv ? `Herkesin üretimi +%${q.lv * 4}.` : 'Seviye 1 herkesin üretimini %4 artırır.'}${q.next ? ` Seviye ${q.lv + 1}: +%${(q.lv + 1) * 4}.` : ''}</small></div><button class="go" data-a="allyFly" type="button">Malzeme taşı<small>depoda ${fmt(G.mal)} malzeme, puanı 3 katı</small></button><h3>Katkı sırası</h3><ol class="mt">${top.map(m => `<li class="${m.me ? 'me' : ''}"><i class="num">${ms.indexOf(m) + 1}</i><b>${m.n}</b><span>${fmt(m.v)} ${ico('mal', 'm')}</span></li>`).join('')}</ol>`;
  } else {
    const w = Eco.warWeek(G), v = Eco.warScore(G), wl = Eco.weekLeft(), pct = v.moon / (v.moon + v.mars) * 100;
    h += `<div class="wr"><div><b>Ay</b><span class="num">${fmt(v.moon)}</span></div><div><span class="num">${fmt(v.mars)}</span><b>Mars</b></div><i><i style="width:${pct}%"></i></i></div><p class="dim">Teslim ettiğin her birim yük ve her ganimet tarafına puan yazar. Kazanan tarafın yakıtı ertesi hafta %10 ucuz. ${wl.d} gün ${wl.h} sa kaldı.${Eco.warBonus(G) ? ` <b class="gn">Bu hafta indirim ${s.name} tarafında.</b>` : ''}</p><h3>Kendi puanın: ${fmt(w.pts)}</h3><div class="ms">${Eco.WAR.map((q, i) => { const got = i < w.got, can = i === w.got && w.pts >= q.at; return `<button class="${got ? 'got' : can ? 'can' : ''}" data-a="claim" type="button" ${can ? '' : 'disabled'}><small>${fmt(q.at)}</small><b>${q.gem ? `${q.gem} ${GEM}` : q.item ? `<img src="${thumb(q.item)}" alt="${Eco.ITEMS[q.item].name}">` : `${q.coin} ${COIN}`}</b><em>${got ? 'alındı' : can ? 'Al' : i === w.got ? `${fmt(q.at - w.pts)} kaldı` : ''}</em></button>`; }).join('')}</div>`;
  }
  openSheet('ally', h, 'ally'); sheetEl.scrollTop = st;
}
ACT.join = k => { if (Eco.join(G, +k)) { Snd.play('win'); save(); atab = 'ist'; openAlly(); drawHub(); } };
ACT.aTab = k => { atab = k; Snd.play('ui'); sheetEl.scrollTop = 0; drawAlly(); };
ACT.allyFly = () => openPrep('ally');
ACT.claim = () => { const q = Eco.warClaim(G); if (q) { Snd.play('gem'); save(); drawAlly(); drawHub(); pop('Ödül alındı', '#4ee07a'); } };
