// "Herkesin bilmesi gerekenler": [id, menu label, title, html]
// Rule numbers such as T 6.1.2 become links automatically; {{T1}} / {{F21}} insert a rulebook table / figure.
window.ORTAK = [
["yarisma", "Yarışma", "Yarışma nasıl işliyor?", `
<p>Formula Student'ta üniversite takımları tek koltuklu bir yarış aracı tasarlar, üretir ve yarıştırır. Araçlar iki sınıfa ayrılır: içten yanmalı motorlu araçlar (CV; hibritler de bu sınıftadır) ve elektrikli araçlar (EV) (A 1.2.1). İki sınıftan da araçlar ek olarak Sürücüsüz Kupası'na (Driverless Cup, DC) girebilir (A 1.2.6).</p>
<h3>Etkinliğin sırası</h3>
<p>Etkinlik sabit bir sırayla ilerler. Önce <b>Teknik Muayene</b> yapılır; araç, otonom sistem ve acil fren testi dışındaki bütün muayene bölümlerini geçmeden kendi gücüyle süremez (IN 1.2.1). <b>Statik etaplarda</b> araç durur, takım çalışmasını jüriye anlatır. <b>Dinamik etaplarda</b> araç pistte yarışır.</p>
<h3>1000 puan nereden geliyor?</h3>
{{T1}}
<p>Elektrikli bir takım için 1000 puanın 325'i statik, 675'i dinamik etaplardan gelir. Dayanıklılık ve Verimlilik aynı 22 km'lik sürüşte ölçülür ve birlikte 325 puan eder. Bu yüzden aracın o sürüşü bitirmesi, tek turda biraz daha hızlı olmasından daha değerlidir. Sürücüsüz Skidpad ve sürücüsüz Hızlanma toplam 150 puan taşır; otonom sistemi olmayan araç bu 150 puanı alamaz.</p>
<h3>Süre puana nasıl çevriliyor?</h3>
<p>Manuel sürülen zamanlı etapların çoğunda aynı formül kullanılır (D 9.1.1):</p>
<div class="frm">Puan = (P_max − P_min) · ((T_max − T_team) / (T_max − T_min))² + P_min</div>
<p>P_max etabın en yüksek puanı, P_min bitiren herkesin aldığı puan, T_min en hızlı aracın süresi, T_team takımın süresi, T_max ise puan farkının sıfırlandığı süredir. Parantezin karesi alındığı için en hızlı araca yakınken kaybedilen her saniye, geride kaybedilenden daha pahalıdır. Autocross'ta (P_max 100, P_min 10, T_max = 1,4 · T_min) sonuç şöyledir:</p>
<div class="tw"><table class="dar"><thead><tr><th>En hızlı araca göre süre</th><th>Puan</th></tr></thead><tbody><tr><td>aynı</td><td>100</td></tr><tr><td>%5 yavaş</td><td>78,9</td></tr><tr><td>%10 yavaş</td><td>60,6</td></tr><tr><td>%20 yavaş</td><td>32,5</td></tr><tr><td>%40 ve daha yavaş</td><td>10</td></tr></tbody></table></div>
<h3>Verimlilik nasıl hesaplanıyor?</h3>
<p>Verimlilikte sıralamayı Verimlilik Faktörü belirler: EF = T² · E (D 9.4.2). T sürüş süresi, E harcanan enerjidir. Süre kareyle girdiği için yavaş giderek enerji kazanmak ancak bir noktaya kadar işe yarar: süreyi %5 uzatmak faktörü %10 kötüleştirir, bu farkı kapatmak için enerjinin yaklaşık %9 düşmesi gerekir.</p>`],

["yapi", "Aracın yapısı", "Aracın genel yapısı", `
<p>Kitap aracı kısa bir cümleyle tarif eder: açık tekerlekli, tek koltuklu, açık kokpitli ve aynı doğru üzerinde olmayan dört tekerlekli (T 2.1.2). Dingil mesafesi, yani ön ve arka tekerlek merkezleri arasındaki uzaklık en az 1525 mm olmalıdır (T 2.9.1). Bu çerçevenin içinde araç, birbirine yük, enerji ve bilgi aktaran sistemlerden oluşur.</p>
<h3>Sistemler ve görevleri</h3>
<p>Sekiz sistemin her birinin kendi kuralları vardır; adına dokununca bölümü açılır.</p>
<div class="tw"><table><thead><tr><th>Sistem</th><th>Başlıca parçaları</th><th>Görevi</th><th>Kuralları</th></tr></thead><tbody>
<tr><td>Şasi ve kokpit</td><td>Ana çember, ön çember, ön perde, darbe sönümleyici (IA), yan darbe yapısı, koltuk, kemer, yangın duvarı</td><td>Sürücüyü korur ve bütün sistemlerin yükünü taşır</td><td><a href="#d-sasi">Şasi ve kokpit</a></td></tr>
<tr><td>Yürüyen aksam</td><td>Salıncaklar, yay ve amortisör, direksiyon kremayeri, jant, lastik</td><td>Lastiği yere uygun açıyla ve düzgün yükle bastırır</td><td><a href="#d-dinamik">Taşıt dinamiği</a></td></tr>
<tr><td>Fren</td><td>Pedal, iki ana merkez silindiri, kaliper, disk, BOTS, fren lambası</td><td>Pedal kuvvetini hidrolik basınca, basıncı fren torkuna çevirir</td><td><a href="#d-fren">Fren</a></td></tr>
<tr><td>Aerodinamik</td><td>Ön kanat, arka kanat, taban, gövde kaplaması</td><td>Lastiğe düşen yükü araç kütlesini artırmadan artırır</td><td><a href="#d-aero">Aerodinamik</a></td></tr>
<tr><td>Batarya</td><td>Hücreler, segmentler, akü kutusu (TSAC), akü yönetim sistemi (AMS), izolasyon röleleri (AIR), ana sigorta</td><td>Enerjiyi depolar, tehlike anında kendini araçtan ayırır</td><td><a href="#d-batarya">Batarya</a></td></tr>
<tr><td>Powertrain</td><td>İnverter (motor kontrolcüsü), motor, redüktör, diferansiyel, soğutma</td><td>Elektrik gücünü tekerlek torkuna çevirir</td><td><a href="#d-powertrain">Powertrain</a></td></tr>
<tr><td>Elektrik ve elektronik</td><td>Alçak gerilim aküsü, kontrol kartları, sensörler, kablo demeti, kapatma devresi (SDC), TSAL</td><td>Aracı ölçer, kartları besler ve arızada çekiş sistemini keser</td><td><a href="#d-elektrik">Elektrik</a></td></tr>
<tr><td>Yazılım ve kontrol</td><td>Ana kontrol ünitesinin (ECU/VCU) programı, CAN mesajları, veri kaydı, telemetri</td><td>Sensör değerlerini denetler ve tork isteğine çevirir</td><td><a href="#d-yazilim">Yazılım</a></td></tr>
<tr><td>Otonom sistem</td><td>Kamera, lidar, bilgisayar, direksiyon tahriki, otonom fren (ASB), uzaktan durdurma (RES)</td><td>Aracı sürücüsüz sürer</td><td><a href="#d-otonom">Otonom</a></td></tr>
</tbody></table></div>
<h3>Parçalar nerede durabilir?</h3>
<p>Yerleşimi iki hayali hacim yönetir. <b>Takla koruma zarfı</b>, ana çemberin tepesi, ön çemberin tepesi ve birincil yapı arasında kalan hacimdir (T 1.1.16). Araç ters dönse bile bu hacmin içi yere değmez; bu yüzden yüksek gerilimli parçalar ve basınçlı tüpler burada durmak zorundadır (EV 4.4.1, T 9.2.2). <b>Yüzey zarfı</b> daha geniştir, lastiklerin dış kenarlarına kadar uzanır (T 1.1.18); fren hattı gibi tekerleğe kadar gitmesi gereken parçalar bunun içinde kalmalıdır (T 6.1.9).</p>
{{F2}}`],

["sasi", "Şasi", "Şasi: yük nereden girer, nereden geçer?", `
<p>Şasiye dört yerden yük girer: süspansiyon bağlantılarından (viraj, fren, hızlanma), koltuk ve kemerden (sürücünün kütlesi), batarya ve motor montajından, bir de çarpma ya da takla anında dışarıdan. İyi bir şasi bu yükleri düğüm noktalarında toplar. Üçgen oluşturan borular yükü çekme ve basma olarak taşır; borunun ortasına gelen yük ise onu eğer ve aynı boru çok daha küçük yükte bükülür. Kitabın “düğümden düğüme üçgenleme” istemesinin nedeni budur (T 1.1.11).</p>
<h3>Birincil yapı: sürücüyü koruyan çekirdek</h3>
<p>Sürücüyü koruyan çekirdeğe <b>birincil yapı</b> denir (T 1.1.12). Başlıca elemanları:</p>
<ul>
<li><b>Ana çember</b> (main hoop) sürücünün hemen arkasında, <b>ön çember</b> (front hoop) direksiyonun yanındadır. İkisinin tepesini birleştiren çizginin en az 50 mm altında kask durur (T 4.3.1); araç ters döndüğünde yere çemberler değer, kask değmez.</li>
<li><b>Yan darbe yapısı</b> iki çember arasında, kokpitin iki yanındaki en az üç borudur (T 3.15.1).</li>
<li><b>Ön perde</b> (front bulkhead) şasinin en önündeki düzlemdir ve ayakları korur. Önünde <b>darbe sönümleyici</b> (Impact Attenuator, IA) bulunur.</li>
</ul>
<h3>Darbe sönümleyicinin sayıları</h3>
<p>Test, 300 kg'lık bir aracın 7 m/s hızla (25 km/h) esnemeyen bir duvara çarpmasını temsil eder (T 3.19.1). Aracın o andaki hareket enerjisi ½ · 300 · 7² = 7350 J'dür; kuraldaki 7350 J sınırı buradan gelir, yani enerjinin tamamı soğurulmalıdır. Ortalama yavaşlama 20 g'yi aşamaz. Bu ivmeyle durmak için gereken yol v² / (2a) = 49 / 392 ≈ 0,125 m'dir. Parçanın en az 200 mm uzun olması (T 3.17.2) bu ezilme mesafesine yer açar; malzeme sıfır kalınlığa kadar ezilemediği için pay gerekir.</p>
<h3 data-oz="Takım, karbon yapının çelik borular kadar rijit ve dayanıklı olduğunu hesap ve testle kanıtlar.">Karbon şasi nasıl onaylanır?</h3>
<p>Karbon elyaf monokok (kabuğu yük taşıyan şasi) kullanan takım, yapısının kitaptaki çelik borular kadar rijit ve dayanıklı olduğunu <b>SES</b> (Structural Equivalency Spreadsheet, yapısal eşdeğerlik tablosu) ile kanıtlar (T 3.7.1).</p>`],

["tasit", "Taşıt dinamiği", "Taşıt dinamiği: her şey dört temas yüzeyinden geçer", `
<p>Aracı hızlandıran, yavaşlatan ve döndüren bütün kuvvetler, lastiklerin yere değdiği dört küçük yüzeyden geçer. Bir lastiğin üretebildiği kuvvet, üzerine binen düşey yükle artar, ama yükle aynı oranda artmaz: yük iki katına çıkınca tutunma iki katından az artar. Bu yüzden yükün dört lastiğe dengeli dağılması toplam tutunmayı yükseltir.</p>
<h3>Yük transferi</h3>
<p>Ağırlık merkezi yerden yüksekte olduğu için araç frende öne, virajda dışa doğru yük aktarır. Frende ön aksa geçen yük:</p>
<div class="frm">ΔF = m · a · h / L</div>
<p>m kütle, a yavaşlama, h ağırlık merkezinin yüksekliği, L dingil mesafesidir. Örnek: sürücüyle 300 kg, 1,5 g frenleme, h = 0,30 m, L = 1,525 m alınırsa ΔF ≈ 868 N çıkar. Yük dururken ön ve arkaya eşit dağılıyorsa ön aks 1472 N'dan 2340 N'a çıkar, arka aks 603 N'a düşer. Frenlerin öne ağırlıklı ayarlanmasının ve ağırlık merkezini alçaltma çabasının nedeni budur.</p>
<h3>Süspansiyon ve direksiyon ne yapar?</h3>
<p>Yay, tekerleğin yolu izlemesini sağlar; amortisör salınımı söndürür; salıncakların geometrisi araç yatarken lastiğin yere bastığı açıyı belirler. Kitap en az 50 mm kullanılabilir tekerlek hareketi ister (T 2.5.1), böylece süspansiyonsuz denecek kadar sert bir araç yapılamaz. Direksiyon simidi ön tekerlekleri mekanik olarak çevirmek zorundadır (T 2.8.2) ve simitte ölçülen boşluk toplam 7°'yi geçemez (T 2.8.4).</p>
<h3 data-oz="Araç 60° yatırılır; hiçbir tekerlek kalkmamalı ve sıvı sızmamalıdır.">Eğim testi neyi ölçer?</h3>
<p>Araç 60° yatırılır; hiçbir tekerlek kalkmamalı ve sıvı sızmamalıdır (IN 7.1.3). tan 60° = 1,73 olduğu için bu test, aracın yaklaşık 1,7 g yanal ivmede devrilmeyeceğini gösterir. Geometrik karşılığı, ağırlık merkezi yüksekliğinin iz genişliğinin yarısının 1,73'e bölümünü aşmamasıdır: 1,20 m iz genişliğinde en fazla yaklaşık 0,35 m.</p>`],

["fren", "Fren", "Fren sistemi", `
<p>Sürücü pedala basar; pedal kolu kuvveti büyütür ve iki <b>ana merkez silindirine</b> dağıtır; silindirler sıvıda basınç oluşturur; basınç kaliper pistonlarını balatalara, balataları diske bastırır. Disk tekerlekle döndüğü için sürtünme, tekerlekte fren torkuna dönüşür.</p>
<h3 data-oz="500 N pedal kuvveti, 4:1 pedal oranıyla 50 bar basınca dönüşür.">Pedaldan basınca: örnek hesap</h3>
<p>Örnek: 500 N pedal kuvveti ve 4:1 pedal oranı 2000 N eder; iki silindire eşit bölünürse her birine 1000 N düşer. Silindirin alanı 2 cm² ise basınç 1000 N / 2 cm² = 50 bar olur.</p>
<h3>İki devre ve BOTS</h3>
<p>İki bağımsız hidrolik devre zorunludur; devrelerden biri sıvı kaybetse bile en az iki tekerlek fren yapmaya devam eder (T 6.1.2). Devrenin biri boşaldığında pedal normalden fazla yol alır. Pedalın arkasındaki mekanik anahtar <b>BOTS</b> (Brake Over-Travel Switch) bu fazla hareketi yakalar ve kapatma devresini açar (T 6.2.1).</p>
<h3>Motorla frenleme</h3>
<p>Elektrikli araçta motor da frenleme yapabilir: jeneratör gibi çalışıp enerjiyi bataryaya geri gönderir (rejeneratif frenleme). Pedal hareketinin ilk %90'ı yalnızca bu geri kazanım için kullanılabilir, kalanı hidrolik freni doğrudan devreye sokmalıdır (T 6.1.13). Elektronik üzerinden çalışan, pedaldan hidrolik sisteme mekanik bağı olmayan “brake-by-wire” manuel sürüşte yasaktır (T 6.1.6): elektrik kesilse de sürücü aracı durdurabilmelidir.</p>
<h3>Fren testi</h3>
<p>Fren testinde araç hızlanır ve dört tekerleğin tamamını kilitleyerek düz bir çizgide durur (IN 11.1.1). Elektrikli araçta sürücü önce kokpit butonuyla çekiş sistemini kapatır ve yalnızca mekanik freni kullanır (IN 11.1.3).</p>`],

["aero", "Aerodinamik", "Aerodinamik", `
<p>Kanatlar ve taban havayı yönlendirerek aracı yere doğru iten bir kuvvet üretir. Buna <b>bastırma kuvveti</b> (downforce) denir. Lastiğe düşen yükü artırır, ama aracın kütlesini aynı oranda artırmaz; böylece virajda ve frende kullanılabilen kuvvet büyür.</p>
<h3>Kuvvet ne kadar?</h3>
<p>Bastırma kuvveti hızın karesiyle büyür:</p>
<div class="frm">F = ½ · ρ · v² · C_L · A</div>
<p>ρ hava yoğunluğu, v hız, C_L · A ise kanat takımının büyüklüğünü ve etkinliğini birlikte anlatan değerdir. C_L · A = 4 m² için 60 km/h'de yaklaşık 670 N, 30 km/h'de bunun dörtte biri elde edilir. Kuvvet hızın karesiyle büyüdüğü için aerodinamik, yavaş virajlarda az, hızlı bölümlerde çok kazandırır.</p>
<h3>Karşılığında ne gelir?</h3>
<p>Karşılığında sürükleme (hava direnci) ve kütle gelir. Sürüklemeyi yenmek için harcanan enerji Dayanıklılıkta bataryadan çıkar. Kanat ayrıca ön ve arka aks arasındaki dengeyi değiştirir; yalnızca arkaya bastırma eklemek ön lastiklerin payını azaltır.</p>
<h3>Kanatlar nerede durabilir?</h3>
<p>Kitap, parçaların nerede bulunabileceğini kutularla sınırlar (T 8.2). Ön tekerleklerin önündeki parçalar yerden 350 mm'yi, en arkadaki parçalar 1100 mm'yi geçemez. Lastikler dışında aracın hiçbir bölümü yere 30 mm'den yakın olamaz (T 2.2.1).</p>`],

["enerji", "Çekiş sistemi", "Çekiş sistemi: enerjinin bataryadan tekerleğe yolu", `
<p><b>Çekiş Sistemi</b> (Tractive System, TS), motorlara ve çekiş bataryasına elektriksel olarak bağlı her parçadır (EV 1.1.1). En fazla 600 V DC olabilir (EV 4.1.1). Aracın geri kalan elektriği <b>Alçak Gerilim Sistemidir</b> (LVS) ve 60 V DC'yi geçemez (T 11.1.2). İki sistem birbirinden <b>galvanik olarak ayrıdır</b>: aralarında akım geçirecek iletken bir yol yoktur.</p>
<h3>Hücreden tekerleğe beş adım</h3>
<ol>
<li><b>Hücreler</b> seri bağlanarak gerilimi, paralel bağlanarak akım kapasitesini oluşturur. 4,2 V'luk hücrelerden 28 tanesi seri bağlanınca 117,6 V eder; bir akü bölmesinin 120 V DC sınırının altında kalır. Bölme başına ayrıca 6 MJ enerji ve 12 kg kütle sınırı vardır (EV 5.3.4). 6 MJ yaklaşık 1,67 kWh'tir. Amaç, kutu açıldığında tek seferde açıkta kalan enerjiyi sınırlamaktır.</li>
<li><b>AIR</b> (Accumulator Isolation Relay, akü izolasyon rölesi) bataryanın iki kutbunu da araçtan ayırır. Röleler normalde açıktır: bobine enerji gelmezse yay kontağı açar (EV 5.6.2, EV 5.6.3).</li>
<li><b>Ön şarj</b>: inverterin girişindeki kondansatörler boşken röle bir anda kapanırsa akımı yalnızca kabloların çok küçük direnci sınırlar ve kontaklar kaynayabilir. Bu yüzden kondansatörler önce bir direnç üzerinden batarya geriliminin en az %95'ine kadar doldurulur, ikinci AIR ondan sonra kapanır (EV 5.7.1).</li>
<li><b>İnverter</b> (kitapta motor kontrolcüsü) bataryanın doğru akımını, motorun ihtiyaç duyduğu üç fazlı alternatif akıma çevirir. Tork komutunu ana kontrol ünitesinden alır.</li>
<li><b>Motor</b> akımı torka çevirir; redüktör torku büyütüp devri düşürür; diferansiyel ya da iki ayrı motor torku tekerleklere dağıtır.</li>
</ol>
<h3>80 kW ve 500 A sınırı</h3>
<p>Batarya kutusunun çıkışındaki güç 80 kW'ı, akım 500 A'i geçemez (EV 2.2.1, EV 2.2.2). P = U · I olduğu için gerilim yükseldikçe aynı güç daha az akımla taşınır: 80 kW için 600 V'ta 133 A, 400 V'ta 200 A gerekir. Kabloda ısıya dönüşen güç akımın karesiyle arttığından yüksek gerilim daha ince kablo ve daha az kayıp demektir; karşılığında yalıtım gereksinimleri büyür.</p>
<h3>Sınırı kim ölçer?</h3>
<p>Görevlilerin taktığı veri kaydedici gerilimi ve akımı ölçer (EV 4.6.1). 500 ms'lik hareketli ortalaması sınırı aşan araç, o etaptaki en hızlı geçerli denemesini kaybeder (D 10.4.1, D 10.4.2).</p>`],

["kontrol", "Pedaldan torka", "Pedaldan torka: aracın kontrolü", `
<p>Gaz pedalı motora doğrudan bağlı değildir. Pedalın konumunu <b>APPS</b> (Accelerator Pedal Position Sensor, gaz pedalı konum sensörü) ölçer; ana kontrol ünitesi (ECU/VCU) bu değerden bir tork isteği hesaplar ve CAN ağı üzerinden invertere gönderir.</p>
<h3>Arızaya karşı denetimler</h3>
<p>Zincirin her halkası arıza yapabileceği için her halkanın bir denetimi vardır:</p>
<ul>
<li>En az iki ayrı pedal sensörü bulunur (T 11.8.5). Aralarındaki fark on yüzde puanını aşar ve 100 ms'den uzun sürerse motor gücü kesilir (T 11.8.8, T 11.8.9). Tek sensör olsaydı kopuk bir kablo ile “tam gaz” isteği birbirinden ayırt edilemeyebilirdi.</li>
<li>Pedal bırakıldığında tekerlek torku sıfır veya negatif olmalıdır (T 11.8.12).</li>
<li><b>BSPD</b> (Brake System Plausibility Device, fren sistemi tutarlılık devresi) sert frenleme ile motorlara 5 kW ve üzeri güç aktarımı aynı anda 500 ms'den uzun sürerse çekiş sistemini kapatır (T 11.6.1, T 11.6.2). Yazılımsız, bağımsız bir devredir; ana kontrol ünitesi kilitlense de çalışır.</li>
</ul>
<h3>Aracın çalışma sırası</h3>
<ol>
<li>Alçak gerilim ana şalteri (LVMS) açılır; kontrol üniteleri, sensörler ve göstergeler çalışır.</li>
<li>Çekiş sistemi ana şalteri (TSMS) açılır, sürücü çekiş sistemini kokpitten etkinleştirir (EV 4.11.2). Ön şarj biter, AIR'ler kapanır.</li>
<li>Sürücü mekanik frene basarken ayrı bir işlem yapar, örneğin başlatma butonuna basar (EV 4.11.7). Araç <b>R2D</b> (Ready-to-drive, sürüşe hazır) moduna geçer; motorlar ancak bundan sonra pedala tepki verir.</li>
<li>Araç 1 ile 3 saniye arasında 80–90 dB(A) düzeyinde bir ses çıkarır (EV 4.12.1, EV 4.12.2). Elektrikli araç dururken sessiz olduğu için çevredekiler aracın harekete hazır olduğunu bu sesten anlar.</li>
</ol>`],

["sdc", "Kapatma devresi", "Kapatma devresi (SDC): tek bir açık nokta aracı kapatır", `
<p><b>SDC</b> (Shutdown Circuit) aracın güvenlik omurgasıdır. AIR bobinlerini ve ön şarj devresini besleyen akım, birbirine seri bağlı bir dizi anahtarın içinden geçer (EV 6.1.1, EV 6.1.2). Herhangi biri açılırsa bobinler enerjisiz kalır, AIR'ler açılır ve batarya araçtan ayrılır. Zincir enerjisiz durumda güvenli olacak şekilde kurulduğundan kopan bir kablo da aracı kapatır (EV 6.1.7).</p>
<h3>Zincirdeki elemanlar</h3>
<p>Her eleman ayrı bir tehlikeyi yakalar; hangisi açılırsa açılsın sonuç aynıdır.</p>
{{F21}}
<div class="tw"><table><thead><tr><th>Eleman</th><th>Hangi tehlikeyi yakalar?</th><th>Kural</th></tr></thead><tbody>
<tr><td>LVMS, TSMS</td><td>Aracın elle, dışarıdan kapatılması; bakımda kilitlenmesi</td><td>T 11.3, EV 6.2</td></tr>
<tr><td>BSPD</td><td>Sert fren sırasında motorun çekmeye devam etmesi</td><td>T 11.6</td></tr>
<tr><td>IMD</td><td>Yüksek gerilim ile şasi arasında yalıtımın bozulması</td><td>EV 6.3</td></tr>
<tr><td>AMS</td><td>Hücre geriliminin, sıcaklığının veya akımın sınır dışına çıkması</td><td>EV 5.8</td></tr>
<tr><td>Üç acil durdurma butonu</td><td>İnsanın gördüğü her tehlike; ikisi yanlarda, biri kokpitte</td><td>T 11.4</td></tr>
<tr><td>Atalet anahtarı</td><td>Çarpma</td><td>T 11.5</td></tr>
<tr><td>BOTS</td><td>Fren devresinin sıvı kaybetmesi</td><td>T 6.2</td></tr>
<tr><td>HVD ve konnektör kilitleme hatları</td><td>Yüksek gerilim bağlantısının gerilim altındayken ayrılması</td><td>EV 4.8, EV 4.5.10</td></tr>
<tr><td>AS ve RES röleleri</td><td>Sürücüsüz sürüşte sistemin arızalanması veya uzaktan durdurma</td><td>T 14.3, T 14.4</td></tr>
</tbody></table></div>
<h3>Devre açıldıktan sonra</h3>
<p>SDC açıldıktan sonra çekiş sistemindeki gerilim 5 saniyeden kısa sürede 60 V DC'nin altına inmelidir (EV 6.1.5). Batarya ayrılsa da inverterin kondansatörleri dolu kalır; bu enerjiyi <b>deşarj devresi</b> bir direnç üzerinde ısıya çevirir (EV 4.9). AMS veya IMD zinciri açtıysa sürücü aracı yerinden yeniden çalıştıramaz; hatayı araç başındaki başka biri elle sıfırlamalıdır (EV 6.1.6).</p>
<h3>IMD neden var?</h3>
<p>Çekiş sistemi bilerek şasiye bağlanmaz. Tek bir noktada yalıtım bozulup şasiye temas olursa devre tamamlanmadığı için büyük bir akım geçmez, araç normal görünür. İkinci bir noktada temas olduğunda ise şasi üzerinden kısa devre oluşur ya da araca dokunan kişi devrenin parçası haline gelir. <b>IMD</b> (Insulation Monitoring Device, yalıtım izleme cihazı) çekiş sistemi ile şasi arasındaki direnci sürekli ölçer ve ilk hatada sistemi kapatır. Sınır volt başına en az 500 Ω'dur (EV 6.3.3); 600 V'luk bir araçta bu 300 kΩ eder ve olası kaçak akımı yaklaşık 2 mA ile sınırlar.</p>`],

["tsal", "Araca yaklaşma", "TSAL: araca dokunmadan önce okunacak ışık", `
<p><b>TSAL</b> (Tractive System Active Light, çekiş sistemi aktif ışığı) ana çemberin tepesine yakın durur ve aracın elektriksel durumunu dışarıya gösterir.</p>
<h3>Işıkların anlamı</h3>
<p>Yeşil “güvenli”, kırmızı “gerilim var” demektir; sönük lamba güvenli sayılmaz.</p>
<div class="tw"><table><thead><tr><th>Işık</th><th>Anlamı</th></tr></thead><tbody>
<tr><td>Sürekli yeşil</td><td>Bütün AIR'ler ve ön şarj rölesi açık, araç tarafındaki gerilim 60 V DC veya 50 V AC RMS'yi aşmıyor (EV 4.10.3)</td></tr>
<tr><td>Yanıp sönen kırmızı (2–5 Hz)</td><td>İnverter kondansatörlerinde 60 V DC'nin veya anma geriliminin yarısının (hangisi düşükse) üzerinde gerilim var (EV 4.10.2)</td></tr>
<tr><td>Sönük veya arızalı</td><td>Durum bilinmiyor. Arızalı TSAL'de çekiş sistemi etkin kabul edilir (A 6.10.5)</td></tr>
</tbody></table></div>
<h3>Neden iki ayrı devre?</h3>
<p>Kırmızı ve yeşil ışık birbirinden bağımsız iki devreyle ölçülür (EV 4.10.6). Aralarında karşılaştırma yapan bir mantık bile yasaktır, çünkü ortak bir parça bozulursa iki ışığı birden yanıltabilir. Yazılım da kullanılamaz (EV 4.10.9).</p>
<h3>Elektrikli araç üzerinde çalışma</h3>
<ul>
<li>Araçta yapılacak bütün işler için TSAL yeşil olmalıdır (A 6.9.1). Etkin çekiş sistemi üzerinde yapılan ölçüm ve test işleri dışında HVD çıkarılır (A 6.9.3). <b>HVD</b> (High Voltage Disconnect, yüksek gerilim ayırıcısı), bataryanın en az bir kutbunu aletsiz ve elle ayıran konnektördür (EV 4.8.1).</li>
<li>Aracın elektriksel olarak güvenli olduğunu yalnızca <b>ESO</b> (Electrical System Officer, elektrik sistemi sorumlusu) ilan edebilir (A 4.3.3).</li>
<li>Çekiş sistemi üzerinde çalışırken sıra şöyledir: alanı kapat, TSMS'yi kapat, yeniden açılmasını kilitle, gerilim olmadığını ölç, işareti koy (A 6.10.3). Ölçüm, ana şalterlerin yanındaki <b>TSMP</b> noktalarından yapılır (EV 4.7.1).</li>
</ul>`],

["etkilesim", "Sistemler arası etki", "Sistemler birbirini nasıl etkiler?", `
<p>Araçta tek başına verilebilecek karar azdır. Tasarım jürisinin puanladığı “Genel Araç Konsepti” kategorisi de bu ilişkilerin bir bütün olarak kurulmasıyla ilgilidir.</p>
<div class="tw"><table><thead><tr><th>Karar</th><th>Kazandırdığı</th><th>Diğer sistemlere maliyeti</th></tr></thead><tbody>
<tr><td>Daha büyük batarya</td><td>Dayanıklılıkta daha yüksek ortalama güç, daha düşük hücre akımı ve ısınma</td><td>Kütle artar; hızlanma, fren, viraj ve şasi yükleri kötüleşir. Yan ve arka darbe yapısının içinde yer ister (EV 5.5.1)</td></tr>
<tr><td>Daha büyük kanatlar</td><td>Hızlı virajda ve frende daha çok tutunma</td><td>Sürükleme enerji harcatır. Bastırma kuvveti süspansiyonu sıkıştırır; 30 mm yerden yükseklik ve yay sertliği buna göre seçilir</td></tr>
<tr><td>Rejeneratif frenleme</td><td>Geri kazanılan enerji Verimlilik hesabında 0,9 katsayısıyla sayılır (D 7.9.5)</td><td>Motorun olduğu aksta ek fren torku oluşur; hidrolik fren dengesi bununla birlikte ayarlanır. Batarya şarj akımı sınırı belirleyicidir</td></tr>
<tr><td>Tekerlek içi motorlar</td><td>Her tekerleğe ayrı tork, tork vektörleme</td><td>Yaylandırılmamış kütle artar, tekerleğin yolu izlemesi zorlaşır. Kablo ve süspansiyon boyunca kilitleme hattı gerekir (EV 4.4.3)</td></tr>
<tr><td>Alçak ağırlık merkezi</td><td>Daha az yük transferi, eğim testinde pay</td><td>Batarya ve motorun yeri şasi tabanını, soğutmayı ve servis erişimini belirler</td></tr>
<tr><td>Daha rijit şasi</td><td>Süspansiyon ayarı tasarlandığı gibi çalışır; ön ve arka arasındaki yanal yük dağılımı yaylarla yönetilebilir</td><td>Malzeme ve kütle ister</td></tr>
<tr><td>Yüksek sistem gerilimi</td><td>Aynı güçte daha düşük akım, daha hafif kablo</td><td>Daha çok seri hücre, daha büyük yalıtım mesafeleri (EV 4.3.6) ve daha çok hücre ölçüm kanalı</td></tr>
</tbody></table></div>`],

["sayilar", "Temel sayılar", "Herkesin bilmesi beklenen sayılar", `
<div class="tw"><table><thead><tr><th>Konu</th><th>Değer</th><th>Neden önemli?</th><th>Kural</th></tr></thead><tbody>
<tr class="ara"><th colspan="4">Elektrik</th></tr>
<tr><td>Çekiş sistemi gücü</td><td>en fazla 80 kW</td><td>Batarya kutusunun çıkışında ölçülür, motor milinde değil</td><td>EV 2.2.1</td></tr>
<tr><td>Çekiş sistemi akımı</td><td>en fazla 500 A</td><td>Düşük gerilimli araçta güçten önce bu sınıra ulaşılır</td><td>EV 2.2.2</td></tr>
<tr><td>Çekiş sistemi gerilimi</td><td>en fazla 600 V DC</td><td>Hücre sayısını ve yalıtım mesafelerini belirler</td><td>EV 4.1.1</td></tr>
<tr><td>Alçak gerilim sınırı</td><td>60 V DC / 50 V AC RMS</td><td>LVS bu değeri geçemez; TSAL ve deşarj da bu eşiği kullanır</td><td>T 11.1.2</td></tr>
<tr><td>Akü bölmesi</td><td>120 V DC, 6 MJ, 12 kg</td><td>Bakımda tek seferde açıkta kalan enerjiyi sınırlar</td><td>EV 5.3.4</td></tr>
<tr><td>Hücre sıcaklığı</td><td>en fazla 60 °C veya veri sayfası sınırı</td><td>Hangisi düşükse o geçerlidir</td><td>EV 5.8.4</td></tr>
<tr><td>AMS tepki süresi</td><td>gerilim ve akım 500 ms, sıcaklık 1 s</td><td>Bu süreden uzun ihlalde SDC açılır</td><td>EV 5.8.10</td></tr>
<tr><td>Yalıtım direnci</td><td>en az 500 Ω/V</td><td>600 V'ta 300 kΩ</td><td>EV 6.3.3, IN 4.1.1</td></tr>
<tr><td>Ön şarj</td><td>en az %95</td><td>Kontakları ani akımdan korur</td><td>EV 5.7.1</td></tr>
<tr><td>Deşarj</td><td>5 s içinde 60 V DC'nin altı</td><td>Kapatılan araca güvenle yaklaşmak için</td><td>EV 6.1.5</td></tr>
<tr><td>APPS farkı</td><td>%10 puandan fazla, 100 ms'den uzun</td><td>Motor gücü kesilir</td><td>T 11.8.8, T 11.8.9</td></tr>
<tr><td>BSPD</td><td>sert fren + ≥5 kW, 500 ms'den uzun</td><td>SDC açılır</td><td>T 11.6.1, T 11.6.2</td></tr>
<tr class="ara"><th colspan="4">Şasi, süspansiyon ve fren</th></tr>
<tr><td>Dingil mesafesi</td><td>en az 1525 mm</td><td>Yük transferini ve yerleşimi belirler</td><td>T 2.9.1</td></tr>
<tr><td>İz genişliği oranı</td><td>küçük olan, büyüğün en az %75'i</td><td>Devrilme kararlılığı</td><td>T 2.9.2</td></tr>
<tr><td>Yerden yükseklik</td><td>en az 30 mm, sürücü araçtayken</td><td>Taban ve kanat tasarımının sınırı</td><td>T 2.2.1</td></tr>
<tr><td>Tekerlek hareketi</td><td>en az 50 mm, 25 mm'si basma</td><td>Çalışan bir süspansiyon şartı</td><td>T 2.5.1</td></tr>
<tr><td>Fren pedalı</td><td>2 kN dayanım</td><td>Panik frende kırılmamalı</td><td>T 6.1.10</td></tr>
<tr><td>Darbe sönümleyici</td><td>7350 J, ortalama ≤20 g, tepe ≤40 g</td><td>300 kg araç, 7 m/s</td><td>T 3.19.1</td></tr>
<tr class="ara"><th colspan="4">Muayene ve sürücü</th></tr>
<tr><td>Eğim testi</td><td>60°</td><td>Yaklaşık 1,7 g yanal ivmeye karşılık gelir</td><td>IN 7.1.3</td></tr>
<tr><td>Araçtan çıkış</td><td>5 s'den kısa</td><td>Her sürücü, tam ekipmanla</td><td>T 4.11.1</td></tr>
<tr class="ara"><th colspan="4">Etaplar</th></tr>
<tr><td>Skidpad</td><td>iç çap 15,25 m, yol 3 m</td><td>Yanal tutunmayı ölçer</td><td>D 4.1.2, D 4.1.5</td></tr>
<tr><td>Hızlanma</td><td>75 m düz hat</td><td>Çekiş ve gücü ölçer</td><td>D 5.1.1</td></tr>
<tr><td>Autocross</td><td>1,5 km'den kısa tek tur</td><td>Yol tutuşu ölçer</td><td>D 6.1.2, D 6.2.1</td></tr>
<tr><td>Dayanıklılık</td><td>yaklaşık 22 km, iki sürücü</td><td>Güvenilirliği ve enerji yönetimini ölçer</td><td>D 7.1.3, D 7.2.2</td></tr>
</tbody></table></div>`],

["muayene", "Muayene", "Teknik Muayene: hangi sırayla, neye bakılır?", `
<p>Araç piste çıkmadan önce kurallara uygunluğu bölüm bölüm incelenir. Geçilen bölümlerin etiketleri aracın burnuna yapıştırılır (IN 1.3.1); araç uygunluğunu yitirirse etiket sökülür (IN 1.3.2).</p>
<h3>Muayenenin sırası</h3>
<p>Muayene bölümleri kitapta şu sırayla sayılır (IN 1.1.1). Her bölümde neye bakıldığı, sınır değerler ve nedenleri <a href="#muayene">Teknik muayene</a> sayfasında madde madde duruyor.</p>
<ol>
<li><b>Ön Muayene</b>: kasklar, sürücü ekipmanı, yangın söndürücüler ve jantlara takılı kuru ve ıslak zemin lastikleri (IN 2.1.1).</li>
<li><b>Akü Muayenesi</b> (yalnızca elektrikli araçlar): batarya kutusu, hücre montajı, şarj cihazı, el arabası, yalıtımlı aletler (IN 3).</li>
<li><b>Elektrik Muayenesi</b> (yalnızca elektrikli araçlar): yalıtım direnci ölçülür; IMD, tepki değerinin yarısına karşılık gelen bir hata direnciyle, BSPD ise sahte bir akım sinyaliyle denenir (IN 4.1).</li>
<li><b>Mekanik Muayene</b>: şasi, süspansiyon, fren, kokpit ve bağlantı elemanları (IN 5).</li>
<li><b>Otonom Sistem Muayenesi</b> (IN 6).</li>
<li><b>Eğim Testi</b>: 60°, sızıntı ve tekerlek teması (IN 7).</li>
<li><b>Tartım</b>: sıvılar en yüksek seviyede (IN 8). Sonraki tartımlarda fark ±5 kg'ı aşarsa aşılan her kilogram 20 ceza puanıdır (IN 12.1.7).</li>
<li><b>Gürültü Testi</b> (yalnızca içten yanmalı araçlar): egzoz sesi belirlenen devre kadar 110 dB(C)'yi, rölantide 103 dB(C)'yi aşamaz (CV 3.2.1, CV 3.2.2, IN 10).</li>
<li><b>Yağmur Testi</b> (yalnızca elektrikli araçlar): çekiş sistemi etkinken 120 s su püskürtülür, 120 s daha beklenir; IMD tetiklenmemelidir (IN 9.2.7).</li>
<li><b>Fren Testi</b> (IN 11.1) ve <b>EBS Testi</b> (IN 11.2).</li>
</ol>
<h3>Onay ne zaman düşer?</h3>
<p>Muayeneyi geçmek, aracın bütün kurallara uyduğunun belgesi değildir (IN 1.2.3). Uygunluğu sağlamak takımın sorumluluğudur ve araç etkinlik boyunca uygun kalmalıdır (IN 1.2.6, IN 1.2.10). Mühürler sökülür ya da onarım gerektiren bir hasar oluşursa onay düşer (IN 1.2.12, IN 1.2.13).</p>`],

["juri", "Jüri", "Tasarım jürisi neyi değerlendirir?", `
<p>Mühendislik Tasarımı etabı, aracın tasarımına giren mühendislik sürecini ve emeği puanlar (S 4.1.1). Değerlendirmenin üç kaynağı vardır: önceden teslim edilen teknik belge (TVSD), sorulara verilen cevaplar ve aracın kendisi (S 4.4.1). Hazır alınan bir parça kendi başına puan getirmez; o parçanın neden seçildiği ve nasıl uygulandığı değerlendirilir (S 4.1.2). Takım aracın mühendisliğini yeterince açıklayamazsa puan düşebilir (S 4.4.3).</p>
<h3>Puan kategorileri</h3>
<p>150 puan dokuz kategoriye bölünür. En büyük pay 30 puanla Araç Performansı'nındır; Genel Araç Konsepti ile Çekiş Sistemi / Güç Aktarma 25'er puan taşır.</p>
{{T5}}
<h3 data-oz="Her kategori için okunacak bölümler; eşleştirme bu sitenin yorumudur.">Hangi bilgi hangi kategoride işe yarar?</h3>
<p>Kitap kategorilerin içini ayrıntılandırmaz. Aşağıdaki eşleştirme bu sitenin yorumudur ve her kategoride hangi bilginin işe yaradığını gösterir:</p>
<div class="tw"><table><thead><tr><th>Kategori</th><th>İlgili bilgi</th></tr></thead><tbody>
<tr><td>Genel Araç Konsepti</td><td>Hedefler, etap puanları, <a href="#ortak-etkilesim">sistemler arası ödünleşimler</a></td></tr>
<tr><td>Araç Performansı</td><td><a href="#d-dinamik">Taşıt dinamiği</a>, <a href="#d-aero">aerodinamik</a>, <a href="#d-fren">fren</a>; hedef ile ölçümün karşılaştırılması</td></tr>
<tr><td>Çekiş Sistemi / Güç Aktarma</td><td><a href="#d-batarya">Batarya</a>, <a href="#d-powertrain">motor, inverter, redüktör ve soğutma</a></td></tr>
<tr><td>Mekanik / Yapısal</td><td><a href="#d-sasi">Şasi</a>, yük yolları, malzeme seçimi, eşdeğerlik hesabı</td></tr>
<tr><td>Alçak Gerilim / Elektronik</td><td><a href="#d-elektrik">Kontrol üniteleri, sensörler, kablolama, koruma devreleri</a></td></tr>
<tr><td>Yazılım</td><td><a href="#d-yazilim">Tork kontrolü, haberleşme, arıza tepkileri, veri kaydı</a></td></tr>
<tr><td>Otonom İşlevsellik</td><td><a href="#d-otonom">Algılama, planlama, kontrol ve acil fren</a></td></tr>
<tr><td>Sürücü Arayüzü</td><td>Kokpit yerleşimi, görüş, pedal ve direksiyon kuvvetleri, göstergeler</td></tr>
</tbody></table></div>`],

["saha", "Yarış alanı", "Yarış alanında herkesi ilgilendiren kurallar", `
<p>Bu kurallar departmandan bağımsızdır: yarış alanına giren her takım üyesini bağlar.</p>
<h3>Davranış ve cezalar</h3>
<ul>
<li>Bir görevlinin doğrudan verdiği talimata uymamak 25 ceza puanıdır (A 3.2.1). Cezası ayrıca yazılmamış kural ihlalleri en az 20 puandır (A 3.8.1).</li>
<li>Kuralın amacını çiğnemek, kuralı çiğnemek sayılır (A 3.5.1).</li>
<li>Etkinlik alanında alkol sınırı 0,0 ‰'dir (A 6.5.1).</li>
</ul>
<h3>Aracı hareket ettirmek</h3>
<ul>
<li>Araç, test alanı ve pistler dışında kendi gücüyle hareket edemez. İtme çubuğuyla, yürüme hızında, içinde direksiyon ve frene hâkim bir takım üyesi varken itilir (A 6.6.2, A 6.6.5, A 6.6.6). Kanatlı araçta iki kişi ön kanadın iki yanında yürür (A 6.6.8).</li>
<li>Elektrikli araç çalıştırıldığında veya hareket ettirildiğinde yanında bir ESO bulunur (A 4.3.6). Bu sırada TSMS'nin kolu çıkarılmış ve ESO'da olmalıdır (A 6.6.3).</li>
</ul>
<h3>Dinamik alana girmek</h3>
<ul>
<li>Dinamik alana sürücü dahil dört kişi, yelekle girer (D 1.4.2, D 1.4.3). Dinamik alandaki ve araç başında çalışan herkes parmak ucu kapalı ayakkabı giyer (A 6.4.1).</li>
</ul>
<h3>Pistte ve sonrasında</h3>
<ul>
<li>Yarış sırasında araca kablosuz komut göndermek ya da parametre değiştirmek yasaktır; araçtan tek yönlü telemetri alınabilir (D 2.2.1).</li>
<li>Dayanıklılıktan sonra araç, takımın dokunamadığı kapalı parka alınır ve kurallara uygunluğu yeniden incelenir (IN 12.1.2).</li>
</ul>
<p>Bu bölümün tam metni <a href="#d-ortak">Ortak kurallar</a> sayfasındadır.</p>`]
];
