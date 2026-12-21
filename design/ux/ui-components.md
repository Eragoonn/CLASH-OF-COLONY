# UI Eleman Kütüphanesi (UI Components)

| Alan | Değer |
|---|---|
| Durum | Taslak v0.1 |
| Tarih | 2026-12-21 |
| Sahip ajan | ux-designer |
| Bağımlı dokümanlar | `design/art/art-bible.md` (hex, doku, ikon tarzı), `design/ux/screens.md`, `design/ux/hud.md`, `prototypes/kademe-kaptani-concept/index.html` |

> Bu doküman **etkileşim ve ölçü** tanımlar; görsel stil (doku, perçin, krater çerçeve, ikon
> çizimi) art-director'ındır. `{side}` = `moon` ya da `mars`.

## 1. Tokenlar

**Verilen tokenlar** (hex: art bible): `moon.bg`, `moon.panel`, `moon.surface`, `moon.secondary`,
`moon.accent`, `moon.text`, `mars.bg`, `mars.panel`, `mars.surface`, `mars.secondary`,
`mars.accent`, `mars.text`, `ring.perfect`, `ring.good`, `ring.late`, `coin`.

**Önerilen ek tokenlar** (adı burada, hex art bible'da):

| Token | Kullanım |
|---|---|
| `neutral.bg`, `neutral.panel`, `neutral.text` | Açılış ekranı, Liman kalkışı |
| `ring.track`, `ring.cursor` | Halka boş izi, dolan imleç |
| `state.success`, `state.danger` | Sefer sonu satırları, hata metni (ring renkleriyle aynı olabilir) |
| `{side}.onAccent` | Vurgu rengi üstündeki metin (Ay: `moon.bg`, Mars: `mars.bg` önerisi) |
| `{side}.line` | Panel kenar çizgisi |
| `scrim` | Diyalog/alt sayfa arkası karartma |
| `hud.shadow` | Sahne üstündeki HUD metni gölgesi |

**Kontrast notları (WCAG, verilen hex'lerle hesaplandı):**

| Çift | Oran | Karar |
|---|---|---|
| `moon.bg` metin / `moon.accent` zemin | ~10:1 | FIRLAT Ay: geçer |
| `mars.bg` metin / `mars.accent` zemin | ~5:1 | FIRLAT Mars: geçer |
| `mars.text` metin / `mars.accent` zemin | ~3,2:1 | Yalnızca ≥18sp kalın; FIRLAT'ta kullanma |
| `moon.text` / `moon.panel` | ~10:1 | Geçer |
| `mars.text` / `mars.panel` | ~7:1 | Geçer |
| `moon.secondary` / `moon.panel` | ~3,5:1 | Panel üstünde ikincil metin ≥14sp kalın olmalı ya da `moon.surface` kullan |

> Demoda Mars butonu `#FF7A3D` (palette yok). Öneri: Mars birincil butonu `mars.accent` olsun;
> art-director turuncu tonu tercih ederse `mars.surface` ile kontrast yeniden ölçülür.

## 2. Ortak Ölçüler

| Kural | Değer |
|---|---|
| En küçük dokunma hedefi | **48×48dp** (görsel küçük olabilir, dokunma alanı genişletilir) |
| Hedefler arası boşluk | ≥8dp |
| Izgara | 4dp; kenar boşluğu 12–16dp |
| Köşe yarıçapı | Küçük 10dp · Orta 14dp · Büyük 20dp · Hap 999 |
| Yazı tipleri | Sayılar Russo One, metin Baloo 2 (500/700/800) |
| En küçük metin | 12sp (demodaki 10,5–11sp etiketler büyütülür) |
| Basılı durum | 2dp aşağı + %98 ölçek + gölge kısalır, 80ms |
| Devre dışı | %60 parlaklık + gri ton + neden metni (yalnızca solukluk yetmez) |
| Odak (klavye/denetleyici) | 3dp `{side}.text` dış çizgi, 2dp boşluk |

> Demodaki `.btn.sm` yaklaşık 30dp yüksek: **48dp kuralını ihlal ediyor**, dokunma alanı genişletilmeli.

## 3. Butonlar

| Bileşen | Kullanım | Boyut | Köşe | Zemin / metin | Ay varyantı | Mars varyantı |
|---|---|---|---|---|---|---|
| `Btn.Primary` (FIRLAT) | Ekranın tek ana eylemi | Tam genişlik × 60dp, metin 21sp Russo One, 2px aralık | 14dp | `{side}.accent` / `{side}.onAccent` | Lunait ışıması | Kızıl, hafif toz dokusu |
| `Btn.Primary.M` | Diyalog onayı, KOLONİYE DÖN | Tam genişlik × 52dp, 16sp | 14dp | aynı | | |
| `Btn.Secondary` | İptal, TEKRAR FIRLAT, Seç | min 48dp yükseklik, 14sp | 14dp | şeffaf `{side}.panel`, kenar `{side}.line` / `{side}.text` | | |
| `Btn.Price` | Satın al / yenile / yükselt | min 48dp, coin ikonu + sayı | 10dp | `{side}.accent` / `{side}.onAccent` | | |
| `Btn.Danger` | Sat, Sıfırla | min 48dp | 10dp | şeffaf, kenar ve metin `state.danger` | | |
| `Btn.Icon` | ⚙, ⏸, Kapat ✕ | 48×48dp (görsel 36dp) | 10dp | `{side}.panel` / `{side}.text` | | |

| Durum | Görünüm |
|---|---|
| Normal | Alt gölge 4dp, üst iç parlaklık |
| Basılı | 2dp iner, gölge 2dp, kısa titreşim (10ms) |
| Devre dışı | Gri ton + altında neden ("40 coin eksik") |
| Yükleniyor | Metin yerine dönen ikon, genişlik sabit |

**FIRLAT kuralları:** her ekranda en fazla bir `Btn.Primary`; alt %20'de; çift dokunmayı önlemek
için basıldıktan sonra 600ms kilit.

## 4. Paneller ve Kartlar

| Bileşen | Kullanım | Ölçü | Köşe | Renk | Ay | Mars |
|---|---|---|---|---|---|---|
| `Card.Panel` | Koloni durumu, özet kutuları | iç boşluk 12dp | 16dp | `{side}.panel` %88 opak, kenar `{side}.line` | İnce kenar, krater dokulu çerçeve | Perçinli, tozlu kenar |
| `Card.Item` | Hangar satırı | min 64dp yükseklik; ikon 40dp | 12dp | iç zemin `{side}.panel` açık ton | | |
| `Card.Item.Selected` | Seçili roket/itici | + 2dp `{side}.accent` kenar + "SEÇİLİ" metni | 12dp | | | |
| `Card.Equip` | Sefer hazırlık roket/itici kartı | yarım genişlik, min 72dp | 12dp | `{side}.panel` | | |
| `Card.Route` | Rota seçimi | yarım ekran yüksekliği | 20dp | Ay: `moon.panel`→`moon.bg` gradyan; Mars: `mars.panel`→`mars.bg` | Sağ üstte Ay küresi | Sağ üstte Mars küresi |
| `Card.Summary` | Ödeme/yakıt/risk | satır 32dp | 10dp | `{side}.bg` %70 | | |
| `Row` / `Row.Total` | Sefer sonu satırı | 40dp / 48dp | 10dp | değer `state.success` + ✓ ya da `state.danger` + ✕ | | |
| `Card.Locked` | Kilitli model / Kervansaray | `Card.Item` + kilit ikonu + "Rütbe 12" | 12dp | %50 doygunluk | | |

## 5. Rozet (Badge)

| Bileşen | Ölçü | Renk | Durumlar |
|---|---|---|---|
| `Badge.Rank` | Amblem 40dp (köşe 11dp) + rütbe adı 12sp + taraf adı 14sp + XP çubuğu 96×6dp | amblem `{side}.accent`→koyu gradyan; metin `{side}.text`/`{side}.secondary` | Normal; rütbe atladı (1 sn parlama + konfeti); fırlatmada sönük %70 |
| `Badge.Tag` | Yükseklik 20dp, 12sp kalın | TEMEL: `{side}.surface`; KİLİTLİ: `{side}.secondary`; YENİ: `coin` | Statik |

Ay amblemi: hilal + yıldız biçimi; Mars amblemi: kanyon + iki küçük ay (çizim art-director'ın).
Amblem şekli tarafı renk olmadan da ayırt ettirir.

## 6. Sayaçlar (Counters)

| Bileşen | Ölçü | Renk | Davranış |
|---|---|---|---|
| `Counter.Coin` | Hap 36dp; ikon 18dp; sayı 16sp Russo One | ikon `coin`, sayı `{side}.text` | Artışta 0,4 sn sayarak yükselir + ikon zıplar; azalışta kısa `state.danger` yanıp sönme |
| `Counter.Ore` | Aynı; maden ikonu + sayı + ad ("Lunait") | ikon `{side}.accent` | Toplamada ikonlar kuyudan sayaca uçar |
| `Counter.Big` (irtifa) | 50sp | `{side}.text` + `hud.shadow` | Bkz. `hud.md` |
| `Chip.Timer` | 32dp yükseklik, 12sp | `{side}.panel` | Kervansaray geri sayımı; son 1 saatte `{side}.accent` nabız |

Binlik ayraç yerel ayara göre (`1.240` / `1,240`); 100.000 üstü kısaltma (`124B` / `124K`).

## 7. İlerleme Çubukları (Progress Bars)

| Bileşen | Ölçü | Dolgu tokenı | Not |
|---|---|---|---|
| `Bar.XP` | 96×6dp, köşe 4dp | `{side}.accent` | Rozet içinde |
| `Bar.Colony` | Tam genişlik × 8dp | `{side}.accent` | Yanında "40/120 malzeme" metni |
| `Bar.Well` | Esnek × 8dp | `{side}.accent` + ışıma | Dolunca TOPLA nabız atar |
| `Bar.Pips` (itici ömrü) | 5 × (12×6dp), 3dp aralık | dolu: `{side}.accent`, kullanılmış: `{side}.secondary` %30 | Yanında "3/5" metni de yazılır (renk dışı ipucu). Temel itici: "Ömür sınırsız" |
| `Bar.Countdown` | Tam genişlik × 6dp | `{side}.accent` | Kervansaray |

## 8. Sekmeler (Tabs)

| Bileşen | Kullanım | Ölçü | Renk | Durumlar |
|---|---|---|---|---|
| `Tabs.Segment` | Maden Gönder / Malzeme Getir; Açık / Sessiz sinyal | 2–3 eşit dilim, 48dp yükseklik, 2 satır (başlık 14sp + alt 12sp) | kap `{side}.bg` %60; seçili `{side}.accent` + `{side}.onAccent` | seçili / normal / devre dışı (kilit ikonu) |
| `Tabs.Top` | Hangar: Roketler / İticiler / Yükselt; Sıralama | 48dp, metin 14sp | seçili: altta 3dp `{side}.accent` çizgi + kalın | aynı |

Kaydırma ile sekme değiştirme açık; sekme sayısı en fazla 4.

## 9. Diyalog / Onay (Dialog)

| Özellik | Değer |
|---|---|
| Biçim | Ortalanmış kart, genişlik ekran −32dp, köşe 20dp, arka `scrim` |
| İçerik | Başlık (18sp) · gövde (14sp, en fazla 3 satır) · etki satırı · 2 buton |
| Buton yerleşimi | Alt alta: onay üstte (`Btn.Primary.M`), iptal altta (`Btn.Secondary`). Yıkıcı eylemde onay `Btn.Danger` |
| Kapatma | Dışarı dokunma / geri tuşu = iptal |
| Açılış | 150ms ölçek + saydamlık; titreşim yok |

**Örnekler:**

| Diyalog | Başlık | Etki satırı | Onay / İptal |
|---|---|---|---|
| Roket satın al | "Atmaca satın alınsın mı?" | "🪙 1.240 → 640 · 5 kademe · 20 kargo" | `SATIN AL 🪙600` / `VAZGEÇ` |
| İtici sat | "İtici #3 satılsın mı?" | "+50 coin · Bu işlem geri alınamaz" | `SAT +50` (Danger) / `VAZGEÇ` |
| Yükseltme | "Motor Sv 2?" | "Yeşil dilim genişler · 🪙600" | `YÜKSELT` / `VAZGEÇ` |
| Rota seç | "Selen Birliği'ne katıl?" | "Bu seçim değiştirilemez" | `KATIL` / `GERİ` |
| Seferden çek | "Seferden çekil?" | "Yakıt ücreti geri gelmez" | `ÇEKİL` (Danger) / `DEVAM ET` |

Fiyatlar demo değeri, **öneri**.

## 10. Alt Sayfa (Bottom Sheet)

Seçici listeler ve Ayarlar için: tam genişlik, en fazla ekranın %86'sı, üst köşeler 20dp, tutma
çubuğu 36×4dp, sağ üstte `Btn.Icon` ✕. Aşağı kaydırma kapatır.

## 11. Toast ve PUSULA Balonu

| Bileşen | Kullanım | Ölçü / konum | Renk | Süre |
|---|---|---|---|---|
| `Toast` | İşlem onayı ("Yeni itici hazır", "+18 Lunait toplandı") | Üst %18, en fazla %88 genişlik, köşe 12dp, 14sp | `scrim` zemin + `{side}.line` kenar | 1,9 sn; dokununca kapanır; üst üste gelirse sıraya girer |
| `Toast.Error` | Engellenen eylem | Aynı + sol ✕ ikonu | kenar `state.danger` | 2,5 sn |
| `Toast.Pusula` | PUSULA yorumu, ipucu | Sağa yaslı balon, en fazla %72 genişlik, köşe 14/14/4/14dp; solda 26dp PUSULA gözü; üstte "PUSULA" 12sp | `{side}.panel`, başlık `{side}.accent` | Koloni merkezinde kalıcı; dokununca sonraki söz; en fazla 120 karakter |

Fırlatma ekranında hiçbir toast görünmez (bkz. `hud.md`). Kritik hata asla yalnızca toast'ta kalmaz;
butonun altında da neden yazar.

## 12. Sayfa Altı Menü (Nav.Bottom)

```
┌────────┬────────┬──────────┬────────┬────────┐
│  🏠    │  🛠    │  ╭────╮  │  🛰    │  🏆    │
│ Koloni │ Hangar │  │ 🚀 │  │ Kerv.  │ Sıra   │
│        │   •    │  FIRLAT  │  🔒    │        │
└────────┴────────┴──────────┴────────┴────────┘
```

| Özellik | Değer |
|---|---|
| Yükseklik | 64dp + güvenli alt pay |
| Sekme | Eşit genişlik, ikon 24dp + etiket 12sp; etiket her zaman görünür |
| FIRLAT sekmesi | 64dp daire, 12dp yukarı taşar, `{side}.accent` zemin |
| Seçili | İkon ve etiket `{side}.accent`, üstte 3dp çizgi |
| Bildirim noktası | 8dp `coin` nokta (ör. ömrü dolan itici, kuyu dolu) + erişilebilirlik etiketi |
| Kilitli | 🔒 + %50 soluk; dokununca "Rütbe 8'de açılır" toast |
| Ay / Mars | Ay: ince kenar, soğuk ışıma · Mars: perçinli şerit, toz parçacıkları (art-director) |

## 13. Erişilebilirlik Kontrol Listesi (her bileşen)

- [ ] Dokunma hedefi ≥48dp, aralık ≥8dp
- [ ] Durum yalnızca renkle değil, metin/ikonla da belli (✓ ✕ 🔒 SEÇİLİ)
- [ ] Metin boyutu %140'ta kesilmez (satırlar sarılır, butonlar yükselir)
- [ ] Ekran okuyucu etiketi (ör. "Coin, 1.240"; "İtici 3, 5 kullanımın 3'ü kaldı")
- [ ] Klavye/denetleyici odak sırası yukarıdan aşağı, soldan sağa
- [ ] Yerelleştirme: buton metni %40 uzamaya dayanıklı

## 14. Açık Sorular

1. Mars birincil butonu `mars.accent` (kırmızı) mı, demodaki turuncu mu? Turuncu seçilirse yeni token gerekir.
2. Sayfa altı menüde 5 sekme kalsın mı; Kervansaray rütbe 8'den önce tamamen gizlensin mi, kilitli mi görünsün?
3. Yenileme (itici) onay diyaloğu istesin mi?
4. `state.success` / `state.danger` ring renkleriyle aynı mı olsun, ayrı ton mu?
5. Satın alma kutlaması ne kadar büyük olsun (toast mı, tam ekran "yeni roket" sahnesi mi)?
