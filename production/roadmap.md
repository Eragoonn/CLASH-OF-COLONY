# CLASH OF COLONY — Yol Haritası (Roadmap)

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** producer
> **Bağımlı dokümanlar:** `production/design-brief-shared.md`, `design/gdd/*` (8 doküman),
> `design/narrative/story-arc.md`, `design/art/art-bible.md`, `design/art/object-catalog.md`,
> `design/ux/*`, `prototypes/kademe-kaptani-concept/` (demo v0.2),
> `production/milestones/m1-vertical-slice.md`

**Varsayımlar:** Tek kişi, tam zamanlı (~35 saat/hafta). Yarı zamanlıysa tüm süreleri **×2** okuyun.
Henüz sprint geçmişi yok: süreler hıza (velocity) göre kalibre edilmedi. Dikey dilim bittiğinde
gerçek hız ölçülür ve bu tablo yeniden tahmin edilir (`/estimate`).

---

## 1. Özet

| # | Aşama | Studio aşaması | Süre (hafta) | Bitince elimizde ne var |
|---|---|---|---|---|
| A0 | Konsept / tasarım netleştirme **(şu an)** | Concept → Systems Design | 1–2 | Gözden geçirilmiş tasarım paketi, eksik çekirdek GDD taslakları |
| A1 | Karar kapısı | Systems Design | 0,5–1 (kullanıcıya bağlı) | 20 açık sorunun cevabı, güncellenmiş dokümanlar |
| A2 | Motor seçimi ve teknik kurulum | Technical Setup | 2–4 | Motor, mimari, test altyapısı, kalan çekirdek GDD'ler |
| A3 | Dikey dilim (vertical slice) | Pre-Production | 6–10 | Tek tarafla, üretim kalitesinde tam döngü; ölçülmüş hız |
| A4 | MVP | Production | 12–20 | İki taraflı, tek oyunculu tam oyun (koloni 1–10) |
| A5 | Kapalı test | Polish | 4–6 | Dış oyuncu verisi, ekonomi ayarı, kararlı derleme |
| A6 | Çevrimiçi özellikler (Kervansaray) | Production (ikinci tur) | 8–14 | Haftalık yağma, sunucu, eşleşme, sıralama |
| A7 | Yayın | Release | 3–6 | Mağazada canlı oyun (önce sınırlı ülke, sonra küresel) |
| A8 | Sezon 1 — "Sinyal" | Canlı operasyon | 6–8 hazırlık | İlk sezon içeriği, Mimar gizemi kancası |

**Toplam (yayına kadar):** 37–63 hafta → yaklaşık **9–15 ay**. Beklenen orta değer ~12 ay
(yayın ≈ Aralık 2027). **Belirsizlik yüksek** — en büyük iki bilinmeyen: motor/mobil dışa aktarma
deneyimi (A2–A3) ve Kervansaray sunucu işi (A6). İkisi de dikey dilimden sonra yeniden tahmin edilir.

---

## 2. Aşamalar

### A0 — Konsept / tasarım netleştirme (şu an, 2026-12-21'den itibaren)

| Alan | İçerik |
|---|---|
| Hedef | Yazılmış Taslak v0.1 paketini tutarlı hale getirmek, eksik çekirdek sistemleri belirlemek |
| Çıktılar | Her GDD için inceleme notu; çapraz tutarlılık raporu; Hangar (#5) ve Sefer yönetimi (#6) GDD taslakları; studio rigor ayarı |
| Çıkış kriteri | Tüm GDD'ler `/design-review`'dan geçti; `/review-all-gdds` çelişki listesi boş ya da A1 sorularına taşındı; açık sorular tek listede (aşağıda §3) |
| Süre | 1–2 hafta |
| Komutlar | `/start` (ya da `/project-settings`) → `modes.rigor` ayarı · `/design-review` (her GDD) · `/review-all-gdds` · `/consistency-check` · `/design-system hangar` · `/design-system sefer-yonetimi` |

> **Süreç notu:** `project.yaml`'da `modes` bloğu yok → studio varsayılanı `minimal` çalışır. Bu
> modda `design/game-brief.md` beklenir ve `/gate-check` aşama ilerletmez. Mevcut paket zaten
> `standard` düzeyinde (8 bölümlü GDD'ler). **Öneri: `modes.rigor: standard`.** (Kullanıcı kararı.)

### A1 — Karar kapısı

| Alan | İçerik |
|---|---|
| Hedef | Dikey dilimi bloke eden kararları vermek; "Önerilen varsayım, onay bekliyor" etiketlerini kapatmak |
| Çıktılar | §3'teki soruların cevapları; cevaplara göre güncellenmiş dokümanlar; Koloni (#9) ve Maden kuyusu (#7) GDD'leri (Soru 3'ün cevabına bağlı) |
| Çıkış kriteri | Tüm **P0** soruları cevaplandı; P1'lerin en az yarısı cevaplandı ya da A3'te oyun testiyle karar verilecek diye işaretlendi; sütunlar onaylı |
| Süre | 0,5–1 hafta (kullanıcının cevap hızına bağlı) |
| Komutlar | `/propagate-design-change` · `/design-system koloni` · `/design-system maden-kuyusu` · `/gate-check systems-design` |

### A2 — Motor seçimi ve teknik kurulum

| Alan | İçerik |
|---|---|
| Hedef | Mobil dikey hedef için motoru seçmek, mimariyi ve test altyapısını kurmak |
| Çıktılar | `project.yaml`'da motor; mimari doküman; kritik ADR'ler (kayıt, zaman damgalı notlama, veri odaklı ayar dosyaları, ileride sunucu sözleşmesi); test altyapısı; boş projenin hedef telefonda açıldığını gösteren ekran görüntüsü |
| Çıkış kriteri | Hedef Android **ve** iOS cihazda boş sahne 60 fps açılıyor; ilk birim testi CI'da geçiyor; UX özellikleri (fırlatma, koloni, Hangar, sefer sonu) hazır |
| Süre | 2–4 hafta |
| Komutlar | `/setup-engine` · `/create-architecture` · `/architecture-decision` · `/architecture-review` · `/test-setup` · `/ux-design` · `/ux-review` · `/asset-spec` · `/gate-check technical-setup` |

> Motor kararı technical-director'ındır; producer yalnızca kriterleri sıralar: tek kişi verimliliği,
> mobil dışa aktarma olgunluğu, mevcut canvas demonun taşınabilirliği, ileride sunucu entegrasyonu.

### A3 — Dikey dilim (vertical slice)

| Alan | İçerik |
|---|---|
| Hedef | "Bu döngüyü üretim kalitesinde, takvimde kurabilir miyiz ve eğlence korunuyor mu?" sorusunu cevaplamak |
| Çıktılar | Tek taraf (öneri: kullanıcı seçer) ile Açılış → eğitim fırlatması → koloni → Hangar → iki yönlü sefer → sefer sonu döngüsü; gerçek telefonda; ayrıntı `production/milestones/m1-vertical-slice.md` |
| Çıkış kriteri | `/vertical-slice` kararı **PROCEED**; PX-01/PX-02/PX-04 hedefleri tutuyor; hız ölçüldü ve MVP süresi yeniden tahmin edildi |
| Süre | 6–10 hafta (4 × 2 haftalık sprint) |
| Komutlar | `/create-epics` · `/create-stories` · `/sprint-plan` · `/dev-story` · `/story-done` · `/playtest-report` · `/balance-check` · `/vertical-slice` · `/milestone-review` · `/retrospective` · `/gate-check pre-production` |

### A4 — MVP

| Alan | İçerik |
|---|---|
| Hedef | Tek oyunculu tam oyun: iki taraf, Serçe/Atmaca/Kartal, koloni 1–10, rütbe 1–30, hikaye bölümleri 0–4 (+ 6–7 Kervansaray'sız uyarlanmış) |
| Çıktılar | İki tarafın görselleri ve koloni binaları; 5 yükseltme; onboarding; ses; erişilebilirlik ayarları; yerel en iyi skor; analitik olayları |
| Çıkış kriteri | Ekonomi simülasyonu koloni 1→10'u çıkmazsız tamamlıyor (`economy.md` Ek B); AC'lerin tamamı otomatik testte geçiyor; her ekranın ekran görüntüsü `production/qa/evidence/`'da |
| Süre | 12–20 hafta |
| Komutlar | `/sprint-plan` · `/dev-story` · `/story-done` · `/balance-check` · `/asset-audit` · `/content-audit` · `/localize` (metinlerin dışa çıkarılması) · `/scope-check` (her milestone'da) · `/milestone-review` |

**MVP tek taraf mı, iki taraf mı? — Öneri: dikey dilim tek taraf, MVP iki taraf.**

| Seçenek | Artı | Eksi |
|---|---|---|
| A. MVP tek taraf | ~%25–30 daha az sanat; daha erken test | Kalıcı rota seçimi (kesin karar) test edilemez; ikinci taraf sonradan "yama" gibi gelir |
| **B. Dilim tek, MVP iki taraf (önerilen)** | Fırlatma birebir aynı → ikinci taraf ağırlıkla sanat + metin + palet tokenı; seçim anı ve taraf kimliği testte ölçülür | MVP sanat yükü ~1,6 kat |
| C. Dilimde de iki taraf | Erken bütünlük | Dilim süresi uzar, asıl soru (eğlence + hız) gecikir |

### A5 — Kapalı test

| Alan | İçerik |
|---|---|
| Hedef | Gerçek oyuncu verisiyle çekirdek döngüyü, ekonomiyi ve elde tutmayı doğrulamak |
| Çıktılar | 30–100 kişilik test grubu (mağaza dahili test kanalları); oyun testi raporları; ekonomi ayarı; hata düzeltmeleri |
| Çıkış kriteri | 1. gün geri dönüş ≥ %35, 7. gün ≥ %10 (hedef, öneri); çökme oranı < %1 oturum; S1 hata 0; çaylak güvencesi/kayıp serisi verisi incelendi |
| Süre | 4–6 hafta |
| Komutlar | `/qa-plan` · `/playtest-report` · `/bug-triage` · `/perf-profile` · `/soak-test` · `/smoke-check` · `/balance-check` · `/gate-check polish` |

### A6 — Çevrimiçi özellikler (Kervansaray)

| Alan | İçerik |
|---|---|
| Hedef | Haftalık eşzamansız yağma (Açık/Sessiz Sinyal), eşleşme, savunma raporu, taraf sonucu, sıralama |
| Çıktılar | Hesap/sunucu kaydı; Kervansaray GDD'sinin uygulanması (`caravanserai-raid.md`); hile önlemleri; bildirimler; KVKK/GDPR uyumu |
| Çıkış kriteri | 2 haftalık kapalı Kervansaray testi sorunsuz; sunucu maliyeti oyuncu başına bütçe içinde; savunanın en kötü kaybı tavanı (≤ %27 emanet) canlıda doğrulandı |
| Süre | 8–14 hafta (**en belirsiz aşama**) |
| Komutlar | `/design-system cevrimici-altyapi` · `/architecture-decision` · `/team-live-ops` · `/security-audit` · `/soak-test` · `/sprint-plan` |

### A7 — Yayın

| Alan | İçerik |
|---|---|
| Hedef | Önce sınırlı ülkede yumuşak yayın, ölçütler tutarsa küresel yayın |
| Çıktılar | Mağaza sayfaları, yaş derecelendirmesi, gizlilik politikası, para kazanma (karar verildiyse), yerelleştirme (TR + EN en az), ilk gün yaması planı |
| Çıkış kriteri | `/launch-checklist` ve `/release-checklist` tamam; yumuşak yayında 1. gün ≥ %35 |
| Süre | 3–6 hafta |
| Komutlar | `/launch-checklist` · `/release-checklist` · `/team-release` · `/localize` · `/day-one-patch` · `/patch-notes` · `/gate-check release` |

### A8 — Sezon 1 — "Sinyal"

| Alan | İçerik |
|---|---|
| Hedef | Mimar gizemi kancasıyla ilk sezon; geç oyun coin harcama noktası |
| Çıktılar | Sezon etkinliği (`story-arc.md` §5), hikaye bölümleri 8–10, sezon ödülleri, koloni 10 sonrası sink |
| Çıkış kriteri | Sezon başlangıcında geri dönen oyuncu oranı ölçüldü; ekonomi sağlık ölçütleri yeşil |
| Süre | 6–8 hafta hazırlık (yayın öncesi paralel başlayabilir), sezon ~8 hafta |
| Komutlar | `/team-live-ops` · `/team-narrative` · `/design-system sezon` · `/balance-check` · `/patch-notes` |

---

## 3. Karar kapısı — Kullanıcının cevaplaması gereken sorular

Dokümanlardaki "Açık sorular" bölümleri toplandı, tekrarlar birleştirildi. **P0** = dikey dilimi
bloke eder · **P1** = MVP'yi bloke eder · **P2** = A6 ve sonrası. Önerilen cevaplar kesin değildir.

### Kapsam ve strateji

| # | Öncelik | Soru | Doküman | Önerilen cevap |
|---|---|---|---|---|
| 1 | P0 | MVP tek taraf mı, iki taraf mı? Dilimde hangi taraf? | `game-concept.md` (MVP) | Dilim tek taraf, MVP iki taraf (§2 A4). Taraf seçimi kullanıcının |
| 2 | P0 | Koloni ekranında yapı yerleştirme var mı, yoksa seviye otomatik mi görünür? | `game-concept.md`, `systems-index.md` | v1'de otomatik yerleşim; oyuncu yalnızca hangi binanın yükseleceğini seçer |
| 3 | P0 | "Satın alınan avantaj yok" anti-sütun olarak kesinleşsin mi (yağma ve kayıp koruması dahil)? | `game-pillars.md`, `caravanserai-raid.md`, `economy.md` | Geçersiz: Eragon 22 Ara 2026'da kalkan, eşya ve güçlendirici satışına karar verdi (`economy.md` §3.8) |
| 4 | P1 | Para kazanma modeli: reklam, kozmetik, sezon kartı, kolaylık? | `game-concept.md`, `economy.md`, `story-arc.md` | Kozmetik + kolaylık (ör. kuyu kapasitesi); isteğe bağlı ödüllü reklam. **Karar (22 Ara 2026):** kalkan, eşya, güçlendirici ve elmas satışı; demo v0.6'da denendi |
| 5 | P1 | Sütun adları ve öncelik sırası (3 > 1 > 2 > 4) uygun mu? | `game-pillars.md` | Doküman önerisi korunsun |

### Çekirdek his (fırlatma ve iniş)

| # | Öncelik | Soru | Doküman | Önerilen cevap |
|---|---|---|---|---|
| 6 | P0 | Halka temposu: demo (2,6 → 1,75 sn) mi, daha sakin (3–4 sn) mi? | `launch-and-landing.md`, `difficulty-curve.md` | Ayar düğmesi olarak kalır; dilim oyun testi karar verir |
| 7 | P0 | ERKEN ayrı not mu? ERKEN/GEÇ rengi turuncu mu, halka kırmızısı mı? | `launch-and-landing.md`, `art-bible.md`, `hud.md` | ERKEN ayrı metin, GEÇ ile aynı renk (`ring.late`) → "üç renk" kuralı korunur |
| 8 | P0 | Mars kırmızısı ↔ halka kırmızısı ve coin altını ↔ halka sarısı çakışması; desen her zaman mı? | `art-bible.md`, `hud.md` | Hex'ler değişmez; kontur + desen her zaman açık (renk tek başına bilgi taşımaz) |
| 9 | P1 | İniş rastgele kaydırma (E-08) eklensin mi? | `launch-and-landing.md` | Dilimde kapalı; PX-05'te kurtarma > %95 ise açılır |
| 10 | P1 | Temel itici ömrü sınırsız mı, 5 kullanımda ücretsiz yenilenir mi? | `launch-and-landing.md` | Sınırsız (demo gibi) |
| 11 | P1 | Fırlatma ortasında "Seferden çek": yakıt kaybı dışında ceza var mı? | `launch-and-landing.md`, `hud.md` | Yakıt kaybolur, roket korunur, başka ceza yok |

### İlk oturum ve ekonomi

| # | Öncelik | Soru | Doküman | Önerilen cevap |
|---|---|---|---|---|
| 12 | P0 | Rota seçimi eğitim fırlatmasından önce mi, sonra mı? | `difficulty-curve.md`, `screens.md` | Önce eğitim fırlatması (temel roket, kayıp yok), sonra rota seçimi |
| 13 | P0 | Kayıp serisi koruması, çaylak güvencesi, yakıt avansı, ilk sefer yakıtı bedava kabul mü? | `difficulty-curve.md`, `economy.md` | Hepsi kabul; A5 verisiyle ayarlanır |
| 14 | P1 | Kolonist ayrı kaynak/kargo mu, malzemeye bağlı gösterge mi? | `economy.md`, `progression.md` | Malzemeye bağlı gösterge (demo gibi) |
| 15 | P1 | Yükseltmeler hesap bazlı mı, roket bazlı mı? | `progression.md` | Hesap bazlı (kayıp acısı ikiye katlanmaz) |
| 16 | P1 | Atmaca/Kartal kargo-yakıt değişikliği ve itici yenileme 80 coin onaylanıyor mu? | `economy.md` | Kabul; dilim sonrası `/balance-check` ile doğrulanır |

### Çevrimiçi ve içerik hacmi

| # | Öncelik | Soru | Doküman | Önerilen cevap |
|---|---|---|---|---|
| 17 | P1 | Görsel kademe T1–T4 yeterli mi? Yapay zeka ile görsel üretimi kullanılacak mı? | `object-catalog.md` | 4 kademe yeterli; yapay zeka yalnızca konsept/moodboard için, son varlıklarda değil (lisans riski) |
| 18 | P2 | Kervansaray: varsayılan sinyal, saat dilimi, intikam/karşı yağma? | `caravanserai-raid.md`, `screens.md` | Sessiz varsayılan; tek küresel saat; v1'de intikam yok; sinyal geçiş başlayınca kilitlenir |
| 19 | P2 | Konsey bonusu türü: yakıt indirimi, satış primi, kozmetik? | `caravanserai-raid.md` | Kozmetik/rozet (ekonomiyi bozmaz) |
| 20 | P2 | Sıralama MVP'de mi? "Rahat halka" sıralamada işaretlensin mi? Taraf toplam skoru? | `systems-index.md`, `difficulty-curve.md`, `hud.md`, `screens.md` | MVP'de yerel en iyi skor; çevrimiçi sıralama A6'da; rahat halka işaretli; taraf toplamı gösterilir |

**Dokümanlarda kalan küçük sorular** (A3/A4'te ilgili ajan sorar, kapıyı bloke etmez): rütbe adları,
bina adları, Liman paleti, Mars buton rengi, Kervansaray motifi, Mimar'ın gerçek cevabı, kapsül
paraşütü, temel roket görünümü, onay diyalogları, PAYLAŞ, yük otomatik mi, sefer hazırlık sekmesi,
seri HUD'da mı, satın alma kutlaması boyutu, geç oyun sink'i (→ A8).

---

## 4. Riskler

| # | Risk | Olasılık | Etki | Önlem | Sahip |
|---|---|---|---|---|---|
| R1 | Tek kişi için kapsam büyük; tükenmişlik ya da takvimin 2 katına çıkması | Yüksek | Yüksek | §5 kesme listesi; her milestone'da `/scope-check`; %20 tampon | producer |
| R2 | Kervansaray sunucu işi (maliyet, hile, eşleşme) tahminin çok üstüne çıkar | Yüksek | Yüksek | MVP ve kapalı test çevrimdışı; A6 öncesi hazır arka uç hizmeti araştırması; yayın sonrasına kaydırma seçeneği | technical-director |
| R3 | Koloni katmanı sığ kalır, uzun vade döngüsü çöker | Yüksek | Orta | Soru 2 erken cevaplanır; Koloni GDD'si A1'de; dilimde koloni 1→2 test edilir | game-designer |
| R4 | Halka mekaniği 10+ seferde tekdüzeleşir | Orta | Yüksek | PX-05 ölçümü; sınıf/kademe çeşitliliği; E-08 kaydırma hazırda | game-designer |
| R5 | Motor seçimi mobil dışa aktarmada ya da gecikmede sorun çıkarır | Orta | Yüksek | A2 çıkış kriteri: iki platformda gerçek cihaz testi; zaman damgalı notlama (AC-11) | technical-director |
| R6 | İki taraf × 10 seviye × bina sayısı sanat hacmi tek kişiyi aşar | Yüksek | Orta | T1–T4 görsel kademe; ortak siluet + palet değişimi; varlık listesi `/asset-spec` ile sayılır | art-director |
| R7 | Para kazanma kararı gecikir, ekonomi yeniden yazılır | Orta | Yüksek | Soru 3 (anti-sütun) şimdi; model kararı en geç A4 sonu | creative-director |
| R8 | Cihazlar arası dokunma gecikmesi notları haksız kılar | Orta | Orta | Kalibrasyon ayarı; AC-11; düşük seviye cihazda test | gameplay-programmer |
| R9 | Mağaza/yasal: yaş derecelendirmesi, çocuk verisi, KVKK/GDPR (çevrimiçi) | Orta | Orta | Kimse ölmez tonu korunur; A6'da gizlilik incelemesi; `/security-audit` | release-manager |
| R10 | Tüm dokümanlar Taslak v0.1, onaylı sistem 0 → kararlar beklerse dilim başlayamaz | Yüksek | Orta | A1 karar kapısı zaman kutulu (≤ 1 hafta); cevapsız P1'ler önerilen varsayımla ilerler | producer |

---

## 5. Ne kesilebilir (takvim kayarsa, kesme sırasıyla)

| Sıra | Kesilecek / ertelenecek | Kazanç (tahmini) | Bedeli |
|---|---|---|---|
| 1 | Kervansaray'ı yayın sonrası ilk güncellemeye ertele (yayın = tek oyunculu + yerel skor) | 8–14 hafta | Sütun 4 yayında yok; "Clash" vaadi gecikir |
| 2 | Çevrimiçi sıralama → yerel en iyi skor | 2–3 hafta | Sosyal kanca zayıflar |
| 3 | Kartal ve 6 kademe → ilk güncelleme | 2–3 hafta | Geç oyun hedefi kısalır |
| 4 | Rütbe tavanı 30 → 20 yayında; hikaye bölümleri 8–10 → Sezon 1 | 2–4 hafta | Uzun vade içerik azalır |
| 5 | Yükseltmeler 5 → 3 (motor, yakıt tankı, kargo) | 1–2 hafta | Hangar derinliği azalır |
| 6 | Koloni görsel kademe 4 → 3; iki tarafta ortak bina siluetleri | 2–4 hafta | Taraf görsel ayrışması azalır |
| 7 | PAYLAŞ, tam ekran satın alma kutlaması, iniş kaydırması (E-08) | 1–2 hafta | Cila azalır |
| 8 | Uzak bildirimler (yerel bildirimler kalır) | 1 hafta | Geri çağırma zayıflar |

**Kesilemez (kullanıcının kesin kararları):** iki taraf ve kalıcı rota seçimi (yayında), kademe
halkası + itici inişi, temel roket/itici güvencesi, iki yönlü sefer ve kayıp kuralları, sabit maden
fiyatı, aile dostu ton, Ay/Mars paletleri.

---

## 6. Sonraki adım

1. Kullanıcı §3'teki P0 sorularını cevaplar (öncelikle Soru 1, 2, 3) ve `modes.rigor`'ı onaylar.
2. A0 komutları çalıştırılır: `/design-review` → `/review-all-gdds` → eksik GDD'ler.
3. Motor kararı için technical-director değerlendirmesi (`/setup-engine`).
4. Dilim başlangıcında `production/milestones/m1-vertical-slice.md` kesinleştirilir, `/sprint-plan`.

## Açık sorular

1. Çalışma temposu tam zamanlı mı, yarı zamanlı mı? (Tüm süreler buna göre ×1 ya da ×2.)
2. Hedef yayın tarihi ya da dış bir son tarih (yarışma, fuar, yatırımcı) var mı?
3. Kapalı test için oyuncu kaynağı (arkadaş çevresi, topluluk, Discord) hazır mı?
