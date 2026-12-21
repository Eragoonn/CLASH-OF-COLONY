# Ortak tasarım brifi (21 Ara 2026) — tüm tasarım ajanları için

Bu dosya, CLASH OF COLONY tasarım paketini yazan tüm ajanların ortak kaynağıdır.
Tüm dokümanlar **Türkçe** yazılır. Şablon başlıkları Türkçe + parantez içinde İngilizce
olabilir (ör. `## 1. Genel Bakış (Overview)`), böylece studio araçları başlıkları bulabilir.

## Kaynaklar (önce oku)
- `design/narrative/hikaye-taslagi-v0.1.md` — hikaye, ekonomi, UI paletleri, uçuş hissi ölçümleri
- `prototypes/kademe-kaptani-concept/index.html` ve `README.md` — oynanabilir demo v0.2 (mevcut değerler)
- `.claude/docs/templates/` — ilgili şablonlar

## Oyun özeti
Dikey (9:16) mobil roket + koloni oyunu. Oyuncu Liman'dan roket kaldıran bir Kaptan. Başta kalıcı
rota seçer: Ay (Selen Birliği) ya da Mars (Kızıl Öncüler). Çekirdek: zamanlama halkasıyla kademe
ayırma + ayrılan iticiyi piste geri indirme. Kolonide maden toplanır, Dünya'ya roketle satılır;
Dünya'dan malzeme ve insan getirilir, koloni büyür. Haftada bir Kervansaray geçişinde isteğe bağlı
yağma etkinliği (Açık/Sessiz Sinyal).

## Kullanıcının KESİN kararları (değiştirme)
- Ay → Lunait, Mars → Marsiyum madeni. 1 Lunait = 1 Marsiyum = 10 coin, sabit fiyat, piyasa yok.
- İki yönlü sefer: Koloni→Dünya maden (sağlam ulaşırsa yüklü coin ödemesi), Dünya→Koloni malzeme
  ve insan. Roket sağlam ulaşmazsa roket stoktan düşer, yük ve yakıt ücreti kaybolur.
- Roketler coin ile satın alınıp sahip olunur; patlayan roket stoktan düşer. Her sefer için ayrıca
  yakıt ücreti (coin).
- Her oyuncuda patlasa da düşmeyen 1 sabit temel roket + 1 sabit temel itici.
- İticiler her iki yönde sağlam inmeli; inemezse patlar, stoktan düşer (temel hariç). Her itici
  5 kullanımlık; ömrü dolunca coin ile yenilenir ya da satılır.
- Roket ve iticiler çeşitli ve yükseltilebilir.
- Ay ve Mars fırlatma aşaması BİREBİR aynı; gerçek mesafe/süre/ekstra risk yok. Taraflar hikaye,
  görsel ve koloni içeriğiyle ayrışır.
- Ton: sıcak, esprili, aile dostu. Kimse ölmez; patlayan şey hep roket/itici.
- UI: Ay = uzay mavisi + ay grisi; Mars = kızıl tozlu. Paletler hikaye dokümanında (hex değerleri
  kesin kabul edilir). Tür düzeni (dikey ekran, üstte büyük skor, rozet sol üst, coin sağ üst,
  roket yanında halka) alınır; arka plan, ikon, rozet, çizim tarzı ÖZGÜN olur.
- Referans oyun yalnızca tür/mekanik ilhamı. Adını, görselini, hikayesini,
  isimlerini KOPYALAMA; dokümanlarda bu oyunun adını anma, "türün alışık düzeni" de.
- Yazı tipleri: sayılar Russo One, metin Baloo 2. Halka renkleri iki tarafta aynı (yeşil kusursuz,
  sarı iyi, kırmızı geç).

## Henüz onaylanmamış öneriler (kullanılabilir, "öneri" diye işaretle)
- Lunait/Marsiyum lore'u, roket sınıfları Serçe/Atmaca/Kartal, yükseltme listesi (motor, yakıt
  tankı, ısı kalkanı, iniş bacakları, kargo bölmesi).
- Demo değerleri: başlangıç 300 coin + 40 maden; Serçe/Atmaca/Kartal 250/600/1200 coin, 4/5/6
  kademe; yakıt 30/50/80; itici 200 coin (yenile 120, sat 50); malzeme 5 coin/birim.

## Açık sorular — önerilen varsayımlar (dokümanlarda "Önerilen varsayım, onay bekliyor" diye işaretle)
1. Yağmanın sertliği → insansız dron/kargo yağması; kimse zarar görmez (tonla uyumlu).
2. Dünya'nın durumu → kriz sonrası ama umutlu; karamsarlık yok, esprili.
3. İsimler → şimdilik Türkçe; metinler yerelleştirmeye hazır yazılır (global pazara açık).
4. Kervansaray/Mimar gizemi → kalır, sezon kancası olarak.
5. Motor/teknoloji seçilmedi (`/setup-engine` yapılmadı) → dokümanlar motordan bağımsız.
6. Platform → mobil (dikey), çevrimiçi haftalık etkinlik var; para kazanma modeli açık soru
   (öneri olarak yaz, karar verme).

## Ortak sayısal iskelet (TÜM ajanlar bunu kullanır; sahibi economy-designer)
- **Kaptan rütbesi:** 1–30. seviye, deneyim (XP) sefer başarısından gelir. Rütbe adları öneri.
- **Koloni seviyesi:** 1–10. Dünya→Koloni seferleriyle gelen malzeme ve insanla yükselir.
  Demo: Seviye 1 = 12 kolonist, 120 malzeme hedefi.
- **Roket sınıfları:** Serçe (Seviye 1, temel roket), Atmaca (açılış Kaptan rütbesi 5),
  Kartal (açılış Kaptan rütbesi 12). Kademe 4/5/6.
- **Kervansaray yağması:** Kaptan rütbesi 8'de açılır.
- Başka bir ajan bir sayıya ihtiyaç duyarsa bu iskeleti kullanır, yeni sayı uydurmaz;
  ayrıntı için `design/gdd/economy.md` ve `design/gdd/progression.md`'ye atıf yapar.

## Kurallar
- Yalnızca sana verilen dosya yollarına YENİ dosya yaz. Başka dosyaya dokunma, commit atma.
- Her dokümanın başına: durum (Taslak v0.1), tarih (2026-12-21), sahip ajan, bağımlı dokümanlar.
- Kısa ve net yaz: tablolar ve maddeler. Her doküman en fazla ~350 satır.
- Her dokümanın sonunda "Açık sorular" bölümü olsun.
