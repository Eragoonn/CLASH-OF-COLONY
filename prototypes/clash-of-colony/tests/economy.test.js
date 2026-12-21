const test = require('node:test'), assert = require('node:assert/strict');
const { Eco } = require('./helpers.js');
const H = Eco.H, NOW = new Date(2026, 11, 23, 12).getTime(), DAYD = new Date(NOW);
const rich = (side = 'moon', o = {}) => Object.assign(Eco.fresh(side), { coin: 9999, mal: 999, ore: 40, gem: 5000 }, o);
const lv = (g, n) => { for (const k of Eco.BKEYS) g.b[k] = n; return g; };
const mine = (o = {}) => ({ dir: 'mine', rocket: 'serce', booster: 'temel', kol: 0, mal: 0, ore: 10, ...o });
const good = { boom: false, arrived: true, landed: true, coins: 50, V: 10, need: 8, alt: 100, score: 1 }, lost = { ...good, coins: 0, arrived: false, landed: false };

// ---------- filo ve sefer ----------
test('maden birimi 10 coin eder, iki tarafta da', () => { for (const s of ['moon', 'mars']) { const g = rich(s); assert.equal(Eco.finish(g, Eco.start(g, mine()), good).sale, 100); } });
test('Ay ve Mars seferi aynı koşullarda uçar', () => { const f = s => { const g = rich(s); g.st.flights = 5; return Eco.start(g, mine()); }; const a = f('moon'), b = f('mars'); assert.equal(a.th, b.th); assert.equal(a.zw, b.zw); });
test('temel roket ve itici patlasa da kaybolmaz', () => {
  const g = rich(), r = Eco.finish(g, Eco.start(g, mine()), { ...lost, boom: true });
  assert.equal(r.lostRocket, false); assert.equal(r.lostBooster, false); assert.ok(Eco.ownRocket(g, 'serce')); assert.equal(Eco.liveBoosters(g, 'temel'), Infinity);
});
test('satın alınan roket patlarsa stoktan düşer, yük ve yakıt geri gelmez', () => {
  const g = rich(); g.st.flights = 1; Eco.buyRocket(g, 'atmaca'); const c = g.coin, M = Eco.start(g, mine({ rocket: 'atmaca' })), r = Eco.finish(g, M, { ...lost, boom: true, landed: true });
  assert.ok(r.lostRocket); assert.equal(g.rockets.atmaca, 0); assert.equal(g.coin, c - M.fee); assert.ok(M.fee > 0); assert.equal(g.ore, 30); assert.equal(g.sel.rocket, 'serce');
});
test('itici 5 sefer dayanır, sonra yenilenir ya da satılır', () => {
  const g = rich(); Eco.buyBooster(g, 'celik'); let r;
  for (let i = 0; i < 5; i++) { g.ore = 40; r = Eco.finish(g, Eco.start(g, mine({ booster: 'celik' })), good); }
  assert.ok(r.deadBooster); assert.equal(Eco.start(g, mine({ booster: 'celik' })), null);
  const h = structuredClone(g), c = g.coin; assert.ok(Eco.renewBooster(g, 'celik')); assert.equal(g.coin, c - 125); assert.equal(Eco.liveBoosters(g, 'celik'), 1);
  assert.ok(Eco.sellBooster(h, 'celik')); assert.equal(h.coin, c + 50); assert.equal(h.boosters.celik.length, 0);
});
test('kötü inen itici stoktan düşer, diğerleri kalır', () => {
  const g = rich(); g.boosters.celik = [5, 2, 0]; const M = Eco.start(g, mine({ booster: 'celik' })); assert.equal(M.bLeft, 1);
  assert.ok(Eco.finish(g, M, { ...good, landed: false }).lostBooster); assert.deepEqual(g.boosters.celik, [5, 0]);
});
test('ikmal seferi kolonist ve malzeme getirir, kubbe kapasitesini aşamaz', () => {
  const g = rich(), m = { dir: 'supply', rocket: 'serce', booster: 'temel', kol: 9, mal: 1, ore: 0 }; assert.equal(Eco.start(g, m), null);
  Eco.finish(g, Eco.start(g, { ...m, kol: 8, mal: 5 }), good); assert.equal(g.pop, 8); assert.equal(g.mal, 1004);
});
test('ulaşamayan ikmal hiçbir şey getirmez', () => { const g = rich(); Eco.finish(g, Eco.start(g, { dir: 'supply', rocket: 'serce', booster: 'temel', kol: 4, mal: 5, ore: 0 }), lost); assert.equal(g.pop, 0); assert.equal(g.mal, 999); });
test('yük arttıkça itiş düşer, motor bunu telafi eder', () => { const g = rich(); assert.ok(Eco.thrust(g, 5) > Eco.thrust(g, 20)); const t = Eco.thrust(g, 20); g.up.motor = 3; assert.ok(Eco.thrust(g, 20) > t); });
test('coin bitse de oyuncu tıkanmaz', () => { const g = Eco.fresh('mars'); g.coin = 0; g.ore = 0; g.st.flights = 5; Eco.tick(g, 60, NOW); assert.ok(g.ore >= 1); assert.equal(Eco.fuelFee(g, 'serce'), 0); assert.ok(Eco.start(g, mine({ ore: 1 }))); });
test('yakıta coin yetmezse sefer Serçe ile önerilir', () => { const g = rich(); g.rockets.atmaca = 1; g.sel.rocket = 'atmaca'; g.st.flights = 3; g.coin = 10; const m = Eco.suggest(g, 'mine'); assert.equal(m.rocket, 'serce'); assert.ok(Eco.start(g, m)); });

// ---------- şehir ----------
test('hiçbir bina Komuta Merkezi seviyesini geçemez', () => {
  const g = rich(); assert.ok(Eco.build(g, 'kubbe').done); const s = Eco.buildState(g, 'kubbe'); assert.equal(s.ok, false); assert.deepEqual(s.miss, [{ k: 'merkez', lv: 2 }]);
  assert.equal(Eco.build(g, 'kalkan'), null); assert.ok(Eco.buildState(g, 'kalkan').locked);
});
test('Komuta Merkezi, istediği binalar hazır olmadan yükselmez', () => { const g = rich(); assert.equal(Eco.build(g, 'merkez'), null); g.b.kubbe = g.b.maden = 1; assert.equal(Eco.build(g, 'merkez').done, false); assert.equal(g.jobs.length, 1); });
test('inşaat seferle ilerler: varış 1, sağlam iniş 1 vardiya', () => {
  const g = lv(rich(), 2); g.b.merkez = 3; g.b.sera = 1; Eco.build(g, 'sera'); assert.equal(g.jobs[0].left, 2);
  let r = Eco.finish(g, Eco.start(g, mine()), { ...good, landed: false }); assert.equal(r.work, 1); assert.equal(g.b.sera, 1); r = Eco.finish(g, Eco.start(g, mine()), good); assert.deepEqual(r.built, ['sera']); assert.equal(g.b.sera, 2); assert.equal(g.jobs.length, 0);
});
test('başarısız sefer inşaatı ilerletmez', () => { const g = lv(rich(), 2); g.b.merkez = 3; Eco.build(g, 'sera'); const l = g.jobs[0].left; Eco.finish(g, Eco.start(g, mine()), lost); assert.equal(g.jobs[0].left, l); });
test('ekip sayısı aynı anda süren inşaatı sınırlar', () => { const g = lv(rich(), 2); assert.equal(Eco.crews(g), 1); g.b.merkez = 3; assert.equal(Eco.crews(g), 2); assert.ok(Eco.build(g, 'sera')); assert.ok(Eco.build(g, 'depo')); assert.ok(Eco.buildState(g, 'kubbe').busy); assert.ok(Eco.buyCrew(g)); assert.ok(Eco.build(g, 'kubbe')); assert.equal(Eco.buyCrew(g), false); });
test('ittifak yardımı bir kez, hızlandırma kalan vardiya kadar elmas ister', () => {
  const g = lv(rich(), 2); g.b.merkez = 3; Eco.build(g, 'depo'); assert.equal(Eco.askHelp(g, 'depo'), null); Eco.join(g, 0, NOW); const l = g.jobs[0].left; assert.ok(Eco.askHelp(g, 'depo')); assert.equal(g.jobs[0].left, l - 1); assert.equal(Eco.askHelp(g, 'depo'), null);
  const c = Eco.rushCost(g.jobs[0]), e = g.gem; assert.equal(c, (l - 1) * Eco.T.RUSH); assert.deepEqual(Eco.rush(g, 'depo'), ['depo']); assert.equal(g.gem, e - c); assert.equal(g.b.depo, 3);
});
test('maden depo dolunca durur', () => { const g = rich(); Eco.build(g, 'maden'); Eco.tick(g, 1e6, NOW); assert.equal(g.ore, Eco.oreCap(g)); });
test('ilk sefer yakıtsız, sonrakiler yakıt ücretini öder, iskele ucuzlatır', () => { const g = rich(); assert.equal(Eco.fuelFee(g, 'atmaca'), 0); g.st.flights = 1; assert.equal(Eco.fuelFee(g, 'atmaca', 'supply'), 45); g.b.iskele = 5; assert.equal(Eco.fuelFee(g, 'atmaca', 'mine'), 27); });

// ---------- yağma ----------
const raider = o => { const g = lv(rich('moon', o), 3); g.st.mine = 1; return g; };
test('yağma köyden önce açılmaz, haftada 3 hak vardır', () => {
  const g = rich(); g.st.mine = 1; assert.equal(Eco.raidOpen(g), false); const h = raider(); assert.equal(Eco.raidLeft(h, DAYD), 3);
  Eco.raidBegin(h, NOW); h.raid.hit = [0, 1, 2]; assert.equal(Eco.raidLeft(h, DAYD), 0); assert.equal(Eco.raidLeft(h, new Date(NOW + 7 * Eco.DAY)), 3);
});
test('rakipler aynı hafta değişmez ve karşı taraftandır', () => { const g = raider(), a = Eco.raidList(g, DAYD); assert.deepEqual(a, Eco.raidList(g, DAYD)); assert.equal(a.length, 3); for (const t of a) { assert.equal(t.side, 'mars'); assert.ok(Eco.raidMax(g, t) <= t.open * 1.2, 'ganimet açıktaki madeni aşmaz'); assert.ok(t.open < t.ore); } });
test('Sessiz Sinyal: akın gelmez, hak biter', () => { const g = raider(); Eco.raidSilent(g, DAYD); assert.equal(Eco.raidLeft(g, DAYD), 0); assert.deepEqual(Eco.incoming(g, NOW + 60 * H), []); assert.equal(g.ore, 40); });
test('Açık Sinyal: kalkansız kolonide yalnız kasanın dışı çalınır', () => {
  const g = raider({ ore: 260 }); g.b.kalkan = 0; Eco.raidBegin(g, NOW); assert.equal(g.raid.att.length, 3); const v = Eco.vault(g); const l = Eco.incoming(g, NOW + 60 * H); assert.ok(l.length); assert.ok(l.some(r => r.kind === 'yağma')); assert.ok(g.ore >= v && g.ore < 260); assert.deepEqual(Eco.incoming(g, NOW + 61 * H), []);
});
test('satın alınan kalkan bütün akınları durdurur', () => { const g = raider({ ore: 260 }); g.b.kalkan = 0; assert.ok(Eco.buyShield(g, 'k3', NOW)); Eco.raidBegin(g, NOW); const l = Eco.incoming(g, NOW + 60 * H); assert.equal(l.length, 3); assert.ok(l.every(r => r.kind === 'kalkan')); assert.equal(g.ore, 260); });
test('yağmalanan oyuncu bedava kalkan ve bir intikam hakkı alır', () => {
  const g = raider({ ore: 260 }); g.b.kalkan = 0; Eco.raidBegin(g, NOW); const t = NOW + .1 * H, l = Eco.incoming(g, t); assert.equal(l.length, 1); assert.ok(Eco.shieldOn(g, t)); const r = Eco.revenge(g, t); assert.ok(r.open >= l[0].lost * 2); Eco.raidEnd(g, r, 5, false, 'rev'); assert.equal(Eco.revenge(g, t), null); assert.equal(g.raid.hit.length, 0);
});
test('yakalanınca ganimetin yarısı düşer', () => { const g = raider(), t = Eco.raidList(g)[0]; Eco.raidBegin(g); assert.equal(Eco.raidEnd(g, t, 30, true).got, 15); assert.equal(g.ore, 55); assert.deepEqual(g.raid.hit, [0]); });
test('deneme dalışı hiçbir şeyi değiştirmez', () => { const g = raider(), t = Eco.raidList(g)[0], b = structuredClone(g); Eco.raidEnd(g, t, 30, false, 'try'); assert.deepEqual(g, b); });
test('halka dilimi her zaman halkanın içindedir', () => { for (let i = 0; i < 5; i++) for (let s = 0; s <= 5; s++) for (const r of [0, .5, .999]) { const q = Eco.raidRing(i, s, () => r).z; assert.ok(q.a >= .5 && q.a < q.pa + 1e-9 && q.pa < q.pb && q.pb <= q.b + 1e-9 && q.b <= .94, JSON.stringify([i, s, q])); } });

// ---------- ittifak ve hafta ----------
test('ittifak seferi malzemeyi istasyona taşır ve üç kat puan yazar', () => {
  const g = raider({ mal: 50 }); assert.equal(Eco.start(g, { dir: 'ally', rocket: 'serce', booster: 'temel', kol: 0, mal: 20, ore: 0 }), null); assert.ok(Eco.join(g, 1)); assert.equal(Eco.join(g, 2), false);
  const r = Eco.finish(g, Eco.start(g, { dir: 'ally', rocket: 'serce', booster: 'temel', kol: 0, mal: 20, ore: 0 }), good); assert.equal(g.ally.don, 20); assert.equal(g.mal, 30); assert.equal(r.pts, 65);
});
test('hafta ödülleri sırayla ve bir kez alınır', () => { const g = raider(); Eco.warWeek(g).pts = 130; const c = g.coin; assert.equal(Eco.warClaim(g).coin, 100); assert.equal(g.coin, c + 100); assert.equal(Eco.warClaim(g).gem, 10); assert.equal(Eco.warClaim(g), null); });

// ---------- mağaza ----------
test('kalkan bekleme süresi dolmadan yeniden alınamaz, farklı boylar eklenir', () => { const g = rich(); assert.ok(Eco.buyShield(g, 'k1', NOW)); assert.equal(Eco.buyShield(g, 'k1', NOW + H), false); assert.ok(Eco.buyShield(g, 'k3', NOW)); assert.equal(g.shield, NOW + 96 * H); assert.ok(Eco.buyShield(g, 'k1', NOW + 3 * Eco.DAY)); });
test('elmas yetmezse hiçbir şey alınmaz', () => { const g = rich('moon', { gem: 5 }), b = structuredClone(g); for (const f of [() => Eco.buyShield(g, 'k1', NOW), () => Eco.buyItem(g, 'ekip'), () => Eco.buyCrate(g, 'mal'), () => Eco.buyCrew(g), () => Eco.buyPaint(g, 'neon')]) assert.equal(f(), false); assert.deepEqual(g, b); });
test('üretim hızlandırıcı yalnız açık kaldığı sürede iki kat kazar', () => { const g = lv(rich('moon', { ore: 0, pop: 200 }), 3), h = structuredClone(g); Eco.buyItem(g, 'uretim'); Eco.useItem(g, 'uretim', NOW); Eco.tick(g, 10, NOW + 10000); Eco.tick(h, 10, NOW + 10000); assert.ok(Math.abs(g.ore - 2 * h.ore) < 1e-9); g.ore = h.ore = 0; Eco.tick(g, 10, NOW + 9 * H); Eco.tick(h, 10, NOW + 9 * H); assert.equal(g.ore, h.ore); });
test('usta ekip vardiyayı ikiye katlar, sayısı düşer', () => { const g = lv(rich(), 2); g.b.merkez = 3; Eco.buyItem(g, 'ekip'); Eco.useItem(g, 'ekip'); Eco.build(g, 'kubbe'); const r = Eco.finish(g, Eco.start(g, mine()), good); assert.equal(r.work, 4); assert.equal(g.fx.ekip, 2); });
test('paraşüt yükü ve satın alınan roketi bir kez kurtarır', () => { const g = rich(); g.st.flights = 1; Eco.buyRocket(g, 'atmaca'); Eco.buyItem(g, 'parasut'); Eco.useItem(g, 'parasut'); let r = Eco.finish(g, Eco.start(g, mine({ rocket: 'atmaca' })), { ...lost, boom: true }); assert.ok(r.saved); assert.equal(g.rockets.atmaca, 1); assert.equal(g.ore, 40); r = Eco.finish(g, Eco.start(g, mine({ rocket: 'atmaca' })), { ...lost, boom: true }); assert.equal(r.saved, false); assert.equal(g.rockets.atmaca, 0); });
test('başlangıç paketi bir kez, kart 30 gün, günlük hediye günde bir', () => {
  const g = rich('moon', { gem: 0 }); assert.ok(Eco.grant(g, 'baslangic', NOW)); assert.equal(Eco.grant(g, 'baslangic', NOW), false); assert.equal(g.gem, 300); assert.ok(Eco.shieldOn(g, NOW));
  assert.equal(Eco.daily(g, NOW), 8); assert.equal(Eco.daily(g, NOW), 0); Eco.grant(g, 'kart', NOW); assert.equal(Eco.daily(g, NOW + Eco.DAY), 48); assert.equal(Eco.cardOn(g, NOW + 31 * Eco.DAY), false); assert.equal(Eco.offline(g, NOW), 16 * 3600);
});
test('boya uçuşu değiştirmez', () => { const g = rich(), a = Eco.thrust(g, 20); Eco.buyPaint(g, 'altin'); assert.equal(Eco.thrust(g, 20), a); });

// ---------- kayıt ----------
test('bozuk kayıt oyunu çökertmez', () => { assert.equal(Eco.revive(null), null); assert.equal(Eco.revive({ v: 6, side: 'pluto' }), null); const g = Eco.revive({ v: 6, side: 'mars', coin: 'x', gem: -4, b: { maden: 99 }, boosters: { celik: [9, 'a'] }, goal: 77, jobs: [{ k: 'yok' }, null], raid: { rev: 5 }, ally: { id: 9 }, war: 'a' }); assert.equal(g.coin, 200); assert.equal(g.gem, 0); assert.equal(g.b.maden, 5); assert.deepEqual(g.boosters.celik, [5]); assert.equal(g.goal, Eco.GOALS.length); assert.equal(g.ally, null); assert.deepEqual(g.jobs, []); });
test('v0.5 kaydı kayıpsız taşınır', () => { const g = Eco.revive({ v: 5, side: 'moon', coin: 740, mal: 33, pop: 20, ore: 61, b: { kubbe: 3, maden: 2, depo: 2, sera: 1, kalkan: 1 }, rockets: { atmaca: 1 }, st: { flights: 9, supply: 4, mine: 5 }, goal: 6 }); assert.equal(g.b.merkez, 3); assert.equal(g.coin, 740); assert.equal(g.rockets.atmaca, 1); assert.ok(g.goal > 4 && g.goal < Eco.GOALS.length); });
test('kayıt gidip gelince aynı kalır', () => { const g = raider(); Eco.join(g, 0); Eco.build(g, 'sera'); g.b.merkez = 4; Eco.build(g, 'depo'); Eco.grant(g, 'baslangic'); Eco.buyPaint(g, 'neon'); g.sel.paint = 'neon'; Eco.raidBegin(g); assert.deepEqual(Eco.revive(JSON.parse(JSON.stringify(g))), g); });
