// PROTOTYPE - NOT FOR PRODUCTION
// Clash of Colony v0.7'nin değişmeyen 3B kaynakları + Marsium'un kendi dosyaları tek index.html olur: node build.mjs
import { readFileSync as rd, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const at = p => new URL(p, import.meta.url), D = '../clash-of-colony/src/', E = '../lunait-ekranlar-concept/src/', r = p => rd(at(p), 'utf8').trim();
const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('bulunamadı: ' + a); return s.replace(a, () => b); };
const manual = createRequire(import.meta.url)('../lunait-demo/src/manual.cjs');   // elle iniş evresi ve yalnız ilk iticiyi güçlendiren motor çarpanı
const OWN = ['flight', 'cine', 'ui', 'shop', 'main'];
const parts = ['scene', 'kit', 'earth', 'space', 'models', 'land', 'colony', 'sound', 'flight', 'cine', 'ui', 'thumb', 'social', 'shop'].map(p => r(OWN.includes(p) ? `src/${p}.js` : `${D}${p}.js`));
const rockets = once(once(r(E + 'rockets.js'), "ltext(x, 'LUNAIT'", "ltext(x, 'MARSIUM'"), 'H * .37, Math.min(2.6 * u, H * .17)', 'H * .31, Math.min(2.6 * u, H * .105)');
const html = `<!DOCTYPE html>
<!-- PROTOTYPE - NOT FOR PRODUCTION -->
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Marsium: Moon vs Mars demo</title>
<meta name="claude:search" content="Marsium: Moon vs Mars, dikey ve yatay oynanabilen 3B roket ve koloni oyunu demosu. Ay ya da Mars seçilir; Liman'dan kolonist ve malzeme taşınır, binalar kurulur, maden Dünya'ya satılır. Kalkışta boşalan halkanın sonunda dokunulur, itici halkayla ya da elle piste indirilir. Yükseltmeler her rokette ayrıdır, Kademe yükseltmesi roketi uzatır. Yağma, kalkan, ittifak istasyonu, örnek reklam ve deneme ödemeli mağaza vardır.">
<style>
${r(D + 'style.css')}
</style>
<style>
${r(D + 'vendor/fonts.css')}
</style>
<style>
${r('src/marsium.css')}
</style>
</head>
<body>
${r('src/body.html')}
<script>${r(D + 'vendor/three.r128.min.js')}
</script>
<script>
${manual(r(D + 'logic.js'))}
</script>
<script>
${r('src/economy.js')}
</script>
<script>
{
${[...parts, rockets, r('src/rocket.js'), r('src/orient.js'), r('src/main.js')].join('\n\n')}
}
</script>
</body>
</html>
`;
writeFileSync(at('index.html'), html); console.log('index.html', Math.round(html.length / 1024) + ' KB');
