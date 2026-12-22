// PROTOTYPE - NOT FOR PRODUCTION
// ---------- dikey ve yatay: aynı oyun, iki yerleşim ----------
// Oyun kendi ölçüsünde (dikeyde en az 390x690, yatayda en az 720x390) çizilir, ekrana sığacak kadar büyütülür.
// want: 'auto' telefonun duruşunu izler. Seçilen yön telefonun duruşundan farklıysa oyun 90 derece döner; ekran kilidi açıkken de denenebilir.
const ORI = { want: 'auto', nat: '', rot: false, K: 1, W: 390, H: 844, vw: 0, vh: 0 };
try { const v = localStorage.getItem('marsium-yon'); if (v === 'dikey' || v === 'yatay') ORI.want = v; } catch (e) {}
function fit() {
  const vw = innerWidth, vh = innerHeight, nat = vw > vh ? 'yatay' : 'dikey', small = Math.min(vw, vh) < 600 && matchMedia('(pointer:coarse)').matches;
  if (ORI.nat && nat !== ORI.nat && small) setWant('auto');                       // telefon gerçekten çevrildi: elle seçim biter
  ORI.nat = nat; const now = ORI.want === 'auto' ? nat : ORI.want, rot = now !== nat && small, bw = rot ? vh : vw, bh = rot ? vw : vh; let K, W, H;
  if (now === 'yatay') { K = Math.min(bh / 390, bw / 720); W = Math.min(bw / K, 900); H = Math.min(bh / K, W / 1.5); }
  else { K = bw / bh > .7 ? bh / 830 : Math.min(bw / 390, bh / 690); H = bh / K; W = Math.min(bw / K, H * .6); }
  const old = game.dataset.ori; Object.assign(ORI, { rot, K, W: Math.round(W), H: Math.round(H), vw, vh }); game.dataset.ori = now; game.classList.toggle('rot', rot);
  Object.assign(game.style, { width: ORI.W + 'px', height: ORI.H + 'px', transform: rot ? `translate(${(vw + ORI.H * K) / 2}px,${(vh - ORI.W * K) / 2}px) rotate(90deg) scale(${K})` : `translate(${(vw - ORI.W * K) / 2}px,${(vh - ORI.H * K) / 2}px) scale(${K})` });
  R3.setPixelRatio(Math.min([2.4, 1.7, 1.2][perf.lv], (window.devicePixelRatio || 1) * K)); drawOri();
  if (old && old !== now) { hub.zoom = hub.zs = 1; HG.key = ''; if (mode === 'flight' && S && S.phase === 'play' || mode === 'raid') countIn(3); if (sheetKind === 'hangar') drawHangar(); if (sheetKind === 'prep') drawPrep(); }
}
function setWant(v) { ORI.want = v; try { v === 'auto' ? localStorage.removeItem('marsium-yon') : localStorage.setItem('marsium-yon', v); } catch (e) {} }
const land = () => game.dataset.ori === 'yatay';
/** Dokunuşun oyun içindeki yeri; büyütme ve döndürme hesaba katılır. */
function loc(e) { const { K, W, H, vw, vh, rot } = ORI; return rot ? { x: (e.clientY - (vh - W * K) / 2) / K, y: ((vw + H * K) / 2 - e.clientX) / K } : { x: (e.clientX - (vw - W * K) / 2) / K, y: (e.clientY - (vh - H * K) / 2) / K }; }
function drawOri() { const L = land(); for (const b of document.querySelectorAll('.ori')) { b.setAttribute('aria-label', L ? 'Dikey oyna' : 'Yatay oyna'); const s = b.querySelector('span'); if (s) s.textContent = L ? 'Dikey oyna' : 'Yatay oyna'; } }
function flipOri() { Snd.wake(); Snd.play('ui'); setWant(land() ? 'dikey' : 'yatay'); fit(); }
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.ori')) flipOri(); });
addEventListener('resize', fit);
// Döndürülmüş oyunda tarayıcı kaydırması ters eksende kalır; sayfayı parmak doğrudan kaydırır.
let scr = null; sheetEl.addEventListener('pointerdown', e => { scr = ORI.rot && e.target.tagName !== 'INPUT' ? { id: e.pointerId, y: loc(e).y, m: 0 } : null; });
sheetEl.addEventListener('pointermove', e => { if (!scr || scr.id !== e.pointerId) return; const y = loc(e).y; sheetEl.scrollTop -= y - scr.y; scr.m += Math.abs(y - scr.y); scr.y = y; });
sheetEl.addEventListener('click', e => { if (scr && scr.m > 10) { e.stopPropagation(); e.preventDefault(); } scr = null; }, true);

// ---------- geri sayım: ekran dönünce ya da oyuna dönünce halka kaçmasın ----------
let holdT = 0;
function countIn(n) { holdT = n; const e = $('cdn'); e.hidden = false; e.textContent = n; Snd.engine(0); }
function holding(dt) { if (holdT <= 0) return false; const a = Math.ceil(holdT); holdT -= dt; const b = Math.ceil(holdT); if (holdT <= 0) $('cdn').hidden = true; else if (a !== b) { $('cdn').textContent = b; Snd.play('ui'); } return true; }
