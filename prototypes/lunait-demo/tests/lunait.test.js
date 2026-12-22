// PROTOTYPE - NOT FOR PRODUCTION
const test = require('node:test'), assert = require('node:assert/strict');
const { L, Rules: R, fly } = require('./helpers.cjs');
const rich = (o = {}) => Object.assign(R.fresh(), { coin: 1e5 }, o);

test('yük ücreti rehberdeki örnekle aynıdır: Kartal, 6 astronot, 10 malzeme', () => {
  assert.equal(R.cost(6, 10), 110); assert.deepEqual(['buzul', 'mantar', 'koz', 'halka'].map(k => R.payout(k, 6, 10)), [232, 256, 293, 329]);
});
test('her roket ve her gezegende dolu yük masrafından fazlasını öder', () => { for (const r of R.RKS) for (const k of R.PK) for (const b of [0, 5]) { const s = rich({ rocket: r }); s.ups[r].bolme = b; const c = R.cap(s); assert.ok(R.payout(k, c.a, c.m) > R.cost(c.a, c.m), `${r} ${k}`); } });
test('coini biten oyuncu tek astronotla uçabilir', () => { const s = rich({ coin: 0 }); s.st.flights = 5; const q = R.start(s, 2, 2); assert.deepEqual([q.a, q.m, q.cost, s.coin], [1, 0, 0, 0]); });
test('başarılı görev: halka, iniş, çarpan ve teslimat toplanır', () => {
  const s = rich({ rocket: 'kartal', own: { serce: 1, kartal: 1 } }); s.st.flights = 4; s.ups.kartal.bolme = 2; const c0 = s.coin, q = R.start(s, 6, 10), r = R.finish(s, q, { boom: false, alt: 10446, ring: 126, land: 73 });
  assert.equal(r.planet, 'koz'); assert.equal(r.total, 611); assert.equal(s.coin, c0 - 110 + 611); assert.equal(R.double(s, r), 611); assert.equal(R.double(s, r), 0, 'ikinci kez katlanmaz');
});
test('patlamada yükleme gideri yanar, reklam yalnız bir kez geri verir', () => { const s = rich(); s.st.flights = 4; const c0 = s.coin, q = R.start(s, 2, 2), r = R.finish(s, q, { boom: true, alt: 3000, ring: 40, land: 0 }); assert.equal(s.coin, c0 - q.cost + 40); assert.equal(R.rescue(s, r), q.cost); assert.equal(R.rescue(s, r), 0); assert.equal(s.coin, c0 + 40); assert.equal(s.best, 0); });
test('üs 30 astronot ve 60 malzemede bir kez kurulur', () => { const s = rich(); s.pl.buzul = { a: 28, m: 58, n: 3, built: false }; const go = () => R.finish(s, { a: 2, m: 2, cost: 0, rocket: 'serce' }, { boom: false, alt: 7000, ring: 0, land: 0 }); assert.equal(go().base, 760); assert.equal(go().base, 0); assert.equal(s.pl.buzul.a, 30); });
test('ilk Ay inişi finali bir kez açar', () => { const s = rich(), go = () => R.finish(s, { a: 1, m: 0, cost: 0, rocket: 'serce' }, { boom: false, alt: 19500, ring: 0, land: 0 }).final; assert.deepEqual([go(), go()], [true, false]); });
test('dönüş kazancı 8 saatte durur, saat geri alınırsa sıfırdır', () => { const s = rich({ last: 1e9 }); s.pl.buzul.a = 18; s.pl.mantar.a = 20; assert.equal(R.away(s, 1e9 + 30 * 36e5).coin, 304); assert.equal(R.away(s, 1e9 - 5).coin, 0); });
test('günlük ödül günde bir kez, coin reklamı günde beş kez', () => { const s = rich(); assert.equal(R.daily(s, 'a'), 100); assert.equal(R.daily(s, 'a'), 0); assert.equal(R.daily(s, 'b'), 150); for (let i = 0; i < 5; i++) assert.equal(R.adTake(s, 'a'), 370); assert.equal(R.adTake(s, 'a'), 0); assert.equal(R.adTake(s, 'b'), 370); });
test('internetsiz kazanç bekler, bağlantı gelince bir kez eklenir', () => { const s = rich({ off: true }), c = s.coin; R.finish(s, { a: 1, m: 0, cost: 0, rocket: 'serce' }, { boom: false, alt: 1200, ring: 10, land: 0 }); assert.equal(s.coin, c); assert.equal(R.online(s), 28); assert.equal(s.coin, c + 28); assert.equal(R.online(s), 0); });
test('bozuk kayıt yok sayılır, eksik kayıt tamamlanır', () => { assert.equal(R.revive({ v: 9 }), null); assert.equal(R.revive({ v: 1, coin: 'x' }), null); const g = R.revive({ v: 1, coin: 5, up: { motor: 2 }, rocket: 'kartal', own: { serce: 1, kartal: 1 } }); assert.equal(g.ups.kartal.motor, 2, 'eski ortak yükseltme seçili rokete geçer'); assert.equal(g.ups.serce.motor, 0); assert.equal(g.ups.kartal.kademe, 4); assert.equal(g.pl.ay.n, 0); });

test('yükseltme yalnız seçili rokete işler', () => {
  const s = rich({ own: { serce: 1, atmaca: 1 } }), before = JSON.stringify(s.ups.atmaca); for (const k of R.UPS) assert.ok(R.buyUp(s, k), k); assert.equal(R.ups(s).kademe, 4); assert.equal(R.ups(s).motor, 1); assert.equal(JSON.stringify(s.ups.atmaca), before);
  s.rocket = 'atmaca'; assert.equal(R.mods(s).n, 3); assert.equal(R.mods(s).mot, 1); assert.equal(R.cap(s).a, 3); assert.equal(R.cap(s, 'serce').a, 3);
});
test('kademe yediye kadar çıkar, sonra satılmaz; coin yetmezse alınmaz', () => { for (const r of R.RKS) { const s = rich({ rocket: r }); while (R.buyUp(s, 'kademe')); assert.equal(R.ups(s).kademe, 7); assert.equal(R.nextUp(s, 'kademe'), null); } const p = rich({ coin: 10 }); assert.equal(R.buyUp(p, 'kademe'), false); assert.equal(p.coin, 10); });
test('her kademe roketi daha yükseğe çıkarır, motor yalnız ilk iticiyi güçlendirir', () => {
  const a = [3, 4, 5, 6, 7].map(n => fly(3, 1, undefined, null, { N: n }).asc); a.forEach((q, i) => { assert.equal(q.hits.length, i + 3); i && assert.ok(q.A > a[i - 1].A); });
  const v = mot => { Object.assign(L.C, { N: 3, ACCM: 1, MOT: mot, ZW: 1 }); const s = L.create(() => .5), d = []; L.step(s, .01, { tap: true }); for (let i = 0; i < 3000 && s.asc.i < 2; i++) { const j = s.asc.i, b = s.asc.mode === 'burn', x = s.asc.V; L.step(s, .01, { tap: b && s.asc.bar >= .99 }); if (b) d[j] = (d[j] || 0) + s.asc.V - x; } return d; };
  const x = v(1), y = v(2); assert.ok(y[0] > x[0] * 1.8); assert.ok(Math.abs(y[1] - x[1]) < 1e-6);
});
test('daha güçlü roket daha yükseğe çıkar', () => { const a = R.RKS.map(k => fly(3, R.ROCKETS[k][2]).asc.A); a.forEach((v, i) => i && assert.ok(v > a[i - 1])); });
// elle iniş: piste eğilen ve son anda motoru yakan basit bir oyuncu
const pilot = (b, L) => { const dx = L.C.PAD.x - b.p.x, dz = L.C.PAD.z - b.p.z, k = Math.max(6, b.p.y / 14), c = v => Math.max(-1, Math.min(1, v)); return { x: c((dx / k - b.v.x) / 12), z: c((dz / k - b.v.z) / 12), on: -b.v.y > Math.max(2, Math.sqrt(2 * 9 * Math.max(0, b.p.y - 6))) }; };
test('elle iniş mümkündür ve hiç motor yakılmazsa itici kaybedilir', () => { for (const seed of [3, 8, 21]) { const s = fly(seed, 1, undefined, pilot); assert.ok(s.bst.pts > 0, `${seed} ${s.bst.result} ${JSON.stringify(s.bst.touch)}`); } assert.equal(fly(3, 1, undefined, () => ({ x: 0, z: 0, on: false })).bst.pts, 0); });
module.exports = { pilot };
