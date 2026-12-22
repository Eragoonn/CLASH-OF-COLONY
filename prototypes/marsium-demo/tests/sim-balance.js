// PROTOTYPE - NOT FOR PRODUCTION
// Denge taraması (test değil, gözlem): node tests/sim-balance.js
const { Eco, rng, fly } = require('./helpers.js');
const BC = { acemi: 45, orta: 73, iyi: 95 };   // itici halkaları ve inişin ortalama coini (tam uçuşlarla ölçüldü)
const P = { acemi: .15, orta: .09, iyi: .05 };
console.log('varış oranı: kademe sayısı ve güce göre (güç = her ayırması harika uçuşun hızı / varış hızı)');
for (const [n, sd] of Object.entries(P)) for (const N of [3, 5, 7]) { const r = rng(7); console.log(n.padEnd(6), N, [1, 1.1, 1.2, 1.35, 1.6, 1.9].map(q => { let lo = .1, hi = 6, k = 0; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; Eco.reach(N, m) < q ? lo = m : hi = m; } for (let i = 0; i < 300; i++) k += fly(r, sd, { th: lo, n: N }, { ascentOnly: true }).arrived; return q + ':' + Math.round(k / 3) + '%'; }).join('  ')); }
console.log('\nilerleme: hedefler hangi seferde tamamlanıyor (sefer ~70 sn, menü ~20 sn). Elmas harcanmaz.');
for (const pay of [false, true]) for (const [n, sd] of Object.entries(P)) {
  const rnd = rng(11), g = Eco.fresh('moon'), log = []; let fl = 0, arr = 0, min = 1e9, bl = 0, spent = 0, inc = 0;
  if (pay) g.gem = 1e6; const g0 = g.gem;
  const claim = () => { let q; while ((q = Eco.claimGoal(g))) log.push(`${fl}:${q.t}`); };
  while (g.goal < Eco.GOALS.length && fl < 120) {
    // basit oyuncu: kur, güçlendir, sat ya da ikmal; mağaza kullanan her inşaatı elmasla bitirir
    for (let go = true; go;) {
      go = false; const nd = Eco.NEED[g.b.merkez + 1] || {}, w = k => k === 'merkez' ? 9 : nd[k] > g.b[k] ? 5 : k === 'maden' ? 2 : 0, o = Eco.BKEYS.filter(k => Eco.buildState(g, k).ok).sort((a, b) => w(b) - w(a) || g.b[a] - g.b[b]); if (o[0]) go = !!Eco.build(g, o[0]);
      if (g.ally) for (const j of g.jobs.slice()) Eco.askHelp(g, j.k); if (pay) for (const j of g.jobs.slice()) Eco.rush(g, j.k); claim();
    }
    if (g.b.merkez > 1 && !g.ally) Eco.join(g, 0); if (Eco.raidReady(g) && !g.st.signal) Eco.raidSilent(g); while (Eco.warClaim(g)); claim();
    const cost = k => Eco.nextUp(g, k) ?? 1e9, up = Object.keys(Eco.UPG).sort((a, b) => cost(a) * (a === 'kademe' ? .7 : 1) - cost(b) * (b === 'kademe' ? .7 : 1))[0], q = Eco.GOALS[g.goal], saving = q && q.go === 'hangar' && !g.rockets.atmaca && !g.rockets.kartal && g.goal > 8;
    if (!saving && g.coin > cost(up) + 150) Eco.upgrade(g, up);
    for (const r of ['kartal', 'atmaca']) if (!g.rockets.kartal && !g.rockets[r] && g.coin > Eco.ROCKETS[r].price + 150) { Eco.buyRocket(g, r); log.push(`${fl}:[${r}]`); }
    g.sel.rocket = g.rockets.kartal ? 'kartal' : g.rockets.atmaca ? 'atmaca' : 'serce'; claim(); if (g.goal >= Eco.GOALS.length) break;
    // malzeme sıradaki binaya yetmiyorsa ve cepte para varsa ikmal, yoksa satış
    const want = Math.max(...Eco.BKEYS.map(k => { const q = Eco.buildState(g, k); return q.max || q.job || q.miss.length ? 0 : q.cost; }), 20), c = Eco.cap(g), full = g.pop < Eco.WORK[g.b.maden] && Eco.popCap(g) > g.pop;
    const dir = Eco.GOALS[g.goal].go === 'mine' && g.ore >= 10 ? 'mine' : Eco.GOALS[g.goal].go === 'ally' && g.ally && g.mal > 3 ? 'ally' : fl === 0 || (g.mal < want || full) && g.coin > (saving ? 850 : Math.min(500, c * 5) + 40) || g.ore < c * .5 ? 'supply' : 'mine';
    const m = Eco.suggest(g, dir); if (Eco.loadOf(m) < 1) { Eco.tick(g, 30); g.coin = Math.max(g.coin, 1); bl++; if (bl > 400) break; continue; }
    const M = Eco.start(g, m); if (!M) { console.log('başlamadı', m, g.coin); break; }
    fl++; const o = fly(rnd, sd, M, { ascentOnly: true }); o.landed = rnd() < .85; arr += o.arrived; inc += Eco.finish(g, M, { ...o, coins: o.coins + BC[n] }).net; Eco.tick(g, 90); min = Math.min(min, g.coin); claim();
  }
  if (pay) spent = g0 - g.gem;
  console.log(pay ? 'elmaslı' : 'bedava ', n, `sefer ${fl}, sefer başına net ${Math.round(inc / fl)} coin, kademe ${Eco.RKEYS.map(r => g.ups[r].kademe).join('/')}, varış %${Math.round(arr / fl * 100)}, en düşük coin ${Math.round(min)}, son coin ${Math.round(g.coin)}, ${pay ? `harcanan elmas ${spent}` : `kazanılan elmas ${g.gem}`}\n   `, log.join(' | '));
}
console.log('\nyağma: bir dalışta beklenen ganimet, orta oyuncu (halkayı tutturma olasılığı bot ile)');
for (let l = 2; l <= 5; l++) {
  const g = Eco.fresh('moon'); for (const k in g.b) g.b[k] = l; const rnd = rng(5), out = [];
  for (const t of Eco.raidList(g)) { let sum = 0, got = 0; for (let n = 0; n < 400; n++) { let loot = 0, caught = false; for (let i = 0; i < Eco.drones(g); i++) { const r = Eco.raidRing(i, t.b.kalkan), b = (r.z.a + 1 + require('./helpers.js').Logic.C.GRACE / r.T) / 2 + require('./helpers.js').gauss(rnd) * .09 / r.T; if (b < r.z.a || b > 1 + require('./helpers.js').Logic.C.GRACE / r.T) { caught = true; break; } loot += Eco.raidLoot(g, t, i); } sum += caught ? Math.floor(loot / 2) : loot; got += !caught; } out.push(`sv${t.lv} açık ${t.open}: ort ${Math.round(sum / 400)}, en çok ${Eco.raidMax(g, t)}, tam %${Math.round(got / 4)}`); }
  g.ore = Eco.oreCap(g) * .8; g.b.kalkan = Math.max(0, l - 1); const e = Eco.exposed(g); console.log(`merkez ${l}:`, out.join(' | '), `| kalkansız bir akın en çok ${Math.floor(e * Eco.T.HIT * (1 - Eco.T.HIT_SH * g.b.kalkan))} götürür`);
}
