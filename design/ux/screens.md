# Ekranlar ve Akış (Screen Flow)

| Alan | Değer |
|---|---|
| Durum | Taslak v0.1 |
| Tarih | 2026-12-21 |
| Sahip ajan | ux-designer |
| Bağımlı dokümanlar | `design/ux/hud.md`, `design/ux/ui-components.md`, `design/art/art-bible.md`, `design/narrative/hikaye-taslagi-v0.1.md`, `design/gdd/economy.md`, `design/gdd/progression.md`, `prototypes/kademe-kaptani-concept/index.html` |

> Sayılar ortak iskeletten (`production/design-brief-shared.md`); demo değerleri **öneri**.
> Bileşen adları (`Btn.Primary`, `Card.Item` …) `ui-components.md`'de tanımlı.

## 1. Ekran Listesi

| # | Ekran | Demoda | Tür | Palet |
|---|---|---|---|---|
| S1 | Açılış | `sTitle` | Tam ekran | Nötr (iki taraf logosu) |
| S2 | Rota seçimi | `sRoute` | Tam ekran, tek sefer | Kart başına Ay / Mars |
| S3 | Koloni merkezi | `sHub` (üst + maden) | Ana sekme | `{side}` |
| S4 | Hangar | `mHangar` (alt sayfa) | Ana sekme | `{side}` |
| S5 | Sefer hazırlık | `sHub` alt paneli | Ana sekme (orta) | `{side}` |
| S6 | Fırlatma | `sLaunch` | Tam ekran | Nötr → `{side}` (bkz. `hud.md`) |
| S7 | Sefer sonu | `sResult` | Tam ekran kaplama | `{side}` |
| S8 | Kervansaray / yağma | yalnızca sinyal düğmesi | Ana sekme | `{side}` + rakip vurgusu |
| S9 | Sıralama | yok | Ana sekme | `{side}` |
| S10 | Ayarlar | `mSet` | Alt sayfa | `{side}` |

## 2. Akış Diyagramı

```
 [S1 Açılış] ──BAŞLA──┬─(kayıt yok)──▶ [S2 Rota seçimi] ──SEÇ──▶ Onay ──▶ [Eğitim fırlatması*]
                      │                                                         │
                      └─(kayıt var)─────────────────────────────────────────────┤
                                                                                ▼
   ┌──────────────────── Sayfa altı menü (her ana sekmede görünür) ──────────────────────┐
   │  [S3 Koloni]   [S4 Hangar]   ( S5 FIRLAT )   [S8 Kervansaray]   [S9 Sıralama]     │
   └──────┬──────────────┬───────────────┬────────────────┬───────────────────────────────┘
          │ ⚙            │ satın al/sat  │ FIRLAT          │ (rütbe < 8: kilitli)
          ▼              ▼ = Diyalog      ▼                 ▼
     [S10 Ayarlar]   [Onay diyaloğu]  [S6 Fırlatma] ──⏸──▶ [Duraklat] ──DEVAM──┐
                                          │ ◀──────────────────────────────────┘
                                          ▼
                                     [S7 Sefer sonu]
                                     ├─ KOLONİYE DÖN ──▶ S3
                                     ├─ TEKRAR FIRLAT ─▶ S6 (aynı ayar, yakıt yeniden ödenir)
                                     ├─ HANGAR'A GİT ──▶ S4 (itici ömrü doldu / roket kalmadı)
                                     └─ PAYLAŞ ───────▶ sistem paylaşım menüsü
```

`*` Eğitim fırlatması: hikayenin "İlk Kalkış" bölümü; temel roket + temel itici, kayıp yok.
**Önerilen varsayım, onay bekliyor.** (Demo doğrudan koloni merkezine gider.)

**Menü kuralı:** FIRLAT ortada, yükseltilmiş, başparmağın doğal yay alanında. Sekmeler arası
geçiş durumu korur (Hangar'da kaydırma konumu, Sefer hazırlık seçimleri).

## 3. Ekranlar

### S1 — Açılış
- **Amaç:** Oyunu tanıtmak, tek dokunuşla içeri almak.
- **Düzen:**
```
┌─────────────────┐
│                 │
│     CLASH       │  logo (Ay rengi)
│      OF         │
│    COLONY       │  logo (Mars rengi)
│  slogan 1 satır │
│                 │
│   [ BAŞLA ]     │  Btn.Primary (nötr)
│  sürüm · dil 🌐 │
└─────────────────┘
```
- **Eylemler:** BAŞLA → S2 (kayıt yok) / S3 (kayıt var). Dil seçimi ilk açılışta.
- **Boş/hata:** Kayıt bozuk → "Kaydın okunamadı. Bulut kaydından yükle / Yeni başla" diyaloğu.

### S2 — Rota seçimi
- **Amaç:** Kalıcı taraf seçimi; yanlış seçimi önlemek.
- **Düzen:**
```
┌─────────────────┐
│ Rotanı seç,     │
│ Kaptan          │
│ Bu seçim kalıcı │
│┌───────────────┐│
││ AY      (●)   ││ Card.Route (moon)
││Selen Birliği  ││  2 satır açıklama
││💎 Lunait·10🪙  ││
││        SEÇ ›  ││
│└───────────────┘│
│┌───────────────┐│
││ MARS    (●)   ││ Card.Route (mars)
││Kızıl Öncüler  ││
││💎Marsiyum·10🪙 ││
││        SEÇ ›  ││
│└───────────────┘│
└─────────────────┘
```
- **Eylemler:** Karta dokun → **Onay diyaloğu** ("Selen Birliği'ne katılıyorsun. Bu seçim
  değiştirilemez." · KATIL / GERİ). Demoda onay yok; kalıcı karar olduğu için eklenmeli.
- **Not:** Fırlatma iki tarafta birebir aynı; kartta "zorluk" gibi bir fark ima edilmez.

### S3 — Koloni merkezi
- **Amaç:** Koloninin durumunu görmek, maden toplamak, PUSULA'yı dinlemek.
- **Düzen:**
```
┌─────────────────┐
│[Rozet]   🪙 ⚙   │ üst şerit (her sekmede aynı)
│ XP▬▬▬    💎     │
│      ┌────────┐ │
│      │PUSULA  │ │ Toast.Pusula (balon)
│      └────────┘ │
│  (koloni sahnesi│ çizim alanı; binalara dokun →
│   binalar)      │ bilgi kartı
│ 🛰 Kervansaray  │ Chip.Timer: "2g 4s · AÇIK"
│┌───────────────┐│
││Selen Üssü Sv1 ││ Card.Panel: seviye, kolonist,
││▬▬▬▬ 40/120    ││ malzeme ilerlemesi
││⛏ ▬▬▬ 18/30 [TOPLA]│ maden kuyusu
│└───────────────┘│
│ Koloni Hangar (FIRLAT) Kerv Sıra │ Nav.Bottom
└─────────────────┘
```
- **Eylemler:** TOPLA (kuyu → depo, toast "+18 Lunait toplandı"); bina kartı; ⚙ → S10;
  Kervansaray çipi → S8.
- **Boş/hata:** Kuyu boş → TOPLA devre dışı + "Dolmasına 4 dk". Depo dolu → TOPLA yerine
  "Depo dolu · Maden gönder" kısayolu (S5'e Koloni→Dünya ön seçili).

### S4 — Hangar
- **Amaç:** Roket/itici satın almak, seçmek, yükseltmek; iticiyi yenilemek ya da satmak.
- **Düzen:**
```
┌─────────────────┐
│ Hangar     🪙1.240│
│[Roketler][İticiler][Yükselt]│ Tabs
│┌───────────────┐│
││🚀 Serçe·Temel ││ Card.Item: sınıf, kademe,
││4 kad·15 kargo ││ kargo, yakıt; rozet TEMEL
││       SEÇİLİ  ││
│└───────────────┘│
││🚀 Atmaca      ││
││5 kad·…  [Seç] ││
│ ── SATIN AL ── │
││🛒 Kartal 🔒R12 ││ kilit: rütbe 12
││🛒 Atmaca [🪙600]││ Btn.Price
└─────────────────┘
```
| Sekme | Satır | Eylemler |
|---|---|---|
| Roketler | Sahip olunanlar + mağaza | Seç; SATIN AL → onay diyaloğu |
| İticiler | Temel (ömür sınırsız) + 5 kullanımlık iticiler (Bar.Pips ●●●○○) | Seç; Yeni itici (onay); ömrü dolana **Yenile 120** / **Sat +50** |
| Yükselt | Motor, Yakıt tankı, Isı kalkanı, İniş bacakları, Kargo bölmesi (**öneri**) | YÜKSELT → onay; Sv 3/3'te MAKS |

- **Onay gerektirenler:** roket satın alma, itici satın alma, itici satma (geri alınamaz), yükseltme.
  Yenileme onaysız + toast (geri dönüşü zararsız). **Önerilen varsayım, onay bekliyor.**
- **Boş/hata:** Coin yetmez → fiyat butonu devre dışı + eksik miktar ("120 coin eksik").
  Tek roket (temel) → "Temel roketin hiç kaybolmaz" bilgi satırı. Kilitli model → kilit + açılış rütbesi.

### S5 — Sefer hazırlık
- **Amaç:** Yön, roket, itici ve yükü seçip riski görerek fırlatmak.
- **Düzen:**
```
┌─────────────────┐
│[Maden Gönder|Malzeme Getir]│ Tabs.Segment
│ Koloni→Dünya   Dünya→Koloni │
│┌──────┐┌──────┐│
││ROKET ││İTİCİ ││ Card.Equip (dokun → seçici)
││Serçe ││#3    ││
││4 kad ││●●●○○ ││
│└──────┘└──────┘│
│ Yük  [−] 15 [+] │ Stepper (kapasite kadar)
│┌───────────────┐│
││Ödeme   +150 🪙 ││ Card.Summary
││Yakıt    −30 🪙 ││
││Risk: Patlarsa ││ ⚠ satırı (temel değilse)
││Serçe korunur  ││
│└───────────────┘│
│ [   FIRLAT    ] │ Btn.Primary (büyük)
│ Nav.Bottom      │
└─────────────────┘
```
- **Risk satırı (kritik karar):** Temel olmayan roket/itici seçiliyse: "⚠ Başarısız olursa:
  Atmaca ve 15 Lunait kaybolur." Temel seçiliyse: "🛡 Temel roket kaybolmaz." Kaybı oyuncu
  fırlatmadan önce görür; sefer sonunda sürpriz olmaz.
- **Eylemler:** Yön sekmesi; roket/itici kartı → seçici alt sayfa (demodaki döngüsel değiştirme
  yerine liste); yük ayarı (demo kapasite kadar otomatik doldurur, varsayılan bu kalır); FIRLAT → S6.
- **Boş/hata (FIRLAT devre dışı + neden satırı):**

| Durum | Mesaj | Kısayol |
|---|---|---|
| Gönderecek maden yok | "Gönderecek Lunait yok" | KOLONİYE GİT (TOPLA) |
| Coin yetmez | "Yakıt 30 + malzeme 75 için 40 coin eksik" | MADEN GÖNDER |
| İtici ömrü doldu | "İticinin ömrü doldu" | YENİLE / TEMEL İTİCİYİ SEÇ |

### S6 — Fırlatma
Ayrıntı: `design/ux/hud.md`. Tüm ekran dokunma alanı; ⏸ → Duraklat (DEVAM / SEFERDEN ÇEK).

### S7 — Sefer sonu
- **Amaç:** Ne kazanıldı/kaybedildi, neden; sonraki adıma tek dokunuş.
- **Düzen:**
```
┌─────────────────┐
│ SEFER BAŞARILI  │ başlık + ikon (✓ / ✕)
│Kargo Dünya'ya ulaştı│
│┌───────────────┐│
││15 Lunait satıldı +150││ Row (+ ✓ / − ✕ işaretli)
││Yakıt ücreti   −30   ││
││İtici indi     3/5   ││
││Kaptan XP      +47   ││
││NET COIN      +120   ││ Row.Total
│└───────────────┘│
│ 💬 PUSULA yorumu │
│ [KOLONİYE DÖN ] │ Btn.Primary
│ [TEKRAR FIRLAT 🪙30] [PAYLAŞ] │ Btn.Secondary ×2
└─────────────────┘
```
- **Satır sırası:** sonuç (ödeme/kayıp) → roket durumu → itici durumu → XP → NET.
- **Renk dışı işaret:** her satırda ✓ / ✕ / 🛡 (KORUNDU) ikonu.
- **Duruma göre birincil buton:** İtici ömrü doldu ya da temel dışı roket kalmadıysa birincil
  buton **HANGAR'A GİT** olur. Rütbe atladıysa önce "RÜTBE YÜKSELDİ" kartı (açılan roket vb.).
- **TEKRAR FIRLAT:** aynı ayarla; coin/maden yetmezse devre dışı + neden. Demoda yok, hikaye
  dokümanında var ("tekrar dene ve paylaş").

### S8 — Kervansaray / yağma
- **Amaç:** Haftalık geçişi takip etmek, sinyal seçmek, yağmaya katılmak.
- **Düzen:**
```
┌─────────────────┐
│ 🛰 KERVANSARAY  │
│ Geçiş: 2g 4s 10dk│ Bar.Progress (geri sayım)
│ Pazar 20:00     │
│┌───────────────┐│
││Sinyalin:      ││ Tabs.Segment
││[AÇIK]|[SESSİZ]││
││Açık: saldırır ve││ her seçeneğin sonucu 1 satır
││saldırıya uğrarsın││
│└───────────────┘│
│ Gölge Kanat vs Kum Fırtınası │ geçen haftanın skoru
│ Depon: 🛡 korunan / açık    │
│ [ YAĞMAYA KATIL ] │ yalnızca geçiş sırasında
└─────────────────┘
```
- **Durumlar:** Kilitli (rütbe < 8): kilit kartı "Kaptan rütbesi 8'de açılır" + hikaye cümlesi.
  Geçiş dışı: geri sayım + sinyal seçimi. Geçiş sırasında: YAĞMAYA KATIL + kalan süre. Sessiz
  Sinyal: "Antlaşma seni koruyor; bu hafta ödül yok."
- **Sinyal değişimi:** onay diyaloğu; geçiş başladıktan sonra kilitlenir. **Önerilen varsayım, onay bekliyor.**
- **Boş/hata:** Çevrimdışı → "Kervansaray sinyali alınamıyor · Tekrar dene". Yağma oynanışı
  ayrı GDD'de; bu ekran yalnızca giriş kapısı.

### S9 — Sıralama
- **Amaç:** Kendi yerini ve taraf rekabetini görmek.
- **Düzen:** Üstte `[Haftalık | Tüm zamanlar]` sekmesi, `[Tarafım | Herkes]` filtresi; liste
  satırı: sıra, rozet, ad, en iyi irtifa. Oyuncunun satırı altta sabit (yapışkan).
- **Boş/hata:** Liste boş → "Bu hafta ilk fırlatan sen ol". Çevrimdışı → son önbellek + zaman damgası.

### S10 — Ayarlar
| Grup | Seçenekler |
|---|---|
| Ses | Müzik, efekt, PUSULA sesi (kaydırıcı) |
| Dokunma | Titreşim aç/kapa, **Sol el modu** |
| Görsel | Metin boyutu (%100/120/140), ekran sarsıntısı, patlama flaşı, renk körü deseni |
| Hesap | Dil, bulut kaydı, gizlilik |
| Yardım | Kontroller, eğitimi tekrar oyna, destek |
| Tehlikeli | Baştan başla (iki adımlı onay: "SIFIRLA" yazdırma ya da 2 sn basılı tut) |

## 4. Ortak Kurallar

- Üst şerit (rozet sol üst, coin + maden + ⚙ sağ üst) S3, S4, S5, S8, S9'da aynı yerde.
- Her diyalogda geri tuşu (Android) / dışarı dokunma = iptal; yıkıcı eylem asla varsayılan değil.
- Her ekranın en sık eylemi alt %40'ta (başparmak bölgesi).
- Tüm metinler yerelleştirme anahtarıyla; sayılar `{coin}`, `{ore_name}` gibi adlı yer tutucularla.

## 5. Açık Sorular

1. Sefer hazırlık ayrı sekme mi olsun, yoksa demodaki gibi Koloni merkezinin alt paneli mi kalsın?
2. Rota seçiminden önce zorunlu eğitim fırlatması olsun mu?
3. Hangi satın almalar onay diyaloğu istesin? (Öneri: roket, itici, yükseltme, itici satma.)
4. Sefer sonunda TEKRAR FIRLAT ve PAYLAŞ olsun mu? Paylaşım görseli ne gösterir?
5. Yükü oyuncu mu ayarlasın, yoksa kapasite kadar otomatik mi dolsun?
6. Kervansaray sinyali geçiş başladıktan sonra değiştirilebilir mi?
7. Sıralamada taraf (Ay/Mars) toplam skoru da gösterilsin mi?
