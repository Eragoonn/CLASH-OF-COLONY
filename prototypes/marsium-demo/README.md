# Marsium: Moon vs Mars, oynanır demo (dikey ve yatay)

> PROTOTYPE - NOT FOR PRODUCTION

**Varsayım:** Lunait için alınan kararlar (rokete özel yükseltme, Kademe, teslimat ödemesi, elle iniş, reklam, sen yokken kazanç) Marsium'un koloni ve yağma döngüsüne eklenince oyun daha anlaşılır olur ve hem dikey hem yatay rahat oynanır.

**Durum:** Oynanıyor. Gerçek telefonda henüz denenmedi. Yön kararı (dikey ya da yatay) Eragon'da. Tasarımın sahibi Oyun 2 rehberi.

## Çalıştırma

- `node build.mjs`, sonra `index.html` dosyasını tarayıcıda aç. Ağ gerekmez.
- `node --test tests/*.test.js`: kurallar, uçuş ve elle iniş (60 test).
- `node tests/sim-balance.js`: ilerleme dengesi, botla ölçüm.

## İçindekiler

| Dosya | İşi |
|---|---|
| `src/economy.js` | Bütün sayılar ve kurallar: roketler, yükseltmeler, ödemeler, reklam, dönüş kazancı, yağma, mağaza |
| `src/orient.js` | Dikey ve yatay ölçü, 90 derece döndürme, dokunuş çevirisi, 3 saniyelik geri sayım |
| `src/marsium.css` | Yatay yerleşim ve yeni parçalar |
| `src/rocket.js` | Marsium roketlerinin boyası, kademeyle büyüyen boy, hangar vitrini, mağaza resimleri |
| `src/flight.js`, `src/cine.js` | Uçuş, elle iniş, varış ve yağma sahneleri |
| `src/ui.js`, `src/shop.js`, `src/main.js` | Ekranlar, mağaza, örnek reklam, dönüş ekranı, kayıt ve döngü |

Değişmeyen 3B sahneler, sesler ve uçuş mantığı `../clash-of-colony/src/`, gövde kalıpları `../lunait-ekranlar-concept/src/rockets.js`, elle iniş eki `../lunait-demo/src/manual.cjs` içinden derlemeye katılır. O klasörler değiştirilmedi.

## Gerçek olmayanlar

Reklam, ödeme, ittifak üyeleri ve rakip koloniler örnektir; hiçbir yere veri gitmez. Kayıt yalnız tarayıcıda durur. Yardım sayfasının sonunda "Demo araçları" vardır: 8 saat sonra dön, coin, elmas, koloniyi büyüt.

## Bulgular

- İki yön de Chromium'da 390x844 ve 844x390 ölçüsünde baştan sona gezildi. Dik tutulan telefonda yatay seçilirse oyun 90 derece döner; dokunma, sayfa kaydırma ve kaydırıcılar bu durumda da denendi. Kanıt: `production/qa/evidence/marsium-demo-dikey.jpg` ve `marsium-demo-yatay.jpg`.
- Yatayda koloni ve yağma sahnesi daha geniş görünür ve sayfa açıkken sahne görünür kalır. Uzun metinli sayfalar (yardım, mağaza) yatayda daha çok kaydırma ister.
- Bot ölçümü, metropole varış: acemi 73, orta 50, iyi 55. sefer. Sefer başına net coin sırayla 128, 348, 315. Varış oranı %86, %96, %93. Botlar Kartal'ı metropolden önce almadı.
- Onaylanmamış sayılar: başlangıç kademesi 3/4/5, motor seviye başına %20, teslimat ödemesi masrafın 1,2 katı, elle inişte iniş coini 2 kat, kolonist başına saatte 1 coin, coin reklamı günde 5, banner 3. seferden sonra, reklamsız paket ve coin paketlerinin fiyatları.
