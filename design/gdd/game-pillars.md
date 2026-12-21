# Oyun Sütunları (Game Pillars): CLASH OF COLONY

## Doküman Durumu (Document Status)

| Alan | Değer |
|---|---|
| Durum | Taslak v0.1 — sütun adları ve anti-sütunlar **öneri**, kullanıcı onayı bekliyor |
| Tarih | 2026-12-21 |
| Sahip ajan | game-designer (onay: creative-director + Eragon) |
| Bağımlı dokümanlar | `game-concept.md`, `systems-index.md`, tüm `design/gdd/*`, `design/art/art-bible.md`, `design/ux/*`, `design/narrative/*` |

Sütun, her tasarım kararını ölçtüğümüz cetveldir: bir özellik en az bir sütuna hizmet etmiyorsa
kesilir; bir sütunu çiğniyorsa yeniden tasarlanır.

## Çekirdek Fantezi (Core Fantasy)

**"Kıt roketlerle göğe yol açan, iticisini piste kondurup koloni kuran, sakin elli ve esprili bir
Kaptan."**

## Hedef MDA Estetikleri (Target MDA Aesthetics)

| Sıra | Estetik | Neden |
|---|---|---|
| 1 | **Challenge** | Zamanlama halkası oyunun kalbi |
| 2 | **Sensation** | Ateşleme, ayrılma, kıvılcım, iniş tozu; dokunuşun bedensel tatmini |
| 3 | **Fantasy** | Liman'ın Kaptanı, kendi koloninin komutanı |
| 4 | **Expression** | Ay mı Mars mı, hangi roket, Açık mı Sessiz mi |
| 5 | **Fellowship** | Taraf rekabeti (haftalık), hafif dozda |
| — | Narrative / Discovery | Destekleyici (Kervansaray gizemi), sütun değil |

## Sütunlar (The Pillars)

### Sütun 1: Her Dokunuş Bir Karar

> Tek parmakla oynanır, ama her dokunuşun okunabilir ve gerçek bir sonucu vardır.

| Bölüm | Anlamı |
|---|---|
| Oynanış | Ana girdi tek dokunuş; not 0,5 sn içinde görünür; kötü ayırma roket/itici kaybettirir |
| Sanat | Halka her zaman en okunur öğe; yeşil/sarı/kırmızı iki tarafta aynı |
| Ses | Her not kendine özgü sesle ödüllendirilir |
| UX | Dokunuş anında hiçbir menü/pencere araya girmez |
| Teknik | Not, dokunuş zaman damgasından hesaplanır (cihaz hızından bağımsız) |

- **Hizmet eder:** Daralan halka, seri çarpanı, itici inişi, dron kenetlenmesi.
- **Çiğner:** Otomatik fırlatma, sonucu rastgele zarla belirleyen sistemler, satın alınabilir
  "kusursuz garantisi".

### Sütun 2: Kurtar ve Büyüt

> Kıtlık gerçektir: kurtarılan her itici, gönderilen her maden koloniyi gözle görülür büyütür.

| Bölüm | Anlamı |
|---|---|
| Oynanış | Roket/itici stoğu, 5 kullanımlık ömür, iki yönlü sefer, koloni seviyesi |
| Sanat | Koloni ekranında her seviye yeni kubbe/yapı olarak görünür |
| Anlatı | Kırık Gök sonrası kıtlık; PUSULA tasarrufu över |
| UX | Sefer sonu ekranı net kazancı ve itici ömrünü açık gösterir |

- **Hizmet eder:** İtici inişi, Hangar, Koloni gelişimi, Dünya→Koloni seferi.
- **Çiğner:** Sınırsız ücretsiz roket, büyümenin görünmediği sayı-yalnız ilerleme.

### Sütun 3: Gülümseten Kayıp

> Kaybetmek can sıkar ama asla acıtmaz: kimse ölmez, patlayan hep roket, PUSULA hep espri yapar,
> ve oyuncu asla oyun dışı kalmaz.

| Bölüm | Anlamı |
|---|---|
| Oynanış | Temel roket + temel itici düşmez; kayıplar sınırlı; hızlı "tekrar dene" |
| Anlatı | Komik başarısızlık metinleri; karikatür rakipler |
| Sanat | Patlamalar parlak ve çizgifilmsi, kasvetli değil |
| UX | Kayıp ekranı suçlamaz, bir sonraki adımı gösterir |

- **Hizmet eder:** Temel araçlar, Kervansaray koruma/emanet sınırları, PUSULA metinleri.
- **Çiğner:** Tüm ilerlemeyi silen kayıplar, kan/ölüm, alaycı-aşağılayıcı ton.

### Sütun 4: Rekabet Davetle Gelir

> Rekabet isteyen için heyecan, inşa etmeyi seven için huzur: çatışma her zaman isteğe bağlıdır.

| Bölüm | Anlamı |
|---|---|
| Oynanış | Açık/Sessiz Sinyal; Sessiz oyuncu hiçbir şey kaybetmez |
| Anlatı | Açık Gök Antlaşması: insana, yaşam alanına saldırı yasak |
| Ekonomi | Açık Sinyal ortalamada ≈ sıfır beklenen değer; becerikliye pozitif |
| UX | Sinyal seçimi açık, geri alınabilir (kilit saatine kadar) |

- **Hizmet eder:** Kervansaray Yağması, taraf skoru.
- **Çiğner:** Zorunlu PvP, Sessiz oyuncuyu geride bırakan ödül farkı.

## Anti-Sütunlar (Bu Oyun NE DEĞİLDİR)

| Anti-sütun | Neden |
|---|---|
| **Gerçekçi uzay simülasyonu değil** | Yörünge mekaniği, mesafe, yakıt fiziği yok; Ay = Mars fırlatması [KESİN] |
| **Şiddet oyunu değil** | Kimse ölmez; yağma insansız dronla, yalnızca maden el değiştirir |
| **Karmaşık şehir kurma oyunu değil** | Koloni sade ve görsel; yerleşim planı/üretim zinciri bulmacası yok |
| **Zorunlu PvP değil** | Sessiz Sinyal tam meşru |
| **Gerçek zamanlı çok oyunculu değil** | Yağma eşzamansız; ağ gecikmesi beceriyi bozmaz |
| **Satın alınan avantaj oyunu değil (öneri)** | Halka ve yağmada para ile beceri satılmaz; para kazanma modeli açık soru |
| **Piyasa/borsa oyunu değil** | Maden fiyatı sabit: 1 = 10 coin [KESİN] |

## Sütun Çatışması Çözümü (Pillar Conflict Resolution)

Öncelik sırası (öneri): **3 > 1 > 2 > 4**. Oyuncunun keyfi ve güvenliği önce.

| Çatışma | Örnek | Karar kuralı |
|---|---|---|
| 1 ↔ 3 | Kötü ayırma roketi kaybettirmeli mi? | Evet, ama temel roket düşmez (3 tabanı korur, 1 anlamı korur) |
| 2 ↔ 4 | Yağma ganimeti büyümeyi hızlandırsın mı? | Ganimet sınırlı; büyümenin ana yolu seferler kalır |
| 1 ↔ 4 | Yağmada yükseltme avantajı? | Motor yükseltmesi yağmada uygulanmaz; beceri belirleyici |

## Oyuncu Motivasyonu Uyumu (Player Motivation Alignment)

| Tip | Ne bulur | Sütun |
|---|---|---|
| Başarıcı | Rütbe 1–30, koloni seviyesi 1–10, en iyi skor | 2 |
| Ustalık (Mastery) | Kartal'ın 79 ms KUSURSUZ penceresi, seri | 1 |
| Rekabetçi | Haftalık yağma, taraf skoru | 4 |
| Daldırma (Immersion) | Taraf hikayesi, PUSULA, Kervansaray gizemi | 3 |
| Kâşif | Az; Mimar ipuçları (sezonluk) | — |

## Duygusal Kavis (Emotional Arc)

### Oturum İçi

Merak (Hangar'da seçim) → Gerilim (ateşleme bekleyişi) → Akış (halka ritmi) → Doruk (son kademe)
→ Rahatlama/Kahkaha (varış ya da komik patlama) → Tatmin (itici pistte, coin sayacı) → "Bir sefer
daha".

### Uzun Vade

Çaylak öğreniyor (Serçe) → güven (Atmaca, rütbe 5) → kimlik (taraf, koloni büyüyor) → rekabet
(rütbe 8 Kervansaray) → ustalık (Kartal, rütbe 12) → sezon gizemi.

## Referans Oyunlar (Reference Games)

Dikey roket kademe ayırma türü yalnızca **tür ve mekanik ilhamıdır**; isim, görsel ve hikaye
alınmaz. "Türün alışık düzeni" (dikey ekran, üstte büyük skor, rozet sol üst, coin sağ üst, roket
yanında halka) kullanılır.

## Sütun Doğrulama Listesi (Pillar Validation Checklist)

- [ ] Her yeni özellik en az bir sütunu adıyla anıyor
- [ ] Hiçbir özellik bir anti-sütunu çiğnemiyor
- [ ] Sütun 3: Hiçbir kayıp oyuncuyu fırlatamaz halde bırakmıyor
- [ ] Sütun 4: Sessiz oyuncunun haftalık ilerlemesi Açık oyuncudan en fazla %10 geride
- [ ] Sütun 1: Her not 0,5 sn içinde görünür ve sesli

## Açık Sorular

1. Dört sütun adı uygun mu? Alternatif: "Tek Parmak, Gerçek Bedel" / "Göğe Yol, Yere Kök".
2. Öncelik sırası 3 > 1 > 2 > 4 doğru mu, yoksa beceri (1) en üstte mi olmalı?
3. "Satın alınan avantaj yok" anti-sütun olarak kesinleşsin mi?
