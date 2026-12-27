window.DERSLER = [
 {
  "d": 7,
  "name": "İletim ortamları",
  "qs": [
   {
    "t": "Ortam ve fiziksel katman",
    "q": "Aşağıdakilerden hangisi doğrudan bir iletim ortamıdır?",
    "o": [
     "Paketin IP adresi",
     "Fiber optik kablo",
     "Yönlendirme tablosu",
     "Bir dosyanın adı",
     "Uygulamanın parolası"
    ],
    "a": 1,
    "k": "İletim ortamı, sinyalin göndericiden alıcıya giderken içinden geçtiği **fiziksel yoldur**. Bakır tel, fiber ve hava (radyo dalgası için boşluk) birer ortamdır.\n\nAdres, tablo, dosya adı, parola gibi şeyler ise **bilgidir**. Bilgi ortamın üzerinden taşınır ama ortamın kendisi olmaz.",
    "r": "Elle tutulan ya da sinyalin içinden geçtiği bir yol mu? Evetse ortamdır.",
    "s": "Seçeneklerde sinyali fiziksel olarak taşıyan tek şey fiber kablodur. Diğer dördü taşınan ya da cihazda saklanan bilgidir.",
    "p": 44
   },
   {
    "t": "Yönlendirilmiş ortam",
    "q": "Fiberin yönlendirilmiş ortam sayılmasının temel nedeni nedir?",
    "o": [
     "IP paketine rota seçmesi",
     "Elektrik akımı taşıması",
     "Yalnız tek bit taşıması",
     "Işığı fiziksel yapısı içinde yönlendirmesi",
     "Her zaman tek yönlü olması"
    ],
    "a": 3,
    "k": "Ortamlar ikiye ayrılır. **Yönlendirilmiş (guided)** ortamda sinyal bir kablonun içinde kalır: bükümlü çift, koaksiyel, fiber. **Yönlendirilmemiş (unguided)** ortamda sinyal boşluğa yayılır: radyo, kızılötesi.\n\nBuradaki “yönlendirme”, router'ın rota seçmesi değildir. Sinyalin fiziksel bir yapı tarafından kılavuzlanması demektir. Fiberde taşınan şey ışıktır, elektrik akımı değildir.",
    "r": "Guided = sinyal kablonun içinde kılavuzlanır. Router ile ilgisi yok.",
    "s": "Fiber, ışığı çekirdek ve optik kılıf yapısı içinde tutar. A şıkkı kelime tuzağıdır: rota seçmek yönlendiricinin işidir.",
    "p": 46
   },
   {
    "t": "Bükümlü çift",
    "q": "İki tele eşit miktarda bağlanan dış etkinin azaltılmasına hangi birlikte çalışma yardım eder?",
    "o": [
     "Büküm ve gerilim farkını değerlendiren alıcı",
     "Kabloyu daha uzun yapmak",
     "İki teli kısa devre etmek",
     "Yalnız daha büyük bit dizisi göndermek",
     "Alıcıyı kaldırmak"
    ],
    "a": 0,
    "k": "Bükümlü çiftte iki parça birlikte çalışır.\n\n**Büküm:** Teller sürekli yer değiştirdiği için dış parazit ikisine de yaklaşık aynı miktarda biner.\n\n**Fark alıcısı:** Alıcı tek bir telin gerilimine değil, A − B farkına bakar. İkisine de aynı miktar eklendiyse çıkarma yapılınca o miktar yok olur.",
    "r": "Büküm paraziti eşitler, fark alma onu siler.",
    "s": "Büküm tek başına paraziti silmez, yalnızca iki tele eşit dağıtır. Silen işlem alıcının A − B farkını almasıdır. İkisini birlikte veren tek seçenek A'dır.",
    "p": 48
   },
   {
    "t": "Gerilim farkı",
    "q": "A = 3 V, B = 1 V. Her iki tele +0,5 V eklenirse alıcının okuduğu A − B kaç volttur?",
    "o": [
     "0 V",
     "0,5 V",
     "1 V",
     "3 V",
     "2 V"
    ],
    "a": 4,
    "k": "Alıcı iki telin **farkını** okur. Parazit iki tele de aynı miktarda eklenirse fark değişmez:\n\n(A + n) − (B + n) = A − B\n\nYani eklenen değer ne olursa olsun, iki tele eşit biniyorsa sonuca etkisi yoktur.",
    "x": "Farklı sayılarla örnek\nA = 5 V, B = 2 V, parazit +1 V\nYeni değerler: 6 V ve 3 V\nFark: 6 − 3 = 3 V  (önceki 5 − 2 ile aynı)",
    "r": "İki tele eşit eklenen gerilim farkta kaybolur.",
    "s": "Yeni değerler 3,5 V ve 1,5 V olur. 3,5 − 1,5 = 2 V. Baştaki 3 − 1 farkıyla aynıdır.",
    "p": 50
   },
   {
    "t": "Frekans ve hız",
    "q": "Bir kablo için verilen 500 MHz değeriyle ilgili doğru yorum hangisidir?",
    "o": [
     "Kesin veri hızı 500 Mbit/s’dir",
     "Kablo uzunluğu 500 metredir",
     "Frekansla ilgili bir değerdir; veri hızı için cihaz ve iletim yöntemi de gerekir",
     "Kablo 500 bit taşır",
     "Yayılma süresi 500 saniyedir"
    ],
    "a": 2,
    "k": "**MHz** frekans birimidir: saniyede kaç milyon çevrim. **Mbit/s** veri hızı birimidir: saniyede kaç milyon bit.\n\nBiri diğerine doğrudan eşit değildir. Aynı frekans aralığında sembol başına kaç bit taşındığı, kodlama ve uçlardaki cihazlar veri hızını belirler.",
    "r": "Birime bak: Hz frekans, bit/s hız. Birinden ötekine tek başına geçilmez.",
    "s": "500 MHz kablonun desteklediği frekansı anlatır. 500 Mbit/s sonucuna varmak için gereken kodlama ve cihaz bilgisi verilmemiştir.",
    "p": 52
   },
   {
    "t": "Koaksiyel yapı",
    "q": "Koaksiyel kablonun dış metal örgüsü için doğru ifade hangisidir?",
    "o": [
     "Yalnız renk vermek içindir",
     "Dış iletken ve metal kalkan görevi görür",
     "Optik çekirdektir",
     "IP adresini saklar",
     "Merkez iletkenle aynı noktada kısa devre edilmelidir"
    ],
    "a": 1,
    "k": "Koaksiyel kablo içten dışa dört katmandır: **merkez iletken**, **yalıtkan**, **metal örgü**, **plastik kılıf**.\n\nMetal örgü iki iş yapar: devrenin ikinci iletkenidir (akımın dönüş yolu) ve dışarıdan gelen elektromanyetik girişime karşı kalkandır. Merkez iletkenle temas etmemesi için arada yalıtkan vardır.",
    "r": "Metal örgü = dönüş yolu + kalkan.",
    "s": "Örgü hem dış iletken hem kalkandır. E şıkkı sinyali yok eder, çünkü iki iletken birbirine değmemelidir. Optik çekirdek ise fiberde bulunur.",
    "p": 54
   },
   {
    "t": "Empedans uyumu",
    "q": "75 Ω isteyen bir video sisteminde, uygun diğer koşullar aynıyken hangi kablo seçilir?",
    "o": [
     "En parlak dış kılıflı kablo",
     "Yalnız en kalın kablo",
     "50 Ω kablo",
     "75 Ω kablo",
     "Empedansı bilinmeyen kablo"
    ],
    "a": 3,
    "k": "Her kablonun bir **karakteristik empedansı** vardır ve ohm (Ω) ile yazılır. Kaynak, kablo ve alıcı aynı empedansta olmalıdır.\n\nUyuşmazsa sinyalin bir kısmı ek yerinden **geri yansır** ve görüntüyü ya da veriyi bozar. Ω hız ya da kalınlık ölçüsü değildir.",
    "r": "Cihaz kaç ohm istiyorsa kablo da o kadar ohm olmalı.",
    "s": "Sistem 75 Ω istediği için 75 Ω kablo seçilir. 50 Ω kablo bağlanabilse bile uyumsuzluk yansıma oluşturabilir.",
    "p": 56
   },
   {
    "t": "Optik kılıf",
    "q": "Fiberde optik kılıfın (cladding) temel optik görevi nedir?",
    "o": [
     "Çekirdekle indis farkı oluşturarak ışığın kılavuzlanmasına yardım etmek",
     "Veriye IP adresi eklemek",
     "Kabloya elektrik vermek",
     "Bütün ışığı emmek",
     "Veriyi şifrelemek"
    ],
    "a": 0,
    "k": "Fiberde ışık **çekirdekte** (core) ilerler. Çekirdeği saran cam katman **optik kılıftır** (cladding).\n\nÇekirdeğin kırılma indisi büyük, kılıfınki küçüktür. Bu fark sayesinde sınıra yeterince eğik gelen ışık dışarı çıkmaz, içeri geri yansır. En dıştaki plastik ise yalnızca mekanik korumadır, kılıfla karıştırma.",
    "r": "Çekirdek büyük indis, kılıf küçük indis. Işığı içeride tutan bu farktır.",
    "s": "Kılıfın işi indis farkını oluşturmaktır. Işığı emseydi sinyal taşınamazdı, bu yüzden D tam tersini söyler.",
    "p": 58
   },
   {
    "t": "Kritik açı",
    "q": "Işık yüksek indisli ortamdan düşük indisliye geliyor. Kritik açı 60°; normale göre geliş açısı 80°. Ne oluşur?",
    "o": [
     "Kırılan ışın sınır boyunca gider",
     "Işık mutlaka karşı ortama geçer",
     "Tam iç yansıma oluşur",
     "Açı etkisizdir",
     "Işık elektrik akımına dönüşür"
    ],
    "a": 2,
    "k": "Işık büyük indisten küçük indise giderken geliş açısını **kritik açıyla** karşılaştır. Açılar yüzeye değil, **normale** (yüzeye dik çizgi) göre ölçülür.\n\nAçı küçükse: kırılıp karşıya geçer.\nAçı eşitse: sınır boyunca gider.\nAçı büyükse: tamamı geri yansır (tam iç yansıma).",
    "x": "Farklı sayılarla örnek (kritik açı 50°)\n30° → karşı ortama geçer\n50° → sınır boyunca gider\n70° → tam iç yansıma",
    "r": "Tam iç yansıma için iki koşul: büyük indisten küçüğe geliş ve açı > kritik açı.",
    "s": "80° > 60° ve geliş büyük indisten küçük indise. İki koşul da sağlandığı için tam iç yansıma olur. Açı 60° olsaydı cevap A olurdu.",
    "p": 60
   },
   {
    "t": "Mod ve dispersiyon",
    "q": "Çok modlu fiberde farklı yolların farklı zamanlarda ulaşmasının temel sonucu nedir?",
    "o": [
     "Bitlerin sayısı kendiliğinden artar",
     "Kablo kablosuz olur",
     "Girişim daima sıfırlanır",
     "Tüm kayıplar yok olur",
     "Darbe zaman içinde genişleyebilir"
    ],
    "a": 4,
    "k": "**Mod**, ışığın fiberde izleyebildiği yoldur. Çok modlu fiberde aynı darbenin ışığı birden çok yoldan gider. Kısa yoldan giden erken, uzun yoldan giden geç varır.\n\nSonuçta kısa gönderilen darbe alıcıda **zamana yayılmış** görünür. Buna modal dispersiyon denir. Darbeler çok genişlerse komşularına karışır, bu yüzden hız ve mesafe sınırlanır.",
    "r": "Farklı yol → farklı varış anı → genişleyen darbe. Güç kaybı ayrı bir sorundur.",
    "s": "Işığın parçaları farklı anlarda vardığı için darbe genişler. Bit sayısı değişmez ve kayıplar yok olmaz.",
    "p": 62
   },
   {
    "t": "Kayıp hesabı",
    "q": "20 km fiberde kayıp 0,3 dB/km. İki bağlantı noktasının her biri 0,5 dB kaybettiriyor. Toplam kayıp nedir?",
    "o": [
     "6 dB",
     "7 dB",
     "10 dB",
     "12 dB",
     "20 dB"
    ],
    "a": 1,
    "k": "dB cinsinden kayıplar arka arkaya geldiğinde **toplanır**. İki parçayı ayrı hesapla:\n\nFiber kaybı = uzunluk × km başına kayıp\nBağlantı kaybı = bağlantı sayısı × birinin kaybı",
    "x": "Farklı sayılarla örnek\n10 km, 0,4 dB/km, üç bağlantı × 0,2 dB\nFiber: 10 × 0,4 = 4 dB\nBağlantı: 3 × 0,2 = 0,6 dB\nToplam: 4,6 dB",
    "r": "dB kayıpları toplanır. Bağlantı sayısıyla çarpmayı unutma.",
    "s": "Fiber: 20 × 0,3 = 6 dB. Bağlantılar: 2 × 0,5 = 1 dB. Toplam 7 dB. A şıkkı bağlantıları unutanlar içindir.",
    "p": 64
   },
   {
    "t": "Yayılma süresi",
    "q": "1000 m fiberde sinyal 200 milyon m/s ile yayılıyor. Yalnız yayılma süresi kaçtır?",
    "o": [
     "0,5 µs",
     "8 µs",
     "13 µs",
     "5 µs",
     "5 ms"
    ],
    "a": 3,
    "k": "Yayılma süresi, bir bitin yolu katetme süresidir:\n\n**süre = mesafe ÷ yayılma hızı**\n\nPaket boyutu ve bit hızı bu hesaba girmez, onlar iletim süresini belirler. Kolay yol: 200 milyon m/s, mikrosaniyede 200 m demektir.",
    "x": "Farklı sayılarla örnek\n3000 m, 200 m/µs\n3000 ÷ 200 = 15 µs",
    "r": "200 milyon m/s = her 1 µs'de 200 m.",
    "s": "1000 ÷ 200 = 5 µs. E şıkkında sayı aynı ama birim ms: bin kat fazla. Birime dikkat et.",
    "p": 66
   },
   {
    "t": "Fiberde iki yön",
    "q": "Tek fiberde iki yönlü iletişim için doğru ifade hangisidir?",
    "o": [
     "Uyumlu optikler farklı dalga boylarıyla iki yönü ayırabilir",
     "Fiziksel olarak her koşulda imkânsızdır",
     "Yalnız tek bit gönderilebilir",
     "Alıcı kullanmadan yapılır",
     "Fiber mutlaka bakıra çevrilmelidir"
    ],
    "a": 0,
    "k": "Farklı dalga boyundaki (renkteki) ışıklar aynı fiberde birbirine karışmadan ilerleyebilir. Bu, **WDM** fikridir.\n\nTek fiberle iki yön kurmak için gidişe bir dalga boyu (λ₁), dönüşe başka bir dalga boyu (λ₂) verilir. İki uçtaki optik modüllerin birbirinin eşi olması gerekir: birinin gönderdiğini öteki almalıdır.",
    "r": "Tek fiber, iki yön = iki ayrı dalga boyu ve eşleşen optikler.",
    "s": "Gidiş λ₁, dönüş λ₂ kullanınca tek fiber yeter. “Her koşulda”, “yalnız”, “mutlaka” diyen şıklar bu yöntemi yok sayar.",
    "p": 68
   },
   {
    "t": "Kablosuz yol",
    "q": "Bir sinyalin bir kopyası doğrudan, diğeri duvardan yansıyarak alıcıya geliyor. Bu durum neyle adlandırılır?",
    "o": [
     "Tek modlu fiber",
     "Metal zırhla koruma (Shielding)",
     "Çok yollu yayılım",
     "Kablo kategorisi",
     "Empedans ölçümü"
    ],
    "a": 2,
    "k": "Kablosuz sinyal her yöne yayılır; duvardan, yerden, eşyadan yansır. Alıcıya aynı sinyalin birkaç kopyası, farklı uzunluktaki yollardan ve biraz farklı zamanlarda gelir. Buna **çok yollu yayılım (multipath)** denir.\n\nKopyalar üst üste binince birbirini güçlendirebilir ya da zayıflatabilir.",
    "r": "Aynı sinyal + birden çok yol = multipath.",
    "s": "Doğrudan gelen ve duvardan yansıyan iki kopya var, yani iki yol. Diğer şıklar kablo ile ilgili kavramlardır.",
    "p": 70
   },
   {
    "t": "Ortam seçimi",
    "q": "2 km aralıklı iki sabit bina, yüksek hız, kablo çekilebilen güzergâh ve elektriksel ayrım isteniyor. En uygun ilk aday hangisidir?",
    "o": [
     "2 km standart kısa bakır Ethernet kanalı",
     "Oda içi kızılötesi kumanda",
     "Empedansı bilinmeyen video kablosu",
     "Yalnız daha güçlü bir masaüstü bilgisayar",
     "Uyumlu optiklerle fiber bağlantı"
    ],
    "a": 4,
    "k": "Ortam seçerken istenenleri tek tek ele:\n\n**Mesafe:** Bakır Ethernet kanalı en çok 100 m'dir. Kilometreler fiber işidir.\n**Hız:** Fiber yüksek hızı uzak mesafede taşır.\n**Elektriksel ayrım:** Fiber ışık taşır, iki binanın elektrik sistemini birbirine bağlamaz.\n**Kablo çekilebiliyor mu:** Evetse kablosuza mecbur değilsin.",
    "r": "Uzun mesafe + yüksek hız + elektriksel ayrım = fiber.",
    "s": "Dört gereksinimi de karşılayan tek aday fiberdir. Bakır Ethernet 100 m sınırında, kızılötesi oda içinde kalır.",
    "p": 72
   }
  ]
 },
 {
  "d": 8,
  "name": "Anahtarlama",
  "qs": [
   {
    "t": "Anahtarlamanın amacı",
    "q": "Bir ağda çok sayıda bilgisayar var. Her bilgisayar çifti arasına ayrı kablo çekmek yerine ara düğümler kullanılıyor. Bu düğümlerin temel görevi nedir?",
    "o": [
     "Bütün bilgisayarların aynı anda aynı mesajı üretmesini sağlamak",
     "Gelen iletişimi uygun çıkış bağlantısına aktarmak",
     "Her mesajı mutlaka şifrelemek",
     "Ağdaki bütün bağlantıları tek bir fiziksel kabloya dönüştürmek",
     "Verinin hedef adresini ortadan kaldırmak"
    ],
    "a": 1,
    "k": "Herkesi herkese kabloyla bağlamak n(n − 1)/2 bağlantı ister; 100 bilgisayar için 4950 kablo eder. Bunun yerine araya **anahtar (switch)** denen düğümler konur.\n\nDüğüm bir bağlantıdan geleni alır, hedefe giden çıkışı seçer ve oraya aktarır. İşi budur. Şifreleme ya da içerik üretme görevi yoktur.",
    "r": "Anahtar = girişten al, doğru çıkışa ver.",
    "s": "Ara düğümün temel işi geleni uygun çıkışa aktarmaktır. Hedef adresi kaldırsaydı (E) nereye göndereceğini bilemezdi.",
    "p": 54
   },
   {
    "t": "Devre anahtarlamanın aşamaları",
    "q": "Devre anahtarlamalı bir iletişimde işlemler hangi sırayla gerçekleşir?",
    "o": [
     "Veri aktarımı → devre kurma → kaynakları bırakma",
     "Kaynakları bırakma → devre kurma → veri aktarımı",
     "Veri aktarımı → kaynakları bırakma → devre kurma",
     "Devre kurma → veri aktarımı → kaynakları bırakma",
     "Her paket için devre kurma → her paket için kaynakları bırakma"
    ],
    "a": 3,
    "k": "Devre anahtarlamayı eski telefon görüşmesi gibi düşün:\n\n1. **Kurma:** Numara çevrilir, yol boyunca kapasite ayrılır.\n2. **Aktarım:** Konuşulur.\n3. **Bırakma:** Telefon kapanır, ayrılan kapasite boşalır.\n\nKurulum görüşme başına bir kez yapılır, her paket için tekrarlanmaz.",
    "r": "Ara, konuş, kapat.",
    "s": "Kapasite ayrılmadan veri gidemez, iletişim bitmeden de kaynak bırakılmaz. E şıkkı yanlıştır, çünkü devre paket başına değil iletişim başına kurulur.",
    "p": 56
   },
   {
    "t": "Ayrılmış kanal kapasitesi",
    "q": "1 Mbit/s kapasiteli bir bağlantıda her devreye 250 kbit/s ayrılıyor. Ek yük yok sayılırsa aynı anda en fazla kaç devre kurulabilir? (1 Mbit/s = 1000 kbit/s.)",
    "o": [
     "4",
     "2",
     "3",
     "5",
     "8"
    ],
    "a": 0,
    "k": "Devre anahtarlamada her devre sabit bir pay alır. Kaç devre sığacağı bölmeyle bulunur:\n\n**devre sayısı = toplam kapasite ÷ devre başına pay**\n\nÖnce birimleri eşitle. Sonuç küsuratlı çıkarsa aşağı yuvarla, yarım devre kurulmaz.",
    "x": "Farklı sayılarla örnek\n2 Mbit/s hat, devre başına 300 kbit/s\n2000 ÷ 300 = 6,67 → 6 devre",
    "r": "Birimi eşitle, böl, aşağı yuvarla.",
    "s": "1000 ÷ 250 = 4. Beşinci devre için boş kapasite kalmaz.",
    "p": 58
   },
   {
    "t": "Sessiz devre ve kaynak kullanımı",
    "q": "Bir devreye 250 kbit/s ayrılmıştır. Kullanıcı bir süre veri göndermiyor, fakat devre açık kalıyor. Dersimizdeki sabit kaynak ayırma modelinde bu paya ne olur?",
    "o": [
     "Diğer kullanıcılara otomatik ve kalıcı olarak devredilir",
     "Bağlantının fiziksel kapasitesi 250 kbit/s azalır",
     "Yeni bir kullanıcı gelince devre kendiliğinden kapatılır",
     "Veri gelene kadar bu payda başka kullanıcının paketi mutlaka gönderilir",
     "Devreye ayrılmış kalır; diğer devreler bu boş payı kullanamaz"
    ],
    "a": 4,
    "k": "Devre anahtarlamada pay **rezervedir**. Restoranda ayırtılmış masa gibi: gelen olmasa da başkası oturamaz.\n\nKullanıcı susunca pay boşa gider ama kapatılana kadar ona aittir. Devre anahtarlamanın verimsiz yanı budur. Paket anahtarlama tam da bu boşluğu değerlendirmek için kullanılır.",
    "r": "Devre açıksa pay kilitlidir, kullanılsa da kullanılmasa da.",
    "s": "Devre açık kaldığı sürece 250 kbit/s ayrılmış kalır. D şıkkı paket anahtarlamadaki paylaşımı anlatır. Hattın fiziksel kapasitesi ise değişmez.",
    "p": 60
   },
   {
    "t": "İletim süresi",
    "q": "Başlık dahil toplam 1000 baytlık bir paketin bütün bitlerini 1 Mbit/s bağlantıya vermek kaç milisaniye sürer? Yayılma, işlem ve kuyruk gecikmelerini bu soruda hesaba katmayın. (1 bayt = 8 bit.)",
    "o": [
     "1 ms",
     "4 ms",
     "8 ms",
     "16 ms",
     "1000 ms"
    ],
    "a": 2,
    "k": "İletim süresi, paketin bütün bitlerini hatta koyma süresidir:\n\n**süre = paket boyu (bit) ÷ hat hızı (bit/s)**\n\nPaket bayt, hız bit cinsinden verilir. Önce baytı 8 ile çarp. Kolaylık: 1 Mbit/s, her milisaniyede 1000 bit demektir.",
    "x": "Farklı sayılarla örnek\n500 bayt, 2 Mbit/s\n500 × 8 = 4000 bit\n4000 ÷ 2000 (bit/ms) = 2 ms",
    "r": "Önce ×8, sonra böl. 1 Mbit/s = 1000 bit/ms.",
    "s": "1000 × 8 = 8000 bit. 8000 ÷ 1000 = 8 ms. 8 ile çarpmayı unutan 1 ms bulur (A).",
    "p": 62
   },
   {
    "t": "Depola ve ilet",
    "q": "A → S → B yolunda iki bağlantı var. 1000 baytlık tek paketin iletim süresi her bağlantıda 8 ms. S düğümü paketin tamamını aldıktan sonra iletmeye başlıyor. Yayılma, işlem ve kuyruk gecikmeleri sıfır kabul edilirse paketin tamamı B'ye ne zaman ulaşır?",
    "o": [
     "4 ms sonra",
     "16 ms sonra",
     "8 ms sonra",
     "24 ms sonra",
     "32 ms sonra"
    ],
    "a": 1,
    "k": "**Depola ve ilet (store-and-forward):** Ara düğüm paketin son bitini almadan göndermeye başlamaz. Bu yüzden paket her bağlantıda baştan iletilir ve süreler üst üste eklenir.\n\n**toplam = bağlantı sayısı × iletim süresi**\n\nDüğümleri değil bağlantıları say.",
    "x": "Farklı sayılarla örnek\nA → S1 → S2 → B, iletim 5 ms\nBağlantı sayısı 3\n3 × 5 = 15 ms",
    "r": "Düğümü değil, aradaki çizgileri say.",
    "s": "İki bağlantı var: A–S 8 ms, S–B 8 ms. Toplam 16 ms.",
    "p": 64
   },
   {
    "t": "Toplam paket gecikmesi",
    "q": "Tek paket üç bağlantıdan geçiyor. Her bağlantıda iletim 8 ms ve yayılma 1 ms sürüyor. İki ara düğümde kuyruk beklemeleri 2 ms ve 3 ms. İşlem gecikmesini yok sayarsak toplam süre kaç ms olur?",
    "o": [
     "24 ms",
     "27 ms",
     "29 ms",
     "32 ms",
     "35 ms"
    ],
    "a": 3,
    "k": "Toplam gecikmeyi üç ayrı kalem olarak yaz, sonra topla:\n\n**İletim:** bağlantı sayısı × iletim süresi\n**Yayılma:** bağlantı sayısı × yayılma süresi\n**Kuyruk:** ara düğümlerdeki beklemelerin toplamı\n\nİletim ve yayılma bağlantı başına, kuyruk düğüm başına sayılır.",
    "x": "Farklı sayılarla örnek\n2 bağlantı, iletim 4, yayılma 2, tek düğümde kuyruk 5 ms\nİletim 2 × 4 = 8\nYayılma 2 × 2 = 4\nKuyruk 5\nToplam 17 ms",
    "r": "Üç kalem: iletim, yayılma, kuyruk. Birini unutunca çıkan sayı da şıklarda var.",
    "s": "İletim 3 × 8 = 24, yayılma 3 × 1 = 3, kuyruk 2 + 3 = 5. Toplam 32 ms. Kuyruğu unutan 27, yayılmayı unutan 29 bulur.",
    "p": 66
   },
   {
    "t": "Datagramda hedef adresi",
    "q": "Bir datagram yönlendiricisi, gelen paketi hangi çıkış portuna göndereceğini belirlemek için temel olarak hangi bilgiyi kullanır?",
    "o": [
     "Paket başlığındaki hedef adresini ve yönlendirme tablosunu",
     "Yalnızca paketin uygulama verisini",
     "Gönderenin ekranındaki dosya adını",
     "Devre kurulumunda ayrılmış sabit zaman dilimini",
     "Her ağda değişmeden kalan tek bir VCI etiketini"
    ],
    "a": 0,
    "k": "Datagram ağında önceden kurulan bir yol yoktur. Her paket mektup gibidir, üzerinde **tam hedef adresi** yazar.\n\nYönlendirici adresi okur, **tablosunda** o hedefin karşısındaki çıkış portuna bakar ve paketi oraya yollar. Bunu her paket için ayrıca yapar.",
    "r": "Datagram → hedef adres + tablo. Sanal devre → etiket (VCI). Devre → ayrılmış dilim.",
    "s": "Datagramda karar hedef adresi ve tabloyla verilir. D devre anahtarlamaya, E sanal devreye aittir (üstelik VCI her bağlantıda değişebilir).",
    "p": 68
   },
   {
    "t": "Datagramların geliş sırası",
    "q": "Aynı mesaja ait 1, 2 ve 3 numaralı datagramlar bu sırayla gönderiliyor. Hedefteki geliş sırası için hangi ifade doğrudur?",
    "o": [
     "Her zaman 3, 2, 1 sırasıyla gelirler",
     "Hedefe mutlaka aynı anda ulaşırlar",
     "1, 2, 3 sırasıyla da gelebilirler; farklı yol ve beklemeler nedeniyle sıra değişebilir",
     "Sıraları değişirse hedef adresleri de zorunlu olarak değişmiştir",
     "Datagram ağı her paketin gönderim sırasını korumayı garanti eder"
    ],
    "a": 2,
    "k": "Her datagram bağımsız yönlendirilir. Biri kısa yoldan, diğeri uzun yoldan gidebilir ya da bir kuyrukta fazla bekleyebilir. Bu yüzden **sıra garantisi yoktur**.\n\nBu, sıranın kesin bozulacağı anlamına da gelmez. Doğru ifade “değişebilir”dir.",
    "r": "Garanti yok ≠ kesin bozulur. “Her zaman, mutlaka, garanti” diyen şıklardan şüphelen.",
    "s": "Sıra korunabilir de bozulabilir de. Yalnız C iki olasılığı da kabul ediyor.",
    "p": 70
   },
   {
    "t": "Sanal devrede yerel etiket",
    "q": "Sanal devre tablosunda şu kayıt var: giriş portu 1 ve giriş etiketi 14 → çıkış portu 3 ve çıkış etiketi 22. Bu girişten, etiketi 14 olan bir paket gelirse ne yapılır?",
    "o": [
     "Port 1'den, etiket 14 ile geri gönderilir",
     "Port 3'ten, etiket 14 korunarak gönderilir",
     "Port 22'den, etiket 3 ile gönderilir",
     "Hedef adresi kaldırılarak bütün portlara gönderilir",
     "Port 3'ten, etiketi 22 yapılarak gönderilir"
    ],
    "a": 4,
    "k": "Sanal devrede paket kısa bir **etiket (VCI)** taşır. Etiket yalnızca o bağlantıda geçerlidir, yani **yereldir**. Anahtar her pakette iki iş yapar:\n\n1. (Giriş portu, giriş etiketi) çiftini tabloda bulur.\n2. Paketi kayıttaki çıkış portuna, **etiketi yenisiyle değiştirerek** yollar.",
    "x": "Farklı sayılarla örnek\nKayıt: port 2, etiket 7 → port 4, etiket 31\nPort 2'den 7 etiketli paket gelir\nPort 4'ten 31 etiketiyle çıkar",
    "r": "Tabloyu soldan sağa oku: port değişir, etiket de değişir.",
    "s": "Kaydın sağ tarafı port 3, etiket 22. Paket böyle çıkar. B etiketi değiştirmeyi unutur, C port ile etiketi karıştırır.",
    "p": 72
   },
   {
    "t": "Sanal devrenin sağladığı ve sağlamadığı özellikler",
    "q": "Bir sanal devrenin paketleri kurulumda belirlenmiş aynı yolu izliyor. Yalnızca bu bilgiye dayanarak hangi sonuca ulaşabiliriz?",
    "o": [
     "Bütün paketlerin şifreli olduğunu biliriz",
     "Paketlerin belirlenmiş mantıksal yol üzerinden aktarılacağını biliriz",
     "Hiçbir paketin kaybolmayacağını biliriz",
     "Her bağlantıda mutlaka bant genişliği ayrıldığını biliriz",
     "Kuyrukta bekleme olmayacağını biliriz"
    ],
    "a": 1,
    "k": "Sanal devre tek bir şey söyler: **yol önceden belli ve bütün paketler onu izliyor**.\n\nŞunları kendiliğinden vermez: şifreleme, kayıpsız teslim, ayrılmış bant genişliği, sıfır kuyruk. Bunlar istenirse ayrıca sağlanır. Aynı yolu izleyen paketler yine kuyrukta bekleyebilir ya da kaybolabilir.",
    "r": "“Yalnızca bu bilgiye dayanarak” varsa, verilenin ötesine geçen şıkkı ele.",
    "s": "Verilen bilgi yolun belirli olmasıdır, B de bunu söyler. Diğerleri soruda verilmeyen ek garantilerdir.",
    "p": 74
   },
   {
    "t": "Çıkış kuyruğunda bekleme",
    "q": "Bir çıkış bağlantısında her paketin iletimi 8 ms sürüyor. Bizim paketimiz kuyruğa girdiğinde önünde henüz iletilmeye başlanmamış üç tam paket var. Paketler sırayla gönderiliyor. Bizim paketimizin iletimi başlamadan önceki bekleme süresi kaç ms olur?",
    "o": [
     "8 ms",
     "16 ms",
     "32 ms",
     "24 ms",
     "40 ms"
    ],
    "a": 3,
    "k": "Kuyrukta bekleme, **öndeki paketlerin** gönderilme süresidir:\n\n**bekleme = öndeki paket sayısı × iletim süresi**\n\nKendi iletimin beklemeye dahil değildir. Soru “tamamı ne zaman biter” deseydi bir paket süresi daha eklerdin.",
    "x": "Farklı sayılarla örnek\nÖnde 4 paket, her biri 5 ms\nBekleme: 4 × 5 = 20 ms\nBizimkinin bitişi: 20 + 5 = 25 ms",
    "r": "Marketteki kasa sırası: beklediğin süre öndekilerin süresidir.",
    "s": "3 × 8 = 24 ms. 32 ms, kendi iletimimizi de ekleyenlerin sonucudur.",
    "p": 76
   },
   {
    "t": "Ardışık paketlerin ilerlemesi",
    "q": "Üç paket, üç bağlantılı bir yoldan art arda gönderiliyor. Her paketin her bağlantıdaki iletimi 8 ms, her bağlantıdaki yayılması 1 ms. Ara düğümler paketi tamamlayınca hemen iletir; ek işlem veya kuyruk beklemesi yoktur. İlk paketin tamamı 27 ms'de, ikincinin tamamı 35 ms'de ulaşıyorsa üçüncünün tamamı ne zaman ulaşır?",
    "o": [
     "43 ms",
     "54 ms",
     "81 ms",
     "35 ms",
     "24 ms"
    ],
    "a": 0,
    "k": "Paketler üretim bandındaki kutular gibi ilerler: ilki ikinci bağlantıdayken ikincisi birinci bağlantıdadır (**pipelining**). Bu yüzden toplam süre paket başına baştan sayılmaz.\n\nİlk paket yolun tamamını bekler. Sonrakiler onun arkasından **birer iletim süresi** arayla gelir.",
    "x": "Farklı sayılarla örnek\nİletim 5 ms, yayılma 1 ms, üç hat\nİlk paket: 3 × (5 + 1) = 18 ms\n2. paket: 18 + 5 = 23 ms\n3. paket: 23 + 5 = 28 ms",
    "r": "n. paket = ilk paket + (n − 1) × iletim süresi.",
    "s": "Aralık 35 − 27 = 8 ms, yani bir iletim süresi. 35 + 8 = 43 ms. 81 ms, 27'yi üçle çarpan yanlış hesaptır.",
    "p": 78
   },
   {
    "t": "Başlık ve yük",
    "q": "Bir paket çiziminde hedef adresi başlıkta, öğrencinin gönderdiği metin ise yükte gösteriliyor. Bu ayrım neyi anlatır?",
    "o": [
     "Başlık, kullanıcının okuması için yazdığı metnin tamamıdır",
     "Yük, yalnızca kablonun taşıma kapasitesidir",
     "Başlık yalnızca devre anahtarlamada kullanılır",
     "Başlık eklenince paketin bit uzunluğu değişmez",
     "Başlık aktarımı yöneten bilgiler, yük ise taşınan içeriktir"
    ],
    "a": 4,
    "k": "Paketi zarf ve mektup gibi düşün:\n\n**Başlık (header)** zarfın üstüdür. Hedef adresi gibi, paketi taşımak için gereken bilgiler burada durur.\n**Yük (payload)** mektubun kendisidir, asıl taşınan içerik.\n\nBaşlık da bitlerden oluşur ve paketin boyunu artırır.",
    "r": "Başlık = zarf, yük = mektup.",
    "s": "Hedef adresi aktarımı yönetir, metin ise içeriktir. A ikisini ters çevirir, D ise başlığın da yer kapladığını unutur.",
    "p": 80
   },
   {
    "t": "Devre ve paket anahtarlamayı karşılaştırma",
    "q": "Aynı bağlantıyı kullanan öğrenciler bazen veri gönderiyor, bazen uzun süre sessiz kalıyor. Ayrılmış sabit devreler yerine paketlerin ihtiyaç oldukça bağlantıyı paylaşmasının temel avantajı nedir?",
    "o": [
     "Her paketin aynı sürede ulaşmasını garanti etmesi",
     "Bütün paketlerdeki başlıkları gereksiz hale getirmesi",
     "Bir kullanıcı sessizken bağlantı kapasitesinin diğer kullanıcıların paketlerine ayrılabilmesi",
     "Yayılma gecikmesini sıfıra indirmesi",
     "Her kullanıcıya bağlantının bütün kapasitesini sürekli garanti etmesi"
    ],
    "a": 2,
    "k": "Kesikli (bir gönderip bir susan) trafikte sabit devre çoğu zaman boş durur. **Paket anahtarlama** kapasiteyi kimseye ayırmaz. O anda paketi olan hattı kullanır, susanın yeri boşa gitmez.\n\nBedeli var: herkes aynı anda gönderirse kuyruk oluşur, gecikme garantisi yoktur.",
    "r": "Devre = garanti ama israf. Paket = verimli ama garantisiz.",
    "s": "Kazanç, sessiz kullanıcının kapasitesini başkasının kullanabilmesidir. A ve E garanti iddia eder; paket anahtarlama garanti vermez.",
    "p": 82
   }
  ]
 },
 {
  "d": 9,
  "name": "Telefon ve kablo ağları",
  "qs": [
   {
    "t": "Erişim ağı",
    "q": "Bir evin ağı ile hizmet sağlayıcının ağı arasındaki ilk bağlantı bölümü hangi adla anılır?",
    "o": [
     "Omurga ağı",
     "Erişim ağı",
     "İşletim sistemi",
     "Yerel dosya sistemi",
     "Uygulama protokolü"
    ],
    "a": 1,
    "k": "Evden internete giden yol iki bölüme ayrılır.\n\n**Erişim ağı (access network):** Evin ile sağlayıcının ilk noktası arasındaki son parça. DSL hattı, kablo TV hattı, eve gelen fiber buraya girer.\n**Omurga (backbone):** Sağlayıcının ve şehirlerin arasındaki, herkesin trafiğini taşıyan yüksek kapasiteli bölüm.",
    "r": "Ev ↔ sağlayıcı = erişim. Sağlayıcının içi ve ötesi = omurga.",
    "s": "Soruda “ev ile sağlayıcı arasındaki ilk bağlantı” deniyor, bu erişim ağıdır. Omurga daha içeridedir.",
    "p": 54
   },
   {
    "t": "Modemin görevi",
    "q": "Bir modem, gönderim ve alım yönünde hangi temel işlemleri yapar?",
    "o": [
     "Gönderimde bütün frekansları siler; alımda kabloyu değiştirir.",
     "Gönderimde dosyayı açar; alımda dosyayı arşivler.",
     "Gönderimde tüm ağlara aynı hız garantisi verir.",
     "Gönderimde bilgiyi taşıyıcıya yerleştirir; alımda modüle edilmiş sinyalden bilgiyi çıkarır.",
     "Gönderimde bitleri bayta çevirir; alımda İnternet adresini üretir."
    ],
    "a": 3,
    "k": "Modem iki kelimenin birleşimidir: **mo**dülatör + **dem**odülatör.\n\n**Gönderirken modülasyon:** Bitleri taşıyıcı sinyalin bir özelliğine (genlik, frekans, faz) yerleştirir.\n**Alırken demodülasyon:** Gelen sinyale bakıp bitleri geri çıkarır.",
    "r": "Mo = bindir, dem = indir.",
    "s": "D iki yönü de doğru anlatır: gönderirken taşıyıcıya yerleştir, alırken geri çıkar. Dosya açmak ya da adres üretmek modemin işi değildir.",
    "p": 56
   },
   {
    "t": "Yukarı ve aşağı yön",
    "q": "Yönleri evdeki kullanıcıya göre adlandırıyoruz. Öğrencinin bilgisayarındaki bir dosyayı uzak sunucuya göndermesi hangi yöndedir?",
    "o": [
     "Yukarı yön: kullanıcıdan hizmet sağlayıcıya ve sunucuya doğru",
     "Aşağı yön: sunucudan kullanıcıya doğru",
     "Yukarı yön: yalnız bilgisayarın ekranına doğru",
     "Aşağı yön: kullanıcıdan hizmet sağlayıcıya doğru",
     "Yön bilgisi dosyanın boyutuna göre değişir"
    ],
    "a": 0,
    "k": "Yönler her zaman **kullanıcıya göre** adlandırılır.\n\n**Yukarı yön (upstream):** Kullanıcıdan ağa. Dosya yükleme, fotoğraf gönderme.\n**Aşağı yön (downstream):** Ağdan kullanıcıya. Dosya indirme, video izleme.\n\nDosyanın boyutu yönü değiştirmez.",
    "r": "Senden çıkıyorsa yukarı, sana geliyorsa aşağı.",
    "s": "Öğrenci dosyayı kendinden sunucuya gönderiyor, yani yukarı yön. D şıkkı yönü doğru anlatıp adını yanlış koyar, dikkat.",
    "p": 58
   },
   {
    "t": "Ses bandı ve bakır kablo",
    "q": "Geleneksel telefon görüşmesi için yaklaşık 4 kHz genişliğinde bir kanal ayrılması, bakır abone hattı hakkında hangi yorumu gerektirir?",
    "o": [
     "Bakır kablo hiçbir koşulda 4 kHz üzerini taşıyamaz.",
     "DSL yalnız 4 kHz altındaki frekansları kullanır.",
     "4 kHz, saniyede kesinlikle 4000 bit taşınacağı anlamına gelir.",
     "Ses ve veri aynı bakır çift üzerinde birlikte bulunamaz.",
     "Ses yolunun sınırı, bakır çiftin bütün kullanılabilir frekanslarını tanımlamaz."
    ],
    "a": 4,
    "k": "Eski telefon sistemi ses için yaklaşık 4 kHz'lik bir kanal ayırır. Bu, **telefon hizmetinin** sınırıdır, bakır telin fiziksel sınırı değildir.\n\nAynı tel daha yüksek frekansları da taşıyabilir. DSL tam bunu yapar: ses altta kalır, veri üstteki frekansları kullanır. Ayrıca 4 kHz bir frekans genişliğidir, 4000 bit/s demek değildir.",
    "r": "4 kHz sesin sınırı, telin değil. DSL'in varlığı bunun kanıtı.",
    "s": "Bakır 4 kHz üstünü de taşıyabildiği için E doğrudur. A, B ve D doğru olsaydı aynı hatta telefon ve DSL birlikte çalışamazdı.",
    "p": 60
   },
   {
    "t": "Splitter",
    "q": "Telefon ve DSL aynı bakır çift üzerinde çalışırken splitterın temel görevi nedir?",
    "o": [
     "Her kullanıcının İnternet hızını iki katına çıkarmak",
     "Bütün frekansları yalnız telefona yönlendirmek",
     "Düşük frekanslı telefon yolu ile DSL frekanslarını uygun kollara ayırmak",
     "Baytları sekiz ayrı fiziksel kabloya bölmek",
     "Kablodaki bütün gürültüyü tamamen yok etmek"
    ],
    "a": 2,
    "k": "Telefon hattında iki şey aynı telden gelir: altta ses (düşük frekans), üstte DSL (yüksek frekans). **Splitter (ayırıcı)** bunları frekansa göre ayıran bir filtredir.\n\nTelefon koluna yalnız düşük frekanslar geçer, DSL ise modeme gider. Yalnızca ayırır: hız artırmaz, gürültüyü yok etmez.",
    "r": "Splitter = frekansa göre yol ayrımı.",
    "s": "Görevi telefonun düşük frekanslarıyla DSL'i ayrı kollara vermektir. A ve E'deki “iki kat hız” ve “bütün gürültü” bir filtrenin yapamayacağı işlerdir.",
    "p": 62
   },
   {
    "t": "DSLAM",
    "q": "Hizmet sağlayıcı tarafındaki DSLAM hangi işi yapar?",
    "o": [
     "Evdeki bilgisayarın ekran kartını yönetir.",
     "Birçok abonenin DSL bağlantısını sonlandırır ve trafiğini sağlayıcı ağına toplar.",
     "İnternetteki her sunucunun diskini aboneye ayırır.",
     "Yalnızca televizyon anteninden analog yayın alır.",
     "Bakır kabloyu kendiliğinden optik fibere dönüştürür."
    ],
    "a": 1,
    "k": "**DSLAM**, Digital Subscriber Line Access Multiplexer demektir. Son kelime işi anlatır: **çoklayıcı**.\n\nMahalledeki her abonenin DSL hattı santralde DSLAM'a gelir. DSLAM bu hatları sonlandırır ve hepsinin trafiğini sağlayıcının ağına giden ortak bağlantıda toplar.",
    "r": "Evde DSL modem, santralde DSLAM.",
    "s": "Birçok aboneyi sonlandırıp trafiği toplayan B'dir. Evdeki cihazı yönetmek ya da kabloyu dönüştürmek görevi değildir.",
    "p": 64
   },
   {
    "t": "DMT tonlarının toplam hızı",
    "q": "Bir DMT öğretim modelinde dört ton sırasıyla 4, 2, 0 ve 3 bit/sembol taşıyor. Her ton saniyede 1000 sembol gönderiyor. Ek yük yok sayılırsa toplam bit hızı kaçtır?",
    "o": [
     "1000 bit/s",
     "3000 bit/s",
     "4000 bit/s",
     "9000 bit/s",
     "12 000 bit/s"
    ],
    "a": 3,
    "k": "**DMT**, hattı çok sayıda dar tona böler. Tonlar aynı anda çalışır. Temiz tona çok, gürültülü tona az bit yüklenir. Hiç bit taşımayan ton da olabilir.\n\n1. Bütün tonların bit/sembol değerlerini **topla**.\n2. Saniyedeki sembol sayısıyla **çarp**.",
    "x": "Farklı sayılarla örnek\nTonlar 5, 3, 1 bit/sembol; 2000 sembol/s\nToplam 9 bit/sembol\n9 × 2000 = 18 000 bit/s",
    "r": "Önce topla, sonra sembol hızıyla çarp. Sıfır taşıyan ton katkı yapmaz.",
    "s": "4 + 2 + 0 + 3 = 9 bit/sembol. 9 × 1000 = 9000 bit/s.",
    "p": 66
   },
   {
    "t": "Asimetrik hız ve yükleme süresi",
    "q": "Örnek bir bağlantının aşağı yön hızı 8 Mbit/s, yukarı yön hızı 1 Mbit/s. Kullanıcı 8 MB dosyayı sunucuya yüklüyor. 1 MB = 1 000 000 bayt ve ek yük yok kabul edilirse ideal süre kaçtır?",
    "o": [
     "64 saniye",
     "8 saniye",
     "1 saniye",
     "0,125 saniye",
     "512 saniye"
    ],
    "a": 0,
    "k": "Burada iki tuzak var.\n\n**Hangi hız?** Dosyayı sunucuya **yüklüyorsan** yukarı yön, indiriyorsan aşağı yön hızı kullanılır.\n**Birim:** Dosya MB (bayt), hız Mbit/s (bit). MB'yi 8 ile çarpıp Mbit yap.\n\n**süre = dosya (Mbit) ÷ hız (Mbit/s)**",
    "x": "Farklı sayılarla örnek\n5 MB yükleme, yukarı yön 2 Mbit/s\n5 × 8 = 40 Mbit\n40 ÷ 2 = 20 s",
    "r": "Yükleme → yukarı hız. MB → ×8.",
    "s": "8 MB = 64 Mbit. Yükleme olduğu için 1 Mbit/s kullanılır: 64 saniye. Aşağı yön hızını kullanan ve 8 ile çarpan 8 s bulur (B).",
    "p": 68
   },
   {
    "t": "DMT frekans ızgarası",
    "q": "Klasik bir ADSL frekans ızgarasında 256 × 4,3125 kHz = 1104 kHz gösteriliyor. Bu çizimden hangi sonuç çıkarılabilir?",
    "o": [
     "256 tonun tamamı mutlaka kullanıcı verisi taşır.",
     "Her DSL türü aynı 256 ton düzenini kullanır.",
     "256, saniyedeki kullanıcı bit sayısıdır.",
     "4,3125 kHz, her durumda 4312,5 bit/s demektir.",
     "Bu bir frekans ızgarasıdır; bütün tonların kullanıcı verisine ayrıldığı varsayılamaz."
    ],
    "a": 4,
    "k": "ADSL'in klasik düzeninde hat 256 konuma bölünür, her biri 4,3125 kHz genişliğindedir. 256 × 4,3125 = 1104 kHz, yalnızca **frekansların nasıl dizildiğini** gösterir.\n\nHepsi veri taşımaz: en alttakiler sese ayrılır, bazıları denetim için kullanılır, bazıları boş kalır. kHz de bit/s değildir.",
    "r": "Izgara = yerleşim planı. Ne kadar veri taşındığını söylemez.",
    "s": "Çizimden çıkan tek güvenli sonuç bunun bir frekans ızgarası olduğudur. “Tamamı”, “her DSL”, “her durumda” diyen şıklar fazla ileri gider.",
    "p": 70
   },
   {
    "t": "HFC ağında CMTS",
    "q": "Fiber ile koaksiyeli birlikte kullanan HFC erişiminde abonenin evinde kablo modem (CM) bulunuyor. Sağlayıcı tarafında kablo modemlerle veri alışverişini yöneten sistem hangisidir?",
    "o": [
     "Evdeki telefon ahizesi",
     "Yalnız optik sinyali koaksiyel bölgeye taşıyan fiber düğüm",
     "Kablo modem sonlandırma sistemi (CMTS)",
     "Bilgisayarın dosya yöneticisi",
     "Yalnız pasif TV anteni"
    ],
    "a": 2,
    "k": "**HFC** (hibrit fiber-koaksiyel), kablo TV şirketlerinin internet ağıdır. Parçaları:\n\n**CM:** Abonenin evindeki kablo modem.\n**Fiber düğüm:** Işığı koaksiyel sinyaline çeviren ara nokta.\n**CMTS:** Sağlayıcı tarafında, bütün kablo modemlerin bağlandığı ve onları yöneten sistem.\n\nDSL'deki DSLAM'ın kablo dünyasındaki karşılığı CMTS'tir.",
    "r": "DSL: modem ↔ DSLAM. Kablo: CM ↔ CMTS.",
    "s": "Sağlayıcı tarafında modemlerle veri alışverişini yöneten CMTS'tir. B'deki fiber düğüm yalnızca sinyali dönüştürüp taşır.",
    "p": 72
   },
   {
    "t": "Paylaşılan aşağı yön kapasitesi",
    "q": "Bir öğretim modelinde 120 Mbit/s toplam aşağı yön kapasitesini aynı anda etkin dört kullanıcı eşit paylaşıyor. Ek yük yoksa kullanıcı başına düşen hız kaçtır?",
    "o": [
     "120 Mbit/s",
     "30 Mbit/s",
     "60 Mbit/s",
     "15 Mbit/s",
     "480 Mbit/s"
    ],
    "a": 1,
    "k": "Kablo erişiminde aşağı yön kapasitesi mahalledeki aboneler arasında **paylaşılır**. Eşit paylaşım varsayılırsa:\n\n**kişi başı hız = toplam kapasite ÷ o anda etkin kullanıcı sayısı**",
    "x": "Farklı sayılarla örnek\n200 Mbit/s, 5 etkin kullanıcı\n200 ÷ 5 = 40 Mbit/s",
    "r": "Ortak hat: böl. Çarpma.",
    "s": "120 ÷ 4 = 30 Mbit/s. A, kapasitenin herkese ayrı verildiğini sanır; E ise bölmek yerine çarpar.",
    "p": 74
   },
   {
    "t": "Tam frekans kanalı sayısı",
    "q": "200 MHz genişliğindeki bir bölgeye her biri 6 MHz olan tam kanallar yerleştirilecek. Bu modelde ek koruma payı yok. Kaç tam kanal sığar?",
    "o": [
     "30",
     "32",
     "34",
     "33",
     "200"
    ],
    "a": 3,
    "k": "Bir frekans bölgesine kaç kanal sığdığı bölmeyle bulunur:\n\n**kanal sayısı = bölge genişliği ÷ kanal genişliği**, aşağı yuvarlanır.\n\nArtan parça tam bir kanala yetmediği için sayılmaz. Sağlamasını çarparak yap.",
    "x": "Farklı sayılarla örnek\n100 MHz bölge, 8 MHz kanal\n100 ÷ 8 = 12,5 → 12 kanal (96 MHz, 4 MHz artar)",
    "r": "Böl, aşağı yuvarla.",
    "s": "200 ÷ 6 = 33,3 → 33. Sağlama: 33 × 6 = 198 sığar, 34 × 6 = 204 sığmaz.",
    "p": 76
   },
   {
    "t": "QAM sembol hızı ve bit hızı",
    "q": "64-QAM kullanılan bir öğretim modelinde her sembol 6 bit taşıyor. Sembol hızı saniyede 4 milyon sembol ise ek yük öncesi bit hızı kaçtır?",
    "o": [
     "24 Mbit/s",
     "4 Mbit/s",
     "6 Mbit/s",
     "64 Mbit/s",
     "256 Mbit/s"
    ],
    "a": 0,
    "k": "**bit hızı = sembol hızı × sembol başına bit**\n\n64-QAM'deki 64, kaç farklı sembol olduğudur, taşınan bit değildir. 2⁶ = 64 olduğu için bir sembol 6 bit taşır.",
    "x": "Farklı sayılarla örnek\n16-QAM → 2⁴ = 16 → 4 bit/sembol\n5 milyon sembol/s\n4 × 5 = 20 Mbit/s",
    "r": "64-QAM → 6 bit. 64 ile değil 6 ile çarp.",
    "s": "6 bit × 4 milyon sembol/s = 24 Mbit/s. 256 Mbit/s, 64 ile çarpma hatasıdır (E).",
    "p": 78
   },
   {
    "t": "Yukarı yön zaman planlaması",
    "q": "Birçok kablo modem aynı yukarı yön ortamını kullanıyor. CMTS, veri gönderme zamanlarını modemlere tahsis ediyor. Bu düzenin temel amacı nedir?",
    "o": [
     "Bütün modemlerin aynı anda aynı aralıkta veri göndermesini zorunlu kılmak",
     "Her kullanıcının kablosunu fiziksel olarak ayrı bir İnternet ağına çevirmek",
     "Aşağı yönü tamamen kapatmak",
     "Kontrol ve istek iletilerinin de hiçbir koşulda çakışmayacağını garanti etmek",
     "Veri gönderme fırsatlarını planlayarak ortak yukarı yön ortamını paylaşmak"
    ],
    "a": 4,
    "k": "Yukarı yönde bütün kablo modemler aynı ortama konuşur. İkisi aynı anda konuşursa sinyaller çakışır. Bu yüzden **CMTS söz sırası verir**: modem istekte bulunur, CMTS ona bir zaman aralığı ayırır, modem veriyi o aralıkta yollar.\n\nVeri aralıkları planlıdır, ama ilk istek iletileri yine çakışabilir.",
    "r": "Ortak yukarı yön: önce izin, sonra veri.",
    "s": "Amaç, gönderme fırsatlarını planlayıp ortamı paylaşmaktır. A çakışma yaratır; D ise “hiçbir koşulda” diyerek istek aşamasındaki çakışmaları yok sayar.",
    "p": 80
   },
   {
    "t": "Ayrı yerel hat ve ortak İnternet yolu",
    "q": "Bir DSL abonesinin evinden DSLAM’a uzanan bakır çifti kendisine ayrıdır. Bu bilgi tek başına hangi sonucu destekler?",
    "o": [
     "Abonenin İnternetteki bütün yolu yalnız kendisine ayrılmıştır.",
     "Uzak sunucu hiçbir zaman darboğaz oluşturamaz.",
     "Yerel bakır bölüm ayrıdır; sağlayıcı ve İnternet içindeki kapasite yine paylaşılabilir.",
     "Wi-Fi kullanımı dosya aktarım hızını hiçbir koşulda etkilemez.",
     "Uygulama hızı her zaman DSL hat hızına eşittir."
    ],
    "a": 2,
    "k": "DSL'de evinden DSLAM'a giden bakır çift yalnız senindir. Ama yol orada bitmez:\n\nev → DSLAM → sağlayıcı ağı → internet → sunucu\n\nDSLAM'dan sonrasını başkalarıyla **paylaşırsın**. Darboğaz evdeki Wi-Fi'da, sağlayıcıda ya da uzak sunucuda da olabilir.",
    "r": "Ayrı olan yalnız ilk parça. Uçtan uca garanti değil.",
    "s": "Bilgi yalnız yerel bakır bölümü anlatır, C de tam bunu söyler. Diğerleri bu tek parçadan bütün yol için garanti çıkarır.",
    "p": 82
   }
  ]
 },
 {
  "d": 10,
  "name": "Hata saptama ve düzeltme",
  "qs": [
   {
    "t": "Tek bit hatası",
    "q": "Gönderilen veri 001101, alınan veri 001001. İki dizide bitlerin sırası ve uzunluğu aynı. Bu değişim nasıl adlandırılır?",
    "o": [
     "Hiç bit hatası yoktur.",
     "Tek bit hatası vardır.",
     "İki bit hatası vardır.",
     "Üç bit hatası vardır.",
     "Bütün bitler değişmiştir."
    ],
    "a": 1,
    "k": "Gönderilen ve alınan diziyi alt alta yaz, **aynı konumdaki** bitleri karşılaştır. Farklı olan konum sayısı, hatalı bit sayısıdır.\n\nTek konum değiştiyse **tek bit hatası**, birden çok konum değiştiyse çok bitli hata denir.",
    "x": "Farklı örnek\n1 1 0 0 1\n1 0 0 1 1\n  ^   ^     iki konum farklı → 2 bit hatası",
    "r": "Alt alta yaz, farkları say.",
    "s": "001101 ile 001001 yalnız soldan 4. bitte farklıdır (1 → 0). Tek bit hatası.",
    "p": 69
   },
   {
    "t": "Burst hata uzunluğu",
    "q": "Gönderilen veri 00000000, alınan veri 01010100. Burst uzunluğunu ilk değişen bitten son değişen bite kadar, iki uç da dahil sayıyoruz. Bu burst uzunluğu kaç bittir?",
    "o": [
     "2 bit",
     "3 bit",
     "4 bit",
     "5 bit",
     "6 bit"
    ],
    "a": 3,
    "k": "**Burst (patlama) uzunluğu**, ilk bozulan bitten son bozulan bite kadar olan aralıktır. İki uç dahildir, aradaki sağlam bitler de sayılır.\n\n**uzunluk = son konum − ilk konum + 1**\n\nBozulan bit sayısıyla aynı şey değildir.",
    "x": "Farklı örnek\nBozulan konumlar 3, 4 ve 9\nBurst: 9 − 3 + 1 = 7 bit\nBozulan bit: 3",
    "r": "Son − ilk + 1. +1'i unutma.",
    "s": "Bozulan konumlar 2, 4, 6. 6 − 2 + 1 = 5 bit. 3 bozulan bit sayısıdır (B), 4 ise +1'i unutanların sonucudur (C).",
    "p": 71
   },
   {
    "t": "Artıklık ve kontrol bilgisi",
    "q": "Gönderici, veriden hesapladığı ek kontrol bitlerini veriyle birlikte gönderiyor. Bu ek bilginin hata denetimindeki amacı nedir?",
    "o": [
     "Alıcıya veriyi denetleyebileceği ek bir ilişki sağlamak",
     "Gönderilen kullanıcı verisinin uzunluğunu her zaman azaltmak",
     "Verinin içeriğini herkes için otomatik olarak gizlemek",
     "İletim ortamındaki gürültüyü fiziksel olarak ortadan kaldırmak",
     "Her hata örüntüsünü koşulsuz ve eksiksiz düzeltmek"
    ],
    "a": 0,
    "k": "**Artıklık (redundancy):** Gönderici veriden bir kontrol bilgisi hesaplar ve ekler. Alıcı aynı hesabı yapar. İlişki tutmuyorsa hata vardır.\n\nBu ek bilgi gürültüyü yok etmez, veriyi gizlemez, kısaltmaz (tersine uzatır) ve her hatayı düzeltemez.",
    "r": "Ek bit = alıcının sağlama yapabilmesi.",
    "s": "Amaç alıcıya denetleyebileceği bir ilişki vermektir. E'deki “koşulsuz ve eksiksiz” ifadesini hiçbir kod sağlamaz.",
    "p": 73
   },
   {
    "t": "Çift parite biti",
    "q": "Veri 1011. Verinin dört biti değiştirilmeden sağ ucuna bir çift parite (even parity) biti eklenecek. Gönderilecek beş bitlik dizi hangisidir?",
    "o": [
     "10110",
     "10101",
     "10111",
     "11011",
     "01111"
    ],
    "a": 2,
    "k": "**Çift parite:** Veri ve parite biti birlikte sayıldığında 1'lerin sayısı **çift** olmalıdır.\n\n1'leri say. Tekse sonuna 1, çiftse 0 ekle. Verinin kendisine dokunma.",
    "x": "Farklı örnekler\n1001 → iki tane 1, zaten çift → 10010\n0100 → bir tane 1, tek → 01001",
    "r": "1 sayısı tekse 1 ekle, çiftse 0 ekle.",
    "s": "1011'de üç tane 1 var, tek. Sona 1 eklenir: 10111. D ve E'de verinin bitleri değişmiştir, onları baştan ele.",
    "p": 75
   },
   {
    "t": "Parite denetiminin sınırı",
    "q": "Çift pariteli geçerli dizi 10111 olarak gönderiliyor. İletimde ilk iki bit değişiyor ve 01111 alınıyor. Alıcı yalnız bir parite bitini denetliyor. Ne olur?",
    "o": [
     "Denetim ilk hatanın tam konumunu bulur.",
     "Denetim iki hatayı da kendiliğinden düzeltir.",
     "İki değişim toplam 1 sayısını mutlaka tek yapar.",
     "Parite denetimi her iki bit hatasını kesin saptar.",
     "Toplam 1 sayısı çift kaldığı için hata saptanmaz."
    ],
    "a": 4,
    "k": "Tek parite biti yalnızca “1 sayısı tek mi çift mi” diye bakar.\n\n**Tek sayıda** bit değişirse teklik-çiftlik bozulur, hata yakalanır.\n**Çift sayıda** bit değişirse yine çift kalır, hata **fark edilmez**.\n\nParite hatanın yerini de bulamaz, düzeltemez de.",
    "x": "Farklı örnek (çift parite)\nGiden 11000 (iki tane 1)\nGelen 10100 (iki bit değişti, yine iki tane 1)\n→ denetim geçer, hata kaçar",
    "r": "Parite tek sayıda hatayı yakalar, çift sayıdakini kaçırır.",
    "s": "01111'de dört tane 1 var, çift. Denetim geçer ve iki bitlik hata saptanmaz.",
    "p": 77
   },
   {
    "t": "XOR işlemi",
    "q": "XOR işleminde aynı iki bit 0, farklı iki bit 1 verir; elde ve ödünç yoktur. 1011 XOR 1100 işleminin dört bitlik sonucu nedir?",
    "o": [
     "0110",
     "0111",
     "1000",
     "1001",
     "1111"
    ],
    "a": 1,
    "k": "**XOR** kuralı: aynıysa 0, farklıysa 1. Her sütun bağımsızdır, elde yoktur.\n\n0⊕0 = 0, 1⊕1 = 0, 0⊕1 = 1, 1⊕0 = 1",
    "x": "Farklı örnek\n1 0 0 1\n0 1 0 1\n-------\n1 1 0 0",
    "r": "Aynı → 0, farklı → 1.",
    "s": "1⊕1 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕0 = 1. Sonuç 0111.",
    "p": 79
   },
   {
    "t": "Hamming uzaklığı",
    "q": "Hamming uzaklığı, aynı uzunluktaki iki dizinin farklı olduğu bit konumlarının sayısıdır. 101101 ile 100001 arasındaki Hamming uzaklığı kaçtır?",
    "o": [
     "0",
     "1",
     "3",
     "2",
     "4"
    ],
    "a": 3,
    "k": "**Hamming uzaklığı:** Aynı uzunluktaki iki dizinin kaç konumda farklı olduğu. XOR'layıp 1'leri saymak da aynı sonucu verir.\n\nYalnızca farklı konumlar sayılır. Aradaki aralık sayılmaz, o burst uzunluğudur.",
    "x": "Farklı örnek\n1 1 0 1 0\n0 1 1 1 1\nFarklı konumlar: 1, 3, 5 → uzaklık 3",
    "r": "XOR'la, 1'leri say.",
    "s": "101101 ⊕ 100001 = 001100. İki tane 1 var, uzaklık 2.",
    "p": 81
   },
   {
    "t": "Minimum uzaklık ve hata saptama",
    "q": "Bir blok kodun farklı geçerli kod sözcükleri arasındaki minimum Hamming uzaklığı d_min = 4. Alıcı geçerli kod sözcüğü olup olmadığını denetliyor. Bir sözcükteki en fazla kaç bit hatasının saptanacağı her durumda garanti edilir?",
    "o": [
     "3 bit hatası",
     "4 bit hatası",
     "5 bit hatası",
     "6 bit hatası",
     "7 bit hatası"
    ],
    "a": 0,
    "k": "d_min, iki geçerli sözcük arasındaki en küçük farktır. Hata **saptamak** için bozulmuş sözcüğün başka bir geçerli sözcüğe dönüşmemesi yeter.\n\nd_min kadar hata bir sözcüğü ötekine çevirebilir. Bir eksiği ise çeviremez:\n\n**saptama garantisi = d_min − 1**",
    "x": "Farklı sayıyla örnek\nd_min = 6 → 6 − 1 = 5 hata kesin saptanır",
    "r": "Saptama: d − 1. Düzeltme: (d − 1) ÷ 2.",
    "s": "4 − 1 = 3. Dört hata bir geçerli sözcüğü başka bir geçerli sözcüğe çevirebilir, bu yüzden B garanti değildir.",
    "p": 83
   },
   {
    "t": "Minimum uzaklık ve hata düzeltme",
    "q": "Bir blok kodun minimum Hamming uzaklığı d_min = 5. Alıcı en yakın geçerli kod sözcüğünü seçiyor. Bir sözcükteki en fazla kaç bit hatasının doğru düzeltileceği her durumda garanti edilir?",
    "o": [
     "0 bit hatası",
     "1 bit hatası",
     "2 bit hatası",
     "3 bit hatası",
     "4 bit hatası"
    ],
    "a": 2,
    "k": "**Düzeltmek**, saptamaktan zordur: alıcı bozuk sözcüğü en yakın geçerli sözcüğe götürür. Doğru sözcüğün hâlâ en yakın olması için hata sayısı uzaklığın yarısından az olmalıdır.\n\n**düzeltme garantisi = (d_min − 1) ÷ 2**, aşağı yuvarlanır.",
    "x": "Farklı sayılarla örnek\nd_min = 7 → 6 ÷ 2 = 3 hata\nd_min = 4 → 3 ÷ 2 = 1,5 → 1 hata",
    "r": "Saptama: d − 1. Düzeltme: onun yarısı.",
    "s": "(5 − 1) ÷ 2 = 2. Soru “düzeltme” diyor; 4 cevabı aynı kodun saptama sınırıdır (E).",
    "p": 85
   },
   {
    "t": "CRC'de bölmeye hazırlık",
    "q": "CRC öğretim modelinde üreteç 1011 olarak seçiliyor. Bu üreteç 4 bit uzunluğunda ve derecesi 3. Gönderici kalanı hesaplamadan önce verinin sağına kaç tane 0 ekler?",
    "o": [
     "0 tane",
     "1 tane",
     "2 tane",
     "4 tane",
     "3 tane"
    ],
    "a": 4,
    "k": "CRC'de veri sağına, kalan için yer açmak üzere 0'lar eklenir. Kaç tane? **Üretecin derecesi kadar**, yani:\n\n**üreteç bit sayısı − 1**\n\nKalan da tam bu kadar bit olur ve sonunda o 0'ların yerine yazılır.",
    "x": "Farklı örnek\nÜreteç 10011 → 5 bit → derece 4 → 4 tane 0",
    "r": "Üreteç kaç bitse bir eksiği kadar 0.",
    "s": "1011 dört bit, derecesi 3. Üç tane 0 eklenir. 4 diyen (D) bit sayısını derece sanmıştır.",
    "p": 87
   },
   {
    "t": "CRC kalanı",
    "q": "Veri 1101 ve CRC üreteci 1011. Dersteki kurala göre verinin sağına üç 0 eklenip 1101000 elde ediliyor. Bu dizinin 1011 ile mod-2 bölünmesinin üç bitlik kalanı nedir?",
    "o": [
     "000",
     "010",
     "011",
     "001",
     "101"
    ],
    "a": 3,
    "k": "CRC bölmesi, çıkarma yerine XOR kullanılan bölmedir. Soldan başla:\n\nEn soldaki 1'i bul, üreteci onun altına hizala, XOR'la. Kalan üreteçten kısa olana kadar tekrarla. Son 3 bit kalandır.",
    "x": "Farklı örnek: veri 1001, üreteç 1011\n1001000\n1011        XOR → 0010000\n  1011      XOR → 0000110\nEn soldaki 1 artık son 3 bitte, dur\nKalan 110",
    "r": "En soldaki 1'e hizala, XOR'la, son 3 bite inene kadar sürdür.",
    "s": "Kalan 001. Gönderilen dizi 1101 + 001 = 1101001 olur.",
    "sx": "1101000\n1011        → 0110000\n 1011       → 0011100\n  1011      → 0001010\n   1011     → 0000001",
    "p": 89
   },
   {
    "t": "CRC denetiminin yorumu",
    "q": "Alıcı, aldığı veri ve CRC bitlerini birlikte aynı üretece bölüyor ve kalan 000 çıkıyor. Bu sonuç nasıl yorumlanmalıdır?",
    "o": [
     "İletimde hiç gürültü oluşmadığı kesinleşmiştir.",
     "Hata varsa konumu ve doğru bit değeri bulunmuştur.",
     "Bu CRC denetiminde hata saptanmamıştır; bazı hata örüntüleri yine kaçabilir.",
     "Alınan bitler otomatik olarak özgün hâline düzeltilmiştir.",
     "Veri gizliliği ve gönderenin kimliği doğrulanmıştır."
    ],
    "a": 2,
    "k": "Alıcı veri + CRC'yi üretece böler.\n\n**Kalan sıfır değilse:** kesin hata var.\n**Kalan sıfırsa:** bu denetim hata **görmedi**. Büyük olasılıkla sağlamdır, ama üretecin göremediği nadir hata desenleri de sıfır kalan verebilir.\n\nCRC yalnızca saptar. Yer bulmaz, düzeltmez, şifrelemez, kimlik doğrulamaz.",
    "r": "Kalan 0 = “hata görmedim”, “hata yok” değil.",
    "s": "C hem sonucu hem sınırını doğru söyler. A “kesinleşmiştir” diyerek fazla ileri gider; B, D ve E CRC'nin yapmadığı işlerdir.",
    "p": 91
   },
   {
    "t": "Hamming (7,4) bit yerleşimi",
    "q": "Derste Hamming (7,4) için konumlar soldan sağa 1–7 numaralanıyor. Parite bitleri 1, 2 ve 4. konumlara ayrılıyor. Dört veri biti hangi konumlara yerleşir?",
    "o": [
     "1, 2, 4 ve 7",
     "3, 5, 6 ve 7",
     "1, 3, 5 ve 7",
     "2, 3, 5 ve 6",
     "2, 4, 6 ve 7"
    ],
    "a": 1,
    "k": "Hamming (7,4): toplam 7 bit, 4'ü veri, 3'ü parite.\n\nParite bitleri **2'nin kuvveti** olan konumlara oturur: 1, 2, 4. Veri kalan konumları sırayla doldurur.",
    "x": "Konum  1  2  3  4  5  6  7\n       p  p  ?  p  ?  ?  ?\n? işaretli yerler veri",
    "r": "1, 2, 4 parite. Kalan veri.",
    "s": "1–7'den 1, 2, 4 çıkınca 3, 5, 6, 7 kalır. İçinde 1, 2 veya 4 geçen her şık yanlıştır.",
    "p": 93
   },
   {
    "t": "Hamming sendromu ve düzeltme",
    "q": "Çift pariteli Hamming (7,4) modelinde konum 1 solda. Alınan 0110001 için denetimler s1 = 0, s2 = 1, s4 = 1 çıkıyor. Sendrom s4s2s1 = 110 olarak okunuyor. En fazla tek bit hatası varsayımında hangi konum ters çevrilir?",
    "o": [
     "1. konum",
     "2. konum",
     "3. konum",
     "4. konum",
     "6. konum"
    ],
    "a": 4,
    "k": "Hamming'de alıcı üç denetim yapar: s1, s2, s4. Sonuç 0 ise o grup sağlam, 1 ise bozuk. Bunları **s4 s2 s1** sırasıyla yan yana yazınca çıkan ikili sayı **hatalı bitin konumudur**. O bit ters çevrilir.\n\n**konum = 4·s4 + 2·s2 + 1·s1**\n\nSendrom 000 ise hata görülmemiştir.",
    "x": "Farklı örnek\ns1 = 1, s2 = 0, s4 = 1 → 101\n4 + 0 + 1 = 5 → 5. konum",
    "r": "s4 s2 s1'i ikili sayı gibi oku: sayı = konum.",
    "s": "110 → 4 + 2 + 0 = 6. 6. bit ters çevrilir: 0110001 → 0110011. s1'i başa yazıp 011 okuyan 3 bulur (C).",
    "p": 95
   },
   {
    "t": "Küçük checksum modeli",
    "q": "Dört bitlik birin tümleyeni toplamı (one's-complement) öğretim modelinde veri sözcükleri 1100 ve 1010. Toplam 10110; solda taşan 1 sağdaki 0110'a eklenince 0111 elde ediliyor. Checksum için bu dört bitin tümleyeni alınır. Checksum hangisidir?",
    "o": [
     "1000",
     "0111",
     "1001",
     "0110",
     "0001"
    ],
    "a": 0,
    "k": "Checksum adımları (birin tümleyeni):\n\n1. Sözcükleri topla.\n2. Soldan taşan 1 varsa sağa geri ekle.\n3. Çıkan sonucun **her bitini ters çevir**. Checksum budur.\n\nSoruda ilk iki adım yapılmış, sana yalnız üçüncüsü kalmış.",
    "x": "Farklı örnek: 1001 ve 1011\nToplam 10100 → taşan 1\n0100 + 1 = 0101\nTersi: 1010 → checksum",
    "r": "Topla, taşanı geri ekle, ters çevir.",
    "s": "0111'in her biti ters çevrilir: 1000. B, son adımı yapmadan toplamı bırakanların cevabıdır.",
    "p": 97
   }
  ]
 },
 {
  "d": 11,
  "name": "Çerçeveleme ve ARQ",
  "qs": [
   {
    "t": "Sensörden iki ölçüm",
    "q": "Bir sensör 21 ve 735 ölçümlerini art arda yolluyor. Alıcının 21735 dizisini doğru yerden ayırmasını hangi işlem sağlar?",
    "o": [
     "Akış denetimi",
     "Hata saptama",
     "Çerçeveleme",
     "Yeniden iletim",
     "Sıkıştırma"
    ],
    "a": 2,
    "k": "Hatta bitler kesintisiz akar. Alıcı 21735 görünce bunun 21 + 735 mi, 217 + 35 mi olduğunu bilemez. **Çerçeveleme (framing)** her mesajın başını ve sonunu işaretler.\n\nBenzer görünen iki işi ayır: **hata saptama** bitler bozuldu mu diye bakar, **akış denetimi** gönderenin hızını ayarlar.",
    "r": "Sınır sorunu → çerçeveleme. Bozulma → hata denetimi. Hız → akış denetimi.",
    "s": "Sorun iki mesajın nerede ayrıldığıdır, bunu çerçeveleme çözer. Bitler sağlam olduğu için hata saptama işe yaramaz.",
    "p": 42
   },
   {
    "t": "Bayt ekleme",
    "q": "F sınır, E kaçış baytıdır. Verideki her F ve E’nin önüne E ekleniyor. Sınır baytlarını saymadan F E Z nasıl iletilir?",
    "o": [
     "E F E E Z",
     "E F E Z",
     "F E E Z",
     "E E F E Z",
     "F E F E E Z F"
    ],
    "a": 0,
    "k": "Çerçevenin başında ve sonunda **F (flag)** vardır. Verinin içinde de F geçerse alıcı çerçeve bitti sanır. Bunu önlemek için özel baytların önüne **E (escape)** konur: “sonraki bayt veridir” demektir.\n\nE'nin kendisi de özel olduğu için verideki E'nin önüne de E konur. Baytları soldan sağa tek tek çevir:",
    "x": "F  →  E F\nE  →  E E\nbaşka bayt  →  aynen kalır\n\nFarklı örnek: A E F  →  A · E E · E F  =  A E E E F",
    "r": "Verideki F ve E'nin önüne birer E. Diğerlerine dokunma.",
    "s": "F → E F, E → E E, Z → Z. Birleşince E F E E Z. B şıkkı verideki E'yi korumayı unutur, E şıkkı ise sorunun istemediği sınır baytlarını ekler.",
    "p": 44
   },
   {
    "t": "Bit ekleme",
    "q": "Gönderici art arda beş adet 1 gördüğünde hemen bir 0 ekliyor. Bayraklar hariç, 1111101 dizisi hatta nasıl çıkar?",
    "o": [
     "1111101",
     "11110101",
     "11111010",
     "11111001",
     "01111101"
    ],
    "a": 3,
    "k": "Çerçeve sınırı 01111110'dır, yani altı tane 1 içerir. Verinin içinde bu desen oluşmasın diye gönderici **beş tane 1'den sonra hemen bir 0 ekler**.\n\nSonraki bit zaten 0 olsa bile ekler, çünkü alıcı beş 1'den sonraki ilk 0'ı her zaman siler.",
    "x": "Farklı örnek\nVeri:  1 1 1 1 1 1 0\nBeş 1'den sonra 0 ekle, kalanı aynen yaz\nHat:   1 1 1 1 1 [0] 1 0",
    "r": "Beş 1 say, 0 koy, kalanı aynen yaz. Çıktı bir bit uzar.",
    "s": "11111 + eklenen 0 + kalan 01 = 11111001. Veride zaten 0 var diye eklememek (A) yanlıştır; alıcı o 0'ı silip veriyi bozardı.",
    "p": 46
   },
   {
    "t": "Bozuk çerçeve ve ARQ",
    "q": "Dur ve Bekle ARQ’da alıcı bozuk çerçeveyi atıyor. Onay gelmeden süre doluyor. Kayıp veriyi hangi işlem tamamlar?",
    "o": [
     "Alıcı bozuk veriyi olduğu gibi teslim eder.",
     "Alıcı yalnızca kontrol alanını siler.",
     "Gönderici bir sonraki çerçeveye geçer.",
     "Gönderici sakladığı çerçeveyi tekrar yollar.",
     "Gönderici yalnızca onay mesajını yollar."
    ],
    "a": 3,
    "k": "**ARQ**, “onay gelmezse yeniden gönder” yöntemidir. Dur ve Bekle'de akış şöyledir:\n\n1. Gönderici çerçeveyi yollar, **kopyasını saklar**, sayacı başlatır.\n2. Alıcı sağlam alırsa ACK yollar. Bozuksa atar ve susar.\n3. ACK gelmeden süre dolarsa gönderici **sakladığı kopyayı** tekrar yollar.",
    "r": "Süre doldu + ACK yok = aynı çerçeveyi tekrar yolla.",
    "s": "Bozuk çerçeve atıldı, veri alıcıda yok. Tek çare göndericinin sakladığı kopyadır. Sonrakine geçmek (C) veriyi kalıcı olarak kaybettirir.",
    "p": 48
   },
   {
    "t": "Tampon neden doluyor?",
    "q": "Alıcı saniyede 5 çerçeve işliyor. Gönderici saniyede 8 sağlam çerçeve yolluyor. Tamponun taşmasını hangi mekanizma önleyebilir?",
    "o": [
     "Bayt ekleme",
     "Akış denetimi",
     "Hata saptama",
     "Sıra numarası verme",
     "Çerçeve sınırı ekleme"
    ],
    "a": 1,
    "k": "Gönderici alıcıdan hızlıysa fark tamponda birikir. Tampon dolunca sağlam çerçeveler bile atılır.\n\n**Akış denetimi (flow control)**, alıcının “yavaşla” ya da “bekle” diyebilmesidir. Gönderici alıcının boş yerine göre yollar.",
    "x": "Farklı sayılarla örnek\nGelen 10/s, işlenen 7/s\nBirikim 10 − 7 = 3 çerçeve/s\n6 yerlik tampon 2 saniyede dolar",
    "r": "Hızlı gönderici + yavaş alıcı = akış denetimi.",
    "s": "Her saniye 8 − 5 = 3 çerçeve birikiyor. Sorun hız farkıdır. Çerçeveler sağlam olduğu için hata saptama çözmez.",
    "p": 50
   },
   {
    "t": "Toplu onayın anlamı",
    "q": "Geriye N’de toplu ACK, sıradaki beklenen numarayı bildirir. Numaralar 0’dan başlıyor ve henüz başa dönmedi. ACK 5 ne anlatır?",
    "o": [
     "Yalnız 5 alındı.",
     "0 ile 5 arası alındı, sırada 6 var.",
     "Yalnız 4 alındı.",
     "0 ile 3 arası alındı, sırada 4 var.",
     "0 ile 4 arası alındı, sırada 5 var."
    ],
    "a": 4,
    "k": "Bu derste Geriye N'nin (Go-Back-N) ACK'i iki şey söyler:\n\n**Sıradaki:** ACK n, “şimdi n'yi bekliyorum” demektir. n henüz gelmemiştir.\n**Toplu:** n'den önceki **hepsi** sırayla alınmıştır.",
    "x": "Farklı sayıyla örnek\nACK 3  →  0, 1, 2 alındı; 3 bekleniyor",
    "r": "ACK n = n'den öncekiler tamam, n'yi yolla.",
    "s": "ACK 5: 0, 1, 2, 3, 4 alındı, 5 bekleniyor. 5 de alınmış olsaydı ACK 6 gelirdi (B'nin hatası).",
    "p": 52
   },
   {
    "t": "Kayıp onay ve kopya",
    "q": "Dur ve Bekle’de alıcı 1’i teslim ediyor. ACK 0 yolda kayboluyor ve aynı 1 yeniden geliyor. ACK sıradaki numarayı gösteriyorsa alıcı ne yapar?",
    "o": [
     "Tekrar teslim etmez ve ACK 0 yollar.",
     "Tekrar teslim eder ve ACK 0 yollar.",
     "Tekrar teslim etmez ve ACK 1 yollar.",
     "Tekrar teslim eder ve ACK 1 yollar.",
     "Kopyayı saklar ve bir daha onay yollamaz."
    ],
    "a": 0,
    "k": "Dur ve Bekle'de numaralar 0, 1, 0, 1 diye gider. İki ayrı karar ver:\n\n**Teslim:** Gelen numara beklediğim numara mı? Değilse kopyadır, üst katmana **bir daha verilmez**.\n**Onay:** Yine de ACK yollanır, çünkü gönderici öncekini almamıştır. ACK'te hâlâ **beklenen numara** yazar.",
    "x": "Tersinden örnek\nAlıcı 0'ı teslim etti, artık 1'i bekliyor\nACK 1 kayboldu, 0 yeniden geldi\n→ teslim etme, ACK 1'i tekrar yolla",
    "r": "Kopyayı at, onayı tekrarla.",
    "s": "1 zaten teslim edildi, alıcı 0'ı bekliyor. Kopyayı vermez, ACK 0'ı yineler. Onay yollamazsa (E) gönderici sonsuza kadar 1'i tekrarlar.",
    "p": 54
   },
   {
    "t": "Zaman aşımı",
    "q": "Dur ve Bekle’de 1 numaralı çerçeve alıcıya ulaşmıyor. Gönderici geçerli bir ACK almadan zaman aşımına uğruyor. Hangi işlemi yapar?",
    "o": [
     "Yeni veriyle 0’ı gönderir.",
     "Onay beklemeden yeni veriye geçer.",
     "Aynı veri ve aynı numarayla 1’i yollar.",
     "Alıcı adına ACK 0 üretir.",
     "Aynı veriyi 0 numarasıyla tekrar yollar."
    ],
    "a": 2,
    "k": "Yeniden iletimde **hiçbir şey değişmez**: veri de numara da aynı kalır.\n\nNumaranın işi, alıcının “bu yeni mi, kopya mı?” sorusunu cevaplamasıdır. Aynı veriye yeni numara verilirse alıcı onu beklediği çerçeve sanmaz ya da yeni veri sanır.",
    "r": "Yeniden gönderim = aynı veri + aynı numara.",
    "s": "Alıcı hâlâ 1'i bekliyor. Gönderici aynı veriyi yine 1 numarasıyla yollar. E'de numara değiştiği için sıra bozulur.",
    "p": 56
   },
   {
    "t": "Beklemenin bedeli",
    "q": "Dur ve Bekle’de gönderim 2 ms, tek yön yayılma 4 ms sürer. ACK iletimi ve işlem süresi sıfırsa kayıpsız çevrimin yüzde kaçı veri gönderimine ayrılır?",
    "o": [
     "%50",
     "%33,3",
     "%25",
     "%12,5",
     "%20"
    ],
    "a": 4,
    "k": "Dur ve Bekle'de bir çevrim: çerçeveyi gönder, karşıya gitmesini bekle, ACK'in dönmesini bekle. Yayılma **iki kez** sayılır.\n\n**çevrim = gönderim + 2 × yayılma**\n**verim = gönderim ÷ çevrim**",
    "x": "Farklı sayılarla örnek\nGönderim 4 ms, tek yön 6 ms\nÇevrim: 4 + 2 × 6 = 16 ms\nVerim: 4 ÷ 16 = %25",
    "r": "ACK çok kısa olsa da dönüş yolunu gider: yayılmayı 2 ile çarp.",
    "s": "Çevrim 2 + 2 × 4 = 10 ms. 2 ÷ 10 = %20. Dönüşü unutan 2 ÷ 6 = %33,3 bulur (B).",
    "p": 58
   },
   {
    "t": "Gönderme penceresi",
    "q": "Gönderme penceresi 4 çerçeveliktir. 3, 4 ve 5 gönderildi, hiçbiri onaylanmadı. Yeni ACK gelmeden başka hangi çerçeveler gönderilebilir?",
    "o": [
     "Hiçbiri",
     "Yalnız 6",
     "6 ve 7",
     "6, 7 ve 8",
     "6, 7, 8 ve 9"
    ],
    "a": 1,
    "k": "Pencere, aynı anda **onaysız** durabilecek en fazla çerçeve sayısıdır. Gönderilmiş ama onaylanmamış çerçeveler yer kaplamaya devam eder.\n\n**gönderilebilecek yeni çerçeve = pencere − onaysız sayısı**",
    "x": "Farklı sayılarla örnek\nPencere 5; 0 ve 1 onaysız\nBoş yer: 5 − 2 = 3\nGönderilebilir: 2, 3, 4",
    "r": "Boş yer = pencere − yoldaki onaysızlar.",
    "s": "4 − 3 = 1 boş yer var, sıradaki numara 6. 7 için önce bir ACK gelmelidir.",
    "p": 60
   },
   {
    "t": "Geriye N ve kayıp",
    "q": "Geriye N’de yalnız 3, 4 ve 5 onaysızdır. 3 kaybolur, alıcı 4 ve 5’i atar. 3 için süre dolduğunda gönderici hangilerini tekrar yollar?",
    "o": [
     "3, 4 ve 5",
     "Yalnız 3",
     "Yalnız 4 ve 5",
     "Yalnız 5",
     "2, 3, 4 ve 5"
    ],
    "a": 0,
    "k": "**Geriye N (Go-Back-N)** alıcısının tamponu yoktur, yalnızca sıradakini kabul eder. Biri kaybolursa arkasından gelenler sağlam bile olsa **atılır**.\n\nBu yüzden gönderici kaybolana geri döner ve **oradan itibaren onaysızların hepsini** yeniden yollar.",
    "x": "Farklı sayılarla örnek\n6, 7, 8, 9 onaysız; 7 kayboldu\n6 onaylandı → kalan 7, 8, 9 yeniden gider",
    "r": "Geriye N: kaybolandan sona kadar hepsi.",
    "s": "En eski onaysız 3. Alıcı 4 ve 5'i attığı için üçü de tekrar gider. 2 onaylanmış olduğu için gitmez. Yalnız 3 cevabı Seçmeli Tekrar'a aittir.",
    "p": 62
   },
   {
    "t": "Seçmeli Tekrar ve kayıp",
    "q": "Seçmeli Tekrar’da 3 kayboluyor. Alıcı 4 ve 5’i saklıyor. Tekil ACK 4 ve ACK 5 göndericiye ulaşıyor. 3’ün süresi dolunca hangileri tekrar yollanır?",
    "o": [
     "3, 4 ve 5",
     "Yalnız 4 ve 5",
     "3 ve 4",
     "Yalnız 5",
     "Yalnız 3"
    ],
    "a": 4,
    "k": "**Seçmeli Tekrar (Selective Repeat)** alıcısının tamponu vardır. Sırası gelmemiş sağlam çerçeveyi atmaz, **saklar** ve onu **tek tek** onaylar.\n\nBurada ACK 4, “4 alındı” demektir (Geriye N'deki “4'ü bekliyorum” değil). Gönderici yalnızca onayı gelmeyeni yollar.",
    "r": "Geriye N: hepsi. Seçmeli Tekrar: yalnız eksik olan.",
    "s": "4 ve 5'in onayı var, 3'ün yok. Yalnız 3 gider. Bir önceki soruyla tek fark alıcının 4 ve 5'i saklamasıdır.",
    "p": 64
   },
   {
    "t": "Alma ve sıralı teslim",
    "q": "Seçmeli Tekrar’da 2 ve 3 henüz gelmeden pencere içindeki 4 sağlam geliyor. Tekil onay ve sıralı teslim kullanan alıcı ne yapar?",
    "o": [
     "4’ü atar ve yalnız 2’yi bekler.",
     "4’ü saklar, ACK 4 yollar ve teslimi bekletir.",
     "4’ü hemen teslim eder ve ACK 4 yollar.",
     "4’ü atar ve ACK 4 yollar.",
     "4’ü hemen teslim eder ve ACK 2 yollar."
    ],
    "a": 1,
    "k": "Seçmeli Tekrar'da üç karar ayrı ayrı verilir:\n\n**Sakla mı?** Pencere içinde ve sağlamsa evet.\n**Onayla mı?** Alındığı için evet, kendi numarasıyla.\n**Üst katmana ver mi?** Yalnızca öncekilerin hepsi geldiyse. Eksik varsa bekler.\n\nYani onaylanmak ile teslim edilmek aynı an değildir.",
    "r": "Sakla, onayla, sırası gelince teslim et.",
    "s": "4 saklanır ve ACK 4 gider, ama 2 ve 3 eksik olduğu için teslim bekler. A, Geriye N alıcısının davranışıdır.",
    "p": 66
   },
   {
    "t": "Geriye N pencere sınırı",
    "q": "Geriye N’de sıra numarası alanı 4 bittir. Alıcı yalnız sıradaki çerçeveyi kabul ediyor. Gönderme penceresi en çok kaç çerçeve içerebilir?",
    "o": [
     "4",
     "8",
     "15",
     "16",
     "32"
    ],
    "a": 2,
    "k": "m bitlik alan 2ᵐ farklı numara verir. Geriye N'de gönderme penceresi en çok:\n\n**2ᵐ − 1**\n\nBir numara boş bırakılır. Hepsi kullanılsa ve bütün ACK'ler kaybolsa, tekrar gelen eski 0 ile yeni turun 0'ı ayırt edilemezdi.",
    "x": "Farklı sayıyla örnek (3 bit)\nNumara sayısı: 2³ = 8\nPencere: 8 − 1 = 7",
    "r": "Geriye N: 2ᵐ − 1. Seçmeli Tekrar: 2ᵐ ÷ 2.",
    "s": "2⁴ = 16 numara, 16 − 1 = 15. D bir eksiltmeyi unutur, B ise Seçmeli Tekrar'ın sınırıdır.",
    "p": 68
   },
   {
    "t": "Seçmeli Tekrar pencere sınırı",
    "q": "Seçmeli Tekrar’da sıra numarası alanı 4 bittir. Gönderme ve alma pencereleri eşit büyüklükteyse her biri en çok kaç çerçeve içerebilir?",
    "o": [
     "4",
     "7",
     "15",
     "8",
     "16"
    ],
    "a": 3,
    "k": "Seçmeli Tekrar'da alıcı da geniş bir pencere tutar. Eski turun numaraları ile yeni turunkiler çakışmasın diye pencere, numaraların **en çok yarısı** olabilir:\n\n**2ᵐ ÷ 2 = 2ᵐ⁻¹**",
    "x": "Farklı sayıyla örnek (3 bit)\nNumara sayısı: 2³ = 8\nPencere: 8 ÷ 2 = 4",
    "r": "Seçmeli Tekrar: yarısı. Geriye N: bir eksiği.",
    "s": "2⁴ = 16, yarısı 8. İlk pencere 0–7, sonraki 8–15 olur ve çakışmaz. 15 ise Geriye N'nin sınırıdır.",
    "p": 70
   }
  ]
 }
];
