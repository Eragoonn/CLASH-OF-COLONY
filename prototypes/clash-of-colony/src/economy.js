// CLASH OF COLONY ekonomisi. Saf mantık: ekran ve 3B yok, testleri tests/ altında.
// Bütün ayar sayıları bu dosyanın başında durur.
const Eco = (() => {
  const T = {
    ORE_PRICE: 10,                       // 1 Lunait = 1 Marsiyum = 10 coin (Eragon'un kararı)
    PRICE: { kol: 10, mal: 5 },          // Liman'da bir kolonist bileti ve bir birim malzeme
    LIFE: 5,                             // satın alınan itici 5 kullanımlık
    OVER: 1.8,                           // yük, kapasitenin en fazla bu katına çıkabilir
    TH0: 1.1, TH_LOAD: .28,             // itiş = TH0 * güçlendirmeler / (1 + TH_LOAD * yük oranı)
    SPEED_BONUS: 5,                      // varış hızının üstündeki her km/s için coin
    START: { coin: 200, ore: 20 },
    HAND_RATE: .05,                      // kuyu yokken elle kazma (maden/sn)
    ROOKIE: { n: 3, zw: 1.4 },           // ilk seferlerde halka dilimi geniştir
    RAID_LOOT: [5, 8, 12, 18, 27], RAID_LOSS: .1, RAID_KEEP: .5
  };
  // Serçe ve Temel itici her oyuncuda hep vardır: patlasa da kaybolmaz
  const ROCKETS = {
    serce: { name: 'Serçe', cap: 20, fuel: 20, price: 0, base: true, d: 'Temel roket. Patlasa da garajda yenisi var.' },
    atmaca: { name: 'Atmaca', cap: 45, fuel: 45, price: 700, d: 'İki kat yük. Patlarsa stoktan düşer.' },
    kartal: { name: 'Kartal', cap: 90, fuel: 90, price: 1800, d: 'Koloninin ağır abisi. Kaybetmesi acıtır.' }
  };
  const BOOSTERS = {
    temel: { name: 'Temel itici', price: 0, base: true, th: 0, fuel: 1, heat: 1, d: 'Ömrü bitmez, patlasa da yenisi gelir.' },
    celik: { name: 'Çelik itici', price: 250, th: .05, fuel: 1.15, heat: .9, d: '+%5 itiş, +%15 iniş yakıtı.' },
    titan: { name: 'Titan itici', price: 700, th: .1, fuel: 1.3, heat: .75, d: '+%10 itiş, +%30 iniş yakıtı, az ısınır.' }
  };
  const RENEW_K = .5, SELL_K = .2;
  const UPG = {
    motor: { name: 'Motor', d: 'Daha ağır yükle hedefe ulaş', per: 8, e: l => `+%${l * 8} itiş` },
    pc: { name: 'Zamanlama bilgisayarı', d: 'Yeşil ve sarı dilim genişler', e: l => `+%${l * 10} dilim` },
    cargo: { name: 'Kargo bölmesi', d: 'Her roket daha çok taşır', e: l => `+%${l * 12} yer` },
    fuel: { name: 'İniş yakıtı', d: 'İtici inerken rahat eder', e: l => `+%${l * 12} yakıt` },
    heat: { name: 'Isı kalkanı', d: 'İtici girişte geç ısınır', e: l => `-%${l * 12} ısınma` }
  };
  const UCOST = [150, 350, 700, 1300, 2400];
  const BUILD = {
    kubbe: { name: 'Yaşam kubbesi', d: 'Kolonistlere yer açar', e: l => `${POP[l]} kişilik yer` },
    maden: { name: 'Maden kuyusu', d: 'Durmadan maden çıkarır', e: l => l ? `dakikada ${Math.round(RATE[l] * 60)} maden` : 'elle kazılıyor' },
    depo: { name: 'Depo', d: 'Kazılan madeni saklar', e: l => `${ORE[l]} maden saklar` },
    sera: { name: 'Sera', d: 'Domates yiyen kolonist hızlı çalışır', e: l => `+%${l * 15} üretim` },
    kalkan: { name: 'Kalkan kulesi', d: 'Yağmacı dronları kovalar', e: l => `yağma kaybı -%${l * 18}` }
  };
  const BKEYS = Object.keys(BUILD), BMAX = 5;
  const BCOST = [8, 20, 45, 90, 160];
  const POP = [8, 16, 30, 50, 76, 110], ORE = [40, 80, 150, 260, 420, 650], RATE = [T.HAND_RATE, .22, .42, .72, 1.1, 1.6];
  const WORK = [0, 4, 10, 20, 34, 52];   // kuyunun tam hızı için gereken kolonist
  const COL = [[0, 'kampı'], [3, 'köyü'], [7, 'kasabası'], [12, 'şehri'], [19, 'metropolü']];
  const SIDES = {
    moon: { name: 'Ay', at: "Ay'da", to: "Ay'a", from: "Ay'dan", ore: 'Lunait', fac: 'Selen Birliği', mentor: 'Selin Ardıç', call: 'ortak', rival: 'mars' },
    mars: { name: 'Mars', at: "Mars'ta", to: "Mars'a", from: "Mars'tan", ore: 'Marsiyum', fac: 'Kızıl Öncüler', mentor: 'Tamar Kaya', call: 'öncü', rival: 'moon' }
  };

  function fresh(side = null) {
    return {
      v: 5, side, coin: T.START.coin, mal: 0, pop: 0, ore: T.START.ore,
      b: { kubbe: 0, maden: 0, depo: 0, sera: 0, kalkan: 0 },
      rockets: { atmaca: 0, kartal: 0 }, boosters: { celik: [], titan: [] },
      up: { motor: 0, pc: 0, cargo: 0, fuel: 0, heat: 0 },
      sel: { rocket: 'serce', booster: 'temel' }, goal: 0, best: 0, high: 0, done: false,
      st: { flights: 0, supply: 0, mine: 0, landed: 0, boom: 0, sold: 0, raids: 0, signal: 0 },
      raid: { week: '' }, last: 0
    };
  }
  // eski ya da eksik kayıtları güvenle tamamlar
  function revive(d) {
    if (!d || d.v !== 5 || !SIDES[d.side]) return null;
    const f = fresh(d.side), num = (v, z) => Number.isFinite(v) ? Math.max(0, v) : z;
    for (const k of ['coin', 'mal', 'pop', 'ore', 'goal', 'best', 'high', 'last']) f[k] = num(d[k], f[k]);
    for (const g of ['b', 'rockets', 'up', 'st']) for (const k in f[g]) f[g][k] = Math.floor(num(d[g] && d[g][k], f[g][k]));
    for (const k in f.b) f.b[k] = Math.min(BMAX, f.b[k]);
    for (const k in f.up) f.up[k] = Math.min(UCOST.length, f.up[k]);
    for (const k in f.boosters) if (d.boosters && Array.isArray(d.boosters[k])) f.boosters[k] = d.boosters[k].filter(Number.isFinite).map(v => Math.max(0, Math.min(T.LIFE, Math.floor(v)))).slice(0, 20);
    if (d.sel && ROCKETS[d.sel.rocket]) f.sel.rocket = d.sel.rocket;
    if (d.sel && BOOSTERS[d.sel.booster]) f.sel.booster = d.sel.booster;
    f.goal = Math.min(GOALS.length, Math.floor(f.goal)); f.done = !!d.done;
    if (d.raid && typeof d.raid.week === 'string') f.raid.week = d.raid.week;
    fixSel(f);
    return f;
  }

  const popCap = g => POP[g.b.kubbe], oreCap = g => ORE[g.b.depo];
  const staff = g => g.b.maden ? Math.min(1, g.pop / WORK[g.b.maden]) : 1;
  const rate = g => RATE[g.b.maden] * (g.b.maden ? .25 + .75 * staff(g) : 1) * (1 + .15 * g.b.sera);
  function tick(g, dt) { const c = oreCap(g); if (g.ore < c) g.ore = Math.min(c, g.ore + rate(g) * dt); }
  const bsum = g => BKEYS.reduce((n, k) => n + g.b[k], 0);
  function colony(g) { const n = bsum(g); let i = 0; COL.forEach((x, k) => { if (n >= x[0]) i = k; }); return { lv: i + 1, name: COL[i][1], n, next: COL[i + 1] || null, from: COL[i][0] }; }

  // ---------- filo ----------
  const ownRocket = (g, k) => ROCKETS[k].base || g.rockets[k] > 0;
  const liveBoosters = (g, k) => BOOSTERS[k].base ? Infinity : g.boosters[k].filter(l => l > 0).length;
  function fixSel(g) { if (!ownRocket(g, g.sel.rocket)) g.sel.rocket = 'serce'; if (!liveBoosters(g, g.sel.booster)) g.sel.booster = 'temel'; }
  const cap = (g, r = g.sel.rocket) => Math.round(ROCKETS[r].cap * (1 + .12 * g.up.cargo));
  const maxLoad = (g, r) => Math.floor(cap(g, r) * T.OVER);
  function thrust(g, load, r = g.sel.rocket, b = g.sel.booster) {
    return T.TH0 * (1 + .08 * g.up.motor) * (1 + BOOSTERS[b].th) / (1 + T.TH_LOAD * load / cap(g, r));
  }
  // tehlike etiketi: sim botuyla ölçülen varış oranlarına göre
  function risk(th) { return th >= .94 ? { k: 0, t: 'Rahat' } : th >= .84 ? { k: 1, t: 'Dengeli' } : th >= .76 ? { k: 2, t: 'Zorlu' } : { k: 3, t: 'Çılgın' }; }
  const zoneW = g => (1 + .1 * g.up.pc) * (g.st.flights < T.ROOKIE.n ? T.ROOKIE.zw : 1);

  const spend = (g, c) => g.coin >= c ? (g.coin -= c, true) : false;
  function buyRocket(g, k) { const R = ROCKETS[k]; if (R.base || !spend(g, R.price)) return false; g.rockets[k]++; g.sel.rocket = k; return true; }
  function buyBooster(g, k) { const B = BOOSTERS[k]; if (B.base || g.boosters[k].length >= 9 || !spend(g, B.price)) return false; g.boosters[k].push(T.LIFE); g.sel.booster = k; return true; }
  const renewCost = k => Math.round(BOOSTERS[k].price * RENEW_K), sellGain = k => Math.round(BOOSTERS[k].price * SELL_K);
  const deadIdx = (g, k) => BOOSTERS[k].base ? -1 : g.boosters[k].indexOf(0);
  function renewBooster(g, k) { const i = deadIdx(g, k); if (i < 0 || !spend(g, renewCost(k))) return false; g.boosters[k][i] = T.LIFE; g.sel.booster = k; return true; }
  function sellBooster(g, k) { const i = deadIdx(g, k); if (i < 0) return false; g.boosters[k].splice(i, 1); g.coin += sellGain(k); return true; }
  function upgrade(g, k) { const l = g.up[k]; if (l >= UCOST.length || !spend(g, UCOST[l])) return false; g.up[k]++; return true; }

  // ---------- inşaat ----------
  function buildState(g, k) {
    const l = g.b[k]; if (l >= BMAX) return { max: true, ok: false };
    const cost = BCOST[l]; return { max: false, cost, ok: g.mal >= cost };
  }
  function build(g, k) { const s = buildState(g, k); if (!s.ok) return false; g.mal -= s.cost; g.b[k]++; return true; }

  // ---------- sefer ----------
  // m = { dir: 'supply' | 'mine', rocket, booster, kol, mal, ore }
  const loadOf = m => m.dir === 'supply' ? m.kol + m.mal : m.ore;
  function fuelFee(g, r) { const f = ROCKETS[r].fuel; if (g.st.flights === 0) return 0; return r === 'serce' && g.coin < f ? 0 : f; }
  const buyCost = m => m.dir === 'supply' ? m.kol * T.PRICE.kol + m.mal * T.PRICE.mal : 0;
  function limits(g, dir, r = g.sel.rocket) {
    const room = maxLoad(g, r);
    if (dir === 'mine') return { room, ore: Math.min(room, Math.floor(g.ore)) };
    const money = Math.max(0, g.coin - fuelFee(g, r));
    return { room, kol: Math.min(room, Math.max(0, popCap(g) - Math.floor(g.pop)), Math.floor(money / T.PRICE.kol)), mal: Math.min(room, Math.floor(money / T.PRICE.mal)), money };
  }
  // seçili roket için makul yük; yakıtına coin yetmiyorsa her zaman uçabilen Serçe önerilir
  function suggest(g, dir) {
    const r = g.coin < fuelFee(g, g.sel.rocket) ? 'serce' : g.sel.rocket, c = cap(g, r), l = limits(g, dir, r), m = { dir, rocket: r, booster: g.sel.booster, kol: 0, mal: 0, ore: 0 };
    if (dir === 'mine') { m.ore = Math.min(l.ore, c); return m; }
    const want = Math.max(WORK[Math.min(BMAX, g.b.maden + 1)] - g.pop, 0);
    m.kol = Math.min(l.kol, want, Math.round(c * .4));
    m.mal = Math.max(0, Math.min(c - m.kol, Math.floor((l.money - m.kol * T.PRICE.kol) / T.PRICE.mal)));
    return m;
  }
  function start(g, m) {
    const load = loadOf(m), fee = fuelFee(g, m.rocket), cost = buyCost(m), l = limits(g, m.dir, m.rocket);
    if (load < 1 || load > l.room || !ownRocket(g, m.rocket) || !liveBoosters(g, m.booster)) return null;
    if (g.coin < fee + cost || m.dir === 'mine' && m.ore > g.ore) return null;
    if (m.dir === 'supply' && m.kol > l.kol) return null;
    const M = { ...m, load, fee, cost, th: thrust(g, load, m.rocket, m.booster), zw: zoneW(g), fuel: (1 + .12 * g.up.fuel) * BOOSTERS[m.booster].fuel, heat: (1 - .12 * g.up.heat) * BOOSTERS[m.booster].heat };
    g.coin -= fee + cost; if (m.dir === 'mine') g.ore -= m.ore;
    g.st.flights++;
    if (!BOOSTERS[m.booster].base) {       // en az ömrü kalan önce kullanılır
      const a = g.boosters[m.booster]; let bi = -1;
      a.forEach((v, i) => { if (v > 0 && (bi < 0 || v < a[bi])) bi = i; });
      a[bi]--; M.bLeft = a[bi];
    }
    return M;
  }
  // o = { boom, arrived, landed, coins, V, need, alt, score }
  function finish(g, M, o) {
    const r = { rows: [], arrived: !!o.arrived, landed: !!o.landed, boom: !!o.boom, sale: 0, speed: 0, skill: o.coins | 0, lostRocket: false, lostBooster: false, deadBooster: false };
    if (o.arrived) {
      r.speed = Math.round(Math.max(0, o.V - o.need) * T.SPEED_BONUS);
      if (M.dir === 'mine') { r.sale = M.ore * T.ORE_PRICE; g.st.mine++; g.st.sold += M.ore; }
      else { g.pop = Math.min(popCap(g), g.pop + M.kol); g.mal += M.mal; g.st.supply++; }
    }
    if (o.boom) { g.st.boom++; if (!ROCKETS[M.rocket].base) { g.rockets[M.rocket] = Math.max(0, g.rockets[M.rocket] - 1); r.lostRocket = true; } }
    if (o.landed) g.st.landed++;
    if (!BOOSTERS[M.booster].base) {
      const a = g.boosters[M.booster], i = a.indexOf(M.bLeft);
      if (!o.landed) { if (i >= 0) a.splice(i, 1); r.lostBooster = true; }
      else if (M.bLeft === 0) r.deadBooster = true;
    }
    r.total = r.sale + r.speed + r.skill; g.coin += r.total; r.net = r.total - M.fee - M.cost;
    r.record = (o.alt || 0) > g.high; g.high = Math.max(g.high, o.alt || 0); g.best = Math.max(g.best, o.score || 0);
    fixSel(g);
    return r;
  }

  // ---------- haftalık yağma ----------
  function weekKey(d = new Date()) { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); return `${m.getFullYear()}-${m.getMonth() + 1}-${m.getDate()}`; }
  function weekLeft(d = new Date()) { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7 + 7); const h = Math.max(0, Math.floor((m - d) / 36e5)); return { d: Math.floor(h / 24), h: h % 24 }; }
  const raidOpen = g => g.st.mine > 0;
  const raidReady = (g, d) => raidOpen(g) && g.raid.week !== weekKey(d);
  const raidLoot = (g, i) => Math.round(T.RAID_LOOT[i] * (1 + .3 * (colony(g).lv - 1)));
  const raidLoss = g => Math.floor(g.ore * T.RAID_LOSS * (1 - .18 * g.b.kalkan));
  // i. dronun halkası: her dron daha hızlı, dilim daha dar
  function raidRing(i, rnd = Math.random) {
    const gw = .24 - i * .028, pw = .1 - i * .013, a = .5 + rnd() * (.93 - gw - .5), pa = a + rnd() * (gw - pw);
    return { T: 2.3 - i * .22, z: { a, b: a + gw, pa, pb: pa + pw } };
  }
  // practice: haftalık hak kullanıldıktan sonraki deneme dalışı, depoya dokunmaz
  function raidEnd(g, loot, caught, d, practice) {
    const got = caught ? Math.floor(loot * T.RAID_KEEP) : loot, lost = raidLoss(g);
    if (practice) return { got, lost, net: got - lost };
    g.ore = Math.max(0, g.ore - lost) + got; g.raid.week = weekKey(d); g.st.raids++; g.st.signal++;
    return { got, lost, net: got - lost };
  }
  function raidSilent(g, d) { g.raid.week = weekKey(d); g.st.signal++; }

  // ---------- görevler: hikayeyi ve öğrenmeyi sırayla açar ----------
  const GOALS = [
    { t: 'İlk ikmali indir', how: 'Liman seferi yap', go: 'supply', ok: g => g.st.supply > 0, r: 40 },
    { t: 'Maden kuyusunu kur', how: 'Kuyuya dokun, kur', go: 'maden', ok: g => g.b.maden > 0, r: 40 },
    { t: "Dünya'ya maden sat", how: 'Maden seferi yap', go: 'mine', ok: g => g.st.mine > 0, r: 60 },
    { t: 'Roketi güçlendir', how: 'Hangardan bir güçlendirme al', go: 'hangar', ok: g => Object.values(g.up).some(v => v > 0), r: 50 },
    { t: 'Kervansaray geçiyor', how: 'Yağmaya katıl ya da sessiz kal', go: 'raid', ok: g => g.st.signal > 0, r: 50 },
    { t: 'Kampı köye çevir', how: 'Toplam 3 bina seviyesi', go: 'build', ok: g => bsum(g) >= 3, r: 100 },
    { t: 'Daha büyük bir kuş al', how: 'Atmaca ya da Kartal satın al', go: 'hangar', ok: g => g.rockets.atmaca + g.rockets.kartal > 0, r: 150 },
    { t: 'Köyü kasabaya çevir', how: 'Toplam 7 bina seviyesi', go: 'build', ok: g => bsum(g) >= 7, r: 300 },
    { t: 'Şehri kur', how: 'Toplam 12 bina seviyesi', go: 'build', ok: g => bsum(g) >= 12, r: 600 }
  ];
  function claimGoal(g) { const q = GOALS[g.goal]; if (!q || !q.ok(g)) return null; g.goal++; g.coin += q.r; return q; }

  return { T, ROCKETS, BOOSTERS, UPG, UCOST, BUILD, BKEYS, BMAX, COL, SIDES, GOALS, WORK, fresh, revive, popCap, oreCap, staff, rate, tick, bsum, colony, ownRocket, liveBoosters, fixSel, cap, maxLoad, thrust, risk, zoneW, buyRocket, buyBooster, renewCost, sellGain, deadIdx, renewBooster, sellBooster, upgrade, buildState, build, loadOf, fuelFee, buyCost, limits, suggest, start, finish, weekKey, weekLeft, raidOpen, raidReady, raidLoot, raidLoss, raidRing, raidEnd, raidSilent, claimGoal };
})();
if (typeof module !== 'undefined') module.exports = Eco;
