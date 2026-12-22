// Kaynakları tek bir index.html dosyasında birleştirir: node build.mjs
import { readFileSync as rd, writeFileSync } from 'node:fs';
const S = new URL('./src/', import.meta.url), r = f => rd(new URL(f, S), 'utf8').trim();
const parts = ['scene', 'kit', 'earth', 'space', 'models', 'land', 'colony', 'sound', 'flight', 'cine', 'ui', 'thumb', 'social', 'shop', 'main'];
const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Clash of Colony</title>
<meta name="claude:search" content="Clash of Colony, dikey telefon formatında 3B roket ve koloni oyunu demosu. Ay ya da Mars seçilir; Liman'dan kolonist ve malzeme getirilir, binalar kurulup yükseltilir, maden Dünya'ya satılır. Kalkışta boşalan halkanın sonuna en yakın anda dokunulur, ayrılan itici piste geri indirilir. Rakip kolonilere dron yağması, kalkan, ittifakla kurulan yörünge istasyonu, Ay-Mars haftası ve deneme ödemeli bir mağaza vardır.">
<style>
${r('style.css')}
</style>
<style>
${r('vendor/fonts.css')}
</style>
</head>
<body>
${r('body.html')}
<script>${r('vendor/three.r128.min.js')}
</script>
<script>
${r('logic.js')}
</script>
<script>
${r('economy.js')}
</script>
<script>
{
${parts.map(p => r(p + '.js')).join('\n\n')}
}
</script>
</body>
</html>
`;
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('index.html', Math.round(html.length / 1024) + ' KB');
