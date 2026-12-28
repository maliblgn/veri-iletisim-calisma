window.DERSLER = [
 {
  "d": 1,
  "name": "Veri iletişimine giriş",
  "qs": [
   {
    "t": "Protokol",
    "q": "Görüntülü görüşmede iki ucun veri biçimi ve gönderim kuralları üzerinde uzlaşmasını hangi bileşen sağlar?",
    "o": [
     "Protokol",
     "Mesaj",
     "Gönderici",
     "Alıcı",
     "İletim ortamı"
    ],
    "a": 0,
    "k": "Veri iletişiminin beş bileşeni vardır:\n\n**Mesaj:** taşınan bilgi.\n**Gönderici** ve **alıcı:** iki uç.\n**İletim ortamı:** kablo ya da hava.\n**Protokol:** iki ucun uyduğu ortak kurallar: veri hangi biçimde, ne zaman, hangi sırayla gidecek.\n\nKablo bağlı olsa bile aynı kuralları kullanmayan iki cihaz anlaşamaz.",
    "r": "“Kural” veya “uzlaşma” geçiyorsa protokol.",
    "s": "Soru biçim ve gönderim kuralları üzerinde uzlaşmayı soruyor, bu protokoldür. İletim ortamı yalnızca sinyali taşır.",
    "p": 34
   },
   {
    "t": "İletişim modları",
    "q": "İki uç cihazın aynı anda veri gönderip alabildiği iletişim modu hangisidir?",
    "o": [
     "Simplex",
     "Half-duplex",
     "Full-duplex",
     "Multipoint",
     "Point-to-point"
    ],
    "a": 2,
    "k": "Yön sayısına ve zamanlamaya bak:\n\n**Simplex:** hep tek yön. Klavye → bilgisayar.\n**Half-duplex:** iki yön var ama sırayla. Telsiz.\n**Full-duplex:** iki yön aynı anda. Telefon.\n\nMultipoint ve point-to-point ise yön değil, hattı kaç cihazın paylaştığını anlatır.",
    "r": "Tek yön simplex, sırayla half, aynı anda full.",
    "s": "“Aynı anda gönderip alabilme” full-duplex demektir. D ve E bağlantı türüdür, iletişim modu değildir.",
    "p": 36
   },
   {
    "t": "Ağ ölçütleri",
    "q": "Bir kampüs ağının kesinti sıklığı ve kesintiden sonra toparlanma süresi birlikte ölçülüyor. Hangi ağ ölçütü incelenmektedir?",
    "o": [
     "Throughput",
     "Güvenlik",
     "Jitter",
     "Nominal bağlantı hızı",
     "Güvenilirlik"
    ],
    "a": 4,
    "k": "Bir ağ üç ana ölçütle değerlendirilir:\n\n**Performans:** ne kadar hızlı? Throughput, gecikme, jitter.\n**Güvenilirlik:** ne sıklıkla bozuluyor, ne kadar sürede toparlanıyor?\n**Güvenlik:** veri yetkisiz erişime karşı korunuyor mu?",
    "r": "Arıza sıklığı + toparlanma süresi = güvenilirlik.",
    "s": "Kesinti sıklığı ve toparlanma süresi güvenilirliğin tanımıdır. Throughput ve jitter performans ölçüleridir.",
    "p": 38
   },
   {
    "t": "Gecikme ve jitter",
    "q": "Paket gecikmeleri A akışında 50, 50, 50, 50 ms; B akışında 20, 80, 20, 80 ms’dir. Bu iki akış için hangi ifade doğrudur?",
    "o": [
     "Ortalamalar aynı olduğundan gecikme değişimleri eşittir.",
     "Ortalamalar eşittir; B’nin gecikme değişimi daha yüksektir.",
     "A’nın gecikme değişimi B’ninkinden daha yüksektir.",
     "İki akışta da gecikme değişimi bulunmaz.",
     "B’nin ortalama gecikmesi A’nın iki katıdır."
    ],
    "a": 1,
    "k": "**Ortalama gecikme**, paketlerin ortalama varış süresidir. **Jitter** ise gecikmenin paketten pakete ne kadar **değiştiğidir**.\n\nİki akışın ortalaması aynı, jitter'ı çok farklı olabilir. Önce ortalamaları hesapla, sonra değerlerin ne kadar oynadığına bak.",
    "x": "Farklı sayılarla örnek\nC: 40, 40, 40, 40 → ortalama 40, oynama yok\nD: 10, 70, 10, 70 → ortalama 40, oynama 60",
    "r": "Ortalama aynı olabilir; jitter oynamaya bakar.",
    "s": "A: ortalama 50, hiç oynamıyor. B: (20 + 80 + 20 + 80) ÷ 4 = 50, ama 60 ms oynuyor. Ortalamalar eşit, B'nin değişimi yüksek.",
    "p": 40
   },
   {
    "t": "Aktarım süresi",
    "q": "100 MB dosya etkin olarak 80 Mbit/s hızla aktarılıyor. Bağlantı kapasitesi 100 Mbit/s. Ondalık MB kullanıp ek gecikmeleri ihmal edersek süre kaç saniyedir?",
    "o": [
     "1,25 saniye",
     "8 saniye",
     "12,5 saniye",
     "10 saniye",
     "80 saniye"
    ],
    "a": 3,
    "k": "İki tuzak var:\n\n**Birim:** MB bayttır, Mbit/s bittir. MB'yi 8 ile çarp.\n**Hız:** Kapasite değil, gerçekleşen (**etkin**) hız kullanılır.\n\n**süre = dosya (Mbit) ÷ etkin hız (Mbit/s)**",
    "x": "Farklı sayılarla örnek\n30 MB, etkin 60 Mbit/s, kapasite 100 Mbit/s\n30 × 8 = 240 Mbit\n240 ÷ 60 = 4 s",
    "r": "×8 yap, etkin hıza böl. Kapasite dikkat dağıtmak için verilmiş.",
    "s": "100 × 8 = 800 Mbit. 800 ÷ 80 = 10 s. Kapasiteyi kullanan 8 s bulur (B), 8 ile çarpmayı unutan 1,25 s bulur (A).",
    "p": 42
   },
   {
    "t": "Bağlantı türü",
    "q": "Bir bağlantının kapasitesi yalnız iki cihazın haberleşmesi için ayrılmıştır. Bu bilgiye dayanarak hangi çıkarım kesin olarak yapılabilir?",
    "o": [
     "İletişim kesinlikle simplex’tir.",
     "İletişim kesinlikle half-duplex’tir.",
     "İletişim kesinlikle full-duplex’tir.",
     "Bağlantı multipoint yapıdadır.",
     "Bağlantı point-to-point yapıdadır."
    ],
    "a": 4,
    "k": "Hattı kaç cihaz kullanıyor?\n\n**Point-to-point:** hat yalnız iki cihaza ayrılmış.\n**Multipoint:** ikiden çok cihaz aynı hattı paylaşıyor.\n\nBu bilgi **yön** hakkında hiçbir şey söylemez. İki cihazlık hat simplex de olabilir, half ya da full-duplex de.",
    "r": "Cihaz sayısı bağlantı türünü verir, yönü vermez.",
    "s": "“Yalnız iki cihaz” point-to-point tanımıdır. A, B ve C yön hakkında kesin konuşuyor, ama soruda yön bilgisi yok.",
    "p": 44
   },
   {
    "t": "Tam mesh hesabı",
    "q": "6 cihazlı tam mesh’te her cihaz çifti arasında bir çift yönlü bağlantı vardır. Toplam bağlantı ve cihaz başına port sayısı nedir?",
    "o": [
     "30 bağlantı; cihaz başına 5 port",
     "15 bağlantı; cihaz başına 5 port",
     "15 bağlantı; cihaz başına 6 port",
     "6 bağlantı; cihaz başına 2 port",
     "30 bağlantı; cihaz başına 10 port"
    ],
    "a": 1,
    "k": "Tam mesh'te herkes herkese doğrudan bağlıdır. n cihaz için:\n\n**Cihaz başına port = n − 1** (kendisi hariç herkes)\n**Toplam bağlantı = n(n − 1) ÷ 2**\n\n2'ye bölmenin nedeni, her kablonun iki ucundan da sayılmış olmasıdır.",
    "x": "Farklı sayılarla örnek (4 cihaz)\nPort: 4 − 1 = 3\nBağlantı: 4 × 3 ÷ 2 = 6",
    "r": "Port n − 1. Bağlantı n(n − 1)/2.",
    "s": "Port: 6 − 1 = 5. Bağlantı: 6 × 5 ÷ 2 = 15. İkiye bölmeyi unutan 30 bulur (A).",
    "p": 46
   },
   {
    "t": "Yıldız topolojisinde arıza",
    "q": "Tek merkezli, yedeksiz bir yıldız ağında hangi tek arıza tüm uçlar arasındaki iletişimi kesebilir?",
    "o": [
     "Bir uç cihazın kablosunun kopması",
     "Bir uç cihazın ağ kartının bozulması",
     "Bir uç cihazın kapanması",
     "Merkezi bağlantı cihazının arızalanması",
     "Bir uç cihazdaki uygulamanın kapanması"
    ],
    "a": 3,
    "k": "Yıldızda her cihaz tek kabloyla **merkeze** bağlıdır. Uçlar birbiriyle yalnız merkez üzerinden konuşur.\n\nBir ucun kablosu koparsa yalnız o uç düşer. Merkez bozulursa kimse kimseyle konuşamaz. Buna tek arıza noktası denir.",
    "r": "Yıldızda uç bozulursa biri, merkez bozulursa herkes gider.",
    "s": "Bütün trafik merkezden geçtiği için tek kritik parça odur. A, B, C ve E yalnızca bir ucu etkiler.",
    "p": 48
   },
   {
    "t": "Topolojiyi tanımak",
    "q": "Temel topoloji modellerinde hangi yapı, tüm cihazların aynı omurga bağlantısını paylaşmasıyla tanımlanır?",
    "o": [
     "Ortak yol (bus)",
     "Tam mesh",
     "Yıldız (star)",
     "Halka (ring)",
     "Hibrit topoloji"
    ],
    "a": 0,
    "k": "Dört temel topolojiyi tek cümleyle ayır:\n\n**Mesh:** herkes herkese bağlı.\n**Yıldız:** herkes bir merkeze bağlı.\n**Halka:** herkes iki komşusuna bağlı, zincir kapanıyor.\n**Ortak yol (bus):** herkes aynı ana kabloya bağlı.\n\nHibrit bunların karışımıdır.",
    "r": "Omurga kablosunu paylaşmak = bus.",
    "s": "“Aynı omurga bağlantısını paylaşma” ortak yolun tanımıdır. Yıldızda paylaşılan şey kablo değil, merkez cihazdır.",
    "p": 50
   },
   {
    "t": "LAN mı WAN mı?",
    "q": "Bir ağ 10 Gbit/s hızında çalışıyor. LAN mı WAN mı olduğuna karar vermek için hangi ek bilgi önceliklidir?",
    "o": [
     "Bağlantıda bakır veya fiber kullanılması",
     "İletişimin full-duplex olması",
     "Bağladığı yerlerin coğrafi kapsamı",
     "Paketlerde metin veya ses taşınması",
     "Birden çok kullanıcının aynı anda bulunması"
    ],
    "a": 2,
    "k": "Bu adlar **coğrafi kapsamı** anlatır:\n\n**LAN:** oda, bina, kampüs.\n**MAN:** şehir.\n**WAN:** şehirler, ülkeler arası.\n\nHız, kablo türü ya da kullanıcı sayısı sınıfı belirlemez. Hızlı bir WAN da yavaş bir LAN da olabilir.",
    "r": "LAN / WAN = ne kadar geniş bir yer? Hıza bakma.",
    "s": "10 Gbit/s ikisinde de olabilir. Ayıran bilgi coğrafi kapsamdır.",
    "p": 52
   },
   {
    "t": "Internet nedir?",
    "q": "Internet için aşağıdaki tanımlardan hangisi doğrudur?",
    "o": [
     "Tek merkezden çalışan bir yerel ağdır.",
     "Yalnız Web sunucularını birbirine bağlayan bir ağdır.",
     "Yüksek hızlı her kampüs ağının genel adıdır.",
     "Birbirine bağlı ağların oluşturduğu küresel yapıdır.",
     "Tek bir ISP’nin bütün müşterilerinden oluşan ağdır."
    ],
    "a": 3,
    "k": "Küçük harfle **internet**, birbirine bağlı ağlar demektir. Büyük harfle **Internet**, bunun dünya çapındaki olanıdır: üniversite, şirket, servis sağlayıcı ağlarının birleşimi.\n\nTek merkezi ve tek sahibi yoktur. **Web** de Internet'in kendisi değil, üzerinde çalışan hizmetlerden biridir.",
    "r": "Internet = ağların ağı. Web = üzerindeki bir hizmet.",
    "s": "D, ağlardan oluşan küresel yapıyı söyler. A ve E tek ağa ya da tek sahibe indirger, B Web ile karıştırır.",
    "p": 54
   },
   {
    "t": "Çıkışta kuyruk",
    "q": "Yeterli tamponu olan bir paket anahtarlayıcıda, aynı çıkışa eşzamanlı gelen paketlerin talebi çıkış kapasitesini aşarsa ne beklenir?",
    "o": [
     "Bazı paketler çıkışta gönderilmeyi bekler.",
     "Her akışa iletişim boyunca özel bir devre ayrılır.",
     "Çıkış kapasitesi akış sayısı kadar otomatik artar.",
     "Paketler birleştirilerek aynı anda gönderilir.",
     "Giriş trafiği arttığı için her paketin gecikmesi azalır."
    ],
    "a": 0,
    "k": "Paket anahtarlamada çıkış hattı herkesindir. Aynı anda gelen paketler hattın gönderebileceğinden fazlaysa fazlası **tamponda sıraya girer**.\n\nHattın kapasitesi artmaz, kimseye özel yol ayrılmaz. Sonuç ek gecikmedir. Tampon dolarsa paket kaybı da olur, ama soruda tampon yeterli.",
    "r": "Talep > kapasite → kuyruk → gecikme.",
    "s": "Tampon yeterli olduğu için paketler kaybolmaz, bekler. B devre anahtarlamayı anlatır; E'nin tersi doğrudur, gecikme artar.",
    "p": 56
   },
   {
    "t": "Mesaj alanlarını okumak",
    "q": "Her alan 1 bayt ve sıra Hedef–Tür–Uzunluk–Veri’dir. Onaltılık 02 01 01 41 mesajında Tür 01=metin, ASCII 41=“A” ise doğru yorum hangisidir?",
    "o": [
     "Hedef 01; veri uzunluğu 1 bayt; içerik “A”.",
     "Hedef 02; veri uzunluğu 4 bayt; içerik “A”.",
     "Hedef 02; veri uzunluğu 1 bayt; içerik “A”.",
     "Hedef 02; veri uzunluğu 2 bayt; içerik “A”.",
     "Hedef 41; veri uzunluğu 1 bayt; içerik 02."
    ],
    "a": 2,
    "k": "Protokol, hangi baytın ne anlama geldiğini **sırayla** belirler. Baytları alanlarla eşle:\n\n1. bayt Hedef, 2. bayt Tür, 3. bayt Uzunluk, sonrası Veri.\n\nUzunluk alanı yalnızca **verinin** boyunu söyler, mesajın tamamını değil.",
    "x": "Farklı örnek: 05 01 02 48 49\nHedef 05, Tür 01 (metin)\nUzunluk 02 → 2 bayt veri\nVeri 48 49 → “HI”",
    "r": "Alan sırasına göre eşle. Uzunluk = yalnız veri.",
    "s": "02 hedef, 01 tür, 01 uzunluk (1 bayt), 41 veri (“A”). 4 bayt diyen (B) mesajın tamamını saymıştır.",
    "p": 58
   },
   {
    "t": "RFC belgeleri",
    "q": "RFC belgeleri hakkında aşağıdaki ifadelerden hangisi doğrudur?",
    "o": [
     "Yayımlanan her RFC bir Internet standardıdır.",
     "RFC ve Internet-Draft aynı belge statüsüdür.",
     "RFC’ler yalnızca donanım özelliklerini tanımlar.",
     "RFC belgelerini yalnızca ISO yayımlar.",
     "Numaralı teknik belgelerdir; hepsi standart değildir."
    ],
    "a": 4,
    "k": "**RFC**, Internet ile ilgili numaralı teknik belgeler dizisidir. İçinde standartlar vardır, ama bilgilendirici ve deneysel belgeler de vardır.\n\n**Internet-Draft** ise henüz taslaktır, RFC değildir. Yani RFC olmak, tek başına standart olmak demek değildir.",
    "r": "Her Internet standardı RFC'dir, her RFC standart değildir.",
    "s": "E iki kısmı da doğru söyler. “Her”, “yalnızca” diyen A, C ve D fazla kesin; B taslakla yayımlanmış belgeyi karıştırır.",
    "p": 60
   },
   {
    "t": "Doğru şeyi ölçmek",
    "q": "Kampüste büyük dosyalar hızlı inerken görüntülü görüşme takılıyor. Bir mühendis ilk olarak hangi incelemeyi yapmalıdır?",
    "o": [
     "Yalnız dosya indirme hızını tekrar ölçmek",
     "Görüşme akışının gecikmesini ve jitter’ını ölçmek",
     "Ölçüm yapmadan nominal bağlantı hızını artırmak",
     "Yalnız ağın LAN veya WAN olmasına göre karar vermek",
     "Yalnız ağ kartlarının etiket hızlarını karşılaştırmak"
    ],
    "a": 1,
    "k": "Farklı uygulamalar farklı şeye duyarlıdır:\n\n**Dosya indirme:** throughput önemlidir. Paketlerin düzensiz gelmesi fark edilmez.\n**Görüntülü görüşme:** gecikme ve jitter önemlidir. Geç gelen ses işe yaramaz.\n\nBir sorunu çözmeden önce ona ait ölçümü yapmak gerekir.",
    "r": "Takılan görüşme → gecikme ve jitter ölç.",
    "s": "Dosya hızlı indiğine göre throughput yeterli. Sorun görüşmede, ölçülecek şey onun gecikmesi ve jitter'ı. C ölçmeden para harcar.",
    "p": 62
   }
  ]
 },
 {
  "d": 2,
  "name": "Ağ modelleri ve protokoller",
  "qs": [
   {
    "t": "Başlık maliyeti",
    "q": "Bir HTTP isteği 62 bayttır. TCP, IPv4 ve Ethernet başlıkları sırasıyla 20, 20 ve 14 bayttır. Seçenek, VLAN ve dolgu yok; FCS dosyada tutulmuyor. HTTP mesajının bu Ethernet kaydının toplam boyuna oranı hangisidir?",
    "o": [
     "62/82",
     "62/116",
     "62/102",
     "62/120",
     "54/116"
    ],
    "a": 1,
    "k": "Her katman mesajın önüne kendi başlığını ekler. Kayıttaki toplam boy, mesaj ile bütün başlıkların toplamıdır:\n\n**oran = mesaj ÷ (mesaj + TCP + IP + Ethernet)**\n\nFCS dosyada tutulmuyorsa eklenmez. Soruda neyin sayılıp sayılmadığını tek tek işaretle.",
    "x": "Farklı sayılarla örnek: 100 bayt mesaj\n100 + 20 + 20 + 14 = 154 bayt\nOran: 100/154",
    "r": "Paydaya mesajın kendisini de koy, FCS'yi soru söylüyorsa koy.",
    "s": "62 + 20 + 20 + 14 = 116. Oran 62/116. 102 Ethernet başlığını unutur (C), 120 ise sorunun hariç tuttuğu 4 baytlık FCS'yi ekler (D).",
    "p": 61
   },
   {
    "t": "Katman kavramı",
    "q": "Bir ağ mimarisinde katman kavramını en doğru açıklayan ifade hangisidir?",
    "o": [
     "Aynı fiziksel kabloya bağlı bütün cihazların oluşturduğu gruptur.",
     "Tek bir üreticinin geliştirdiği ağ ürünlerinin ortak adıdır.",
     "Bir paketin içindeki yalnızca sayısal adres alanıdır.",
     "Belirli iletişim görevlerini üstlenen ve komşu katmanlarla tanımlı arayüzler üzerinden etkileşen mantıksal bölümdür.",
     "Veriyi kullanan bütün programların tek bir protokol altında birleşmesidir."
    ],
    "a": 3,
    "k": "**Katman**, iletişim işinin bir bölümünü üstlenen **mantıksal** bir görev grubudur. Fiziksel bir cihaz ya da ürün değildir.\n\nHer katman üstündekine hizmet verir, altındakinden hizmet alır. Aralarındaki sınıra **arayüz** denir. Böylece bir katman değişince diğerleri aynı kalabilir: aynı tarayıcı kabloda da Wi-Fi'da da çalışır.",
    "r": "Katman = görev + komşularla arayüz.",
    "s": "D hem görevi hem arayüzü içerir. Diğerleri katmanı cihaz grubu, ürün adı ya da tek bir alan sanır.",
    "p": 63
   },
   {
    "t": "Hizmet, protokol, arayüz",
    "q": "TCP örneğinde (1) uygulamaya sıralı bayt akışı sunulması, (2) iki uç arasında segment ve onay kurallarının uygulanması, (3) uygulamanın soket çağrılarıyla bu işleve erişmesi sırasıyla hangi kavramlardır?",
    "o": [
     "Hizmet — protokol — arayüz",
     "Protokol — hizmet — arayüz",
     "Arayüz — protokol — hizmet",
     "Hizmet — arayüz — protokol",
     "Protokol — arayüz — hizmet"
    ],
    "a": 0,
    "k": "Üç kavramı soruyla ayır:\n\n**Hizmet:** Üst katman **ne** elde ediyor?\n**Protokol:** Karşı uçtaki eş katmanla **hangi kurallarla** konuşuluyor?\n**Arayüz:** Aynı makinede o hizmete **nasıl** erişiliyor?\n\nHizmet ve arayüz aynı makinede dikeydir, protokol iki makine arasında yataydır.",
    "r": "Ne = hizmet, karşıyla kurallar = protokol, nasıl çağrılır = arayüz.",
    "s": "(1) sunulan sonuç: hizmet. (2) iki uç arasındaki kural: protokol. (3) soket çağrısı: arayüz. Sıra A şıkkındaki gibi.",
    "p": 65
   },
   {
    "t": "Yanıtın adresleri",
    "q": "NAT ve tünel olmayan bir TCP bağlantısında istek 192.0.2.10:49152 adresinden 198.51.100.20:80 adresine gidiyor. Aynı bağlantının yanıt paketindeki kaynak ve hedef hangisidir?",
    "o": [
     "192.0.2.10:80 → 198.51.100.20:49152",
     "198.51.100.20:49152 → 192.0.2.10:80",
     "192.0.2.1:80 → 192.0.2.10:49152",
     "198.51.100.20:80 → 192.0.2.1:49152",
     "198.51.100.20:80 → 192.0.2.10:49152"
    ],
    "a": 4,
    "k": "Yanıt, isteğin aynadaki hâlidir: **kaynak ile hedef yer değiştirir**. IP de port da birlikte taşınır, eşleşme bozulmaz.\n\nSunucunun portu sunucuda, istemcinin portu istemcide kalır.",
    "x": "Farklı örnek\nİstek: 10.0.0.5:50000 → 203.0.113.9:443\nYanıt: 203.0.113.9:443 → 10.0.0.5:50000",
    "r": "İkiliyi (IP:port) bütün hâlde ters çevir.",
    "s": "Kaynak 198.51.100.20:80, hedef 192.0.2.10:49152 olur. A ve B portları yanlış IP'ye takar, C ve D ağ geçidini (192.0.2.1) işin içine katar.",
    "p": 67
   },
   {
    "t": "Bağlantıları ayırt etmek",
    "q": "Aynı istemci, aynı sunucunun TCP/80 portuna eşzamanlı iki bağlantı açıyor. Kaynak portları 49152 ve 49153; iki uçtaki IP adresleri aynı. Sunucu bu bağlantıları nasıl ayırabilir?",
    "o": [
     "Yalnız ortak hedef port 80 ile",
     "Yalnız istemcinin ortak IP adresiyle",
     "Kaynak ve hedef IP/port çiftlerinin oluşturduğu dört alanla",
     "Her ikisini tek bağlantı kabul ederek",
     "DNS A yanıtındaki port alanıyla"
    ],
    "a": 2,
    "k": "Bir TCP bağlantısının kimliği tek bir port değildir, **dört değerin birleşimidir**:\n\nkaynak IP, kaynak port, hedef IP, hedef port\n\nDördünden biri bile farklıysa ayrı bağlantıdır. Aynı bilgisayardan aynı siteye açılan iki sekme bu sayede karışmaz.",
    "r": "TCP bağlantısı = 4'lü kimlik.",
    "s": "IP'ler ve hedef port aynı, ama kaynak portlar farklı (49152 ve 49153). Dört alana birlikte bakınca ikisi ayrılır. A ve B yalnız ortak olan alana bakar.",
    "p": 69
   },
   {
    "t": "Tür kodlarını okumak",
    "q": "Bir Ethernet II çerçevesinde EtherType=0x0800 görülüyor. İçindeki IP başlığında Protocol=17 yazıyor. Bu iki alan birlikte hangi protokol zincirini gösterir?",
    "o": [
     "Ethernet → IPv6 → UDP",
     "Ethernet → IPv4 → TCP",
     "Ethernet → ARP → UDP",
     "Ethernet → IPv4 → ICMP",
     "Ethernet → IPv4 → UDP"
    ],
    "a": 4,
    "k": "Her başlıkta “içimde ne var?” diyen bir alan bulunur.\n\n**EtherType** Ethernet'in içindekini söyler.\n**Protocol** IPv4'ün içindekini söyler.\n\nZinciri dıştan içe kur: önce EtherType, sonra Protocol. Çizimdeki değerleri ezberlemen gerekir.",
    "x": "Farklı örnek\nEtherType 0x0800, Protocol 6\nEthernet → IPv4 → TCP",
    "r": "0x0800 IPv4. Protocol: 1 ICMP, 6 TCP, 17 UDP.",
    "s": "0x0800 → IPv4, 17 → UDP. Zincir Ethernet → IPv4 → UDP. B 6 numaraya, D 1 numaraya aittir.",
    "p": 71
   },
   {
    "t": "Uzak hedefte ARP",
    "q": "192.0.2.10/24 istemcisi DNS’den example.test için 198.51.100.20 yanıtını aldı. Varsayılan ağ geçidi 192.0.2.1; başka rota yok. Web isteğini göndermeden önce gerekli hedef MAC adresi henüz bilinmiyorsa hangi ARP sorusu sorulur?",
    "o": [
     "198.51.100.20 hangi yerel MAC adresinde?",
     "example.test hangi MAC adresinde?",
     "192.0.2.1 hangi MAC adresinde?",
     "TCP port 80 hangi MAC adresinde?",
     "DNS yanıtının IP adresi için ARP gerekmez."
    ],
    "a": 2,
    "k": "ARP, **aynı yerel ağdaki** bir IP'nin MAC adresini sorar. Uzaktaki bir sunucunun MAC'i sorulamaz.\n\nİki adım at:\n1. Hedef benim ağımda mı? /24 ise ilk üç sayı aynı mı?\n2. Aynıysa hedefin, farklıysa **ağ geçidinin** MAC'ini sor.",
    "x": "Farklı örnek\nBen 10.1.1.5/24, geçit 10.1.1.1\nHedef 8.8.8.8 → farklı ağ\nSoru: 10.1.1.1 hangi MAC adresinde?",
    "r": "Uzak hedef → ağ geçidinin MAC'i.",
    "s": "198.51.100.20, 192.0.2 ağında değil. Paket önce geçide gider, bu yüzden 192.0.2.1'in MAC'i sorulur. IP hedefi yine uzak sunucu kalır.",
    "p": 73
   },
   {
    "t": "Yerel hedefte teslim",
    "q": "İstemci 192.0.2.10/24, hedef 192.0.2.200 adresindedir. Doğrudan bağlı /24 ağ ve varsayılan rota dışında rota yoktur. Hedef MAC bilinmiyor. İstemci ilk Ethernet teslimini nasıl hazırlar?",
    "o": [
     "Ağ geçidinin MAC adresini öğrenerek gönderir.",
     "Hedefin MAC adresini ARP ile öğrenip doğrudan gönderir.",
     "Hedef uzak olduğu için DNS’den ağ geçidi ister.",
     "İki adresin son baytı farklı olduğundan gönderemez.",
     "Paketin hedef IP adresini ağ geçidininkiyle değiştirir."
    ],
    "a": 1,
    "k": "/24, adresin **ilk üç sayısının** ağı gösterdiğini söyler. Son sayı o ağın içindeki cihazdır.\n\nİlk üç sayı aynıysa hedef yereldir. O zaman ağ geçidi devreye girmez: hedefin kendi MAC'i ARP ile öğrenilir ve çerçeve **doğrudan** ona gider.",
    "x": "Farklı örnek (ben 10.1.1.5/24)\n10.1.1.77 → aynı ağ, doğrudan\n10.1.2.5  → farklı ağ, geçide",
    "r": "/24: ilk üç sayı aynıysa doğrudan gönder.",
    "s": "192.0.2.10 ve 192.0.2.200 aynı 192.0.2 ağında. Hedefin MAC'i sorulur, doğrudan gönderilir. A uzak hedefler içindir.",
    "p": 75
   },
   {
    "t": "TCP bayt akışı",
    "q": "TCP kullanan uygulamada her üç bayt bir mesajdır. Gönderici send(\"ABC\") ve send(\"DEF\") çağırıyor. Alıcı önce \"AB\", sonra \"CDEF\" okuyor. Doğru alıcı davranışı hangisidir?",
    "o": [
     "İlk okumayı eksik TCP segmenti diye atmak",
     "İki okumayı iki uygulama mesajı kabul etmek",
     "Göndericiden yalnız eksik \"C\" baytını tekrar istemek",
     "Baytları biriktirip \"ABC\" ve \"DEF\" mesajlarını ayrıştırmak",
     "TCP mesaj sınırı bayrağını beklemek"
    ],
    "a": 3,
    "k": "TCP **mesaj** değil, sıralı **bayt akışı** taşır. Bir send çağrısı bir recv çağrısına denk gelmek zorunda değildir: veriler bölünebilir ya da birleşebilir.\n\nMesajı ayırmak uygulamanın işidir. Uygulama baytları **biriktirir** ve kendi kuralıyla (sabit boy, uzunluk alanı) keser.",
    "x": "Farklı örnek: mesaj boyu 2 bayt\nGiden: “KL”, “MN”\nOkunan: “K”, sonra “LMN”\nBiriktir: KLMN → KL | MN",
    "r": "TCP sırayı korur, mesaj sınırını korumaz.",
    "s": "AB + CDEF = ABCDEF, üçer üçer ABC ve DEF. Eksik okuma hata değildir, C baytı kaybolmadı, yalnızca sonraki okumada geldi.",
    "p": 77
   },
   {
    "t": "OSI ile TCP/IP",
    "q": "Bu derste kullanılan beş katmanlı TCP/IP modelinde, OSI modelinin uygulama, sunum ve oturum işlevleri hangi kapsamda değerlendirilir?",
    "o": [
     "TCP/IP uygulama katmanı kapsamında",
     "TCP/IP taşıma katmanı kapsamında",
     "TCP/IP ağ katmanı kapsamında",
     "TCP/IP veri bağı katmanı kapsamında",
     "TCP/IP fiziksel katmanı kapsamında"
    ],
    "a": 0,
    "k": "OSI yedi, derste kullanılan TCP/IP modeli beş katmandır. Alttaki dört katman aynı adla eşleşir: fiziksel, veri bağı, ağ, taşıma.\n\nOSI'nin üstteki üç katmanı (oturum, sunum, uygulama) TCP/IP'de **tek uygulama katmanında** toplanır. İşler yok olmaz, uygulama tarafından yapılır.",
    "r": "OSI'nin üst üçü = TCP/IP uygulama.",
    "s": "Uygulama, sunum ve oturum üçü de uygulama katmanına girer. Taşıma ikisinde de ayrı bir katmandır (B).",
    "p": 79
   },
   {
    "t": "Üçlü el sıkışma neyi kanıtlar?",
    "q": "Bir kayıtta SYN, SYN+ACK ve ACK sırasıyla görülüyor. Sonrasında henüz HTTP isteği veya yanıtı yok. Bu üç paketin desteklediği en güçlü sonuç hangisidir?",
    "o": [
     "DNS çözümlemesi bu üç paketle başarıyla tamamlanmıştır.",
     "Web uygulaması istenen işlemi başarıyla bitirmiştir.",
     "TCP kuruluş alışverişi görülmüştür; HTTP başarısı henüz gösterilmemiştir.",
     "Sunucu kesinlikle 200 OK yanıtı üretecektir.",
     "İstemci bütün uygulama verisini karşı tarafa teslim etmiştir."
    ],
    "a": 2,
    "k": "TCP bağlantısı üç paketle kurulur: **SYN**, **SYN+ACK**, **ACK**.\n\nBu yalnızca iki TCP ucunun bağlantı kurduğunu gösterir. Web isteği **sonra** gelir. Kapı açıldı, ama içeride henüz bir şey istenmedi.",
    "r": "El sıkışma = bağlantı var. HTTP hakkında henüz bilgi yok.",
    "s": "C gördüğünü söyler, görmediğini söylemez. B, D ve E henüz gerçekleşmemiş HTTP alışverişi hakkında konuşur. DNS de bu üç paketten anlaşılmaz.",
    "p": 81
   },
   {
    "t": "UDP ve son tarih",
    "q": "Bir canlı ses örneği üretildikten 50 ms sonra yararsız hale geliyor. Uygulama UDP kullanıyor; bir datagram 90 ms sonra ulaşıyor. UDP hizmeti açısından doğru tasarım çıkarımı hangisidir?",
    "o": [
     "Geciken datagramı kullanma veya bırakma kararını uygulama verir.",
     "UDP, geç gelen datagramı alıcıya teslim etmeden mutlaka atar.",
     "UDP, her datagramı 50 ms içinde teslim etmeyi garanti eder.",
     "UDP, geciken datagramı otomatik yeniden ileterek son tarihi karşılar.",
     "UDP kullanmak alıcıdaki tüm tamponlama gereksinimini kaldırır."
    ],
    "a": 0,
    "k": "**UDP** yalnızca datagramı taşır. Şunları **yapmaz**: zamanında teslim garantisi, yeniden gönderme, geç kalanı atma.\n\nUDP, verinin ne işe yaradığını bilmez. Geç gelen sesi çalmak mı atmak mı gerektiğine **uygulama** karar verir.",
    "x": "Farklı örnek: son tarih 100 ms\n60 ms'de gelen → uygulama kullanır\n130 ms'de gelen → UDP yine teslim eder,\nuygulama isterse atar",
    "r": "UDP taşır, karar uygulamanındır.",
    "s": "90 ms > 50 ms, veri geç kaldı. UDP bunu bilmez ve teslim eder; kullanıp bırakmaya uygulama karar verir. “Mutlaka” ve “garanti” UDP'ye uymaz.",
    "p": 83
   },
   {
    "t": "HTTPS'te ne görünür?",
    "q": "Bir HTTPS/TCP kaydı inceleniyor; TLS oturum sırları yok. IP adresleri, portlar ve TCP bayrakları okunabiliyor. Bu kayıtla doğrudan doğrulanamayacak bilgi hangisidir?",
    "o": [
     "TCP kaynak portu",
     "IPv4 hedef adresi",
     "SYN bayrağının bulunması",
     "Kaydedilmiş paketin boyutu",
     "Şifreli HTTP isteğinin URL yolu"
    ],
    "a": 4,
    "k": "HTTPS'te **TLS**, HTTP mesajının içini şifreler. Ama paketin yolunu bulması gereken bilgiler dışarıda kalır.\n\n**Okunur:** IP adresleri, portlar, TCP bayrakları, paket boyu.\n**Okunmaz:** HTTP'nin içi: URL yolu, başlıklar, form verileri.",
    "r": "Zarfın üstü okunur, içi okunmaz.",
    "s": "URL yolu HTTP isteğinin içindedir, TLS onu şifreler. Diğer dördü IP ve TCP başlıklarından ya da paketin kendisinden görülür.",
    "p": 85
   },
   {
    "t": "MAC, IP ve port",
    "q": "Ethernet, IPv4 ve TCP kullanılan bir iletişimde MAC adresi, IP adresi ve port numarası için doğru işlev eşleştirmesi hangisidir?",
    "o": [
     "MAC: uygulama ucu; IP: yerel bağlantı arayüzü; port: ağlar arası hedef",
     "MAC: yerel bağlantı arayüzü; IP: ağlar arası hedef; port: taşıma hizmetini kullanan uygulama ucu",
     "MAC: ağlar arası hedef; IP: uygulama ucu; port: yerel bağlantı arayüzü",
     "MAC: yerel bağlantı arayüzü; IP: uygulama ucu; port: ağlar arası hedef",
     "MAC: uygulama ucu; IP: ağlar arası hedef; port: yerel bağlantı arayüzü"
    ],
    "a": 1,
    "k": "Üç adres üç farklı soruya cevap verir:\n\n**MAC:** Bu yerel bağlantıda sıradaki arayüz hangisi? Her atlamada değişir.\n**IP:** Paket hangi makineye gidiyor? Uçtan uca aynı kalır.\n**Port:** O makinedeki hangi uygulama?",
    "r": "MAC bu adım, IP hedef makine, port içindeki uygulama.",
    "s": "Yerel → MAC, ağlar arası → IP, uygulama ucu → port. Bu eşleşme yalnız B'de tam.",
    "p": 87
   },
   {
    "t": "Arızayı daraltmak",
    "q": "Web sunucusunun IP adresine ping yanıtlıyor. Tarayıcı sayfayı açmıyor ve kayıtta DNS sorgusu görülüyor, yanıt görünmüyor. Sonraki adım için en savunulabilir seçim hangisidir?",
    "o": [
     "Ping başarılı olduğundan bütün ağ hizmetlerini sağlam kabul etmek",
     "DNS yanıtı görünmediği için sunucunun kesin kapalı olduğunu ilan etmek",
     "Hiç başka kanıt toplamadan Ethernet kablosunu arızalı kabul etmek",
     "DNS hedefini ve iki yönü kontrol ederek servis/yol/kayıt olasılıklarını ayırmak",
     "TCP portunu değiştirmeyi tek çözüm kabul etmek"
    ],
    "a": 3,
    "k": "Web sayfası açılana kadar birkaç bağımsız adım vardır: ad çözme (DNS), IP'ye ulaşma, TCP bağlantısı, HTTP.\n\nHer test yalnız **kendi adımını** kanıtlar. Ping IP'ye ulaşıldığını gösterir, DNS'in çalıştığını göstermez. Yanıtın görünmemesinin de birden çok nedeni olabilir: servis, yol ya da eksik kayıt.",
    "r": "Tek belirtiden kesin hüküm verme, ayırt eden kontrolü yap.",
    "s": "Sorun DNS adımında görünüyor. D o adımı iki yönde kontrol edip olasılıkları ayırır. Diğerleri tek gözlemden kesin sonuç çıkarır.",
    "p": 89
   }
  ]
 },
 {
  "d": 3,
  "name": "Sinyaller ve kanal kapasitesi",
  "qs": [
   {
    "t": "Veri ve fiziksel temsil",
    "q": "0101 verisi bir bağlantıda elektriksel işaretle, başka bir bağlantıda ışıkla taşınıyor. Hangisi doğrudur?",
    "o": [
     "Veri yalnız elektriksel işaretle taşınabilir.",
     "Fiziksel ortam değişince bitler mutlaka değişir.",
     "Aynı veri farklı fiziksel işaretlerle temsil edilebilir.",
     "Işıkla taşınan veri mutlaka analog veridir.",
     "Alıcının bilgiyi çıkarması için fiziksel işarete gerek yoktur."
    ],
    "a": 2,
    "k": "**Veri** taşınan içeriktir (0101). **Sinyal** onu taşıyan fiziksel değişimdir: gerilim, ışık, radyo dalgası.\n\nAynı içerik farklı sinyallerle taşınabilir. Bakırda gerilim yüksek/düşük, fiberde ışık açık/kapalı olur, bitler değişmez.",
    "r": "Veri içerik, sinyal taşıyıcı biçim.",
    "s": "0101 kabloda da fiberde de 0101'dir. “Yalnız” ve “mutlaka” diyen şıklar veriyi tek bir fiziksel biçime bağlar.",
    "p": 33
   },
   {
    "t": "Periyot ve frekans",
    "q": "Grafikte iki ardışık tepe arasında 1 ms var. Bu sinyalin frekansı kaç Hz’dir?",
    "o": [
     "100 Hz",
     "1000 Hz",
     "10 Hz",
     "500 Hz",
     "2000 Hz"
    ],
    "a": 1,
    "k": "**Periyot (T)**, bir çevrimin süresidir: tepeden tepeye. **Frekans (f)**, saniyedeki çevrim sayısıdır.\n\n**f = 1 ÷ T**\n\nT milisaniye verildiyse kolayı: f = 1000 ÷ T(ms). Dalganın yüksekliği frekansı etkilemez.",
    "x": "Farklı sayılarla örnek\nT = 4 ms\nf = 1000 ÷ 4 = 250 Hz",
    "r": "f = 1000 ÷ ms.",
    "s": "1000 ÷ 1 = 1000 Hz. Grafikte 2 ms boyunca iki çevrim var, bu da aynı sonucu verir.",
    "p": 35
   },
   {
    "t": "Bant genişliği",
    "q": "Bir sinyalin belirtilen frekans aralığı 100 Hz’den 900 Hz’e uzanıyor. Bu aralığın bant genişliği nedir?",
    "o": [
     "100 Hz",
     "500 Hz",
     "900 Hz",
     "800 Hz",
     "1000 Hz"
    ],
    "a": 3,
    "k": "Bant genişliği, frekans aralığının **uzunluğudur**:\n\n**B = üst sınır − alt sınır**\n\nÜst sınırın kendisi bant genişliği değildir. Aralığın nerede durduğu ile ne kadar geniş olduğu ayrı bilgilerdir.",
    "x": "Farklı sayılarla örnek\n300 Hz – 3400 Hz\nB = 3400 − 300 = 3100 Hz",
    "r": "Üstten altı çıkar.",
    "s": "900 − 100 = 800 Hz. 900 diyen (C) yalnız üst sınırı, 1000 diyen (E) toplamı almıştır.",
    "p": 37
   },
   {
    "t": "Baud ve bit hızı",
    "q": "Dört fiziksel seviye 00, 01, 10 ve 11 ile eşleniyor. Saniyede 1000 sembol gönderiliyorsa bit hızı nedir?",
    "o": [
     "2000 bit/s",
     "1000 bit/s",
     "4000 bit/s",
     "500 bit/s",
     "8000 bit/s"
    ],
    "a": 0,
    "k": "**Baud**, saniyedeki sembol sayısıdır. Bir sembol birden çok bit taşıyabilir.\n\nÖnce sembol başına biti bul: seçenek sayısı 2'nin kaçıncı kuvveti? Sonra çarp:\n\n**bit hızı = sembol hızı × sembol başına bit**",
    "x": "Farklı sayılarla örnek\n8 seviye → 2³ → 3 bit\n1000 sembol/s × 3 = 3000 bit/s",
    "r": "Seviye sayısıyla değil, bit sayısıyla çarp.",
    "s": "4 seviye = 2 bit. 1000 × 2 = 2000 bit/s. 4000, doğrudan 4 ile çarpma hatasıdır (C).",
    "p": 39
   },
   {
    "t": "Sinyal ve kanal bandı",
    "q": "Sinyal 0–4 kHz aralığında. Kanal yalnız 20–24 kHz aralığını geçiriyor. İki aralığın genişliği de 4 kHz olduğuna göre hangi yorum doğrudur?",
    "o": [
     "Genişlikler eşit olduğu için sinyal doğrudan uygundur.",
     "Sinyalin genliğini büyütmek frekanslarını 20–24 kHz’e taşır.",
     "Kanalın geçirdiği frekansların konumu önemsizdir.",
     "Bit etiketlerini değiştirmek tek başına frekans yerleşimini düzeltir.",
     "Genişlik yanında frekans konumu da uygun olmalıdır."
    ],
    "a": 4,
    "k": "Sinyalin kanaldan geçmesi için iki koşul gerekir:\n\n**Genişlik:** kanal en az sinyal kadar geniş olmalı.\n**Konum:** sinyalin frekansları kanalın geçirdiği aralığın içinde olmalı.\n\nKonum tutmuyorsa sinyal **modülasyonla** uygun frekansa taşınır. Genliği büyütmek frekansı değiştirmez.",
    "r": "Hem genişlik hem yer tutmalı.",
    "s": "İkisi de 4 kHz geniş, ama 0–4 ile 20–24 hiç çakışmıyor. Genişlik tek başına yetmez.",
    "p": 41
   },
   {
    "t": "Güç oranı ve dB",
    "q": "Giriş gücü 10 mW, çıkış gücü 1 mW. Çıkış/giriş oranı ve bu değişimin dB değeri hangisidir?",
    "o": [
     "10 ve +10 dB",
     "0,1 ve +10 dB",
     "0,1 ve −10 dB",
     "−0,1 ve −10 dB",
     "1 ve 0 dB"
    ],
    "a": 2,
    "k": "Oranı bul, sonra dB'ye çevir:\n\n**oran = çıkış ÷ giriş**\n**dB = 10 × log₁₀(oran)**\n\nKolay yol: her 10 kat **+10 dB**, her onda bir **−10 dB**. Oran 1'den küçükse dB eksi çıkar. Oranın kendisi eksi olmaz.",
    "r": "Azaldıysa dB eksi, oran 0 ile 1 arasında.",
    "s": "1 ÷ 10 = 0,1 ve bu onda bir demektir: −10 dB. A oranı ters almış, D oranı eksi yazmış. Güç oranı eksi olamaz.",
    "p": 43
   },
   {
    "t": "Zayıflama ve biçim bozulması",
    "q": "Gri çizgi giriş, renkli çizgi çıkıştır. Hangi çıkışta yalnız genlik küçülmüş ve dalga biçimi korunmuştur?",
    "o": [
     "Yalnız I",
     "Yalnız II",
     "Yalnız III",
     "I ve II",
     "I, II ve III"
    ],
    "a": 0,
    "k": "Sinyal yolda üç şekilde bozulur:\n\n**Zayıflama:** Boyu küçülür, **biçimi aynı kalır**.\n**Biçim bozulması (distorsiyon):** Dalganın şekli değişir.\n**Gürültü:** Üzerine rastgele titreşim eklenir.\n\nÇıkışı yukarı doğru esnettiğini düşün. Girişin aynısı oluyorsa yalnız zayıflamadır.",
    "r": "Aynı şekil, daha küçük = zayıflama.",
    "s": "I her noktada aynı oranda küçülmüş. II'de tepelerin şekli değişmiş, III'e gürültü binmiş.",
    "p": 45
   },
   {
    "t": "SNR ve dB gösterimi",
    "q": "Aynı alıcı ve aynı bantta sinyal gücü 10 mW, gürültü gücü 0,1 mW. Doğrusal SNR ve dB gösterimi hangisidir?",
    "o": [
     "SNR = 10; 10 dB",
     "SNR = 100; 20 dB",
     "SNR = 20; 100 dB",
     "SNR = 0,01; −20 dB",
     "SNR = 100; 100 dB"
    ],
    "a": 1,
    "k": "**SNR**, sinyal gücünün gürültü gücüne oranıdır. İki yazımı vardır:\n\n**Doğrusal:** sinyal ÷ gürültü\n**dB:** 10 × log₁₀(oran)\n\nOran 10'un kuvvetiyse sıfırları say, 10 ile çarp.",
    "x": "Farklı sayılarla örnek\nSinyal 50 mW, gürültü 0,05 mW\nOran: 50 ÷ 0,05 = 1000\ndB: üç sıfır → 30 dB",
    "r": "Böl, sıfırları say, 10 ile çarp.",
    "s": "10 ÷ 0,1 = 100, iki sıfır → 20 dB. E doğru oranı dB ile karıştırır: 100 kat, 100 dB değildir.",
    "p": 47
   },
   {
    "t": "Nyquist ideal sınırı",
    "q": "İdeal, gürültüsüz alçak geçiren kanalın bandı 2 kHz; seviye sayısı 4. Uygun darbeler ve karar zamanları için Nyquist bit hızı sınırı nedir?",
    "o": [
     "2 kbit/s",
     "4 kbit/s",
     "6 kbit/s",
     "16 kbit/s",
     "8 kbit/s"
    ],
    "a": 4,
    "k": "Nyquist, **gürültüsüz** ideal kanalın bit hızı sınırıdır:\n\n**hız = 2 × B × log₂(L)**\n\nB bant genişliği, L seviye sayısı. log₂(L), sembol başına bit demektir: 2 → 1, 4 → 2, 8 → 3, 16 → 4.",
    "x": "Farklı sayılarla örnek\nB = 3 kHz, L = 8\n2 × 3 × 3 = 18 kbit/s",
    "r": "2 × bant × sembol başına bit.",
    "s": "2 × 2 kHz × 2 bit = 8 kbit/s. Baştaki 2'yi unutan 4 bulur (B), 2 bit yerine 4 seviyeyle çarpan 16 bulur (D).",
    "p": 49
   },
   {
    "t": "Shannon kapasitesi",
    "q": "Dersin ideal gürültü modelinde bant 2 kHz, doğrusal SNR = 7. Shannon kapasitesi nedir?",
    "o": [
     "6 kbit/s",
     "4 kbit/s",
     "7 kbit/s",
     "8 kbit/s",
     "14 kbit/s"
    ],
    "a": 0,
    "k": "Shannon, **gürültülü** kanalın kapasitesidir:\n\n**C = B × log₂(1 + SNR)**\n\nSNR burada **doğrusal** olmalı, dB değil. Önce 1 ekle, sonra 2'nin kaçıncı kuvveti olduğuna bak.",
    "x": "Farklı sayılarla örnek\nB = 3 kHz, SNR = 15\n1 + 15 = 16 = 2⁴ → 4\nC = 3 × 4 = 12 kbit/s",
    "r": "1 ekle, 2'nin kuvvetini bul, bantla çarp.",
    "s": "1 + 7 = 8 = 2³. 2 kHz × 3 = 6 kbit/s. 14 diyen (E) log almadan 2 × 7 yapmıştır.",
    "p": 51
   },
   {
    "t": "İki sınırı yorumlama",
    "q": "Dört seviyeli işaretlemenin ideal Nyquist sınırı 8 kbit/s, kanalın Shannon kapasitesi 6 kbit/s. Güvenilir net bilgi aktarımı için 7 kbit/s hedefi nasıl yorumlanır?",
    "o": [
     "8 kbit/s’nin altında olduğu için başarı garantidir.",
     "İki sınır toplanır ve toplam sınır 14 kbit/s olur.",
     "Seviye sayısı artırılınca aynı bant ve SNR’de kapasite mutlaka aşılır.",
     "Hedef kapasiteyi aştığı için bu modelde desteklenmez.",
     "Gerçek cihaz kesin olarak 6 kbit/s hızında çalışır."
    ],
    "a": 3,
    "k": "İki sınır farklı şeyi söyler:\n\n**Nyquist:** Bu seviye sayısıyla gürültüsüz kanalda en çok ne olur?\n**Shannon:** Bu gürültüyle **ne yaparsan yap** aşılamayan sınır.\n\nİkisi toplanmaz. Güvenilir hız **küçük olanı** geçemez.",
    "x": "Farklı sayılarla örnek\nNyquist 12, Shannon 9 kbit/s\nHedef 8 → olabilir (8 < 9)\nHedef 10 → olmaz (10 > 9)",
    "r": "Hedefi iki sınırın küçüğüyle karşılaştır.",
    "s": "Küçük sınır 6. 7 > 6 olduğu için desteklenmez. Nyquist'in altında olmak (A) yetmez.",
    "p": 53
   },
   {
    "t": "Yararlı aktarım hızı",
    "q": "Bir saniyede seçilen katmanda toplam 1200 bit aktarılıyor. Bunun 1000 biti yeni yararlı uygulama verisi. Yararlı aktarım hızı (goodput) nedir?",
    "o": [
     "200 bit/s",
     "1200 bit/s",
     "2200 bit/s",
     "2000 bit/s",
     "1000 bit/s"
    ],
    "a": 4,
    "k": "**Throughput**, birim zamanda geçen her şeyi sayar. **Goodput** yalnızca **yeni ve yararlı** uygulama verisini sayar.\n\nBaşlıklar ve yeniden gönderimler goodput'a girmez.",
    "x": "Farklı sayılarla örnek\n1 saniyede 5000 bit geçti\n700 bit başlık, 300 bit tekrar\nGoodput: 4000 bit/s",
    "r": "Goodput = yalnız işe yarayan bit.",
    "s": "Yararlı olan 1000 bit, süre 1 saniye: 1000 bit/s. 1200 toplamdır (B), 200 ise yararlı olmayan kısımdır (A).",
    "p": 55
   },
   {
    "t": "Paketin tamamının varışı",
    "q": "Başlık dahil 1000 baytlık paket, 1 Mbit/s hızındaki tek bağlantıdan gönderiliyor. Yol 1000 km, yayılma hızı 2×10⁸ m/s. İşleme ve kuyruk yok. İlk bitin çıkışından son bitin varışına kaç ms geçer?",
    "o": [
     "5 ms",
     "8 ms",
     "13 ms",
     "16 ms",
     "26 ms"
    ],
    "a": 2,
    "k": "Paketin tamamı, **son bit** varınca varmış olur. Son bit önce hatta çıkmayı bekler (iletim), sonra yolu gider (yayılma):\n\n**iletim = bit sayısı ÷ hız**\n**yayılma = mesafe ÷ yayılma hızı**\n**toplam = iletim + yayılma**\n\nKolaylık: 1 Mbit/s = 1000 bit/ms, 2×10⁸ m/s = 200 km/ms.",
    "x": "Farklı sayılarla örnek\n500 bayt, 1 Mbit/s, 400 km\nİletim: 4000 ÷ 1000 = 4 ms\nYayılma: 400 ÷ 200 = 2 ms\nToplam 6 ms",
    "r": "İkisini ayrı hesapla, topla.",
    "s": "İletim 8000 ÷ 1000 = 8 ms, yayılma 1000 ÷ 200 = 5 ms, toplam 13 ms. 5 ve 8 şıkları tek parçayı bulanlar içindir.",
    "p": 57
   },
   {
    "t": "Bit hızını artırmanın etkisi",
    "q": "Aynı 1000 baytlık paket ve aynı yol korunuyor. Bağlantı hızı 1 Mbit/s’den 2 Mbit/s’ye çıkıyor. Önceden 8 ms iletim ve 5 ms yayılma vardı. Yeni süreler sırasıyla hangisidir?",
    "o": [
     "8 ms ve 5 ms",
     "4 ms ve 2,5 ms",
     "8 ms ve 2,5 ms",
     "4 ms ve 5 ms",
     "5 ms ve 4 ms"
    ],
    "a": 3,
    "k": "İki süre farklı şeylere bağlıdır:\n\n**İletim:** paket boyu ve **bit hızı**. Hız iki katına çıkarsa süre yarıya iner.\n**Yayılma:** mesafe ve ortam. Bit hızından **etkilenmez**.\n\nDaha hızlı hat, bitleri yolda hızlandırmaz. Onları hatta daha çabuk koyar.",
    "x": "Farklı sayılarla örnek\nİletim 6 ms, yayılma 3 ms\nHız 2 katına çıktı\nYeni: iletim 3 ms, yayılma 3 ms",
    "r": "Hız artınca yalnız iletim kısalır.",
    "s": "İletim 8 ÷ 2 = 4 ms, yayılma aynı: 5 ms. B ikisini de yarıya indirmiş, C yanlış olanı indirmiş.",
    "p": 59
   },
   {
    "t": "Kuyruk gecikmesi",
    "q": "Bir paket gönderilmeye hazır. Çıkış hattında önceki paket gönderildiği için sırasını bekliyor. Bu bekleme hangi kavramla açıklanır?",
    "o": [
     "İşleme gecikmesi",
     "Kuyruk gecikmesi",
     "İletim süresi",
     "Yayılma süresi",
     "Kanal kapasitesi"
    ],
    "a": 1,
    "k": "Bir düğümde ve hatta dört gecikme vardır:\n\n**İşleme:** başlığı okuyup karar verme.\n**Kuyruk:** çıkış meşgulken sıra bekleme.\n**İletim:** kendi bitlerini hatta koyma.\n**Yayılma:** bitlerin yolda gitmesi.",
    "r": "Başkasını bekliyorsan kuyruk, kendi bitlerin çıkıyorsa iletim.",
    "s": "Paket hazır, ama önündeki paket gidiyor: sıra bekliyor, yani kuyruk gecikmesi. Kendi bitleri çıkmaya başlayınca iletim başlar.",
    "p": 61
   }
  ]
 },
 {
  "d": 4,
  "name": "Dijital iletim",
  "qs": [
   {
    "t": "NRZ-L dalgasını okuma",
    "q": "NRZ-L sözleşmesi: 0 = +1 V, 1 = −1 V. Grafikteki dört bit aralığı hangi veriyi gösterir?",
    "o": [
     "1001",
     "0101",
     "0110",
     "0011",
     "1100"
    ],
    "a": 2,
    "k": "**NRZ-L**'de bitin değeri doğrudan **seviyededir** (L = level). Her aralığa ayrı bak, seviyeyi soruda verilen kuralla çevir.\n\nDikkat: bu derste + seviye 0, − seviye 1'dir. Alışkanlıkla ters okuma. Seviye iki aralık boyunca değişmezse iki aynı bit vardır.",
    "x": "Farklı örnek (aynı kural)\n−  +  +  −  +\n1  0  0  1  0",
    "r": "Yüksek 0, alçak 1. Aralık aralık oku.",
    "s": "+, −, −, + → 0, 1, 1, 0. Kuralı ters uygulayan 1001 bulur (A).",
    "p": 77
   },
   {
    "t": "NRZ-I durum takibi",
    "q": "Önceki seviye +1 V. NRZ-I’de 1, bit başında seviyeyi tersler; 0 korur. 1010 için dört aralığın seviyeleri sırasıyla hangisidir?",
    "o": [
     "+ + − −",
     "− − + +",
     "− + − +",
     "+ − + −",
     "− − − −"
    ],
    "a": 1,
    "k": "**NRZ-I**'da değer seviyede değil, **değişimdedir** (I = invert).\n\n**1:** bit başında seviyeyi ters çevir.\n**0:** olduğu gibi bırak.\n\nBaşlangıç seviyesinden yola çık, her bitte bir önceki sonuca bak.",
    "x": "Farklı örnek: önceki seviye +, veri 0110\n0 → koru  +\n1 → çevir −\n1 → çevir +\n0 → koru  +",
    "r": "1 çevirir, 0 korur.",
    "s": "Başlangıç +. 1 → −, 0 → −, 1 → +, 0 → +. Sonuç − − + +.",
    "p": 79
   },
   {
    "t": "Manchester ve saat ipucu",
    "q": "Grafikte bit sınırları tam sayılarda. Manchester kodlamada her bit için görülen ortak özellik hangisidir?",
    "o": [
     "Her bit +1 V seviyesinde başlar.",
     "Her bit sınırında mutlaka geçiş vardır.",
     "Bir bit boyunca gerilim hiç değişmez.",
     "Her bitin ortasında geçiş vardır.",
     "İki yarım aralık iki bağımsız veri bitidir."
    ],
    "a": 3,
    "k": "**Manchester**'da her bit iki yarıya bölünür ve yarılar birbirinin tersidir:\n\n**0:** önce +, sonra −\n**1:** önce −, sonra +\n\nBu yüzden **ortada mutlaka** geçiş olur ve alıcı saatini buna göre ayarlar. Bit **sınırında** ise geçiş olabilir de olmayabilir de.",
    "r": "Orta kesin, sınır belki.",
    "s": "0,5 / 1,5 / 2,5 / 3,5 noktalarının hepsinde geçiş var. 2 noktasında ise yok, bu yüzden B yanlış.",
    "p": 81
   },
   {
    "t": "Uzun düz bölüm ve zamanlama",
    "q": "Alıcı ile vericinin saatleri biraz farklı ilerliyor. Uzun süre seviyenin değişmemesi alıcıyı neden zorlayabilir?",
    "o": [
     "Bit sınırlarını düzeltmeye yardımcı geçişler azalır.",
     "Bir bit otomatik olarak iki bite dönüşür.",
     "Düz sinyalde her zaman daha fazla geçiş bulunur.",
     "Alıcı artık zamana ihtiyaç duymadan okuyabilir.",
     "Bütün 0 bitleri kendiliğinden 1 olur."
    ],
    "a": 0,
    "k": "Alıcı bitleri kendi saatine göre okur. İki saat hiçbir zaman tam aynı değildir. Sinyaldeki her **geçiş** alıcıya “bit sınırı burada” der ve saatini düzeltmesini sağlar.\n\nSeviye uzun süre değişmezse düzeltme fırsatı kalmaz, küçük fark birikir ve alıcı yanlış anda okur.",
    "r": "Geçiş = saat ayarı. Geçiş yoksa kayma birikir.",
    "s": "Uzun düz bölümde geçiş azalır, saat düzeltilemez. Bitlerin kendisi değişmez (B, E), sorun okuma anındadır.",
    "p": 83
   },
   {
    "t": "AMI darbe sırası",
    "q": "AMI’de 0 sıfır gerilimdir; 1 darbeleri sırayla + ve − olur. Önceki sıfır olmayan darbe −1 V ise 1011 nasıl temsil edilir?",
    "o": [
     "+ 0 + +",
     "− 0 + −",
     "+ + − +",
     "0 + 0 0",
     "+ 0 − +"
    ],
    "a": 4,
    "k": "**AMI**'de üç seviye vardır:\n\n**0:** sıfır gerilim.\n**1:** darbe. Darbeler **sırayla** + ve − olur.\n\nÖnceki darbenin işaretine bak, ilk 1 onun tersidir. Aradaki 0'lar sırayı bozmaz.",
    "x": "Farklı örnek: önceki darbe +, veri 1101\n1 → −\n1 → +\n0 → 0\n1 → −",
    "r": "Her 1 bir öncekinin tersi, 0 sayılmaz.",
    "s": "Önceki −, ilk 1 → +. 0 → 0. Sonraki 1 → −, son 1 → +. Sonuç + 0 − +.",
    "p": 85
   },
   {
    "t": "4B/5B eşleme",
    "q": "Verilen eşlemeler: 0000 → 11110 ve 0001 → 01001. Giriş 0000 | 0001 ise çıkış bitleri hangisidir?",
    "o": [
     "0000 | 0001",
     "01001 | 11110",
     "11110 | 01001",
     "11110 | 11110",
     "01001 | 01001"
    ],
    "a": 2,
    "k": "**4B/5B** her 4 bitlik grubu tablodaki 5 bitlik koda çevirir. Amaç uzun sıfır dizilerini önlemektir.\n\nYapılacak iş tabloya bakmaktır: grupları sırayla al, karşılığını yaz, sırayı **değiştirme**.",
    "x": "Farklı örnek\n0010 → 10100\n0011 → 10101\nGiriş 0011 | 0010\nÇıkış 10101 | 10100",
    "r": "Grubu bul, karşılığını yaz, sıra aynı.",
    "s": "0000 → 11110, 0001 → 01001. Sıra korunur: 11110 | 01001. B grupların sırasını ters çevirmiştir.",
    "p": 87
   },
   {
    "t": "4B/5B yararlı payı",
    "q": "4B/5B ile 4 kaynak biti için toplam 5 bit gönderiliyor. Gönderilen toplam içindeki kaynak verinin payı nedir?",
    "o": [
     "%80",
     "%25",
     "%20",
     "%100",
     "%125"
    ],
    "a": 0,
    "k": "Yararlı pay, **gönderilen toplamın** ne kadarının veri olduğudur:\n\n**pay = veri biti ÷ toplam bit**\n\nEk yük oranı ise ek bit ÷ veri bitidir. Paydaya neyi koyduğuna dikkat et.",
    "x": "Farklı örnek: 64B/66B\n64 ÷ 66 = %97",
    "r": "Payda gönderilen toplam.",
    "s": "4 ÷ 5 = %80. %25, ek bitin veriye oranıdır (1 ÷ 4); %20 ek bitin toplama oranıdır (1 ÷ 5).",
    "p": 89
   },
   {
    "t": "Örnekleme",
    "q": "Sürekli dalganın üzerindeki noktalar eşit zaman aralıklarında seçiliyor. Şekilde yapılan işlem hangisidir?",
    "o": [
     "Değerleri temsil seviyelerine yuvarlamak",
     "Belirli anlardaki sinyal değerlerini seçmek",
     "Her değere iki bitlik etiket vermek",
     "Her bayta başlangıç biti eklemek",
     "Sinyalin bütün frekanslarını kaldırmak"
    ],
    "a": 1,
    "k": "PCM üç adımdır:\n\n1. **Örnekleme:** belirli **anlardaki** değerleri al. (zaman ekseni)\n2. **Kuantalama:** değeri en yakın **seviyeye** yuvarla. (gerilim ekseni)\n3. **Kodlama:** seviyeye **bit etiketi** ver.\n\nŞekilde hangisinin olduğunu anlamak için neyin seçildiğine bak: an mı, seviye mi, bit mi?",
    "r": "An → örnekleme, seviye → kuantalama, bit → kodlama.",
    "s": "Noktalar eşit zaman aralıklarında alınıyor: örnekleme. A kuantalama, C kodlamadır.",
    "p": 91
   },
   {
    "t": "Örnekleme hızı seçimi",
    "q": "En yüksek frekansı 3 kHz olan bant sınırlı bir sinyal için hangi hız, en yüksek frekansın iki katlık kuramsal eşiğinin üzerindedir?",
    "o": [
     "1 bin örnek/s",
     "3 bin örnek/s",
     "4 bin örnek/s",
     "5 bin örnek/s",
     "8 bin örnek/s"
    ],
    "a": 4,
    "k": "Dalgayı kaybetmeden geri kurabilmek için yeterince sık örneklemek gerekir:\n\n**örnekleme hızı > 2 × en yüksek frekans**\n\nÖnce eşiği hesapla, sonra eşiğin **üstündeki** şıkkı seç.",
    "x": "Farklı sayılarla örnek\nEn yüksek 5 kHz\nEşik: 2 × 5 = 10 bin örnek/s\n12 bin yeter, 9 bin yetmez",
    "r": "En yüksek frekansın iki katından fazla.",
    "s": "2 × 3 = 6 bin. Bunu aşan tek şık 8 bin. 5 bin yakın görünür ama eşiğin altındadır.",
    "p": 93
   },
   {
    "t": "Kuantalama",
    "q": "Ölçülen değer 2,2 V. Şekildeki temsil seviyelerinden en yakını seçilirse hangi değer kullanılır?",
    "o": [
     "2,5 V",
     "2,2 V",
     "1,5 V",
     "3,5 V",
     "0,5 V"
    ],
    "a": 0,
    "k": "**Kuantalama**, ölçülen değeri izin verilen seviyelerden **en yakınına** çeker. Ölçülen değerin kendisi seviye değilse kullanılamaz.\n\nİki komşu seviyeye uzaklığı hesapla, küçük olanı seç. Aradaki fark kuantalama hatasıdır.",
    "x": "Farklı örnek: seviyeler 0, 1, 2, 3 V\nÖlçülen 1,6 V\n1'e uzaklık 0,6; 2'ye uzaklık 0,4\nSeçilen 2 V",
    "r": "Uzaklıkları karşılaştır, yakını al.",
    "s": "2,5'e uzaklık 0,3; 1,5'e uzaklık 0,7. Seçilen 2,5 V. 2,2 bir temsil seviyesi değildir (B).",
    "p": 95
   },
   {
    "t": "PCM bit hızı",
    "q": "Tek kanalda saniyede 8000 örnek alınıyor; her örnek 8 bitle kodlanıyor. Sıkıştırma ve ek yük olmadan ham PCM hızı nedir?",
    "o": [
     "8 kbit/s",
     "16 kbit/s",
     "32 kbit/s",
     "64 kbit/s",
     "128 kbit/s"
    ],
    "a": 3,
    "k": "**PCM hızı = saniyedeki örnek × örnek başına bit**\n\nSonuç bit/s çıkar, kbit/s için 1000'e böl. Birden çok kanal varsa kanal sayısıyla da çarpılır.",
    "x": "Farklı sayılarla örnek\n44 100 örnek/s, 16 bit\n44 100 × 16 = 705 600 bit/s\n= 705,6 kbit/s",
    "r": "Örnek × bit.",
    "s": "8000 × 8 = 64 000 bit/s = 64 kbit/s. 8 kbit/s, bitle çarpmayı unutanların sonucudur (A).",
    "p": 97
   },
   {
    "t": "Delta modülasyonunda karar",
    "q": "Önceki tahmin 1 V; mevcut giriş 1,2 V. Yukarı adım 1, aşağı adım 0 ile gösteriliyor. Verilecek karar hangisidir?",
    "o": [
     "Aşağı adım, bit 1",
     "Tahmini koru, bit 0",
     "Aşağı adım, bit 0",
     "Tahmini koru, bit 1",
     "Yukarı adım, bit 1"
    ],
    "a": 4,
    "k": "**Delta modülasyonu** değerin kendisini değil, yalnızca yönünü gönderir. Giriş, **önceki tahminle** karşılaştırılır:\n\n**Giriş büyükse:** bir adım yukarı, bit **1**.\n**Giriş küçükse:** bir adım aşağı, bit **0**.\n\n“Olduğu gibi kal” seçeneği yoktur.",
    "x": "Farklı örnek\nTahmin 3 V, giriş 2,4 V\nGiriş küçük → aşağı adım, bit 0",
    "r": "Giriş tahminden büyükse 1, küçükse 0.",
    "s": "1,2 > 1, yukarı adım ve bit 1. B ve D'deki “tahmini koru” bu yöntemde yoktur.",
    "p": 99
   },
   {
    "t": "Paralel ve seri aktarım",
    "q": "Her veri yolu bir saat aralığında 1 bit taşıyor. Dört yollu paralel ve tek yollu seri aktarım aynı saatle çalışırsa bir aralıkta sırasıyla kaç bit taşır?",
    "o": [
     "1 ve 4",
     "4 ve 4",
     "4 ve 1",
     "1 ve 1",
     "8 ve 4"
    ],
    "a": 2,
    "k": "**Paralel:** her yol aynı anda 1 bit taşır. Bir saat aralığında yol sayısı kadar bit gider.\n**Seri:** tek yol vardır, bir aralıkta 1 bit gider.\n\nCevapta sıraya dikkat et: soru önce hangisini soruyor?",
    "x": "Farklı örnek: 8 yollu paralel ve seri\nBir aralıkta 8 bit ve 1 bit",
    "r": "Bir aralıkta bit sayısı = yol sayısı.",
    "s": "Önce paralel: 4 yol, 4 bit. Sonra seri: 1 bit. A sırayı ters vermiştir.",
    "p": 101
   },
   {
    "t": "UART 8N1 çerçevesi",
    "q": "8N1 aktarımda bir bayt için 1 başlangıç, 8 veri ve 1 duruş biti gönderiliyor; parite biti yok. Çerçeve kaç bit süresi kaplar?",
    "o": [
     "8",
     "9",
     "11",
     "10",
     "16"
    ],
    "a": 3,
    "k": "Asenkron aktarımda her bayt tek başına paketlenir. **8N1** adı bütün düzeni anlatır:\n\n**8:** veri biti\n**N:** parite yok (No parity)\n**1:** duruş biti\n\nBaşlangıç biti adda yazmaz ama **her zaman** vardır.",
    "x": "Farklı örnek: 8E1 (çift parite var)\n1 başlangıç + 8 veri + 1 parite + 1 duruş = 11",
    "r": "Adda yazmayan başlangıç bitini unutma.",
    "s": "1 + 8 + 1 = 10. Başlangıcı ya da duruşu unutan 9 bulur (B), parite ekleyen 11 bulur (C).",
    "p": 103
   },
   {
    "t": "UART yararlı veri hızı",
    "q": "8N1’de 8 veri biti toplam 10 bit süresinde taşınıyor. Hat hızı 1000 bit/s ve çerçeveler arasında ek boşluk yoksa yararlı veri hızı nedir?",
    "o": [
     "1000 bit/s",
     "800 bit/s",
     "100 bit/s",
     "1250 bit/s",
     "80 bit/s"
    ],
    "a": 1,
    "k": "Hattın hızı bütün bitleri sayar, yararlı hız yalnız veri bitlerini:\n\n**yararlı hız = hat hızı × veri biti ÷ çerçeve biti**\n\nYararlı hız hat hızından her zaman küçüktür.",
    "x": "Farklı sayılarla örnek: 8E1, 2200 bit/s\nÇerçeve 11 bit, veri 8 bit\n2200 × 8 ÷ 11 = 1600 bit/s",
    "r": "Hızı, verinin çerçevedeki payıyla çarp.",
    "s": "1000 × 8 ÷ 10 = 800 bit/s. 1250, oranı ters çevirme hatasıdır (D); 100 ise saniyedeki çerçeve sayısıdır (C).",
    "p": 105
   }
  ]
 },
 {
  "d": 5,
  "name": "Taşıyıcıyla iletim",
  "qs": [
   {
    "t": "Taşıyıcı frekansı",
    "q": "Bir taşıyıcı 2 kHz frekansta salınıyor. Bu bilgi tek başına neyi söyler?",
    "o": [
     "Her sembolde iki bit taşındığını",
     "Saniyede 2000 bit gönderildiğini",
     "Dalganın saniyede 2000 çevrim yaptığını",
     "Kanalın 2 kHz genişliğinde olduğunu",
     "Alıcının bütün bitleri doğru okuduğunu"
    ],
    "a": 2,
    "k": "**Hertz**, saniyedeki tam çevrim sayısıdır. Taşıyıcı frekansı yalnızca dalganın ne kadar hızlı salındığını söyler.\n\nŞunları tek başına **söylemez**: kaç bit gittiği (sembol hızı ve bit eşlemesi gerekir), kanalın ne kadar geniş olduğu, alımın doğru olduğu.",
    "x": "Farklı örnek\n3 Hz → saniyede 3 çevrim",
    "r": "Hz = saniyede çevrim, bit değil.",
    "s": "2 kHz = saniyede 2000 çevrim. B çevrimi bit sanır, D frekansı bant genişliğiyle karıştırır.",
    "p": 36
   },
   {
    "t": "Bant genişliği",
    "q": "200–300 kHz arasını geçiren bir kanalın bant genişliği kaçtır?",
    "o": [
     "50 kHz",
     "100 kHz",
     "200 kHz",
     "250 kHz",
     "300 kHz"
    ],
    "a": 1,
    "k": "Kanal bir frekans aralığını geçirir.\n\n**Bant genişliği = üst − alt**\n**Merkez = (üst + alt) ÷ 2**\n\nŞıklarda ikisi de bulunur. Hangisinin sorulduğuna bak.",
    "x": "Farklı sayılarla örnek: 500–650 kHz\nGenişlik: 650 − 500 = 150 kHz\nMerkez: (650 + 500) ÷ 2 = 575 kHz",
    "r": "Genişlik fark, merkez ortalama.",
    "s": "300 − 200 = 100 kHz. 250 kHz merkezdir (D), 200 ve 300 yalnızca sınırlardır.",
    "p": 38
   },
   {
    "t": "Sembolün bit etiketi",
    "q": "Dört farklı sembol seçeneği, 00, 01, 10 ve 11 olarak etiketleniyor. Bir sembol kaç bit taşır?",
    "o": [
     "2 bit",
     "1 bit",
     "4 bit",
     "8 bit",
     "16 bit"
    ],
    "a": 0,
    "k": "n bitle 2ⁿ farklı etiket yazılır. Tersinden: seçenek sayısı 2'nin kaçıncı kuvvetiyse sembol o kadar bit taşır.\n\nEtikete bakmak da yeter: etiket kaç haneliyse o kadar bit.",
    "x": "Farklı örnekler\n2 seçenek → 1 bit\n8 seçenek → 3 bit\n16 seçenek → 4 bit",
    "r": "Seçenek = 2ⁿ, n = bit.",
    "s": "4 = 2², sembol başına 2 bit. Etiketler de iki haneli. 4 bit diyen (C) seçenek sayısını bit sanmıştır.",
    "p": 40
   },
   {
    "t": "Baud ve bit/s",
    "q": "Sembol hızı 1000 baud olan bir sistemde her sembol 2 bit taşıyor. Ek yük yoksa bit hızı kaçtır?",
    "o": [
     "500 bit/s",
     "1000 bit/s",
     "1500 bit/s",
     "2000 bit/s",
     "4000 bit/s"
    ],
    "a": 3,
    "k": "**Baud** saniyedeki sembol, **bit/s** saniyedeki bittir:\n\n**bit hızı = baud × sembol başına bit**\n\nSembol başına 1 bit varsa ikisi eşittir, fazlaysa bit hızı daha büyüktür.",
    "x": "Farklı sayılarla örnek\n600 baud, sembol başına 3 bit\n600 × 3 = 1800 bit/s",
    "r": "Baud × bit.",
    "s": "1000 × 2 = 2000 bit/s. 500, çarpmak yerine bölenlerin sonucudur (A).",
    "p": 42
   },
   {
    "t": "OOK dalgasını okumak",
    "q": "OOK eşlemesinde 0 kapalı, 1 açık taşıyıcıdır. Şekildeki dört eşit aralık hangi bit dizisini gösterir?",
    "o": [
     "1010",
     "0011",
     "1100",
     "1111",
     "0101"
    ],
    "a": 4,
    "k": "**OOK** (on-off keying) en basit genlik kodudur: taşıyıcı ya açıktır ya kapalı.\n\n**Dalga varsa 1**, **düz çizgi varsa 0**.\n\nHer aralığa sırayla bak. Bir aralıkta kaç çevrim olduğu önemli değildir, yalnızca var ya da yok.",
    "x": "Farklı örnek\ndalga, dalga, düz, dalga\n1 1 0 1",
    "r": "Dalga 1, düz 0.",
    "s": "Düz, dalga, düz, dalga → 0101. Kuralı ters uygulayan 1010 bulur (A).",
    "p": 44
   },
   {
    "t": "Alıcı eşiği",
    "q": "OOK alıcısında genlik tahmini 0,5’ten küçükse 0, büyükse 1 seçiliyor. 0,2 gözlemi hangi kararı verir?",
    "o": [
     "1 biti",
     "0 biti",
     "İki bit birden",
     "Taşıyıcı frekansı 0,2 Hz olur",
     "Sembol süresi iki kat olur"
    ],
    "a": 1,
    "k": "Gürültü yüzünden alıcı tam 0 ya da tam 1 genliği görmez. Bu yüzden arada bir **eşik** koyar:\n\n**eşiğin altı → 0**\n**eşiğin üstü → 1**\n\nEşiğe uzaklığı kararı değiştirmez, yalnızca hangi yanda kaldığı önemlidir.",
    "x": "Farklı örnek (eşik 0,5)\n0,8 → 1\n0,4 → 0",
    "r": "Eşiğin hangi yanında?",
    "s": "0,2 < 0,5, karar 0 biti. D ve E genlik değerini frekans ya da süre sanır.",
    "p": 46
   },
   {
    "t": "FSK ton aralığı",
    "q": "BFSK’de 0 için 2 kHz, 1 için 4 kHz ton kullanılıyor. İki ton arasındaki frekans farkı kaçtır?",
    "o": [
     "0 kHz",
     "1 kHz",
     "3 kHz",
     "2 kHz",
     "6 kHz"
    ],
    "a": 3,
    "k": "**BFSK** iki ton kullanır: biri 0, biri 1. Sorulabilecek üç değer:\n\n**Ton aralığı:** iki tonun farkı.\n**Merkez:** iki tonun ortalaması.\n**Sapma:** merkezden bir tona uzaklık, yani aralığın yarısı.",
    "x": "Farklı sayılarla örnek: 5 kHz ve 8 kHz\nAralık: 3 kHz\nMerkez: 6,5 kHz\nSapma: 1,5 kHz",
    "r": "Fark mı, orta mı, yarım mı? Soruyu iyi oku.",
    "s": "4 − 2 = 2 kHz. 3 kHz merkezdir (C), 1 kHz tek yönlü sapmadır (B), 6 toplamdır (E).",
    "p": 48
   },
   {
    "t": "BPSK",
    "q": "BPSK’nin iki karşıt sembolünü ayıran özellik hangisidir?",
    "o": [
     "Sembol süresinin rastgele değişmesi",
     "Taşıyıcının tamamen kapanması",
     "Ortak referansa göre faz seçimi",
     "Taşıyıcı frekansının iki katına çıkması",
     "Her sembolün dört bit taşıması"
    ],
    "a": 2,
    "k": "Her yöntem dalganın **tek bir özelliğini** değiştirir:\n\n**ASK:** genlik. **FSK:** frekans. **PSK:** faz.\n\nBPSK'de iki sembol vardır ve fazları 180° terstir: biri tepeden giderken öbürü çukurdan gider. Alıcı bunu anlamak için **ortak bir referansa** bakar.",
    "r": "PSK'nin P'si phase, yani faz.",
    "s": "BPSK'de değişen fazdır. B OOK'yi, D frekans değiştiren bir yöntemi, E 16-QAM'i anlatır.",
    "p": 50
   },
   {
    "t": "QPSK gruplaması",
    "q": "QPSK’de her sembol 2 bit taşır. 00101101 dizisi kaç sembol aralığı kullanır?",
    "o": [
     "4",
     "2",
     "6",
     "8",
     "16"
    ],
    "a": 0,
    "k": "Sembol başına n bit varsa diziyi n'erli grupla. Her grup bir sembol aralığıdır:\n\n**sembol sayısı = bit sayısı ÷ sembol başına bit**",
    "x": "Farklı örnek: 110100\n11 | 01 | 00\n6 ÷ 2 = 3 sembol",
    "r": "Bitleri ikişer ayır, grupları say.",
    "s": "00 | 10 | 11 | 01 → 4 sembol. 8 bitleri sayar (D), 16 çarpar (E).",
    "p": 52
   },
   {
    "t": "I/Q düzlemi",
    "q": "Bir takımyıldızındaki (I,Q)=(1,1) noktası neyi gösterir?",
    "o": [
     "Arka arkaya gönderilen iki ayrı sembolü",
     "Bir saniye ve bir hertz değerlerini",
     "İki farklı taşıyıcı frekansını",
     "Kesin olarak iki watt gücü",
     "Aynı sembolün iki referans katsayısını"
    ],
    "a": 4,
    "k": "Takımyıldızı bir zaman grafiği **değildir**. Her nokta **tek bir sembolü** gösterir.\n\n**I** ekseni birinci referansın, **Q** ekseni ondan çeyrek çevrim kaymış ikinci referansın katsayısıdır. İkisi aynı anda gönderilir ve toplanır.",
    "x": "Farklı örnek: (3, −1)\nI katsayısı 3, Q katsayısı −1\nyine tek sembol",
    "r": "Bir nokta = bir sembol, iki katsayı.",
    "s": "(1,1) aynı sembolün I ve Q değerleridir. A iki ayrı sembol sanır; B, C ve D eksenlere yanlış birim verir.",
    "p": 54
   },
   {
    "t": "16-QAM",
    "q": "16-QAM’de her eksende dört seviye, toplam 16 nokta vardır. Her sembol kaç bitlik etiket taşıyabilir?",
    "o": [
     "1 bit",
     "2 bit",
     "3 bit",
     "4 bit",
     "16 bit"
    ],
    "a": 3,
    "k": "QAM adındaki sayı, takımyıldızındaki **nokta sayısıdır**. Sembol başına bit bunun 2 tabanındaki kuvvetidir.",
    "x": "Farklı örnek: 64-QAM\n8 × 8 = 64 nokta = 2⁶\nSembol başına 6 bit",
    "r": "Nokta sayısı = 2ⁿ, n = bit.",
    "s": "16 = 2⁴, 4 bit. 16 diyen (E) nokta sayısını bit sanır, 2 diyen (B) yalnız bir ekseni saymıştır.",
    "p": 56
   },
   {
    "t": "16-QAM eşlemesi",
    "q": "Her eksende 00: −3, 01: −1, 11: +1, 10: +3 eşlemesi kullanılıyor. İlk iki bit I, son iki bit Q ise 1101 hangi noktayı seçer?",
    "o": [
     "(−1,+1)",
     "(+3,−1)",
     "(+1,−1)",
     "(+1,+1)",
     "(−3,−1)"
    ],
    "a": 2,
    "k": "16-QAM'de 4 bit ikiye bölünür:\n\n**ilk iki bit → I** (yatay)\n**son iki bit → Q** (düşey)\n\nHer çifti verilen tablodan ayrı ayrı çevir. Tablonun sırasına dikkat et: 11, +1'dir; +3 olan 10'dur.",
    "x": "Farklı örnek: 0010\n00 → I = −3\n10 → Q = +3\nNokta (−3, +3)",
    "r": "İkiye böl, önce I sonra Q.",
    "s": "11 → +1 (I), 01 → −1 (Q): (+1, −1). A ikisinin yerini değiştirmiştir.",
    "p": 58
   },
   {
    "t": "AM bant genişliği",
    "q": "Mesaj bant genişliği 5 kHz olan normal çift yan bant AM sinyalinin toplam bant genişliği kaçtır?",
    "o": [
     "5 kHz",
     "10 kHz",
     "15 kHz",
     "20 kHz",
     "100 kHz"
    ],
    "a": 1,
    "k": "Çift yan bantlı AM'de mesaj, taşıyıcının **iki yanına** birer kopya olarak yerleşir: biri altta, biri üstte.\n\n**AM bandı = 2 × mesaj bandı**\n\nTaşıyıcının frekansı bu genişliği değiştirmez.",
    "x": "Farklı sayılarla örnek\nMesaj 3 kHz\nAM bandı: 2 × 3 = 6 kHz",
    "r": "AM: iki yan bant, 2 ile çarp.",
    "s": "2 × 5 = 10 kHz. 5 kHz yalnız tek yan bandı sayar (A).",
    "p": 60
   },
   {
    "t": "FM bant kestirimi",
    "q": "Carson yaklaşımı: yaklaşık bant = 2 × (sapma + mesaj bandı). Sapma 10 kHz, mesaj bandı 5 kHz ise sonuç nedir?",
    "o": [
     "Yaklaşık 30 kHz",
     "Yaklaşık 10 kHz",
     "Yaklaşık 15 kHz",
     "Yaklaşık 20 kHz",
     "Yaklaşık 50 kHz"
    ],
    "a": 0,
    "k": "FM'nin yaklaşık bandı **Carson** kuralıyla bulunur. Formül soruda verilmiş:\n\n**bant = 2 × (sapma + mesaj bandı)**\n\nÖnce parantez, sonra 2 ile çarpma.",
    "x": "Farklı sayılarla örnek\nSapma 20 kHz, mesaj 4 kHz\n2 × (20 + 4) = 48 kHz",
    "r": "Topla, sonra ikiye katla.",
    "s": "2 × (10 + 5) = 30 kHz. 15 diyen (C) ikiyle çarpmayı, 20 diyen (D) mesaj bandını unutmuştur.",
    "p": 62
   },
   {
    "t": "PM’nin temel ilişkisi",
    "q": "PM’de analog mesajın değeri doğrudan hangi özelliği belirler?",
    "o": [
     "Saniyedeki paket sayısını",
     "Taşıyıcının genliğini",
     "Bit sayısını",
     "Kanalın fiziksel uzunluğunu",
     "Taşıyıcının referansa göre faz kaymasını"
    ],
    "a": 4,
    "k": "Analog modülasyonda mesaj, taşıyıcının bir özelliğine yazılır:\n\n**AM:** genlik\n**FM:** frekans\n**PM:** faz, yani referansa göre kayma\n\nHarfin kendisi cevabı söyler: A(mplitude), F(requency), P(hase).",
    "r": "PM'nin P'si phase, yani faz.",
    "s": "PM'de mesaj fazı belirler. B AM'nin tanımıdır.",
    "p": 64
   }
  ]
 },
 {
  "d": 6,
  "name": "Çoğullama ve yayılı spektrum",
  "qs": [
   {
    "t": "FDM",
    "q": "Üç sinyal aynı anda farklı frekans bölgelerinde taşınıyor. Hangi çoğullama ilkesi uygulanıyor?",
    "o": [
     "TDM",
     "Dolgu biti ekleme",
     "FDM",
     "Çerçeve eşzamanlama",
     "Veri sıkıştırma"
    ],
    "a": 2,
    "k": "Çoğullama, bir hattı birden çok akışa paylaştırır. Neyin bölündüğüne bak:\n\n**FDM:** frekans bölünür. Herkes aynı anda, ayrı frekansta.\n**TDM:** zaman bölünür. Herkes aynı hatta, sırayla.\n**WDM:** FDM'nin ışıktaki karşılığı, ayrı dalga boyları.",
    "r": "Aynı anda + ayrı frekans = FDM.",
    "s": "Aynı anda ve farklı frekans bölgelerinde: FDM. TDM'de sinyaller aynı anda değil, sırayla gider.",
    "p": 97
   },
   {
    "t": "Koruma bandı",
    "q": "Beş kanal yan yana yerleştiriliyor. Yalnız komşu kanallar arasında koruma bandı bırakılıyor. Kaç iç koruma aralığı gerekir?",
    "o": [
     "2",
     "3",
     "5",
     "6",
     "4"
    ],
    "a": 4,
    "k": "**Koruma bandı**, komşu kanallar birbirine karışmasın diye bırakılan boşluktur. Yalnız araya konuyorsa sayısı kanaldan **bir eksiktir**.\n\nBeş parmağın arasındaki boşlukları düşün: parmak sayısından bir az.",
    "x": "Farklı sayılarla örnek\n3 kanal → 2 ara boşluk",
    "r": "Ara boşluk = kanal − 1.",
    "s": "5 − 1 = 4. 6 diyen (D) dış kenarları da saymıştır, ama soru yalnız iç aralıkları istiyor.",
    "p": 99
   },
   {
    "t": "Bant hesabı",
    "q": "Beş kanalın her biri 100 kHz, dört iç koruma aralığının her biri 10 kHz. Dış pay yok. Toplam bant kaç kHz?",
    "o": [
     "540",
     "500",
     "510",
     "550",
     "600"
    ],
    "a": 0,
    "k": "Toplam bant iki kalemden oluşur:\n\n**kanallar = kanal sayısı × genişlik**\n**boşluklar = (kanal − 1) × koruma genişliği**\n\nİkisini topla. “Dış pay yok” demek, kenarlara boşluk ekleme demektir.",
    "x": "Farklı sayılarla örnek\n3 kanal × 50 kHz = 150\n2 boşluk × 5 kHz = 10\nToplam 160 kHz",
    "r": "Kanallar + (kanal − 1) boşluk.",
    "s": "5 × 100 + 4 × 10 = 540 kHz. 550 beş boşluk sayar (D), 500 boşlukları unutur (B).",
    "p": 101
   },
   {
    "t": "WDM",
    "q": "Farklı dalga boylarındaki ışıkların tek fiberde taşınmasını hangi yöntem tanımlar?",
    "o": [
     "FDM’nin yalnız zaman paylaşımı",
     "WDM",
     "Senkron TDM",
     "İstatistiksel TDM",
     "Dolgu biti ekleme"
    ],
    "a": 1,
    "k": "Işıkta frekans yerine çoğunlukla **dalga boyu (wavelength)** denir. Farklı dalga boyları, yani renkler, aynı fiberde karışmadan gider. Uçta bir ayırıcı onları yeniden böler.\n\nAdı da buradan gelir: **W**avelength **D**ivision **M**ultiplexing.",
    "r": "Işık + dalga boyu = WDM.",
    "s": "Fiberde farklı dalga boyları WDM'dir. C ve D zaman paylaşır, E hız uydurmak için eklenen bittir.",
    "p": 103
   },
   {
    "t": "Çerçeve",
    "q": "Bir TDM düzeninde A, B, C için birer zaman dilimi var. Bir çerçeve hangisidir?",
    "o": [
     "Yalnız A’ya ait tek dilim",
     "A’nın bir saniyedeki bütün bitleri",
     "A, B ve C dilimlerinin bir tam turu",
     "Bağlantının tüm ömrü",
     "Bir frekans koruma aralığı"
    ],
    "a": 2,
    "k": "**Zaman dilimi**, bir kaynağa verilen tek paydır. **Çerçeve**, her kaynağın birer dilim aldığı **tam turdur**.\n\nTur bitince aynı sıra baştan başlar.",
    "x": "Farklı örnek: iki kaynak\nA B | A B | A B\nHer “A B” bir çerçeve",
    "r": "Dilim bir kişinin payı, çerçeve bir tur.",
    "s": "A, B, C dilimlerinin bir turu bir çerçevedir. A şıkkı tek dilimi anlatır.",
    "p": 105
   },
   {
    "t": "TDM bit hızı",
    "q": "Üç kaynak 1000 bit/s üretiyor. Her çerçeve her kaynaktan 1 bit alıyor. Ek bit yok. Çıkış hızı kaç bit/s?",
    "o": [
     "1000",
     "1500",
     "2000",
     "6000",
     "3000"
    ],
    "a": 4,
    "k": "TDM'de çıkış, bütün girişleri yetiştirmek zorundadır. Ek bit yoksa:\n\n**çıkış hızı = kaynak sayısı × kaynak hızı**\n\nÇerçeveden de bulunur: çerçeve/s × çerçevedeki bit.",
    "x": "Farklı sayılarla örnek\n4 kaynak × 800 bit/s\n800 çerçeve/s × 4 bit = 3200 bit/s",
    "r": "Girişlerin toplamı.",
    "s": "3 × 1000 = 3000 bit/s. 1000 çerçeve hızıdır, bit hızı değil (A).",
    "p": 107
   },
   {
    "t": "Bayt ve çerçeve",
    "q": "Dört kaynak 100 bayt/s üretiyor. Her çerçeve her kaynaktan 1 bayt alıyor. Gerekli çerçeve hızı kaç çerçeve/s?",
    "o": [
     "100",
     "25",
     "400",
     "800",
     "3200"
    ],
    "a": 0,
    "k": "Çerçeve hızını **tek bir kaynağa** bakarak bul: o kaynağın verisi yetişmeli.\n\n**çerçeve/s = kaynağın bayt/s'si ÷ çerçevede ona düşen bayt**\n\nKaynak sayısı çerçevenin boyunu büyütür, çerçeve **sayısını** değiştirmez.",
    "x": "Farklı sayılarla örnek\nKaynak 60 bayt/s, çerçevede 2 bayt\n60 ÷ 2 = 30 çerçeve/s",
    "r": "Çerçeve hızı kaynak sayısına bağlı değil.",
    "s": "100 ÷ 1 = 100 çerçeve/s. 400 saniyedeki toplam bayt (C), 3200 toplam bit hızıdır (E).",
    "p": 109
   },
   {
    "t": "Ek yük",
    "q": "Bir çerçevede 4 veri biti ve 1 eşzamanlama biti var. Faydalı veri bitlerinin toplam gönderilen bitlere oranı nedir?",
    "o": [
     "%20",
     "%25",
     "%50",
     "%80",
     "%100"
    ],
    "a": 3,
    "k": "Çerçevenin bir kısmı veri, bir kısmı eşzamanlama gibi ek bittir:\n\n**verim = veri biti ÷ toplam bit**\n\nPaydada **toplam** vardır. Ek biti veriye bölersen başka bir oran bulursun.",
    "x": "Farklı örnek\n9 veri + 1 ek = 10 bit\n9 ÷ 10 = %90",
    "r": "Veri ÷ toplam.",
    "s": "4 ÷ (4 + 1) = %80. %25, 1 ÷ 4 yapanların sonucudur (B); %20 ek bitin payıdır (A).",
    "p": 111
   },
   {
    "t": "İstatistiksel TDM",
    "q": "B kaynağı susarken A ve C’de veri var. İstatistiksel TDM’nin temel davranışı hangisidir?",
    "o": [
     "B’ye ait boş yeri her durumda korur.",
     "Tüm kaynakları durdurur.",
     "Verisi olan kaynaklara o anda yer ayırır.",
     "Bütün gecikmeleri sıfırlar.",
     "Her koşulda %90 verim sağlar."
    ],
    "a": 2,
    "k": "**Senkron TDM:** herkesin dilimi sabittir. Susan kaynağın dilimi boş gider.\n**İstatistiksel TDM:** dilim yalnızca **o anda verisi olana** verilir. Boşluk olmaz.\n\nBedeli: dilimin kime ait olduğu sıradan anlaşılmaz, bu yüzden adres eklenir. Yoğunlukta kuyruk da oluşur.",
    "r": "İstatistiksel = verisi olana yer.",
    "s": "B susunca yer A ve C'ye gider. A senkron TDM'nin davranışıdır. D ve E olmayan garantiler verir.",
    "p": 113
   },
   {
    "t": "FHSS",
    "q": "Bir verici zamanla 3, 1, 4, 2 frekans kanallarını seçiyor. Hangi mekanizma gösteriliyor?",
    "o": [
     "FHSS",
     "Sabit FDM payı",
     "Bayt iç içe yerleştirme",
     "DSSS chip eşlemesi",
     "Dolgu biti ekleme"
    ],
    "a": 0,
    "k": "**FHSS** (frequency hopping): verici kısa süre bir kanalda kalır, sonra başkasına **atlar**. Sıra önceden bellidir.\n\n**DSSS:** kanal değişmez. Her bit uzun bir chip dizisine yayılır.\n**FDM:** herkesin kanalı sabittir.",
    "r": "Kanal zamanla değişiyorsa FHSS.",
    "s": "3, 1, 4, 2 diye kanal değişiyor: frekans atlama. DSSS'te kanal değil, bit dizisi değişir.",
    "p": 115
   },
   {
    "t": "Kod ve zaman",
    "q": "FHSS göndericisi ve alıcısı aynı atlama listesini biliyor. Alıcı bir aralık geriden geliyorsa ne eksiktir?",
    "o": [
     "Daha fazla kullanıcı biti",
     "Optik fiber",
     "Doğru zaman hizalaması",
     "Baytın tanımı",
     "Daha büyük adres alanı"
    ],
    "a": 2,
    "k": "FHSS'de buluşmak için iki şey gerekir:\n\n**Aynı liste:** hangi kanallar, hangi sırayla.\n**Aynı an:** listenin neresindeyiz.\n\nListe doğru olsa da alıcı bir adım gerideyse gönderici başka kanaldayken dinler, buluşamazlar.",
    "x": "Farklı örnek: liste 2, 4, 1, 3\nGönderici: 2 4 1 3\nAlıcı:     – 2 4 1\nHiçbir aralıkta aynı kanal yok",
    "r": "Doğru kod + doğru zaman.",
    "s": "Liste aynı, eksik olan zaman hizalaması. Diğer şıkların atlamayla ilgisi yok.",
    "p": 117
   },
   {
    "t": "Dar bantlı bozucu",
    "q": "Sıra 3, 1, 4, 2 ve bozucu sürekli kanal 3’te. Bu dört aralığın kaçında frekans çakışması var?",
    "o": [
     "0",
     "2",
     "3",
     "4",
     "1"
    ],
    "a": 4,
    "k": "Dar bantlı bozucu tek bir kanalı kirletir. FHSS yalnızca **o kanala uğradığı** aralıklarda etkilenir, sonra kaçar.\n\nYapılacak iş saymaktır: listede bozucunun kanalı kaç kez geçiyor?",
    "x": "Farklı örnek\nSıra 1, 2, 4, 2; bozucu kanal 2'de\n2 iki kez geçiyor → 2 çakışma",
    "r": "Listede bozucunun kanalını say.",
    "s": "3, 1, 4, 2 içinde 3 bir kez geçer: 1 çakışma. Bozucu hep açık olsa da diğer üç aralık temizdir.",
    "p": 119
   },
   {
    "t": "DSSS eşlemesi",
    "q": "Kod 1011. Kural: 0 için kodun kendisi, 1 için tersi. Veri biti 1 için hangi chip dizisi gönderilir?",
    "o": [
     "1011",
     "0100",
     "1111",
     "0000",
     "1101"
    ],
    "a": 1,
    "k": "**DSSS**'de her veri biti bir **chip dizisiyle** gönderilir. Kural soruda verilmiş:\n\n**0:** kodun kendisi\n**1:** kodun tersi (her hane çevrilir)\n\nBu, kodla XOR'lamakla aynıdır.",
    "x": "Farklı örnek: kod 1100\n0 → 1100\n1 → 0011",
    "r": "0 aynen, 1 tersi.",
    "s": "1011'in her hanesi çevrilir: 0100. A, 0 biti için gönderilen dizidir. E tersi değil, ters sırasıdır.",
    "p": 121
   },
   {
    "t": "Chip hızı",
    "q": "Veri hızı 1000 bit/s, yayma çarpanı 4 chip/bit. Chip hızı kaç chip/s?",
    "o": [
     "4000",
     "250",
     "1000",
     "2000",
     "8000"
    ],
    "a": 0,
    "k": "**Chip**, bitin yayılmış küçük parçasıdır. Her bit yayma çarpanı kadar chip'e dönüşür:\n\n**chip hızı = veri hızı × chip/bit**\n\nKullanıcının veri hızı değişmez, hatta giden küçük parçaların sayısı artar.",
    "x": "Farklı sayılarla örnek\n2000 bit/s, 11 chip/bit\n2000 × 11 = 22 000 chip/s",
    "r": "Bit hızı × çarpan.",
    "s": "1000 × 4 = 4000 chip/s. 250 çarpmak yerine böler (B), 1000 veri hızının kendisidir (C).",
    "p": 123
   },
   {
    "t": "Bir chip hatası",
    "q": "Doğru kodla işlemden sonra 0001 elde ediliyor. Bu dersteki basit çoğunluk kuralı hangi kararı verir?",
    "o": [
     "1, çünkü son işaret 1.",
     "Belirsiz, çünkü her hata kararı engeller.",
     "0, çünkü dört sonuçtan üçü 0.",
     "01, çünkü iki farklı işaret var.",
     "4, çünkü dört chip var."
    ],
    "a": 2,
    "k": "Alıcı kodu geri uyguladığında hatasız bir bit, hep aynı işaretten oluşur: 0000 ya da 1111. Araya bir hata girerse **çoğunluk** karar verir.\n\nİşaretleri say, çok olanı seç. Eşitlik çıkarsa karar verilemez.",
    "x": "Farklı örnek: 11011\nDört 1, bir 0 → karar 1",
    "r": "Çoğunluk kazanır.",
    "s": "0001: üç 0, bir 1 → karar 0. A yalnız son işarete bakar. B yanlış, tek hata çoğunluğu bozmaz.",
    "p": 125
   }
  ]
 },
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
