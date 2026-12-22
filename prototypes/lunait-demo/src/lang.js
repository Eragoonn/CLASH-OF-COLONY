// PROTOTYPE - NOT FOR PRODUCTION
// ---------- dil: ekrandaki Türkçe yazı sözlükteki karşılığıyla değişir ----------
// # sayı, @ gezegen ya da roket adı, ’e ise adın "-e" ekli halidir. Çeviriler örnektir, yayından önce anadili konuşan biri okur.
const NAMES = { Yosun: ['Mossy', 'الطحلب'], Kumul: ['Dune', 'الكثبان'], Buzul: ['Frost', 'الجليد'], Mantar: ['Shroom', 'الفطر'], Köz: ['Ember', 'الجمر'], Halka: ['Ringo', 'الحلقة'], Pamuk: ['Cotton', 'القطن'], Dişli: ['Gear', 'الترس'], Kristal: ['Crystal', 'الكريستال'], Ay: ['the Moon', 'القمر'], Serçe: ['Sparrow', 'العصفور'], Atmaca: ['Hawk', 'الباشق'], Kartal: ['Eagle', 'النسر'], Albatros: ['Albatross', 'القطرس'], Kondor: ['Condor', 'الكندور'], Anka: ['Phoenix', 'العنقاء'] };
const DICT = `
Rampa hazırlanıyor|Preparing the pad|نجهّز منصة الإطلاق
Hoş geldin, Kaptan|Welcome, Captain|أهلًا بك أيها القبطان
Hemen oyna, hesabını istediğin zaman bağla.|Play now, link your account any time.|العب الآن واربط حسابك متى شئت.
Misafir olarak oyna|Play as guest|العب كضيف
Google ile devam et|Continue with Google|المتابعة عبر Google
Apple ile giriş yap|Sign in with Apple|تسجيل الدخول عبر Apple
Devam ederek|By continuing you accept the|بالمتابعة أنت توافق على
Kullanım Koşulları|Terms of Use|شروط الاستخدام
ve|and the|و
Gizlilik Politikası|Privacy Policy|سياسة الخصوصية
nı kabul edersin.|.|.
Kaptan|Captain|القبطان
İlk Kaptan|First Captain|القبطان الأول
İlk uçuşun|First flight|رحلتك الأولى
En iyi #|Best #|الأفضل #
Reklam|Ad|إعلان
Üst banner alanı (AdMob)|Top banner space (AdMob)|مساحة الإعلان
Günlük ödül|Daily reward|المكافأة اليومية
Gezegenler|Planets|الكواكب
Reklam izle +#|Watch ad +#|شاهد إعلانًا +#
İlk gezegenine in|Land on your first planet|اهبط على أول كوكب
Bütün üsler kuruldu|All bases are built|اكتملت كل القواعد
@’e in|Land on @|اهبط على @
@ üssünü kur|Build the @ base|ابنِ قاعدة @
# km|# km|# كم
Bekleyen kazanç|Pending earnings|أرباح معلّقة
# uçuş, bağlantı bekliyor|# flights, waiting for connection|# رحلات بانتظار الاتصال
YÜKLE VE UÇ|LOAD AND FLY|حمّل وانطلق
@: # astronot, # malzeme yeri|@: # astronauts, # crates|@: # رواد فضاء، # صناديق
Roketler|Rockets|الصواريخ
Yükselt|Upgrade|الترقيات
Sıralama|Ranking|الترتيب
Mağaza|Shop|المتجر
İnternet yok, uçmaya devam!|No internet, keep flying!|لا يوجد إنترنت، تابع الطيران!
Kazancın saklanır, bağlantı gelince eklenir.|Your earnings are saved and added when you reconnect.|نحفظ أرباحك ونضيفها عند عودة الاتصال.
Seçili|Selected|مختار
Rampada|On the pad|على المنصة
Seç|Select|اختر
Kazanç x#|Earnings x#|الأرباح x#
İyi bir uçuşta @ gezegenine kadar çıkar.|A good flight reaches @.|الرحلة الجيدة تصل إلى @.
İyi bir uçuşta @ gezegenine kadar çıkar. # kademeye kadar büyür.|A good flight reaches @. Grows up to # stages.|الرحلة الجيدة تصل إلى @. يكبر حتى # مراحل.
astronot yeri|astronaut seats|مقاعد الرواد
malzeme yeri|crate slots|أماكن الصناديق
itiş|thrust|الدفع
YÜKSELT|UPGRADE|ترقية
Bu roketle uçuyorsun|You fly this rocket|أنت تطير بهذا الصاروخ
RAMPAYA ÇIKAR|MOVE TO THE PAD|انقله إلى المنصة
Satın al ve rampaya çıkar|Buy and move to the pad|اشترِه وانقله إلى المنصة
# coin eksik, mağazaya bak|# coins short, visit the shop|تنقصك # عملة، زر المتجر
@ yükseltmeleri|@ upgrades|ترقيات @
Yalnız bu roket için geçerli. İyi bir uçuş:|For this rocket only. A good flight:|لهذا الصاروخ فقط. الرحلة الجيدة:
Roket büyür ve daha yükseğe çıkar|The rocket grows and flies higher|يكبر الصاروخ ويصل أعلى
@ artık # kademeli!|@ now has # stages!|أصبح لدى @ عدد # مراحل!
kademe|stages|مراحل
Motor|Engine|المحرك
İlk ayrılan itici daha güçlü iter|The first booster pushes harder|المعزّز الأول يدفع بقوة أكبر
Zamanlama bilgisayarı|Timing computer|حاسوب التوقيت
İyi, harika ve mükemmel dilimleri genişletir|Widens the good, great and perfect zones|يوسّع مناطق جيد ورائع ومثالي
İniş yakıtı|Landing fuel|وقود الهبوط
İticiye daha çok manevra payı|More room to steer the booster|مجال أكبر لتوجيه المعزّز
Isı kalkanı|Heat shield|الدرع الحراري
Atmosfere girişte daha az ısınma|Less heat on re-entry|حرارة أقل عند دخول الغلاف الجوي
İniş takımı|Landing gear|أرجل الهبوط
Sert inişi affeder|Forgives hard landings|تتحمّل الهبوط القاسي
Yük bölmesi|Cargo bay|حجرة الحمولة
Seviye başına +# astronot, +# malzeme|+# astronaut, +# crates per level|+# رائد و+# صندوق لكل مستوى
Tam|Max|الأقصى
Roketi yükle|Load the rocket|حمّل الصاروخ
Tam doldur|Fill up|املأ الكل
Astronot|Astronauts|رواد الفضاء
Malzeme|Supplies|المؤن
İlki bedava, sonraki # coin|First is free, then # coins|الأول مجاني، ثم # عملة
Sandık başına # coin|# coins per crate|# عملات للصندوق
İndiğin gezegen ne öder?|What does each planet pay?|كم يدفع كل كوكب؟
KALKIŞ|LAUNCH|انطلاق
İlk yükün bizden|Your first cargo is on us|حمولتك الأولى علينا
Yükleme gideri # coin|Loading cost # coins|تكلفة التحميل # عملة
# km, ödeme x#|# km, pays x#|# كم، الدفع x#
İlk Lunait burada|The first Lunait is here|أول لونايت هنا
Üs kuruldu ✓|Base built ✓|اكتملت القاعدة ✓
km yükseklik|km altitude|كم ارتفاع
teslimat ödemesi|delivery pay|أجر التوصيل
iniş yaptın|landings|مرات الهبوط
@ üssü|@ base|قاعدة @
Üs kuruldu. Buradaki astronotlar sen yokken de coin kazandırır.|Base built. The astronauts here earn coins while you are away.|اكتملت القاعدة. الرواد هنا يكسبون العملات في غيابك.
Üs tamamlanınca bir kez|A finished base pays|عند اكتمال القاعدة تحصل على
# coin|# coins|# عملة
verir ve gezegende kalıcı olarak görünür.|once and stays on the planet.|مرة واحدة، وتبقى على الكوكب.
Rampaya dön|Back to the pad|العودة إلى المنصة
Görev başarılı!|Mission complete!|نجحت المهمة!
Yük @’e ulaştı, itici merkeze indi.|Cargo reached @, booster landed dead centre.|وصلت الحمولة إلى @ وهبط المعزّز في المركز.
Yük @’e ulaştı, itici piste indi.|Cargo reached @, booster landed on the pad.|وصلت الحمولة إلى @ وهبط المعزّز على المنصة.
Yük @’e ulaştı, itici pistin kenarına indi.|Cargo reached @, booster landed on the edge.|وصلت الحمولة إلى @ وهبط المعزّز على الحافة.
Yük @’e ulaştı, itici sert indi.|Cargo reached @, booster landed hard.|وصلت الحمولة إلى @ وكان هبوط المعزّز قاسيًا.
Yük @’e ulaştı, itici pistin dışına indi.|Cargo reached @, booster missed the pad.|وصلت الحمولة إلى @ وهبط المعزّز خارج المنصة.
Yük @’e ulaştı, itici kaybedildi.|Cargo reached @, the booster was lost.|وصلت الحمولة إلى @ وفُقد المعزّز.
Halka ödülleri|Ring rewards|مكافآت الحلقات
İtici inişi|Booster landing|هبوط المعزّز
İtici inişi, # metre|Booster landing, # metres|هبوط المعزّز، # متر
@ çarpanı x#|@ bonus x#|مضاعف @ x#
@ teslimatı x#|@ delivery x#|توصيل @ x#
@ üssü kuruldu|@ base built|اكتملت قاعدة @
Kazanç|Earned|الأرباح
Yükleme gideri #, kâr #|Loading cost #, profit #|تكلفة التحميل #، الربح #
Yükleme gideri yok|No loading cost|بلا تكلفة تحميل
Yeni rekor: # km|New record: # km|رقم قياسي: # كم
# KAT AL: #|GET x#: #|خذ x#: #
Kısa bir reklam izle|Watch a short ad|شاهد إعلانًا قصيرًا
# coin al ve devam et|Take # coins and continue|خذ # عملة وتابع
İnternet gelince cüzdanına eklenir.|Added to your wallet when you reconnect.|تُضاف إلى محفظتك عند عودة الاتصال.
Roket patladı|The rocket exploded|انفجر الصاروخ
Astronotlar paraşütle güvenle indi. @ hâlâ senin.|The astronauts parachuted to safety. You still own @.|هبط الرواد بالمظلات بأمان. ما زال @ ملكك.
Astronotlar paraşütle güvenle indi. @ hâlâ senin, yükleme gideri yandı.|The astronauts parachuted to safety. You still own @, the loading cost is lost.|هبط الرواد بالمظلات بأمان. ما زال @ ملكك، وضاعت تكلفة التحميل.
Halka ve itici ödülü|Ring and booster rewards|مكافأة الحلقات والمعزّز
Yanan yükleme gideri|Lost loading cost|تكلفة التحميل الضائعة
TEKRAR UÇ|FLY AGAIN|طِر مجددًا
Reklam izle, # coini kurtar|Watch an ad, save # coins|شاهد إعلانًا وأنقذ # عملة
Tekrar hoş geldin!|Welcome back!|أهلًا بعودتك!
Sen yokken gezegenlerdeki astronotların çalıştı.|Your astronauts kept working while you were away.|عمل روادك على الكواكب في غيابك.
astronot|astronauts|رواد
gezegen|planets|كواكب
çalışma|of work|من العمل
# saat|# hours|# ساعات
# dk|# min|# دقيقة
# coin al|Take # coins|خذ # عملة
Her gün gel, yedinci gün sandığı aç.|Come back every day, open the chest on day seven.|عُد كل يوم وافتح الصندوق في اليوم السابع.
#. gün|Day #|اليوم #
Alındı|Taken|تم
Yarın tekrar gel|Come back tomorrow|عُد غدًا
Dünya sıralaması|World ranking|الترتيب العالمي
Bu hafta|This week|هذا الأسبوع
Tüm zamanlar|All time|كل الأوقات
Hafta # gün # saat sonra biter|Week ends in # days # hours|ينتهي الأسبوع بعد # أيام و# ساعات
Hafta # saat sonra biter|Week ends in # hours|ينتهي الأسبوع بعد # ساعات
Bugüne kadarki en yüksek uçuşlar|The highest flights so far|أعلى الرحلات حتى الآن
Sen|You|أنت
Bir gezegene in, sıralamaya gir.|Land on a planet to enter the ranking.|اهبط على كوكب لتدخل الترتيب.
Öteki oyuncular örnektir.|The other players are examples.|اللاعبون الآخرون مجرد أمثلة.
Reklamları kaldır|Remove ads|إزالة الإعلانات
Üst banner kalıcı olarak kalkar. Ödüllü reklamlar isteğe bağlı kalır.|The top banner is gone for good. Reward ads stay optional.|يختفي الشريط العلوي نهائيًا، وتبقى إعلانات المكافأة اختيارية.
Ücretsiz coin|Free coins|عملات مجانية
Kısa bir reklam izle, bugün # hakkın var|Watch a short ad, # left today|شاهد إعلانًا قصيرًا، بقي # اليوم
Yarın # yeni hakkın olacak|You get # more tomorrow|لديك # أخرى غدًا
Coin paketleri|Coin packs|حزم العملات
Çok alınan|Popular|الأكثر شراءً
En avantajlı|Best value|أفضل قيمة
Fiyatlar örnektir, bu demoda gerçek para alınmaz.|Prices are examples, this demo takes no real money.|الأسعار أمثلة، ولا يُدفع مال حقيقي في هذا العرض.
Satın almaları geri yükle|Restore purchases|استعادة المشتريات
# coin kazan|Earn # coins|اربح # عملة
Kısa bir reklam izle, coin hemen cüzdanına gelsin. Bugün # hakkın kaldı.|Watch a short ad and get the coins right away. # left today.|شاهد إعلانًا قصيرًا واحصل على العملات فورًا. بقي # اليوم.
REKLAM İZLE|WATCH AD|شاهد الإعلان
Şimdi değil|Not now|ليس الآن
Bu bir deneme ödemesi, gerçek para alınmaz. Oyunda burada App Store ya da Google Play penceresi açılır.|This is a test payment, no real money is taken. The real game opens the App Store or Google Play window here.|هذا دفع تجريبي بلا مال حقيقي. في اللعبة تفتح هنا نافذة App Store أو Google Play.
$# ile al|Buy for $#|اشترِ مقابل $#
Vazgeç|Cancel|إلغاء
# coin geldi!|# coins arrived!|وصلت # عملة!
Satın alman doğrulandı. Yeni bakiyen:|Purchase confirmed. New balance:|تم تأكيد الشراء. رصيدك الجديد:
HARİKA|GREAT|رائع
Reklamlar kalktı!|Ads are gone!|اختفت الإعلانات!
Üst banner artık görünmeyecek.|The top banner will not show again.|لن يظهر الشريط العلوي بعد الآن.
Ayarlar|Settings|الإعدادات
Ses|Sound|الصوت
Ses efektleri|Sound effects|المؤثرات الصوتية
Müzik|Music|الموسيقى
Titreşim|Vibration|الاهتزاز
İniş yardımı|Landing assist|مساعد الهبوط
Kapalıyken iticiyi sen indirirsin, iniş coini # kat|When off you land the booster yourself, landing coins x#|عند إيقافه تهبط بالمعزّز بنفسك، وعملات الهبوط x#
Bildirimler|Notifications|الإشعارات
Günlük ödül hazır olunca|When the daily reward is ready|عندما تجهز المكافأة اليومية
Dil|Language|اللغة
Hesap|Account|الحساب
Misafir hesap|Guest account|حساب ضيف
Telefon değişirse ilerleme taşınmaz|Progress is lost if you change phones|لا ينتقل تقدمك إلى هاتف آخر
Google hesabı bağlı|Google account linked|حساب Google مرتبط
Apple hesabı bağlı|Apple account linked|حساب Apple مرتبط
İlerlemen güvende|Your progress is safe|تقدمك محفوظ
Bağla|Link|اربط
Hesabı sil|Delete account|حذف الحساب
Demo araçları|Demo tools|أدوات العرض
Gizlilik|Privacy|الخصوصية
Koşullar|Terms|الشروط
Reklam izni|Ad consent|إذن الإعلانات
Destek|Support|الدعم
Sürüm #, demo|Version #, demo|الإصدار #، عرض تجريبي
Geç gelen ekranları hemen görmek için. Oyunun kendisinde bu sayfa olmaz.|To see late screens right away. The real game has no such page.|لرؤية الشاشات المتأخرة فورًا. لا توجد هذه الصفحة في اللعبة.
# coin ekle|Add # coins|أضف # عملة
Roketleri ve yükseltmeleri dene|Try rockets and upgrades|جرّب الصواريخ والترقيات
Her şeyi aç|Unlock everything|افتح كل شيء
Altı roket, bütün yükseltmeler|Six rockets, all upgrades|ستة صواريخ وكل الترقيات
Ay finalini göster|Show the Moon finale|اعرض نهاية القمر
İlk Lunait’in bulunduğu an|The moment the first Lunait is found|لحظة العثور على أول لونايت
Dönüş kazancını göster|Show away earnings|اعرض أرباح الغياب
# saat uzak kalmış gibi aç|As if you were away # hours|كأنك غبت # ساعات
İnterneti kapat|Turn internet off|أوقف الإنترنت
İnterneti geri aç|Turn internet on|شغّل الإنترنت
İnternetsiz oyunu dene|Try the game offline|جرّب اللعبة بلا إنترنت
Güncelleme ekranını göster|Show the update screen|اعرض شاشة التحديث
Zorunlu sürüm uyarısı|Required version notice|تنبيه الإصدار الإلزامي
Baştan başla|Start over|ابدأ من جديد
Kayıt silinir, ilk açılışa dönülür|Deletes the save and returns to the first launch|يُحذف الحفظ وتعود إلى البداية
Oyun ilk açılışta telefonun dilini seçer.|The game picks your phone's language on first launch.|تختار اللعبة لغة هاتفك عند أول تشغيل.
Sonraki güncellemede: 日本語, 한국어, Русский, Bahasa Indonesia, Italiano|In a later update: 日本語, 한국어, Русский, Bahasa Indonesia, Italiano|في تحديث لاحق: 日本語, 한국어, Русский, Bahasa Indonesia, Italiano
Hangi ilerleme kalsın?|Which progress to keep?|أي تقدم تحتفظ به؟
Bu Google hesabında başka bir kayıt var. İki cüzdan toplanmaz.|This Google account has another save. The two wallets are not added together.|في حساب Google هذا حفظ آخر. لا تُجمع المحفظتان.
Hesaptaki kayıt|Save on the account|الحفظ في الحساب
Örnek kayıt|Example save|حفظ تجريبي
# roket, # uçuş|# rockets, # flights|# صواريخ، # رحلة
Bu telefondaki kayıt|Save on this phone|الحفظ على هذا الهاتف
Bugün, #|Today, #|اليوم، #
Seçili kayıtla devam et|Continue with this save|تابع بالحفظ المختار
Seçmediğin kayıt # gün saklanır.|The other save is kept for # days.|يُحتفظ بالحفظ الآخر # يومًا.
Roketlerin, coinin ve sıralaman kalıcı olarak silinir. Google ya da Apple bağlantısı da kaldırılır.|Your rockets, coins and ranking are deleted for good. The Google or Apple link is removed too.|تُحذف صواريخك وعملاتك وترتيبك نهائيًا، ويُزال ربط Google أو Apple.
Coin|Coins|العملات
En yüksek uçuş|Highest flight|أعلى رحلة
Onay için SİL yaz|Type DELETE to confirm|اكتب «حذف» للتأكيد
Kalıcı olarak sil|Delete for good|حذف نهائي
İlerlemeni koru|Keep your progress|احفظ تقدمك
Hesabını bağla, telefonun değişse de roketlerin ve coinin seninle gelsin.|Link your account so your rockets and coins follow you to a new phone.|اربط حسابك لتنتقل صواريخك وعملاتك معك إلى أي هاتف.
Google ile bağla|Link with Google|اربط عبر Google
Apple ile bağla|Link with Apple|اربط عبر Apple
Sonra|Later|لاحقًا
Yeni sürüm hazır|New version ready|إصدار جديد جاهز
Uçmaya devam etmek için oyunu güncelle. Coinin ve roketlerin yerinde duruyor.|Update the game to keep flying. Your coins and rockets are safe.|حدّث اللعبة لتواصل الطيران. عملاتك وصواريخك في أمان.
GÜNCELLE|UPDATE|تحديث
İlk Lunait senin!|The first Lunait is yours!|أول لونايت لك!
Ay’a ulaşan ilk kaptan sensin. Bu taş, her şeyin başlangıcı.|You are the first captain on the Moon. This stone is the start of everything.|أنت أول قبطان يصل إلى القمر. هذا الحجر بداية كل شيء.
ÖDÜLÜ AL: #|TAKE REWARD: #|خذ الجائزة: #
ve “İlk Kaptan” rozeti|and the “First Captain” badge|ووسام «القبطان الأول»
Uçuş durdu|Flight paused|توقفت الرحلة
Halka da durdu. Devam edince # saniye geri sayım başlar.|The ring is paused too. A # second countdown starts when you continue.|توقفت الحلقة أيضًا. يبدأ عدّ تنازلي من # ثوانٍ عند المتابعة.
DEVAM ET|CONTINUE|تابع
Yükleme gideri geri gelmez|The loading cost is not refunded|لا تُسترد تكلفة التحميل
# km yükseldin|You reached # km|وصلت إلى # كم
@’e iniyorsun|Landing on @|الهبوط على @
Teslim edildi!|Delivered!|تم التسليم!
Dokun, başla|Tap to launch|المس للانطلاق
# astronot hazır|# astronauts ready|# رواد جاهزون
# astronot, # malzeme hazır|# astronauts, # crates ready|# رواد و# صناديق جاهزة
@ göründü!|@ in sight!|ظهر @!
İniş|Landing|مساعد
yardımı|assist|الهبوط
MOTOR|ENGINE|المحرك
basılı tut|hold|اضغط باستمرار
Halka boşalıyor. En sondaki|The ring is emptying. In the last|الحلقة تفرغ. عند آخر
parlak dilimde|bright slice|جزء لامع
ekrana dokun!|tap the screen!|المس الشاشة!
Harika! Her kademede aynısını yap,|Great! Do the same in every stage,|رائع! كرر ذلك في كل مرحلة،
sona kadar|wait until the end|انتظر حتى النهاية
bekle.|.|.
İtici eve dönüyor. Halkanın sonunda dokun, motor kapansın.|The booster is flying home. Tap at the end of the ring to cut the engine.|المعزّز عائد. المس عند نهاية الحلقة لإيقاف المحرك.
Şimdi yavaşlıyor. Yine halkanın sonunda dokun.|Now it slows down. Tap at the end of the ring again.|الآن يتباطأ. المس عند نهاية الحلقة مجددًا.
Son iş: halkanın sonunda dokun, itici piste insin!|Last job: tap at the end of the ring to land the booster!|المهمة الأخيرة: المس عند نهاية الحلقة ليهبط المعزّز!
Sol parmağınla piste eğil. Sağ parmağınla|Lean to the pad with your left thumb. With the right|مِل نحو المنصة بإبهامك الأيسر. وبالأيمن
motoru basılı tut|hold the engine|اضغط المحرك
, yavaşla.|to slow down.|لتتباطأ.
MÜKEMMEL|PERFECT|مثالي
İYİ|GOOD|جيد
KAÇTI|MISSED|فاتتك
KÖTÜ|BAD|سيئ
yalpalıyor|wobbling|يتمايل
tam hedefte|on target|على الهدف
hedef # m kaydı|# m off target|انحراف # م
Sonda kes|Cut at the end|أوقف في النهاية
Sonda ateşle|Fire at the end|أشعل في النهاية
Kademe #/#|Stage #/#|المرحلة #/#
Seri x#|Streak x#|سلسلة x#
Tam merkeze iniş (# m)|Dead centre (# m)|هبوط في المركز (# م)
Pistin içine iniş (# m)|On the pad (# m)|هبوط على المنصة (# م)
Pistin kenarına iniş (# m)|On the edge (# m)|هبوط على الحافة (# م)
Sert ama sağlam iniş (# m)|Hard but safe (# m)|قاسٍ لكنه سليم (# م)
Sağlam indi ama pistin dışına (# m)|Safe but off the pad (# m)|سليم لكن خارج المنصة (# م)
Çok hızlı çarptı, kırıldı|Hit too fast and broke|اصطدم بسرعة وتحطم
Eğik ya da kayarak indi, devrildi|Landed tilted and fell over|هبط مائلًا وانقلب
Halka kaçtı, itici patladı|Ring missed, booster exploded|فاتت الحلقة وانفجر المعزّز
Atmosferde çok hızlıydı, ısınıp yandı|Too fast on re-entry, it burned up|كان سريعًا جدًا فاحترق
Halka bitti, roket patladı|Ring ran out, the rocket exploded|انتهت الحلقة وانفجر الصاروخ
İniş +# coin|Landing +# coins|الهبوط +# عملة
İtici ayrıldı, soldaki pencerede|Booster separated, see the left window|انفصل المعزّز، تابعه في النافذة اليسرى
Geri dönüş: halkanın sonunda motoru kes|Return burn: cut at the end of the ring|العودة: أوقف المحرك عند نهاية الحلقة
Giriş: yavaşla, halkanın sonunda kes|Re-entry: slow down, cut at the end|الدخول: تباطأ وأوقف عند النهاية
İniş: halkanın sonunda motoru ateşle|Landing: fire at the end of the ring|الهبوط: أشعل عند نهاية الحلقة
Takla: itici geri dönüşe dönüyor|Flip: turning for home|انقلاب: يستدير للعودة
Geri dönüş yanışı|Return burn|احتراق العودة
Süzülüş: giriş yanışı yaklaşıyor|Coasting: re-entry burn ahead|انسياب: يقترب احتراق الدخول
Giriş yanışı|Re-entry burn|احتراق الدخول
Kanatçıklarla süzülme|Gliding on the fins|انزلاق بالزعانف
İniş yanışına hazır ol|Get ready for the landing burn|استعد لاحتراق الهبوط
İniş yanışı: bacaklar açılıyor|Landing burn: legs opening|احتراق الهبوط: تُفتح الأرجل
İniş bitti|Landing over|انتهى الهبوط
Elle iniş: piste eğil, motoru bas|Manual: lean to the pad, hold engine|يدوي: مِل نحو المنصة واضغط المحرك
İrtifa|Altitude|الارتفاع
Düşüş|Descent|الهبوط
Pist|Pad|المنصة
Yakıt|Fuel|الوقود
Isı|Heat|الحرارة
Roket|Rocket|الصاروخ
Roket (patladı)|Rocket (exploded)|الصاروخ (انفجر)
Roket yolunda|Rocket on its way|الصاروخ في طريقه
Roket · kademe #/#|Rocket · stage #/#|الصاروخ · المرحلة #/#
İtici · # m|Booster · # m|المعزّز · # م
Dokun, rokete dön|Tap for the rocket|المس للصاروخ
Dokun, iticiye geç|Tap for the booster|المس للمعزّز
Piste bak|Look at pad|انظر إلى المنصة
Reklam için internet gerekir|Ads need internet|الإعلانات تحتاج إلى الإنترنت
Satın alma için internet gerekir|Purchases need internet|الشراء يحتاج إلى الإنترنت
Örnek reklam|Example ad|إعلان تجريبي
Burada gerçek bir reklam oynar|A real ad plays here|هنا يظهر إعلان حقيقي
Ödülü al|Take the reward|خذ المكافأة
Bu sayfa oyunun kendisinde açılır|This page opens in the real game|تفتح هذه الصفحة في اللعبة
@ rampada!|@ is on the pad!|@ على المنصة!
# coin eksik|# coins short|تنقصك # عملة
+# coin|+# coins|+# عملة
# coin geri geldi|# coins are back|عادت # عملة
Reklam kaldırma geri yüklendi|Ad removal restored|تمت استعادة إزالة الإعلانات
Geri yüklenecek satın alma yok|No purchases to restore|لا مشتريات لاستعادتها
Bildirimler oyunun kendisinde çalışır|Notifications work in the real game|تعمل الإشعارات في اللعبة
Apple hesabı bağlandı, bu bir deneme bağlantısı|Apple account linked, this is a test link|تم ربط حساب Apple، هذا ربط تجريبي
Google hesabı bağlandı, bu bir deneme bağlantısı|Google account linked, this is a test link|تم ربط حساب Google، هذا ربط تجريبي
Önce kutuya SİL yaz|Type DELETE in the box first|اكتب «حذف» في المربع أولًا
Coin yetmiyor|Not enough coins|العملات لا تكفي
İnternet kapandı|Internet is off|انقطع الإنترنت
Bağlantı geldi|You are back online|عاد الاتصال
Bağlantı geldi, +# coin eklendi|Back online, +# coins added|عاد الاتصال وأُضيفت # عملة
Bu dil oyunun kendisinde olacak. Demoda Türkçe, İngilizce ve Arapça var.|This language comes with the real game. The demo has Turkish, English and Arabic.|هذه اللغة ستكون في اللعبة. في العرض التركية والإنجليزية والعربية.
@ #|@ #|@ #
Geri|Back|رجوع
Duraklat|Pause|إيقاف مؤقت
Geç|Skip|تخطٍّ
İtici|Booster|المعزّز
Dokun, geç|Tap to switch|المس للتبديل
Astronot artır|More astronauts|زد الرواد
Astronot azalt|Fewer astronauts|قلّل الرواد
Malzeme artır|More supplies|زد المؤن
Malzeme azalt|Fewer supplies|قلّل المؤن`.trim().split('\n').map(l => l.split('|'));
const DIC = { en: new Map(DICT.map(q => [q[0], q[1]])), ar: new Map(DICT.map(q => [q[0], q[2]])) }, NRE = new RegExp(`(${Object.keys(NAMES).join('|')})(?![a-zçğıöşüâ])(?:’y?([ea]))?`, 'g'), NUM = /\d+(?:[.,:]\d+)*/g, LI = { en: 0, ar: 1 };
const DELW = () => ({ en: 'DELETE', ar: 'حذف' }[G.lang] || 'SİL');
const miss = new Set();                                 // karşılığı bulunamayan yazılar (deneme için)
const dec = v => /^\d+,\d{1,2}$/.test(v) ? v.replace(',', '.') : v;
const word = s => G.lang === 'ar' ? word0(s).replace(/(?<!\u200e)\+(?=\d)/g, '\u200e+') : word0(s);   // artı işareti sayının solunda kalır
function word0(s) {
  const t = s.replace(/\s+/g, ' ').trim(); if (!t) return s; const D = DIC[G.lang], n = [], put = o => { let i = 0; return o.replace(/#/g, () => n[i++] ?? ''); };
  const k = t.replace(NUM, v => { n.push(dec(v)); return '#'; }); let o = D.get(k), m = []; if (o === undefined) o = D.get(k.replace(NRE, (_, a, e) => { m.push(NAMES[a][LI[G.lang]]); return e ? '@’e' : '@'; }));
  if (o === undefined && m.length && k.replace(NRE, '') === '') { o = m[0]; if (G.lang === 'en') o = o.replace(/^the /, ''); m = []; }
  if (o === undefined) { if (/[çğıöşüÇĞİÖŞÜ]/.test(t) || /[a-z]{4}/i.test(t) && !/^[\x00-\x7f]*$/.test(t)) miss.add(k); return n.length ? s.replace(NUM, dec) : s; }
  o = put(o); for (const v of m) o = o.replace('@', () => v); return s.match(/^\s*/)[0] + o + s.match(/\s*$/)[0];
}
function tr(el) {
  if (!el || G.lang === 'tr') return; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) { if (n.parentNode.closest('.notr')) continue; const v = word(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  for (const e of el.querySelectorAll('[placeholder],[aria-label]')) for (const a of ['placeholder', 'aria-label']) { const v = e.getAttribute(a); if (v) { const o = word(v); if (o !== v) e.setAttribute(a, o); } }
}
function applyLang() { const l = G.lang; document.documentElement.lang = l; window.LOC = l === 'tr' ? 'tr-TR' : 'en-US'; game.dataset.lang = l; LL.dir = l === 'ar' ? 'rtl' : 'ltr'; }
