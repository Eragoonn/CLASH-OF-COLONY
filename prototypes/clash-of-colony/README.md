# CLASH OF COLONY demo v0.5.1

Eragon'un **Kademe Kaptanı v3** demosunun (`prototypes/kademe-kaptani-v3/`) üzerine kurulu, tek dosyalık oyun.
`index.html` internetsiz açılır. v0.4 git geçmişinde duruyor.

## Döngü

1. **Rota seç:** Ay (Lunait) ya da Mars (Marsiyum). Uçuş iki tarafta birebir aynıdır.
2. **İkmal getir:** Liman'dan kolonist ve malzeme taşı.
3. **Kur:** kubbe, maden kuyusu, depo, sera, kalkan (5'er seviye, 3B olarak büyür).
4. **Maden sat:** koloniden Dünya'ya fırlat. 1 birim = 10 coin.
5. **Güçlen:** 5 güçlendirme, 3 roket, 3 itici. Daha ağır yük taşı, başa dön.

Haftada bir isteğe bağlı yağma (Kervansaray) ve hikayeyi sırayla açan 9 görev var.

## Kurallar

- Varış için 8 km/s gerekir. **Zorluğu oyuncu yükle seçer:** ağır yük itişi düşürür (Rahat, Dengeli, Zorlu, Çılgın).
- Roket patlar ya da hız yetmezse yük ve yakıt gider. Satın alınan roket patlarsa stoktan düşer.
- İtici iki yönde de sağlam inmeli. Satın alınan itici 5 sefer dayanır, sonra yenilenir ya da satılır.
- Serçe roket ve Temel itici kalıcıdır. Coin bitse de Serçe uçar, oyuncu tıkanmaz.

## v0.5.1 (Eragon'un ilk geri bildirimi)

- Ayrılan kademe artık görünür: cıvata patlaması, gaz iticileri, üst motorun alevi, takla ve düşüş, duman izi. Kamera
  kademeyi kısa süre izler. Eskiden ayrılan parça görünmez kopyalanıyordu, bu yüzden aniden yok oluyordu.
  Ayarlar `src/models.js` içinde `SEP`.
- Kapsül yeniden modellendi: servis bölümü, camlı kabin, kavisli burun. Üç roketin başlığı farklı (`RLOOK.*.cap`).
- Kademe araları koyu etekle kapandı, itici iniş ekranında da aynı kuyruk kanatlarını taşıyor.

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
| `src/scene.js`, `earth.js`, `space.js`, `models.js`, `colony.js` | 3B görünüm |
| `src/flight.js`, `cine.js`, `ui.js`, `main.js`, `sound.js` | Uçuş ekranı, sahneler, menüler, döngü, ses |

Kayıt tarayıcıda `coc-koloni-v5` anahtarındadır. three.js r128 (MIT), Russo One ve Baloo 2 (OFL) dosyaya gömülüdür.
Ekran görüntüleri: `production/qa/evidence/clash-of-colony-v0.5-*.png`.

## Onay bekleyen varsayımlar

Bütün fiyatlar ve seviyeler, bina listesi, yağma kuralları ve konuşan karakterler önerimdir. Demoda rakip koloniyi yapay
zeka yönetir; çok oyunculu yoktur.
