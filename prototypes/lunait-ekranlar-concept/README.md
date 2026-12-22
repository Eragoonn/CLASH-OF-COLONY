# Lunait: Rocket Captain ekran konsepti

**PROTOTYPE - NOT FOR PRODUCTION**

- **Sınanan varsayım:** Lunait'in bitmiş hali, demonun 3B temasıyla baştan sona görülebilir ve kararlar kod yazılmadan önce bu ekranlarda denetlenebilir.
- **Durum:** Eragon'un incelemesinde (22 Aralık 2026). Oynanmaz; 38 sabit ekran ve bir iniş animasyonudur.
- **Kararların yeri:** [Oyun 1 rehberi](https://claude.ai/artifact/UAqviB2KUTvx3ywWesTUN5). Sayılar burada ve orada farklıysa rehber geçerlidir.
- **Ekran sayfası:** [Lunait oyun ekranları](https://claude.ai/artifact/LapAVN5nhRYCFvBvZMSHur)

## Çalıştırma

- `node build.mjs`: `../clash-of-colony/src` ile `src/` dosyalarını `index.html` içinde birleştirir. Tarayıcı konsolunda `show('hangar')` bir ekranı, `LUNAIT` bütün ekran adlarını verir, `landAnim(0..1)` iniş animasyonunun bir anını çizer.
- `node capture.cjs <klasör>`: ekranları PNG olarak çeker (Playwright gerekir).
- `node denge.cjs orta`: yük, gezegen ve roket fiyatlarının ilerleme hesabı.

## Bulgular

- Altı roket aynı yedi kademeli iskeletten türer, bu yüzden yeni roket eklemek yalnız yeni burun, kanat ve boya ister.
- On gezegen tek küre üreticisinden çıkar; her biri yalnız arazi, renk ve eşya kuralıyla ayrılır.
- Orta oyuncu Ay'a 169. uçuşta iner ve her şeyi 184 uçuşta alır. Acemi oyuncu bu sayılarla Ay'a ulaşamaz; ayarlanması gerekir.
- Banner uçuş ekranında yoktur: AdMob, sürekli dokunulan oyun ekranında banner önermiyor.
- Gerçek telefonda denenmedi.

Yazı tipi: Baloo Bhaijaan 2 (OFL, `src/OFL-baloo-bhaijaan-2.txt`). Öteki yazı tipleri ve three.js demodan gelir.
