# Oyun Konsepti (Game Concept): CLASH OF COLONY

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** game-designer
> **Bağımlı dokümanlar:** `game-pillars.md`, `systems-index.md`, `launch-and-landing.md`,
> `caravanserai-raid.md`, `economy.md`, `progression.md`, `difficulty-curve.md`,
> `design/narrative/hikaye-taslagi-v0.1.md`, `design/art/art-bible.md`, `design/ux/*`
> **Kaynak demo:** `prototypes/kademe-kaptani-concept/` (v0.2)

---

## Asansör Konuşması (Elevator Pitch)

**Tek parmakla roket kaldır, iticini piste geri kondur, Ay'da ya da Mars'ta koloni kur.**
CLASH OF COLONY, dikey ekranda oynanan bir roket + koloni oyunudur: zamanlama halkasıyla kademe
ayırırsın, kurtardığın iticiler ve sattığın madenle kolonini büyütürsün, haftada bir de istersen
rakip tarafın deposuna şakacı bir dron akını yaparsın.

## Çekirdek Kimlik (Core Identity)

| Alan | Değer |
|---|---|
| Tür | Hiper-sıradan beceri (zamanlama) + hafif koloni yönetimi + haftalık eşzamansız rekabet |
| Platform | Mobil, dikey 9:16 [VARSAYIM: brif 6] |
| Oturum | 3–15 dk (tek sefer 20–40 sn) |
| Ton | Sıcak, esprili, aile dostu; kimse ölmez [KESİN] |
| Taraflar | Ay — Selen Birliği (Lunait) · Mars — Kızıl Öncüler (Marsiyum); seçim kalıcı [KESİN] |
| Motor | Seçilmedi; doküman motordan bağımsız [VARSAYIM: brif 5] |

## Çekirdek Fantezi (Core Fantasy)

Kırık Gök'ten sonra yörünge enkazla dolu, roketler az ve pahalı. Sen Liman'ın soğukkanlı
Kaptanısın: kademe kademe göğe çıkıyor, her iticiyi kurtarıyor ve uzak bir kolonide insanlara
yeni bir ev kuruyorsun.

## Benzersiz Kanca (Unique Hook)

Kademe halkası türünü **gerçek bir ekonomiye** bağlar: kötü bir dokunuş yalnızca puan değil,
sahip olduğun roketi, yükü ve iticiyi kaybettirir; iyi bir iniş bir sonraki seferin bedelini
öder. Üstüne **iki yönlü sefer** (maden Dünya'ya, insan ve malzeme koloniye) ve **isteğe bağlı
haftalık yağma** eklenir.

## Oyuncu Deneyimi Analizi (MDA Framework)

### Hedef Estetikler

| Öncelik | Estetik | Nerede |
|---|---|---|
| 1 | Challenge | Halka (fırlatma, iniş, dron) |
| 2 | Sensation | Ateşleme, ayrılma sıçraması, kıvılcım, kamera uzaklaşması |
| 3 | Fantasy | Kaptan ve koloni komutanı |
| 4 | Expression | Taraf, roket seçimi, Açık/Sessiz |
| 5 | Fellowship | Taraf skoru (haftalık) |

### Ana Dinamikler

- "Bir sefer daha": kısa sefer + net kazanç/kayıp ekranı.
- Risk tartma: değerli Kartal'ı ve dolu kargoyu mu riske atayım, temel Serçe ile mi gideyim?
- İtici bakımı: ömrü dolan iticiyi yenile mi (80), sat mı (50)? (`economy.md` önerisi; demoda yenileme 120)
- Haftalık ritim: Pazar akşamı Kervansaray için maden biriktirmek ya da satıp Sessiz kalmak.

### Çekirdek Mekanikler

| Mekanik | Doküman |
|---|---|
| Kademe halkası + itici inişi | `launch-and-landing.md` |
| Sefer ekonomisi (yakıt, maden 10 coin, malzeme) | `economy.md` |
| Rütbe 1–30, koloni seviyesi 1–10, roket açılışları | `progression.md` |
| Zorluk eğrisi (kademe, halka hızı) | `difficulty-curve.md` |
| Kervansaray yağması | `caravanserai-raid.md` |

## Oyuncu Motivasyon Profili (Player Motivation Profile)

### Temel Psikolojik İhtiyaçlar (SDT)

| İhtiyaç | Nasıl |
|---|---|
| Yeterlilik | Not 0,5 sn içinde görünür; halka daralırken ustalık hissedilir |
| Özerklik | Taraf, roket/itici, sefer yönü, Açık/Sessiz |
| Bağlılık | PUSULA, Defne Ural, taraf kimliği, haftalık taraf skoru |

### Oyuncu Tipi Çekiciliği

| Tip | Çekicilik | Ağırlık |
|---|---|---|
| Başarıcı | Rütbe, koloni seviyesi, en iyi skor | Yüksek |
| Rekabetçi | Yağma, sıralama | Orta |
| Kâşif | Mimar gizemi | Düşük |
| Sosyal | Taraf aidiyeti | Düşük-orta |

### Akış Tasarımı (Flow)

- **Onboarding:** ilk sefer Serçe (4 kademe, ilk halka 624 ms İYİ penceresi); öğretici yazı tek
  satır ("Yeşilde dokun"). İniş ayrı, sonra tanıtılır.
- **Testere dişi eğri:** kademe içinde halka hızlanır ve daralır (gerilim) → varış (rahatlama);
  roket sınıfı ilerledikçe taban zorluk yükselir (Serçe → Atmaca → Kartal).
- **Kayıp maliyeti sıklıkla orantılı:** sık başarısızlık (patlama) hızlı tekrar + temel roket
  güvencesi; nadir kayıp (Kartal) daha pahalı.

## Çekirdek Döngü (Core Loop)

### Anlık (30 saniye) — Sefer

Hangar'da roket/itici seç → **Fırlat** → ateşleme → N kademe halkası (dokun, dokun, dokun) →
varış ya da patlama → **itici inişi** (tek dokunuş) → sonuç ekranı (coin, maden, itici ömrü, XP).

### Kısa Vade (5–15 dakika) — Sefer zinciri

Maden kuyusundan topla → Koloni→Dünya seferleriyle sat (coin) → coin ile yakıt, malzeme, itici
yenileme → Dünya→Koloni seferiyle malzeme ve kolonist taşı → koloni gelişim çubuğu dolar.
Doğal durma noktası: kuyu boşaldı / koloni seviye atladı.

### Oturum (gün) — Hedefler

Bir koloni seviyesi ya da yeni roket sınıfına yaklaşmak; bir yükseltme (motor, kargo) almak;
günlük görevler (Yazılmadı, öneri). Geri dönme sebebi: kuyu zamanla dolar.

### Uzun Vade — İlerleme ve hafta

| Ufuk | İçerik |
|---|---|
| Hafta 1 | Rütbe 1–5: Serçe ustalığı, Atmaca açılır (rütbe 5) |
| Hafta 2–3 | Rütbe 8: Kervansaray açılır; koloni seviye 3–4 |
| Ay 1–2 | Rütbe 12: Kartal; koloni seviye 5–7 |
| Sezon | Mimar ipuçları, sezonluk rozetler (öneri) |

Sayıların sahibi `progression.md` ve `difficulty-curve.md`.

### Bağlılık Kancaları (Retention Hooks)

| Kanca | Tür |
|---|---|
| Kuyu dolumu | Günlük dönüş |
| Haftalık Kervansaray (Pazar 20:00) | Haftalık randevu |
| Yeni roket sınıfı / koloni seviyesi | Uzun hedef |
| Mimar gizemi | Sezonluk merak [VARSAYIM: brif 4] |

## Oyun Sütunları (Game Pillars)

Ayrıntı: `game-pillars.md`.

| # | Sütun | Tek cümle |
|---|---|---|
| 1 | Her Dokunuş Bir Karar | Tek parmak, okunur ve gerçek sonuç |
| 2 | Kurtar ve Büyüt | Kıtlık gerçek; kurtarılan her şey koloniyi büyütür |
| 3 | Gülümseten Kayıp | Kayıp acıtmaz, güldürür; kimse oyun dışı kalmaz |
| 4 | Rekabet Davetle Gelir | Çatışma isteğe bağlı |

### Anti-Sütunlar

Gerçekçi uzay simülasyonu değil · şiddet oyunu değil · karmaşık şehir kurma değil · zorunlu PvP
değil · gerçek zamanlı çok oyunculu değil · piyasa oyunu değil · satın alınan avantaj yok (öneri).

## İlham ve Referanslar (Inspiration and References)

Dikey roket kademe ayırma türü yalnızca tür/mekanik ilhamıdır. İsim, görsel, hikaye ve
karakterler bu projeye özgüdür. Uçuş hissi ölçümleri: hikaye dokümanı "Uçuş hissi" bölümü.

## Hedef Oyuncu Profili (Target Player Profile)

| Alan | Değer |
|---|---|
| Birincil | 13–35 yaş, mobil, kısa oturumlu, "bir tur daha" seven hiper-sıradan oyuncu |
| İkincil | Hafif yönetim ve haftalık rekabet isteyen orta-çekirdek oyuncu |
| Pazar | Türkçe ile başlar, yerelleştirmeye hazır [VARSAYIM: brif 3] |
| Aile dostu | Şiddet ve korku yok; yaş derecelendirmesi düşük hedeflenir |

## Teknik Değerlendirmeler (Technical Considerations)

- Motordan bağımsız; tek dokunuş girdisi; dokunuş zaman damgasıyla notlama.
- Haftalık eşzamansız yağma için sunucu gerekir (anlık görüntü, emanet, eşleşme, hile tespiti).
- Tüm ayar değerleri dış veri dosyasında.

## Riskler ve Açık Sorular (Risks and Open Questions)

### Tasarım Riskleri

| Risk | Etki | Önlem |
|---|---|---|
| Halka hızla tekdüzeleşir | Ayrılma | Roket sınıfları, dron, iniş kaydırması, seri; oyun testi PX-05 |
| Kayıp cezası sert hissedilir | Ayrılma | Temel roket/itici, kayıp tavanları, komik metin |
| Yağma kızgınlık yaratır | Ayrılma | Sessiz varsayılan, koruma + emanet, en fazla %27 emanet kaybı |
| Koloni katmanı sığ kalır | Uzun vade zayıf | Koloni sistemi GDD'si öncelikli (Yazılmadı) |
| Ay = Mars aynılığı taraf seçimini anlamsızlaştırır | İfade zayıf | Koloni içeriği ve hikaye ile ayrışma |

### Teknik Riskler

Sunucu maliyeti (haftalık etkinlik), cihaz gecikmesi farkı (notlama), hile (otomatik dokunma).

### Pazar Riskleri

Tür kalabalık; ayrışma ekonomi + koloni + taraf kimliğiyle sağlanmalı. Para kazanma modeli açık.

### Kapsam Riskleri

Çevrimiçi yağma tek başına büyük iş: MVP'de yok, Alpha'da.

### Açık Sorular

1. Para kazanma modeli (reklam, kozmetik, sezon kartı)? — karar verilmedi.
2. Oturum ritmi: kuyu dolum hızı ve günlük sefer sayısı hedefi? (`economy.md`)
3. Koloni ekranında oyuncunun ne kadar karar vermesi istenir (yapı yerleştirme var mı)?
4. Tek oyunculu hikaye bölümleri (5 adım) görev olarak mı, kesit sahne olarak mı?

## MVP Tanımı (MVP Definition)

**Soru:** Gerçek ekonomik bedelli kademe halkası + itici inişi tekrar oynanır mı?

| MVP'de | MVP'de değil |
|---|---|
| Rota seçimi, Serçe/Atmaca, halka, iniş, Hangar, maden kuyusu, iki yönlü sefer, sefer sonucu, koloni seviye 1–3, temel HUD, PUSULA metinleri | Kervansaray, Kartal, sıralama, bildirimler, sezon, para kazanma |

### Kapsam Katmanları

| Katman | İçerik |
|---|---|
| Asgari | Tek taraf görseli + iki tarafın paleti, Serçe, halka + iniş, sefer ekonomisi |
| Hedef | İki taraf, 3 roket, 5 yükseltme, koloni 1–10, Kervansaray |
| Tam vizyon | Sezonlar, Mimar hikayesi, taraf etkinlikleri, kozmetik |

## Sonraki Adımlar (Next Steps)

1. Kullanıcı sütunları ve açık soruları onaylar.
2. `/setup-engine` ile motor seçimi.
3. Koloni ve Hangar GDD'leri (`systems-index.md` sırası).
4. `/design-review` her GDD için; sonra `/review-all-gdds`.
