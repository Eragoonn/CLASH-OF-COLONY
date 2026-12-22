// PROTOTYPE - NOT FOR PRODUCTION
// Demonun 3B kaynakları + Lunait ekranları + oynanış: node build.mjs
import { readFileSync as rd, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const at = p => new URL(p, import.meta.url), D = '../clash-of-colony/src/', E = '../lunait-ekranlar-concept/src/', r = p => rd(at(p), 'utf8').trim(), b64 = p => rd(at(p)).toString('base64');
const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('bulunamadı: ' + a); return s.replace(a, () => b); };
const manual = createRequire(import.meta.url)('./src/manual.cjs');
const scene = once(r(D + 'scene.js'), "v.toLocaleString('tr-TR'", "v.toLocaleString(window.LOC || 'tr-TR'");
const kit = once(r(E + 'screens.js').split('const SCR = {')[0], 'paused = true;\n', '');   // ekran sayfasının simge ve parça üreticileri
const parts = [scene, ...['kit', 'earth', 'space', 'models', 'land', 'colony', 'sound', 'flight', 'cine', 'ui', 'thumb', 'social', 'shop'].map(p => p === 'flight' ? once(r(D + 'flight.js'), '(a.i ? .85 : 1.25) * (1 + .06 * G.up.motor)', '(a.i ? .85 : 1.25 * (1 + .12 * Rules.ups(G).motor))') : r(`${D}${p}.js`)), r('src/core.js'), ...['rockets', 'sets', 'planets'].map(p => r(`${E}${p}.js`)), kit, ...['stage', 'lang', 'screens', 'game'].map(p => r(`src/${p}.js`))];
const ar = [600, 800].map(w => `@font-face{font-family:"Baloo Bhaijaan 2";font-weight:${w};src:url(data:font/woff2;base64,${b64(`${E}baloo-bhaijaan-2-arabic-${w}-normal.woff2`)}) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}`).join('');
const html = `<!DOCTYPE html>
<!-- PROTOTYPE - NOT FOR PRODUCTION -->
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lunait: Rocket Captain demo</title><meta name="claude:search" content="Playable 3D mobile game demo in Turkish, English and Arabic. Load astronauts and crates, tap a timing ring to fire each rocket stage, land the booster, then deliver the cargo to one of ten small planets and buy upgrades and rockets. Bright low-poly look, similar in genre to Space Frontier. Ads, sign-in and payments are simulated.">
<style>${r(D + 'style.css')}</style><style>${r(D + 'vendor/fonts.css')}${ar}</style><style>${r(E + 'lunait.css')}</style><style>${r('src/game.css')}</style></head>
<body>${r(D + 'body.html')}
<script>${r(D + 'vendor/three.r128.min.js')}</script><script>${manual(r(D + 'logic.js'))}</script><script>${r(D + 'economy.js')}</script><script>${r('src/rules.js')}</script>
<script>{
${parts.join('\n\n')}
}</script></body></html>
`;
writeFileSync(at('index.html'), html); console.log('index.html', Math.round(html.length / 1024) + ' KB');
