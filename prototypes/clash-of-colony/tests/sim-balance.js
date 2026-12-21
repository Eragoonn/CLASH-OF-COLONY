// Denge taraması (test değil, gözlem): node tests/sim-balance.js
const { Eco, rng, fly } = require('./helpers.js');
const P = { acemi: .15, orta: .09, iyi: .05 };
console.log('varış oranı (itişe göre)');
for (const [n, sd] of Object.entries(P)) { const r = rng(7); console.log(n.padEnd(6), [1.05, .95, .88, .82, .77, .72, .68, .62].map(th => { let k = 0; for (let i = 0; i < 300; i++) k += fly(r, sd, { th }, { ascentOnly: true }).arrived; return th + ':' + Math.round(k / 3) + '%'; }).join('  ')); }
console.log('\nilerleme: hedefler hangi seferde tamamlanıyor (sefer ~70 sn, menü ~20 sn)');
for (const [n, sd] of Object.entries(P)) {
  const rnd = rng(11), g = Eco.fresh('moon'), log = []; let fl = 0, arr = 0, min = 1e9;
  const claim = () => { let q; while ((q = Eco.claimGoal(g))) log.push(`${fl}:${q.t}`); };
  while (g.goal < Eco.GOALS.length && fl < 90) {
    // basit oyuncu: kur, güçlendir, sat ya da ikmal
    for (let go = true; go;) { go = false; const o = ['maden', 'depo', 'kubbe', 'sera', 'kalkan'].filter(k => Eco.buildState(g, k).ok).sort((a, b) => g.b[a] - g.b[b]); if (o[0]) go = Eco.build(g, o[0]); claim(); }
    if (Eco.raidReady(g)) { Eco.raidSilent(g); claim(); }
    const up = Object.keys(g.up).sort((a, b) => g.up[a] - g.up[b])[0];
    const saving = !g.rockets.atmaca && !g.rockets.kartal && g.goal >= 6; // görev istediğinde biriktirir
    if (!saving && g.coin > (Eco.UCOST[g.up[up]] || 1e9) + 150) Eco.upgrade(g, up);
    if (!g.rockets.kartal && g.coin > 2200) Eco.buyRocket(g, 'kartal'); else if (!g.rockets.atmaca && !g.rockets.kartal && g.coin > 750) Eco.buyRocket(g, 'atmaca');
    g.sel.rocket = g.rockets.kartal ? 'kartal' : g.rockets.atmaca ? 'atmaca' : 'serce'; claim();
    const c = Eco.cap(g), need = !Eco.BKEYS.some(k => Eco.buildState(g, k).ok), dir = fl === 0 || need && g.coin > (saving ? 850 : c * 6 + 100) || g.ore < c * .5 ? 'supply' : 'mine';
    const m = Eco.suggest(g, dir); if (Eco.loadOf(m) < 1) { Eco.tick(g, 30); g.coin = Math.max(g.coin, 1); if (g.ore < 1) break; continue; }
    const M = Eco.start(g, m); if (!M) { console.log('başlamadı', m, g.coin); break; }
    fl++; const o = fly(rnd, sd, M, { ascentOnly: true }); o.landed = rnd() < .93; arr += o.arrived; Eco.finish(g, M, { ...o, coins: o.coins + 60 }); Eco.tick(g, 90); min = Math.min(min, g.coin); claim();
  }
  console.log(n, `sefer ${fl}, varış %${Math.round(arr / fl * 100)}, en düşük coin ${Math.round(min)}, son coin ${Math.round(g.coin)}\n   `, log.join(' | '));
}
