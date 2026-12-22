// PROTOTYPE - NOT FOR PRODUCTION
// Lunait'in yük, gezegen, roket ve coin kuralları. Sahneden bağımsızdır; bütün sayılar burada durur.
const Rules = (() => {
  // ad, başladığı yükseklik (km), teslimat katı
  const PLANETS = { yosun: [1000, 1.5], kumul: [4000, 1.7], buzul: [6500, 1.9], mantar: [8000, 2.1], koz: [9500, 2.4], halka: [11000, 2.7], pamuk: [12500, 3], disli: [14500, 3.4], kristal: [16500, 3.8], ay: [19000, 4.5] };
  // fiyat, halka ve iniş coini çarpanı, itiş, astronot yeri, malzeme yeri
  const ROCKETS = { serce: [0, 1, 1, 2, 2], atmaca: [900, 1.25, 1.15, 3, 4], kartal: [2500, 1.6, 1.3, 4, 6], albatros: [6000, 2, 1.5, 6, 9], kondor: [14000, 2.5, 1.7, 8, 13], anka: [30000, 3.2, 1.95, 10, 18] };
  const UPS = ['motor', 'saat', 'yakit', 'isi', 'ayak', 'bolme'], UCOST = [200, 500, 1100, 2500, 5500];
  const PACKS = { c1: [2000, '$0,99'], c2: [7000, '$2,99'], c3: [18000, '$6,99'], c4: [45000, '$14,99'] };
  const T = {
    ASTRO: 12, CRATE: 5, MOTOR: .06, CLOCK: .1, FUEL: .1, HEAT: .1, LEGS: .1,   // birim fiyat ve seviye başına etki
    BASE_A: 30, BASE_M: 60, BASE_PAY: 400, FINAL: 5000, START: 100,
    AD_COIN: 370, AD_DAY: 5, BANNER_AFTER: 3, OFF_H: 8, OFF_RATE: 1,
    DAILY: [100, 150, 200, 300, 400, 500, 1000], MANUAL: 2,                     // elle inişte iniş coininin katı
    GOOD_ALT: 8700, ALT_K: 450                                                  // iyi bir uçuşun Serçe ile yüksekliği ve itişle artışı (ölçüldü)
  };
  const PK = Object.keys(PLANETS), RKS = Object.keys(ROCKETS), HOUR = 36e5;
  const fresh = () => ({
    v: 1, coin: T.START, best: 0, week: 0, side: 'moon', rocket: 'serce', own: { serce: 1 }, up: Object.fromEntries(UPS.map(k => [k, 0])),
    st: { flights: 0, boom: 0 }, pl: Object.fromEntries(PK.map(k => [k, { a: 0, m: 0, n: 0, built: false }])), load: { a: 2, m: 2 },
    noads: false, day: { i: 0, d: '' }, ad: { n: 0, d: '' }, acc: '', assist: true, set: { snd: true, mus: true, vib: true, bell: false }, lang: 'tr', pend: 0, pendN: 0, off: false, cap: false, seen: {}, last: 0
  });
  const cap = (s, r = s.rocket) => ({ a: ROCKETS[r][3] + s.up.bolme, m: ROCKETS[r][4] + 2 * s.up.bolme });
  const cost = (a, m) => Math.max(0, a - 1) * T.ASTRO + m * T.CRATE;           // ilk astronot bedava
  const worth = (a, m) => a * T.ASTRO + m * T.CRATE;
  const payout = (k, a, m) => Math.round(worth(a, m) * PLANETS[k][1]);
  const planetAt = alt => PK.filter(k => alt >= PLANETS[k][0]).pop() || PK[0];
  // yükü kapasiteye ve cüzdana sığdırır; astronot önceliklidir
  function fit(s, a, m) { const c = cap(s); a = Math.max(1, Math.min(c.a, a)); m = Math.max(0, Math.min(c.m, m)); while (cost(a, m) > s.coin && m > 0) m--; while (cost(a, m) > s.coin && a > 1) a--; return { a, m }; }
  const mods = s => ({ th: ROCKETS[s.rocket][2] * (1 + T.MOTOR * s.up.motor), zw: 1 + T.CLOCK * s.up.saat, fuel: 1 + T.FUEL * s.up.yakit, heat: 1 - T.HEAT * s.up.isi, legs: 1 + T.LEGS * s.up.ayak });
  const goodAlt = th => T.GOOD_ALT * th + (th - 1) * T.ALT_K;
  const nextUp = (s, k) => s.up[k] < 5 ? UCOST[s.up[k]] : null;
  function buyUp(s, k) { const c = nextUp(s, k); if (c === null || s.coin < c) return false; s.coin -= c; s.up[k]++; return true; }
  function buyRocket(s, k) { const c = ROCKETS[k][0]; if (s.own[k] || s.coin < c) return false; s.coin -= c; s.own[k] = 1; s.rocket = k; return true; }
  // kalkış: yük ücreti düşer. İlk uçuşun yükü hediyedir.
  function start(s, a, m) { const q = fit(s, a, m), free = s.st.flights === 0, c = free ? 0 : cost(q.a, q.m); s.coin -= c; s.load = { a: q.a, m: q.m }; s.st.flights++; return { ...q, cost: c, rocket: s.rocket }; }
  const gain = (s, v) => { if (s.off) { s.pend += v; } else s.coin += v; };
  // f: { boom, alt, ring, land }  yük: start'ın döndürdüğü
  function finish(s, q, f) {
    const mul = ROCKETS[q.rocket][1], sum = f.ring + f.land, extra = Math.round(sum * (mul - 1)), r = { boom: f.boom, ring: f.ring, land: f.land, mul, extra, cost: q.cost, a: q.a, m: q.m, alt: Math.round(f.alt), pay: 0, base: 0, final: false, x2: false };
    if (f.boom) s.st.boom++;
    else {
      const k = r.planet = planetAt(f.alt), p = s.pl[k]; r.pay = payout(k, q.a, q.m); r.first = p.n === 0; p.n++; p.a = Math.min(T.BASE_A, p.a + q.a); p.m = Math.min(T.BASE_M, p.m + q.m);
      if (!p.built && p.a >= T.BASE_A && p.m >= T.BASE_M) { p.built = true; r.base = Math.round(T.BASE_PAY * PLANETS[k][1]); }
      if (k === 'ay' && !s.cap) { s.cap = true; r.final = true; }
      r.record = r.alt > s.best; s.best = Math.max(s.best, r.alt); s.week = Math.max(s.week, r.alt);
    }
    r.total = sum + extra + r.pay; if (s.off) s.pendN++; gain(s, r.total + r.base); return r;
  }
  function double(s, r) { if (r.x2 || r.boom) return 0; r.x2 = true; gain(s, r.total); return r.total; }
  function rescue(s, r) { if (r.x2 || !r.boom) return 0; r.x2 = true; gain(s, r.cost); return r.cost; }
  const online = s => { const v = s.pend; s.off = false; s.coin += v; s.pend = 0; s.pendN = 0; return v; };
  const adCoin = s => Math.round(T.AD_COIN * ROCKETS[s.rocket][1] / 10) * 10;
  const adLeft = (s, d) => s.ad.d === d ? Math.max(0, T.AD_DAY - s.ad.n) : T.AD_DAY;
  function adTake(s, d) { if (!adLeft(s, d)) return 0; if (s.ad.d !== d) s.ad = { n: 0, d }; s.ad.n++; const v = adCoin(s); s.coin += v; return v; }
  const crew = s => PK.reduce((n, k) => n + s.pl[k].a, 0);
  const away = (s, now) => { const h = s.last ? Math.min(T.OFF_H, Math.max(0, now - s.last) / HOUR) : 0; return { h, coin: Math.floor(h * crew(s) * T.OFF_RATE), crew: crew(s), planets: PK.filter(k => s.pl[k].a).length }; };
  const dailyReady = (s, d) => s.day.d !== d;
  function daily(s, d) { if (!dailyReady(s, d)) return 0; const v = T.DAILY[s.day.i % 7]; s.coin += v; s.day = { i: s.day.i + 1, d }; return v; }
  // sıradaki hedef: üssü en çok ilerlemiş gezegen
  function goal(s) { const l = PK.filter(k => s.pl[k].n && !s.pl[k].built); if (!l.length) return null; const f = k => s.pl[k].a / T.BASE_A + s.pl[k].m / T.BASE_M; return l.sort((x, y) => f(y) - f(x))[0]; }
  const banner = s => !s.noads && s.st.flights >= T.BANNER_AFTER;
  // eski ya da bozuk kayıt eksik alanla gelirse tamamlar
  function revive(o) { if (!o || o.v !== 1) return null; const f = fresh(), g = { ...f, ...o }; for (const k of ['up', 'pl', 'st', 'set', 'own', 'load', 'day', 'ad', 'seen']) g[k] = { ...f[k], ...(o[k] || {}) }; return ROCKETS[g.rocket] && Number.isFinite(g.coin) ? g : null; }
  return { PLANETS, ROCKETS, UPS, UCOST, PACKS, T, PK, RKS, fresh, cap, cost, worth, payout, planetAt, fit, mods, goodAlt, nextUp, buyUp, buyRocket, start, finish, double, rescue, online, adCoin, adLeft, adTake, crew, away, dailyReady, daily, goal, banner, revive };
})();
if (typeof module !== 'undefined') module.exports = Rules;
