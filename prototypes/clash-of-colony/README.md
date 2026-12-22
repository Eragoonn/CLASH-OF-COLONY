# CLASH OF COLONY demo v0.7

Eragon'un **Kademe Kaptanı v3** demosunun (`prototypes/kademe-kaptani-v3/`) üzerine kurulu, tek dosyalık oyun.
`index.html` internetsiz açılır. Eski sürümler git geçmişinde duruyor.

## Döngü

1. **Rota seç:** Ay (Lunait) ya da Mars (Marsiyum). Uçuş iki tarafta birebir aynıdır.
2. **İkmal getir:** Liman'dan kolonist ve malzeme taşı.
3. **Kur:** 8 bina, 5'er seviye, her seviye 3B olarak büyür. Komuta Merkezi diğer binaların tavanıdır.
4. **Maden sat:** koloniden Dünya'ya fırlat. 1 birim = 10 coin.
5. **Güçlen:** 5 güçlendirme, 3 roket, 3 itici. Daha ağır yük taşı, başa dön.

Yanında: haftada 3 isteğe bağlı yağma, ittifakla kurulan yörünge istasyonu, Ay-Mars haftası, mağaza ve 14 görev.

## Kurallar

- Varış için 8 km/s gerekir. **Zorluğu oyuncu yükle seçer:** ağır yük itişi düşürür (Rahat, Dengeli, Zorlu, Çılgın).
- Roket patlar ya da hız yetmezse yük ve yakıt gider. Satın alınan roket patlarsa stoktan düşer.
- İtici iki yönde de sağlam inmeli. Satın alınan itici 5 sefer dayanır, sonra yenilenir ya da satılır.
- Serçe roket ve Temel itici kalıcıdır. Coin bitse de Serçe uçar, oyuncu tıkanmaz.

## v0.7: boşalan halka

Halka dolu başlar ve saat 12'ye doğru siyaha boşalır. İyi, harika ve mükemmel dilimleri halkanın en sonundaki dar payı
(`C.WIN`, halkanın %8,5'i) bölüşür. Halkanın geri kalanında dokunmak kötüdür. Aynı halka geri dönüş, giriş, iniş ve
yağma dalışında da kullanılır. **Halka kaçırılırsa patlar:** yedi kademede roket, itici halkalarında itici patlar, yağmada
dron vurulur (0,08 sn tolerans, `C.GRACE`).

| Kademe | Ek hız | Coin | Sonraki kademede yalpalama | İtici yakıtı |
|---|---|---|---|---|
| Kötü | 0 | 0 | tam: itişin %40'ına kadarı kaybolur | 17,4 |
| İyi | 0,45 km/s | 6 | yarıya yakın | 18,6 |
| Harika | 0,8 km/s | 11 | az | 19,3 |
| Mükemmel | 1,2 km/s | 18 | yok | 20 |

İticinin üç halkası (geri dönüş, giriş, iniş) iniş yerini belirler. Her halka hedefi kaydırır (`C.MISS`), sapma toplanır.
Bütün halkalara aynı kademede basılan bir uçuş:

| Hep | İniş yeri (pist yarıçapı 28 m) | İniş coini | Uçuşun toplam coini |
|---|---|---|---|
| Kötü | pistin dışı, 56 m | 4 | 4 |
| İyi | pistin kenarı, 24 m | 25 | 120 |
| Harika | pistin içi, 14-15 m | 45-48 | 225-228 |
| Mükemmel | tam merkez, 3 m | 73 | 329 |

- Sayılar `logic.js` başındaki `WIN`, `SPLIT`, `KICK`, `COIN`, `SWAY`, `FUEL`, `MISS`, `LAND_COIN` tablolarında; seri çarpanı ayrıca eklenir.
- Hep aynı kademede basan rokette son hız: kötü 3,6, iyi 12,8, harika 17,0, mükemmel 20,7 km/s. Varış 8 km/s ister.
- Yağma halkası `economy.js` içinde `raidRing`.

## v0.6: şehir, yağma, ittifak, mağaza

- **İnşaat vardiyayla ilerler**, gerçek saatle değil: roket varınca 1, itici sağlam inince 1 vardiya biter.
- **Yağma:** 3 hedef kartı, seçilen koloni 3B görünür, casus dron, artan ganimet, geri çekilme. İlk dalıştan sonra sana da
  üç akın gelir (4 dakika, 14 saat, 40 saat). Kasadaki maden çalınamaz. Yağmalanan 8 saat bedava kalkan ve tek intikam alır.
  Katılmayana (Sessiz Sinyal) akın gelmez. Demoda hafta boyunca açıktır, tasarımdaki hafta sonu penceresi yoktur.
- **İttifak:** üyeler inşaata yardım eder, malzeme taşındıkça istasyon 5 seviye büyür, herkese üretim verir.
- **Mağaza:** elmas, kalkan (1, 3, 7 gün; bekleme 3, 7, 21 gün), 5 güçlendirici, 2 sandık, ek ekip, 3 boya, başlangıç paketi,
  Kaptan Kartı. Rastgele sandık yok. **Gerçek ödeme yok:** `ACT.payOk` ürünü doğrudan verir. Gerçek sürümde bunun yerine
  App Store / Google Play satın alması ve sunucuda fiş doğrulaması gelmeli; kayıt bugün tarayıcıda durduğu için değiştirilebilir.
- Koloni fiziksel malzemelerle yeniden modellendi (`kit.js`, `land.js`, `colony.js`). Mağaza resimleri oyunun kendi 3B
  modellerinden açılışta çekilir (`thumb.js`). Yavaş telefonda çözünürlük kendiliğinden düşer (`pace`).
- v0.5 kayıtları kayıpsız taşınır.

Denge botu (orta oyuncu, v0.7 halkasıyla): metropol 52. seferde. Bütün inşaatları elmasla bitiren bot metropole
48. seferde vardı: elmas beklemeyi kısaltır, oyunu atlatmaz.

## Derleme ve test

```
node build.mjs                 # src/ -> index.html
node --test tests/*.test.js    # ekonomi ve uçuş testleri
node tests/sim-balance.js      # denge gözlemi: varış oranları, ilerleme hızı
```

## Nerede ne var

| Dosya | İçerik |
|---|---|
| `src/economy.js` | Fiyatlar, yük, bina, yağma, görev sayıları (denge ayarı burada) |
| `src/logic.js` | Uçuş ve iniş fiziği (v3'ten) |
| `src/scene.js`, `kit.js`, `land.js`, `colony.js`, `earth.js`, `space.js`, `models.js`, `thumb.js` | 3B görünüm |
| `src/flight.js`, `cine.js`, `ui.js`, `main.js`, `sound.js` | Uçuş ekranı, sahneler, menüler, döngü, ses |
| `src/social.js`, `shop.js` | Yağma ve ittifak ekranları, mağaza |

Kayıt tarayıcıda `coc-koloni-v6` anahtarındadır. three.js r128 (MIT), Russo One ve Baloo 2 (OFL) dosyaya gömülüdür.
Ekran görüntüleri: `production/qa/evidence/clash-of-colony-v0.6-*.png` ve `clash-of-colony-v0.7-halka-*.png`.

## Onay bekleyen varsayımlar

Bütün fiyatlar ve seviyeler, bina listesi, yağma kuralları ve konuşan karakterler önerimdir. Mağaza fiyatları
örnektir. Demoda rakip kolonileri ve ittifak üyelerini yapay zeka yönetir; çok oyunculu yoktur.
