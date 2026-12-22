// PROTOTYPE - NOT FOR PRODUCTION
// Test yardımcıları: tohumlu rastgelelik ve halkaya basan bot. Uçuş mantığı v0.7 ile aynıdır; elle iniş ve motor çarpanı Lunait demosundaki ekle gelir.
const { readFileSync } = require('node:fs'), path = require('node:path'), Eco = require('../src/economy.js');
const M_ = { exports: {} }; new Function('module', require('../../lunait-demo/src/manual.cjs')(readFileSync(path.join(__dirname, '../../clash-of-colony/src/logic.js'), 'utf8')))(M_);
const Logic = M_.exports;
function rng(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }
function gauss(rnd) { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return (u - 3) / Math.SQRT1_2; }
function setKnobs(m = {}) { Object.assign(Logic.C, { N: m.n || 7, MOT: m.mot || 1, ACCM: m.th || 1, ZW: m.zw || 1, FUELM: m.fuel || 1, HKM: m.heat || 1 }); }
// sd: oyuncunun zamanlama hatası (sn). ascentOnly: itici inişini atlar, hızlıdır.
function fly(rnd, sd, m = {}, { ascentOnly = false, never = false, care = 2.2, pilot = null } = {}) {
  setKnobs(m);
  const L = Logic, s = L.create(rnd); L.step(s, .02, { tap: true });
  let key = '', err = 0, T = 0, t = 0;
  while (s.phase !== 'over' && t < 300) {
    if (pilot && s.bst.ph === 'glide') s.bst.ph = 'man'; if (s.bst.ph === 'man') s.bst.man = pilot(s.bst, L);
    const r = L.activeRing(s); let tap = false;
    if (r && !never) {
      const k = r.kind + (r.i ?? '');
      if (k !== key) { key = k; err = gauss(rnd) * sd; T = r.kind === 'asc' ? L.C.DUR[r.i] : r.kind === 'lb' ? 0 : s.bst.ring.T; }
      // Mükemmelin ortasını hedefler; halka bitince patladığı için kendi hata payı kadar erken basar.
      // Süreye bakar ki halka bittikten sonraki kısa tolerans da kullanılabilsin.
      const b = s.bst, asc = r.kind === 'asc', lb = r.kind === 'lb';
      const L3 = L.C.LB_Z[3], dur = lb ? Math.max(1, b.ring.y0 - L3 * L.idealIgn(b)) / Math.max(1, -b.v.y) : T;
      const now = asc ? s.asc.bt / T : lb ? (b.p.y < L3 * L.idealIgn(b) ? 1 + (L3 * L.idealIgn(b) - b.p.y) / Math.max(1, b.ring.y0 - L3 * L.idealIgn(b)) : r.bar) : b.ring.t / T;
      tap = now >= Math.min((r.z.pa + 1) / 2, 1 - (care * sd - L.C.GRACE) / dur) + err / dur;
    }
    if (ascentOnly && s.bst.on) s.bst.done = true;
    L.step(s, 1 / 60, { tap }); t += 1 / 60;
    if (ascentOnly && ['boom', 'done'].includes(s.asc.mode)) break;
  }
  const a = s.asc, b = s.bst;
  return { boom: a.mode === 'boom', arrived: a.mode === 'done' && a.V >= L.C.ORBIT, landed: b.pts > 0, V: a.V, need: L.C.ORBIT, alt: a.A, coins: s.coins, score: s.score, t, s };
}
module.exports = { Logic, Eco, rng, gauss, fly, setKnobs };
