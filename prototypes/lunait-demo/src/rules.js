// PROTOTYPE - NOT FOR PRODUCTION
// Lunait'in yük, gezegen, roket ve coin kuralları. Sahneden bağımsızdır; bütün sayılar burada durur.
const Rules = (() => {
  // ad, başladığı yükseklik (km), teslimat katı
  const PLANETS = { yosun: [1000, 1.5], kumul: [4000, 1.7], buzul: [6500, 1.9], mantar: [8000, 2.1], koz: [9500, 2.4], halka: [11000, 2.7], pamuk: [12500, 3], disli: [14500, 3.4], kristal: [16500, 3.8], ay: [19000, 4.5] };
  // fiyat, halka ve iniş coini çarpanı, itiş, astronot yeri, malzeme yeri, geldiği kademe sayısı, yükseltme fiyatı katı
  const ROCKETS = { serce: [0, 1, 1, 2, 2, 3, .6], atmaca: [900, 1.25, 1.15, 3, 4, 3, .8], kartal: [2500, 1.6, 1.3, 4, 6, 4, 1], albatros: [6000, 2, 1.5, 6, 9, 4, 1.4], kondor: [14000, 2.5, 1.7, 8, 13, 5, 2], anka: [30000, 3.2, 2.2, 10, 18, 5, 3] };
  const UPS = ['kademe', 'motor', 'saat', 'yakit', 'isi', 'ayak', 'bolme'], UCOST = [150, 350, 700, 1400, 2800], KCOST = { 4: 250, 5: 600, 6: 1200, 7: 2400 }, KMAX = 7;   // KCOST: o kademeye çıkmanın fiyatı
  const PACKS = { c1: [2000, '$0,99'], c2: [7000, '$2,99'], c3: [18000, '$6,99'], c4: [45000, '$14,99'] };
  const T = {
    ASTRO: 12, CRATE: 5, MOTOR: .2, CLOCK: .1, FUEL: .1, HEAT: .1, LEGS: .1,   // birim fiyat ve seviye başına etki
    BASE_A: 30, BASE_M: 60, BASE_PAY: 400, FINAL: 5000, START: 100,
    AD_COIN: 370, AD_DAY: 5, BANNER_AFTER: 3, OFF_H: 8, OFF_RATE: 1,
    DAILY: [100, 150, 200, 300, 400, 500, 1000], MANUAL: 2,                     // elle inişte iniş coininin katı
    GOOD_ALT: { 3: 1960, 4: 3100, 5: 4330, 6: 5690, 7: 7430 }, GOOD_MOT: { 3: 1130, 4: 1330, 5: 1750, 6: 1920, 7: 2150 }   // iyi oyuncunun itiş 1 ile yüksekliği ve ilk itici iki kat güçlüyken artışı (ölçüldü)
  };
  const PK = Object.keys(PLANETS), RKS = Object.keys(ROCKETS), HOUR = 36e5;
  const freshUp = r => ({ kademe: ROCKETS[r][5], motor: 0, saat: 0, yakit: 0, isi: 0, ayak: 0, bolme: 0 });
  const ups = (s, r = s.rocket) => s.ups[r];                                   // yükseltmeler her rokette ayrıdır
  const fresh = () => ({
    v: 2, coin: T.START, best: 0, week: 0, side: 'moon', rocket: 'serce', own: { serce: 1 }, ups: Object.fromEntries(RKS.map(r => [r, freshUp(r)])),
    st: { flights: 0, boom: 0 }, pl: Object.fromEntries(PK.map(k => [k, { a: 0, m: 0, n: 0, built: false }])), load: { a: 2, m: 2 },
    noads: false, day: { i: 0, d: '' }, ad: { n: 0, d: '' }, acc: '', assist: true, set: { snd: true, mus: true, vib: true, bell: false }, lang: 'tr', pend: 0, pendN: 0, off: false, cap: false, seen: {}, last: 0
  });
  const cap = (s, r = s.rocket) => ({ a: ROCKETS[r][3] + ups(s, r).bolme, m: ROCKETS[r][4] + 2 * ups(s, r).bolme });
  const cost = (a, m) => Math.max(0, a - 1) * T.ASTRO + m * T.CRATE;           // ilk astronot bedava
  const worth = (a, m) => a * T.ASTRO + m * T.CRATE;
  const payout = (k, a, m) => Math.round(worth(a, m) * PLANETS[k][1]);
  const planetAt = alt => PK.filter(k => alt >= PLANETS[k][0]).pop() || PK[0];
  // yükü kapasiteye ve cüzdana sığdırır; astronot önceliklidir
  function fit(s, a, m) { const c = cap(s); a = Math.max(1, Math.min(c.a, a)); m = Math.max(0, Math.min(c.m, m)); while (cost(a, m) > s.coin && m > 0) m--; while (cost(a, m) > s.coin && a > 1) a--; return { a, m }; }
  // uçuş ayarları: itiş rokete aittir, motor yalnız ilk ayrılan iticiyi (mot) güçlendirir
  const mods = s => { const u = ups(s); return { n: u.kademe, th: ROCKETS[s.rocket][2], mot: 1 + T.MOTOR * u.motor, zw: 1 + T.CLOCK * u.saat, fuel: 1 + T.FUEL * u.yakit, heat: 1 - T.HEAT * u.isi, legs: 1 + T.LEGS * u.ayak }; };
  const goodAlt = (s, r = s.rocket, n = ups(s, r).kademe) => ROCKETS[r][2] * (T.GOOD_ALT[n] + T.GOOD_MOT[n] * T.MOTOR * ups(s, r).motor);
  const price = (r, v) => Math.round(v * ROCKETS[r][6] / 10) * 10;
  function nextUp(s, k, r = s.rocket) { const l = ups(s, r)[k]; return k === 'kademe' ? l < KMAX ? price(r, KCOST[l + 1]) : null : l < UCOST.length ? price(r, UCOST[l]) : null; }
  const UPG_SUM = (r, a, b) => { let v = 0; for (let i = a + 1; i <= b; i++) v += price(r, KCOST[i]); return v; };
  function buyUp(s, k) { const c = nextUp(s, k); if (c === null || s.coin < c) return false; s.coin -= c; ups(s)[k]++; return true; }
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
  // eksik alanı tamamlar. Eski kayıttaki ortak yükseltmeler yalnız seçili rokete geçer.
  function revive(o) {
    if (!o || o.v !== 1 && o.v !== 2) return null; const f = fresh(), g = { ...f, ...o, v: 2 }; for (const k of ['pl', 'st', 'set', 'own', 'load', 'day', 'ad', 'seen']) g[k] = { ...f[k], ...(o[k] || {}) }; if (!ROCKETS[g.rocket] || !Number.isFinite(g.coin)) return null;
    g.ups = Object.fromEntries(RKS.map(r => [r, { ...f.ups[r], ...((o.ups || {})[r] || {}) }])); if (o.v === 1) Object.assign(g.ups[g.rocket], o.up || {}); delete g.up; return g;
  }
  return { PLANETS, ROCKETS, UPS, UCOST, KMAX, UPG_SUM, ups, PACKS, T, PK, RKS, fresh, cap, cost, worth, payout, planetAt, fit, mods, goodAlt, nextUp, buyUp, buyRocket, start, finish, double, rescue, online, adCoin, adLeft, adTake, crew, away, dailyReady, daily, goal, banner, revive };
})();
if (typeof module !== 'undefined') module.exports = Rules;
