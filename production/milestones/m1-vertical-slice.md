# Milestone: M1 — Dikey Dilim (Vertical Slice)

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** producer
> **Bağımlı dokümanlar:** `production/roadmap.md` (A3), `design/gdd/launch-and-landing.md`,
> `design/gdd/economy.md`, `design/gdd/progression.md`, `design/gdd/difficulty-curve.md`,
> `design/narrative/story-arc.md` (§4), `design/art/art-bible.md`, `design/art/object-catalog.md`,
> `design/ux/screens.md`, `design/ux/hud.md`, `design/ux/ui-components.md`
> **Kaynak demo:** `prototypes/kademe-kaptani-concept/` (v0.2 — kod taşınmaz, yalnızca değerler ve his referansı)

## Overview

- **Target Date**: 2027-03-26 (beklenen; aralık 2027-03-01 – 2027-04-16). Başlangıç A2 çıkışına
  bağlı (beklenen 2027-02-01). Tek kişi, tam zamanlı varsayımı.
- **Type**: Vertical Slice
- **Duration**: 8 hafta (6–10)
- **Number of Sprints**: 4 × 2 hafta

**Başlama ön koşulları (hepsi gerekli):** Roadmap §3 P0 soruları cevaplandı · motor seçildi ve hedef
telefonda boş sahne çalışıyor · Hangar, Sefer yönetimi ve Koloni GDD'lerinin MVP alt kümesi yazıldı ·
fırlatma, koloni, Hangar, sefer sonu UX özellikleri hazır.

## Milestone Goal

Tek tarafla (taraf: Roadmap Soru 1, kullanıcı seçer) tam bir döngüyü **üretim kalitesinde ve gerçek
telefonda** göstermek: eğitim fırlatması → koloni → Hangar → iki yönlü sefer → sefer sonu → koloni
seviye atlama. Üç soruyu cevaplar: (1) demodaki eğlence, gerçek ekonomik bedel ve üretim sanatıyla
korunuyor mu? (2) seçilen motor ve mimari bu oyuna uygun mu? (3) tek kişinin gerçek üretim hızı ne —
MVP (A4) süresi bu hızla yeniden tahmin edilir.

## Success Criteria

- [ ] `/vertical-slice` kararı **PROCEED** (PIVOT → GDD/mimari revizyonu, KILL → kullanıcıyla yeniden kapsam)
- [ ] `launch-and-landing.md` AC-01 – AC-11 otomatik birim testlerinde geçiyor
- [ ] `economy.md` kesin kuralları birim testli: sağlam varışta ödeme; kayıpta roket/itici stoktan düşer, yük ve yakıt kaybolur; temel roket/itici hiç düşmez; itici 5 kullanım
- [ ] En az 5 dış oyuncuyla oyun testi: PX-01 ≥ %70, PX-02 ≥ %80, PX-04 ≥ %60 (`/playtest-report`)
- [ ] Yeni oyuncu ilk 10 dakikada yardımsız olarak eğitim fırlatmasını, bir Dünya→Koloni ve bir Koloni→Dünya seferini tamamlıyor (≥ 4/5 oyuncu)
- [ ] İlk 20 sefer simülasyonunda çıkmaz yok (`economy.md` Ek A; `/balance-check`)
- [ ] Dokunulan her ekranın ekran görüntüsü `production/qa/evidence/` altında saklı
- [ ] Gerçek hız ölçüldü (tamamlanan hikaye/sprint) ve roadmap A4–A7 süreleri `/estimate` ile güncellendi
- [ ] All S1 and S2 bugs resolved
- [ ] Performance within budget on target hardware (aşağıdaki kalite kapıları)
- [ ] Build stable for 3 consecutive days (günlük oyun testi oturumunda çökme yok)

## Feature List

Sahip sütunu, işi yürütecek studio ajanını gösterir; tüm işi tek geliştirici (kullanıcı) onaylar.

### Must Ship (Milestone Fails Without These)

| Feature | Design Doc | Owner | Sprint Target | Status |
|---------|-----------|-------|--------------|--------|
| Fırlatma durum makinesi + kademe halkası (Serçe, 4 kademe), zaman damgalı notlama | `launch-and-landing.md` §3.2–3.3, §4.1–4.4 | gameplay-programmer | S1 | Başlamadı |
| İtici inişi + itici ömrü (5 kullanım), temel roket/itici güvencesi | `launch-and-landing.md` §3.4–3.5, §4.6; `economy.md` §3.4 | gameplay-programmer | S1 | Başlamadı |
| Veri odaklı ayar dosyası (halka, fiyatlar, XP — koda gömülü değer yok) | `launch-and-landing.md` §7; `economy.md` §7 | lead-programmer | S1 | Başlamadı |
| Ekonomi çekirdeği: coin, maden, yakıt ücreti, sabit fiyat (1 maden = 10 coin) | `economy.md` §3.1–3.2, §4 | systems-designer → gameplay-programmer | S1–S2 | Başlamadı |
| İki yönlü sefer: Koloni→Dünya maden, Dünya→Koloni malzeme + insan; kayıp kuralları | `economy.md` §3.2; Sefer yönetimi GDD (A0'da yazılacak) | gameplay-programmer | S2 | Başlamadı |
| Hangar: ikinci Serçe ve itici satın al, itici yenile/sat, onay diyaloğu | Hangar GDD (A0); `screens.md` S4; `ui-components.md` §9 | ui-programmer | S2 | Başlamadı |
| Koloni merkezi: maden kuyusu, coin/maden sayaçları, koloni seviye 1 → 2 | Koloni + Maden kuyusu GDD (A1); `progression.md` §3.3; `screens.md` S3 | ui-programmer | S2–S3 | Başlamadı |
| Fırlatma HUD'u (skor üstte, rozet sol üst, coin sağ üst, halka roket yanında) | `hud.md` §3–6 | ui-programmer | S1–S2 | Başlamadı |
| Sefer sonu ekranı (not özeti, coin, stok değişimi, KOLONİYE DÖN / TEKRAR FIRLAT) | `screens.md` S7 | ui-programmer | S2 | Başlamadı |
| Seçilen tarafın paleti + yazı tipleri (Russo One / Baloo 2) + halka renkleri ve ikincil işaretler (desen/kontur) | `art-bible.md` §4, §7; `ui-components.md` §1 | technical-artist | S2–S3 | Başlamadı |
| Seçilen tarafın üretim kalitesinde görselleri: Serçe, itici (aşınma), rampa/pist, 2 koloni binası, maden ikonu, patlama/duman efekti, arka plan | `object-catalog.md` §1, 3, 4, 5, 6, 9; `art-bible.md` §8 | art-director | S2–S4 | Başlamadı |
| Eğitim fırlatması + Bölüm 0–1 PUSULA/telsiz metinleri (kayıp yok) | `story-arc.md` §2, §4; `difficulty-curve.md` (Onboarding) | writer | S3 | Başlamadı |
| Yerel kayıt/yükleme (stok, coin, koloni, rütbe) | Kayıt GDD/ADR (A2) | gameplay-programmer | S3 | Başlamadı |
| Gerçek telefonda derleme (Android + iOS'tan en az biri, tercihen ikisi) | ADR (A2) | devops-engineer | S1 (boru hattı), S4 (son) | Başlamadı |

### Should Ship (Planned but Cuttable)

| Feature | Design Doc | Owner | Sprint Target | Cut Impact | Status |
|---------|-----------|-------|--------------|-----------|--------|
| Atmaca (5 kademe) + Kaptan rütbesi 1–5 XP ve açılış | `progression.md` §3.1–3.2, §3.5 | gameplay-programmer | S3 | Sınıf ilerlemesi ve zorluk eğrisi dilimde test edilemez | Başlamadı |
| Rota seçimi ekranı (S2) iki kartla, diğer tarafın yalnızca kartı | `screens.md` S2 | ui-programmer | S3 | Kalıcı seçim anı ölçülemez | Başlamadı |
| İkinci tarafın palet tokenları (tema değişimi, görseller değil) | `art-bible.md` §4; `ui-components.md` §1 | technical-artist | S3 | Token mimarisinin iki tarafı taşıdığı kanıtlanmaz | Başlamadı |
| Temel ses efektleri (ateşleme, KUSURSUZ/İYİ/GEÇ, ayrılma, iniş, patlama) | Ses GDD yok — `/team-audio` kısa brif | sound-designer | S3–S4 | His testi sessiz yapılır; PX-04 düşük çıkabilir | Başlamadı |
| Ayarlar: ses, titreşim, "rahat halka", renk körü deseni | `screens.md` S10; `difficulty-curve.md` (Erişilebilirlik) | accessibility-specialist | S4 | Erişilebilirlik borcu MVP'ye kayar | Başlamadı |
| Kayıp serisi koruması + çaylak güvencesi | `difficulty-curve.md`; `economy.md` §3.8 | systems-designer | S3 | İlk kayıp acısı korumasız test edilir | Başlamadı |
| Analitik olay günlüğü (yerel dosya): sefer sonucu, not dağılımı, kayıp | `economy.md` (sağlık ölçütleri) | analytics-engineer | S4 | Oyun testi yalnızca gözlem + anketle | Başlamadı |

### Stretch Goals (Only if Ahead of Schedule)

| Feature | Design Doc | Owner | Value Add |
|---------|-----------|-------|----------|
| Koloni seviye 3 + üçüncü bina | `progression.md` §3.3–3.4 | gameplay-programmer | Koloni katmanının derinliği hakkında erken sinyal |
| Bir yükseltme (motor) | `progression.md` §3.6 | systems-designer | Hangar'da "güçlenme" hissinin ilk testi |
| Bölüm 2–3 metinleri (ilk satış, "her itici değerli") | `story-arc.md` §2 | writer | Hikaye-mekanik uyumunun daha uzun testi |
| İkinci tarafın Serçe + arka plan görselleri | `object-catalog.md` §1 | art-director | MVP sanat hızının ölçümü |
| PAYLAŞ butonu | `screens.md` S7 | ui-programmer | Paylaşım kancası ön testi |

## Quality Gates

| Gate | Threshold | Measurement Method |
|------|-----------|-------------------|
| Crash rate | 0 çökme / 30 dk oturum (5 test oyuncusu) | Oyun testi oturumu + motor günlüğü |
| Frame rate | ≥ 60 FPS orta seviye referans telefonda, ≥ 30 FPS düşük seviye telefonda | `/perf-profile` |
| Load time | Soğuk açılış < 5 sn; fırlatmaya geçiş < 1 sn | Otomatik zamanlama |
| Girdi doğruluğu | 30 ve 60 FPS'te aynı dokunuş = aynı not (AC-11) | Birim testi |
| Critical bugs | 0 open S1 | Hata listesi (`/bug-triage`) |
| High-severity bugs | 0 open S2 | Hata listesi |
| Test coverage | Fırlatma ve ekonomi formül modüllerinde AC'lerin %100'ü testli; diğer mantık ≥ %60 | Test çerçevesi raporu |
| Görsel kanıt | Her dokunulan ekran için saklı ekran görüntüsü | `production/qa/evidence/` |
| Kontrast | Metin ≥ 4,5:1; halka dilimleri renk + desenle ayrışır | `art-bible.md` §4.6–4.7; `/ux-review` |
| Uygulama boyutu | < 150 MB (dilim) | Derleme çıktısı |

## Risk Register

| Risk | Probability | Impact | Mitigation | Owner | Status |
|------|------------|--------|-----------|-------|--------|
| Motor öğrenme eğrisi S1'i yutar | Orta | Yüksek | A2'de boş sahne + ilk test şartı; S1'de yalnızca fırlatma çekirdeği | technical-director | Açık |
| Üretim kalitesinde sanat tek kişiye 8 haftada sığmaz | Yüksek | Orta | Varlık listesi `/asset-spec` ile S1'de sayılır; yalnızca tek taraf; stretch'te ikinci taraf | art-director | Açık |
| Koloni GDD'si A1'de yetişmez, koloni ekranı belirsiz kalır | Orta | Yüksek | Koloni seviye 1→2 dilim için asgari; Soru 2 cevabı ön koşul | game-designer | Açık |
| Demodaki uçuş hissi yeniden yazımda kaybolur | Orta | Yüksek | Demo yan yana karşılaştırma; `hikaye-taslagi-v0.1.md` uçuş hissi ölçümleri kabul referansı | gameplay-programmer | Açık |
| Dış test oyuncusu bulunamaz | Orta | Orta | S2'de 5 kişilik liste; dahili test dağıtımı (mağaza test kanalı) S3'te hazır | producer | Açık |
| Cihaz dokunma gecikmesi notları bozar | Orta | Orta | Zaman damgalı notlama; düşük seviye cihazda S2'de erken test | gameplay-programmer | Açık |
| Kapsam kayması (yeni özellik isteği) | Yüksek | Orta | Yeni istek = Should/Stretch'ten eşit kesme; sprint sonunda `/scope-check m1-vertical-slice` | producer | Açık |

## Dependencies

### Internal Dependencies

| Feature | Depends On | Owner of Dependency | Status |
|---------|-----------|-------------------|--------|
| Tüm uygulama işleri | Motor seçimi + mimari + test altyapısı (A2) | technical-director | Bekliyor |
| İki yönlü sefer | Sefer yönetimi GDD'si (#6) | game-designer | Yazılmadı |
| Hangar | Hangar / Envanter GDD'si (#5) | game-designer | Yazılmadı |
| Koloni merkezi | Koloni (#9) + Maden kuyusu (#7) GDD'leri; Roadmap Soru 2 | game-designer | Yazılmadı |
| Eğitim fırlatması | Roadmap Soru 12, 13 cevapları | kullanıcı | Bekliyor |
| HUD ve ekranlar | UX özellikleri (`/ux-design`) + Soru 7, 8 cevapları | ux-designer | Taslak v0.1 |
| Görseller | Art bible onayı + taraf seçimi (Soru 1) | art-director | Taslak v0.1 |
| Kayıt/yükleme | Kayıt ADR'si | lead-programmer | Bekliyor |

### External Dependencies

| Dependency | Provider | Status | Risk if Delayed |
|-----------|---------|--------|----------------|
| Russo One / Baloo 2 yazı tipleri (açık lisans, pakete gömülü) | Google Fonts | Mevcut | Düşük — lisans dosyası pakete eklenmeli |
| Test telefonları (orta + düşük seviye; Android ve/veya iOS) | Kullanıcı | Bilinmiyor | Yüksek — performans kapısı ölçülemez |
| Mağaza geliştirici hesapları (dahili test dağıtımı için) | Uygulama mağazaları | Açılmadı | Orta — test APK/derleme elle dağıtılabilir |
| 5+ dış test oyuncusu | Kullanıcının çevresi / topluluk | Bilinmiyor | Orta — PX kriterleri ölçülemez |

## Review Schedule

| Date | Review Type | Attendees |
|------|-----------|-----------|
| 2027-02-12 (Hafta 2, S1 sonu) | Erken kontrol: fırlatma + iniş gerçek telefonda | Kullanıcı, producer, technical-director |
| 2027-02-26 (Hafta 4, S2 sonu) | Ara gözden geçirme: döngü uçtan uca (placeholder sanatla); `/scope-check` | Kullanıcı, producer, game-designer, art-director |
| 2027-03-19 (Hafta 7) | Ön değerlendirme: dış oyun testi, kalite kapıları | Kullanıcı, producer, qa-lead |
| 2027-03-26 (Hafta 8) | Milestone değerlendirmesi: `/vertical-slice`, `/milestone-review`, `/retrospective`, `/gate-check pre-production` | Kullanıcı, producer, creative-director, technical-director |

> Tarihler beklenen başlangıca (2027-02-01) göre; A2 kayarsa hepsi aynı miktarda kayar.
