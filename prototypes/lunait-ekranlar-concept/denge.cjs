// PROTOTYPE - NOT FOR PRODUCTION
// Lunait yük, gezegen ve coin dengesi (test değil, gözlem): node denge.cjs [acemi|orta|iyi]
// Uçuşlar demonun kurallarıyla botla oynanır; ilerleme bu uçuşlardan örneklenerek hesaplanır. Tek beceri yaklaşık 15 sn sürer.
const { rng, fly } = require('../clash-of-colony/tests/helpers.js');
const SKILL = { acemi: .15, orta: .09, iyi: .05 };              // zamanlama hatası (sn)
const ZW = [1, 1.1, 1.2, 1.3, 1.4, 1.5];                         // zamanlama bilgisayarı seviyesine göre dilim genişliği
// ad, başladığı yükseklik (km), teslimat katı
const PLANETS = [['Yosun', 1000, 1.5], ['Kumul', 4000, 1.7], ['Buzul', 6500, 1.9], ['Mantar', 8000, 2.1], ['Köz', 9500, 2.4], ['Halka', 11000, 2.7], ['Pamuk', 12500, 3], ['Dişli', 14500, 3.4], ['Kristal', 16500, 3.8], ['Ay', 19000, 4.5]];
// ad, fiyat, halka ve iniş coini çarpanı, itiş, astronot yeri, malzeme yeri
const ROCKETS = [['Serçe', 0, 1, 1, 2, 2], ['Atmaca', 900, 1.25, 1.15, 3, 4], ['Kartal', 2500, 1.6, 1.3, 4, 6], ['Albatros', 6000, 2, 1.5, 6, 9], ['Kondor', 14000, 2.5, 1.7, 8, 13], ['Anka', 30000, 3.2, 1.95, 10, 18]];
const UPGRADES = ['motor', 'saat', 'yakit', 'isi', 'ayak', 'bolme'], UCOST = [200, 500, 1100, 2500, 5500];
const ASTRO = 12, CRATE = 5, MOTOR = .06;                        // birim fiyatlar ve motorun seviye başına itişi

function sample(sd) { return ZW.map(zw => { const r = rng(17); return Array.from({ length: 150 }, () => { const o = fly(r, sd, { th: 1, zw }); return [o.boom ? 0 : Math.round(o.alt), o.coins]; }); }); }
function play(flights, dbl) {
  const rnd = rng(5), up = Object.fromEntries(UPGRADES.map(k => [k, 0])), bought = [], first = {}; let coin = 100, r = 0, n = 0;
  while (n < 1500) {
    for (;;) { // sıradaki en ucuz şeyi al, tam yüklemeye yetecek coini elde tut
      const opt = UPGRADES.filter(k => up[k] < 5).map(k => [UCOST[up[k]], () => up[k]++]); if (r < 5) opt.unshift([ROCKETS[r + 1][1], () => { r++; bought.push(`${ROCKETS[r][0]} ${n}`); }]);
      if (!opt.length) return { n, bought, first }; opt.sort((a, b) => a[0] - b[0]);
      const full = (ROCKETS[r][4] + up.bolme) * ASTRO + (ROCKETS[r][5] + 2 * up.bolme) * CRATE; if (coin - full < opt[0][0]) break; coin -= opt[0][0]; opt[0][1]();
    }
    n++; const [, , mul, th0, A, M] = ROCKETS[r], a = Math.min(A + up.bolme, 1 + Math.floor(coin / ASTRO)), m = Math.min(M + 2 * up.bolme, Math.floor((coin - (a - 1) * ASTRO) / CRATE)); // ilk astronot bedava
    coin -= (a - 1) * ASTRO + m * CRATE; const [alt1, ring] = flights[up.saat][Math.floor(rnd() * 150)], th = th0 * (1 + MOTOR * up.motor), alt = alt1 && alt1 * th + (th - 1) * 450; // yükseklik itişle yaklaşık doğrusal artar
    let gain = ring * mul; if (alt) { const p = PLANETS.filter(q => alt >= q[1]).pop() || PLANETS[0]; gain += (a * ASTRO + m * CRATE) * p[2]; first[p[0]] ||= n; } coin += Math.round(gain * (dbl ? 2 : 1));
  }
  return { n, bought, first };
}
for (const k of process.argv[2] ? [process.argv[2]] : Object.keys(SKILL)) { const f = sample(SKILL[k]), b = f[0]; console.log(`${k}: uçuş başına ${Math.round(b.reduce((s, x) => s + x[1], 0) / 150)} coin, patlama %${Math.round(b.filter(x => !x[0]).length / 1.5)}`); for (const d of [0, 1]) { const q = play(f, d); console.log(`  ${d ? 'her uçuşta 2 kat' : 'reklamsız'}: ${q.n} uçuş | ${q.bought.join(', ')} | ilk iniş ${JSON.stringify(q.first)}`); } }
