// Test yardımcıları: tohumlu rastgelelik ve halkaya basan bot.
const Logic = require('../src/logic.js'), Eco = require('../src/economy.js');
function rng(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }
function gauss(rnd) { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return (u - 3) / Math.SQRT1_2; }
function setKnobs(m = {}) { Object.assign(Logic.C, { ACCM: m.th || 1, ZW: m.zw || 1, FUELM: m.fuel || 1, HKM: m.heat || 1 }); }
// sd: oyuncunun zamanlama hatası (sn). ascentOnly: itici inişini atlar, hızlıdır.
function fly(rnd, sd, m = {}, { ascentOnly = false, never = false, care = 2.2 } = {}) {
  setKnobs(m);
  const L = Logic, s = L.create(rnd); L.step(s, .02, { tap: true });
  let key = '', err = 0, T = 0, t = 0;
  while (s.phase !== 'over' && t < 300) {
    const r = L.activeRing(s); let tap = false;
    if (r && !never) {
      const k = r.kind + (r.i ?? '');
      if (k !== key) { key = k; err = gauss(rnd) * sd; T = r.kind === 'asc' ? L.C.DUR[r.i] : r.kind === 'lb' ? 0 : s.bst.ring.T; }
      // Mükemmelin ortasını hedefler; kalkışta halka bitince roket patladığı için kendi hata payı kadar erken basar.
      const mid = (r.z.pa + 1) / 2, safe = r.kind === 'asc' ? Math.min(mid, 1 - (care * sd - L.C.GRACE) / T) : mid;
      // Kalkışta süreye bakar: halka bittikten sonraki kısa tolerans da kullanılabilsin.
      tap = (r.kind === 'asc' ? s.asc.bt / T : r.bar) >= safe + (T ? err / T : err * Math.max(1, -s.bst.v.y) / s.bst.ring.y0);
    }
    if (ascentOnly && s.bst.on) s.bst.done = true;
    L.step(s, 1 / 60, { tap }); t += 1 / 60;
    if (ascentOnly && ['boom', 'done'].includes(s.asc.mode)) break;
  }
  const a = s.asc, b = s.bst;
  return { boom: a.mode === 'boom', arrived: a.mode === 'done' && a.V >= L.C.ORBIT, landed: b.pts > 0, V: a.V, need: L.C.ORBIT, alt: a.A, coins: s.coins, score: s.score, t, s };
}
module.exports = { Logic, Eco, rng, gauss, fly, setKnobs };
