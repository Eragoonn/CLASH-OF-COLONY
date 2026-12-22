# Lunait: Rocket Captain, oynanır demo

> PROTOTYPE - NOT FOR PRODUCTION

**Varsayım:** Onaylanan Lunait ekranları tek bir oyun döngüsünde birleşince (yükle, ateşle, iticiyi indir, gezegene in, kazan, yükselt) oyunun bitmiş hali anlaşılır ve oynaması keyifli olur.

**Durum:** Oynanıyor. Gerçek telefonda henüz denenmedi. Tasarımın sahibi Oyun 1 rehberi ve `../lunait-ekranlar-concept/`.

## Çalıştırma

- `node build.mjs`, sonra `index.html` dosyasını tarayıcıda aç. Ağ gerekmez.
- `node --test tests/*.test.js`: kurallar ve elle iniş (13 test).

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
- Otomatik oynamada her halkayı mükemmel basan ilk uçuş 8.720 km ile Mantar'a iner ve 395 coin kazandırır.
