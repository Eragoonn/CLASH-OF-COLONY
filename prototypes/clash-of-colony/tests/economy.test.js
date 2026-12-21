const test = require('node:test'), assert = require('node:assert/strict');
const { Eco } = require('./helpers.js');
const rich = (side = 'moon') => Object.assign(Eco.fresh(side), { coin: 9999, mal: 999, ore: 40 });
const mine = (g, o = {}) => ({ dir: 'mine', rocket: 'serce', booster: 'temel', kol: 0, mal: 0, ore: 10, ...o });
const good = { boom: false, arrived: true, landed: true, coins: 50, V: 10, need: 8, alt: 100, score: 1 };

test('maden birimi 10 coin eder, iki tarafta da', () => {
  for (const s of ['moon', 'mars']) { const g = rich(s), M = Eco.start(g, mine(g)); assert.equal(Eco.finish(g, M, good).sale, 100); }
});
test('Ay ve Mars seferi aynı koşullarda uçar', () => {
  const a = Eco.start(rich('moon'), mine()), b = Eco.start(rich('mars'), mine()); assert.deepEqual(a, b);
});
test('temel roket ve itici patlasa da kaybolmaz', () => {
  const g = rich(), M = Eco.start(g, mine(g)), r = Eco.finish(g, M, { ...good, boom: true, arrived: false, landed: false });
  assert.equal(r.lostRocket, false); assert.equal(r.lostBooster, false); assert.ok(Eco.ownRocket(g, 'serce')); assert.equal(Eco.liveBoosters(g, 'temel'), Infinity);
});
test('satın alınan roket patlarsa stoktan düşer, yük ve yakıt geri gelmez', () => {
  const g = rich(); g.st.flights = 1; Eco.buyRocket(g, 'atmaca'); const c = g.coin, M = Eco.start(g, mine(g, { rocket: 'atmaca' })), r = Eco.finish(g, M, { ...good, coins: 0, boom: true, arrived: false, landed: true });
  assert.ok(r.lostRocket); assert.equal(g.rockets.atmaca, 0); assert.equal(g.coin, c - 45); assert.equal(g.ore, 30); assert.equal(g.sel.rocket, 'serce');
});
test('itici 5 sefer dayanır, sonra yenilenir ya da satılır', () => {
  const g = rich(); Eco.buyBooster(g, 'celik'); let r;
  for (let i = 0; i < 5; i++) { g.ore = 40; r = Eco.finish(g, Eco.start(g, mine(g, { booster: 'celik' })), good); }
  assert.ok(r.deadBooster); assert.equal(Eco.start(g, mine(g, { booster: 'celik' })), null);
  const h = structuredClone(g), c = g.coin; assert.ok(Eco.renewBooster(g, 'celik')); assert.equal(g.coin, c - 125); assert.equal(Eco.liveBoosters(g, 'celik'), 1);
  assert.ok(Eco.sellBooster(h, 'celik')); assert.equal(h.coin, c + 50); assert.equal(h.boosters.celik.length, 0);
});
test('kötü inen itici stoktan düşer, diğerleri kalır', () => {
  const g = rich(); g.boosters.celik = [5, 2, 0]; const M = Eco.start(g, mine(g, { booster: 'celik' })); assert.equal(M.bLeft, 1);
  assert.ok(Eco.finish(g, M, { ...good, landed: false }).lostBooster); assert.deepEqual(g.boosters.celik, [5, 0]);
});
test('ikmal seferi kolonist ve malzeme getirir, kubbe kapasitesini aşamaz', () => {
  const g = rich(); assert.equal(Eco.start(g, { dir: 'supply', rocket: 'serce', booster: 'temel', kol: 9, mal: 1, ore: 0 }), null);
  const M = Eco.start(g, { dir: 'supply', rocket: 'serce', booster: 'temel', kol: 8, mal: 5, ore: 0 }); Eco.finish(g, M, good); assert.equal(g.pop, 8); assert.equal(g.mal, 1004);
});
test('ulaşamayan ikmal hiçbir şey getirmez', () => {
  const g = rich(), M = Eco.start(g, { dir: 'supply', rocket: 'serce', booster: 'temel', kol: 4, mal: 5, ore: 0 }); Eco.finish(g, M, { ...good, arrived: false }); assert.equal(g.pop, 0); assert.equal(g.mal, 999);
});
test('yük arttıkça itiş düşer, motor bunu telafi eder', () => {
  const g = rich(); assert.ok(Eco.thrust(g, 5) > Eco.thrust(g, 20)); const t = Eco.thrust(g, 20); g.up.motor = 3; assert.ok(Eco.thrust(g, 20) > t);
});
test('coin bitse de oyuncu tıkanmaz', () => {
  const g = Eco.fresh('mars'); g.coin = 0; g.ore = 0; g.st.flights = 5; Eco.tick(g, 60); assert.ok(g.ore >= 1); assert.equal(Eco.fuelFee(g, 'serce'), 0);
  assert.ok(Eco.start(g, mine(g, { ore: 1 })));
});
test('maden depo dolunca durur', () => { const g = rich(); Eco.build(g, 'maden'); Eco.tick(g, 1e6); assert.equal(g.ore, Eco.oreCap(g)); });
test('yağma haftada bir, sessiz sinyal hiçbir şey kaybettirmez', () => {
  const g = rich(), d = new Date(2026, 11, 21); g.st.mine = 1; assert.ok(Eco.raidReady(g, d)); Eco.raidSilent(g, d); assert.equal(g.ore, 40);
  assert.equal(Eco.raidReady(g, new Date(2026, 11, 27)), false); assert.ok(Eco.raidReady(g, new Date(2026, 11, 28)));
});
test('yakalanınca ganimetin yarısı gider', () => { const g = rich(), r = Eco.raidEnd(g, 30, true); assert.equal(r.got, 15); assert.equal(r.lost, 4); });
test('deneme dalışı depoyu ve haftalık hakkı değiştirmez', () => { const g = rich(), b = structuredClone(g); Eco.raidEnd(g, 30, false, undefined, true); assert.deepEqual(g, b); });
test('ilk sefer yakıtsız, sonrakiler roketin yakıt ücretini öder', () => { const g = rich(); assert.equal(Eco.fuelFee(g, 'atmaca'), 0); g.st.flights = 1; assert.equal(Eco.fuelFee(g, 'atmaca'), 45); });
test('bozuk kayıt oyunu çökertmez', () => {
  assert.equal(Eco.revive(null), null); assert.equal(Eco.revive({ v: 5, side: 'pluto' }), null);
  const g = Eco.revive({ v: 5, side: 'mars', coin: 'x', b: { maden: 99 }, boosters: { celik: [9, 'a'] }, goal: 77 }); assert.equal(g.coin, 200); assert.equal(g.b.maden, 5); assert.deepEqual(g.boosters.celik, [5]); assert.equal(g.goal, Eco.GOALS.length);
});
test('yakıta coin yetmezse sefer Serçe ile önerilir', () => { const g = rich(); g.rockets.atmaca = 1; g.sel.rocket = 'atmaca'; g.st.flights = 3; g.coin = 10; const m = Eco.suggest(g, 'mine'); assert.equal(m.rocket, 'serce'); assert.ok(Eco.start(g, m)); });
