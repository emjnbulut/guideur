// Department introductions: id -> {k: one-line summary, h: html}
// Rule numbers such as T 6.1.2 become links automatically; {{T3}} / {{F14}} insert a rulebook table / figure.
window.DEPARTMAN = {
ortak: {k: "Yarışmanın düzeni, davranış kuralları, sorumlular, muayenenin genel kuralları, tasarım etabı ve pist kuralları.", h: `
<p>Bu sayfadaki kurallar tek bir departmana ait değildir; takımdaki herkes için geçerlidir. Kısa ve açıklamalı hali <a href="#ortak">Temel bilgiler</a> bölümündedir, burada tam metin bulunur.</p>
<h3 data-oz="Yarışmanın düzeni, katılım şartları, iş güvenliği, muayene ve bayraklar.">Bu bölümde neler var?</h3>
<ul>
<li><b>A 1 – A 4</b>: yarışmanın düzeni, hangi aracın katılabileceği, davranış kuralları, takım ve katılımcı şartları. Elektrik sistemi sorumlusu (ESO) ve otonom sistem sorumlusu (ASR) burada tanımlanır (A 4.3, A 4.4).</li>
<li><b>A 6</b>: etkinlik alanındaki iş güvenliği, yasaklı maddeler ve aracın hareket ettirilmesi.</li>
<li><b>T 2.1</b>: aracın temel tarifi ve tekerleklerin çevresindeki yasak bölgeler. Hem süspansiyon hem gövde hem de kanat tasarımını sınırladığı için ortaktır.</li>
<li><b>IN 1, IN 2, IN 8, IN 12</b>: muayenenin genel kuralları, tartım ve yarış sonrası muayene.</li>
<li><b>S 1, S 4</b>: statik etaplarda araç durumu ve Mühendislik Tasarımı etabı.</li>
<li><b>D 1 – D 3</b>: sürücü sınırları, deneme hakları, bayraklar ve pist koşulları.</li>
</ul>
<h3>Araç seçilebilirliği neden sıkı?</h3>
<p>Yarışma öğrencilerin kendi mühendislik çalışmasını ölçer. Bu yüzden tasarım kararını öğrenciler verir, profesyoneller teknik çizim yapamaz (A 2.1.3). Bir araç, ilk etkinliğinden sonra yalnızca bir yıl kullanılabilir; yeni sayılması için şasisi yeni olmalıdır (A 2.2.1, A 2.2.2). Kuralın sözünü değil amacını çiğneyen tasarım da ihlal sayılır (A 3.5.1); bilerek yapılmış bir ihlal en az 100 ceza puanı getirir (A 3.5.3).</p>`},

sasi: {k: "Boru çerçeve ve monokok, takla çemberleri, darbe yapıları, kokpit, kemerler, yangın duvarı ve bağlantı elemanları.", h: `
<p>Şasi iki işi aynı anda yapar: sürüş sırasında süspansiyon, motor ve batarya yüklerini şekil değiştirmeden taşır; kaza sırasında ise kontrollü biçimde ezilerek veya ezilmeyerek sürücüye yaşam alanı bırakır. İlk iş <b>rijitlik</b>, ikincisi <b>dayanım ve enerji soğurma</b> ister. Aynı parça ikisini birden sağlamak zorunda olduğu için kitabın en uzun bölümü burasıdır.</p>
<h3>Eşdeğerlik nasıl çalışır?</h3>
<p>Kitap önce çelik borulu bir temel yapı tanımlar. Başka malzeme veya kesit kullanan takım, kendi parçasının bu temelden zayıf olmadığını gösterir. Karşılaştırmanın temel büyüklüğü <b>eğilme rijitliğidir</b>: EI, yani malzemenin elastisite modülü (E) ile kesitin alan atalet momentinin (I) çarpımı.</p>
{{T2}}
<p>Örnek: yan darbe yapısındaki bir çelik borunun I değeri en az 8509 mm⁴'tür. E = 200 GPa ile EI ≈ 1700 N·m² eder. Monokok bir yan panel, yerini aldığı üç boruya eşit EI değerini sağlamak zorundadır (T 3.15.4). Karbon laminat çelikten hafif olduğu için bunu iki ince kabuğu petek çekirdekle birbirinden uzaklaştırarak yapar: I, malzemenin eksenden uzaklığının karesiyle artar. Rijitlik tek başına yetmez; kabuğun delinmeye karşı çevresel kesme dayanımı ayrıca test edilir (T 3.6.11).</p>
<h3 data-oz="Önden, yandan ve takla yönünden gelen yükü taşıyan parçalar.">Kaza yükleri</h3>
<ul>
<li><b>Önden</b>: darbe sönümleyici 7350 J'yi soğurur (T 3.19.1). Arkasındaki nüfuz önleyici plaka (AIP) ve ön perde bu yükü şasiye aktarır; doğrudan ön perdeye oturan sönümleyicilerde plakanın 300 kg · 40 g ≈ 120 kN'a dayandığı ayrıca testle gösterilir (T 3.19.3). Pedal ve ana merkez silindiri gibi ezilmeyen parçalar AIP'nin en az 25 mm arkasındadır (T 3.20.1); öne konsalardı sönümleyicinin ezilme yolunu kısaltırlardı.</li>
<li><b>Yandan</b>: üst eleman, şasi içindeki en alçak noktadan 240–320 mm yukarıda durur (T 3.15.1). Bu yükseklik başka bir aracın burnunun gelebileceği bölgeyi karşılar.</li>
<li><b>Takla</b>: çember payandaları yükü birincil yapıya üçgenlerle iletir. Ana çember tek parça, kesilmemiş çelik boru olmak zorundadır (T 3.9.1).</li>
</ul>
<h3>Sürücü yerleşimi</h3>
<p>Kokpit, <b>Percy</b> denilen ve erkeklerin %95'inden daha iri bir vücudu temsil eden iki boyutlu figüre göre kurulur (T 4.3.2). Kemer bağlantıları yük taşır: omuz ve bel kemeri bağlantıları 13 kN, kasık kemeri bağlantıları 6,5 kN için kanıtlanır (T 4.5.3). Bel kemerinin açısı da sınırlıdır. Kemer çok yatık durursa çarpmada kalça kemiğinden karna doğru kayar; bu yüzden dik oturuşta 45°–65°, yatık oturuşta 60°–80° istenir (T 5.4.4, T 5.4.5).</p>
<h3>Bağlantı elemanları (T 10)</h3>
<p>Kritik cıvatalar en az M4 ve 8.8 kalite olur (T 10.1.2). Titreşim cıvatanın ön gerilmesini zamanla düşürebildiği için yalnızca sıkma torkuna ya da yapıştırıcıya güvenilmez; emniyet teli, kopilya veya kilitli somun gibi dönmeyi şekliyle engelleyen bir yöntem gerekir (T 10.2.2). Bu kural direksiyon, fren, süspansiyon ve batarya montajı için de geçerlidir.</p>`},

dinamik: {k: "Süspansiyon, tekerlek, lastik, direksiyon, dingil mesafesi, devrilme kararlılığı ve eğim testi.", h: `
<p>Taşıt dinamiği, lastiklerin üretebildiği kuvveti araçtan en yüksek düzeyde almaya çalışır. Kitap bu alanda az kural koyar; tasarımın serbestliği büyüktür, bu yüzden jüri burada seçimlerin gerekçesine bakar.</p>
<h3>Lastik kuvveti nasıl oluşur?</h3>
<p>Lastik virajda, baktığı yön ile gittiği yön arasında birkaç derecelik fark oluşunca yanal kuvvet üretir. Bu farka <b>kayma açısı</b> denir. Kuvvet açıyla birlikte artar, bir tepe değere ulaşır, sonra düşer. Hızlanma ve frende aynı rolü <b>kayma oranı</b> oynar: tekerleğin çevre hızı ile aracın hızı arasındaki fark. Lastik aynı anda hem fren hem viraj kuvveti üretiyorsa ikisi ortak bir sınırı paylaşır; biri büyürse diğeri küçülür.</p>
<h3>Denge</h3>
<p>Ön lastikler sınırına önce ulaşırsa araç direksiyondan az döner (önden kayma), arka lastikler önce ulaşırsa arka savrulur (arkadan kayma). Virajda yanal yük transferinin toplamını kütle, ağırlık merkezi yüksekliği ve iz genişliği belirler; ön ve arka aks arasındaki paylaşımını ise yay ve viraj denge çubuğu sertlikleri ile süspansiyon geometrisi belirler. Hangi aksta daha çok transfer olursa o aks tutunma kaybeder; aracın dengesi böyle ayarlanır. Bu ayarın çalışması için şasinin burulmaya yeterince rijit olması gerekir, yoksa şasi ayrı bir yay gibi davranır.</p>
<h3>Skidpad'de ne ölçülür?</h3>
<p>İç çap 15,25 m ve yol 3 m olduğundan, yolun ortasından geçen araç yaklaşık 9,1 m yarıçaplı bir daire çizer (D 4.1.2). Yanal ivme a = 4π² · r / t²'dir. 5,0 saniyelik bir tur yaklaşık 14,4 m/s², yani 1,5 g demektir. Etap motor gücünü neredeyse hiç kullanmaz; lastik, denge ve düşük hız aerodinamiğini ölçer.</p>
<h3>Kurallar neyi sınırlar?</h3>
<ul>
<li>Lastikler ısıtılamaz ve üzerlerine tutunma artırıcı sürülemez (T 2.7.3, T 2.7.4). Lastik çalışma sıcaklığına yalnızca sürüşle gelir; bu, kamber, basınç ve hamur seçimini etkiler.</li>
<li>Tek somunlu tekerlek bağlantısında gevşemeyi önleyen ayrı bir düzenek gerekir (T 2.6.1).</li>
<li>Jant ile dönmeyen parçalar arasında en az 5 mm kalmalıdır (T 2.6.4). Kaliper ve salıncak yerleşimini bu boşluk belirler.</li>
<li>Direksiyon dayamaları kremayerde olmalıdır (T 2.8.3); dayama rotlarda olsaydı sürücünün kuvveti tekerlek bağlantılarını zorlardı.</li>
<li>Arka tekerlek yönlendirmesi elektrikle yapılabilir, ama mekanik dayamalarla en fazla 6° (T 2.8.11).</li>
</ul>`},

fren: {k: "Hidrolik fren, BOTS, fren lambası, basınçlı gaz ve yüksek basınçlı hidrolik sistemler, fren testi.", h: `
<p>Fren sisteminin iki şartı vardır: dört tekerleği de kilitleyebilecek kuvveti üretmek ve tek bir arızada tamamen kaybolmamak. İlki fren testinde görülür (IN 11.1.1), ikincisi iki bağımsız devreyle sağlanır (T 6.1.2).</p>
<h3 data-oz="Pedal kuvvetinden fren torkuna iki denklem ve ön-arka dağılımı.">Pedaldan tekerleğe hesap zinciri</h3>
<div class="frm">p = F_pedal · i / (2 · A_silindir)</div>
<div class="frm">M_fren = 2 · μ · p · A_piston · r_etkin</div>
<p>i pedal oranı, A_silindir bir ana merkez silindirinin alanı, μ balata sürtünme katsayısı, A_piston kaliperin bir yanındaki piston alanı, r_etkin balatanın diske bastığı ortalama yarıçaptır. İlk denklemdeki 2, kuvvetin iki silindire eşit bölünmesinden; ikincideki 2, diskin iki yüzünden gelir. Tekerleği kilitlemek için fren torku, lastiğin yere uygulayabildiği en büyük kuvvet ile tekerlek yarıçapının çarpımını aşmalıdır.</p>
<p>Kuvvet iki silindir arasında bir <b>denge çubuğuyla</b> bölünür. Frende yük öne geçtiği için ön devre daha çok basınç ister. Oran, ön tekerlekler arkadan biraz önce kilitlenecek şekilde ayarlanır; arka tekerlekler önce kilitlenirse araç savrulur.</p>
<h3>Arıza düşüncesi</h3>
<ul>
<li>Devrelerden biri boşalırsa pedal daha çok yol alır ve BOTS'a çarpar. BOTS mekaniktir, sürücü sıfırlayamaz (T 6.2.2, T 6.2.3). Aksi halde sürücü arızalı frenle devam edebilirdi.</li>
<li>Pedal 2 kN'a dayanmalıdır (T 6.1.10). 4:1 pedal oranında bu, silindir tarafında 8 kN demektir; pedal kutusunun şasiye bağlantısı da bu yükü taşır.</li>
<li>Fren sistemi, aktarma organı arızasına, hareketli parçalara temasa ve küçük çarpışmalara karşı korunur (T 6.1.8); zırhsız plastik hortum yasaktır (T 6.1.7).</li>
<li>Fren lambası, hidrolik ya da elektrikli fren çalıştığında ve yalnızca o zaman yanar (T 6.3.1). Arkadan gelen sürücü rejeneratif yavaşlamayı da görmelidir.</li>
</ul>
<h3>Rejeneratif frenle birlikte</h3>
<p>Motorun oluşturduğu fren torku yalnızca tahrikli aksta etkilidir ve düşük hızda, batarya doluyken veya hücre sıcakken azalır. Hidrolik denge bu değişime göre seçilir. Hidrolik sistem, motor hiç yardım etmediğinde de tek başına yeterli olmak zorundadır.</p>
<h3>Basınçlı sistemler (T 9)</h3>
<p>Otonom fren veya pnömatik vites için kullanılan gaz tüpleri bu bölümdedir. Çalışma basıncı 10 bar ile sınırlıdır; daha yüksek basınçlı tüpte regülatör doğrudan tüpün üzerinde olmalıdır (T 9.3.2). Böylece yüksek basınç taşıyan uzun bir hat oluşmaz. Tüpün ekseni sürücüyü göstermemelidir (T 9.3.6), çünkü valf koparsa tüp ekseni boyunca fırlar.</p>`},

aero: {k: "Kanatların boyut kutuları, dayanımı, kenar yarıçapları, gövde kaplaması ve yerden yükseklik.", h: `
<p>Aerodinamik ekibi iki sonuç üretir: bastırma kuvveti ve sürükleme. Tasarımın hedefi en yüksek bastırma değil, etap puanlarını en çok artıran birleşimdir. Skidpad ve Autocross bastırmadan yararlanır; Hızlanma ve Verimlilik sürüklemeden zarar görür.</p>
<h3>Bastırma nereden gelir?</h3>
<p>Ters çevrilmiş bir kanat profilinin alt yüzünde hava hızlanır ve basınç düşer; üst ve alt yüz arasındaki basınç farkı aracı yere iter. Kanat yere yaklaştıkça altındaki akış daha da hızlanır, bastırma büyür; fazla yaklaşınca sınır tabakalar kanalı doldurur ve kuvvet düşer. Bu yüzden ön kanat ve taban, yerden yüksekliğe çok duyarlıdır. Araç frende öne yattığında ön kanat alçalır ve denge değişir; aerodinamik ile süspansiyon ayarı birlikte yapılır.</p>
<p>Taban (difüzör) bastırmayı düşük sürüklemeyle üretebilir. Kitap yere değen etekleri yasaklar (T 2.2.2); etek, tabanın altına yandan hava girmesini engelleyip kuvveti çok artırırdı, ama bir tümsekte yerden ayrıldığında kuvvet aniden kaybolurdu.</p>
<h3 data-oz="Ön, orta ve arka bölgede izin verilen en büyük yükseklik ve taşma.">Boyut kutuları</h3>
{{F15}}
<ul>
<li>Ön tekerleklerin önünde: yerden en fazla 350 mm yükseklik, lastikten en fazla 700 mm ileri (T 8.2.1, T 8.2.3).</li>
<li>En arkada: yerden en fazla 1100 mm yükseklik, arka lastikten en fazla 250 mm geri (T 8.2.1, T 8.2.3).</li>
<li>Arada kalan bölgede: lastiklerin üst noktalarından daha alçak (T 8.2.1).</li>
<li>Sınırlar her süspansiyon ayarında, sürücü varken ve yokken sağlanır (T 8.2.4). Sürücü binince araç alçaldığı için iki durum da ölçülür.</li>
</ul>
<h3>Dayanım</h3>
<p>Her parça 225 cm²'ye yayılmış 200 N altında 10 mm'den, herhangi bir noktasına uygulanan 50 N altında 25 mm'den fazla esnememelidir (T 8.3.1, T 8.3.2). Esneyen kanat hızla açısını değiştirir; hem ölçülen boyut hem de hesaplanan kuvvet geçerliliğini yitirir. Kanat bağlantıları bastırmayı şasiye ya da doğrudan tekerlek göbeğine aktarır; hangisinin seçildiği süspansiyonun çalışma aralığını etkiler.</p>
<p>Öne bakan kenarlar en az 3 mm, diğerleri 1 mm yarıçaplı olur (T 2.4.1). Kural yayaları korur; ince karbon kenar keskin bir bıçak gibi keser.</p>`},

powertrain: {k: "Elektrik motoru, güç ve akım sınırı, tahrik, soğutma, sızdırmazlık ve dönen parçaların korumaları.", h: `
<p>Powertrain, bataryadan çıkan elektrik gücünü lastiğin yere uyguladığı kuvvete çevirir. Zincir inverter, motor, redüktör, diferansiyel ve akslardan oluşur. Elektrikli araçta zorunlu bir vites kutusu yoktur, çünkü motor sıfır devirden itibaren yüksek tork verebilir.</p>
<h3>Motorun iki bölgesi</h3>
<p>Düşük devirde inverter akımı sınırlar ve motor sabit en yüksek torkunu verir. Devir yükseldikçe motorun ürettiği ters gerilim bataryanın gerilimine yaklaşır; bundan sonra tork düşer, güç yaklaşık sabit kalır. Mekanik güç torkla açısal hızın çarpımıdır:</p>
<div class="frm">P = M · ω &nbsp;&nbsp;&nbsp; F_tekerlek = P / v</div>
<p>80 kW'ın tekerlekte verebildiği kuvvet 50 km/h'de 5760 N, 100 km/h'de 2880 N'dur (kayıplar hariç). Düşük hızda sınır lastiktir, yüksek hızda güçtür. Örneğin toplam 300 kg'lık, sürtünme katsayısı 1,5 olan dört çeker bir araçta lastikler en çok yaklaşık 4400 N taşır; güç sınırı ancak 65 km/h dolayında devreye girer. Redüksiyon oranı bu iki sınırın arasına göre seçilir: oran büyürse kalkışta tork artar, son hız düşer.</p>
<h3>80 kW sınırı nasıl uygulanır?</h3>
<p>Güç, batarya kutusunun çıkışında ölçülür (EV 2.2.1). İnverter ve motordaki kayıplar bu 80 kW'ın içindedir; toplam verim %90 ise mile 72 kW ulaşır. Yazılım, sınırı hareketli ortalamayla değil anlık tahminle ve bir payla yönetir, çünkü ihlal bütün denemeyi siler (D 10.4.2). Rejenerasyonda güç sınırı yoktur (EV 2.2.3), ama tekerleklerin geri dönmesi yasaktır (EV 2.2.4).</p>
<h3>Soğutma</h3>
<p>Kayıp güç ısıya dönüşür: 80 kW girişte %90 verim 8 kW ısı demektir. Bu ısı radyatörden havaya verilir; radyatör gövdenin yanında yer ister ve sürükleme oluşturur. Soğutma sıvısı olarak yalnızca sade su, hava ya da yağ kullanılabilir (T 7.2.2). Antifriz pistte lastiklerin altında kaygan bir film bırakır. Havalandırma çıkışlarında toplama kabı zorunludur (T 7.2.5, T 7.2.6).</p>
<h3>Dönen parçalar</h3>
<p>Zincir, dişli ve kayış gibi açıkta dönen parçaların çevresinde 2 mm çelik ya da 3 mm alüminyum <b>dağılma kalkanı</b> bulunur (T 7.3.2). Yüksek devirde kopan bir zincirin enerjisi, yakındaki fren hattını veya batarya kutusunu delebilecek büyüklüktedir. Motor gövdesinin de en az 2 mm alüminyum eşdeğeri olması bu yüzden istenir (T 7.3.4).</p>`},

elektrik: {k: "Alçak gerilim, sensörler, BSPD, ana şalterler, yüksek gerilim yalıtımı, kapatma devresi, IMD, TSAL ve elektrik muayenesi.", h: `
<p>Elektrik departmanı aracın iki ayrı elektrik dünyasını kurar. <b>Alçak gerilim sistemi</b> (LVS, en fazla 60 V DC) ölçer, karar verir ve gösterir. <b>Çekiş sistemi</b> (TS, en fazla 600 V DC) gücü taşır. İkisi galvanik olarak ayrıdır (EV 1.2.1); aralarında bilgi, optik ya da manyetik bağlantıyla geçer.</p>
<h3>Alçak gerilimde güvenilirlik: SCS</h3>
<p><b>SCS</b> (System Critical Signal, sistem kritik sinyali), kapatma devresini, tekerlek torkunu veya güvenlik göstergelerini etkileyen her sinyaldir (T 11.9.1). Bu sinyallerde tek bir arıza, sistemi güvenli duruma geçirmelidir (T 11.9.2). Tasarıma etkisi şöyledir:</p>
<ul>
<li>Analog sensör 0–5 V yerine örneğin 0,5–4,5 V aralığında çalıştırılır. Şasiye kısa devre 0 V, beslemeye kısa devre 5 V okutur; ikisi de geçerli aralığın dışında kaldığı için arıza ayırt edilir.</li>
<li>Kopuk kablonun belirsiz bir değer okutmaması için girişe bir çekme direnci konur; hat koptuğunda gerilim bilinen bir uca gider.</li>
<li>Bozulan ya da kaybolan CAN mesajını yazılım yakalar; yöntemi <a href="#d-yazilim">Yazılım ve kontrol</a> bölümündedir.</li>
</ul>
<p>İki pedal sensörünün farklı ve kesişmeyen karakteristikte olması da aynı düşünceden gelir (T 11.8.6). Aynı eğriye sahip iki sensörün hatları birbirine değseydi ikisi de aynı değeri gösterir, arıza fark edilmezdi.</p>
<h3>Yüksek gerilimde yalıtım</h3>
<p>İki iletken arasındaki mesafe iki yoldan ölçülür. <b>Hava aralığı</b> (clearance), gerilimin havadan atlamasını önler. <b>Yüzeysel kaçak yolu</b> (creepage), yalıtkanın yüzeyi boyunca en kısa yoldur; toz ve nem bu yolda zamanla iletken bir iz bırakabildiği için havadakinden uzun tutulur.</p>
{{T3}}
<p>Çekiş sistemi kabloları turuncudur ve ayrı bir turuncu koruma borusundan ya da turuncu ekranlı kablodan geçer (EV 4.5.8). Alçak gerilimde turuncu kablo kullanılamaz (T 11.1.6), böylece renk tek anlama gelir. Bir çekiş sistemi parçasına 100 mm'den yakın iletken parçalar şasiye bağlıdır (EV 3.1.4): kablo yalıtımı bozulup parçaya değerse gerilim o parçada kalmaz, IMD hatayı görür.</p>
<h3>Kapatma ve boşaltma</h3>
<p>AIR'ler açıldıktan sonra inverter kondansatörleri dolu kalır. Deşarj direnci R ve kondansatör C için gerilim U = U₀ · e^(−t/RC) ile düşer. 600 V'tan 60 V'a inmek RC'nin 2,3 katı kadar sürer. C = 500 µF için 5 saniye şartı (EV 6.1.5) R'nin yaklaşık 4,3 kΩ'dan küçük olmasını gerektirir; ilk anda dirençte yaklaşık 83 W ısı oluşur. Devre, batarya gerilimi bağlı kalsa bile sürekli dayanacak güçte seçilir (EV 4.9.1).</p>
<p>TSMP ölçüm noktalarındaki seri dirençler, iki uç birbirine değse bile akımı sınırlar. 600 V'ta iki adet 15 kΩ ile akım 20 mA'dir (EV 4.7.6).</p>
<h3>Yazılımsız devreler</h3>
<p>BSPD, TSAL, IMD'nin kapatma yolu ve SDC'nin kilitleme mantığı programlanabilir olamaz (T 11.6.1, EV 4.10.9, EV 6.3.7, EV 6.1.6). Yazılım hatası bütün yazılımlı korumaları aynı anda etkisiz bırakabilir; bağımsız donanım bu ortak nedeni ortadan kaldırır. BSPD ayrıca kendi sensörlerini doğrudan okur ve doğrudan LVMS'den beslenir (T 11.6.3, T 11.6.4).</p>`},

yazilim: {k: "Pedaldan tork isteğine, sürüşe hazır (R2D) durumu, sinyal denetimleri, CAN haberleşmesi, güç sınırı ve telemetri.", h: `
<p>Yazılım ekibi, ana kontrol ünitesinde (ECU ya da VCU) çalışan programı yazar. Program aynı döngüyü saniyede yüz kez ya da daha sık çalıştırır: sensörleri okur, değerlerin geçerli olduğunu denetler, aracın hangi durumda olduğuna karar verir ve invertere tork isteği gönderir. Kartlar, kablolar ve sensörler <a href="#d-elektrik">Elektrik ve elektronik</a> bölümünde, sürücüsüz sürüş <a href="#d-otonom">Otonom sistem</a> bölümündedir.</p>
<h3 data-oz="Araç hangi durumdayken tork istenebilir, durumlar arasında nasıl geçilir?">Durum makinesi</h3>
<p>Araç her an tek bir durumdadır ve program yalnızca önceden tanımlanmış geçişlere izin verir. Bu yapıya <b>durum makinesi</b> denir. Tork isteği yalnızca bir durumda üretilir; ötekilerde pedal ne gösterirse göstersin istek sıfırdır.</p>
<div class="tw"><table><thead><tr><th>Durum</th><th>Nasıl girilir?</th><th>Motor torku</th></tr></thead><tbody>
<tr><td>Alçak gerilim açık</td><td>Alçak gerilim ana şalteri (LVMS) açılır</td><td>Yok</td></tr>
<tr><td>Çekiş sistemi etkin</td><td>Sürücü kokpitten etkinleştirir (EV 4.11.2); ön şarj %95'e ulaşınca ikinci izolasyon rölesi kapanır (EV 5.7.1)</td><td>Yok</td></tr>
<tr><td>Sürüşe hazır (R2D)</td><td>Mekanik frene basılırken ayrı bir işlem yapılır, örneğin başlatma butonuna basılır (EV 4.11.7)</td><td>Pedala göre</td></tr>
<tr><td>Kapatma devresi (SDC) açık</td><td>Devredeki herhangi bir eleman onu keser; R2D'den derhal çıkılır (EV 4.11.8)</td><td>Yok</td></tr>
</tbody></table></div>
<p>Kapatma devresi yeniden kapandığında çekiş sistemi kendiliğinden etkinleşemez, ek bir işlem gerekir (EV 4.11.4). Aksi halde sürücünün ayağı gazdayken devre geri gelirse araç beklenmedik anda kalkardı. R2D'ye geçişte 1 ile 3 saniye arasında bir ses çalınır (EV 4.12.1).</p>
<h3 data-oz="Her döngüde sırayla yapılan dört iş.">Pedaldan tork isteğine</h3>
<ol>
<li><b>Aralık denetimi.</b> Sensörün gerilimi çalışma aralığının dışındaysa, örneğin 0,5–4,5 V arasında çalışan bir sensör 0 V gösteriyorsa, değer kullanılmaz: hat kopmuş ya da kısa devre olmuştur (T 11.9.2).</li>
<li><b>Karşılaştırma.</b> İki gaz pedalı sensörü (APPS) arasındaki fark on yüzde puanını aşar ve bu 100 ms'den uzun sürerse motorlara giden güç kesilir (T 11.8.8, T 11.8.9). Döngü 10 ms'de bir çalışıyorsa 100 ms on adım eder. Program farkın kaç adımdır sürdüğünü sayar, fark kapanınca sayacı sıfırlar.</li>
<li><b>Pedal haritası.</b> Pedalın yüzdesi tork isteğine çevrilir. Pedal tamamen bırakıldığında tekerlek torku sıfır ya da negatif olmalıdır (T 11.8.12). Sensör gürültüsü küçük bir tork üretmesin diye haritanın başında birkaç yüzdelik bir ölü bölge bırakılır. Negatif istek, motorla enerji geri kazanarak yavaşlamaktır.</li>
<li><b>Sınırlar.</b> Güç, akım ve sıcaklık sınırlarının her biri için izin verilen en büyük tork hesaplanır; en küçüğü uygulanır.</li>
</ol>
<h3 data-oz="Sınırın motor torkuna çevrilmesi ve ölçümle düzeltilmesi.">80 kW sınırı yazılımda</h3>
<p>Kural gücü batarya kutusunun çıkışında sınırlar (EV 2.2.1), yazılım ise tork ister. İkisini motorun açısal hızı bağlar:</p>
<div class="frm">M_sınır = P_sınır · η / ω</div>
<p>η inverter ile motorun toplam verimi, ω motorun açısal hızıdır. 1000 rad/s'de (yaklaşık 9550 d/dk) ve %90 verimde 80 kW, motor milinde 72 N·m eder. Verim devirle, yükle ve sıcaklıkla değiştiği için bu hesap tek başına yetmez. Program, ölçülen batarya gerilimi ile akımının çarpımını sınırla karşılaştırır ve isteği buna göre düzeltir. Hedef 80 kW'ın biraz altına konur, çünkü ölçüm ile inverterin tepkisi arasında gecikme vardır ve ihlal, o etaptaki en hızlı geçerli denemeyi siler (D 10.4.2).</p>
<h3 data-oz="Tekerleğin kaymasını sınırlamak ve sağ-sol tork farkıyla aracı döndürmek.">Çekiş kontrolü ve tork dağıtımı</h3>
<p><b>Çekiş kontrolü</b>, tahrikli tekerleğin kayma oranını sınırlar. Bu oran, tekerleğin çevre hızı ile araç hızı arasındaki farkın araç hızına bölümüdür. Lastik en büyük kuvveti belirli bir oranda verir, kuru zeminde çoğunlukla %10 ile %15 arasında; oran bunu aşınca denetleyici o tekerleğin torkunu azaltır. Zor olan, aracın gerçek hızını bilmektir. Dört tekerlek de tahrikliyse hepsi aynı anda kayabilir. Bu yüzden hız, tekerlek hızları ile ivmeölçer birleştirilerek kestirilir.</p>
<p><b>Tork dağıtımı</b> (torque vectoring), sağ ve sol tekerleğe farklı tork vererek aracı döndüren bir moment oluşturur:</p>
<div class="frm">M_z = (F_sağ − F_sol) · iz / 2</div>
<p>1,2 m iz genişliğinde 500 N'luk fark 300 N·m eder. Program, direksiyon açısı ve hızdan beklenen dönme hızını hesaplar, jiroskobun ölçtüğüyle karşılaştırır ve aradaki farkı kapatacak momenti ister. Bunun için sağ ve sol tekerleğin ayrı motoru olmalıdır; tek motorlu araçta torku diferansiyel böler.</p>
<h3 data-oz="Mesaj önceliği, hattın doluluğu ve kaybolan mesajın yakalanması.">CAN haberleşmesi</h3>
<p><b>CAN</b> (Controller Area Network), kartların iki telli tek bir hatta mesaj yayımlamasını sağlar. Mesajın numarası alıcıyı değil içeriği belirtir; bir mesajı ona ihtiyaç duyan her kart okur. İki kart aynı anda göndermeye başlarsa numarası küçük olan mesaj kesilmeden devam eder, öteki hattın boşalmasını bekler. Bu nedenle tork isteği ve arıza mesajlarına küçük numara verilir.</p>
<p>Hattın doluluğu önceden hesaplanır. 8 bayt veri taşıyan standart bir mesaj, eklenen denetim bitleriyle en çok 135 bit tutar ve 500 kbit/s hızda 0,27 ms sürer. Her 10 ms'de 20 mesaj gönderiliyorsa hat zamanın %54'ünde doludur. Doluluk arttıkça büyük numaralı mesajlar daha uzun bekler.</p>
<p>Torku ya da kapatma devresini etkileyen her sinyal <b>SCS</b>'dir (System Critical Signal, sistem kritik sinyali, T 11.9.1). Bu mesajlarda iki arıza yakalanmalıdır (T 11.9.2): verinin bozulması, mesaja eklenen bir sağlama toplamıyla (checksum); mesajın kaybolması ya da gecikmesi, zaman aşımıyla. Mesaja her gönderimde bir artan bir sayaç eklenirse aynı eski değeri tekrarlayan bir kart da fark edilir.</p>
<p>Zaman aşımını takım seçer, üst sınır 500 ms'dir (T 11.9.4). Tork isteği için bu uzundur: 100 km/h'de araç 500 ms'de 14 m yol alır. 10 ms'de bir gelen mesajda 50 ms'lik sınır, art arda birkaç kayba izin verir ve arızayı 1,4 m içinde yakalar.</p>
<h3 data-oz="İşlerin periyodu, önceliği ve programın takılmasına karşı koruma.">Zamanında çalışmak</h3>
<p>Kontrol döngüsünde geç gelen doğru sonuç da hatadır. Bu yüzden program ayrı işlere bölünür, her işe bir periyot ve öncelik verilir. İşlemci aynı anda iki işe ihtiyaç duyarsa önceliği yüksek olanı çalıştırır. Örnek bir bölüşüm:</p>
<div class="tw"><table><thead><tr><th>İş</th><th>Periyot</th><th>Öncelik</th><th>Neden?</th></tr></thead><tbody>
<tr><td>Pedal denetimi ve tork isteği</td><td>5–10 ms</td><td>Yüksek</td><td>Gecikme doğrudan sürüşe ve güvenliğe yansır</td></tr>
<tr><td>Gösterge ve telemetri</td><td>50–100 ms</td><td>Orta</td><td>İnsan daha hızlı değişen sayıyı okuyamaz</td></tr>
<tr><td>Fan ve pompa</td><td>100–500 ms</td><td>Düşük</td><td>Sıcaklık saniyeler içinde değişir</td></tr>
</tbody></table></div>
<p>Programın takılmasına karşı işlemcideki <b>watchdog</b> (gözetim sayacı) kullanılır. Döngü her turda bu sayacı sıfırlar; sıfırlanmayan sayaç dolunca işlemciyi yeniden başlatır. Yeniden başlayan kart ilk durumdan açılır ve tork istemez.</p>
<h3 data-oz="BSPD, TSAL, IMD ve SDC kilidi programlanabilir olamaz; yazılım nerede sorumlu?">Yazılımın sınırı</h3>
<p>Fren tutarlılık devresi (BSPD), çekiş sistemi ışığı (TSAL), yalıtım izleme cihazının (IMD) kapatma yolu ve SDC'nin kilitleme mantığı programlanabilir olamaz (T 11.6.1, EV 4.10.9, EV 6.3.7, EV 6.1.6). Böylece ana kontrol ünitesindeki bir hata bu korumaları etkilemez.</p>
<p>Yazılımın kendi sorumluluğu, okuduğu kritik sinyallerde arızayı güvenli duruma çevirmektir. Elektrikli araçta bu, sinyallerin çoğu için kapatma devresini açmak demektir (T 11.9.5). Pedal sensörü tutarsızlığında kural daha azını ister: çekiş sistemini kapatmak gerekmez, motor kontrolcüsünün gücü kesmesi yeterlidir (T 11.8.8).</p>
<h3 data-oz="Ne kadar veri birikir, araca kablosuz ne gönderilebilir?">Veri kaydı ve telemetri</h3>
<p>Kayıt araçta tutulur, telemetri onun kablosuz kopyasını gönderir; bağlantı kopunca veri kaybolmaz. 100 kanal saniyede 100 kez ve 2 baytla kaydedilirse saniyede 20 kB birikir. Ortalama 50 km/h ile sürülen 22 km'de bu yaklaşık 32 MB eder.</p>
<p>Start ile bitiş çizgisi arasında araca kablosuz komut ya da ayar gönderilemez; yalnızca araçtan dışarı tek yönlü veri akışına izin vardır (D 2.2.1). Güç sınırı ve pedal haritası bu nedenle start öncesinde ya da kokpitteki bir düğmeyle seçilir. Takımın kaydı, görevlilerin takıp çekiş sisteminin gerilim ve akımını ölçtüğü resmî veri kaydediciden ayrıdır (EV 4.6.1).</p>
<h3 data-oz="Arıza tepkileri araç piste çıkmadan nasıl denenir?">Sınama</h3>
<p>Arıza tepkileri önce masada denenir: kartın girişlerine sensör yerine ayarlı gerilim verilir, hat koparılır, mesaj kesilir ve çıkışa bakılır. <b>HIL</b> (hardware-in-the-loop, donanımla döngüde sınama) düzeninde gerçek kart, aracın geri kalanını hesaplayan bir bilgisayara bağlanır; böylece pistte denenmesi tehlikeli arızalar da görülür. Teknik muayenede her APPS sinyal kablosu ayrı ayrı sökülebilmelidir (T 11.8.11). Yazılımın her yeni sürümünde aynı denemeler tekrarlanır, sürüm numarası da kayda yazılır; böylece bir sürüş verisinin hangi programa ait olduğu bilinir.</p>`},

batarya: {k: "Hücreler, akü kutusu (TSAC), AIR, ön şarj, AMS, bakım fişleri, şarj cihazı, el arabası ve akü muayenesi.", h: `
<p>Batarya departmanı üç şeyi birlikte tasarlar: elektriksel düzen (kaç seri, kaç paralel hücre), mekanik kutu ve hücreleri izleyen elektronik. Lityum hücreler sınırlarının dışına çıkınca kendi ısısını üreten bir tepkimeye girebilir (termal kaçak). Bir hücredeki kaçak komşusunu ısıtarak yayılır. Bölümün büyük kısmı bunu önlemek, olursa da sürücüden uzak tutmak içindir.</p>
<h3>Paket nasıl boyutlandırılır?</h3>
<p>Seri hücre sayısı gerilimi belirler. 4,2 V'luk hücreyle 600 V sınırına 142 seri hücreyle ulaşılır (596,4 V). Bir akü bölmesi 120 V DC'yi aşamadığından (EV 5.3.4) bölme başına en fazla 28 seri hücre olur ve bu paket en az 6 bölme ister. Paralel hücre sayısı, akımı ve enerjiyi belirler. 80 kW'lık çekişte 600 V'ta toplam 133 A akar; üç paralel kolda hücre başına yaklaşık 44 A düşer.</p>
<p>Enerji ihtiyacı Dayanıklılıktan çıkar: 22 km'lik sürüşün toplam tüketimi, geri kazanılan enerji ve kullanılmayan pay toplanır. Fazla hücre kütle demektir ve her etapta süreye yansır. Kitapta hücre enerjisi, en yüksek hücre gerilimi ile nominal kapasitenin çarpımıyla hesaplanır (EV 5.1.2); bu, veri sayfasındaki nominal enerjiden biraz büyük çıkar.</p>
<h3>Hücre neden ısınır?</h3>
<p>Her hücrenin iç direnci vardır; ısı I² · R kadardır. Akım iki katına çıkarsa ısı dört katına çıkar. Sınır 60 °C'dir (EV 5.8.4). AMS lityum hücrelerde hücrelerin en az %30'unun sıcaklığını ölçer (EV 5.8.3) ve sensör eksi kutba yakın yerleştirilir (EV 5.8.5, EV 5.8.7).</p>
<h3>AMS ne yapar?</h3>
<p><b>AMS</b> (Accumulator Management System, akü yönetim sistemi) bütün hücre gerilimlerini tek tek ölçer. Seri bağlı hücrelerden aynı akım geçer, ama kapasiteleri tam eşit değildir; toplam gerilim normal görünürken en zayıf hücre sınırın altına inebilir. Kritik bir gerilim veya akım 500 ms'den, sıcaklık 1 saniyeden uzun sürerse AMS kapatma devresini açar (EV 5.8.10). Ölçüm kablosunun kopması da arıza sayılır (EV 5.8.13).</p>
<h3>Kutu</h3>
<ul>
<li>Kutu ve içindeki her hücre boylamasına ve yanal 40 g, dikey 20 g ivmeye dayanmalıdır (EV 5.5.8, T 3.3.1). 12 kg'lık bir bölme 40 g'de yaklaşık 4,7 kN kuvvet uygular.</li>
<li>Çelik kutuda taban en az 1,25 mm, duvarlar 0,9 mm; alüminyumda 3,2 mm ve 2,3 mm'dir (EV 5.5.5).</li>
<li>Kutu birincil yapının içindedir, ama onun parçası olamaz (EV 5.5.1, EV 5.5.2). Çarpmada şasi yükü taşır, batarya taşımaz.</li>
<li>AIR'ler ve ana sigorta, hücrelerden yalıtkan ve alev geciktirici bir malzemeyle ayrılır (EV 5.5.17). Röle kontağı akım keserken ark oluşturur.</li>
</ul>
<h3>Şarj ve çalışma</h3>
<p>Şarj sırasında AMS ve IMD çalışır, ayrı bir şarj kapatma devresi bulunur (EV 7.1.6, EV 7.1.7, EV 7.2.1). Kutu yalnızca şarj alanında, bir ESO'nun yanında açılır (A 6.11.1, A 6.11.2). İlk iş bakım fişlerini çıkarmaktır (A 6.11.3): paket, her biri 120 V'un altında kalan parçalara ayrılır. Hücreler kapatılamaz; araç kapalıyken de kutunun içi gerilimlidir.</p>`},

otonom: {k: "Otonom sistem durumları, uzaktan durdurma (RES), ASMS, ASSI, otonom fren (ASB/EBS), otonom muayene ve Trackdrive.", h: `
<p>Otonom sistem sürücünün yaptığı işi dört adımda yapar. <b>Algılama</b>: kamera ve lidar dubaların yerini ve rengini bulur. <b>Konumlandırma ve haritalama</b>: araç, tekerlek hızı, ivmeölçer ve dubalardan kendi yerini kestirir. <b>Planlama</b>: mavi ve sarı dubaların arasından bir yol ve hız profili çıkarır. <b>Kontrol</b>: direksiyon, gaz ve freni bu yolu izleyecek şekilde sürer. Kitap bu adımların nasıl yapılacağını söylemez; aracın nasıl güvenle durdurulacağını ayrıntıyla söyler.</p>
<h3>Durumlar</h3>
<p>Aracın içinde kimse olmadığı için çevredekiler ne yapacağını ışıktan anlar. <b>ASSI</b> lambaları sistemin durumunu gösterir (T 14.9.1):</p>
{{U1}}
{{F16}}
<p>Uzaktan “Go” sinyali, araç en az 5 saniye AS Ready durumunda kaldıktan sonra kabul edilir (T 14.8.4). Araç AS Driving durumuna geçtikten sonra 3 saniye daha hareket etmez (T 14.8.5). Bu iki süre, yakındaki insanların çekilmesi içindir.</p>
<h3>Acil fren (EBS)</h3>
<p>EBS'nin temel ilkesi, freni sıkmak için enerji <i>gelmesini</i> değil, <i>kesilmesini</i> beklemesidir. Freni sıkacak enerji yayda veya gaz tüpünde mekanik olarak hazır durur; elektrikli bir valf onu tutar. Elektrik kesilince valf açılır ve fren uygulanır (T 15.2.1). Güç kaybı, kopan kablo ve uzaktan durdurma aynı sonuca varır.</p>
<ul>
<li>Tepki süresi en fazla 200 ms, ortalama yavaşlama 10 m/s²'den büyük olmalıdır (T 15.4.1, T 15.4.2). 40 km/h'de (11,1 m/s) bu, 2,2 m tepki yolu ve 6,2 m fren yolu, toplam yaklaşık 8,4 m demektir.</li>
<li>Her çalıştırmada ilk kontrol yapılır: fren gerçekten basınç oluşturuyor mu (T 15.3.1)? Depodaki enerjinin yerinde olduğu ancak denenerek bilinir.</li>
<li>Manuel fren her zaman çalışır ve iki basınçtan büyüğü uygulanır (T 15.1.4).</li>
</ul>
<h3>Manuel sürüşte</h3>
<p><b>ASMS</b> (otonom sistem ana şalteri) kapalıyken direksiyon ve fren tahriklerinin beslemesi kesiktir (T 14.5.4, T 14.5.5). Yazılım hatalı komut üretse bile sürücünün elindeki direksiyonu hareket ettiremez. Otonom sistem, çekiş sistemini ya da içten yanmalı motoru kendi başına çalıştıramaz (EV 4.11.5, CV 1.2.4).</p>
<h3>Puanı</h3>
<p>Her EV ve CV takımı sürücüsüz Skidpad ve Hızlanma'dan 75'er puan alabilir (Tablo 1). Bu iki etapta puan süreye göre değil sıralamaya göre verilir (D 9.2.2).</p>`},

icten: {k: "Benzinli motor, hava kısıtlayıcı, yakıt sistemi, egzoz ve gürültü, CV kapatma devresi ve hibrit sistem.", h: `
<p>Bu bölüm içten yanmalı araçları (CV) ve hibritleri kapsar. Elektrikli araç yapan bir takım bu kurallara uymak zorunda değildir; çevirinin eksiksiz olması için buradadır.</p>
<h3>Güç nasıl sınırlanıyor?</h3>
<p>Elektrikli araçta güç 80 kW ile doğrudan sınırlanır. İçten yanmalı araçta ise motorun alabildiği hava sınırlanır: toplam hacim 710 cm³'ü aşamaz (CV 1.1.1) ve bütün hava 20 mm çaplı tek bir delikten geçer (CV 1.7.2). Hava bu dar kesitte ses hızına ulaştığında akış daha fazla artmaz. Kuramsal üst sınır normal koşullarda saniyede yaklaşık 75 gram havadır. Yakılabilecek yakıt havayla orantılı olduğundan güç de sınırlanmış olur. E 85 yakıtı aynı havayla biraz daha fazla enerji verebildiği için deliği 19 mm'dir.</p>
{{F18}}
<p>Kısıtlayıcının yeri de kurala bağlıdır (CV 1.7.1). Turbo, kısıtlayıcıdan sonra gelir; böylece kısıtlayıcının önündeki basınç her zaman atmosfer basıncıdır ve turbo akış sınırını aşamaz.</p>
<h3 data-oz="Yakıt çarpmada dökülür mü, sıcak parçaya ulaşır mı, ters dönen araçtan sızar mı?">Yakıt sistemi</h3>
<p>Yakıt tarafındaki kurallar üç soruya cevap arar: yakıt çarpmada dökülür mü (depo takla koruma zarfının içinde, CV 2.2.1), sıcak parçaya ulaşır mı (egzozdan en az 50 mm, CV 2.2.3), ters dönen araçtan sızar mı (havalandırmada çek valf, CV 2.8.2)? Depo hareket ettirilmeden tam doldurulabilmelidir (CV 2.7.1), çünkü Verimlilik ölçümü deponun aynı çizgiye kadar yeniden doldurulmasıyla yapılır (D 7.2.6).</p>
<h3>Gürültü</h3>
<p>Ölçüm devri ortalama piston hızından hesaplanır: 15,25 m/s (CV 3.2.1). Strok 50 mm ise devir 15,25 · 60 / (2 · 0,05) = 9150 d/dk çıkar ve 9000'e yuvarlanır. Böylece farklı strokları olan motorlar benzer zorlanmada ölçülür. Sınır 110 dB(C), rölantide 103 dB(C)'dir.</p>
<h3>Kapatma devresi ve hibrit</h3>
<p>CV kapatma devresi yakıt pompasını, enjeksiyonu ve ateşlemeyi en az iki röleyle keser (CV 4.1.1). Hibrit sistem alçak gerilimli olmak zorundadır (CV 5.1.2) ve enerji depolayan hücreler toplam 3 kg'ı geçemez (CV 5.2.3). Bu sınır, elektrik tahrikini kısa süreli bir destek düzeyinde tutar.</p>`},

yonetim: {k: "Teslim tarihleri ve cezalar, İş Planı Sunumu, Maliyet ve İmalat etabı.", h: `
<p>Bu bölümdeki 175 puan araç hareket etmeden kazanılır. Son tarihten sonraki her teslim 10 ceza puanıdır (A 5.4.1); belge 24 saat içinde de gelmezse takımın etkinlik kaydı silinir (A 5.4.2). Yapısal ve elektrik belgeleri teknik ekiplerce hazırlanır, ama takvimleri buradan izlenir.</p>
<h3>İş Planı Sunumu (75 puan)</h3>
<p>Takım, jüriyi yatırımcı kabul ederek kâr amaçlı bir iş modeli sunar (S 2.1.1). İş modeli bu yılki prototipin kendisine ya da bir parçasına dayanmalıdır; araçta takımın geliştirdiği bir parçaya dayanmayan yazılım hizmeti ya da satın alınmış bir parçanın olduğu gibi yeniden satışı kabul edilmez (S 2.1.2). Süre 10 dakikadır, sunum kesilmez, sorular sonra gelir (S 2.2.1, S 2.2.2). Soruları yalnızca sunumda konuşmuş üyeler cevaplayabilir (S 2.2.4).</p>
{{T4}}
<h3>Maliyet ve İmalat (100 puan)</h3>
<p>Temel belge <b>CCBOM</b>'dur (Costed Carbonized Bill of Material): istenen sistemlerin her parçası için malzeme, üretim adımı, kalıp, bağlantı elemanı, maliyet ve karbon ayak izi (S 3.4.2). 2027'de iki sistem istenir: topraklanmış alçak gerilim sistemi ile şasi ve gövde (S 3.4.6). Bu yüzden belgeyi elektrik ve şasi ekipleri birlikte doldurur.</p>
<p>Karbon ayak izi “beşikten kapıya” hesaplanır: ham maddenin çıkarılmasından parçanın araca takılmasına kadar (S 3.4.22, S 3.4.23). Kullanım ve geri dönüşüm dışarıdadır. Bir parçanın hesabı şu yapıdadır:</p>
<div class="frm">Maliyet = malzeme + işçilik + makine süresi + kalıp payı + bağlantı elemanları</div>
<p>Jüri görüşmesi üç bölümdür: CCBOM'un doğruluğu 50, genel maliyet bilgisi 25, önceden yayımlanan “Real Case” görevi 25 puan (S 3.7.2). Görüşme aracın yanında yapılır; listede yazan ile araçta görünen farklıysa puan düşer (S 3.2.3).</p>`},

saha: {k: "Araç numarası, sürücü ekipmanı, itme çubuğu ve kriko; Skidpad, Hızlanma, Autocross, Dayanıklılık, puanlama ve cezalar.", h: `
<p>Bu bölüm sürücüleri ve pist ekibini ilgilendirir: araç piste nasıl hazır götürülür, sürücü ne giyer, her etapta ne yapılır ve ceza nasıl oluşur.</p>
<h3 data-oz="Her etabın pisti ve sonucu belirleyen özellik.">Etaplar neyi ölçer?</h3>
<div class="tw"><table><thead><tr><th>Etap</th><th>Pist</th><th>Sonucu belirleyen</th></tr></thead><tbody>
<tr><td>Skidpad</td><td>Sekiz şeklinde iki daire; sağ ve sol turun ortalaması (D 4.2.2)</td><td>Yanal tutunma, denge</td></tr>
<tr><td>Hızlanma</td><td>75 m düz (D 5.1.1)</td><td>Kalkıştaki çekiş, kütle, güç</td></tr>
<tr><td>Autocross</td><td>1,5 km'den kısa tek tur; düzlük en fazla 80 m (D 6.1.1, D 6.1.2)</td><td>Yol tutuş, sürücü</td></tr>
<tr><td>Dayanıklılık</td><td>Yaklaşık 22 km, ortasında sürücü değişimi (D 7.2.3, D 7.2.4)</td><td>Güvenilirlik, sıcaklık ve enerji yönetimi</td></tr>
<tr><td>Verimlilik</td><td>Dayanıklılık içinde ölçülür (D 7.9.1)</td><td>Harcanan enerji ve süre</td></tr>
</tbody></table></div>
<p>En fazla dört sürücü olur, bir sürücü en fazla iki dinamik etapta sürer (D 1.2.1, D 1.2.2). Dayanıklılık ile Verimlilik tek etap sayılır (D 1.2.3).</p>
<h3>Cezalar</h3>
{{U7}}
<p>Skidpad'de duba cezası 0,2 saniyedir, çünkü ölçülen tur zaten 5 saniye dolayındadır. Autocross'ta pistten çıkmak 10 saniye ekler; 60 saniyelik bir turda bu, süreyi yaklaşık %17 uzatır.</p>
<h3>Sürücü ekipmanı neden katmanlı?</h3>
<p>Tulum, iç çamaşırı, balaklava, eldiven ve çorap yanmaya dayanıklı malzemeden yapılır (T 13.3). Yanık derecesini belirleyen, ısının deriye ulaşma süresidir. Katmanların arasında kalan hava bu süreyi uzatır; sürücünün 5 saniyede çıkabilmesi (T 4.11.1) ile birlikte düşünülür. Isıda eriyen sentetik kumaş deriye yapışacağı için yasaktır (T 13.3.15).</p>
<h3>Dayanıklılıkta sürücü değişimi</h3>
<p>Değişim için 3 dakika verilir, aşan süre toplam süreye eklenir (D 7.5.4, D 7.5.9). Elektrikli araçta kimse araca dokunmadan önce ESO, TSMS'yi kapatır ve TSAL yeşile döner (D 7.5.6). İkinci sürücü bağlandıktan sonra araç yeniden R2D durumuna gelince süre durur (D 7.5.8).</p>`}
};
