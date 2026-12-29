'use strict';
// Authored texts for the example cars. Field statistics are computed from arac-veri.js, so the sentences follow the data.
{
const AV = window.ARACVERI, ac = p => p.s.map(r => Object.fromEntries(p.k.map((k, i) => [k, r[i]])));
const ev = AV.ev.satir = ac(AV.ev), cv = AV.cv.satir = ac(AV.cv);
const sd = (x, d = 1) => x == null ? "" : String(+x.toFixed(d)).replace(".", ",").replace(/^(\d{2,3})(\d{3})(?=,|$)/, "$1\u00a0$2");
const orta = (L, k) => { const v = L.map(r => r[k]).filter(x => x != null).sort((a, b) => a - b), n = v.length; return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2; };
const say = (L, f) => L.filter(f).length, m = (L, f, k = "kutle") => sd(orta(L.filter(f), k));
const mo = n => r => r.motor === n, sa = s => r => r.sasi === s;
window.ARACYARDIM = {sd, orta, say};
const FSG = t => `https://www.formulastudent.de/teams/fsc/details/tid/${t}`;

// ---------------------------------------------------------------- cars
window.ARACLAR = [
{id: "cat18x", t: 365, no: 154, ad: "CAT18x", takim: "BCN eMotorsport", okul: "Katalonya Politeknik Üniversitesi (UPC), Barselona", ulke: "İspanya", yil: 2026, tip: "ev",
 k: "Karbon monokok, dört tekerlek içi motor, 8,34 kWh batarya, yalnızca LiDAR ile sürücüsüz sürüş.",
 oz: `CAT18x, Barselona takımının 2026 aracıdır. Aynı takımın önceki araçları üzerine yazılmış, herkese açık bitirme tezleri olduğu için bu araç ailesindeki kararların gerekçesi ve gelişimi izlenebiliyor. Bu sayfadaki sayılar takımın FSG'ye (Formula Student Germany) verdiği 2026 tablosundandır. Ölçüm ve hesap ayrıntıları <a href="#a-cat15x">CAT15x ve CAT16x sayfasındadır</a>.`,
 tb: {sasi: "Tek parça karbon monokok, alüminyum petek", dinamik: "İtme çubuklu, heave ve roll ayrık; 16 inç lastik, karbon jant", fren: "182,5 mm çelik disk, arka kaliper takım yapımı", aero: "Değer yayımlanmadı", powertrain: "Tekerlek içinde 4 × 35 kW, planet redüktör 12:1", batarya: "8,34 kWh, 609 V, LiCoO₂-grafit", elektrik: "Takım yapımı işlem birimi, batarya yönetimi ve DC/DC", otonom: "1 LiDAR, IMU ve GNSS; kamera yok"},
 bol: {
 sasi: `<p>Gövde tek parça monokoktur: iki karbon elyaf levhanın arasına alüminyum petek konmuş sandviç duvar. Tek parça olmasının nedeni birleşim yeridir. İki yarım gövde yapıştırılsaydı birleşim çizgisi fazladan malzeme isterdi ve kurallar yapıştırıcının dayanım değerlerini yarıya indirerek hesaba katmayı şart koşar (T 3.2.8).</p>
<p>Tabloda şasi yapısı CFRTP, malzeme ise CFRP olarak geçiyor. İlkinde karbon elyafı tutan reçine termoplastiktir, yani ısıtılınca yeniden yumuşar; ikincisinde genellikle epoksi gibi bir kez sertleşince geri dönmeyen termoset reçine kullanılır. Takım termoplastiği gövdenin neresinde kullandığını açıklamamış.</p>`,
 dinamik: `<p>Dingil mesafesi 1530 mm, yani kuralın alt sınırının (T 2.9.1) yalnızca 5 mm üstünde. Ön iz 1225 mm, arka iz 1175 mm. Yanal yük transferi izle ters orantılıdır; geniş ön iz, virajda iki ön lastiğin daha eşit yüklenmesini sağlar. Dar arka iz ise slalomda işe yarar: virajda arka tekerlekler öndekilerden daha içeriden geçer, araç arkada darsa dubaya daha uzak kalır.</p>
<p>Yay ve amortisörler heave (iki tekerleğin birlikte inip kalkması) ile roll (bir tarafın çöküp diğerinin yükselmesi) hareketini ayrı ayrı karşılar. Böylece takım, yere yakın tabanı korumak için heave yayını sertleştirirken virajdaki yalpa ayarını bozmaz. Ayrıntılı hesap <a href="#secim-dinamik">seçimler sayfasında</a>.</p>
<p>Sürücüyle birlikte ön aksa 133 kg, arkaya 134 kg düşüyor. CAT15x'te ön pay %54 idi. Üç yılda ağırlık merkezinin arkaya alınması, hızlanırken arka lastikleri daha çok yükler.</p>`,
 fren: `<p>Dört çelik diskin çapı 182,5 mm; CAT15x'te de aynıydı. Diskin büyüyebileceği yer 10 inçlik jantın içiyle sınırlıdır (jant oturma çapı 254 mm); aynı boşluğa kaliper de sığmalı ve jantla arada en az 5 mm kalmalıdır (T 2.6.4).</p>
<p>Arka kaliperleri takım kendisi yapıyor. Fren sırasında yük öne geçtiği için arka frenin üretmesi gereken tork küçüktür. Önün ihtiyacına göre seçilmiş hazır bir kaliper arkada gereğinden büyük ve ağır kalır; küçük kaliper tekerlek ucundaki yaysız kütleyi azaltır. (Gerekçe bizim yorumumuz, takım yalnızca seçimi yazmış.)</p>`,
 aero: `<p>CAT18x için bastırma kuvveti ya da sürükleme değeri yayımlanmadı. Aynı takımın önceki aracı için yapılmış akış çözümlemesi (CFD) ve parça parça kuvvet dağılımı <a href="#a-cat15x">CAT15x ve CAT16x sayfasında</a> var.</p>`,
 powertrain: `<p>Her tekerleğin içinde bir motor var: Fischer TI085, 35 kW, en çok 20 000 rpm. Dört motorun toplamı 140 kW eder, oysa bataryadan çekilebilecek güç 80 kW ile sınırlıdır (EV 2.2.1). Fazla kapasite boşa gitmez; güç o anda yükü taşıyan tekerleklere kaydırılabilir ve geri kazanımda güç sınırı olmadığı için (EV 2.2.3) frenlemede motorlar daha çok enerji toplar.</p>
<p>CAT15x'e göre en belirgin değişiklik dişli oranı: 9,05:1'den 12:1'e çıktı. Aynı motor torkunda tekerlek torku üçte bir artar, motorun son devrindeki hız ise yaklaşık 169 km/h'den 128 km/h'ye iner. Pistteki düzlükler en fazla 80 m olduğundan (D 7.1.1) araç 128 km/h'ye zaten nadiren yaklaşır; kaybedilen son hız kullanılmayan bir hızdır, kazanılan tork ise her viraj çıkışında işe yarar.</p>
<div class="frm">v = (n / i) · π · D = (20 000 / 12) · π · 0,406 m ≈ 2126 m/dk ≈ 128 km/h</div>
<p>İnverter CAT15x'teki Lenze yerine DTI'nin silisyum karbür (SiC) modeli. SiC anahtarlar açılıp kapanırken daha az ısı üretir; bu, küçük soğutucu ve yüksek anahtarlama frekansı demektir. Soğutma, yanlarda 2250 cm³'lük iki radyatör ve 24 V'luk iki pompayla yapılıyor.</p>`,
 batarya: `<p>Kapasite 8,34 kWh. Yaklaşık 22 km'lik dayanıklılık etabı (D 7.1.3) için kilometre başına en çok 0,38 kWh harcanabilir.</p>
<p>Bildirilen gerilim 609 V. Bir lityum hücre dolu hâlde 4,2 V olduğundan bu, seri bağlı 145 hücreye karşılık gelir (145 × 4,2 = 609). Kural ise iki nokta arasında en çok 600 V'a izin veriyor (EV 4.1.1). Bu dizinin sınırda kalması için hücrelerin yaklaşık 4,13 V'ta bırakılması gerekir. Hücre sayısı ve dolum gerilimi bizim hesabımızdır.</p>
<p>Bölme sınırı da düzeni belirler: bir bölme en çok 120 V, 6 MJ ve 12 kg olabilir (EV 5.3.4). 6 MJ yaklaşık 1,67 kWh eder. 8,34 kWh beş bölmeye tam sığmaz (5 × 1,667 = 8,33), dolayısıyla en az altı bölme gerekir.</p>`,
 elektrik: `<p>İşlem birimi, yüksek gerilim batarya yönetim sistemi (BMS), DC/DC dönüştürücü ve telemetri arayüzü takım yapımı. DC/DC dönüştürücü, 24 V'luk alçak gerilim sistemini çekiş bataryasından besler; böylece ayrı alçak gerilim aküsü küçülür. Buna karşılık dönüştürücü yüksek ve alçak gerilimin buluştuğu bir noktadır, iki taraf arasında galvanik ayrım gerekir (EV 1.2.1).</p>`,
 otonom: `<p>Algılama tek bir LiDAR'a dayanıyor: 64 katmanlı Ouster OS1, yanında VectorNav VN-300 (ivmeölçer, jiroskop ve GNSS). Kamera yok. İşlem zinciri şöyle:</p>
<ol><li><b>Konum:</b> LiDAR taramaları ile ivmeölçer verisi birleştirilir. Aracın hareketi, art arda gelen taramaların birbirine oturtulmasıyla hesaplanır; IMU iki tarama arasını doldurur.</li>
<li><b>Duba bulma:</b> Taramalar ortak haritada biriktirilir, yakın noktalar kümelenir ve her kümenin duba olup olmadığına öğrenilmiş bir sınıflandırıcı karar verir.</li>
<li><b>Yol:</b> Dubalar arasında üçgen ağı (Delaunay) kurulur, sol ve sağ sınırı ayıran kenarların orta noktaları yolu verir. Yumuşak eğriler (spline) bu noktalardan geçirilir.</li>
<li><b>Hız:</b> Aracın her hızda ulaşabildiği boyuna ve yanal ivmeyi gösteren GGV yüzeyi kullanılarak yolun her noktası için üst hız hesaplanır.</li>
<li><b>Direksiyon:</b> Model öngörülü denetim (MPC), araç modelini kısa bir süre ileri yürütüp yoldan sapmayı en küçük yapan direksiyon açısını seçer ve bunu saniyede onlarca kez yineler.</li></ol>
<p>CAT15x'te direksiyon denetimi doğrusal olmayan bir modelle çözülüyordu. CAT18x zamanla değişen doğrusal modele geçti: her adımda model o anki hız çevresinde doğrusallaştırılır, çözüm daha hızlı ve süresi daha öngörülebilir olur.</p>`}},

{id: "cat15x", ek: "cat15x", t: 365, no: 54, ad: "CAT15x ve CAT16x", takim: "BCN eMotorsport", okul: "Katalonya Politeknik Üniversitesi (UPC), Barselona", ulke: "İspanya", yil: 2023, tip: "ev", kay: [7, 8, 9, 10, 6],
 k: "En ayrıntılı belgelenen araç: kütle, atalet, lastik, akış ve batarya iç yapısı dört ayrı tezde.",
 oz: `CAT15x'in yarış sezonu 2023, CAT16x'inki 2024'tür. CAT16x aynı gövdeyi ve aynı batarya hücrelerini kullandı. Aynı üniversitenin öğrencileri bu araçların taşıt modeli [7], hareket denetimi [8], batarya yapısı [9] ve aerodinamiği [10] üzerine herkese açık bitirme tezleri yazdı. Bu sayfa o tezlerdeki sayıları bir araya getirir. Araçlar kendi yıllarının kurallarına göre yapıldı; kural bağlantıları 2027 metnini gösterir.`,
 tb: {sasi: "Tek parça karbon monokok, alüminyum petek", dinamik: "İtme çubuklu, viraj denge çubuklu; 16 inç lastik, karbon jant", fren: "182,5 mm çelik disk, arka kaliper takım yapımı", aero: "S·C<sub>L</sub> 3,9 m² (taşıt modeli tezi)", powertrain: "Tekerlek içinde 4 motor, 9,05:1; yarışta iki tekerden çekiş", batarya: "8,16 kWh, 135 seri 2 paralel, 5 bölme", elektrik: "Takım yapımı işlem birimi, batarya yönetimi ve telemetri", otonom: "1 LiDAR; 40 Hz'de çalışan yanal MPC"},
 bol: {
 sasi: `<p>Gövde, tek parça karbon monokok. CAT16x için daha dar ve hafif yeni bir gövde planlanmıştı; tasarım ve lojistik sorunları yüzünden ertelendi ve CAT15x'in gövdesi, laminatın bazı bölgeleri değiştirilerek yeniden kullanıldı. Tez bunun sonucunu da yazıyor: üretim takvimi kısaldı, araç daha erken piste çıktı ve takım yeni elektronik kartlara, güç aktarmaya ve kablolamaya zaman ayırabildi [9].</p>`,
 dinamik: `<p>Taşıt modeli tezi [7], simülasyona giren bütün kütle ve atalet değerlerini verir:</p>
<div class="tw"><table><thead><tr><th>Büyüklük</th><th>Değer</th><th>Ne işe yarar</th></tr></thead><tbody>
<tr><td>Yaylı kütle</td><td>177,7 kg</td><td>Süspansiyonun taşıdığı kısım; yalpa ve batma hareketini o yapar</td></tr>
<tr><td>Yaysız kütle, ön tekerlek başına</td><td>13,45 kg</td><td>Lastik, jant, motor, redüktör, fren ve porya; yolun her pürüzünü doğrudan izler</td></tr>
<tr><td>Yaysız kütle, arka tekerlek başına</td><td>12,69 kg</td><td>Aynı parçalar; arka fren daha küçük</td></tr>
<tr><td>Yaylı kütlenin ağırlık merkezi yüksekliği</td><td>0,299 m</td><td>Yük transferinin kaldıraç kolu</td></tr>
<tr><td>Yalpa ataleti (I_xx)</td><td>12,5 kg·m²</td><td>Aracın yana yatmaya direnci</td></tr>
<tr><td>Yunuslama ataleti (I_yy)</td><td>70,8 kg·m²</td><td>Burun dalmasına direnç</td></tr>
<tr><td>Savrulma ataleti (I_zz)</td><td>70,5 kg·m²</td><td>Yön değiştirmeye direnç; slalomda belirleyici</td></tr>
</tbody></table></div>
<p>Toplam yaklaşık 230 kg eder ve bunun %23'ü yaysız kütledir. Tekerlek içi motorun bedeli budur: süspansiyon, bu kütleyi yola yapışık tutmak zorundadır. Yaysız kütle büyüdükçe tekerlek pürüzden sonra yola daha geç döner ve o süre boyunca lastiğin taşıdığı yük, dolayısıyla tutunma dalgalanır.</p>
<h4>Yük transferi bu sayılarla</h4>
<p>70 kg'lık sürücüyle 300 kg, 1,5 g yanal ivme, 0,3 m ağırlık merkezi yüksekliği ve 1,2 m iz alalım:</p>
<div class="frm">ΔF = m · a · h / t = 300 · 14,7 · 0,3 / 1,2 ≈ 1100 N</div>
<p>Araç düz dururken tekerlek başına 736 N düşer. Virajda dıştaki iki tekerleğe toplam 1100 N eklenir, içtekilerden aynı miktar eksilir; ortalama olarak dış tekerlek 1290 N, iç tekerlek 185 N taşır. Lastiğin sürtünme katsayısı yük arttıkça düştüğü için dıştakinin kazandığı, içtekinin kaybettiğini karşılamaz. Ağırlık merkezini alçaltmanın değeri buradan gelir.</p>
<p>Aynı tezde sürücü oturunca ağırlık dağılımının %49,5 önden %54,3 öne kaydığı görülür. Sürücü, toplam kütlenin beşte birinden fazladır; dağılım hep sürücüyle birlikte hesaplanmalıdır.</p>
<h4>Lastik verisi pistte neden tutmaz?</h4>
<p>Lastik üreticilerinin verileri, aşındırıcı bantla kaplı tezgâhta ölçülür. Tez, modeli gerçek sürüş kayıtlarına oturtunca yanal tutunmanın tezgâh değerinin 0,64 katına, boyuna tutunmanın 0,53 katına indiğini buldu [7]. Tezgâh değerini doğrudan kullanan bir tur süresi hesabı bu yüzden gerçekten hızlı çıkar.</p>`,
 fren: `<p>182,5 mm çelik diskler ve ayarlanabilir ön-arka fren dengesi. Tekerlek içi motorlar frenlemede enerji geri kazanabilir; ancak fren testinde sürücü çekiş sistemini kapatır ve dört tekerleği yalnızca mekanik frenle kilitlemek zorundadır (IN 11.1.3). Hidrolik fren, geri kazanıma güvenilerek küçültülemez.</p>`,
 aero: `<p>Taşıt modeli tezi bastırma kuvveti için S·C<sub>L</sub> = 3,9 m² kullanıyor [7]. S ön yüzey alanı, C<sub>L</sub> kaldırma katsayısıdır; ikisinin çarpımı aracın şeklini tek sayıyla anlatır. 60 km/h'de:</p>
<div class="frm">F = ½ · ρ · v² · S·C_L = ½ · 1,225 · 16,7² · 3,9 ≈ 660 N</div>
<p>Vantilatörlü taban tezi [10], takımın akış çözümlemesinden parçaların payını da verir. Eksi işaret kuvvetin aşağı doğru olduğunu gösterir:</p>
<div class="tw"><table><thead><tr><th>Parça</th><th>Kaldırma katsayısı C_L</th><th>Sürükleme katsayısı C_D</th><th>Birim sürükleme başına bastırma</th></tr></thead><tbody>
<tr><td>Ön kanat</td><td>−1,739</td><td>0,289</td><td>6,0</td></tr><tr><td>Arka kanat</td><td>−1,395</td><td>0,699</td><td>2,0</td></tr><tr><td>Taban</td><td>−1,211</td><td>0,187</td><td>6,5</td></tr><tr><td>Monokok</td><td>−0,477</td><td>0,438</td><td>1,1</td></tr><tr><td>Aracın tamamı</td><td>−4,326</td><td>1,768</td><td>2,4</td></tr>
</tbody></table></div>
<p>Parçaların toplamı −4,82, aracın tamamı −4,33. Aradaki fark tabloda olmayan parçalardan gelir; açık tekerlekler gibi bölümler büyük olasılıkla yukarı doğru kuvvet üretiyor. Ön kanat ve taban yere yakındır: hava, yerle yüzey arasındaki dar aralıkta hızlanır, basıncı düşer ve az sürüklemeyle çok kuvvet oluşur. Arka kanat yerden uzaktır, aynı kuvvet için daha çok sürükleme öder. Yine de vazgeçilmez, çünkü önde oluşan kuvveti dengeleyecek kuvvet arka aksın üstünde olmalıdır.</p>
<p>Tezin asıl konusu olan vantilatör, bilgisayar hesabında bastırma kuvvetini %8 artırıp sürüklemeyi %4 azalttı. Araçta denenmiş bir sonuç değildir.</p>`,
 powertrain: `<p>Dört Fischer TI085 motor, Lenze inverterler ve 9,05:1 redüktör. Araç dört motorlu tasarlandı, ama testlerde ve yarışlarda yalnızca arka iki motorla sürüldü [7]. Kâğıt üzerindeki düzen ile pistteki araç farklı olabilir; iki aracı karşılaştırırken bu tür notlar tablodaki güç rakamından daha açıklayıcıdır.</p>
<p>Hızlanma testinde motor torku 27,3 N·m iken 5,8 m/s² ölçüldü. Tekerlekteki tork 27,3 × 9,05 = 247 N·m, 0,203 m yarıçapta tekerlek başına yaklaşık 1220 N eder.</p>
<p>Takımın sitesine göre CAT15x 0–100 km/h hızlanmasını 3,8 s'de yaptı ve 137 km/h'ye ulaştı; CAT16x 3,5 s, CAT17x 3,4 s [6].</p>`,
 batarya: `<p>Batarya, tez yazarına göre aracın en ağır tek parçası: yaklaşık 50 kg. Sürücünün hemen arkasındadır.</p>
<h4>Neden 135 seri, 2 paralel?</h4>
<p>CAT14x'te 142 hücre seri bağlıydı (596,4 V) ve batarya altı bölmeydi. CAT15x'te yeni bir hücre seçildi, seri sayısı 135'e indi (135 × 4,2 = 567 V) ve bölme sayısı beşe düştü. Beş bölmenin her biri 27 seri, 2 paralel hücre içerir. Bölme sınırlarıyla (EV 5.3.4) karşılaştıralım:</p>
<div class="tw"><table><thead><tr><th>Bölme sınırı</th><th>CAT15x bölmesi</th><th>Pay</th></tr></thead><tbody>
<tr><td>120 V</td><td>27 × 4,2 = 113,4 V</td><td>%5,5</td></tr><tr><td>6 MJ</td><td>8,16 kWh / 5 = 1,63 kWh = 5,9 MJ</td><td>%2</td></tr><tr><td>12 kg</td><td>54 hücre × 0,123 kg = 6,6 kg (yalnız hücreler)</td><td>Yapı ve bağlantılar için 5,4 kg</td></tr></tbody></table></div>
<p>Tasarım, enerji sınırını neredeyse sonuna kadar kullanıyor. Bir bölme eksilince bölme duvarı, bakım fişi ve ölçüm elektroniği de eksilir; tezin gerekçesi daha iyi yer kullanımı ve daha az arıza noktasıdır. Batarya daralıp uzadığı için ileride daha dar bir gövde de mümkün oldu. FSG tablosunda gerilim 600 V yazar; 567 V tezdeki hücre sayısından hesaplanır.</p>
<h4>Kutu neden karbon değil, aramid?</h4>
<p>Karbon elyaf elektriği iletir. İletken bir kutuda duvarların hepsi birbirine bağlanıp topraklanmalı, laminata 0,5 mm alüminyum katman girmeli ve içeride ayrıca yalıtım olmalıydı. Aramid elyaf ve aramid petek yalıtkandır; mekanik değerleri biraz düşük olsa da bütün bu katmanları gereksiz kılar. Takım yalıtkan kutuyu seçti; bunun karşılığında bütün duvarların en az 2 MΩ yalıtım direnci taşıdığını göstermesi gerekti.</p>
<h4>Hücreleri yerinde tutmak</h4>
<p>Kutu ve hücre bağlantıları ileri-geri ve yanal 40 g, düşey 20 g ivmeye dayanmalıdır (EV 5.5.8). 123 g'lık bir hücre 40 g'de yaklaşık 48 N'luk kuvvet uygular. Yumuşak poşet hücreler yalnızca geniş yüzeylerinden tutulabilir ve yüzeyin en az %80'i sabitlenmelidir (EV 5.5.12). Takım alev geciktirici çift taraflı bant kullanıp yüzeyin tamamını yapıştırdı; hesapta yapıştırıcının değeri kurala uygun olarak yarıya indirildi.</p>
<p>Hücreleri taşıyan çerçeve, toz yatağında basılmış PA12 (naylon) parçalardan oluşur: 60 parça, 13 farklı biçim. Az çeşit, yedek parça ve montaj hatası sayısını düşürür. Çerçevenin üst yarısı hücre kulaklarının yük taşımasını engelleyecek biçimde tasarlandı (EV 5.5.13).</p>
<h4>Isı</h4>
<p>En sıcak yer hücrenin gövdesi değil, kulakları ve onları birleştiren 1–2 mm kalınlığındaki alüminyum baralardır, çünkü akımın tamamı bu dar kesitlerden geçer. Arkadaki vantilatörler havayı öndeki deliklerden emer ve baraların üzerinden geçirir. Hücreleri yağa daldırarak soğutmak daha iyi ısı taşır; takım bunu maliyeti, bakım yükü ve malzeme uyumu nedeniyle eledi.</p>
<p>Bataryanın üç yıl kullanılan eski hücreleri etkin kapasitelerinin %14'ünü yitirmişti. Menzil hesabı yeni hücreye göre yapılırsa ikinci ve üçüncü yılda pay kalmaz.</p>
<h4>Üretim yöntemi</h4>
<p>CAT15x'te levhalar ayrı ayrı üretilip su jetiyle kesildi ve yapıştırıldı. CAT16x'te dış duvarların tamamı 5 mm alüminyumdan yapılmış, geçmeli dokuz parçalık bir kalıbın içine tek seferde serildi ve otoklavda pişirildi. Amaç, yapıştırılmış birleşimleri ve olası arıza noktalarını azaltmak, ölçü doğruluğunu artırmaktı.</p>`,
 elektrik: `<p>İşlem birimi, yüksek ve alçak gerilim batarya yönetim sistemleri ve telemetri takım yapımı. Alçak gerilim sistemi 24 V. 24 V, 12 V'a göre aynı güçte yarı akım demektir; kablo kesiti ve ısı kaybı küçülür. Batarya kutusunda sigorta artı uçtadır, iki uçta birer izolasyon rölesi (AIR) bulunur ve ön şarj yaklaşık 5 s sürer. Kural, ikinci AIR kapanmadan önce araç tarafının batarya geriliminin %95'ine ulaşmasını ister (EV 5.7.1).</p>`,
 otonom: `<p>Denetim tezi [8] işi ikiye böler. Direksiyonu, eğrilik tabanlı doğrusal olmayan bir MPC hesaplar; hızı, GGV yüzeyinden çıkan hız profilini izleyen bir PID denetleyici ayarlar. İkisini tek problemde çözmek daha hızlı sürüş verebilir, ama hesap büyür. Takım en az 40 Hz şartı koydu, yani her çözüm 25 ms'den kısa sürmeli; ortalama çözüm süresi 5 ms dolayında kaldı.</p>
<p>Sürenin kısa olması kadar tekdüze olması da önemlidir: 25 ms'yi bir kez aşan çözüm, direksiyona eski bir komutun uygulanması demektir. 12 m/s'de 25 ms, 0,3 m yol eder.</p>
<p>Araç bir buçuk ay içinde 19,36 km sürücüsüz yol yaptı ve FS Spain 2023'te sürücüsüz skidpad'de birinci, trackdrive'da ikinci oldu [8].</p>`}},

{id: "aquila", t: 611, no: 63, ad: "AQUILA", takim: "Revolve NTNU", okul: "Norveç Bilim ve Teknoloji Üniversitesi, Trondheim", ulke: "Norveç", yil: 2026, tip: "ev",
 k: "Alandaki en hafif araçlardan biri: 160 kg, takım yapımı SiC inverter, dağıtık CAN FD ağı.",
 oz: `AQUILA, sürücüsüz tartıldığında 160 kg ile 2026 alanının en hafif iki aracından biridir. Takım 2014'ten beri elektrikli, 2016'dan beri dört tekerden çekişli araç yapıyor ve 2022'den beri insanlı ve sürücüsüz sürüşü tek araçta birleştiriyor. Burada özellikle hafifliğin nerelerden geldiğine bakılabilir.`,
 tb: {sasi: "Karbon monokok, 10–20 mm alüminyum petek", dinamik: "İtme çubuklu, heave ve roll ayrık; tek parça karbon jant", fren: "Dört disk, diskler takım yapımı", aero: "Değer yayımlanmadı", powertrain: "Tekerlek içinde 4 × 35,4 kW, planet redüktör 13,38:1", batarya: "6,8 kWh, 587 V, LiCoO₂", elektrik: "Tamamı takım yapımı kartlar, dağıtık CAN FD", otonom: "1 LiDAR, 2 kamera; LiDAR-kamera birleştirme"},
 bol: {
 sasi: `<p>Monokok duvarında petek kalınlığı bölgeye göre 10 ile 20 mm arasında değişiyor. Bir sandviç duvarın eğilme rijitliği, iki karbon levha arasındaki uzaklığın karesiyle artar: petek 10 mm'den 20 mm'ye çıkınca rijitlik üç buçuk katını geçer, eklenen kütle ise metrekare başına yarım ile bir kilogram arasındadır. Petek her yerde kalın yapılmaz, çünkü kokpitte sürücüye yer kalmalı ve süspansiyon bağlantılarının çevresinde yük noktasal gelir.</p>`,
 dinamik: `<p>Ön ve arka iz eşit, 1220 mm. Sürücüyle birlikte 114 kg öne, 114 kg arkaya düşüyor: tam %50. Dört motorlu araçta eşit dağılım, hızlanırken arkaya geçen yükle birlikte dört lastiğin hepsinin iş görmesini sağlar.</p>
<p>Jantlar tek parça karbon ve takım yapımı. Jant hem yaysız hem dönen kütledir: araç hızlanırken ötelenmenin yanında dönmeye de ivmelendirilir. İnce bir halkada dönme payı, kütlesi kadardır; çevreden atılan 1 kg, gövdeden atılan yaklaşık 2 kg'a denktir.</p>`,
 fren: `<p>Diskler takım yapımı; çap yayımlanmamış. Hafif araç frende de kazanır: 100 km/h'de 228 kg'lık araç ve sürücünün hareket enerjisi 88 kJ'dür, 300 kg'da 116 kJ olurdu. Diskin yutacağı ısı ve dolayısıyla disk kütlesi bu enerjiyle belirlenir.</p>`,
 powertrain: `<p>Motorlar 35,4 kW, redüktör 1,5 kademeli planet: bir güneş dişli, gövdeye sabit bir halka ve üzerinde iki farklı çapta dişli taşıyan planetler. Tek kademeli planette pratikte ulaşılması güç olan 13,38:1 oranı, tekerleğin içine sığan kısa bir gövdede elde edilir. Kuramsal son hız 114 km/h'dir; alanın en düşüklerinden. Takım son hızı değil viraj çıkışını seçmiş.</p>
<p>İnverter takım yapımı ve SiC MOSFET'li. İnverteri kendin yapmak biçimini araca uydurmayı ve denetim yazılımına tam erişimi sağlar. Bedeli yüksek gerilimli bir kartın tasarımı, yalıtımı ve testidir.</p>`,
 batarya: `<p>6,8 kWh, alanın ortancasının (${sd(orta(ev, "kwh"), 2)} kWh) altında. Hafif araç, aynı pistte daha az enerjiyle döner; küçük batarya da aracı hafifletir. Bu döngünün sınırı 22 km'lik etaptır: kilometre başına 0,31 kWh'in altında kalmak gerekir. 587 V, seri 140 hücreye karşılık gelir (140 × 4,2 = 588).</p>`,
 elektrik: `<p>Kartların tamamı takım yapımı ve araca dağıtılmış: her bölgedeki kart, yakınındaki sensörleri okuyup değerleri CAN FD hattına koyar. Merkezi mimaride her sensörden ana kontrolcüye ayrı kablo çekilir; dağıtık mimaride uzun kabloların yerini iki telli tek hat alır. CAN FD, klasik CAN'ın 8 baytlık mesajını 64 bayta çıkarır ve veri bölümünü daha hızlı gönderir; aynı hatta daha çok sensör taşınabilir.</p>`,
 otonom: `<p>192 katmanlı RoboSense EMX LiDAR ve iki ZED kamera birlikte çalışır. LiDAR dubanın yerini santimetre düzeyinde verir ama rengini güvenilir biçimde vermez; kamera rengi görür, uzaklıkta zayıftır. İkisinin birleştirilmesi hem konum hem sınıf sağlar. Konumlama GNSS kullanmadan, dubaları işaret noktası alan haritalama (SLAM) ile yapılır. Çözümü MPC ve tork vektörleme tamamlar.</p>`}},

{id: "sc26", t: 444, no: 146, ad: "SC26", takim: "Squadra Corse PoliTo", okul: "Torino Politeknik Üniversitesi", ulke: "İtalya", yil: 2026, tip: "ev",
 k: "13 inç jantlı, hazır AMK motor ve inverterli; takım bu yıl güvenilirliği ve sürücüsüz sürüşü öne koymuş.",
 oz: `SC26, önceki aracın üzerine kurulmuş ve öncelik listesinin başına güvenilirlik ile sürücüsüz sürüş konmuş bir araçtır. Alanın çoğundan ayrılan yanı 13 inç jantta kalmasıdır. Ayrıca, mezun olan üyelerin bilgisini yenilere aktarmak için kurdukları eğitim programını proje hedefi olarak yazmışlar.`,
 tb: {sasi: "Karbon monokok, yüksek dayanım ve yüksek modül elyaf", dinamik: "İtme çubuklu, T biçimli denge çubuğu; 13 inç magnezyum jant", fren: "Brembo kaliper, diskler takım yapımı", aero: "Değer yayımlanmadı", powertrain: "Tekerlek içinde 4 × 35 kW AMK, iki kademeli planet 14,69:1", batarya: "7,02 kWh, 574 V, LiCoO₂, fanlı hava soğutma", elektrik: "Sunucuya aktarılan canlı telemetri", otonom: "1 LiDAR, 2 kamera, havalı acil fren"},
 bol: {
 sasi: `<p>İki tür karbon elyaf birlikte kullanılmış. Yüksek dayanımlı elyaf daha büyük gerilmede kopar, yüksek modüllü elyaf aynı yükte daha az uzar ama daha gevrektir. Darbe alabilecek yerlere ilki, burulma rijitliğini belirleyen yüzeylere ikincisi uygundur. Takımın hangisini nereye koyduğu yayımlanmamış.</p>`,
 dinamik: `<p>Lastik Pirelli 185/40 R13, çapı yaklaşık 478 mm; alanın büyük bölümünde 406 mm'lik 16 inç lastik var. Büyük jant, porya ve frene yer açar ve hazır magnezyum jant (OZ) kullanılabilir. Bedeli daha büyük dönen ve yaysız kütle, ayrıca daha yüksek ağırlık merkezidir: tekerlek merkezi yaklaşık 36 mm yukarı çıkar.</p>
<p>T biçimli denge çubuğu iki külbütörü birbirine bağlar. Tekerlekler birlikte hareket ederken T'nin sapı serbestçe sallanır ve kuvvet üretmez; ters hareket ettiklerinde sap burulur ve yalpaya direnç oluşur.</p>`,
 fren: `<p>Kaliperler Brembo, diskler takım yapımı, ön-arka denge ayarlanabilir. 13 inç jantın içi daha geniş olduğundan hazır yarış kaliperi sığar. Bu, 10 inç jantlı takımların kendi kaliperini yapmasının bir nedenini de açıklar.</p>`,
 powertrain: `<p>Motor, inverter ve denetim yazılımı AMK'nin Formula Student paketinden. Hazır paket, geliştirme süresini ve arıza olasılığını azaltır; takımın güvenilirlik hedefiyle uyumludur. Büyük lastik aynı devirde daha hızlı yol alır, bu yüzden oran 14,69:1 seçilmiş:</p>
<div class="frm">20 000 / 14,69 · π · 0,478 m ≈ 2044 m/dk ≈ 123 km/h</div>
<p>12:1 oran ve 16 inç lastikle 128 km/h bulunuyordu. Oran, tek başına değil lastik çapıyla birlikte anlam taşır.</p>
<p>Soğutma üç ayrı su devresine bölünmüş: inverter, sağ motorlar, sol motorlar. Ayrı devre, en sıcak parçanın suyunu diğerine taşımaz ve bir devredeki kaçak bütün sistemi durdurmaz. Soğutucu olarak yalnızca sade su, hava ya da yağ kullanılabilir (T 7.2.2).</p>`,
 batarya: `<p>7,02 kWh ve 574 V, alanın ortasına yakın değerler. Batarya fanla itilen havayla soğutuluyor. Azami hücre sıcaklığı 60 °C ya da üreticinin sınırıdır (EV 5.8.4); değer 1 s'den uzun aşılırsa AMS kapatma devresini açmalıdır (EV 5.8.10).</p>`,
 elektrik: `<p>Araç verisi pist kenarındaki dizüstü yerine doğrudan bir sunucuya gidiyor; böylece aynı veri birden çok ekrandan izlenebilir. Bunun bedeli internet bağlantısına bağımlılık ve ek gecikmedir. Güvenlikle ilgili hiçbir karar bu bağlantıya bırakılamaz, yalnızca izleme için uygundur.</p>`,
 otonom: `<p>Acil fren sistemi (EBS) havalıdır: tüpteki basınçlı hava, elektrik kesildiğinde yay ve valfle serbest kalıp freni basar. Kural enerjinin elektriksel değil mekanik olarak depolanmasını (T 15.2.1), sistemin 200 ms içinde tepki vermesini ve ortalama 10 m/s²'den fazla yavaşlatmasını ister (T 15.4.1, T 15.4.2).</p>
<p>Direksiyonu bir motor, plastik düz dişliler üzerinden çeviriyor. Fren basıncını iki ayrı sensör ölçüyor; başlangıç denetiminde frenin gerçekten basınç oluşturduğu böyle kanıtlanır (T 15.3.1).</p>`}},

{id: "ft26", t: 230, no: 313, ad: "FT26", takim: "FaSTTUBe", okul: "Berlin Teknik Üniversitesi", ulke: "Almanya", yil: 2026, tip: "ev",
 k: "Çelik boru şasiyle 174 kg: monokok olmadan hafif, dört motorlu araç.",
 oz: `FT26, 21 yıldır çelik boru şasi yapan bir takımın ilk dört tekerden çekişli aracıdır. 174 kg ile karbon monokoklu araçların çoğundan hafiftir. Çelik şasinin aracı kendiliğinden ağır yapmadığını gösterdiği için karşılaştırmada özellikle yararlıdır.`,
 tb: {sasi: "Çelik boru kafes, Docol R8", dinamik: "İtme çubuklu; 16 inç lastik, üç parçalı karbon jant", fren: "200 mm disk, tek parça gövdeli takım yapımı kaliper", aero: "Değer yayımlanmadı", powertrain: "Tekerlek içinde 4 × 34 kW, harmonik redüktör 12,9:1", batarya: "7,5 kWh, 588 V, lityum iyon", elektrik: "Takım yapımı VCU, Wi-Fi HaLow telemetri", otonom: "1 LiDAR; sezon ortasında kamerasız düzene geçiş"},
 bol: {
 sasi: `<p>Docol R8, motor sporları için üretilen yüksek dayanımlı soğuk çekilmiş çelik borudur. Dayanımı yumuşak çelikten yüksektir, elastisite modülü ise aynıdır (yaklaşık 200 GPa). Yani aynı ölçüdeki boru daha büyük yük taşır, ama aynı yükte yine aynı kadar esner. Rijitlik borunun çapından ve kafesin üçgenlerinden gelir.</p>
<p>Kurallar en ince boruyu da sınırlar: et kalınlığı 1,2 mm'nin altındaki ya da atalet momenti 6695 mm⁴'ün altındaki boru yapısal sayılmaz (T 3.2.5). Alaşım sınırlarını aşan çelik için ek test ve belge gerekir (T 3.4.3). Dolayısıyla ağırlık, daha ince borudan çok daha az boruyla ve kısa yük yollarıyla kazanılır.</p>
<p>Çeliğin üretimdeki üstünlüğü kalıp istememesidir. Tasarım geç değişebilir, kazadan sonra boru kesilip kaynatılabilir.</p>`,
 dinamik: `<p>Dağılım tam %50; önde ve arkada 121'er kg (sürücüyle). İz önde ve arkada 1200 mm. Jantlar üç parçalı karbon: göbek değişmeden dış ve iç halkanın genişliği değiştirilebilir, hasarda yalnızca bir parça yenilenir. Tek parça janta göre cıvata ve birleşim ağırlığı ekler.</p>`,
 fren: `<p>200 mm disk ve takım yapımı monoblok kaliper. Monoblok, iki yarımın cıvatayla birleştirilmesi yerine gövdenin tek blok metalden işlenmesidir. Fren basıncı kaliperi iki yana açmaya çalışır; tek parça gövde daha az esner, pedal daha sert hissedilir.</p>`,
 powertrain: `<p>Alandaki dört motorlu araçların çoğu planet redüktör kullanırken FT26 harmonik redüktörle yazılmış. Harmonik redüktörde eliptik bir göbek, ince duvarlı esnek bir dişliyi içten iterek dıştaki dişliyle iki noktada kavratır; diş sayısı farkı oranı belirler. Az parçayla yüksek oran ve neredeyse sıfır boşluk verir. Zayıf yanı esneyen dişlinin yorulması ve yüksek devirdeki verim kaybıdır. Bu tür redüktörler genellikle 30:1 ve üstü oranlarda üretilir; 12,9:1 alışılmadık ölçüde düşüktür, tablodaki adın başka bir redüktörü anlatıyor olması da mümkün.</p>
<p>Üç ayrı ısı değiştirici var: iki yan radyatör çekiş sistemini, arkadaki küçük radyatör klima devresini soğutuyor. Tabloda klimanın neyi soğuttuğu yazmıyor.</p>`,
 batarya: `<p>7,5 kWh ve 588 V (140 seri hücre × 4,2 V). Hafif bir araç için ortancanın üstünde bir kapasite; araç, enerjiyi sürücüsüz sürüş bilgisayarına ve klima devresine de ayırmak zorunda.</p>`,
 elektrik: `<p>Canlı telemetri Wi-Fi HaLow (IEEE 802.11ah) üzerinden. HaLow 1 GHz'in altında, dar kanallarda çalışır. Serbest uzayda yol kaybı frekansın karesiyle arttığından, 868 MHz'deki sinyal 2,4 GHz'e göre yaklaşık 9 dB daha az zayıflar; aynı güçle menzil neredeyse üç kat olur. Buna karşılık hız normal Wi-Fi'dan düşüktür, ama birkaç yüz sensör kanalı için yeterlidir. Kullanılabilecek frekans bandı ülkeye göre değişir.</p>`,
 otonom: `<p>Livox HAP LiDAR 120° × 25° bir alanı 150 m'ye kadar tarar; dönen 360° LiDAR'ların aksine yalnızca öne bakar ve noktaları o alanda yoğunlaşır. Takım, duba haritalama algoritmasını yenileyince sezon ortasında kamerayı bırakıp yalnızca LiDAR'a geçti. Kamera kalkınca kamera ile LiDAR arasındaki hizalama ve zaman eşitleme sorunu da kalktı.</p>`}},

{id: "er26", t: 1219, no: 39, ad: "ER26", takim: "LiU Formula Student", okul: "Linköping Üniversitesi", ulke: "İsveç", yil: 2026, tip: "ev",
 k: "Arkada tek 124 kW motor, zincir ve mekanik diferansiyel. Tek motorlu elektrikli araçların tipik örneği.",
 oz: `ER26 tek motorludur: arkadaki bir Emrax 228, zincirle arka aksı çevirir. Parça sayısı azdır, yazılım daha basittir. Dört motorlu araçlarla farkı görmek için iyi bir karşı örnektir. Takım öncelik listesine güvenilirliği yazmış; araçta sürücüsüz sistem yok.`,
 tb: {sasi: "Çelik boru kafes, Docol R8", dinamik: "İtme çubuklu, yatay amortisör; 16 inç lastik, döküm magnezyum jant", fren: "180 mm disk, ayarlanabilir denge", aero: "Değer yayımlanmadı", powertrain: "Arkada tek 124 kW motor, zincir 3,4:1, tork duyarlı diferansiyel", batarya: "7,8 kWh, 600 V, NMC", elektrik: "Takım yapımı kontrol üniteleri", otonom: "Yok"},
 bol: {
 sasi: `<p>Çelik boru kafes. Tek motor, diferansiyel ve zincir gövdenin arkasına bağlanır; zincir gerginliği iki dişliyi birbirine çeker ve bu kuvveti şasinin taşıması gerekir. Boru kafeste bu bağlantı kaynaklı bir braketle çözülür, monokokta ise duvarın içine metal takviye yerleştirmek gerekir.</p>`,
 dinamik: `<p>Dingil mesafesi 1565 mm, alanın ortancasından ${1565 - orta(ev, "dm")} mm uzun; motor, diferansiyel ve batarya art arda dizildiği için yer gerekir. Sürücüyle ön 135, arka 158 kg: yükün %54'ü arkada. Arkadan çekişli araçta bu istenir, çünkü itiş kuvvetini yalnızca arka lastikler üretir.</p>`,
 fren: `<p>180 mm diskler. Geri kazanım yalnızca arka akstan yapılabilir. 1,5 g'lik frenlemede yükün yaklaşık %80'i öndedir; arka aksın tutunması sınırlı olduğundan geri kazanılabilecek enerji dört motorlu araca göre çok daha azdır.</p>`,
 powertrain: `<p>Emrax 228, eksenel akılı bir motordur: mıknatıslar ve sargılar iç içe iki silindir yerine yan yana iki disk hâlindedir. Kuvvet daha büyük yarıçapta oluştuğundan düşük devirde yüksek tork verir. 6500 rpm'de çalıştığı için 3,4:1 oran yeterlidir ve bu oran tek bir zincirle elde edilir. Tekerlek içi motorlar aynı işi 20 000 rpm ve 12:1 ile yapar.</p>
<p>Motorun gücü 124 kW, izin verilen 80 kW. Fark, motorun sınırda çalışmaması ve ısınmaması için paydır.</p>
<p>Güç iki arka tekerleğe mekanik diferansiyelle dağılır. Açık diferansiyel iki tekerleğe hep eşit tork verir; virajda içteki lastik hafifleyip patinaj yapınca dıştakinin torku da o düzeye iner. ER26'daki tork duyarlı sınırlı kaymalı diferansiyelde helisel ya da konik dişliler yük altında birbirine sürtünür ve torkun fazlasını daha iyi tutunan tekerleğe aktarır. Dört motorlu araçta bu parça yoktur, dağılımı yazılım yapar.</p>
<h4>Tutunma sınırı</h4>
<p>Lastik sürtünme katsayısını 1,6, ağırlık merkezi yüksekliğini 0,3 m kabul edelim (varsayım). Arkadan çekişli araçta en büyük ivme:</p>
<div class="frm">a = μ · g · p_arka / (1 − μ · h / L) = 1,6 · 9,81 · 0,539 / (1 − 1,6 · 0,3 / 1,565) ≈ 12,2 m/s²</div>
<p>Dört tekerden çekişte sınır μ · g = 15,7 m/s²'dir. Fark kalkışta ve viraj çıkışında ortaya çıkar. Yaklaşık 20 m/s'den sonra iki aracı da 80 kW sınırlar ve fark kapanır.</p>`,
 batarya: `<p>Kimya NMC (nikel, mangan, kobalt oksit). Alanın çoğunluğundaki LiCoO₂ hücreler çok yüksek akım verebilen yassı poşetlerdir. NMC hücreler ısıl olarak daha dayanıklı ve genellikle daha uzun ömürlüdür. 7,8 kWh'lik kapasite, 225 kg'lık araca 22 km için kilometre başına 0,35 kWh bırakır.</p>`,
 elektrik: `<p>Kontrol üniteleri takım yapımı; gösterge paneli ve direksiyon çok işlevli. Tek motorda tork dağıtımı olmadığı için araç kontrol yazılımı pedal isteği, güç sınırı ve patinaj denetimine indirgenir.</p>`,
 otonom: `<p>Araçta sürücüsüz sistem yok. Otonom modda koşacak her aracın tam bir otonom sisteme sahip olması gerekir (T 14.1.1); bu araç yalnızca sürücülü etaplara katılır.</p>`}},

{id: "ur04", ek: "ur04", t: 406, no: 216, ad: "UR04", takim: "Uludağ Racing", okul: "Bursa Uludağ Üniversitesi", ulke: "Türkiye", yil: 2017, tip: "cv",
 k: "Uludağ Racing'in 2017'deki benzinli aracı: çelik şasi, Honda 600 cc motor, 242 kg.",
 oz: `UR04, Uludağ Racing'in 2017'de FSG'ye götürdüğü içten yanmalı araçtır. Teknik tablosu FSG sayfasında hâlâ duruyor. UR-07E ile yan yana konunca, aynı takımın benzinliden elektrikliye geçerken neyi değiştirdiği görülebilir. O yılın kurallarına göre yapıldı; bugünkü kurallarla farkları olabilir.`,
 tb: {sasi: "Çelik boru kafes", dinamik: "İtme çubuklu, eğik amortisör; 13 inç Pirelli", fren: "220 mm ön, 200 mm arka disk", aero: "Değer yayımlanmadı", icten: "Honda CBR600RR, 599 cc, 12,2:1, benzin", elektrik: "Su geçirmez kablo demeti, elektropnömatik vites", otonom: "Yok"},
 bol: {
 sasi: `<p>Çelik boru kafes şasi. Boy 2996 mm, en 1518 mm, dingil mesafesi 1530 mm.</p>`,
 dinamik: `<p>Ön iz 1303, arka iz 1270 mm; iki alanın da ortancasından geniş. Geniş iz yanal yük transferini azaltır, ama slalomda aracın dubalar arasında daha çok yana gitmesi gerekir.</p>
<p>Lastikler 13 inç, önde 160, arkada 180 mm genişlikte. Arkanın geniş olması arkadan çekişten gelir: arka lastikler hem yanal kuvveti hem itiş kuvvetini taşır. Aynı aks üzerindeki lastikler aynı olmak zorundadır, ön ve arka farklı olabilir (T 2.7.2).</p>
<p>Sürücüyle ön 140, arka 170 kg; yükün %55'i arkada. Motor ve şanzıman arka aksa yakın olduğu için içten yanmalı araçlarda bu olağandır. Kamber, araya konan ince şimlerle ayarlanıyor: hızlı ve boşluksuz bir yöntem, ayar basamağı şim kalınlığı kadardır.</p>`,
 fren: `<p>Ön disk 220 mm, arka disk 200 mm. Fren torku, balata kuvveti ile etkin yarıçapın çarpımıdır; frende yük öne geçtiği için ön disk büyük tutulmuş. Bu, CAT18x ve FT26'daki 180–200 mm'lik disklerden büyüktür: 13 inç jant buna yer verir, 242 kg'lık araç da daha çok ısı üretir.</p>`,
 icten: `<p>Motor 2008 Honda CBR600RR: dört silindir, 599 cc, sıkıştırma oranı 12,2:1. Tasarım noktaları, en büyük güç 8500 rpm ve en büyük tork 6000 rpm. Aynı motor yolda en büyük gücünü 13 000 rpm'in üstünde verir. Aradaki fark hava kısıtlayıcıdan gelir: emme havasının tamamı 20 mm'lik bir delikten geçmek zorundadır (CV 1.7.2), bu yüzden yüksek devir ek güç üretmez. Takım, torku orta devire taşıyarak pistte sık kullanılan bölgeyi güçlendirmiş.</p>
<p>Vites elektropnömatik: direksiyondaki düğme bir valfi açar, basınçlı hava vites kolunu iter. Sürücü elini direksiyondan çekmez, vites süresi her seferinde aynı olur. Güç zincirle arkaya gider; Drexler marka sınırlı kaymalı diferansiyel, tekerlekler arasındaki hız farkını lamellerin sürtünmesiyle sınırlar.</p>`,
 elektrik: `<p>Kablo demeti IP77 koruma düzeyinde diye yazılmış. IP kodundaki ilk rakam toz, ikincisi su içindir; ilk basamak en çok 6 olduğundan yazılmak istenenin IP67, yani toz geçirmez ve kısa süre suya daldırılmaya dayanıklı, olduğu anlaşılıyor.</p>`}},

{id: "f117", t: 93, no: 399, ad: "F-117", takim: "High Speed Karlsruhe", okul: "Karlsruhe Uygulamalı Bilimler Üniversitesi", ulke: "Almanya", yil: 2023, tip: "cv",
 k: "Tek silindirli 488 cc motor, E85 yakıt ve karbon monokokla 162 kg.",
 oz: `F-117, 2023'teki 27 içten yanmalı aracın en hafifidir. Güç yerine kütleyi seçen yaklaşımın örneği: küçük ve hafif tek silindirli motor, karbon monokok, 16 inç lastik. Motorun yanında sökülebilir bir hibrit sistem de var.`,
 tb: {sasi: "Karbon monokok, alüminyum petek", dinamik: "İtme çubuklu, U biçimli denge çubuğu; 16 inç lastik, karbon jant", fren: "Önde 4, arkada 2 pistonlu takım yapımı kaliper", aero: "Değer yayımlanmadı; yan gövde ve sırt yüzgeci", icten: "Suzuki RMX 450 tabanlı tek silindir, 488 cc, 17:1, E85", elektrik: "9 takım yapımı kontrol ve sensör ünitesi", otonom: "Yok"},
 bol: {
 sasi: `<p>Tabloda yalnızca karbon monokok yazıyor, ayrı bir arka çerçeve belirtilmemiş. İçten yanmalı sınıfta bu azınlıktır (27 aracın ${say(cv, sa("mono"))}'i), çünkü motor titreşir, ısınır ve sık sökülür. Tek silindirli motorun küçük olması arkadaki dar monokok bölümüne sığmasını kolaylaştırır.</p>`,
 dinamik: `<p>162 kg'lık araçta sürücü, toplamın %30'udur. Sürücünün oturuşu ve boyu ağırlık merkezini her ayardan çok etkiler. Ön ve arka iz 1220 mm, dingil mesafesi 1530 mm: 2026'nın elektrikli araçlarıyla aynı ölçüler. Ölçüleri belirleyen, motor türü değil pist ve kurallardır.</p>`,
 fren: `<p>Önde dört pistonlu, arkada iki pistonlu kaliper; ikisi de takım yapımı. 1,5 g'de yükün yaklaşık %80'i önde olduğundan önde iki kat piston alanı mantıklıdır.</p>`,
 icten: `<p>Suzuki RMX 450 motorun hacmi 488 cc'ye çıkarılmış: çap 100 mm, strok 62,1 mm. Tek silindirli motorun kütlesi dört silindirliden belirgin biçimde azdır; bunun karşılığında en büyük gücü düşüktür ve titreşimi fazladır.</p>
<h4>Kısıtlayıcı küçük motora neden daha az zarar verir?</h4>
<p>20 mm'lik delikten geçebilen hava, ses hızına ulaşıldığında yaklaşık 75 g/s'de kalır. 599 cc'lik motor bu akışı 12 500 rpm dolayında ister, 488 cc'lik motor E85'in 19 mm'lik kısıtlayıcısıyla yaklaşık 13 900 rpm'de. F-117 en büyük gücünü 9000 rpm'de verdiği için boğulmaya hiç yaklaşmaz; hacminin elverdiği gücü alır.</p>
<h4>E85 ve 17:1</h4>
<p>E85, yaklaşık %85 etanol içeren yakıttır. Vuruntuya benzinden çok daha dayanıklıdır ve buharlaşırken karışımı daha çok soğutur. Bu, sıkıştırma oranının 17:1'e çıkmasına izin verir. İdeal çevrimde verim 1 − r^(1−γ) ile artar; γ = 1,3 alınırsa 12,2:1 için 0,53, 17:1 için 0,57 bulunur, yani aynı yakıttan yaklaşık %8 fazla iş. Bedeli: E85'in enerjisi litre başına yaklaşık dörtte bir düşüktür, daha büyük depo gerekir ve kısıtlayıcısı 19 mm'dir (CV 1.7.2).</p>
<h4>Hibrit sistem</h4>
<p>Sökülebilir hibrit sistemde elektrik motoru, içten yanmalı motorun zayıf olduğu düşük devirde tork ekler. Kurallar hibrit sistemi alçak gerilim sistemi sayar (CV 5.1.2); 60 V sınırı gücü akımla ödetir. Sökülebilir olması, eklediği kütle kazandırdığından fazlasına mal olursa aracın onsuz yarışabilmesini sağlar (bizim yorumumuz).</p>`,
 elektrik: `<p>Dokuz kontrol ve sensör ünitesi takım yapımı; vites elektropnömatik. Takım elektronik kartların dizgisini de kendisi yapıyor.</p>`}},

{id: "stuttgart23", t: 24, no: 229, ad: "Stuttgart 2023", takim: "Rennteam Uni Stuttgart", okul: "Stuttgart Üniversitesi", ulke: "Almanya", yil: 2023, tip: "cv",
 k: "Baştan işlenmiş Yamaha R6, takım yapımı 4 vitesli şanzıman ve hibrit destek: 194 kg.",
 oz: `Stuttgart takımının 2023 aracı, dört silindirli motordan en fazlasını almaya çalışan yaklaşımın örneğidir. FSG'de içten yanmalı araçların katılabildiği son yıldı ve takım başarımı en üste koydu. (Araç adı tabloda yazmıyor; bu yüzden yılıyla anıyoruz.)`,
 tb: {sasi: "Karbon monokok, arkada çelik boru çerçeve", dinamik: "İtme çubuklu, Multimatic amortisör; 18 inç lastik", fren: "Kaplamalı çelik ve alüminyum yüzer diskler, takım yapımı kaliper", aero: "Değer yayımlanmadı; radyatörler yan kanat üstünde", icten: "Yamaha R6 tabanlı, 599 cc, 14,87:1, E85, 4 vites", elektrik: "MoTeC motor kontrolü, takım yapımı güç aküsü", otonom: "Yok"},
 bol: {
 sasi: `<p>Önde tek parça karbon monokok, arkada 15CDV6 alaşımlı çelikten boru çerçeve. Motor arka çerçeveye bağlanır ve çerçeveyle birlikte ayrılabilir. Dört silindirli motorun ısısı, titreşimi ve bakım sıklığı bu ayrımı mantıklı kılar. 15CDV6 kaynak sonrası dayanımını iyi koruyan bir çeliktir; alaşım sınırlarını aştığından ek belge gerektirir (T 3.4.3).</p>`,
 dinamik: `<p>Dingil mesafesi 1630 mm: 27 aracın en uzunlarından. Uzun araçta hızlanma ve frende öne-arkaya geçen yük azalır (ΔF = m · a · h / L) ve taban altında daha uzun aerodinamik yüzey kalır. Buna karşılık dar virajda daha çok direksiyon açısı gerekir. 18 inç lastik, 16 inçten daha büyük temas yüzeyi ve ısı kapasitesi verir. Takım bu yıl yeni lastik ölçüsüne geçtiğini yazıyor.</p>`,
 fren: `<p>Diskler yüzer: sürtünme halkası göbeğe rijit bağlanmaz, küçük bir boşlukla oturur. Isınan halka genleşirken göbeği zorlamaz ve balataların arasında kendini ortalar. Diskler çelik ve kaplamalı alüminyum olarak iki tür. Alüminyum ısıyı iyi yayar ve hafiftir, ama yumuşaktır; kaplama olmadan aşınır.</p>`,
 icten: `<p>Motor, Yamaha R6 tabanlı 599 cc; sıkıştırma oranı 14,87:1'e yükseltilmiş ve E85 yakıyor. En büyük güç 10 500, en büyük tork 7500 rpm'de. Isı değeri üzerinden bakınca 19 mm'lik kısıtlayıcıdan geçebilen hava ile yakılan E85 yaklaşık 240 kW'lık ısı üretir; motorun verimi %30 ise bu 70 kW dolayında mekanik güç demektir. Elektrikli sınıfın 80 kW sınırıyla aynı düzeydedir.</p>
<p>Şanzıman takım yapımı, dört vitesli ve sıralı. Seri motosiklet şanzımanı altı viteslidir ve 250 km/h'nin üstü için aralıklandırılmıştır; pistteki hızlar bunun yarısına bile ulaşmaz. Dört dar aralıklı vites, motoru güç bandında tutar ve dişli kütlesini azaltır.</p>
<p>Hibrit sistem sökülüp takılabilir. Radyatörlerin yan kanadın üstünde olması, tabana giden havayı bozmadan soğutma sağlar.</p>`,
 elektrik: `<p>Motor kontrolünde MoTeC, hibritte takım yapımı ve hücre dengelemeli alçak gerilim aküsü var. Hücre dengeleme, seri hücrelerin geriliminin zamanla birbirinden uzaklaşmasını önler; dengesiz bir dizide en zayıf hücre bütün dizinin kapasitesini belirler.</p>`}},

{id: "c23", t: 129, no: 270, ad: "C-23 Schneeleopard", takim: "CAT-Racing", okul: "Coburg Uygulamalı Bilimler Üniversitesi", ulke: "Almanya", yil: 2023, tip: "cv",
 k: "Ön yanma odalı Yamaha R6, değişken emme boyu, arka tekerlek yönlendirme: 175 kg.",
 oz: `C-23, dört silindirli motorla 175 kg'a inen bir araçtır. Üç alışılmadık çözümü bir arada taşır: ön yanma odalı ateşleme, sürüş sırasında değişen emme borusu boyu ve arka tekerlek yönlendirme.`,
 tb: {sasi: "Önde karbon ve aramid monokok, arkada ayrık çelik çerçeve", dinamik: "Tabloda çekme çubuğu, görselde ön yaylar burnun üstünde; heave amortisörü, arka tekerlek yönlendirme; 16 inç lastik", fren: "Dört disk, sabit kaliper, ayarlanabilir denge", aero: "Değer yayımlanmadı", icten: "Yamaha R6, 599 cc, 17,1:1, ön yanma odası, değişken emme", elektrik: "Takım yapımı canlı telemetri ve güç dağıtım kartı", otonom: "Yok"},
 bol: {
 sasi: `<p>Önde monokok, arkada ondan ayrılabilen çelik boru çerçeve. Monokok kumaşı karbon ve aramid karışık. Aramid, darbede karbon gibi parçalanmaz, lif lif açılarak enerji yutar ve kırık parçaların dağılmasını önler; rijitliği ise karbondan düşüktür.</p>`,
 dinamik: `<p>Takımın tablosunda çekme çubuğu yazıyor. Yaygın yerleşimi şöyledir: çubuk üst salıncağın ucundan gövdenin altına iner, tekerlek yükselince çekilir. Yalnız çekme taşıyan çubuk burkulmaz, bu yüzden itme çubuğundan ince yapılabilir; yay, amortisör ve külbütör aşağıda kaldığından ağırlık merkezi de alçalır.</p>
<p>Takımın yayımladığı görselde ise ön aks bundan farklı: iki yay ve amortisörleri burnun üstünde, çubuk oradan tekerleğe iniyor. Bu düzende tekerlek yükselince çubuk sıkışır, yani itme çubuğu gibi çalışır. Parçalara erişim kolaydır; karşılığında yay ve külbütör yüksekte durur. Tablo ile görselin neden farklı olduğunu takım açıklamıyor; çekme çubuğu yalnızca arka aksta olabilir (bizim yorumumuz).</p>
<p>Arka tekerlek yönlendirme, arka tekerlekleri birkaç derece çevirir. Düşük hızda önlerle ters yöne dönerse aracın dönüş yarıçapı küçülür, sanki dingil mesafesi kısalmış gibi olur. Kurallar elektrikle çalışan arka yönlendirmeyi mekanik dayamayla en çok 6° ile sınırlar (T 2.8.11).</p>`,
 fren: `<p>Diskler takım yapımı, kaliperler sabit. Sabit kaliperde pistonlar iki yandadır; tek taraflı pistonu olan kayar kalipere göre daha ağırdır ama kızakları olmadığından sıkışmaz ve pedal daha doğrusal hissedilir.</p>`,
 icten: `<p>Yamaha YZF-R6 (RJ05), 599 cc, sıkıştırma oranı 17,1:1 ve kurşunsuz benzin. Benzinle bu oran normalde vuruntuya yol açar. Takımın çözümü ön yanma odalı ateşlemedir (tabloda jet ignition).</p>
<h4>Ön yanma odası nasıl çalışır?</h4>
<p>Buji, ana odanın üstünde, genellikle 1 cm³'ten küçük bir odadadır. Karışım önce orada tutuşur; basınç, alevi küçük deliklerden ana odaya birkaç sıcak jet hâlinde püskürtür. Ana karışım tek bir noktadan değil, aynı anda birçok yerden tutuşur. Yanma çok daha kısa sürer. Vuruntu, alevin ulaşmadığı uçtaki karışımın bekleyip kendiliğinden patlamasıdır; bekleme süresi kısalınca oluşmaya zaman bulamaz.</p>
<h4>Değişken emme boyu</h4>
<p>Emme supabı kapanınca boruda bir basınç dalgası oluşur, borunun açık ucundan yansıyıp geri döner. Supap yeniden açılırken dalga oraya varırsa silindire fazladan hava iter. Dalganın gidiş dönüş süresi boru boyuna bağlıdır; bu nedenle sabit boyda etki yalnızca dar bir devir aralığında görülür. Boru devirle birlikte kısalırsa etki geniş bir aralığa yayılır. En büyük tork 8500, en büyük güç 10 300 rpm'de.</p>`,
 elektrik: `<p>Canlı telemetri, güç dağıtım kartı ve sürücü göstergesi takım yapımı. Güç dağıtım kartı, sigorta ve rölelerin yerini alan yarı iletken anahtarlardan oluşur; her kolun akımını ölçer, arızalı kolu tek başına kapatır ve bunu telemetriye yazar.</p>`}}
];

// ---------------------------------------------------------------- department by department choices
const p = (a, b) => sd(100 * a / b, 0);
window.SECIMLER = [
["sasi", "Şasi", ["sasi"], `
<div data-g="sasi"></div>
<p>Şasi, süspansiyondan gelen kuvvetleri taşır ve sürücüyü korur. İki temel çözüm var.</p>
<h3>Karbon monokok</h3>
<p>Monokokta kabuğun kendisi taşıyıcıdır. Duvar, iki ince karbon levha ile aralarındaki alüminyum petekten oluşur. Duvar eğilirken yükü dıştaki levhalar taşır, petek onları birbirinden uzak tutar ve kaymalarını önler. Eğilme rijitliği, levhaların orta düzleme uzaklığının karesiyle artar:</p>
<ul><li>Toplam 2 mm karbon tek levha olsaydı, birim genişlikte alan atalet momenti 2³ / 12 = 0,67 mm³ olurdu.</li>
<li>Aynı 2 mm iki levhaya bölünüp araya 20 mm petek konursa 2 · 1 · 10,5² ≈ 220 mm³ olur: yaklaşık 330 katı.</li></ul>
<p>Eklenen kütle yalnızca hafif petektir. Bedeli kalıp, fırın ve belgedir: çelik boru dışında her malzeme için eşdeğerlik fiziksel testle kanıtlanmalı (T 3.4.2), serim ve test sonuçları yapısal eşdeğerlik tablosuna (SES) girmelidir (T 3.5.2).</p>
<h3>Çelik boru kafes</h3>
<p>Borular üçgenler oluşturacak biçimde birleşir; böylece yük borulara eğme değil çekme ve basma olarak gelir. Kural en küçük boruyu tanımlar (T 3.2.1), alaşımsız çelikten ve bu ölçülerde yapılan kafes ek malzeme testi istemez. Docol R8 gibi yüksek dayanımlı çelikler daha büyük gerilmeye dayanır, ama elastisite modülleri aynıdır (200 GPa, T 3.2.4). Rijitliği artıran malzeme değil, boru çapı ve üçgenlemedir.</p>
<h3>Monokok gerçekten daha mı hafif?</h3>
<p>Elektrikli alanda monokokların ortancası ${m(ev, sa("mono"))} kg, çelik şasilerin ${m(ev, sa("boru"))} kg. Ama bu fark şasiden gelmiyor olabilir: çelik kullanan ${say(ev, sa("boru"))} araçtan yalnızca ${say(ev, r => r.sasi === "boru" && r.motor === 4)}'ü dört motorlu. Yalnızca dört motorlu araçlara bakınca çelikte ortanca ${m(ev, r => r.sasi === "boru" && r.motor === 4)} kg (${say(ev, r => r.sasi === "boru" && r.motor === 4)} araç), monokokta ${m(ev, r => r.sasi === "mono" && r.motor === 4)} kg (${say(ev, r => r.sasi === "mono" && r.motor === 4)} araç). Örnek küçük, kesin sonuç çıkmaz; ama çelik şasinin tek başına aracı ağır yapmadığı görülüyor.</p>
<h3>Karma şasi</h3>
<p>İçten yanmalı ${cv.length} aracın ${say(cv, sa("karma"))}'unda önde monokok, arkada boru çerçeve var. Motor ısınır, titreşir ve sık sökülür; açık bir arka çerçeve bunu kolaylaştırır. Elektrikli araçta motorlar tekerleklere taşınınca bu ihtiyaç kalkar, monokok arkaya kadar uzar. Trento'nun Kraken'i tersini denedi: önde 3B baskı bağlantılı boru kafes, arkada monokok.</p>`],

["dinamik", "Taşıt dinamiği", ["dinamik"], `
<h3>Dingil mesafesi</h3>
<div data-g="dm"></div>
<p>Kural en az 1525 mm ister (T 2.9.1) ve ${ev.length} aracın ${say(ev, r => r.dm <= 1540)}'i 1540 mm'yi geçmez. Neden herkes sınıra yanaşıyor? Dönüş yarıçapı R olan bir virajda ön tekerleklerin gereken açısı yaklaşık L / R'dir. Skidpad'de yolun ortasında R ≈ 9,1 m'dir (D 4.1.2): 1530 mm'de 9,6°, 1630 mm'de 10,2°. Yarıçap küçüldükçe fark büyür. Kısa araç ayrıca daha az yer kaplayan ve ağırlıkları merkeze toplanmış bir gövde demektir; slalomda yön değiştirmek için gereken tork azalır.</p>
<p>Uzun dingil mesafesinin kazancı, hızlanma ve frende akslar arası yük geçişinin azalmasıdır: ΔF = m · a · h / L. Düzlüklerin 80 m'yi geçmediği pistte bu kazanç genellikle ikinci planda kalır.</p>
<h3>Lastik ve jant</h3>
<p>Lastik çapı belirlenebilen ${say(ev, r => r.lastik)} elektrikli aracın ${say(ev, r => r.lastik === 406)}'ü 16 inç (406 mm) lastik ve 10 inç jant kullanıyor. Küçük tekerlek hafiftir, dönme ataleti düşüktür ve ağırlık merkezini indirir. Bedeli, porya, fren ve motorun 10 inçlik jantın içine sığmak zorunda olmasıdır. Yarıçap küçüldüğü için aynı itiş kuvveti daha az torkla elde edilir, ama aynı hızda tekerlek daha hızlı döner.</p>
<h3>Yaylar: heave ve roll neden ayrılıyor?</h3>
<p>Klasik düzende her tekerleğin bir yayı var. Bu yay iki işi birden belirler:</p>
<ul><li><b>Heave rijitliği:</b> dört yay birlikte aracın çökmesine direnir, 4 · k.</li><li><b>Yalpa rijitliği:</b> bir aksın yayları ½ · k · t² kadar direnç verir.</li></ul>
<p>Tekerlekteki yay sertliği 30 N/mm, iz 1,2 m olsun. Yalpa rijitliği aks başına ½ · 30 000 · 1,44 = 21 600 N·m/rad ≈ 377 N·m/° eder. Araç 100 km/h'de 2000 N bastırma kuvveti üretirse taban 2000 / (4 · 30) ≈ 17 mm çöker. Statik yerden yükseklik en az 30 mm (T 2.2.1) ve taban kuvveti yüksekliğe çok duyarlı olduğundan 17 mm fazladır.</p>
<p>Yayı iki kat sertleştirmek çökmeyi 8 mm'ye indirir, ama yalpa rijitliğini de iki katına çıkarır; o zaman ön ve arka aks arasındaki yalpa dengesi, yani aracın virajda önden mi arkadan mı kayacağı yeniden ayarlanmalıdır. Heave ve roll ayrı yaylarla karşılanınca ikisi birbirinden bağımsız seçilir. ${ev.length} takımın en az ${say(ev, r => r.hr)}'ü tablosunda bu düzeni ya da bir heave elemanını yazmış.</p>
<h3>İtme çubuğu, çekme çubuğu, doğrudan bağlantı</h3>
<p>İtme çubuğu (pushrod) alt salıncaktan yukarı, çekme çubuğu (pullrod) üst salıncaktan aşağı gider; ikisi de yük hareketini bir külbütörle gövde içindeki yaya taşır. Külbütörün kol oranı, tekerlek hareketinin yaya ne kadar geçeceğini belirler. Yay gövdenin içinde kaldığından hava akışını bozmaz. Doğrudan bağlantıda amortisör salıncakla gövde arasındadır: külbütör, çubuk ve yatak eksilir. ${say(ev, r => r.dog)} takım ön aksta bu yolu seçmiş.</p>`],

["fren", "Fren", ["fren"], `
<p>267 kg'lık bir araç (CAT18x ve sürücüsü) 100 km/h'de 103 kJ, 60 km/h'de 37 kJ hareket enerjisi taşır. Bunun hidrolik frene düşen kısmı disklerde ısıya döner.</p>
<h3>Ön ve arka neden farklı?</h3>
<p>Aynı araç 1,5 g ile yavaşlarken öne geçen yük:</p>
<div class="frm">ΔF = m · a · h / L = 267 · 14,7 · 0,3 / 1,53 ≈ 770 N</div>
<p>Durağan hâlde yükün yarısı öndeyken, frende yaklaşık %79'u öne biner. Lastiğin üretebildiği fren kuvveti yüküyle orantılı olduğundan ön frenler işin neredeyse beşte dördünü yapar. Örnekler: UR04'te ön disk 220, arka 200 mm; F-117'de ön kaliper dört, arka kaliper iki pistonlu; BCN arka için kendi küçük kaliperini yapıyor.</p>
<h3>Jant çapı diski sınırlar</h3>
<p>10 inç jantlı araçlarda diskler 180–200 mm'dir, 13 inç jantlı UR04'te 220 mm'ye çıkar. Diskin etkin yarıçapı küçülünce aynı tork için balatayı daha çok bastırmak gerekir. Küçük disk aynı enerjiyi daha az kütleyle yuttuğundan daha çok ısınır.</p>
<h3>Geri kazanım freni küçültmez</h3>
<p>Pedal hareketinin ilk %90'ı hidrolik fren devreye girmeden yalnızca geri kazanıma ayrılabilir (T 6.1.13) ve geri kazanımın güç sınırı yoktur (EV 2.2.3). 100 km/h'den 1,5 g ile frenlemenin gücü 3930 N · 27,8 m/s ≈ 109 kW'tır; bunu geri alabilmek için hem ön tekerleklerde motor hem de bu akımı kabul eden hücreler gerekir. Fren testinde ise çekiş sistemi kapalıyken dört tekerlek yalnızca mekanik frenle kilitlenmelidir (IN 11.1.3). Hidrolik sistem bu yüzden tam boy kalır; geri kazanım enerji kazandırır, ağırlık kazandırmaz.</p>`],

["aero", "Aerodinamik", ["aero"], `
<p>Takımların çok azı aerodinamik değerlerini yayımlar. Eldeki üç kaynak aynı düzeyi gösteriyor:</p>
<div class="tw"><table><thead><tr><th>Araç</th><th>S·C_L</th><th>40 km/h</th><th>60 km/h</th><th>80 km/h</th><th>100 km/h</th></tr></thead><tbody>
<tr><td>CAT15x, taşıt modeli [7]</td><td>3,9 m²</td><td>295 N</td><td>664 N</td><td>1180 N</td><td>1843 N</td></tr>
<tr><td>BCN, akış çözümlemesi [10]</td><td>4,33 m²</td><td>327 N</td><td>736 N</td><td>1308 N</td><td>2045 N</td></tr>
<tr><td>UR-07E, 15,6 m/s'de 640 N [3]</td><td>4,29 m²</td><td>325 N</td><td>731 N</td><td>1299 N</td><td>2029 N</td></tr></tbody></table></div>
<p class="note">Kuvvetler F = ½ · ρ · v² · S·C_L ile ve ρ = 1,225 kg/m³ alınarak hesaplandı. UR-07E'nin S·C_L değeri yayımlanan 640 N'dan geri hesaplandı. BCN tezinde katsayının hangi alana göre verildiği yazmıyor; burada 1 m² kabul edildi.</p>
<h3>Bu kuvvet ne kazandırır?</h3>
<p>Kuvvet hızın karesiyle artar: 40'tan 80 km/h'ye çıkınca dört katına. CAT18x ve sürücüsünün ağırlığı 2620 N'dur; 80 km/h'de 1300 N bastırma, lastiklerin yükünü kütle eklemeden yarı yarıya artırır. Sürtünme katsayısı 1,5 ise yanal ivme sınırı 1,5 g'den kabaca 2,2 g'ye çıkar. (Lastiğin katsayısı yükle biraz düştüğü için gerçek kazanç daha azdır.)</p>
<h3>Yüksek sürükleme neden kabul ediliyor?</h3>
<p>BCN aracında S·C_D yaklaşık 1,77 m²'dir; binek otomobilde bu çarpım 0,6 m² dolayındadır. Gereken güç hızın küpüyle artar: 60 km/h'de 5 kW, 80 km/h'de 12 kW, 100 km/h'de 23 kW, 120 km/h'de 40 kW. Dayanıklılık etabında hızlar çoğunlukla 40–80 km/h arasındadır; sürüklemenin bedeli 80 kW'ın küçük bir bölümüdür, virajdaki kazanç ise her turda onlarca kez alınır. Etabın enerji puanı sürüklemeyi bütünüyle bedava olmaktan çıkarır.</p>
<h3>Kuvvet nerede oluşuyor?</h3>
<p>Aynı akış çözümlemesinde ön kanat ve taban, birim sürükleme başına arka kanadın yaklaşık üç katı bastırma üretiyor. Ayrıntılı tablo <a href="#a-cat15x">CAT15x ve CAT16x sayfasında</a>. Kurallar kanatların yerini de sınırlar: ön tekerleklerin önünde 350 mm, sürücünün kafa desteğinin arkasında 1100 mm yükseklik (T 8.2.1) ve yere değen etek yasağı (T 2.2.2).</p>`],

["powertrain", "Powertrain", ["powertrain"], `
<div data-g="motor"></div>
<h3>80 kW sınırı varken neden 140 kW motor?</h3>
<p>Bataryadan en çok 80 kW çekilebilir (EV 2.2.1). Elektrikli alanın ortancası ise ${sd(orta(ev, "kurulu"), 0)} kW kurulu motor gücü. Üç nedeni var:</p>
<ul><li><b>Yük eşit dağılmaz.</b> Hızlanırken arka, virajda dış tekerlekler yüklenir. O anda tutunan tekerleğe 20 kW'ın üzerinde güç verebilmek gerekir.</li>
<li><b>Geri kazanım sınırsızdır.</b> 100 km/h'den sert frende 100 kW'ın üstünde güç açığa çıkar.</li>
<li><b>Isı.</b> Sınırın altında çalışan motor daha serin kalır ve torkunu etabın sonuna kadar korur.</li></ul>
<h3>Bir motor mu, dört motor mu?</h3>
<div class="tw"><table><thead><tr><th></th><th>Arkada tek motor</th><th>Tekerlek içinde dört motor</th></tr></thead><tbody>
<tr><td>Hızlanmada tutunma</td><td>Yalnızca arka lastikler, yaklaşık 1,2 g</td><td>Dört lastik, yaklaşık 1,6 g</td></tr>
<tr><td>Virajda tork dağılımı</td><td>Mekanik diferansiyel</td><td>Yazılım; her tekerlek ayrı</td></tr>
<tr><td>Geri kazanım</td><td>Yükün azaldığı arka akstan</td><td>Yükün %80'inin bindiği ön akstan da</td></tr>
<tr><td>Yaysız kütle</td><td>Düşük, motor gövdede</td><td>Yüksek; CAT15x'te tekerlek başına yaklaşık 13 kg</td></tr>
<tr><td>Parça ve yazılım</td><td>1 inverter, zincir, basit denetim</td><td>4 inverter kanalı, 4 redüktör, tork dağıtım yazılımı</td></tr></tbody></table></div>
<p class="note">İvme değerleri μ = 1,6 ve ağırlık merkezi 0,3 m kabulüyle; hesabı <a href="#a-er26">ER26 sayfasında</a>.</p>
<p>Dört motorlu düzen kütlede de geride değil: ortanca ${m(ev, mo(4))} kg, tek motorlularda ${m(ev, mo(1))} kg. Bu, dört motorun hafif olduğunu göstermez; dört motorlu araç yapabilen takımların genellikle daha deneyimli ve daha çok kaynaklı olduğunu gösterir.</p>
<h3>Dişli oranı</h3>
<p>Motor gücü devir ile torkun çarpımıdır. Küçük motor yüksek güce ancak yüksek devirle ulaşır; bu yüzden tekerlek içi motorlar 20 000 rpm'e çıkar ve 10–15:1 redüktör ister. Büyük çaplı Emrax ise 6500 rpm'de çalışır, 3–5:1 yeter. Oran seçimi, tekerlek torku ile son hız arasında bir paylaşımdır:</p>
<div data-g="oran"></div>
<p>Kısa düzlüklü pist etaplarında hız çoğunlukla 110 km/h'nin altında kalır; 75 m'lik hızlanma etabının (D 5.1.1) sonunda biraz üstüne çıkılabilir. 125 km/h'nin çok üstünde kuramsal son hız, kullanılmayan tork demektir. BCN üç yılda 9,05:1'den 12:1'e bu yüzden geçmiş olmalı (bizim yorumumuz).</p>
<h3>İnverter</h3>
<p>İnverter, bataryanın doğru akımını saniyede on binlerce kez açıp kapatarak motorun istediği üç fazlı akıma çevirir. Silisyum karbür (SiC) MOSFET'ler, klasik silisyum IGBT'lere göre anahtarlama başına daha az enerji kaybeder. Aynı ısıl bütçeyle daha yüksek anahtarlama frekansı kullanılabilir; bu da 20 000 rpm'de dönen motorun akımını daha düzgün yapar.</p>`],

["batarya", "Batarya", ["batarya"], `
<h3>Kapasite</h3>
<div data-g="kwh"></div>
<p>Dayanıklılık etabı yaklaşık 22 km'dir (D 7.1.3). Ortalama 55 km/h ile 24 dakika sürer. Alanın ortancası olan ${sd(orta(ev, "kwh"), 2)} kWh bu süreye yayılırsa ortalama 18 kW eder; anlık sınır 80 kW olsa da batarya, etabın tamamında bunun dörtte birinden azını verebilir. Takımların çoğunun 6,5–8 kWh'te buluşması bundandır: daha küçüğü bitiremez ya da yavaşlatır, daha büyüğü her virajda taşınır. Geri kazanılan enerjinin %90'ı harcanandan düşülür (D 7.9.5).</p>
<h3>Gerilim</h3>
<div data-g="v"></div>
<p>${ev.length} aracın ${say(ev, r => r.v >= 570)}'i 570 V ve üstünde. Güç gerilim ile akımın çarpımıdır: 80 kW için 600 V'ta 133 A, 400 V'ta 200 A gerekir. Kablo ve bağlantılardaki ısı akımın karesiyle arttığından 400 V'taki kayıp 2,25 katıdır; ayrıca kalın kablo daha ağırdır.</p>
<p>Üst sınır 600 V'tur (EV 4.1.1). ${say(ev, r => r.v > 600)} takım tablosuna 600 V'un üstünde değer yazmış, en yükseği ${sd(Math.max(...ev.map(r => r.v)), 0)} V. Bunlar büyük olasılıkla hücrelerin 4,2 V'a kadar doldurulduğu kuramsal değerdir; yarışmada dolum sınırın altında kesilmelidir.</p>
<h3>Bölme sayısı kendiliğinden çıkar</h3>
<p>Bir bölme en çok 120 V, 6 MJ ve 12 kg olabilir (EV 5.3.4). 4,2 V'luk hücreden en çok 28'i seri bağlanabilir (117,6 V). 6 MJ, 1,67 kWh'tir; 7,2 kWh'lik batarya en az beş bölme ister. 600 V'a yakın bir dizi de 120 V sınırından beş ya da altı bölme çıkarır. İki sınır birbirine yakın olduğu için alandaki bataryaların çoğu beş ya da altı bölmelidir (bölme sayıları yayımlanmıyor, bu bizim hesabımız).</p>
<h3>Hücre kimyası</h3>
<p>Araçların yarısından fazlası LiCoO₂ (lityum kobalt oksit) yazmış. Bunlar genellikle yüksek akım için üretilmiş yassı poşet hücrelerdir. NMC ve NCA, kobaltın bir bölümünü nikel ve mangan ya da alüminyumla değiştirir; kilogram başına enerjileri yüksektir. Poşet hücre metal kılıf taşımadığı için hafiftir ama şişer ve mekanik yüke dayanmaz, bu yüzden tutma biçimi kurala bağlanmıştır (EV 5.5.12).</p>`],

["icten", "İçten yanmalı motor", ["icten"], `
<div data-g="silindir"></div>
<p class="note">Veriler 2023'ten: FSG'de içten yanmalı araçların teknik tablosu en son o yıl yayımlandı. Sınıf 2027 kural kitabında hâlâ var; hangi yarışmanın kabul ettiği o yarışmanın kendi sayfasından öğrenilmelidir.</p>
<h3>Hava kısıtlayıcı gücü belirler</h3>
<p>Motor en çok 710 cm³ olabilir (CV 1.1.1) ve bütün emme havası tek bir delikten geçer: benzinde 20 mm, E85'te 19 mm (CV 1.7.2). Deliğin en dar yerinde hava ses hızına ulaşınca akış artık artmaz. 20 mm için bu sınır, 20 °C ve deniz seviyesinde yaklaşık 75 g/s'dir.</p>
<ul><li>Güç karışımında 12,5 kg havaya 1 kg benzin yakılır: saniyede 6 g benzin.</li><li>Benzinin ısı değeri 43 MJ/kg: yaklaşık 260 kW ısı.</li><li>Motor bunun %30'unu işe çevirirse yaklaşık 78 kW kalır.</li></ul>
<p>Hangi motor seçilirse seçilsin üst sınır budur. Elektrikli sınıftaki 80 kW sınırıyla aynı düzeyde olması iki sınıfı karşılaştırılabilir kılar.</p>
<h3>Tek silindir mi, dört silindir mi?</h3>
<p>Dört silindirli 600 cc, kısıtlayıcının sınırını yaklaşık 12 500 rpm'de doldurur, yani tavana yaklaşabilir. Tek silindirli 450–500 cc tavana ulaşamaz ama hafiftir. Alandaki ortancalar bunu yansıtıyor: tek silindirlilerde ${m(cv, r => r.sil === 1)} kg, dört silindirlilerde ${m(cv, r => r.sil === 4)} kg. Kısa düzlüklü pistte 50 kg'lık fark, düzlükteki güç eksiğini büyük ölçüde kapatır.</p>
<h3>E85</h3>
<p>${cv.length} aracın ${say(cv, r => r.yakit === "E85")}'si E85 kullanıyor. Vuruntuya dayanıklı olduğundan sıkıştırma oranını 14–17:1'e çıkarmaya izin verir; karşılığında kısıtlayıcı küçülür ve yakıt hacmi artar. Hesabı <a href="#a-f117">F-117 sayfasında</a>.</p>
<h3>Ses sınırı ve strok</h3>
<p>Gürültü testi devri, ortalama piston hızının 15,25 m/s olduğu devirdir (CV 3.2.1). 42,5 mm stroklu CBR600RR'da bu yaklaşık 11 000 rpm, 62,1 mm stroklu F-117'de 7500 rpm'dir. Uzun stroklu tek silindirli motor daha düşük devirde sınanır, ama her patlaması daha büyük olduğundan susturucusu da büyük olur.</p>`],

["elektrik", "Elektrik ve telemetri", ["elektrik", "yazilim"], `
<p>Tablolarda en çok tekrarlanan sözcük “takım yapımı”. Hazır bir motor kontrol ünitesi satın alınabilir; araca özgü olan ise sensör kartları, kapatma devresi, batarya yönetimi ve göstergedir. Kendi kartını yapan takım kablo sayısını, konnektörü ve hata davranışını kendisi belirler; karşılığında testini de kendisi yapar.</p>
<h3>Merkezi ve dağıtık mimari</h3>
<p>Merkezi düzende bütün sensör kabloları tek kontrolcüye gelir: yazılım tek yerdedir, demet kalın ve ağırdır. Dağıtık düzende ön, arka ve batarya bölgelerindeki kartlar sensörleri yerinde sayısala çevirip CAN hattına yazar. Analog kablolar kısalır, inverterin gürültüsünden daha az etkilenir. AQUILA bu düzeni CAN FD ile kuruyor. Bedeli, kart sayısı kadar yazılım sürümü ve hattın yük hesabıdır.</p>
<h3>Telemetri</h3>
<p>Seçimler araçtan araca değişiyor: FT26 1 GHz altındaki Wi-Fi HaLow'u, SC26 sunucuya aktarımı, C-23 kendi yaptığı canlı telemetriyi kullanıyor. Belirleyici olan üç sayıdır: gereken veri hızı, pistin en uzak noktası ve gecikme. Bağlantı koptuğunda veri kaybolmasın diye kayıt her zaman araçta tutulur, radyo yalnızca kopyasını taşır.</p>
<h3>Alçak gerilim beslemesi</h3>
<p>24 V'luk sistem, aynı güçte 12 V'un yarısı kadar akım çeker. CAT18x alçak gerilimi DC/DC dönüştürücüyle çekiş bataryasından besliyor. Dönüştürücü iki sistemi galvanik olarak ayırmalıdır; yalıtım izleme cihazı (IMD) bu ayrımın bozulduğunu saptar.</p>`],

["otonom", "Otonom sistem", ["otonom"], `
<p>2026'daki örneklerden dördü sürücüsüz de yarışabiliyor. Otonom modda koşacak araçta tam bir otonom sistem bulunmalıdır (T 14.1.1).</p>
<h3>Algılama: LiDAR, kamera ya da ikisi</h3>
<p>LiDAR uzaklığı doğrudan ölçer, ışıktan az etkilenir, ama rengi vermez. Pistte sol sınır mavi, sağ sınır sarı dubayla çizildiğinden renk değerlidir. Kamera rengi görür; uzaklığı hesapla çıkarır ve güneşte ya da gölgede hata yapar. AQUILA ve SC26 ikisini birleştiriyor. CAT18x ve FT26 yalnızca LiDAR kullanıyor; CAT18x sol ve sağ sınırı dubaların diziliminden çıkarıyor. Tek sensör, iki sensörü uzayda ve zamanda hizalama işini ortadan kaldırır.</p>
<h3>Hesap süresi mesafe demektir</h3>
<p>15 m/s'de her 100 ms gecikme 1,5 m yoldur. Algılama, konumlama, yol planlama ve denetim sırayla çalıştığı için süreleri toplanır. CAT15x'in denetleyicisi en az 40 Hz'de çalışıyor. Zamanla değişen doğrusal model, doğrusal olmayan modele göre daha az hesap ister; CAT18x bu yönde değişti.</p>
<h3>Durma her şeyden önce gelir</h3>
<p>Acil fren sistemi, elektrik kesildiğinde kendiliğinden fren yapmalıdır (T 15.2.1). Bu nedenle enerji sıkıştırılmış gazda ya da yayda tutulur ve elektrik yalnızca onu geride tutmak için harcanır. Tepki süresi en çok 200 ms (T 15.4.1), ortalama yavaşlama 10 m/s²'den fazla (T 15.4.2) olmalıdır.</p>`]
];
}
