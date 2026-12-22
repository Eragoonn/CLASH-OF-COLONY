# Lunait: Rocket Captain, oynanır demo

> PROTOTYPE - NOT FOR PRODUCTION

**Varsayım:** Onaylanan Lunait ekranları tek bir oyun döngüsünde birleşince (yükle, ateşle, iticiyi indir, gezegene in, kazan, yükselt) oyunun bitmiş hali anlaşılır ve oynaması keyifli olur.

**Durum:** Oynanıyor. Gerçek telefonda henüz denenmedi. Tasarımın sahibi Oyun 1 rehberi ve `../lunait-ekranlar-concept/`.

## Çalıştırma

- `node build.mjs`, sonra `index.html` dosyasını tarayıcıda aç. Ağ gerekmez.
- `node denge.cjs [acemi|orta|iyi]`: ilerleme dengesi, botla ölçüm.
- `node --test tests/*.test.js`: kurallar ve elle iniş (16 test).

## İçindekiler

| Dosya | İşi |
|---|---|
| `src/rules.js` | Bütün sayılar ve para kuralları: gezegen eşikleri, ödemeler, roketler, yükseltmeler, ödüller |
| `src/manual.cjs` | `clash-of-colony` uçuş mantığına derleme sırasında elle iniş ekler, kaynağı değiştirmez |
| `src/core.js`, `src/stage.js` | Kayıt, ekrana sığdırma, 3B sahneler |
| `src/screens.js` | Menüler ve pencereler |
| `src/game.js` | Uçuş, eğitim, elle iniş, gezegene iniş, duraklatma, açılış |
| `src/lang.js` | Türkçe, İngilizce, Arapça |

3B modeller ve uçuş `../clash-of-colony/src/`, roketler ve gezegenler `../lunait-ekranlar-concept/src/` içinden derlemeye katılır.

## Gerçek olmayanlar

Giriş, hesap bağlama, reklam, ödeme, bildirim ve öteki oyuncular örnektir; hiçbir yere veri gitmez. Kayıt yalnız tarayıcıda durur. İngilizce ve Arapça metinleri anadili konuşan biri okumadı.

## Bulgular

- Onaylanan görsellerle yan yana karşılaştırıldı; menüler aynı yerleşimde. Bilinçli farklar: sıralama ve mağazada "örnektir" notu, ayarlarda "Demo araçları" satırı, rakamların oyuncunun kendi kaydından gelmesi.
- Eragon'un 22 Aralık isteği: yükseltmeler her rokette ayrı tutulur. Roketler 3, 3, 4, 4, 5, 5 kademeyle gelir (Serçe'den Anka'ya), her biri 7'ye kadar büyür. Kademe roketi uzatır ve yükseltir; motor yalnız ilk ayrılan iticiyi güçlendirir (seviye başına %20). Sayılar `src/rules.js` içindedir, onaylanmadı.
- İyi bir uçuşun yüksekliği (km), ilk hali ve bütün yükseltmelerle: Serçe 1.960 / 9.580, Atmaca 2.250 / 11.020, Kartal 4.030 / 12.450, Albatros 4.650 / 14.370, Kondor 7.360 / 16.290, Anka 9.530 / 21.080.
- Bot ölçümü: orta oyuncu Ay'a 229. uçuşta, her uçuşta reklamla 2 kat alırsa 114. uçuşta iner. Acemi bot 600 uçuşta Ay'a inemedi. İyi bot da inemedi: yalnız coini artıran şeyi seçtiği için tam gelişmiş Kondor'da kaldı. Orta bot Atmaca, Albatros ve Kondor'u hiç almadı; roket fiyatları ayarlanmalı.
