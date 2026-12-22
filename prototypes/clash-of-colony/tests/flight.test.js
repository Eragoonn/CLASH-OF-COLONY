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
test('iniş yardımında iyi ve güzel dokunuş da iticiyi piste indirir', () => {
  for (const at of ['a', 'm']) { let ok = 0; for (let n = 0; n < 5; n++) {
    const s = L.create(rng(40 + n)); L.step(s, .02, { tap: true });
    for (let k = 0; k < 60 * 200 && s.phase !== 'over'; k++) { const r = L.activeRing(s); L.step(s, 1 / 60, { tap: !!r && r.bar >= r.z[at] + .005 }); }
    ok += s.bst.pts > 200;
  } assert.ok(ok >= 4, `${at} ${ok}`); }
});
