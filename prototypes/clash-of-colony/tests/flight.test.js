const test = require('node:test'), assert = require('node:assert/strict');
const { rng, fly } = require('./helpers.js');
test('kusursuz oyuncu varır ve iticiyi sağlam indirir', () => { const r = rng(3); for (let i = 0; i < 6; i++) { const o = fly(r, .01, { th: .88 }); assert.ok(o.arrived); assert.ok(o.landed, o.s.bst.result); } });
test('hiç dokunulmazsa roket patlar', () => assert.ok(fly(rng(5), 0, {}, { never: true }).boom));
test('her itici ve güçlendirme düzeyinde iniş mümkündür', () => { const r = rng(9); for (const m of [{ fuel: 1, heat: 1 }, { fuel: 2.08, heat: .3 }]) for (let i = 0; i < 4; i++) assert.ok(fly(r, .02, { th: .9, ...m }).landed); });
