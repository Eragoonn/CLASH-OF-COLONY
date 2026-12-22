// PROTOTYPE - NOT FOR PRODUCTION
// Marsium ekonomisi. Saf mantık: ekran ve 3B yok, testleri tests/ altında.
// Bütün ayar sayıları bu dosyanın başında durur.
const Eco = (() => {
  const T = {
    ORE_PRICE: 10,                       // 1 Lunait = 1 Marsiyum = 10 coin (Eragon'un kararı)
    PRICE: { kol: 10, mal: 5 },          // Liman'da bir kolonist bileti ve bir birim malzeme
    LIFE: 5,                             // satın alınan itici 5 kullanımlık
    OVER: 1.8, OVER_ST: .3,              // yük, kapasitenin en fazla bu katına çıkabilir; eklenen her kademe sınırı biraz açar
    TH_LOAD: .28, ST_W: .12,             // itiş = roketin itişi / (1 + TH_LOAD * yük oranı) / (1 + ST_W * eklenen kademe)
    MOTOR: .2, CLOCK: .1, CARGO: .12, FUEL: .12, HEAT: .12, LEGS: .1,   // yükseltmelerin seviye başına etkisi
    DELIVER: 1.2,                        // ulaşan ikmal ve ittifak seferi, yük ve yakıt masrafının bu katını öder
    MANUAL: 2,                           // iticiyi elle indirince iniş coininin katı
    COL_COIN: 1,                         // oyun kapalıyken kolonist başına saatte kazanılan coin
    AD_COIN: 200, AD_LV: 60, AD_DAY: 5, BANNER_AFTER: 3,   // coin reklamı (merkez seviyesiyle artar), günlük sınırı, bannerın başladığı sefer
    SPEED_BONUS: 5,                      // varış hızının üstündeki her km/s için coin
    START: { coin: 200, ore: 20, gem: 50 },
    HAND_RATE: .05,                      // kuyu yokken elle kazma (maden/sn)
    ROOKIE: { n: 3, zw: 1.4 },           // ilk seferlerde halka dilimi geniştir
    // yağma: her dron, rakibin korunmayan madeninin bu payını taşır
    RAID_SHARE: [.08, .1, .12, .14, .16], RAID_KEEP: .5, RAID_N: 3, SPY: 20,
    VAULT: .2, VAULT_LV: .04,           // depodaki kasa: kapasitenin bu kadarı çalınamaz
    HIT: .4, HIT_SH: .1,   BLOCK: .12,  // sana gelen akın: aldığı pay, kalkan kulesinin azalttığı pay, püskürtme şansı
    HITS_AT: [4 / 60, 14, 40],          // Açık Sinyal'den kaç saat sonra akın gelir
    FREE_SHIELD: 8, REVENGE: 24,        // yağmalanınca bedava kalkan ve intikam süresi (saat)
    OFF_H: 8, OFF_CARD: 16,             // sen yokken kuyunun çalıştığı süre (saat)
    RUSH: 8, CREW_GEM: 350              // vardiya başına hızlandırma, ek inşaat ekibi (elmas)
  };
  const H = 36e5, DAY = 24 * H;
  // Serçe ve Temel itici her oyuncuda hep vardır: patlasa da kaybolmaz
  // n: geldiği kademe sayısı, th: itişi, pk: yükseltme fiyatının katı
  const ROCKETS = {
    serce: { name: 'Serçe', cap: 20, fuel: 20, price: 0, base: true, n: 3, th: 2.2, pk: .6, d: 'Temel roket. Patlasa da garajda yenisi var.' },
    atmaca: { name: 'Atmaca', cap: 45, fuel: 45, price: 1200, n: 4, th: 1.7, pk: .8, d: 'İki kat yük. Patlarsa stoktan düşer.' },
    kartal: { name: 'Kartal', cap: 90, fuel: 90, price: 3000, n: 5, th: 1.36, pk: 1, d: 'Koloninin ağır abisi. Kaybetmesi acıtır.' }
  };
  const BOOSTERS = {
    temel: { name: 'Temel itici', price: 0, base: true, th: 0, fuel: 1, heat: 1, d: 'Ömrü bitmez, patlasa da yenisi gelir.' },
    celik: { name: 'Çelik itici', price: 250, th: .15, fuel: 1.15, heat: .9, d: '+%15 kalkış itişi, +%15 iniş yakıtı.' },
    titan: { name: 'Titan itici', price: 700, th: .3, fuel: 1.3, heat: .75, d: '+%30 kalkış itişi, +%30 iniş yakıtı, az ısınır.' }
  };
  const RENEW_K = .5, SELL_K = .2;
  // Yükseltmeler her rokette ayrıdır ve yalnız o rokete işler. Kademe roketi uzatır; motor yalnız ilk ayrılan iticiyi güçlendirir.
  const UPG = {
    kademe: { name: 'Kademe', d: 'Roket uzar, daha yükseğe çıkar, daha çok fazla yük kaldırır', e: l => `${l} kademe` },
    motor: { name: 'Motor', d: 'Yalnız ilk ayrılan itici daha güçlü iter', e: l => `+%${l * 20} kalkış itişi` },
    pc: { name: 'Zamanlama bilgisayarı', d: 'İyi, harika ve mükemmel dilimler genişler', e: l => `+%${l * 10} dilim` },
    cargo: { name: 'Yük bölmesi', d: 'Bu roket daha çok taşır', e: l => `+%${l * 12} yer` },
    fuel: { name: 'İniş yakıtı', d: 'İtici inerken rahat eder', e: l => `+%${l * 12} yakıt` },
    heat: { name: 'Isı kalkanı', d: 'İtici girişte geç ısınır', e: l => `-%${l * 12} ısınma` },
    ayak: { name: 'İniş takımı', d: 'Sert ve kayarak inişi affeder', e: l => `+%${l * 10} dayanım` }
  };
  const UCOST = [150, 350, 700, 1300, 2400], KCOST = { 4: 250, 5: 600, 6: 1200, 7: 2400 }, KMAX = 7;   // KCOST: o kademeye çıkmanın fiyatı
  const RKEYS = Object.keys(ROCKETS), freshUp = r => ({ kademe: ROCKETS[r].n, motor: 0, pc: 0, cargo: 0, fuel: 0, heat: 0, ayak: 0 });
  // Komuta Merkezi bütün binaların tavanıdır: hiçbir bina ondan yüksek olamaz
  const BUILD = {
    merkez: { name: 'Komuta Merkezi', d: 'Koloninin kalbi. Diğer binalar ondan yüksek olamaz', e: l => `binalar en çok seviye ${l}` },
    kubbe: { name: 'Yaşam kubbesi', d: 'Kolonistlere yer açar', e: l => `${POP[l]} kişilik yer` },
    maden: { name: 'Maden kuyusu', d: 'Durmadan maden çıkarır', e: l => l ? `dakikada ${Math.round(RATE[l] * 60)} maden` : 'elle kazılıyor' },
    depo: { name: 'Depo', d: 'Madeni saklar, kasadaki kısım çalınamaz', e: l => `${ORE[l]} maden, ${Math.round(ORE[l] * (T.VAULT + T.VAULT_LV * l))} kasada` },
    sera: { name: 'Sera', d: 'Domates yiyen kolonist hızlı çalışır', e: l => `+%${l * 15} üretim` },
    kalkan: { name: 'Kalkan kulesi', d: 'Gelen akınları püskürtür, çalınanı azaltır', e: l => l ? `çalınan -%${Math.round(l * T.HIT_SH * 100)}, %${Math.round(l * T.BLOCK * 100)} püskürtme` : 'savunma yok' },
    dron: { name: 'Dron üssü', d: 'Yağmaya daha çok dron yollar', e: l => `${droneN(l)} dron${l > 2 ? `, +%${(l - 2) * 15} yük` : ''}` },
    iskele: { name: 'Uzay iskelesi', d: 'Koloniden kalkan roketi hafifletir', e: l => l ? `+%${l * 3} itiş, -%${l * 8} yakıt` : 'düz rampa' }
  };
  const BKEYS = Object.keys(BUILD), BMAX = 5;
  const UNLOCK = { merkez: 1, kubbe: 1, maden: 1, depo: 2, sera: 2, kalkan: 3, dron: 3, iskele: 4 };
  const NEED = { 2: { kubbe: 1, maden: 1 }, 3: { depo: 2, maden: 2 }, 4: { kalkan: 2, kubbe: 3 }, 5: { iskele: 2, maden: 4 } };
  const BCOST = [8, 20, 42, 80, 140], MCOST = [0, 20, 52, 110, 200];
  // inşaat süresi "vardiya" ile ölçülür: roket varınca 1, itici sağlam inince 1 vardiya biter. Gerçek saat beklenmez.
  const BTIME = [0, 2, 3, 4, 6], MTIME = [0, 2, 3, 5, 7];
  const POP = [8, 16, 30, 50, 76, 110], ORE = [40, 80, 150, 260, 420, 650], RATE = [T.HAND_RATE, .22, .42, .72, 1.1, 1.6];
  const WORK = [0, 4, 10, 20, 34, 52];   // kuyunun tam hızı için gereken kolonist
  const COL = ['kampı', 'köyü', 'kasabası', 'şehri', 'metropolü'], KIND = ['kamp', 'köy', 'kasaba', 'şehir', 'metropol'];
  const droneN = l => 3 + Math.min(2, l);
  const SIDES = {
    moon: { name: 'Ay', at: "Ay'da", to: "Ay'a", from: "Ay'dan", ore: 'Lunait', fac: 'Selen Birliği', mentor: 'Selin Ardıç', call: 'ortak', rival: 'mars' },
    mars: { name: 'Mars', at: "Mars'ta", to: "Mars'a", from: "Mars'tan", ore: 'Marsiyum', fac: 'Kızıl Öncüler', mentor: 'Tamar Kaya', call: 'öncü', rival: 'moon' }
  };

  function fresh(side = null) {
    return {
      v: 7, side, coin: T.START.coin, gem: T.START.gem, mal: 0, pop: 0, ore: T.START.ore,
      b: { merkez: 1, kubbe: 0, maden: 0, depo: 0, sera: 0, kalkan: 0, dron: 0, iskele: 0 }, jobs: [], crew: 0,
      rockets: { atmaca: 0, kartal: 0 }, boosters: { celik: [], titan: [] },
      ups: Object.fromEntries(RKEYS.map(r => [r, freshUp(r)])), assist: true, noads: false, ad: { d: '', n: 0 }, seen: {},
      sel: { rocket: 'serce', booster: 'temel', paint: '' }, goal: 0, best: 0, high: 0, done: false,
      st: { flights: 0, supply: 0, mine: 0, landed: 0, boom: 0, sold: 0, raids: 0, signal: 0, ally: 0 },
      items: { uretim: 0, ekip: 0, nisan: 0, parasut: 0, zirh: 0 }, fx: { uretim: 0, ekip: 0, nisan: 0, parasut: 0, zirh: 0 },
      shield: 0, cd: {}, own: {}, card: 0, daily: '',
      raid: { week: '', silent: false, hit: [], spy: [], att: [], rev: null },
      ally: null, war: { week: '', pts: 0, got: 0 }, last: 0
    };
  }
  // eski ya da eksik kayıtları güvenle tamamlar; v0.5 kayıtları Komuta Merkezi ile yükseltilir, ortak güçlendirmeler seçili rokete geçer
  function revive(d) {
    if (!d || ![5, 6, 7].includes(d.v) || !SIDES[d.side]) return null;
    const f = fresh(d.side), num = (v, z) => Number.isFinite(v) ? Math.max(0, v) : z, str = (v, z) => typeof v === 'string' ? v : z;
    for (const k of ['coin', 'gem', 'mal', 'pop', 'ore', 'best', 'high', 'last', 'shield', 'card', 'crew']) f[k] = num(d[k], f[k]);
    for (const g of ['b', 'rockets', 'st', 'items', 'fx']) for (const k in f[g]) f[g][k] = Math.floor(num(d[g] && d[g][k], f[g][k]));
    for (const k in f.b) f.b[k] = Math.min(BMAX, f.b[k]);
    f.b.merkez = Math.max(1, f.b.merkez, ...BKEYS.map(k => f.b[k])); f.crew = Math.min(1, f.crew);
    for (const k in f.boosters) if (d.boosters && Array.isArray(d.boosters[k])) f.boosters[k] = d.boosters[k].filter(Number.isFinite).map(v => Math.max(0, Math.min(T.LIFE, Math.floor(v)))).slice(0, 20);
    if (d.sel && ROCKETS[d.sel.rocket]) f.sel.rocket = d.sel.rocket;
    if (d.sel && BOOSTERS[d.sel.booster]) f.sel.booster = d.sel.booster;
    for (const q of RKEYS) for (const k in f.ups[q]) { const o = d.v === 7 ? (d.ups || {})[q] : q === f.sel.rocket ? d.up : null, lo = f.ups[q][k]; f.ups[q][k] = Math.max(lo, Math.min(k === 'kademe' ? KMAX : UCOST.length, Math.floor(num(o && o[k], lo)))); }
    f.assist = d.assist !== false; f.noads = !!d.noads; if (d.ad) f.ad = { d: str(d.ad.d, ''), n: Math.floor(num(d.ad.n, 0)) }; for (const k in d.seen || {}) if (d.seen[k]) f.seen[k] = 1;
    f.done = !!d.done; f.daily = str(d.daily, '');
    if (d.v >= 6) {
      f.goal = Math.min(GOALS.length, Math.floor(num(d.goal, 0)));
      for (const k in PAINTS) if (d.own && d.own[k]) f.own[k] = 1;
      if (d.own && d.own.baslangic) f.own.baslangic = 1;
      if (d.sel && f.own[d.sel.paint]) f.sel.paint = d.sel.paint;
      for (const k in SHIELDS) if (d.cd && Number.isFinite(d.cd[k])) f.cd[k] = d.cd[k];
      if (Array.isArray(d.jobs)) for (const j of d.jobs.slice(0, 3)) if (j && BUILD[j.k] && f.b[j.k] < BMAX && !f.jobs.some(q => q.k === j.k)) f.jobs.push({ k: j.k, to: f.b[j.k] + 1, left: Math.max(1, Math.floor(num(j.left, 1))), need: Math.max(1, Math.floor(num(j.need, 1))), help: !!j.help });
      const r = d.raid || {}; f.raid.week = str(r.week, ''); f.raid.silent = !!r.silent;
      for (const k of ['hit', 'spy', 'att']) if (Array.isArray(r[k])) f.raid[k] = r[k].filter(Number.isFinite).slice(0, 9);
      if (r.rev && Number.isFinite(r.rev.until) && Number.isFinite(r.rev.id)) f.raid.rev = { id: r.rev.id, until: r.rev.until, loot: num(r.rev.loot, 0), seed: str(r.rev.seed, '') };
      if (d.ally && Number.isFinite(d.ally.id) && ALLIES[d.side][d.ally.id]) f.ally = { id: d.ally.id, don: num(d.ally.don, 0), at: num(d.ally.at, 0) };
      if (d.war) f.war = { week: str(d.war.week, ''), pts: num(d.war.pts, 0), got: Math.floor(num(d.war.got, 0)) };
    } else while (f.goal < GOALS.length && GOALS[f.goal].ok(f)) f.goal++;   // eski oyuncu bitirdiği görevleri yeniden görmez
    fixSel(f);
    return f;
  }

  const popCap = g => POP[g.b.kubbe], oreCap = g => ORE[g.b.depo];
  const vault = g => Math.round(oreCap(g) * (T.VAULT + T.VAULT_LV * g.b.depo)), exposed = g => Math.max(0, Math.floor(g.ore) - vault(g));
  const staff = g => g.b.maden ? Math.min(1, g.pop / WORK[g.b.maden]) : 1;
  const rate = g => RATE[g.b.maden] * (g.b.maden ? .25 + .75 * staff(g) : 1) * (1 + .15 * g.b.sera) * (1 + stBonus(g));
  // hızlandırıcının bittiği an aralığın içindeyse yalnız açık kalan süre iki kat sayılır
  function tick(g, dt, now = Date.now()) {
    const c = oreCap(g); if (g.ore >= c) return;
    const boost = Math.max(0, Math.min(dt, (g.fx.uretim - (now - dt * 1000)) / 1000));
    g.ore = Math.min(c, g.ore + rate(g) * (dt + boost));
  }
  const offline = (g, now = Date.now()) => (cardOn(g, now) ? T.OFF_CARD : T.OFF_H) * 3600;
  const bsum = g => BKEYS.reduce((n, k) => n + g.b[k], 0);
  // rozetteki çubuk: sonraki merkez seviyesi için gereken binaların ne kadarı hazır
  function colony(g) { const l = g.b.merkez, q = NEED[l + 1]; let p = 1; if (q) { const e = Object.entries(q); p = e.reduce((n, [k, v]) => n + Math.min(1, g.b[k] / v), 0) / e.length; } return { lv: l, name: COL[l - 1], next: COL[l] || null, p }; }

  // ---------- filo ----------
  const ownRocket = (g, k) => ROCKETS[k].base || g.rockets[k] > 0;
  const liveBoosters = (g, k) => BOOSTERS[k].base ? Infinity : g.boosters[k].filter(l => l > 0).length;
  function fixSel(g) { if (!ownRocket(g, g.sel.rocket)) g.sel.rocket = 'serce'; if (!liveBoosters(g, g.sel.booster)) g.sel.booster = 'temel'; }
  const ups = (g, r = g.sel.rocket) => g.ups[r], extra = (g, r) => ups(g, r).kademe - ROCKETS[r].n;
  const cap = (g, r = g.sel.rocket) => Math.round(ROCKETS[r].cap * (1 + T.CARGO * ups(g, r).cargo));
  const maxLoad = (g, r = g.sel.rocket) => Math.floor(cap(g, r) * (T.OVER + T.OVER_ST * extra(g, r)));
  // bütün kademelerin itişi: rokete, yüke ve kademe sayısına bağlıdır
  function thrust(g, load, r = g.sel.rocket, dir = 'supply') {
    return ROCKETS[r].th * (dir === 'supply' ? 1 : 1 + .03 * g.b.iskele) / (1 + T.TH_LOAD * load / cap(g, r)) / (1 + T.ST_W * extra(g, r));
  }
  const motor = (g, r = g.sel.rocket, b = g.sel.booster) => 1 + T.MOTOR * ups(g, r).motor + BOOSTERS[b].th;   // yalnız ilk itici
  // Her ayırması harika olan bir uçuşun son hızı, varış hızının kaç katı. Sayılar logic.js ile aynıdır, test ikisini karşılaştırır.
  const STG = { A: [1.944, 1.7, 1.61, 1.554, 1.521, 1.476, 1.452], K: .8, C: .12, GAP: .19, END: .65, NEED: 8 };
  function reach(n, th, mot = 1) { let v = -STG.END - STG.GAP * (n - 1); for (let i = 0; i < n; i++) v += th * (i ? 1 : mot) * (STG.A[i] + STG.K * (1 + STG.C * Math.min(5, i))); return v / STG.NEED; }
  const power = (g, m) => reach(ups(g, m.rocket).kademe, thrust(g, loadOf(m), m.rocket, m.dir), motor(g, m.rocket, m.booster));
  // tehlike etiketi: sim botuyla ölçülen varış oranlarına göre
  function risk(p) { return p >= RISK[0] ? { k: 0, t: 'Rahat' } : p >= RISK[1] ? { k: 1, t: 'Dengeli' } : p >= RISK[2] ? { k: 2, t: 'Zorlu' } : { k: 3, t: 'Çılgın' }; }
  const RISK = [1.6, 1.35, 1.1];
  const zoneW = (g, r = g.sel.rocket) => (1 + T.CLOCK * ups(g, r).pc) * (g.st.flights < T.ROOKIE.n ? T.ROOKIE.zw : 1) * (g.fx.nisan > 0 ? 1.25 : 1);

  const spend = (g, c) => g.coin >= c ? (g.coin -= c, true) : false;
  function buyRocket(g, k) { const R = ROCKETS[k]; if (R.base || !spend(g, R.price)) return false; g.rockets[k]++; g.sel.rocket = k; return true; }
  function buyBooster(g, k) { const B = BOOSTERS[k]; if (B.base || g.boosters[k].length >= 9 || !spend(g, B.price)) return false; g.boosters[k].push(T.LIFE); g.sel.booster = k; return true; }
  const renewCost = k => Math.round(BOOSTERS[k].price * RENEW_K), sellGain = k => Math.round(BOOSTERS[k].price * SELL_K);
  const deadIdx = (g, k) => BOOSTERS[k].base ? -1 : g.boosters[k].indexOf(0);
  function renewBooster(g, k) { const i = deadIdx(g, k); if (i < 0 || !spend(g, renewCost(k))) return false; g.boosters[k][i] = T.LIFE; g.sel.booster = k; return true; }
  function sellBooster(g, k) { const i = deadIdx(g, k); if (i < 0) return false; g.boosters[k].splice(i, 1); g.coin += sellGain(k); return true; }
  const price = (r, v) => Math.round(v * ROCKETS[r].pk / 10) * 10;
  function nextUp(g, k, r = g.sel.rocket) { const l = ups(g, r)[k]; return k === 'kademe' ? l < KMAX ? price(r, KCOST[l + 1]) : null : l < UCOST.length ? price(r, UCOST[l]) : null; }
  function upgrade(g, k, r = g.sel.rocket) { const c = nextUp(g, k, r); if (c === null || !ownRocket(g, r) || !spend(g, c)) return false; ups(g, r)[k]++; return true; }
  const canUp = g => RKEYS.some(r => ownRocket(g, r) && Object.keys(UPG).some(k => { const c = nextUp(g, k, r); return c !== null && g.coin >= c; }));

  // ---------- inşaat ----------
  const crews = g => 1 + (g.b.merkez >= 3 ? 1 : 0) + g.crew;
  const jobOf = (g, k) => g.jobs.find(j => j.k === k) || null;
  function buildState(g, k) {
    const l = g.b[k], job = jobOf(g, k), m = k === 'merkez'; if (l >= BMAX) return { max: true, ok: false, job: null, miss: [] };
    const cost = (m ? MCOST : BCOST)[l], time = (m ? MTIME : BTIME)[l], miss = [];
    if (m) for (const [q, v] of Object.entries(NEED[l + 1])) { if (g.b[q] < v) miss.push({ k: q, lv: v }); }
    else if (g.b.merkez < Math.max(UNLOCK[k], l + 1)) miss.push({ k: 'merkez', lv: Math.max(UNLOCK[k], l + 1) });
    const busy = time > 0 && g.jobs.length >= crews(g);
    return { max: false, cost, time, job, miss, busy, locked: g.b.merkez < UNLOCK[k], ok: !job && !miss.length && !busy && g.mal >= cost };
  }
  // ilk seviye hazır modüldür, hemen açılır; sonrakiler vardiya ister
  function build(g, k) {
    const s = buildState(g, k); if (!s.ok) return null; g.mal -= s.cost;
    if (!s.time) { g.b[k]++; return { done: true }; }
    g.jobs.push({ k, to: g.b[k] + 1, left: s.time, need: s.time, help: false }); return { done: false };
  }
  function advance(g, n) { const out = []; for (const j of g.jobs) { j.left -= n; if (j.left <= 0) { g.b[j.k] = j.to; out.push(j.k); } } g.jobs = g.jobs.filter(j => j.left > 0); return out; }
  function askHelp(g, k) { const j = jobOf(g, k); if (!j || j.help || !g.ally) return null; j.help = true; j.left--; return finishJobs(g); }
  function finishJobs(g) { return advance(g, 0); }
  const rushCost = j => j.left * T.RUSH;
  function rush(g, k) { const j = jobOf(g, k); if (!j || !spendGem(g, rushCost(j))) return null; j.left = 0; return finishJobs(g); }
  const spendGem = (g, c) => g.gem >= c ? (g.gem -= c, true) : false;

  // ---------- sefer ----------
  // m = { dir: 'supply' | 'mine' | 'ally', rocket, booster, kol, mal, ore }
  const loadOf = m => m.dir === 'supply' ? m.kol + m.mal : m.dir === 'ally' ? m.mal : m.ore;
  function fuelFee(g, r, dir = 'supply') { const f = Math.round(ROCKETS[r].fuel * (dir === 'supply' ? 1 : 1 - .08 * g.b.iskele) * (warBonus(g) ? .9 : 1)); if (g.st.flights === 0) return 0; return r === 'serce' && g.coin < f ? 0 : f; }
  // ulaşan yükün ödemesi her zaman masrafından fazladır; çok yük çok coin demektir
  const payout = (m, fee) => m.dir === 'mine' ? m.ore * T.ORE_PRICE : Math.ceil(T.DELIVER * (m.kol * T.PRICE.kol + m.mal * T.PRICE.mal + fee));
  const buyCost = m => m.dir === 'supply' ? m.kol * T.PRICE.kol + m.mal * T.PRICE.mal : 0;
  function limits(g, dir, r = g.sel.rocket) {
    const room = maxLoad(g, r);
    if (dir === 'mine') return { room, ore: Math.min(room, Math.floor(g.ore)) };
    if (dir === 'ally') return { room, mal: Math.min(room, Math.floor(g.mal)) };
    const money = Math.max(0, g.coin - fuelFee(g, r));
    return { room, kol: Math.min(room, Math.max(0, popCap(g) - Math.floor(g.pop)), Math.floor(money / T.PRICE.kol)), mal: Math.min(room, Math.floor(money / T.PRICE.mal)), money };
  }
  // seçili roket için makul yük; yakıtına coin yetmiyorsa her zaman uçabilen Serçe önerilir
  function suggest(g, dir) {
    const r = g.coin < fuelFee(g, g.sel.rocket, dir) ? 'serce' : g.sel.rocket, c = cap(g, r), l = limits(g, dir, r), m = { dir, rocket: r, booster: g.sel.booster, kol: 0, mal: 0, ore: 0 };
    if (dir === 'mine') { m.ore = Math.min(l.ore, c); return m; }
    if (dir === 'ally') { m.mal = Math.min(l.mal, c); return m; }
    const want = Math.max(WORK[Math.min(BMAX, g.b.maden + 1)] - g.pop, 0);
    m.kol = Math.min(l.kol, want, Math.round(c * .4));
    m.mal = Math.max(0, Math.min(c - m.kol, Math.floor((l.money - m.kol * T.PRICE.kol) / T.PRICE.mal)));
    return m;
  }
  function start(g, m) {
    const load = loadOf(m), fee = fuelFee(g, m.rocket, m.dir), cost = buyCost(m), l = limits(g, m.dir, m.rocket);
    if (load < 1 || load > l.room || !ownRocket(g, m.rocket) || !liveBoosters(g, m.booster)) return null;
    if (g.coin < fee + cost || m.dir === 'mine' && m.ore > g.ore) return null;
    if (m.dir === 'supply' && m.kol > l.kol || m.dir === 'ally' && (!g.ally || m.mal > g.mal)) return null;
    const u = ups(g, m.rocket), M = { ...m, load, fee, cost, n: u.kademe, th: thrust(g, load, m.rocket, m.dir), mot: motor(g, m.rocket, m.booster), zw: zoneW(g, m.rocket), fuel: (1 + T.FUEL * u.fuel) * BOOSTERS[m.booster].fuel, heat: (1 - T.HEAT * u.heat) * BOOSTERS[m.booster].heat, legs: 1 + T.LEGS * u.ayak };
    g.coin -= fee + cost; if (m.dir === 'mine') g.ore -= m.ore; if (m.dir === 'ally') g.mal -= m.mal;
    if (g.fx.nisan > 0) g.fx.nisan--;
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
    const r = { rows: [], arrived: !!o.arrived, landed: !!o.landed, boom: !!o.boom, sale: 0, pay: 0, speed: 0, skill: o.coins | 0, lostRocket: false, lostBooster: false, deadBooster: false, saved: false, work: 0, built: [], pts: 0 };
    if (o.arrived) {
      r.speed = Math.round(Math.max(0, o.V - o.need) * T.SPEED_BONUS);
      if (M.dir !== 'mine') r.pay = payout(M, M.fee);
      if (M.dir === 'ally') { g.ally.don += M.mal; g.st.ally++; }
      else if (M.dir === 'mine') { r.sale = M.ore * T.ORE_PRICE; g.st.mine++; g.st.sold += M.ore; }
      else { g.pop = Math.min(popCap(g), g.pop + M.kol); g.mal += M.mal; g.st.supply++; }
    }
    // kurtarma paraşütü: yük geri gelir, satın alınan roket stokta kalır
    if (!o.arrived && g.fx.parasut > 0) { g.fx.parasut--; r.saved = true; if (M.dir === 'mine') g.ore += M.ore; else if (M.dir === 'ally') g.mal += M.mal; else g.coin += M.cost; }
    if (o.boom) { g.st.boom++; if (!r.saved && !ROCKETS[M.rocket].base) { g.rockets[M.rocket] = Math.max(0, g.rockets[M.rocket] - 1); r.lostRocket = true; } }
    if (o.landed) g.st.landed++;
    if (!BOOSTERS[M.booster].base) {
      const a = g.boosters[M.booster], i = a.indexOf(M.bLeft);
      if (!o.landed) { if (i >= 0) a.splice(i, 1); r.lostBooster = true; }
      else if (M.bLeft === 0) r.deadBooster = true;
    }
    r.total = r.sale + r.pay + r.speed + r.skill; g.coin += r.total; r.net = r.total - M.fee - (r.saved && M.dir === 'supply' ? 0 : M.cost);
    r.record = (o.alt || 0) > g.high; g.high = Math.max(g.high, o.alt || 0); g.best = Math.max(g.best, o.score || 0);
    r.work = (o.arrived ? 1 : 0) + (o.landed ? 1 : 0);
    if (g.jobs.length && r.work && g.fx.ekip > 0) { g.fx.ekip--; r.work *= 2; }
    r.jobs = g.jobs.length; r.built = advance(g, r.work);
    r.pts = addWar(g, (o.arrived ? M.load * (M.dir === 'ally' ? 3 : 1) : 0) + (o.landed ? 5 : 0));
    fixSel(g);
    return r;
  }
  // ---------- reklam ----------
  // Ödüllü reklam seferin coinini bir kez ikiye katlar. Yağma ganimeti katlanmaz.
  function double(g, r) { if (r.x2 || !(r.total > 0)) return 0; r.x2 = true; g.coin += r.total; return r.total; }
  const adCoin = g => T.AD_COIN + T.AD_LV * (g.b.merkez - 1), adLeft = (g, now = Date.now()) => g.ad.d === dayKey(now) ? Math.max(0, T.AD_DAY - g.ad.n) : T.AD_DAY;
  function adTake(g, now = Date.now()) { if (!adLeft(g, now)) return 0; const d = dayKey(now); if (g.ad.d !== d) g.ad = { d, n: 0 }; g.ad.n++; const v = adCoin(g); g.coin += v; return v; }
  const banner = g => !g.noads && g.st.flights >= T.BANNER_AFTER;
  // ---------- dönüş: oyun kapalıyken kuyu maden, kolonistler coin kazandırır ----------
  function away(g, now = Date.now()) {
    const s = g.last ? Math.max(0, (now - g.last) / 1000) : 0, o = g.ore; tick(g, Math.min(s, offline(g, now)), now);
    const h = Math.min(T.OFF_H, s / 3600), coin = Math.floor(h * g.pop * T.COL_COIN); g.coin += coin; g.last = now; return { s, h, coin, ore: Math.floor(g.ore) - Math.floor(o), pop: g.pop };
  }

  // ---------- haftalık yağma ----------
  function weekKey(d = new Date()) { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); return `${m.getFullYear()}-${m.getMonth() + 1}-${m.getDate()}`; }
  function weekLeft(d = new Date()) { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7 + 7); const h = Math.max(0, Math.floor((m - d) / 36e5)); return { d: Math.floor(h / 24), h: h % 24 }; }
  const raidOpen = g => g.st.mine > 0 && g.b.merkez >= 2;
  const mix = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const RNAMES = {
    moon: ['Gece Bekçisi', 'Krater Ortakları', 'Gümüş Defter', 'Sessiz Deniz', 'Kutup Kasası', 'Dolunay Ltd.', 'Tozsuz Ofis', 'Selen Tüccarı'],
    mars: ['Kum Fırtınası', 'Kızıl Kazma', 'Olimpos Dayı', 'Pas Kardeşler', 'Kanyon Usta', 'Toz Bezi', 'Demir Bahçe', 'Vadi Öncüsü']
  };
  // rakip koloni: aynı hafta hep aynıdır. Demoda yapay, ileride gerçek oyuncunun koloni kaydı bunun yerine gelir.
  function rival(g, id, seed) {
    const s = SIDES[g.side].rival, q = k => mix(`${seed}|${s}|${id}|${k}`), me = g.b.merkez, lv = Math.max(1, Math.min(BMAX, me + [-1, 0, 1][id % 3])), b = {};
    for (const k of BKEYS) b[k] = k === 'merkez' ? lv : lv < UNLOCK[k] ? 0 : Math.max(1, Math.min(lv, lv - (q(k) < .45 ? 1 : 0)));
    b.depo = Math.max(1, b.depo); if (lv < 3) b.kalkan = id % 3; b.kalkan = Math.min(BMAX, b.kalkan);
    const ore = Math.round(ORE[b.depo] * (.62 + .38 * q('ore'))), n = { id, seed, side: s, name: RNAMES[s][Math.floor(q('ad') * 2) + (id % 3) * 3], lv, b, ore, pop: POP[b.kubbe] };
    n.open = Math.max(0, ore - Math.round(ORE[b.depo] * (T.VAULT + T.VAULT_LV * b.depo)));
    return n;
  }
  const raidList = (g, d) => [0, 1, 2].map(i => rival(g, i, weekKey(d)));
  function raidWeek(g, d) { const w = weekKey(d); if (g.raid.week !== w) { g.raid.week = w; g.raid.silent = false; g.raid.hit = []; g.raid.spy = []; } return g.raid; }
  function raidLeft(g, d) { if (!raidOpen(g)) return 0; if (g.raid.week !== weekKey(d)) return T.RAID_N; return g.raid.silent ? 0 : Math.max(0, T.RAID_N - g.raid.hit.length); }
  const raidReady = (g, d) => raidLeft(g, d) > 0;
  function spy(g, id, d) { raidWeek(g, d); if (g.raid.spy.includes(id) || !spend(g, T.SPY)) return false; g.raid.spy.push(id); return true; }
  const drones = g => droneN(g.b.dron), droneCap = g => 1 + .15 * Math.max(0, g.b.dron - 2);
  const raidLoot = (g, t, i) => Math.max(1, Math.round(t.open * T.RAID_SHARE[i] * droneCap(g)));
  const raidMax = (g, t) => { let n = 0; for (let i = 0; i < drones(g); i++) n += raidLoot(g, t, i); return n; };
  // i. dronun halkası: her dron daha hızlı, rakibin kalkan kulesi dilimi daraltır
  // Halka boşalır, dilimler hep sondadır (bkz. logic.js grade): sona yaklaştıkça iyi, harika, mükemmel
  function raidRing(i, sh = 0) {
    const w = .11 - i * .005 - sh * .005;
    return { T: 2.5 - i * .15, z: { a: 1 - w, m: 1 - w * .6, pa: 1 - w * .27 } };
  }
  // ilk dalış Açık Sinyal'dir: bu hafta karşı taraf da sana akın yapabilir
  function raidBegin(g, now = Date.now()) { const d = new Date(now), first = g.raid.week !== weekKey(d) || !g.raid.hit.length; raidWeek(g, d); if (first) g.raid.att = T.HITS_AT.map(h => now + h * H); }
  // kind: 'week' haftalık hak, 'rev' intikam, 'try' deneme (hiçbir şey değişmez)
  function raidEnd(g, t, loot, caught, kind = 'week') {
    const got = caught ? Math.floor(loot * T.RAID_KEEP) : loot; if (kind === 'try') return { got, pts: 0 };
    g.ore += got; g.st.raids++;
    if (kind === 'rev') g.raid.rev = null; else { g.raid.hit.push(t.id); g.st.signal++; }
    return { got, pts: addWar(g, got) };
  }
  function raidSilent(g, d) { raidWeek(g, d); g.raid.silent = true; g.st.signal++; }
  const shieldOn = (g, now = Date.now()) => g.shield > now;
  // vakti gelen akınları işler, oyuncuya gösterilecek raporları döndürür
  function incoming(g, now = Date.now()) {
    const out = [], due = g.raid.att.filter(t => t <= now).sort((a, b) => a - b); if (!due.length) return out;
    g.raid.att = g.raid.att.filter(t => t > now);
    for (const at of due) {
      const seed = 'akın' + at, id = Math.floor(mix(seed) * 3), t = rival(g, id, seed), r = { at, name: t.name, lv: t.lv, kind: '', lost: 0 };
      if (g.shield > at) r.kind = 'kalkan';
      else if (mix(seed + 'p') < T.BLOCK * g.b.kalkan) { r.kind = 'kule'; r.lost = -4 * g.b.kalkan; g.ore += 4 * g.b.kalkan; }
      else {
        r.lost = Math.floor(exposed(g) * T.HIT * (1 - T.HIT_SH * g.b.kalkan)); r.kind = r.lost ? 'yağma' : 'boş'; g.ore -= r.lost;
        if (r.lost) { g.shield = Math.max(g.shield, at + T.FREE_SHIELD * H); if (at + T.REVENGE * H > now) g.raid.rev = { id, until: at + T.REVENGE * H, loot: r.lost, seed }; }
      }
      out.push(r);
    }
    return out;
  }
  // intikam hedefi: senden alınanın en az iki katı depoda durur
  function revenge(g, now = Date.now()) { const r = g.raid.rev; if (!r || r.until < now) return null; const t = rival(g, r.id, r.seed); t.open = Math.max(t.open, r.loot * 2); t.rev = true; return t; }

  // ---------- ittifak ve Ay-Mars haftası ----------
  const ALLIES = {
    moon: [{ n: 'Hilal Loncası', d: 'Hesabı tutar, borcu unutmaz' }, { n: 'Sessiz Deniz Birliği', d: 'Az konuşur, çok taşır' }, { n: 'Kutup Yıldızı', d: 'Yeni kaptanlara yardımı sever' }],
    mars: [{ n: 'Kızıl Şafak', d: 'Sabah toz, akşam çay' }, { n: 'Kanyon Kardeşliği', d: 'Kapısı hep açık, conta eskimiş' }, { n: 'Pas ve Onur', d: 'Yavaş paslanır, hızlı kurar' }]
  };
  const MATES = ['Ece', 'Baran', 'Nil', 'Kuzey', 'Lara', 'Deniz', 'Umut', 'Arda'];
  const ST = [0, 60, 200, 500, 1100, 2200], ST_RATE = 5;   // istasyon seviyeleri ve ittifakın saatte getirdiği malzeme (yapay üyeler)
  function join(g, id, now = Date.now()) { if (g.ally || g.b.merkez < 2 || !ALLIES[g.side][id]) return false; g.ally = { id, don: 0, at: now }; return true; }
  function station(g, now = Date.now()) {
    if (!g.ally) return { lv: 0, sum: 0, from: 0, next: ST[1], mates: 0 };
    const mates = 30 + g.ally.id * 6 + Math.floor((now - g.ally.at) / H * ST_RATE), sum = mates + g.ally.don; let lv = 0; ST.forEach((v, i) => { if (sum >= v) lv = i; });
    return { lv, sum, from: ST[lv], next: ST[lv + 1] || null, mates };
  }
  const stBonus = g => g.ally ? .04 * station(g).lv : 0;
  function mates(g, now = Date.now()) { const s = station(g, now), w = MATES.map((n, i) => mix(g.ally.id + n) + .3), t = w.reduce((a, b) => a + b, 0); return MATES.map((n, i) => ({ n, v: Math.round(s.mates * w[i] / t) })).concat([{ n: 'Sen', v: g.ally.don, me: true }]).sort((a, b) => b.v - a.v); }
  const WAR = [{ at: 40, coin: 100 }, { at: 120, gem: 10 }, { at: 260, item: 'ekip' }, { at: 480, gem: 20 }, { at: 800, item: 'parasut', coin: 500 }];
  function warWeek(g, d) { const w = weekKey(d); if (g.war.week !== w) g.war = { week: w, pts: 0, got: 0 }; return g.war; }
  function addWar(g, n) { warWeek(g).pts += n; return n; }
  function warScore(g, d = new Date()) {
    const w = weekKey(d), l = weekLeft(d), u = Math.max(.02, 1 - (l.d * 24 + l.h) / 168), v = s => Math.round((8200 + 1900 * mix(w + s)) * u); warWeek(g, d);
    const r = { moon: v('moon'), mars: v('mars') }; r[g.side] += Math.floor(g.war.pts); return r;
  }
  function warClaim(g) { const w = warWeek(g), q = WAR[w.got]; if (!q || w.pts < q.at) return null; w.got++; g.coin += q.coin || 0; g.gem += q.gem || 0; if (q.item) g.items[q.item]++; return q; }
  // geçen haftayı kazanan taraf bu hafta %10 ucuz yakıt alır
  function warBonus(g, d = new Date()) { if (g.b.merkez < 2) return false; const p = weekKey(new Date(d.getTime() - 7 * DAY)); return mix(p + g.side) > mix(p + SIDES[g.side].rival); }

  // ---------- mağaza: elmas, kalkan, hızlandırıcılar ----------
  // Fiyatlar örnektir ve demoda gerçek ödeme alınmaz. Rastgele sandık yoktur: her ürünün içeriği açıkça yazar.
  const TL = .4;                                     // 1 elmasın yaklaşık karşılığı (500'lük paket)
  const SHIELDS = {
    k1: { name: 'Kalkan 1 gün', h: 24, gem: 60, cd: 3 }, k3: { name: 'Kalkan 3 gün', h: 72, gem: 150, cd: 7 }, k7: { name: 'Kalkan 7 gün', h: 168, gem: 300, cd: 21 }
  };
  const ITEMS = {
    uretim: { name: 'Üretim hızlandırıcı', d: 'Kuyu 2 saat iki kat kazar', gem: 30, h: 2 },
    ekip: { name: 'Usta ekip', d: '3 sefer boyunca inşaat iki kat hızlı', gem: 40, n: 3 },
    nisan: { name: 'Nişan mikroçipi', d: '3 sefer boyunca halka dilimleri %25 geniş', gem: 35, n: 3 },
    parasut: { name: 'Kurtarma paraşütü', d: 'Varamayan ilk seferin yükünü ve roketini kurtarır', gem: 45, n: 1 },
    zirh: { name: 'Dron zırhı', d: 'Yağmada ilk hatanı affeder', gem: 25, n: 1 }
  };
  const CRATES = { mal: { name: 'Malzeme sandığı', gem: 45, v: g => 25 * g.b.merkez, u: 'malzeme' }, coin: { name: 'Coin kasası', gem: 50, v: g => 400 * g.b.merkez, u: 'coin' } };
  const PAINTS = { altin: { name: 'Altın kaplama', gem: 250 }, neon: { name: 'Neon gece', gem: 200 }, karbon: { name: 'Karbon', gem: 200 } };
  const PACKS = {
    baslangic: { name: 'Başlangıç paketi', tl: 39.99, once: true, gem: 300, coin: 1000, shield: 24, items: { ekip: 2, nisan: 1 } },
    kart: { name: 'Kaptan Kartı', tl: 149.99, days: 30, gem: 200, day: 40 },
    noads: { name: 'Reklamları kaldır', tl: 149.99, once: true, noads: true },
    c1: { name: 'Bir avuç coin', tl: 39.99, coin: 2000 }, c2: { name: 'Coin çantası', tl: 119.99, coin: 7000 }, c3: { name: 'Coin sandığı', tl: 279.99, coin: 18000 },
    g80: { name: 'Bir avuç elmas', tl: 39.99, gem: 80 }, g500: { name: 'Elmas çantası', tl: 199.99, gem: 500 }, g1200: { name: 'Elmas sandığı', tl: 399.99, gem: 1200 }, g2500: { name: 'Elmas kasası', tl: 799.99, gem: 2500 }
  };
  const cardOn = (g, now = Date.now()) => g.card > now;
  const shieldCd = (g, k, now = Date.now()) => Math.max(0, (g.cd[k] || 0) - now);
  // kalkan süresi üst üste eklenir, aynı boy ancak bekleme süresi dolunca yeniden alınır
  function buyShield(g, k, now = Date.now()) { const s = SHIELDS[k]; if (shieldCd(g, k, now) || !spendGem(g, s.gem)) return false; g.shield = Math.max(g.shield, now) + s.h * H; g.cd[k] = now + s.cd * DAY; return true; }
  function buyItem(g, k) { if (!spendGem(g, ITEMS[k].gem)) return false; g.items[k]++; return true; }
  function useItem(g, k, now = Date.now()) { if (!(g.items[k] > 0)) return false; g.items[k]--; const I = ITEMS[k]; if (I.h) g.fx[k] = Math.max(g.fx[k], now) + I.h * H; else g.fx[k] += I.n; return true; }
  function buyCrate(g, k) { const c = CRATES[k]; if (!spendGem(g, c.gem)) return false; g[k] += c.v(g); return true; }
  function buyCrew(g) { if (g.crew || !spendGem(g, T.CREW_GEM)) return false; g.crew = 1; return true; }
  function buyPaint(g, k) { if (g.own[k] || !spendGem(g, PAINTS[k].gem)) return false; g.own[k] = 1; g.sel.paint = k; return true; }
  // mağazanın ödeme onayından sonra çağrılır (demoda onay taklittir)
  function grant(g, id, now = Date.now()) {
    const p = PACKS[id]; if (!p || p.once && g.own[id] || p.noads && g.noads) return false;
    g.gem += p.gem || 0; g.coin += p.coin || 0; if (p.shield) g.shield = Math.max(g.shield, now) + p.shield * H;
    for (const k in p.items || {}) g.items[k] += p.items[k]; if (p.once) g.own[id] = 1; if (p.noads) g.noads = true; if (p.days) g.card = Math.max(g.card, now) + p.days * DAY;
    return true;
  }
  const dayKey = (now = Date.now()) => { const d = new Date(now); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const dailyReady = (g, now = Date.now()) => g.daily !== dayKey(now);
  function daily(g, now = Date.now()) { if (!dailyReady(g, now)) return 0; const n = 8 + (cardOn(g, now) ? PACKS.kart.day : 0); g.daily = dayKey(now); g.gem += n; return n; }

  // ---------- görevler: hikayeyi ve öğrenmeyi sırayla açar ----------
  const GOALS = [
    { t: 'İlk ikmali indir', how: 'Liman seferi yap', go: 'supply', ok: g => g.st.supply > 0, r: 40 },
    { t: 'Maden kuyusunu kur', how: 'Kuyuya dokun, kur', go: 'maden', ok: g => g.b.maden > 0, r: 40 },
    { t: "Dünya'ya maden sat", how: 'Maden seferi yap', go: 'mine', ok: g => g.st.mine > 0, r: 60 },
    { t: 'Yaşam kubbesini kur', how: 'Kubbeye dokun, kur', go: 'kubbe', ok: g => g.b.kubbe > 0, r: 60 },
    { t: 'Kampı köye çevir', how: 'Komuta Merkezi seviye 2', go: 'merkez', ok: g => g.b.merkez > 1, r: 100, gem: 10 },
    { t: 'Roketi güçlendir', how: 'Hangardan bir yükseltme al', go: 'hangar', ok: g => RKEYS.some(r => Object.entries(ups(g, r)).some(([k, v]) => v > freshUp(r)[k])), r: 50 },
    { t: 'Bir ittifaka katıl', how: 'Birlikte istasyon kurun', go: 'ally', ok: g => !!g.ally, r: 50, gem: 5 },
    { t: 'Kervansaray geçiyor', how: 'Yağmaya katıl ya da sessiz kal', go: 'raid', ok: g => g.st.signal > 0, r: 80 },
    { t: 'İstasyona malzeme taşı', how: 'İttifak seferi yap', go: 'ally', ok: g => g.st.ally > 0, r: 120, gem: 10 },
    { t: 'Köyü kasabaya çevir', how: 'Komuta Merkezi seviye 3', go: 'merkez', ok: g => g.b.merkez > 2, r: 250, gem: 15 },
    { t: 'Kalkan kulesini dik', how: 'Akınlara karşı savunma kur', go: 'kalkan', ok: g => g.b.kalkan > 0, r: 120 },
    { t: 'Daha büyük bir kuş al', how: 'Atmaca ya da Kartal satın al', go: 'hangar', ok: g => g.rockets.atmaca + g.rockets.kartal > 0, r: 150 },
    { t: 'Şehri kur', how: 'Komuta Merkezi seviye 4', go: 'merkez', ok: g => g.b.merkez > 3, r: 500, gem: 25 },
    { t: 'Metropole dönüş', how: 'Komuta Merkezi seviye 5', go: 'merkez', ok: g => g.b.merkez > 4, r: 1000, gem: 50 }
  ];
  function claimGoal(g) { const q = GOALS[g.goal]; if (!q || !q.ok(g)) return null; g.goal++; g.coin += q.r; g.gem += q.gem || 0; return q; }

  return { T, H, DAY, ROCKETS, BOOSTERS, UPG, UCOST, KCOST, KMAX, RKEYS, STG, RISK, BUILD, BKEYS, BMAX, UNLOCK, NEED, COL, KIND, SIDES, GOALS, WORK, SHIELDS, ITEMS, CRATES, PAINTS, PACKS, TL, ALLIES, ST, WAR,
    fresh, revive, popCap, oreCap, vault, exposed, staff, rate, tick, offline, bsum, colony, ownRocket, liveBoosters, fixSel, ups, cap, maxLoad, thrust, motor, reach, power, risk, zoneW, nextUp, canUp, payout, double, adCoin, adLeft, adTake, banner, away, buyRocket, buyBooster, renewCost, sellGain, deadIdx, renewBooster, sellBooster, upgrade,
    crews, jobOf, buildState, build, advance, askHelp, rushCost, rush, loadOf, fuelFee, buyCost, limits, suggest, start, finish, weekKey, weekLeft,
    raidOpen, raidReady, raidLeft, raidList, rival, spy, drones, raidLoot, raidMax, raidRing, raidBegin, raidEnd, raidSilent, shieldOn, incoming, revenge,
    join, station, stBonus, mates, warWeek, warScore, warClaim, warBonus, cardOn, shieldCd, buyShield, buyItem, useItem, buyCrate, buyCrew, buyPaint, grant, dailyReady, daily, claimGoal };
})();
if (typeof module !== 'undefined') module.exports = Eco;
