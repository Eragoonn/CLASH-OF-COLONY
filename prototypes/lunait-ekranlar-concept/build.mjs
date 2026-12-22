// PROTOTYPE - NOT FOR PRODUCTION
// Demonun 3B kaynaklarını Lunait ekranlarıyla birleştirir: node build.mjs
import { readFileSync as rd, writeFileSync } from 'node:fs';
const D = new URL('../clash-of-colony/src/', import.meta.url), S = new URL('./src/', import.meta.url);
const d = f => rd(new URL(f, D), 'utf8').trim(), s = f => rd(new URL(f, S), 'utf8').trim(), b64 = f => rd(new URL(f, S)).toString('base64');
const parts = ['scene', 'kit', 'earth', 'space', 'models', 'land', 'colony', 'sound', 'flight', 'cine', 'ui', 'thumb', 'social', 'shop', 'main'];
const ar = [600, 800].map(w => `@font-face{font-family:"Baloo Bhaijaan 2";font-weight:${w};src:url(data:font/woff2;base64,${b64(`baloo-bhaijaan-2-arabic-${w}-normal.woff2`)}) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}`).join('');
writeFileSync(new URL('./index.html', import.meta.url), `<!DOCTYPE html>
<!-- PROTOTYPE - NOT FOR PRODUCTION -->
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lunait ekranları</title>
<style>${d('style.css')}</style><style>${d('vendor/fonts.css')}${ar}</style><style>${s('lunait.css')}</style></head>
<body>${d('body.html')}
<script>${d('vendor/three.r128.min.js')}</script><script>${d('logic.js')}</script><script>${d('economy.js')}</script>
<script>{
${parts.map(p => d(p + '.js')).join('\n\n')}

${['rockets.js', 'sets.js', 'planets.js', 'screens.js'].map(s).join('\n\n')}
}</script></body></html>
`);
