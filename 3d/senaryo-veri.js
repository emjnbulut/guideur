// Fault scenarios: what happens, in which order, by which rule (FS Rules 2027 v1.1), and the small simulation behind the numbers.
// No browser needed: node can import and test this file. Every value on screen is a function of the scenario time t.
// The example battery: 95 cells in series, full 95 x 4,2 = 399 V, resistance 0,08 ohm with cables. VB = open circuit voltage (a scenario may set its own VB).
export const DT = .002, VB = 392, VMAX = 400, ESIK_V = 60, RI = .08, SERI = 95;
// current for a given power: P = I (VB - RI I)
export const akim = (P, vb = VB) => (vb - Math.sqrt(vb * vb - 4 * RI * P * 1000)) / (2 * RI);
const M = 300, TAU = .75, {min, max, exp, sin, abs, round, PI} = Math;
export const fmt = (x, d = 0) => x.toFixed(d).replace('.', ',');
const ms = s => fmt(s * 1000) + ' ms';

// ---------- groups: sorted by what the fault leads to ----------
export const GRUP = [
  ['sdc', 'Kapatma devresi açılır', 'Akü araçtan ayrılır. Sebep giderilince devre tekrar kapanabilir.'],
  ['guc', 'Yalnız motor gücü kesilir', 'Yüksek gerilim açık kalabilir.'],
  ['kilit', 'Kapatma devresi açılır ve kilitlenir', 'Kilidi sürücü açamaz, araç başındaki biri elle açar.'],
  ['role', 'Akü bağlanırken ve ayrılırken', 'Rölelerin kendisi arızalıysa ne olur?'],
  ['as', 'Sürücüsüz araç', 'Fren yapacak sürücü yoktur.']
];

// ---------- the shutdown circuit, in the order of figure 21 of the rules ----------
export const HALKA = {
  lvms: ['LVMS', 'Alçak gerilim ana şalteri'], bspd: ['BSPD', 'Fren tutarlılık devresi'], imd: ['IMD', 'Yalıtım izleme cihazı'], ams: ['AMS', 'Akü yönetim sistemi'],
  buton: ['Acil butonlar', 'Kokpit, sol ve sağ durdurma butonu'], res: ['RES', 'Uzaktan acil durdurma alıcısı'], atalet: ['Atalet anahtarı', 'Çarpmayı algılayan anahtar'], bots: ['BOTS', 'Fren pedalı aşırı yol anahtarı'],
  hvd: ['HVD ve soketler', 'Yüksek gerilim soketlerindeki kilit kontağı'], ecu: ['ECU rölesi', 'Kontrol ünitesinin kendi rölesi (takım ekler)'], tsms: ['TSMS', 'Yüksek gerilim ana şalteri']
};
export const zincir = sc => ['lvms', 'bspd', 'imd', 'ams', 'buton', ...(sc.halka === 'res' ? ['res'] : []), 'atalet', 'bots', 'hvd', ...(sc.halka === 'ecu' ? ['ecu'] : []), 'tsms'];

export const ASAMA = ['Başlangıç', 'Arıza', 'Algılama', 'Kesme', 'Boşalma', 'Yeniden başlatma'];

// ---------- simulation ----------
// step(t, st, v) gives {P kW, bar, dec m/s2, V, I, x}. st.sdc = time the shutdown circuit opens, st.air = relays open, st.green = below 60 V
export function sim(sc) {
  const N = round(sc.T / DT), R = new Array(N + 1), st = {sdc: null, air: null, green: null, dur: null};
  const vb = sc.VB ?? VB; let v = sc.v0 / 3.6, s = 0, Vdc = sc.V0 ?? vb, Vair = null;
  for (let i = 0; i <= N; i++) {
    const t = i * DT, c = sc.step(t, st, v), P = st.sdc != null ? 0 : max(0, c.P || 0);
    if (st.sdc != null && st.air == null && t >= st.sdc + (sc.gecikme ?? .1)) st.air = t;
    let I = 0;
    if (st.air == null) { I = c.I ?? akim(P, vb); Vdc = c.V ?? vb - RI * I; }
    else { if (Vair == null) Vair = Vdc; Vdc = Vair * exp(-(t - st.air) / TAU); }
    if (st.air != null && st.green == null && Vdc <= ESIK_V) st.green = t;
    const bar = c.bar || 0, surt = v > .01 ? .66 * v * v / M + .15 : 0;
    let a = min(8.5, P * 1000 * .92 / (M * max(v, 3))) - bar / 30 * 10 - surt - (c.dec || 0);
    if (v <= 0 && a < 0) a = 0; const v1 = max(0, v + a * DT); if (v > 0 && v1 === 0 && st.dur == null && t > .5) st.dur = t; v = v1; s += v * DT;
    R[i] = {t, v: v * 3.6, s, a: v > 0 ? a : 0, P, V: Vdc, I, bar, ...c.x};
  }
  return {R, st};
}

// ---------- steps that many scenarios share ----------
const aid = (st, g) => ({t: st.air, a: 3, b: 'Akü röleleri açılıyor', p: `Rölelerin (AIR) bobinini kapatma devresi besler. Akım kesilince yaylar kontakları ayırır ve akü araçtan kopar. ${g || `Kural en fazla 250 ms gecikmeye izin verir; burada ${ms(st.air - st.sdc)}.`}`, k: ['EV 6.1.1', 'EV 6.1.5', 'EV 5.6.3'], c: 'air'});
const yesil = (st, son) => ({t: st.green, a: 4, b: 'Gerilim boşalıyor, TSAL yeşile dönüyor', p: `İnverterin kondansatörlerinde hâlâ enerji var. Boşaltma direnci gerilimi ${fmt(st.green - st.air, 1)} saniyede 60 V'un altına indiriyor (sınır 5 s). ${son || 'Tepe lambasında kırmızı sönüyor, yeşil yanıyor.'}`, k: ['EV 6.1.5', 'EV 4.10.3', 'A 6.9.1'], c: 'tsal'});
const ACILIS = 'Devre kapansa bile yüksek gerilim kendiliğinden gelmez. Sürücü önce yüksek gerilimi, sonra frene basarak sürüşe hazır modunu (R2D) yeniden açar.', AK = ['EV 4.11.4', 'EV 4.11.7'];
const KILIT = isik => `Açılma durumu programsız bir devreyle kilitli. Kilidi araç başındaki, sürücü olmayan biri elle açar; o ana kadar “${isik}” ışığı yanık kalır.`;
const yavasla = (t, t0, b = 14) => t > t0 ? min(b, (t - t0) * 30) : 0; // driver brakes gently
const OLC_V = {k: 'V', ad: 'Yüksek gerilim', b: 'V', min: 0, max: 450, esik: [[ESIK_V, '60 V']], renk: 'hv'}, OLC_I = {k: 'I', ad: 'Akü akımı', b: 'A', min: 0, max: 160, renk: 'hv'};

// ---------- the scenarios ----------
// olc: the measured value beside the part. k = column, esik = limit, sure = time the limit must be exceeded, bas = st key where that time starts
export const SENARYO = [
{id: 'buton', grup: 'sdc', ad: 'Acil butona basılıyor', halka: 'buton', T: 9, v0: 60, gecikme: .1, parca: 'buton_kokpit', sinyal: [],
  ozet: 'En basit durum: bir insan devreyi kendi eliyle açıyor. Diğer arızaların hepsi bu zincirin aynısını kullanır.',
  bilgi: {alg: 'İnsan', esik: 'Butona basılması', sure: 'Anında', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Buton elle çekilir'},
  step(t, st) { if (t >= 3 && st.sdc == null) st.sdc = st.ariza = t; return {P: 9, bar: yavasla(t, 3.5), x: {}}; },
  adim: st => [
    {t: 0, a: 0, b: 'Her şey yolunda', p: 'Kapatma devresi (SDC) kapalı bir zincirdir. Zincirden geçen alçak gerilim, akü rölelerini kapalı tutar.', c: 'yan'},
    {t: st.ariza, a: 1, b: 'Sürücü yanık kokusu alıp kokpit butonuna basıyor', p: 'Üç acil buton var: kokpitte, solda ve sağda. Hepsi aynı zincirin üzerindedir; hangisine basılırsa basılsın sonuç aynıdır.', k: ['T 11.4.1', 'T 11.4.3', 'T 11.4.4'], c: 'buton_kokpit'},
    {t: st.ariza + .002, a: 2, b: 'Zincir butonun olduğu yerde kopuyor', p: 'Buton mekaniktir, arada yazılım veya elektronik güç katı yoktur. Butondan sonraki bütün halkalar o anda enerjisiz kalır.', k: ['T 11.4.2', 'EV 6.1.10'], c: 'genis'},
    aid(st), yesil(st),
    {t: 8.4, a: 5, b: 'Tekrar sürmek için', p: `Buton çekilip veya çevrilip bırakılır. ${ACILIS}`, k: ['T 11.4.2', ...AK], c: 'son'}],
  neden: [['Neden zincir, neden tek tek kablo değil?', 'Bütün güvenlik elemanları seri bağlıdır ve akü rölelerinin bobin akımı hepsinin içinden geçer. Seri devrede tek bir halkanın açılması akımı her yerde keser. Bu yüzden hangi elemanın açtığını bilmeye gerek kalmadan sonuç aynıdır: röle bırakır.'],
    ['Neden enerji kesilince güvenli?', 'Röleler “normalde açık” tiptir: yay kontakları ayırır, bobin akımı ise birleştirir. Kablo kopsa, sigorta atsa veya alçak gerilim bitse de bobin akımsız kalır ve akü ayrılır. Yani arızanın varsayılan sonucu güvenli taraftır (EV 5.6.3, EV 6.1.7).'],
    ['Neden üç buton?', 'Kokpitteki, bağlı sürücünün ulaşabileceği yerdedir. Yandakiler sürücünün baş hizasındadır; araca hangi taraftan yaklaşılırsa yaklaşılsın görevli birine uzanabilir.']],
  grafik: []},

{id: 'bspd', grup: 'sdc', ad: 'Gaz takılı, sürücü frene basıyor', halka: 'bspd', T: 9.6, v0: 45, gecikme: .1, parca: 'bspd', sinyal: ['fren-bspd', 'akim-bspd'],
  ozet: 'Gaz pedalı basılı kalıyor. İki pedal sensörü de aynı değeri verdiği için yazılım arıza görmüyor; bağımsız bir devre görüyor.',
  bilgi: {alg: 'BSPD (fren tutarlılık devresi)', esik: 'Sert fren (en çok 30 bar) ve en az 5 kW', sure: '500 ms', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'LVMS kapatılıp açılır veya koşul 10 s yok olur'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = t; const bar = t < 3.7 ? 0 : min(28, (t - 3.7) * 190); if (st.sdc == null) { if (bar >= 25) { st.b ??= t; if (t - st.b > .5) st.sdc = t; } } return {P: t < 3 ? 15 : 24, bar: st.dur ? 0 : bar, x: {}}; },
  olc: [{k: 'bar', ad: 'Fren basıncı', b: 'bar', max: 40, esik: 25, sure: .5, bas: 'b'}, {k: 'P', ad: 'Motor gücü', b: 'kW', max: 40, esik: 5}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Sürücü virajdan önce gaza basıyor. Motorlara 15 kW güç gidiyor.', c: 'yan'},
    {t: 3, a: 1, b: 'Gaz pedalı basılı kalıyor', p: 'Pedalın mekanizması takıldı. İki pedal sensörü de aynı konumu ölçüyor, bu yüzden aralarında fark yok. Kontrol ünitesi bunu sürücünün isteği sanıyor.', k: ['T 11.8.9'], c: 'apps'},
    {t: st.b, a: 2, b: 'Sürücü sert frene basıyor', p: 'Fren basıncı 25 barı geçti, motorlara ise hâlâ 24 kW gidiyor. BSPD bu iki sinyali doğrudan kendi sensörlerinden alıyor ve süreyi saymaya başlıyor.', k: ['T 11.6.1', 'T 11.6.5', 'T 11.6.6'], c: 'bspd'},
    {t: st.sdc, a: 3, b: 'BSPD kapatma devresini açıyor', p: 'İki koşul birlikte 500 ms sürdü. BSPD programsız bir devredir: karşılaştırıcı ve zamanlayıcı, kendi rölesini bıraktırıyor.', k: ['T 11.6.1', 'T 11.6.2', 'EV 6.1.9'], c: 'genis'},
    aid(st), yesil(st),
    {t: 9.2, a: 5, b: 'Tekrar sürmek için', p: `BSPD, ana şalter (LVMS) kapatılıp açılana kadar devreyi açık tutar; koşul 10 s yoksa kendini de sıfırlayabilir. ${ACILIS}`, k: ['T 11.6.1', ...AK], c: 'son'}],
  neden: [['Neden ayrı ve programsız bir devre?', 'Kontrol ünitesinin yazılımı da bozulabilir. BSPD o yazılıma güvenmez: basıncı ve akımı kendi ölçer, kartında başka görev yoktur ve sinyaller ona başka bir cihazdan geçmeden gelir (T 11.6.4). Yani motor kontrolü ne yaparsa yapsın son sözü söyler.'],
    ['Neden 500 ms?', 'Pedal değiştirirken iki ayak kısa süre çakışabilir, basınç sinyali de anlık sıçrayabilir. Süre bu kısa çakışmaları eler. Yarım saniyeden uzun süren birliktelik ise arıza sayılır.'],
    ['Eşikler nasıl seçilir?', 'Fren eşiği, tekerlekler kilitlenmeden önce ve en çok 30 barda olmalıdır. Güç eşiği, en yüksek gerilimde 5 kW’a karşılık gelen akımdır: 400 V için 5000 / 400 = 12,5 A. Gerilim düştükçe aynı akım daha az güç demektir, yani devre güvenli tarafta kalır.']],
  grafik: [{k: 'bar', ad: 'Fren basıncı', b: 'bar', min: 0, max: 40, esik: [[25, 'eşik 25 bar']]}, {k: 'P', ad: 'Motor gücü', b: 'kW', min: 0, max: 40, esik: [[5, '5 kW']]}]},

{id: 'basinc', grup: 'sdc', ad: 'Fren sensörünün kablosu kopuyor', halka: 'bspd', T: 9, v0: 50, gecikme: .1, parca: 'frenbas', sinyal: ['fren-bspd', 'akim-bspd'],
  ozet: 'Ölçüm kaybolunca devre en kötü durumu varsayıyor: sanki sert frene basılmış gibi davranıyor.',
  bilgi: {alg: 'BSPD (fren tutarlılık devresi)', esik: 'Sinyal yok, en kötü değer sayılır', sure: '500 ms', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Kablo onarılır, LVMS kapatılıp açılır'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = st.b = t; if (st.b != null && st.sdc == null && t - st.b > .5) st.sdc = t; const bar = yavasla(t, 4); return {P: 14, bar, x: {sinyal: t < 3 ? .5 + bar * .1 : 0}}; },
  olc: [{k: 'sinyal', ad: 'Basınç sinyali', b: 'V', d: 1, max: 5, esik: .5, ters: 1, sure: .5, bas: 'b'}, {k: 'P', ad: 'Motor gücü', b: 'kW', max: 40, esik: 5}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Fren basınç sensörü 0,5 V veriyor: pedala basılmıyor. Sensör sağlamken bile hiç 0 V vermez.', c: 'yan'},
    {t: 3, a: 1, b: 'Sensör kablosu titreşimle kopuyor', p: 'Sinyal 0 V’a düştü. Bu değer geçerli aralığın (0,5 V ile 4,5 V arası) dışında olduğu için kopukluk ayırt edilebiliyor.', k: ['T 11.9.2'], c: 'frenbas'},
    {t: 3.02, a: 2, b: 'BSPD en kötüsünü varsayıyor', p: 'Kesik sinyal “sert fren yapılıyor” kabul edilir. Motorlara o anda 14 kW gittiği için iki koşul birden oluştu ve süre işlemeye başladı.', k: ['T 11.6.7', 'T 11.6.8'], c: 'bspd'},
    {t: st.sdc, a: 3, b: 'BSPD kapatma devresini açıyor', p: 'Fren pedalına hiç basılmadığı hâlde 500 ms sonra zincir açıldı. Bozuk bir güvenlik sensörüyle sürüşe devam edilemiyor.', k: ['T 11.6.2'], c: 'genis'},
    aid(st), yesil(st),
    {t: 8.6, a: 5, b: 'Tekrar sürmek için', p: `Kablo onarılmadan motorlara 5 kW verildiği anda devre yine açılır. Onarımdan sonra LVMS kapatılıp açılır. ${ACILIS}`, k: ['T 11.6.1', ...AK], c: 'son'}],
  neden: [['Neden sinyal yok diye “fren yok” denmiyor?', 'Öyle olsaydı kablosu kopmuş bir sensörle araç yıllarca sorunsuz görünür, BSPD gerçekten gerektiği gün çalışmazdı. En kötü değeri varsaymak gizli arızayı görünür yapar.'],
    ['Kopukluk nasıl ayırt edilir?', 'Sensörler 0 ile 5 V arasını tam kullanmaz; örneğin 0,5 V ile 4,5 V arasında çalışır. 0 V şasiye kısa devre veya kopukluk, 5 V beslemeye kısa devre demektir. T 11.9.2 bu tek arızaların her birinin güvenli duruma götürmesini ister.'],
    ['Muayenede nasıl denenir?', 'Her sensör hattı ayrı ayrı kesilebilir olmalıdır (T 11.6.7). Görevliler hattı söküp devrenin açıldığını görmek ister.']],
  grafik: [{k: 'sinyal', ad: 'Basınç sensörü sinyali', b: 'V', d: 1, min: 0, max: 5, esik: [[.5, 'en düşük sağlam değer']]}, {k: 'P', ad: 'Motor gücü', b: 'kW', min: 0, max: 40, esik: [[5, '5 kW']]}]},

{id: 'bots', grup: 'sdc', ad: 'Fren hidroliği kaçırıyor', halka: 'bots', T: 9.4, v0: 65, gecikme: .1, parca: 'bots', sinyal: [],
  ozet: 'Ön fren devresi basınç tutmuyor, pedal dibe iniyor. Pedalın sonundaki anahtar devreyi açıyor, arka devre fren yapmayı sürdürüyor.',
  bilgi: {alg: 'BOTS (pedal aşırı yol anahtarı)', esik: 'Pedalın normal yolunu aşması', sure: 'Anında', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Onarımdan sonra elle, sürücü yapamaz'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = t; const u = max(0, t - 3.4), yol = st.dur && t > st.dur + .3 ? 100 : t < 3.4 ? 0 : min(100, u * 210); if (yol >= 92 && st.sdc == null) st.sdc = t; return {P: t < 3.4 ? 12 : 0, bar: t < 3.4 ? 0 : min(13, u * 40), x: {yol, on: t < 3.4 ? 0 : min(3, u * 9), arka: t < 3.4 ? 0 : min(34, u * 100)}}; },
  olc: [{k: 'yol', ad: 'Fren pedalı yolu', b: '%', max: 100, esik: 92}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Fren sistemi iki bağımsız hidrolik devreden oluşur. Bu araçta biri ön, diğeri arka tekerlekleri frenler.', k: ['T 6.1.2'], c: 'yan'},
    {t: 3, a: 1, b: 'Ön devrenin hortumu kaçırıyor', p: 'Sıvı dışarı akıyor. Sürücü henüz frene basmadığı için hiçbir belirti yok.', k: ['T 6.1.2'], c: 'hortum'},
    {t: 3.55, a: 2, b: 'Sürücü frene basıyor, pedal boşa gidiyor', p: 'Ön devrede basınç oluşmadığı için pedal normal yolunu geçip ilerliyor. Arka devre çalışıyor, araç yavaşlamaya başlıyor.', k: ['T 6.1.2'], c: 'bots'},
    {t: st.sdc, a: 3, b: 'Pedal BOTS anahtarına çarpıyor', p: 'BOTS, pedalın sonuna konmuş mekanik bir anahtardır ve zinciri doğrudan açar. Bu noktada araç yalnız frenle değil, motor gücü de kesilerek yavaşlar.', k: ['T 6.2.1', 'EV 6.1.10'], c: 'bots'},
    aid(st), yesil(st),
    {t: 9.1, a: 5, b: 'Tekrar sürmek için', p: 'Anahtar, pedala tekrar tekrar basılınca kapanmaz ve sürücü onu sıfırlayamaz. Hortum onarılıp sistemin havası alınmadan araç sürülemez.', k: ['T 6.2.2', 'T 6.2.3'], c: 'son'}],
  neden: [['Neden iki devre?', 'Hidrolik, basıncı sıvıyla taşır; tek bir kaçak bütün basıncı bitirir. İki bağımsız devre olunca ve her devrenin kendi yedek sıvısı bulununca en az iki tekerlekte fren kalır (T 6.1.2).'],
    ['Pedal neden dibe iner?', 'Pedal kuvveti bir denge koluyla iki ana merkeze paylaştırılır. Bir merkez karşı koymayınca denge kolu o tarafa yatar ve pedal, sağlam devre basınç yapana kadar ilerler. BOTS tam bu fazladan yolu yakalar.'],
    ['Neden motoru da kapatıyor?', 'Yarım frenle yavaşlayan bir araca motorun güç vermeye devam etmesi durma yolunu uzatır. Ayrıca fren arızası olan araç sürülmemelidir; anahtarın kendiliğinden kapanmaması bunu garanti eder.']],
  grafik: [{k: 'yol', ad: 'Fren pedalı yolu', b: '%', min: 0, max: 110, esik: [[92, 'BOTS']]}, {k: 'on', ad: 'Ön devre basıncı', b: 'bar', min: 0, max: 40}, {k: 'arka', ad: 'Arka devre basıncı', b: 'bar', min: 0, max: 40}]},

{id: 'kaza', grup: 'sdc', ad: 'Araç bariyere çarpıyor', halka: 'atalet', T: 8.6, v0: 55, gecikme: .05, parca: 'atalet', sinyal: [], bariyer: 3,
  ozet: 'Çarpmada kimsenin butona basmasına gerek kalmıyor. Yaylı bir anahtar yavaşlamayı hissedip devreyi açıyor.',
  bilgi: {alg: 'Atalet anahtarı', esik: '8 g ile 11 g arası (süreye bağlı)', sure: 'Çarpma sürerken', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Anahtar elle sıfırlanır'},
  step(t, st) { const u = (t - 3) / .12, g = u > 0 && u < 1 ? 20.4 * sin(PI * u) : 0; if (t >= 3 && st.ariza == null) st.ariza = t; if (g >= 9 && st.sdc == null) st.sdc = t; return {P: t < 3 ? 3 : 0, dec: g * 9.81, bar: t > 3.12 ? 30 : 0, x: {g}}; },
  olc: [{k: 'g', ad: 'Yavaşlama', b: 'g', max: 22, esik: 9}],
  adim: st => [
    {t: 0, a: 0, b: 'Sürücü kontrolü kaybediyor', p: 'Araç 55 km/sa hızla lastik bariyere doğru gidiyor.', c: 'yan'},
    {t: 3.012, a: 1, b: 'Çarpma başlıyor', p: 'Burundaki çarpma sönümleyici eziliyor. Araç yaklaşık 0,12 saniyede duracak; yavaşlama 20 g’ye çıkacak.', c: 'carpma'},
    {t: st.sdc, a: 2, b: 'Atalet anahtarı açılıyor', p: `Çarpma başladıktan ${ms(st.sdc - 3)} sonra yavaşlama 9 g’yi geçti. Anahtarın içindeki bilye yerinden fırlayıp kontağı açtı; içinde yarı iletken yoktur.`, k: ['T 11.5.1', 'T 11.5.2', 'T 11.5.3'], c: 'atalet'},
    aid(st, `Gecikme burada ${ms(st.air - st.sdc)}: araç daha tamamen durmadan akü ayrıldı.`), yesil(st, 'Görevliler bu yeşil ışığı araca dokunmadan görebilir.'),
    {t: 8.2, a: 5, b: 'Araca kim, ne zaman dokunabilir?', p: 'TSAL kırmızı yanıp sönüyorsa veya hiç yanmıyorsa yüksek gerilim var kabul edilir. Atalet anahtarı elle sıfırlanana kadar açık kalır.', k: ['A 6.10.5', 'T 11.5.1', 'EV 4.11.4'], c: 'kazason'}],
  neden: [['Anahtar çarpmayı nasıl anlar?', 'Tipik bir atalet anahtarında çelik bir bilye bir mıknatısla konik yuvasında tutulur. Yavaşlama mıknatısın kuvvetini aşınca bilye yukarı fırlar ve kontağı açar. Tetikleme eşiği süreye bağlıdır: kısa darbede daha yüksek, uzun darbede daha düşük ivme yeter. Kuralın 8 g ile 11 g aralığı bundandır.'],
    ['Neden bu kadar yüksek?', 'Fren en çok yaklaşık 1,5 ile 2 g üretir; kasisler anlık birkaç g yapabilir. 8 g bunların çok üstünde, gerçek bir çarpmanın altındadır.'],
    ['Neden yarı iletken yasak?', 'Yarı iletkenli bir ivme sensörü besleme, yazılım ve sinyal işleme ister. Çarpma sırasında bunların herhangi biri kopabilir. Mekanik anahtar kopan kabloda da, beslemesiz de aynı sonucu verir: devre açık.']],
  grafik: [{k: 'g', ad: 'Yavaşlama', b: 'g', min: 0, max: 24, esik: [[8, '8 g'], [11, '11 g']]}, {k: 'v', ad: 'Hız', b: 'km/sa', min: 0, max: 80}]},

{id: 'soket', grup: 'sdc', ad: 'Yüksek gerilim soketi gevşiyor', halka: 'hvd', T: 8.6, v0: 50, gecikme: .02, parca: 'hvd', sinyal: [],
  ozet: 'Soketin içindeki küçük kontak güç kontaklarından önce ayrılıyor. Akım, soket açılmadan kesilmiş oluyor.',
  bilgi: {alg: 'Soketteki kilit kontağı (interlock)', esik: 'Soketin ayrılmaya başlaması', sure: 'Anında', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Soket yerine oturtulup kilitlenir'},
  step(t, st) { const kay = t < 3 ? 0 : min(12, (t - 3) * 26); if (t >= 3 && st.ariza == null) st.ariza = t; if (kay >= 3 && st.sdc == null) st.sdc = t; return {P: 16, bar: yavasla(t, 3.9), x: {kay}}; },
  olc: [{k: 'kay', ad: 'Soketin ayrılması', b: 'mm', d: 1, max: 12, esik: 3}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Yüksek gerilim yolunda, aletsiz sökülebilen bir ayırıcı soket (HVD) bulunur. İçinden motorların bütün akımı geçer.', k: ['EV 4.8.1'], c: 'yan'},
    {t: 3, a: 1, b: 'Soketin mandalı titreşimle açılıyor', p: 'Soket yavaşça yuvasından çıkıyor. Güç kontakları hâlâ temas ediyor ve üzerlerinden 41 A geçiyor.', c: 'hvd'},
    {t: st.sdc, a: 2, b: 'Kısa olan kontak önce ayrılıyor', p: 'Soketin içindeki kilit kontağı güç kontaklarından kısadır. 3 mm kaymada ayrıldı ve kapatma devresi açıldı.', k: ['EV 4.5.10', 'EV 4.8.5'], c: 'hvd'},
    aid(st, `Burada ${ms(st.air - st.sdc)} sürdü; güç kontakları ayrılmadan akım sıfırlandı.`),
    {t: 3.36, a: 3, b: 'Güç kontakları akımsız ayrılıyor', p: 'Soket ancak şimdi tamamen çıktı. Üzerinden akım geçmediği için iki kontak arasında ark oluşmadı.', k: ['EV 6.1.5'], c: 'hvd'},
    yesil(st),
    {t: 8.2, a: 5, b: 'Tekrar sürmek için', p: `Soket yerine oturtulup kilitlenir; kilit kontağı kapanmadan zincir tamamlanmaz. ${ACILIS}`, k: ['EV 4.5.10', ...AK], c: 'son'}],
  neden: [['Akım varken soket çekilirse ne olur?', 'Doğru akım, alternatif akım gibi saniyede 100 kez sıfırdan geçmez. Kontaklar ayrılırken aradaki hava iyonlaşır ve ark sürekli yanar. 392 V’ta bu ark kontakları eritecek ve yakındaki elleri yakacak enerjidedir.'],
    ['Kilit kontağı nasıl çalışır?', 'Soketin içindeki iki küçük pim kapatma devresini kendi üzerinden geçirir. Pimler daha kısa olduğu için takarken en son birleşir, sökerken ilk ayrılır. Böylece soket açık olduğu her an devre de açıktır.'],
    ['Hangi soketlerde zorunlu?', 'Muhafaza dışındaki her yüksek gerilim soketinde (EV 4.5.10) ve HVD’de (EV 4.8.5). Eğitimli herkes HVD’yi 10 saniyede, alet kullanmadan sökebilmelidir.']],
  grafik: [{k: 'kay', ad: 'Soketin ayrılması', b: 'mm', min: 0, max: 14, esik: [[3, 'kilit kontağı'], [9, 'güç kontakları']]}, {...OLC_I, max: 80}]},

{id: 'can', grup: 'sdc', ad: 'Kontrol ünitesinin mesajı kesiliyor', halka: 'ecu', T: 9, v0: 55, gecikme: .1, parca: 'can', sinyal: ['apps-ecu', 'ecu-inv'],
  ozet: 'Motor kontrolcüsü tork emrini düzenli mesajlarla alır. Mesaj gelmezse son emri sürdürmez, gücü keser.',
  bilgi: {alg: 'İnverter ve ECU (zaman aşımı)', esik: 'Mesajın gelmemesi', sure: 'En fazla 500 ms', kes: 'Motor gücü ve yüksek gerilim', isik: 'Yalnız “TS off”', ac: 'Bağlantı onarılır, sistem yeniden başlatılır'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = st.b = t; const g = t < 3 ? (t * 1000) % 10 : (t - 3) * 1000; if (g > 100 && st.cut == null) st.cut = t; if (g > 300 && st.sdc == null) st.sdc = t; return {P: st.cut ? 0 : 15, bar: yavasla(t, 4.2), x: {yas: min(g, 400)}}; },
  olc: [{k: 'yas', ad: 'Son mesajın yaşı', b: 'ms', max: 400, esik: 100}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Kontrol ünitesi (ECU) gaz pedalını okuyor ve inverter’e her 10 ms’de bir tork mesajı gönderiyor. Mesajlar CAN denen iki telli hattan gidiyor.', c: 'yan'},
    {t: 3, a: 1, b: 'CAN soketi yerinden çıkıyor', p: 'Mesajlar bir anda kesildi. İnverter’in elindeki son bilgi “15 kW ver” emri; ama bu bilgi artık eski.', k: ['T 11.9.2'], c: 'can'},
    {t: st.cut, a: 2, b: 'İnverter zaman aşımına giriyor', p: '100 ms boyunca mesaj gelmedi. İnverter eski emri sürdürmek yerine motor gücünü sıfırlıyor. Süreyi takım seçer, ama 500 ms’yi aşamaz.', k: ['T 11.9.4'], c: 'inverter'},
    {t: st.sdc, a: 3, b: 'ECU kendi rölesini bırakıyor', p: 'ECU da inverter’den cevap alamıyor. Tork ve kapatma devresini etkileyen sinyallerin güvenli durumu bellidir: devre açık, akü röleleri açık.', k: ['T 11.9.5', 'EV 6.1.9'], c: 'genis'},
    aid(st), yesil(st),
    {t: 8.6, a: 5, b: 'Tekrar sürmek için', p: `Soket takılıp kilitlenir. ${ACILIS}`, k: AK, c: 'son'}],
  neden: [['Eski emir neden tehlikeli?', 'Sürücü gazı bıraksa bile bu bilgi inverter’e ulaşmaz. Araç, son emirdeki gücü vermeye devam eder. Bu yüzden her mesajın bir geçerlilik süresi vardır.'],
    ['Bozuk mesaj nasıl anlaşılır?', 'Yalnız kesilme değil, bozulma da arızadır. Mesajın içine her gönderimde artan bir sayaç ve bir sağlama toplamı konur. Sayaç donarsa veya toplam tutmazsa mesaj yok sayılır (T 11.9.2 d maddesi).'],
    ['500 ms neden üst sınır?', '72 km/sa hızla giden araç yarım saniyede 10 m yol alır. Süre, gecikmenin etkisine göre seçilmelidir; tork için 50 ile 100 ms yaygındır, 500 ms ise hiçbir sinyalin aşamayacağı sınırdır.']],
  grafik: [{k: 'yas', ad: 'Son tork mesajının yaşı', b: 'ms', min: 0, max: 450, esik: [[100, 'bu örnekte 100 ms']]}, {k: 'P', ad: 'Motor gücü', b: 'kW', min: 0, max: 30}]},

{id: 'lv', grup: 'sdc', ad: 'Alçak gerilim aküsü kesiliyor', halka: 'lvms', T: 8.6, v0: 50, gecikme: .03, parca: 'lvaku', sinyal: [], lvYok: 1,
  ozet: 'Aracın bütün elektroniği aynı anda sönüyor. Röleler yaylı olduğu için akü yine de ayrılıyor, ama TSAL karanlık kalıyor.',
  bilgi: {alg: 'Kimse: bobinler akımsız kalır', esik: 'Besleme gerilimi yok', sure: 'Anında', kes: 'Her şey, elektronik dahil', isik: 'Hiçbiri yanmaz, TSAL de karanlık', ac: 'Besleme onarılır'},
  step(t, st) { if (t >= 3 && st.sdc == null) st.sdc = st.ariza = t; return {P: 13, bar: yavasla(t, 3.9), x: {lv: t < 3 ? 13.2 : max(0, 13.2 * exp(-(t - 3) / .02))}}; },
  olc: [{k: 'lv', ad: 'Alçak gerilim', b: 'V', d: 1, max: 15, esik: 9, ters: 1}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Bütün elektronik ve kapatma devresi küçük bir alçak gerilim aküsünden beslenir. Bu örnekte 12 V’luk bir akü var.', c: 'yan'},
    {t: 3, a: 1, b: 'Akünün kablosu kopuyor', p: 'ECU, gösterge, sensörler, AMS, IMD… hepsi aynı anda enerjisiz kaldı. Artık hiçbir cihaz arıza bildiremez.', c: 'lvaku'},
    {t: 3.012, a: 2, b: 'Karar verecek kimse yok, gerek de yok', p: 'Kapatma devresi aynı aküden beslendiği için zincir kendiliğinden akımsız kaldı. Devrenin her parçası enerjisizken açık olacak şekilde tasarlanır.', k: ['EV 6.1.7'], c: 'genis'},
    aid(st, 'Besleme yavaşça düşse bile bobin akımı aniden kesilmelidir; yoksa kontaklar yarı açık kalıp kaynayabilir.'),
    {t: st.green, a: 4, b: 'Gerilim boşalıyor ama TSAL karanlık', p: `Boşaltma direnci beslemesiz de çalışır ve gerilimi ${fmt(st.green - st.air, 1)} saniyede düşürür. Ancak TSAL’in iki ışığı da alçak gerilim ister: ne kırmızı ne yeşil yanıyor.`, k: ['EV 4.9.2', 'EV 4.10.2', 'EV 4.10.3'], c: 'tsal'},
    {t: 8.2, a: 5, b: 'Karanlık TSAL “güvenli” demek değil', p: 'Işık yanmıyorsa araç yüksek gerilimli kabul edilir. Gerilim, ana şalterlerin yanındaki ölçüm noktalarından (TSMP) ölçülür; ancak sonra “TSAL yeşil” tabelası konur.', k: ['A 6.10.5', 'EV 4.7.1', 'A 6.9.2'], c: 'son'}],
  neden: [['Neden “normalde açık” röle?', 'Akım verilince kapanan, akımsız kalınca yayla açılan röleye normalde açık denir. Tersi seçilseydi besleme kesildiğinde akü araca bağlı kalırdı (EV 5.6.3).'],
    ['Yarı açık röle neden tehlikeli?', 'Besleme yavaşça düşerse bobin kontağı artık sıkı bastıramaz. Kontak titrer, küçük arklar oluşur ve metal yüzeyler birbirine kaynayabilir. EV 6.1.5 bu yüzden besleme, rölenin en düşük çalışma gerilimine inmeden ani kesilsin der.'],
    ['Boşaltma direnci nasıl beslemesiz çalışır?', 'Direnç, normalde kapalı bir röleyle bağlanır: kapatma devresi enerjiliyken bobin kontağı açık tutar, enerji gidince yay kontağı kapatır ve kondansatörler dirence boşalır (EV 4.9.2).']],
  grafik: [{k: 'lv', ad: 'Alçak gerilim', b: 'V', d: 1, min: 0, max: 15}]},

{id: 'apps', grup: 'guc', ad: 'Gaz pedalı sensörleri uyuşmuyor', halka: null, T: 9.4, v0: 45, parca: 'apps', sinyal: ['apps-ecu', 'ecu-inv'],
  ozet: 'İki sensör farklı konum gösteriyor. Hangisinin doğru olduğu bilinemediği için motor gücü kesiliyor, akü bağlı kalıyor.',
  bilgi: {alg: 'ECU (kontrol ünitesi)', esik: 'İki sensör arasında 10 puandan fazla fark', sure: '100 ms', kes: 'Yalnız motor gücü', isik: 'Zorunlu ışık yok', ac: 'Sensörler yeniden uyuşunca'},
  step(t, st) { const pedal = t < 4.2 ? 60 : max(0, 60 - (t - 4.2) * 400), a1 = pedal, a2 = t < 3 ? pedal : t < 4.2 ? 38 + 3 * sin(t * 90) : max(0, 38 - (t - 4.2) * 300); if (abs(a1 - a2) > 10 && st.b == null) st.b = st.ariza = t; if (st.b != null && st.cut == null && t - st.b > .1) st.cut = t; return {P: st.cut ? 0 : 16, bar: yavasla(t, 4.6), x: {a1, a2, fark: abs(a1 - a2)}}; },
  olc: [{k: 'fark', ad: 'Sensörler arası fark', b: 'puan', max: 40, esik: 10, sure: .1, bas: 'b', ek: r => `Sensör 1: %${fmt(r.a1)}\nSensör 2: %${fmt(r.a2)}`}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Gaz pedalında en az iki konum sensörü (APPS) bulunur. İkisi de %60 gösteriyor; kontrol ünitesi (ECU) buna göre tork istiyor.', k: ['T 11.8.5'], c: 'yan'},
    {t: st.ariza, a: 1, b: 'İkinci sensörün kablosu gevşiyor', p: 'Birinci sensör %60, ikinci %38 gösteriyor. Fark 22 puan. Kural 10 puanı aşan farkı tutarsızlık sayar.', k: ['T 11.8.9'], c: 'apps'},
    {t: st.ariza + .05, a: 2, b: 'ECU süreyi sayıyor', p: 'Kısa bir elektriksel gürültü de fark yaratabilir. ECU bu yüzden farkın 100 ms sürmesini bekliyor.', k: ['T 11.8.8'], c: 'ecu'},
    {t: st.cut, a: 3, b: 'Motor gücü kesiliyor', p: 'Fark 100 ms’den uzun sürdü. ECU tork isteğini sıfırlıyor, inverter motora akım vermeyi bırakıyor.', k: ['T 11.8.8'], c: 'inverter'},
    {t: st.cut + .5, a: 3, b: 'Akü bağlı kalıyor', p: 'Bu arızada yüksek gerilimi kapatmak gerekmez, motor gücünün kesilmesi yeterlidir. TSAL kırmızı yanıp sönmeyi sürdürür: araç hâlâ yüksek gerilimlidir.', k: ['T 11.8.8', 'EV 4.10.2'], c: 'genis'},
    {t: 9, a: 5, b: 'Tekrar sürmek için', p: 'Kural gücün nasıl geri geleceğini ayrıca yazmaz; burada sensörler yeniden uyuşunca ECU torku geri veriyor. Araca birisi yaklaşacaksa önce yüksek gerilim kapatılır.', k: ['T 11.8.8', 'A 6.9.1'], c: 'son'}],
  neden: [['Neden iki sensör?', 'Tek sensör bozulduğunda yanlış ama inandırıcı bir değer verebilir; ECU bunu sürücünün isteği sanır. İkinci sensör karşılaştırma sağlar. Aynı arızanın ikisini birden yanıltmaması için karakteristikleri farklı seçilir: örneğin biri 0,5 ile 4,5 V, diğeri 0,25 ile 2,25 V arasında çalışır (T 11.8.6).'],
    ['Neden kapatma devresi açılmıyor?', 'Tehlike istenmeyen torktur ve onu inverter tek başına durdurabilir. Akü bağlı kaldığında pompa ve ölçümler sürer, arıza geçiciyse araç devam edebilir. Üç sensör varsa uyuşan ikisiyle sürüş sürebilir (T 11.8.10).'],
    ['Bu kontrol neyi göremez?', 'Pedalın kendisi takılırsa iki sensör de aynı değeri gösterir. O durumu BSPD yakalar.']],
  grafik: [{k: 'a1', k2: 'a2', ad: 'Sensör 1', ad2: 'Sensör 2', b: '%', min: 0, max: 100}, {k: 'fark', ad: 'Fark', b: 'puan', min: 0, max: 40, esik: [[10, '10 puan']]}, {k: 'P', ad: 'Motor gücü', b: 'kW', min: 0, max: 30}]},

{id: 'imd', grup: 'kilit', ad: 'Yüksek gerilim kablosu şasiye değiyor', halka: 'imd', T: 10.4, v0: 48, gecikme: .1, parca: 'imd', sinyal: ['imd-gosterge'], isik: 'IMD',
  ozet: 'Kablonun yalıtımı sürtünmeden aşınıyor. İlk temas kimseyi çarpmaz, ama ikinci temas çarpar; IMD ilkinde durduruyor.',
  bilgi: {alg: 'IMD (yalıtım izleme cihazı)', esik: '500 Ω/V, bu araçta 200 kΩ', sure: 'Kural süre vermez, cihaza bağlı', kes: 'Motor gücü ve yüksek gerilim', isik: '“IMD” ve “TS off”', ac: 'Araç başındaki biri elle, sürücü değil'},
  step(t, st) { const riso = t < 3 ? 5000 : max(80, 5000 * exp(-(t - 3) * 18)); if (t >= 3 && st.ariza == null) st.ariza = t; if (riso < 200 && st.b == null) st.b = t; if (st.b != null && st.sdc == null && t - st.b > 2) st.sdc = t; return {P: 9, bar: yavasla(t, 5.9), x: {riso: min(riso, 1000)}}; },
  olc: [{k: 'riso', ad: 'Yalıtım direnci', b: 'kΩ', max: 1000, esik: 200, ters: 1, ust: 1000}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Yüksek gerilim devresinin şasiyle hiçbir bağlantısı yoktur. Yalıtım izleme cihazı (IMD) aradaki direnci sürekli ölçer.', k: ['EV 4.3.1', 'EV 6.3.1'], c: 'yan'},
    {t: 3, a: 1, b: 'Turuncu kablo şasiye sürtünüyor', p: 'Kablonun yalıtımı aşındı ve iletken, boru kafese değdi. Araç normal gidiyor; sürücü hiçbir şey hissetmiyor.', c: 'asinma'},
    {t: st.b, a: 2, b: 'Direnç eşiğin altına indi', p: 'Eşik, en yüksek gerilimin her voltu için en az 500 Ω’dur: 400 V × 500 = 200 kΩ. IMD ölçümünden emin olmak için birkaç ölçüm yapıyor; bu örnekte 2 saniye.', k: ['EV 6.3.3'], c: 'imd'},
    {t: st.sdc, a: 3, b: 'IMD kapatma devresini açıyor', p: 'Bu adımda yazılım kullanılamaz; IMD’nin çıkışı devreyi doğrudan açar. Kokpitte kırmızı “IMD” ışığı yanıyor.', k: ['EV 6.3.7', 'EV 6.3.8'], c: 'genis'},
    aid(st), yesil(st),
    {t: 10, a: 5, b: 'Tekrar sürmek için', p: KILIT('IMD') + ' Kablo onarılmadan IMD devreyi yine açar.', k: ['EV 6.1.6', 'EV 6.3.8'], c: 'son'}],
  neden: [['İlk temas neden çarpmaz?', 'Akım dolaşmak için kapalı bir yol ister. Yüksek gerilimin iki kutbu da şasiden yalıtılmışsa tek bir temas yolu kapatmaz. Ama artık şasi bir kutba bağlıdır: diğer kutba dokunan biri, şasi üzerinden devreyi tamamlar.'],
    ['500 Ω/V nereden geliyor?', 'Direnç gerilimle orantılı seçilince, kaçak akım her gerilimde aynı sınırda kalır: 1 V / 500 Ω = 2 mA. Bu akım hissedilir ama kas kilitlenmesine yol açacak düzeyin altındadır.'],
    ['IMD nasıl ölçer?', 'Yüksek gerilim hattı ile şasi arasına küçük bir ölçüm gerilimi uygular ve geçen akımdan direnci hesaplar. Ana çembere ve akü kutusuna iki ayrı ölçüm hattı gider; hatlardan biri koparsa da devre açılmalıdır (EV 6.3.6).']],
  grafik: [{k: 'riso', ad: 'Yalıtım direnci (1000 üstü kesik)', b: 'kΩ', min: 0, max: 1050, esik: [[200, 'eşik 200 kΩ']]}]},

{id: 'sicak', grup: 'kilit', ad: 'Akü hücreleri aşırı ısınıyor', halka: 'ams', T: 11, v0: 50, VB: 337, gecikme: .1, parca: 'ams', sinyal: ['ams-ecu'], isik: 'AMS',
  ozet: 'Soğutma pompası durdu. Kontrol ünitesi önce gücü kısıyor; sıcaklık yine de sınırı aşınca AMS devreyi açıyor.',
  bilgi: {alg: 'AMS (akü yönetim sistemi)', esik: '60 °C veya hücrenin daha düşük sınırı', sure: '1 s', kes: 'Motor gücü ve yüksek gerilim', isik: '“AMS” ve “TS off”', ac: 'Araç başındaki biri elle, sürücü değil'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = t; const temp = t < 3 ? 57.2 : st.sdc == null ? 57.2 + 1.35 * (t - 3) : 57.2 + 1.35 * (st.sdc - 3) + .15 * (t - st.sdc); if (temp > 60 && st.b == null) st.b = t; if (st.b != null && st.sdc == null && t - st.b > 1) st.sdc = t; const Pl = temp < 57.8 ? 26 : max(6, 26 - (temp - 57.8) * 12); return {P: min(13, Pl), bar: yavasla(t, 6.6, 16), x: {temp, Pl: st.sdc == null ? Pl : 0}}; },
  olc: [{k: 'temp', ad: 'En sıcak hücre', b: '°C', d: 1, min: 50, max: 66, esik: 60, sure: 1, bas: 'b'}],
  adim: st => [
    {t: 0, a: 0, b: 'Dayanıklılığın son turları', p: 'Hücreler 57 °C’de; akü 337 V’a inmiş (95 seri hücrede ortalama 3,55 V). Akü yönetim sistemi (AMS) hücre gerilimlerini, akımı ve sıcaklıkları sürekli ölçüyor.', k: ['EV 5.8.3'], c: 'yan'},
    {t: 3, a: 1, b: 'Soğutma pompası duruyor', p: 'Isı artık aküden uzaklaştırılamıyor. Hücrelerin iç direncinde oluşan ısı birikmeye başlıyor. (Örnekte ısınma, izlenebilsin diye hızlandırıldı.)', c: 'pompa'},
    {t: 3.9, a: 2, b: 'ECU gücü kısıyor', p: 'Isı, akımın karesiyle artar: akım yarıya inerse ısı dörtte bire iner. Bu kısma kural değildir; araç devre dışı kalmadan yarışı bitirmek için takımın seçimidir.', c: 'ecu'},
    {t: st.b, a: 2, b: 'En sıcak hücre 60 °C’yi geçti', p: 'Sınır 60 °C’dir; hücrenin kendi veri sayfası daha düşük söylüyorsa o geçerlidir. AMS bir saniyelik süreyi saymaya başladı.', k: ['EV 5.8.4', 'EV 5.8.10'], c: 'ams'},
    {t: st.sdc, a: 3, b: 'AMS kapatma devresini açıyor', p: 'Sıcaklık 1 saniyeden uzun süre sınırın üstünde kaldı. Kokpitte kırmızı “AMS” ışığı yanıyor.', k: ['EV 5.8.10', 'EV 5.8.12'], c: 'genis'},
    aid(st), yesil(st),
    {t: 10.6, a: 5, b: 'Tekrar sürmek için', p: KILIT('AMS') + ' Hücreler soğumadan AMS devreyi yine açar.', k: ['EV 6.1.6', 'EV 5.8.12'], c: 'son'}],
  neden: [['60 °C’nin üstünde ne olur?', 'Lityum hücrede ısındıkça yan tepkimeler hızlanır ve hücre kalıcı kapasite kaybeder. Yaklaşık 80 ile 100 °C’den sonra bu tepkimeler kendi ısısını üretmeye başlar ve durdurulamaz (termal kaçak). 60 °C sınırı bu bölgeden uzak durmak içindir.'],
    ['Neden bir hücre bütün aracı durdurur?', 'Isı her hücrede eşit değildir; paketin ortasındaki hücre kenardakinden sıcaktır. Termal kaçak tek hücrede başlar ve komşusuna yayılır. Bu yüzden ortalama değil, en sıcak hücre esas alınır.'],
    ['Neden kilitlenir?', 'Araç durup soğuyunca ölçüm normale döner ve devre kendiliğinden kapanabilirdi. Kilit, birinin aküye bakıp nedenini anlamasını zorunlu kılar.']],
  grafik: [{k: 'temp', ad: 'En sıcak hücre', b: '°C', d: 1, min: 54, max: 64, esik: [[60, 'sınır 60 °C']]}, {k: 'Pl', ad: 'ECU’nun izin verdiği güç', b: 'kW', min: 0, max: 30}]},

{id: 'gerilim', grup: 'kilit', ad: 'Bir hücrenin gerilimi çöküyor', halka: 'ams', T: 9.6, v0: 25, VB: 299, gecikme: .1, parca: 'ams', sinyal: ['ams-ecu'], isik: 'AMS',
  ozet: 'Aküde şarj azken sürücü tam gaz veriyor. Zayıf hücre akımı kaldıramıyor ve gerilimi en düşük sınırın altına iniyor.',
  bilgi: {alg: 'AMS (akü yönetim sistemi)', esik: 'Hücrenin veri sayfasındaki en düşük gerilim', sure: '500 ms', kes: 'Motor gücü ve yüksek gerilim', isik: '“AMS” ve “TS off”', ac: 'Araç başındaki biri elle, sürücü değil'},
  step(t, st) { const P = t < 3 ? 6 : st.sdc != null ? 0 : min(42, 6 + (t - 3) * 110), I = akim(P, 299), h = 3 - I * .0045; if (t >= 3 && st.ariza == null) st.ariza = t; if (h < 2.5 && st.b == null) st.b = t; if (st.b != null && st.sdc == null && t - st.b > .5) st.sdc = t; return {P, bar: yavasla(t, 4.8), x: {h: st.sdc != null ? 3 - .0045 * max(0, akim(42, 299) * (1 - (t - st.sdc) * 30)) : h}}; },
  olc: [{k: 'h', ad: 'En zayıf hücre', b: 'V', d: 2, min: 2, max: 3.4, esik: 2.5, ters: 1, sure: .5, bas: 'b'}],
  adim: st => [
    {t: 0, a: 0, b: 'Akü neredeyse boş', p: 'Paket 95 seri hücreden oluşur ve hepsinden aynı akım geçer. Paket 299 V’a, yani hücre başına ortalama 3,15 V’a inmiş. En zayıf hücre ise 2,9 V’ta.', c: 'yan'},
    {t: 3.02, a: 1, b: 'Sürücü tam gaz veriyor', p: 'Akım 20 A’dan 146 A’e çıkıyor. Zayıf hücrenin iç direnci 4,5 mΩ, sağlam hücrelerinkinin yaklaşık beş katı. Gerilim düşümü I × R: 146 × 0,0045 = 0,66 V.', c: 'batarya'},
    {t: st.b, a: 2, b: 'Hücre 2,5 V’un altına indi', p: 'Bu örnekteki hücrenin en düşük gerilimi 2,5 V. Paketin toplam gerilimi 290 V dolayında ve normal görünüyor; sorunu yalnız tek tek hücreleri ölçen AMS görebiliyor.', k: ['EV 5.8.3', 'EV 5.8.10'], c: 'ams'},
    {t: st.sdc, a: 3, b: 'AMS kapatma devresini açıyor', p: 'Gerilim 500 ms boyunca sınırın altında kaldı. Kısa süreli çöküntüye izin vardı; bu ise sürekli.', k: ['EV 5.8.10', 'EV 5.8.12'], c: 'genis'},
    aid(st, 'Akım kesilince hücre gerilimi hemen toparlanıyor, ama kilit devreyi açık tutuyor.'), yesil(st),
    {t: 9.2, a: 5, b: 'Tekrar sürmek için', p: KILIT('AMS') + ' Akü şarj edilmeden aynı gazda aynı sonuç alınır.', k: ['EV 6.1.6', 'EV 5.8.12'], c: 'son'}],
  neden: [['Düşük gerilim hücreye ne yapar?', 'Sınırın iyice altına inilirse (yaklaşık 1,5 V’un altında) hücrenin içindeki bakır akım toplayıcı çözünmeye başlar. Yeniden şarj edilince bu bakır iğneler hâlinde çökelir ve hücreyi içeriden kısa devre edebilir. Zarar hemen değil, sonraki şarjda ortaya çıkar. 2,5 V sınırı bu bölgeye pay bırakır.'],
    ['Araç neden önce gücü kısmıyor?', 'İyi ayarlanmış bir kontrol ünitesi bunu yapar: en zayıf hücre sınıra yaklaşınca izin verilen akımı düşürür. AMS’nin devreyi açması bu yazılım yetişemediğinde devreye giren son çizgidir.'],
    ['Neden süre 1 s değil 500 ms?', 'Gerilim akımla aynı anda değişir, sıcaklık ise hücrenin kütlesi yüzünden yavaş. Kural bu nedenle gerilim ve akım için 500 ms, sıcaklık için 1 s verir (EV 5.8.10).']],
  grafik: [{k: 'h', ad: 'En zayıf hücre', b: 'V', d: 2, min: 2, max: 3.4, esik: [[2.5, 'en düşük 2,5 V']]}, OLC_I]},

{id: 'olcum', grup: 'kilit', ad: 'AMS bir hücreyi ölçemiyor', halka: 'ams', T: 9.4, v0: 50, gecikme: .1, parca: 'ams', sinyal: ['ams-ecu'], isik: 'AMS',
  ozet: 'Akünün kendisi sağlam, yalnız bir ölçüm kablosu kopuk. Ölçülmeyen hücre güvenli sayılmadığı için sonuç aynı oluyor.',
  bilgi: {alg: 'AMS (akü yönetim sistemi)', esik: 'Zorunlu bir ölçümün kaybolması', sure: 'Kural süre vermez, takım seçer', kes: 'Motor gücü ve yüksek gerilim', isik: '“AMS” ve “TS off”', ac: 'Araç başındaki biri elle, sürücü değil'},
  step(t, st) { if (t >= 3 && st.ariza == null) st.ariza = st.b = t; if (st.b != null && st.sdc == null && t - st.b > .5) st.sdc = t; return {P: 12, bar: yavasla(t, 4.5), x: {oran: (t < 3 ? 29 : 28) / SERI * 100}}; },
  olc: [{k: 'oran', ad: 'Sıcaklığı ölçülen hücre', b: '%', d: 1, min: 27, max: 32, esik: 30, ters: 1, sure: .5, bas: 'b'}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Bu akü 95 hücreden oluşuyor ve 29’unun sıcaklığı ölçülüyor: 29 / 95 = %30,5. Kural en az %30 ister, yani yedek yok.', k: ['EV 5.8.3'], c: 'yan'},
    {t: 3, a: 1, b: 'Bir sıcaklık sensörünün teli kopuyor', p: 'Ölçülen hücre sayısı 28’e, oran %29,5’e düştü. Hücrelerde hiçbir sorun yok.', k: ['EV 5.8.13'], c: 'batarya'},
    {t: 3.03, a: 2, b: 'AMS okumayı geçersiz sayıyor', p: 'Kopuk telde ölçülen değer −40 °C gibi imkânsız bir sayıdır. AMS bunu “soğuk hücre” diye değil, “ölçüm yok” diye yorumlar.', k: ['T 11.9.2', 'EV 5.8.13'], c: 'ams'},
    {t: st.sdc, a: 3, b: 'AMS kapatma devresini açıyor', p: 'Zorunlu ölçümün kaybı, aşırı ısınmayla aynı sonucu doğurur. “AMS” ışığı yanıyor. Bekleme süresi bu örnekte 500 ms.', k: ['EV 5.8.13', 'EV 5.8.12'], c: 'genis'},
    aid(st), yesil(st),
    {t: 9, a: 5, b: 'Tekrar sürmek için', p: KILIT('AMS') + ' Tel onarılınca ölçüm geri gelir.', k: ['EV 6.1.6', 'EV 5.8.12'], c: 'son'}],
  neden: [['Neden sağlam akü durduruluyor?', 'AMS bir hücreyi göremiyorsa o hücrenin sıcak mı soğuk mu olduğunu da bilemez. Bilinmeyen durum tehlikeli kabul edilir; aksi hâlde ölçüm kablosunu sökmek güvenliği devre dışı bırakmanın en kolay yolu olurdu.'],
    ['Yedek sensör koymak işe yarar mı?', 'Evet. Kural hücrelerin en az %30’unun, kutuya eşit dağılmış olarak ölçülmesini ister. Örneğin %36 ölçen bir takım, birkaç sensör kaybetse de %30’un altına düşmez ve yarışa devam eder.'],
    ['Muayenede nasıl denenir?', 'Her akü bölmesinde her ölçüm türü için sinyal yolu kesilebilir olmalıdır (EV 5.8.14). Görevliler tek tek kesip devrenin açıldığını görür.']],
  grafik: [{k: 'oran', ad: 'Sıcaklığı ölçülen hücre oranı', b: '%', d: 1, min: 27, max: 32, esik: [[30, 'en az %30']]}]},

{id: 'kisa', grup: 'role', ad: 'Yüksek gerilimde kısa devre', halka: 'buton', T: 10.6, v0: 50, gecikme: .1, parca: 'sigorta', sinyal: [],
  ozet: 'Artı ve eksi kutup birbirine değiyor. Hiçbir elektronik yetişemiyor; akımı ince bir metal şerit, sigorta kesiyor.',
  bilgi: {alg: 'Ana sigorta', esik: 'Sigortanın akım sınırı', sure: 'Birkaç milisaniye', kes: 'Akü akımı; röleler ayrıca açılmalı', isik: 'TSAL karanlık kalır', ac: 'Sigorta değişir, hasar incelenir'},
  step(t, st) { const u = t - 3; if (u >= 0 && st.ariza == null) st.ariza = t; if (u >= .008 && st.sig == null) st.sig = t; if (t >= 5.6 && st.sdc == null) st.sdc = t; const c = {P: u < 0 ? 14 : 0, bar: yavasla(t, 3.7), x: {kA: u < 0 ? .036 : u < .008 ? min(4.9, u / .002 * 4.9) : 0, h: 0}}; if (u >= 0) { c.I = c.x.kA * 1000; c.V = u < .008 ? max(6, 380 - u / .002 * 374) : 4; } return c; },
  olc: [{k: 'kA', ad: 'Akü akımı', b: 'kA', d: 2, max: 5, esik: .5}],
  adim: st => [
    {t: 0, a: 0, b: 'Normal sürüş', p: 'Aküden 36 A çekiliyor. Bütün akım, akü kutusunun içindeki ana sigortadan geçiyor.', k: ['EV 3.2.7', 'EV 5.4.1'], c: 'yan'},
    {t: 3.003, a: 1, b: 'İki kutup birbirine değiyor', p: 'Akımı artık yalnız akünün ve kabloların küçük direnci sınırlıyor: 392 V / 0,08 Ω = 4.900 A. Bu, normal akımın 130 katından fazla.', c: 'sigorta'},
    {t: 3.008, a: 2, b: 'Sigorta teli eriyor', p: 'Şerit birkaç milisaniyede eriyip akımı kesti. AMS aşırı akımı 500 ms’ye kadar izleyebilir; bu akımda o kadar beklenemez.', k: ['EV 3.2.3', 'EV 3.2.5', 'EV 5.8.10'], c: 'sigorta'},
    {t: 3.6, a: 2, b: 'TSAL’in iki ışığı da sönük', p: 'Hatta gerilim kalmadığı için kırmızı söndü. Ama röleler hâlâ kapalı, yeşil bu yüzden yanmıyor. Karanlık TSAL arıza demektir: araç yüksek gerilimli kabul edilir.', k: ['EV 4.10.2', 'EV 4.10.3', 'A 6.10.5'], c: 'tsal'},
    {t: st.sdc, a: 3, b: 'Sürücü kokpit butonuna basıyor', p: 'Sigorta aküyü ayırmaz, yalnız akımı keser. Akünün iki kutbunu da ayırmak için kapatma devresinin açılması gerekir.', k: ['T 11.4.4', 'EV 5.6.2'], c: 'genis'},
    {t: st.air, a: 3, b: 'Röleler açılıyor, TSAL yeşile dönüyor', p: 'İki kutup da ayrıldı ve araç tarafında gerilim yok. Yeşil ışığın üç koşulu da sağlandı.', k: ['EV 6.1.5', 'EV 4.10.3'], c: 'tsal'},
    {t: 10.2, a: 5, b: 'Sonra ne yapılır?', p: 'Kısa devrenin yeri bulunmadan sigorta değiştirilmez. Rölelerin kontakları bu akımda kaynamış olabilir; ikisi de tek tek denenir.', k: ['A 6.11.1', 'EV 4.10.5'], c: 'son'}],
  neden: [['Neden bu kadar büyük akım?', 'Ohm yasası: I = V / R. Akünün iç direnci onda bir ohm’un altındadır (burada kablolarla birlikte 0,08 Ω), çünkü sürüşte kaybın az olması istenir. Aynı düşük direnç kısa devrede akımı binlerce ampere çıkarır.'],
    ['Sigorta nasıl seçilir?', 'Üç sayı önemlidir. Sürekli akımı, koruduğu en zayıf iletkeninkini aşmamalı (EV 3.2.2). Kesme kapasitesi, olası en büyük kısa devre akımından yüksek olmalı (EV 3.2.3). Doğru akım için ve en yüksek gerilime göre belgeli olmalı (EV 3.2.4); çünkü doğru akım arkı kendiliğinden sönmez.'],
    ['Sigorta varken AMS neden akım ölçer?', 'Sigorta sınırın biraz üstündeki akımda dakikalarca dayanır. Bu bölgeyi AMS yakalar: hücrenin akım sınırı 500 ms aşılınca devreyi açar. Sigorta çok büyük akımların, AMS orta büyüklükteki akımların korumasıdır.']],
  grafik: [{k: 'kA', ad: 'Akü akımı', b: 'kA', d: 2, min: 0, max: 5.5}], yakin: [2.99, 3.02]},

{id: 'onsarj', grup: 'role', ad: 'Ön şarj tamamlanmıyor', halka: null, T: 7.6, v0: 0, V0: 0, parca: 'onsarj', sinyal: [], duran: 1, r2d: 0,
  ozet: 'Sürücü yüksek gerilimi açıyor ama inverterin kondansatörleri dolmuyor. İkinci röle kapanmıyor, araç hareket edemiyor.',
  bilgi: {alg: 'Ön şarj devresi (gerilim karşılaştırma)', esik: 'Akü geriliminin %95’i, burada 372 V', sure: 'Takım seçer', kes: 'İkinci röle hiç kapanmaz', isik: 'Tamamlanana kadar R2D verilmez', ac: 'Arıza giderilip yeniden denenir'},
  step(t, st) { const u = t - 2; if (u >= 0 && st.on == null) st.on = t; if (t >= 2.6 && st.ariza == null) st.ariza = t; if (t >= 5 && st.iptal == null) st.iptal = t; let V = 0; if (u > 0 && t < 5) V = 252 * (1 - exp(-u / .268)); if (t >= 5) V = 252 * exp(-(t - 5) / TAU); if (st.iptal && st.yes == null && V <= 60) st.yes = t; return {P: 0, V, I: u > 0 && t < 5 ? (392 - V) / 500 : 0, x: {oran: V / 392 * 100}}; },
  olc: [{k: 'V', ad: 'Araç tarafındaki gerilim', b: 'V', max: 400, esik: 372, ters: 1}],
  adim: st => [
    {t: 0, a: 0, b: 'Araç çizgide, yüksek gerilim kapalı', p: 'Zincirin bütün halkaları kapalı ama röleler açık. TSAL yeşil. Sürücü yüksek gerilimi kokpitten kendisi açacak.', k: ['EV 4.11.2'], c: 'yan'},
    {t: 2.02, a: 1, b: 'Önce küçük röle ve direnç devreye giriyor', p: 'Bir akü rölesi ve ön şarj rölesi kapandı. Akım 500 Ω’luk bir dirençten geçtiği için kondansatörler yavaşça doluyor.', k: ['EV 5.7.1', 'EV 5.7.2'], c: 'onsarj'},
    {t: 3.2, a: 2, b: 'Gerilim 252 V’ta takılıyor', p: 'Boşaltma direnci açık kalması gerekirken devrede kalmış. Bir taraftan dolan kondansatör diğer taraftan boşalıyor ve %95’e ulaşamıyor.', k: ['EV 5.7.1', 'EV 4.9.2'], c: 'inverter'},
    {t: 5, a: 3, b: 'Ön şarj iptal ediliyor', p: 'Üç saniyede 372 V’a ulaşılmadı; sağlam devrede 1,25 saniye yeterdi. İkinci akü rölesi hiç kapanmadı; ön şarj rölesi açıldı ve yüksek gerilim verilmedi.', k: ['EV 5.7.1'], c: 'air'},
    {t: st.yes, a: 4, b: 'Gerilim boşaldı', p: 'Araç tarafı 60 V’un altına indi, TSAL yeniden yeşil. Ön şarj sırasında gerilim 60 V’u geçtiği için kısa süre kırmızı yanıp sönmüştü.', k: ['EV 4.10.2', 'EV 4.10.3'], c: 'tsal'},
    {t: 7.2, a: 5, b: 'Yeniden denemeden önce', p: 'Boşaltma devresi onarılır. Deneme sayısı da önemlidir: ön şarj ve boşaltma dirençleri her denemede ısınır.', k: ['EV 4.9.1'], c: 'son'}],
  neden: [['Ön şarj olmadan ne olurdu?', 'Boş kondansatör ilk anda kısa devre gibi davranır. Röle doğrudan kapansaydı akım 392 V / 0,08 Ω, yani binlerce amper olurdu. Röle kontakları ark yapıp birbirine kaynayabilirdi. Bir sonraki arıza tam olarak budur.'],
    ['%95 ne anlama gelir?', 'Kondansatör, dirençle birlikte üstel dolar: her R × C süresinde kalan farkın %63’ü kapanır. Üç R × C sonunda %95’e ulaşılır. Bu araçta R = 500 Ω ve C = 833 µF, yani R × C = 0,42 s ve %95 için 1,25 s gerekir. Kalan 20 V’luk fark röle için zararsızdır.'],
    ['252 V nereden çıktı?', 'İki direnç gerilimi paylaşır: ön şarj direnci 500 Ω, boşaltma direnci 900 Ω. 392 × 900 / 1400 = 252 V. Ne kadar beklenirse beklensin bu değer aşılmaz; süre sınırı koymanın nedeni budur.']],
  grafik: []},

{id: 'yapisik', grup: 'role', ad: 'Akü rölesi yapışık kalıyor', halka: 'buton', T: 9, v0: 22, gecikme: .1, parca: 'air', sinyal: [], yapisik: 1, buton: 1,
  ozet: 'Kontakları kaynamış bir röle, bobini bırakılsa da açılmıyor. İkinci röle aküyü ayırıyor, TSAL ise yeşil yanmayarak uyarıyor.',
  bilgi: {alg: 'TSAL’in yeşil ışık devresi', esik: 'Kontağın gerçekten açık olması', sure: 'Anında', kes: 'Akım kesilir, tek kutup bağlı kalır', isik: '“TS off” yanmaz, TSAL karanlık', ac: 'Akü kutusu açılıp röle değişir'},
  step(t, st) { if (t >= 3 && st.sdc == null) st.sdc = st.ariza = t; return {P: 1.4, bar: yavasla(t, 2.2, 8), x: {}}; },
  adim: st => [
    {t: 0, a: 0, b: 'Tur bitti, araç yavaşlıyor', p: 'Akünün iki kutbunda birer röle (AIR) var. Birinin kontakları önceki bir ark yüzünden birbirine kaynamış, ama bunu henüz kimse bilmiyor.', k: ['EV 5.6.1'], c: 'yan'},
    {t: 3, a: 1, b: 'Sürücü yüksek gerilimi kapatıyor', p: 'Kokpit butonuna bastı. Kapatma devresi açıldı, iki rölenin de bobin akımı kesildi. İkisinin de açılması bekleniyor.', k: ['EV 6.1.5'], c: 'genis'},
    {t: st.air, a: 2, b: 'Biri açılıyor, diğeri yapışık', p: 'Artı kutuptaki röle yerinden kıpırdamadı. Eksi kutuptaki açıldığı için akımın dolaşacağı kapalı yol kalmadı. Kural iki röleyi bu yüzden ister.', k: ['EV 5.6.1', 'EV 5.6.2'], c: 'air'},
    {t: st.green, a: 4, b: 'Kırmızı söndü, yeşil yanmıyor', p: 'Gerilim 60 V’un altında, kırmızı ışık bu yüzden söndü. Yeşil ışık ise bütün rölelerin mekanik olarak açık olmasını ister; yapışık röle bunu engelliyor.', k: ['EV 4.10.3', 'EV 4.10.5'], c: 'tsal'},
    {t: st.green + .7, a: 4, b: 'Kokpitteki “TS off” da yanmıyor', p: 'Yeşil ışığın kopyası olan “TS off” göstergesi de karanlık. Sürücü araçtan inmeden sorunu görüyor ve ekibi uyarıyor.', k: ['EV 4.10.10', 'A 6.10.5'], c: 'gosterge'},
    {t: 8.6, a: 5, b: 'Bundan sonrası', p: 'Araç yüksek gerilimli kabul edilir: TSMS kapatılıp kilitlenir, HVD sökülür, gerilim ölçülür. Akü kutusu yalnız şarj alanındaki ayrılmış yerde açılır.', k: ['A 6.10.3', 'A 6.9.3', 'A 6.11.1'], c: 'son'}],
  neden: [['Kontak neden kaynar?', 'Yük altında açılan veya ön şarjsız kapanan rölede ark oluşur. Ark, kontak yüzeyini eritir; metal soğuyunca iki yüzey birleşir. Bobin bırakır, yay çeker, ama kaynağı koparamaz.'],
    ['TSAL kontağın durumunu nereden bilir?', 'Rölenin içinde ana kontakla aynı mile bağlı küçük bir yardımcı kontak vardır. TSAL devresi bobine verilen emri değil, bu kontağı okur. Kural “istenen” değil “gerçek mekanik durum” der (EV 4.10.5).'],
    ['Kırmızı ve yeşil neden ayrı devrelerdir?', 'İki ışığın devreleri birbirinden bağımsız olmalıdır (EV 4.10.6). Kırmızı yalnız gerilime, yeşil gerilime ve rölelere bakar. Biri bozulursa diğeri doğru söylemeye devam eder; ikisinin de sönük olması ise başlı başına bir uyarıdır.']],
  grafik: []},

{id: 'res', grup: 'as', ad: 'Uzaktan durdurma butonuna basılıyor', halka: 'res', T: 7.4, v0: 45, gecikme: .1, parca: 'res', sinyal: [], surucusuz: 1,
  ozet: 'Araçta sürücü yok. Görevli elindeki kumandaya basıyor; devre açılınca fren de kendiliğinden devreye giriyor.',
  bilgi: {alg: 'Görevli ve RES alıcısı', esik: 'Kumandadaki butona basılması', sure: 'Fren en geç 200 ms sonra', kes: 'Yüksek gerilim; acil fren devreye girer', isik: 'Durum ışığı mavi yanıp söner', ac: 'ASMS kapatılır, frenler elle bırakılır'},
  step(t, st, v) { if (t >= 3 && st.sdc == null) st.sdc = st.ariza = t; const d = st.sdc != null && t > st.sdc + .15 ? min(12, (t - st.sdc - .15) * 120) : 0; if (d && st.ebs == null) st.ebs = t; return {P: 2.6, dec: v > 0 ? d : 0, bar: 0, x: {g: v > 0 ? d : 0}}; },
  olc: [{k: 'g', ad: 'Yavaşlama', b: 'm/s²', d: 1, max: 15, esik: 10}],
  adim: st => [
    {t: 0, a: 0, b: 'Araç kendi kendine sürüyor', p: 'Sürücüsüz görevde araçta kimse bulunmaz. Dışarıdaki görevli uzaktan acil durdurma sisteminin (RES) kumandasını elinde tutar.', k: ['T 14.3.1', 'T 14.5.6'], c: 'yan'},
    {t: 3, a: 1, b: 'Araç pistten sapıyor, görevli butona basıyor', p: 'Araçtaki RES alıcısının rölesi kapatma devresine seri bağlıdır. Sinyal gelince zincir burada açılır.', k: ['T 14.3.3', 'T 14.3.4'], c: 'res'},
    {t: st.air, a: 3, b: 'Akü röleleri açılıyor', p: 'Motor gücü kesildi. Sürücülü araçta gerisini sürücünün freni tamamlardı; burada o yok.', k: ['EV 6.1.5'], c: 'genis'},
    {t: st.ebs, a: 3, b: 'Acil fren sistemi bırakılıyor', p: `Acil fren sistemi (EBS) enerjisini yay veya basınçlı gazda saklar ve onu bir valf tutar. Valf de aynı devreden beslenir: akım gidince valf açılır ve fren ${ms(st.ebs - st.sdc)} sonra başlar. Sınır 200 ms.`, k: ['T 15.2.1', 'T 15.2.2', 'T 15.4.1'], c: 'ebs'},
    {t: max(st.dur, st.green), a: 4, b: 'Araç durdu', p: `Yavaşlama 12 m/s². Kural ortalamanın 10 m/s²’nin üstünde olmasını ister. Araç ${fmt(st.dur - st.sdc, 1)} saniyede durdu ve frenler basılı kaldı.`, k: ['T 15.4.2', 'T 15.3.5'], c: 'yan2'},
    {t: 7, a: 5, b: 'Araca yaklaşmak için', p: 'Mavi ışık yanıp sönüyor ve aralıklı ses çalıyor: “AS Emergency”. Önce sürücüsüz sistem şalteri (ASMS) kapatılır, frenler ancak elle bırakma noktasından çözülür.', k: ['T 14.9.1', 'T 14.9.5', 'T 14.8.1'], c: 'son'}],
  neden: [['Fren neden enerji kesilince çalışıyor?', 'Pompalı bir fren arızada çalışmayabilir. EBS’nin enerjisi önceden doldurulmuştur; elektrik onu yalnızca geride tutar. Kablo kopsa da, akü bitse de fren devreye girer (T 15.2.1).'],
    ['200 ms ve 10 m/s² ne sağlar?', '45 km/sa hızda araç 200 ms’de 2,5 m gider. Ardından 10 m/s² ile yaklaşık 7,8 m’de durur. Yani butona basıldıktan sonra en çok 10 m kadar yol alır.'],
    ['Araç başlamadan önce neyi dener?', 'EBS her görevden önce kendini sınar: freni bırakır, basıncın gerçekten oluştuğunu ölçer. Sınama geçmeden araç “AS Ready” durumuna giremez (T 15.3.1).']],
  grafik: [{k: 'g', ad: 'Yavaşlama', b: 'm/s²', d: 1, min: 0, max: 15, esik: [[10, 'en az 10']]}, {k: 'v', ad: 'Hız', b: 'km/sa', min: 0, max: 60}]}
];

for (const sc of SENARYO) {
  const {R, st} = sim(sc); sc.R = R; sc.st = st; sc.ev = sc.adim(st).sort((a, b) => a.t - b.t);
  sc.grafik = [...sc.grafik.map(g => ({...g})), ...(sc.grafik.some(g => g.k === 'I') || sc.id === 'kisa' ? [OLC_V] : [OLC_V, {...OLC_I, max: sc.id === 'onsarj' ? 1 : 80, d: sc.id === 'onsarj' ? 2 : 0}])];
  if (sc.bariyer) sc.sBar = R[round(sc.bariyer / DT)].s;
}
export const at = (sc, t) => sc.R[min(sc.R.length - 1, max(0, round(t / DT)))];

// ---------- state of the whole electric system at time t: used by the 3D view, the diagram and the lamps ----------
export function durum(sc, t) {
  const st = sc.st, r = at(sc, t), ol = k => st[k] != null && t >= st[k] - 1e-9, sdc = ol('sdc'), air = ol('air');
  const lv = !(sc.lvYok && ol('ariza')), on = sc.id === 'onsarj', kapaliAir = on ? false : !air, onsarj = on && ol('on') && !ol('iptal');
  const d = {t, r, lv, acik: sdc ? sc.halka : null, sdc: !sdc && lv, airArti: on ? false : sc.yapisik ? true : !air, airEksi: on ? onsarj : !air, onsarj, bobin: on ? onsarj : !sdc && lv, sigorta: !ol('sig'), V: r.V, P: r.P, v: r.v};
  const roleAcik = !d.airArti && !d.airEksi && !d.onsarj; d.yuk = d.V > ESIK_V;
  d.tsal = !lv ? 'yok' : d.yuk ? 'kirmizi' : roleAcik ? 'yesil' : 'yok'; d.tsoff = d.tsal === 'yesil'; d.ams = sdc && sc.isik === 'AMS'; d.imd = sdc && sc.isik === 'IMD';
  d.r2d = !on && !sdc && lv; d.kesik = ol('cut'); d.ebs = ol('ebs'); d.bagli = kapaliAir || onsarj; return d;
}
