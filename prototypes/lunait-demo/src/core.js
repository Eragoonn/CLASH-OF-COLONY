// PROTOTYPE - NOT FOR PRODUCTION
// ---------- kayıt, sahne ölçüsü ve ortak durum ----------
const SAVE = 'lunait-demo-v1', SW = 390;
let G = Rules.fresh(), mode = 'x', buildHold = null, paused = true, last = performance.now(), noSave = false;
function save() { if (noSave) return; G.last = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (e) {} }
function load() { try { return Rules.revive(JSON.parse(localStorage.getItem(SAVE) || 'null')); } catch (e) { return null; } }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
// Oyun 390 piksel genişlikte çizilir ve ekrana sığacak kadar büyütülür. Telefonda sahte saat satırı ekranın üstünde kalır.
let ZK = 1, SH = 844; const perf = { n: 0, t: 0, lv: 0 };
function fit() {
  const vw = innerWidth, vh = innerHeight, ph = vw < 560 && vh > vw * 1.25, cut = ph ? 40 : 0;
  if (ph) { ZK = vw / SW; SH = Math.max(690, vh / ZK + cut); } else { SH = 844; ZK = Math.min(1.25, (vh - 20) / SH, vw / SW); }
  Object.assign(game.style, { height: SH + 'px', transform: `scale(${ZK})`, left: (vw - SW * ZK) / 2 + 'px', top: (ph ? -cut * ZK : (vh - SH * ZK) / 2) + 'px' }); game.classList.toggle('desk', !ph);
  R3.setPixelRatio(Math.min([2.5, 1.7, 1.2][perf.lv], (window.devicePixelRatio || 1) * ZK));
}
// yavaş telefonda çözünürlük kademeli düşer
function pace(ms) { if (ms > 250) { perf.n = perf.t = 0; return; } perf.n++; perf.t += ms; if (perf.t < 2500) return; const a = perf.t / perf.n; perf.n = perf.t = 0; if (a > 27 && perf.lv < 2) { perf.lv++; fit(); if (perf.lv === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } } }
