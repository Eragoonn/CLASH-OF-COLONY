// PROTOTYPE - NOT FOR PRODUCTION
// Testler için elle iniş eklenmiş uçuş mantığı ve halkaya basan bot
const { readFileSync } = require('node:fs'), path = require('node:path');
const m = { exports: {} }; new Function('module', require('../src/manual.cjs')(readFileSync(path.join(__dirname, '../../clash-of-colony/src/logic.js'), 'utf8')))(m);
const L = m.exports, Rules = require('../src/rules.js');
const rng = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
// pick: halkanın hangi anında basılacağı. man: elle inişte her adımda çağrılan kumanda
function fly(seed, th, pick = z => (z.pa + 1) / 2, man = null, o = {}) {
  Object.assign(L.C, { N: 7, MOT: 1, ACCM: th, ZW: 1, FUELM: 1, HKM: 1, ...o }); const s = L.create(rng(seed)); L.step(s, .02, { tap: true });
  for (let i = 0; i < 20000 && s.phase !== 'over'; i++) { const b = s.bst; if (man && b.ph === 'glide') b.ph = 'man'; if (b.ph === 'man') b.man = man(b, L); const r = L.activeRing(s); L.step(s, 1 / 60, { tap: !!r && r.bar >= pick(r.z) }); }
  return s;
}
module.exports = { L, Rules, rng, fly };
