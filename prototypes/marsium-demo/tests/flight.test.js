// PROTOTYPE - NOT FOR PRODUCTION
const test = require('node:test'), assert = require('node:assert/strict');
const { rng, fly } = require('./helpers.js');
test('kusursuz oyuncu varır ve iticiyi sağlam indirir', () => { const r = rng(3); for (let i = 0; i < 6; i++) { const o = fly(r, .01, { th: .88 }); assert.ok(o.arrived); assert.ok(o.landed, o.s.bst.result); } });
test('hiç dokunulmazsa roket patlar', () => assert.ok(fly(rng(5), 0, {}, { never: true }).boom));
test('her itici ve güçlendirme düzeyinde iniş mümkündür', () => { const r = rng(9); for (const m of [{ fuel: 1, heat: 1 }, { fuel: 2.08, heat: .3 }]) for (let i = 0; i < 4; i++) assert.ok(fly(r, .02, { th: .9, ...m }).landed); });

// ---------- boşalan halka ----------
const { Logic: L } = require('./helpers.js');
const RANK = { early: 0, good: 1, great: 2, perfect: 3 };
test('halkanın sonuna yaklaştıkça dokunuş hiç kötüleşmez ve dört derece de vardır', () => {
  for (const zw of [1, 1.5, 2.6]) for (let i = 0; i < L.C.N; i++) {
    L.C.ZW = zw; const z = L.zones(i), seen = new Set(); let last = -1;
    for (let b = 0; b <= 1.0001; b += .002) { const q = L.grade(Math.min(1, b), z); assert.ok(RANK[q] >= last, `${i} ${b} ${q}`); last = RANK[q]; seen.add(q); }
    assert.equal(seen.size, 4);
  }
  L.C.ZW = 1;
});
test('kalkışta son an mükemmeldir, tolerans geçince roket patlar', () => {
  const run = at => { const s = L.create(rng(2)); L.step(s, .02, { tap: true }); for (let t = 0; t < at; t += 1 / 120) L.step(s, 1 / 120, {}); L.step(s, 1 / 120, { tap: true }); return s.asc; };
  assert.equal(run(L.C.DUR[0] - .03).hits[0], 'perfect'); assert.equal(run(L.C.DUR[0] * .3).hits[0], 'early'); assert.equal(run(L.C.DUR[0] + .2).mode, 'boom');
});
test('kaçırılan her halka patlatır: yedi kademede roket, üç yanışta itici', () => {
  const skip = miss => { const s = L.create(rng(4)); L.step(s, .02, { tap: true }); for (let k = 0; k < 12000 && s.phase !== 'over'; k++) { const r = L.activeRing(s); L.step(s, 1 / 60, { tap: !!r && r.kind + (r.i ?? '') !== miss && r.bar >= (r.z.pa + 1) / 2 }); } return s; };
  for (let i = 0; i < L.C.N; i++) assert.equal(skip('asc' + i).asc.mode, 'boom', `kademe ${i + 1}`);
  for (const k of ['bb', 'en', 'lb']) { const s = skip(k); assert.equal(s.asc.mode, 'done', k); assert.equal(s.bst.result, 'kacti', k); assert.equal(s.bst.pts, 0, k); }
});
test('her üst kademe daha çok hız ve coin verir, daha az yalpalatır', () => {
  const fly7 = at => { const s = L.create(rng(3)); L.step(s, .02, { tap: true }); while (!['done', 'boom'].includes(s.asc.mode)) { const r = L.activeRing(s); L.step(s, 1 / 120, { tap: !!r && r.kind === 'asc' && r.bar >= at(r.z) }); } return s; };
  const runs = [() => .6, z => (z.a + z.m) / 2, z => (z.m + z.pa) / 2, z => (z.pa + 1) / 2].map(fly7);
  assert.deepEqual(runs.map(s => s.asc.hits[0]), ['early', 'good', 'great', 'perfect']);
  for (let i = 1; i < 4; i++) { assert.ok(runs[i].asc.V > runs[i - 1].asc.V + 1, `hız ${i}`); assert.ok(runs[i].coins > runs[i - 1].coins, `coin ${i}`); }
  assert.ok(runs[0].asc.V < L.C.ORBIT && runs[1].asc.V >= L.C.ORBIT);
  const { SWAY, FUEL } = L.C; assert.ok(SWAY.early > SWAY.good && SWAY.good > SWAY.great && SWAY.great > SWAY.perfect); assert.ok(FUEL.early < FUEL.good && FUEL.good < FUEL.great && FUEL.great < FUEL.perfect);
});
test('iticinin iniş yeri ve coini halka kademelerini izler: mükemmel merkeze, iyi kenara, kötü dışarıya', () => {
  const AT = { early: () => .5, good: z => (z.a + z.m) / 2, great: z => (z.m + z.pa) / 2, perfect: z => (z.pa + 1) / 2 };
  const run = (q, u) => {
    const s = L.create(() => u); L.step(s, .02, { tap: true }); let coin = 0;
    for (let k = 0; k < 12000 && s.phase !== 'over'; k++) {
      const r = L.activeRing(s); L.step(s, 1 / 60, { tap: !!r && r.bar >= AT[r.kind === 'asc' ? 'perfect' : q](r.z) });
      for (const e of s.ev.splice(0)) if (e.t === 'landcoin') coin = e.coin;
    }
    return { r: s.bst.touch.r, res: s.bst.result, coin };
  };
  const R0 = L.C.PAD.r;
  for (const u of [.01, .25, .49, .51, .75, .99]) {
    const [k, i, h, m] = ['early', 'good', 'great', 'perfect'].map(q => run(q, u));
    assert.equal(m.res, 'kusursuz'); assert.equal(h.res, 'yumusak'); assert.equal(i.res, 'kenar'); assert.equal(k.res, 'disari');
    assert.ok(m.r < h.r && h.r < i.r && i.r <= R0 && k.r > R0, JSON.stringify({ u, k, i, h, m }));
    assert.ok(m.coin > h.coin && h.coin > i.coin && i.coin > k.coin && k.coin > 0);
  }
});
test('renkli dilimler halkanın son onda birini geçmez, öncesi kötüdür', () => { const z = L.zones(); assert.ok(1 - z.a <= .1); assert.equal(L.grade(z.a - .001, z), 'early'); });
test('iniş yardımında iyi ve harika dokunuş da iticiyi piste indirir', () => {
  for (const at of ['a', 'm']) { let ok = 0; for (let n = 0; n < 5; n++) {
    const s = L.create(rng(40 + n)); L.step(s, .02, { tap: true });
    for (let k = 0; k < 60 * 200 && s.phase !== 'over'; k++) { const r = L.activeRing(s); L.step(s, 1 / 60, { tap: !!r && r.bar >= r.z[at] + .005 }); }
    ok += s.bst.pts > 200;
  } assert.ok(ok >= 4, `${at} ${ok}`); }
});

// ---------- elle iniş ----------
const pilot = (b, L) => { const dx = L.C.PAD.x - b.p.x, dz = L.C.PAD.z - b.p.z, k = Math.max(6, b.p.y / 14), c = v => Math.max(-1, Math.min(1, v)); return { x: c((dx / k - b.v.x) / 12), z: c((dz / k - b.v.z) / 12), on: -b.v.y > Math.max(2, Math.sqrt(2 * 9 * Math.max(0, b.p.y - 6))) }; };
test('iniş yardımı kapalıyken oyuncu iticiyi piste indirebilir, hiç motor yakmazsa kaybeder', () => {
  for (const [n, th] of [[3, 2.2], [5, 1.4], [7, 1.2]]) { const o = fly(rng(8), .01, { n, th }, { pilot }); assert.ok(o.landed, o.s.bst.result); } assert.equal(fly(rng(8), .01, { n: 3, th: 2.2 }, { pilot: () => ({ x: 0, z: 0, on: false }) }).landed, false);
});
