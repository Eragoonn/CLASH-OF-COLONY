// PROTOTYPE - NOT FOR PRODUCTION
// ---------- Lunait'in altı roketi: hepsi aynı yedi kademeli iskeleti kullanır, siluet ve boya farklıdır ----------
const LR = {
  serce:    { ad: 'Serçe',    r: 3.3, skin: '#fbf8ff', c1: '#ff4a5f', c2: '#ffc83a', ink: '#3b3560', eng: 1, fin: 'round', nf: 3, nose: 'dome',    body: 15 },
  atmaca:   { ad: 'Atmaca',   r: 2.9, skin: '#eaf4ff', c1: '#1f6dff', c2: '#38d4ff', ink: '#16295e', eng: 1, fin: 'delta', nf: 4, nose: 'needle',  body: 16 },
  kartal:   { ad: 'Kartal',   r: 3.6, skin: '#2b2f63', c1: '#ffbf32', c2: '#fff3d2', ink: '#ffd874', eng: 3, fin: 'eagle', nf: 4, nose: 'ogive',   body: 16 },
  albatros: { ad: 'Albatros', r: 3.4, skin: '#f7fbff', c1: '#12b8a6', c2: '#ff8a4a', ink: '#0f4f58', eng: 3, fin: 'wing',  nf: 2, nose: 'shuttle', body: 16 },
  kondor:   { ad: 'Kondor',   r: 3.9, skin: '#ff8126', c1: '#2c2f3d', c2: '#fff4e4', ink: '#fff4e4', eng: 5, fin: 'stub',  nf: 4, nose: 'hammer',  body: 17 },
  anka:     { ad: 'Anka',     r: 3.7, skin: '#a3142e', c1: '#ffb52e', c2: '#ff5a2a', ink: '#ffd98a', eng: 4, fin: 'flame', nf: 4, nose: 'phoenix', body: 17 }
};
const LKEYS = Object.keys(LR), GP = .8;   // GP: iki kademe arasındaki eteğin boyu
const hx = s => parseInt(s.slice(1), 16);
const lmC = {};
// boyalı gövde, parlak metal, koyu parça
function LM(col, kind = 'hull') {
  const k = col + kind; if (lmC[k]) return lmC[k];
  const o = { hull: { roughness: .32, metalness: .06, envMapIntensity: .6 }, metal: { roughness: .26, metalness: .85, envMapIntensity: 1.1 }, dark: { roughness: .55, metalness: .3, envMapIntensity: .5 } }[kind];
  lmC[k] = new THREE.MeshStandardMaterial({ color: typeof col === 'number' ? col : hx(col), envMap: ENV.moon, side: kind === 'dark' ? THREE.DoubleSide : THREE.FrontSide, ...o });
  if (kind === 'hull') { lmC[k].emissive.copy(lmC[k].color); lmC[k].emissiveIntensity = .13; } if (col === 0xffc145) Object.assign(lmC[k], { metalness: .4, emissiveIntensity: .4 }), lmC[k].emissive.setHex(0x9a5200);
  return lmC[k];
}
const lglass = new THREE.MeshStandardMaterial({ color: 0x1c74c4, emissive: 0x0a2c66, emissiveIntensity: .6, roughness: .06, metalness: .35, envMap: ENV.moon, envMapIntensity: .9 });
// gövde dokusu: panel çizgileri, perçinler ve rokete özgü boya
function skinTex(D, h, r, fn) {
  const W = 1024, H = Math.max(64, Math.round(W * h / (6.283 * r))), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), u = W / (6.283 * r); x.fillStyle = D.skin; x.fillRect(0, 0, W, H);
  fn(x, W, H, u);
  x.strokeStyle = 'rgba(20,16,50,.2)'; x.lineWidth = 2.5; const n = 8;
  for (let i = 0; i < n; i++) { const X = (i + .5) * W / n; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, H); x.stroke(); }
  for (let y = H - 5 * u; y > 0; y -= 5 * u) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); x.fillStyle = 'rgba(20,16,50,.22)'; for (let X = 8; X < W; X += 32) x.fillRect(X, y + 7, 4, 4); }
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(20,10,50,.16)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.offset.x = .5; t.anisotropy = 8;   // tuvalin ortası öne (+z) bakar
  return new THREE.MeshStandardMaterial({ map: t, envMap: ENV.moon, roughness: .34, metalness: .06, envMapIntensity: .6 });
}
const lth = (pts, n = 40, a = 0, b = 6.2832) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(.01, p[0]), p[1])), n, a, b);
const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const hoop = (g, r, y, w, m) => { const o = add(g, new THREE.TorusGeometry(r, w, 10, 48), m, 0, y, 0); o.rotation.x = Math.PI / 2; return o; };
const spin = (g, n, a0, fn) => { for (let k = 0; k < n; k++) { const h = new THREE.Group(); h.rotation.y = a0 + k * 6.2832 / n; g.add(h); fn(h, k); } };
const METAL = 0xb9bfd6, DARK = 0x2a2744;
function bellMesh(g, x, z, r, h) { const b = add(g, lth([[r * .42, h], [r * .5, h * .8], [r * .78, h * .35], [r, 0], [r * .94, 0], [r * .7, h * .35], [r * .34, h * .8]], 26), LM(0x6d6a85, 'metal'), x, 0, z); add(g, lth([[r * 1.02, .02], [r * 1.06, .14], [r * 1.0, .26]], 26), LM(0xc98a5a, 'metal'), x, 0, z); return b; }
function engines(g, D, r, h) {
  if (D.eng === 1) return bellMesh(g, 0, 0, r * .68, h);
  const n = D.eng === 5 ? 4 : D.eng; spin(g, n, D.eng === 3 ? .5 : .785, q => bellMesh(q, 0, r * .52, r * .4, h)); if (D.eng === 5) bellMesh(g, 0, 0, r * .4, h);
}
function finShape(kind) {
  const s = new THREE.Shape(), P2 = { delta: [[0, 9.5], [1.2, 7], [4.6, -.6], [4.6, -2.4], [0, 0]], eagle: [[0, 9], [3.6, 5], [5.2, 1], [4.7, -2.6], [3.2, -.4], [0, .2]], stub: [[0, 5.6], [2.7, 3], [2.7, -.6], [0, 0]], wing: [[0, 11], [2, 8.2], [7.4, 1.6], [7.8, -1], [5.2, -.4], [0, .4]] }[kind];
  if (kind === 'round') { s.moveTo(0, 7.4); s.bezierCurveTo(2.4, 6.8, 4.6, 3.6, 4.5, -.4); s.bezierCurveTo(4.5, -2.4, 3.1, -2.8, 2.5, -1.4); s.bezierCurveTo(2, -.2, 1.2, .5, 0, .6); }
  else if (kind === 'flame') { s.moveTo(0, 12); s.bezierCurveTo(1.6, 9.4, 1.4, 7.6, 3.1, 6.4); s.bezierCurveTo(3, 4.6, 3.6, 3.6, 5.2, 2.6); s.bezierCurveTo(4.6, .8, 5.2, -1.2, 7, -3.4); s.bezierCurveTo(4.4, -3.2, 2.2, -1.6, 0, 0); }
  else P2.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p));
  s.closePath(); return s;
}
function fins(g, D, r, y) {
  const s = finShape(D.fin), w = D.fin === 'round' ? .55 : .3, geo = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: .16, bevelThickness: .16, bevelSegments: 3, curveSegments: 14 });
  const in2 = new THREE.ExtrudeGeometry(s, { depth: w + .4, bevelEnabled: false, curveSegments: 14 });
  spin(g, D.nf, D.nf === 2 ? 0 : D.nf === 3 ? 1.571 + 1.0472 : .785, q => { const f = add(q, geo, LM(D.c1), r * .94, y, -w / 2); f.scale.setScalar(1); const a = add(q, in2, LM(D.c2), r * .94, y + .5, -w / 2 - .2); a.scale.set(.55, .58, 1); });
  if (D.nf === 2) for (const a of [1.571, -1.571]) { const h = new THREE.Group(); h.rotation.y = a; g.add(h); const f = add(h, geo, LM(D.c1), r * .94, y, -w / 2); f.scale.set(.55, .72, 1); }
}
const ltext = (x, t, X, Y, px, col, rot = -Math.PI / 2) => { x.save(); x.translate(X, Y); x.rotate(rot); x.font = `${px}px "Russo One"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(t, 0, 0); x.restore(); };
// ay ve kristal: oyunun küçük arması
function crest2(x, X, Y, s, a, b) { x.fillStyle = a; x.beginPath(); x.arc(X, Y, s, 0, 7); x.fill(); x.fillStyle = b; x.beginPath(); x.moveTo(X, Y - s * .72); x.lineTo(X + s * .42, Y - s * .1); x.lineTo(X, Y + s * .72); x.lineTo(X - s * .42, Y - s * .1); x.fill(); }
const PAINT = {
  serce: (x, W, H, u) => { x.fillStyle = LR.serce.c1; x.fillRect(0, H * .8, W, H * .2); x.fillStyle = LR.serce.c2; x.fillRect(0, H * .765, W, H * .035); x.fillStyle = LR.serce.c1; x.fillRect(0, 0, W, H * .07); },
  atmaca: (x, W, H) => { x.fillStyle = LR.atmaca.c1; for (let k = 0; k < 4; k++) { const X = (k + .5) * W / 4 - W / 8; x.beginPath(); x.moveTo(X - W * .1, H); x.lineTo(X, H * .42); x.lineTo(X + W * .1, H); x.fill(); } x.fillStyle = LR.atmaca.c2; x.fillRect(0, H * .06, W, H * .035); x.fillStyle = LR.atmaca.c1; x.fillRect(0, 0, W, H * .05); },
  kartal: (x, W, H) => { x.fillStyle = LR.kartal.c1; x.fillRect(0, H * .04, W, H * .05); x.fillRect(0, H * .9, W, H * .03); for (let k = 0; k < 4; k++) { const X = k * W / 4; x.fillRect(X - 9, H * .12, 6, H * .75); x.fillRect(X + 3, H * .12, 6, H * .75); } },
  albatros: (x, W, H) => { x.fillStyle = LR.albatros.c1; x.fillRect(0, H * .6, W, H * .4); x.fillStyle = LR.albatros.c2; x.fillRect(0, H * .56, W, H * .04); x.fillStyle = LR.albatros.c1; x.fillRect(0, 0, W, H * .06); },
  kondor: (x, W, H, u) => { x.fillStyle = LR.kondor.c1; x.fillRect(0, H * .82, W, H * .18); const n = 16, q = W / n; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? LR.kondor.c1 : LR.kondor.c2; x.fillRect(i * q, H * .04 + j * q * .7, q, q * .7); } },
  anka: (x, W, H) => { x.fillStyle = LR.anka.c1; x.fillRect(0, 0, W, H * .04); const n = 8; for (let l = 0; l < 3; l++) { x.fillStyle = [LR.anka.c2, LR.anka.c1, '#ffe08a'][l]; x.beginPath(); x.moveTo(0, H); for (let i = 0; i < n; i++) { const X = i * W / n, p = W / n, t = H * (.42 + l * .17); x.quadraticCurveTo(X + p * .32, H * .84, X + p * .5, t); x.quadraticCurveTo(X + p * .68, H * .84, X + p, H); } x.fill(); } }
};
function grid(h, r, y, open) { const m = LM(0x5c5a78, 'metal'), p = new THREE.Group(); p.position.set(0, y, r + .1); h.add(p); const f = new THREE.Group(); p.add(f); for (let i = -2; i < 3; i++) { add(f, new THREE.BoxGeometry(.14, 2.7, .34), m, i * .55, -1.35, 0); add(f, new THREE.BoxGeometry(2.4, .14, .34), m, 0, -1.35 + i * .62, 0); } if (open) { f.rotation.x = -1.571; } else f.position.z = .2; return f; }
// itici: open açıkken ayaklar ve ızgara kanatlar açıktır
function lBooster(kind, open = false) {
  const D = LR[kind], g = new THREE.Group(), r = D.r, h = D.body, b = 2.2; engines(g, D, r, b + .1);
  add(g, lth([[r * .4, b * .72], [r * .92, b * .6], [r, b], [r, b + .1]]), LM(DARK, 'dark'));
  const m = skinTex(D, h, r, (x, W, H, u) => { PAINT[kind](x, W, H, u); const big = kind === 'anka' || kind === 'kartal' ? '#fff' : D.ink; ltext(x, 'LUNAIT', W * .5, H * .37, Math.min(2.6 * u, H * .17), kind === 'kartal' ? D.c1 : kind === 'anka' ? D.c1 : big); ltext(x, D.ad.toLocaleUpperCase('tr'), 0, H * .44, 1.7 * u, big); ltext(x, D.ad.toLocaleUpperCase('tr'), W, H * .44, 1.7 * u, big); crest2(x, W * .25, H * .36, 1.35 * u, D.c1, D.c2); crest2(x, W * .75, H * .36, 1.35 * u, D.c1, D.c2); });
  add(g, lth([[r, b], [r, b + h * .5], [r, b + h]]), m); hoop(g, r, b + .12, .16, LM(METAL, 'metal')); hoop(g, r, b + h - .1, .16, LM(METAL, 'metal'));
  spin(g, 2, .95, q => { add(q, rb(.5, h * .82, .4, .12), LM(METAL, 'metal'), 0, b + h * .48, r + .1); });
  fins(g, D, r, b + .3);
  if (kind === 'kondor') for (const s of [-1, 1]) {               // iki yan itici
    const q = new THREE.Group(); q.position.set(s * (r + 2.35), .6, .2); g.add(q); const R2 = 2.1, H2 = 17.5; bellMesh(q, 0, 0, 1.35, 1.9);
    const sm = skinTex({ ...D, skin: D.c2 }, H2, R2, (x, W, H) => { x.fillStyle = D.c1; x.fillRect(0, H * .86, W, H * .14); x.fillStyle = D.skin; x.fillRect(0, H * .1, W, H * .07); });
    add(q, lth([[R2 * .8, 1.6], [R2, 2.2], [R2, 2.2 + H2]]), sm); add(q, lth(Array.from({ length: 14 }, (_, i) => [R2 * Math.sqrt(1 - (i / 13) ** 2.1), 2.2 + H2 + i / 13 * 4.6])), LM(D.skin)); hoop(q, R2, 2.2 + H2, .16, LM(METAL, 'metal'));
    for (const y of [6, 16]) add(g, rb(3, .7, 1.1, .2), LM(METAL, 'metal'), s * (r + .4), y, .2);
  }
  // ızgara kanatlar ve iniş ayakları
  spin(g, 4, .785, q => grid(q, r, b + h - 1, open)); g.userData.legs = [];
  spin(g, 4, open ? .785 : 0, q => { const p = new THREE.Group(); p.position.set(r * .98, b + 1.2, 0); q.add(p); const L = 9.4, l = add(p, rb(.62, L, 1.25, .2), LM(DARK, 'dark'), 0, L / 2, 0); add(p, rb(1.9, .4, 1.9, .15), LM(METAL, 'metal'), 0, L, 0); if (open) { p.rotation.z = -2.32; const st = add(q, new THREE.CylinderGeometry(.22, .22, 7.4, 8), LM(METAL, 'metal'), r + 2.35, b + 2.3, 0); st.rotation.z = .98; } else l.material = LM(DARK, 'dark'); if (!open) { p.position.x = r + .12; p.scale.set(.6, .5, .8); } g.userData.legs.push(p); });
  g.userData.h = h + b; g.add(skirtOf(r, h + b)); return g;
}
function skirtOf(r, y) { const g = new THREE.Group(); g.position.y = y; add(g, lth([[r, 0], [r * .985, GP]]), LM(0x454163, 'dark')); const d = add(g, new THREE.CircleGeometry(r * .96, 30), LM(0x1b1830, 'dark'), 0, .06, 0); d.rotation.x = -1.571; const t = add(g, new THREE.SphereGeometry(r * .6, 18, 8, 0, 6.284, 0, 1.571), LM(0x9a96b8, 'metal'), 0, .08, 0); t.scale.y = .5; return g; }
const MH = 3;
function lModule(kind, i, r) {
  const D = LR[kind], g = new THREE.Group(), b = GP; bellMesh(g, 0, 0, r * .55, b); const odd = i % 2;
  const m = skinTex(D, MH, r, (x, W, H, u) => { const A = odd ? D.c1 : D.c2; if (kind === 'serce') { x.fillStyle = odd ? D.c1 : D.skin; x.fillRect(0, 0, W, H); x.fillStyle = D.c2; x.fillRect(0, H * .8, W, H * .1); } else if (kind === 'kondor') { x.fillStyle = odd ? D.skin : D.c1; x.fillRect(0, 0, W, H); x.fillStyle = D.c2; x.fillRect(0, H * .1, W, H * .08); } else if (kind === 'anka') { x.fillStyle = D.c1; x.fillRect(0, H * .82, W, H * .1); x.fillStyle = D.c2; for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(k * W / 8, H * .8); x.lineTo((k + .5) * W / 8, H * .3); x.lineTo((k + 1) * W / 8, H * .8); x.fill(); } } else { x.fillStyle = A; x.fillRect(0, H * .72, W, H * .2); }
    ltext(x, String(i + 1), W * .5 + W * .11, H * .42, 1.15 * u, kind === 'serce' && odd || kind === 'kondor' && !odd ? '#fff' : D.ink, 0); });
  add(g, lth([[r, b], [r, b + MH * .5], [r, b + MH]]), m); hoop(g, r, b + .06, .13, LM(METAL, 'metal')); hoop(g, r, b + MH - .06, .13, LM(METAL, 'metal'));
  const w = new THREE.Group(); w.rotation.y = -.12; w.position.y = b + MH * .52; g.add(w); add(w, new THREE.TorusGeometry(.5, .13, 10, 22), LM(METAL, 'metal'), 0, 0, r + .02); const p = add(w, new THREE.CircleGeometry(.5, 20), lglass, 0, 0, r + .06);
  g.userData.h = MH + b; g.add(skirtOf(r, MH + b)); return g;
}
const visor = (g, r, y0, y1, a, w, k = 1.012) => { const m = lglass.clone(); m.side = THREE.DoubleSide; add(g, lth([[r(y0) * k, y0], [r((y0 + y1) / 2) * k, (y0 + y1) / 2], [r(y1) * k, y1]], 18, a - w / 2, w), m); };
function lNose(kind, r) {
  const D = LR[kind], g = new THREE.Group(), b = GP, M = LM(METAL, 'metal'); bellMesh(g, 0, 0, r * .5, b);
  let top = 13, R = r;
  const curve = (y0, H, pw, q = .8) => y => R * Math.pow(Math.max(0, 1 - Math.pow(clamp((y - y0) / H), pw)), q);
  const shell = (f, y0, y1, col, n = 16) => add(g, lth(Array.from({ length: n + 1 }, (_, i) => { const y = y0 + (y1 - y0) * i / n; return [f(y), y]; })), typeof col === 'string' || typeof col === 'number' ? LM(col) : col);
  const cab = (h, fn) => add(g, lth([[r * .9, b], [r, b + .3], [R, b + .9], [R, b + h]]), skinTex(D, h, R, fn));
  const port = (a, y, s, f) => { const h = new THREE.Group(); h.rotation.y = a; h.position.y = y; g.add(h); add(h, new THREE.TorusGeometry(s, s * .22, 12, 30), M, 0, 0, f); const q = add(h, new THREE.SphereGeometry(s, 24, 12, 0, 6.284, 0, 1.571), lglass, 0, 0, f - .06); q.rotation.x = 1.571; q.scale.y = .42; const sh = add(h, new THREE.CircleGeometry(s * .2, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }), -s * .36, s * .38, f + s * .4); sh.castShadow = false; };
  const lampAt = y => { add(g, new THREE.CylinderGeometry(.08, .14, 1.5, 8), M, 0, y + .5, 0); return add(g, new THREE.SphereGeometry(.28, 14, 10), new THREE.MeshBasicMaterial({ color: 0xff5a4a }), 0, y + 1.35, 0); };
  let lamp;
  if (kind === 'serce') { R = r * 1.12; cab(4.6, (x, W, H) => { x.fillStyle = D.c1; x.fillRect(0, H * .84, W, H * .16); }); const f = curve(b + 4.6, 6.2, 2.1, .62); hoop(g, R, b + 4.6, .24, LM(D.c2)); shell(f, b + 4.6, b + 9.2, D.c1); shell(f, b + 9.2, b + 10.75, D.c2, 10); port(.12, b + 3, 1.55, R * 1.0); port(1.6, b + 3, .7, R); port(-1.4, b + 3, .7, R); top = b + 10.7; lamp = lampAt(top); }
  if (kind === 'atmaca') { const f = curve(b + 3, 13.5, 1.5, .85); cab(3, (x, W, H) => { x.fillStyle = D.c2; x.fillRect(0, H * .1, W, H * .1); }); shell(f, b + 3, b + 11, D.skin, 22); shell(f, b + 11, b + 16.3, D.c1, 16); hoop(g, f(b + 11), b + 11, .13, LM(D.c2)); visor(g, f, b + 4.4, b + 6.8, .15, 1.5); hoop(g, R, b + 3, .16, LM(D.c1)); const s = new THREE.Shape([[0, 3.4], [2.6, 0], [2.6, -.8], [0, 0]].map(p => new THREE.Vector2(...p))); spin(g, 4, .55, q => add(q, new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2 }), LM(D.c1), R * .95, b + 1, -.11)); top = b + 16; lamp = lampAt(top); }
  if (kind === 'kartal') { R = r * 1.1; const f = curve(b + 4.4, 10.5, 1.9, .82); cab(4.4, (x, W, H, u) => { x.fillStyle = D.c1; x.fillRect(0, H * .78, W, H * .07); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? D.c2 : D.c1; x.beginPath(); x.moveTo(W * .5 + s * .5 * u, H * (.32 + i * .09)); x.lineTo(W * .5 + s * (4.6 - i * .8) * u, H * (.14 + i * .1)); x.lineTo(W * .5 + s * .5 * u, H * (.4 + i * .09)); x.fill(); } } crest2(x, W * .5, H * .44, .85 * u, D.c2, D.c1); }); shell(f, b + 4.4, b + 10.6, D.skin, 20); shell(f, b + 10.6, b + 14.8, D.c1, 14); hoop(g, R, b + 4.4, .22, LM(D.c1)); hoop(g, f(b + 10.6), b + 10.6, .15, LM(D.c2)); for (let k = -2; k < 3; k++) visor(g, f, b + 5.8, b + 7.9, .12 + k * .46, .36); top = b + 14.6; lamp = lampAt(top); }
  if (kind === 'albatros') { const f = curve(b + 7, 7.2, 2.2, .6); cab(7, (x, W, H, u) => { x.fillStyle = D.c1; x.fillRect(0, H * .86, W, H * .14); x.fillStyle = D.c2; x.fillRect(0, H * .82, W, H * .04); crest2(x, W * .5, H * .5, 1.3 * u, D.c1, '#fff'); }); shell(f, b + 7, b + 12.4, D.skin, 20); shell(f, b + 12.4, b + 14.15, 0x2c3350, 10); visor(g, f, b + 8.6, b + 10.8, .1, 1.7); hoop(g, R, b + 7, .15, LM(D.c1));
    const s = new THREE.Shape([[0, 9.2], [1.6, 7.2], [3, 4], [9.6, -.6], [9.6, -2.2], [0, -1]].map(p => new THREE.Vector2(...p))), wg = new THREE.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelSize: .16, bevelThickness: .16, bevelSegments: 3 }), s2 = new THREE.Shape([[4.4, 1.6], [9.7, -1.0], [9.7, -2.3], [4.4, -1.7]].map(p => new THREE.Vector2(...p))), w2 = new THREE.ExtrudeGeometry(s2, { depth: .9, bevelEnabled: false });
    for (const q of [1, -1]) { const h = new THREE.Group(); h.scale.x = q; g.add(h); const a = LM(D.skin).clone(), c = LM(D.c1).clone(); a.side = c.side = THREE.DoubleSide; add(h, wg, a, R * .7, b + .8, -1.1); add(h, w2, c, R * .7, b + .8, -1.3); add(h, rb(.5, 3.6, 1.2, .2), LM(D.c2), R * .7 + 9.7, b - 0.2, -.85); }
    const t = new THREE.Shape([[0, 6], [3.8, 1], [3.8, -1], [0, -.4]].map(p => new THREE.Vector2(...p))), th = new THREE.Group(); th.rotation.y = 1.571; g.add(th); add(th, new THREE.ExtrudeGeometry(t, { depth: .4, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 2 }), LM(D.c1), R * .9, b + .8, -.2); top = b + 14; lamp = add(g, new THREE.SphereGeometry(.26, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff5a4a }), 0, top + .2, 0); }
  if (kind === 'kondor') { R = r * 1.3; add(g, lth([[r * .92, b], [r, b + .4], [R, b + 2.4]]), LM(D.c1)); const f = curve(b + 8.4, 7.4, 2, .72); add(g, lth([[R, b + 2.4], [R, b + 8.4]]), skinTex(D, 6, R, (x, W, H, u) => { x.fillStyle = D.c2; x.fillRect(0, 0, W, H * .12); const n = 20, q = W / n; for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? D.c1 : D.c2; x.fillRect(i * q, H * .86, q, H * .14); } ltext(x, 'KONDOR', W * .5, H * .3, 1.35 * u, D.c2, 0); })); shell(f, b + 8.4, b + 12.6, D.c2, 18); shell(f, b + 12.6, b + 15.75, D.skin, 14); hoop(g, R, b + 2.4, .2, M); hoop(g, R, b + 8.4, .2, M); for (let k = -1; k < 2; k++) port(.08 + k * .5, b + 5.0, .82, R); top = b + 15.6; lamp = lampAt(top); }
  if (kind === 'anka') { R = r * 1.06; const f = curve(b + 3.2, 14.5, 1.45, .95); cab(3.2, (x, W, H) => { x.fillStyle = D.c1; x.fillRect(0, H * .8, W, H * .1); x.fillRect(0, H * .1, W, H * .06); }); shell(f, b + 3.2, b + 10.4, D.skin, 24); shell(f, b + 10.4, b + 17.55, LM(0xffc145, 'metal'), 20); hoop(g, R, b + 3.2, .2, LM(0xffc145, 'metal')); hoop(g, f(b + 10.4), b + 10.4, .17, LM(D.c2)); visor(g, f, b + 5, b + 8, .1, 1.15);
    const s = new THREE.Shape(); s.moveTo(0, 7.6); s.bezierCurveTo(1.4, 6.6, 1.8, 5.4, 3.4, 5); s.bezierCurveTo(3, 3.6, 3.8, 2.8, 5.4, 2.2); s.bezierCurveTo(3.8, .6, 2, .2, 0, 0); const wg = new THREE.ExtrudeGeometry(s, { depth: .34, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 3 }); spin(g, 4, .55, q => { add(q, wg, LM(0xffc145, 'metal'), R * .92, b + .8, -.17); const e = add(q, wg, LM(D.c2), R * .9, b + 1.3, -.27); e.scale.set(.6, .6, 1.6); }); add(g, lth([[.3, 0], [.12, 1.6], [.01, 3.2]], 12), LM(0xffc145, 'metal'), 0, b + 17, 0); top = b + 17.4; lamp = add(g, new THREE.OctahedronGeometry(.55, 0), new THREE.MeshBasicMaterial({ color: 0x8fe8ff }), 0, top + 2.9, 0); lamp.scale.y = 1.6; }
  g.userData = { h: top, lamp }; return g;
}
const LTAPER = i => 1 - i * .012;
// vitrinde duran bütün roket
function lRocket(kind) {
  const g = new THREE.Group(), st = [lBooster(kind)]; for (let i = 1; i < C.N; i++) st.push(lModule(kind, i, LR[kind].r * LTAPER(i))); let y = 0; for (const s of st) { s.position.y = y; y += s.userData.h; g.add(s); } const n = lNose(kind, LR[kind].r * LTAPER(6)); n.position.y = y; g.add(n); g.userData = { h: y + n.userData.h, st, nose: n }; return g;
}
let LK = 'kartal';
// uçuş motorundaki roketi Lunait roketiyle değiştirir
setRocket = function () {
  while (rocket.children.length) rocket.remove(rocket.children[0]); const g = lRocket(LK); RST = g.userData.st; nose = g.userData.nose; RY = []; let y = 0;
  for (const s of RST) { RY.push(y); y += s.userData.h; rocket.add(s); } rocket.add(nose, rFlame, rTrail); TOPY = y + nose.userData.h; setBooster();
};
setBooster = function () { if (bBody) booster.remove(bBody); bBody = lBooster(LK, true); bBody.scale.setScalar(1.35); booster.add(bBody); for (const l of legs) l.visible = false; for (const f of gfins) f.visible = false; };
