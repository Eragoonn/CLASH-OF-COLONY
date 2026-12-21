<!-- PROTOTYPE - NOT FOR PRODUCTION -->
# Kademe Kaptanı — CLASH OF COLONY oynanabilir demo v0.2

Tek dosyalık 2D canvas prototipi (harici kütüphane yok, yalnızca Google Fonts). Dikey mobil
roket ve koloni oyununun çekirdek döngüsünü test eder.

## Test edilen hipotez

Zamanlama halkasıyla kademe ayırma + iticiyi piste geri indirme, roket/itici kaybının gerçek
bir ekonomik bedeli olduğunda (coin, yakıt, stok) tekrar tekrar oynamaya değer bir çekirdek
döngü oluşturur mu?

## Nasıl çalıştırılır

`index.html` dosyasını herhangi bir tarayıcıda açın (telefon ya da dar pencere önerilir).
Kurulum veya derleme gerekmez. Yazı tipleri için internet bağlantısı gerekir; bağlantı yoksa
sistem yazı tipine düşer.

Hızlı test için URL parametreleri: `?side=moon` ya da `?side=mars`, `&scr=hub`, `&scr=launch`,
`&scr=route`.

## İçerik

- Rota seçimi: Ay (Selen Birliği, mavi-gri arayüz) ya da Mars (Kızıl Öncüler, kızıl tozlu arayüz)
- Koloni merkezi: maden (Lunait / Marsiyum), coin, hangar (roket ve itici stoğu)
- Fırlatma: 4–6 kademeli zamanlama halkası (yeşil kusursuz, sarı iyi, kırmızı geç)
- İtici geri iniş yanışları; başarısız inişte itici patlar ve stoktan düşer
- v0.2 uçuş hissi: ateşleme bekleyişi, yumuşak hız eğrisi, kamera takibi ve uzaklaşma, eğik
  yörünge, iz, varış sinematiği

Demodaki varsayılan değerler (onaylanmamış, ayarlanabilir): başlangıç 300 coin + 40 maden;
Serçe/Atmaca/Kartal roketleri 250/600/1200 coin, yakıt 30/50/80; itici 200 coin (yenile 120,
sat 50); malzeme 5 coin/birim; 1 maden = 10 coin.

## Durum

Devam ediyor (in-progress). Hikaye ve tasarım kararları:
[`design/narrative/hikaye-taslagi-v0.1.md`](../../design/narrative/hikaye-taslagi-v0.1.md).

## Bulgular

Henüz oyun testi yapılmadı. Uçuş hissi için referans ölçümleri hikaye dokümanının
"Uçuş hissi: referans ölçümleri" bölümünde.

## Not

Bu bir prototiptir: değerler koda gömülüdür ve kod üretime taşınmaz. Proje motoru seçildiğinde
(`/setup-engine`) oyun üretim standartlarına göre yeniden yazılır.
