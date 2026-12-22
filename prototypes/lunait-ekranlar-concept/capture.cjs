// PROTOTYPE - NOT FOR PRODUCTION
// Ekranları PNG olarak çeker: node capture.cjs <klasör> [ölçek] [ekran,ekran]
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [out, scale = 2, ids] = process.argv.slice(2), b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: +scale });
  p.on('pageerror', e => { console.error('HATA', e.message); process.exitCode = 1; }); await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForFunction(() => window.show); await p.evaluate(() => document.fonts.load('20px "Russo One"'));
  for (const k of ids ? ids.split(',') : await p.evaluate(() => window.LUNAIT)) { await p.evaluate(k => show(k), k); await p.waitForTimeout(120); await p.screenshot({ path: `${out}/${k}.png` }); }
  await b.close();
})();
