// PROTOTYPE - NOT FOR PRODUCTION
// Rokete özel yükseltme ve kademe dengesi (test değil, gözlem): node denge.cjs [acemi|orta|iyi]
// Kalkış demonun kurallarıyla botla oynanır; iticinin coini önceki ölçümlerden sabit alınır. İlerleme bu uçuşlardan örneklenir.
const { L, Rules: R, rng } = require('./tests/helpers.cjs'), C = L.C, T = R.T;
const SKILL = { acemi: [.15, 45], orta: [.09, 73], iyi: [.05, 95] };   // zamanlama hatası (sn), uçuş başına itici coini
// yalnız kalkış: itici hesabı atlanır
function asc(n, mot, zw, sd, r) {
  Object.assign(C, { N: n, ACCM: 1, MOT: mot, ZW: zw }); const s = L.create(r), g = Math.sqrt.bind(null), nz = () => g(-2 * Math.log(r() || 1e-9)) * Math.cos(6.283 * r()); let last = -1, at = 0; L.step(s, .02, { tap: true });
  for (let i = 0; i < 9000 && s.asc.mode !== 'done' && s.asc.mode !== 'boom'; i++) { const a = s.asc; s.bst.on = false; if (a.mode === 'burn' && last !== a.i) { last = a.i; at = 1 - Math.max(.03, sd * 1.75 / C.DUR[a.i]) + sd * nz() / C.DUR[a.i]; } L.step(s, 1 / 60, { tap: a.mode === 'burn' && a.bar >= at }); }
  return [s.asc.mode === 'boom' ? 0 : s.asc.A, s.coins];
}
const memo = {};
const tab = (k, n, m, z) => memo[[k, n, m, z]] ||= (() => { const r = rng(17); return Array.from({ length: 60 }, () => asc(n, 1 + T.MOTOR * m, 1 + T.CLOCK * z, SKILL[k][0], r)); })();
const value = (k, s, q, one) => { const u = R.ups(s, q), c = R.cap(s, q), th = R.ROCKETS[q][2], f = tab(k, u.kademe, u.motor, u.saat); const v = o => (o[1] + SKILL[k][1]) * R.ROCKETS[q][1] + (o[0] ? R.payout(R.planetAt(o[0] * th), c.a, c.m) : 0) - R.cost(c.a, c.m); return one ? [v(one), one[0] * th] : f.reduce((a, o) => a + v(o), 0) / f.length; };
function play(k, dbl) {
  const s = R.fresh(), r = rng(5), buy = [], first = {}; let n = 0;
  while (n < 600 && !first.ay) {
    for (;;) { // kazancı en hızlı geri ödeyen şeyi seçer, parası yetene kadar biriktirir
      const base = value(k, s, s.rocket), opt = R.UPS.map(u => [R.nextUp(s, u), u]).filter(o => o[0] !== null).map(([c, u]) => { const x = R.ups(s); x[u]++; const d = value(k, s, s.rocket) - base; x[u]--; return [c, d, u]; });
      for (const q of R.RKS) if (!s.own[q] || q !== s.rocket) { const c = s.own[q] ? 0 : R.ROCKETS[q][0], full = { ...R.ups(s, q) }; const x = R.ups(s, q), d0 = value(k, s, q) - base; let pay = c, d = d0; if (d0 <= 0) { x.kademe = Math.max(x.kademe, R.ups(s).kademe); pay += R.UPG_SUM(q, full.kademe, x.kademe); d = value(k, s, q) - base; Object.assign(x, full); } opt.push([c, d, '>' + q, pay]); }
      const best = opt.filter(o => o[1] > 1).sort((a, b) => (a[3] ?? a[0]) / a[1] - (b[3] ?? b[0]) / b[1])[0]; if (!best || s.coin - 150 < best[0]) break;
      if (best[2][0] === '>') { const q = best[2].slice(1); s.coin -= best[0]; if (!s.own[q]) buy.push(`${q} ${n}`); s.own[q] = 1; s.rocket = q; } else { s.coin -= best[0]; R.ups(s)[best[2]]++; }
    }
    n++; const u = R.ups(s), f = tab(k, u.kademe, u.motor, u.saat), [v, alt] = value(k, s, s.rocket, f[Math.floor(r() * 60)]); s.coin += Math.round(v * (dbl && v > 0 ? 2 : 1)); if (alt) first[R.planetAt(alt)] ||= n;
  }
  return `${n} uçuş | ${buy.join(', ')} | ilk iniş ${JSON.stringify(first)} | son ${s.rocket} ${JSON.stringify(R.ups(s))}`;
}
for (const k of process.argv[2] ? [process.argv[2]] : Object.keys(SKILL)) for (const d of [0, 1]) console.log(`${k}${d ? ', her uçuşta 2 kat' : ''}: ${play(k, d)}`);
