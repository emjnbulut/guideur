'use strict';
// Viewer for the ten example cars and the team's own UR-07E: one car, or two side by side / overlaid on the rear axle.
// A system can be isolated, circuits drawn into the car, and every part opened as a detailed model of its own (parca-*.js).
// Address: ornek.html#a=cat18x&b=ur04&kip=ust&p=fren&kompakt
{
const $ = s => document.querySelector(s), AV = window.ARACVERI, {sd} = window.ARACYARDIM;
// The team's own car has no page or table: its sizes were read from three photos (veri in ornek-arac.js), only the mass is published.
const BIZ = {id: 'ur07e', ad: 'UR-07E', takim: 'Uludağ Racing', yil: 'araç no E5', tip: 'ev', tb: {}, bol: {}, biz: true, v: {...window.ORNEK.ARAC.ur07e.veri, kutle: 240}};
const CARS = [...window.ARACLAR, BIZ], L = {ev: AV.ev.satir, cv: AV.cv.satir}, BUL = Object.fromEntries(CARS.map(c => [c.id, c]));
window.ARACLAR.forEach(c => { c.v = c.ek ? AV.ek[c.ek] : L[c.tip].find(r => r.t === c.t); });
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}

// ---------- what each part does ----------
const VURGU = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches) ? 0x2fc4c8 : 0x0a8f96;
const KAY = {foto: 'Biçimi ve yeri takımın yayımladığı görselden ölçüldü.', veri: 'Takımın yayımladığı bilgiye göre çizildi.', tahmin: 'Takım bu parçanın yerini yayımlamadı. Bu tür araçlarda bulunduğu yere kondu, biçimi temsilîdir.'};
const DEP = {sasi: 'Şasi', dinamik: 'Taşıt dinamiği', fren: 'Fren', aero: 'Aerodinamik', powertrain: 'Elektrikli tahrik', batarya: 'Batarya', icten: 'İçten yanmalı motor', elektrik: 'Elektronik', otonom: 'Sürücüsüz sistem'};
const NE = {
  govde: 'Taşıyıcı gövde: iki karbon tabaka arasında hafif bir çekirdek var. Eğilmede bir tabaka çekilir, öteki basılır; aralarındaki mesafe büyüdükçe panel kütlesi az artarken rijitliği çok artar. Süspansiyon yüklerini ve sürücüyü bu kabuk taşır.',
  govdeB: 'Bu kabuk taşıyıcı değildir; yükü içindeki boru kafes taşır. Görevi havayı düzgün akıtmak ve sürücüyü dışarıdan ayırmaktır.',
  kafes: 'Kaynaklı ince çelik borular üçgenler oluşturur. Üçgende borular eğilmez, yalnızca çekme ve basma taşır; bu yüzden az malzemeyle rijit bir yapı çıkar.',
  cember: 'Araç takla atarsa sürücünün başının ve ellerinin yere değmesini önler. Ana çember sürücünün arkasında, ön çember direksiyonun önündedir; destek boruları çemberin yatmasını engeller.',
  teker: 'Motorun, frenin ve direksiyonun bütün kuvveti yere lastiğin temas alanından geçer. Dış çap, aynı motor devrinde aracın hızını ve tekerlekteki torkun yere kaç newton olarak ulaşacağını belirler.',
  fren: 'Kaliper balataları diske iki yandan bastırır, sürtünme hareket enerjisini ısıya çevirir. Fren torku, sürtünme kuvveti ile diskin etkin yarıçapının çarpımıdır; büyük disk aynı basınçta daha çok tork verir ve ısıyı daha büyük kütleye dağıtır.',
  tmotor: 'Küçük ve yüksek devirli motor tekerleğin yanında durur, planet dişli devri düşürüp torku aynı oranda büyütür. Her tekerleğin torku ayrı verilebilir. Bedeli, tekerlekle birlikte zıplayan yaylanmayan kütlenin artmasıdır.',
  susp: 'Üst ve alt salıncak tekerleğin yolunu belirler. İtme ya da çekme çubuğu tekerleğin hareketini külbütöre, külbütör yaya ve amortisöre aktarır. Yay yükü taşır, amortisör hareketi ısıya çevirip salınımı söndürür.',
  tsal: 'Yüksek gerilim sisteminin durumunu dışarıdan gösterir (TSAL: Tractive System Active Light). Gerilim 60 V DC değerini ya da sistem geriliminin yarısını (hangisi düşükse) aşınca kırmızı yanıp söner; bataryanın bütün röleleri açık ve gerilim düşükse sürekli yeşil yanar (EV 4.10). Çemberin tepesinin hemen altındadır, çünkü her yönden görülmesi gerekir.',
  kesici: 'Basılınca kapatma devresi (SDC) açılır. Elektrikli araçta batarya çıkışındaki röleler açılıp yüksek gerilim kesilir; içten yanmalı araçta ateşlemenin, enjektörlerin ve yakıt pompasının elektriği gider.',
  koltuk: 'Koltuk ve 6 ya da 7 noktalı kemer sürücüyü araca bağlar; böylece araçla birlikte yavaşlar. Kafa desteği arkadan darbede başın geriye savrulmasını sınırlar.',
  gosterge: 'Direksiyon hızlıca çıkarılabilir. Ekranda hız, sıcaklık, batarya ya da motor durumu ve uyarılar görünür; düğmeler çekiş kontrolü gibi ayarları değiştirir.',
  pedal: 'Fren pedalı iki ayrı ana silindiri iter: biri ön, biri arka devreyi besler. Devrelerden biri kaçırırsa öteki frenlemeyi sürdürür. Gaz pedalında iki sensör vardır; değerleri uyuşmazsa tork kesilir.',
  onkanat: 'Bozulmamış havayla ilk karşılaşan parça. Ters kanat biçimi altındaki havayı hızlandırıp basıncı düşürür, ön aksı yere çeker. Uç levhaları ve dik plakalar havayı ön tekerleğin çevresinden ve aracın altına yönlendirir.',
  arkakanat: 'Havayı yukarı saptırır; tepkisi arka aksı yere bastırır. Üst üste dizilen flapların aralığından geçen hızlı hava, akışın dik flaptan kopmasını geciktirir; bu sayede tek parça kanattan daha çok bastırma üretir.',
  taban: 'Yerle taban arasındaki kanal önce daralır, sonra genişler. Dar yerde hava hızlanır, basıncı düşer ve araç aşağı çekilir; genişleyen bölüm havayı yavaşlatıp dışarı verir. Arkadaki kanatçıklar bu çıkışı güçlendirir.',
  sogutma: 'Pompa suyu sıcak parçaların çevresinde dolaştırır, ısı radyatörün ince kanatlarından havaya geçer. Atılan ısı hava debisiyle ve su ile hava arasındaki sıcaklık farkıyla artar; fan araç yavaşken de debi sağlar.',
  batarya: 'Hücreler seri bağlanınca gerilim, paralel bağlanınca akım kapasitesi büyür. Kutu bölmelere ayrılmıştır; böylece bir arıza ya da bakım sırasında tek bölmenin enerjisiyle uğraşılır. Çıkışı AIR denen iki röle keser.',
  inverter: 'Bataryanın doğru akımını çok hızlı açılıp kapanan yarı iletken anahtarlarla motorun üç fazlı akımına çevirir. Motorun torku bu akımın büyüklüğüyle, devri frekansıyla ayarlanır.',
  ecu: 'Pedal, direksiyon ve tekerlek sensörlerini okur, motorların torkunu hesaplayıp gönderir. Alçak gerilim aküsü ve sigortaları taşıyan dağıtım kartı da bu çevrededir.',
  lidar: 'Lazer darbesinin gidip dönme süresinden uzaklığı ölçer ve çevreyi nokta bulutu olarak verir. Sürücüsüz sistem dubaların yerini buradan çıkarır.',
  kamera: 'Dubaların rengini okur. Pistin solu mavi, sağı sarı dubayla işaretlidir; LiDAR yeri iyi ölçer, sol ile sağı kamera ayırır.',
  anten: 'Araç verisini kablosuz olarak pite yollar. Yüksek ve açık yerde durması gövdenin sinyali kesmesini azaltır.',
  kapak: 'Sürücünün arkasındaki bataryayı ve inverteri örter.',
  motor: 'Eksenel akılı motorda stator ile rotor yan yana iki disktir ve manyetik akı mil yönünde geçer. Kuvvet büyük yarıçapta oluştuğundan düşük devirde yüksek tork verir; zincir bu torku arka aksa taşır.',
  tahrik: 'Zincir dişlisinin oranı torku büyütür. Diferansiyel, virajda dış tekerleğin içtekinden hızlı dönmesine izin verir; sınırlı kaymalı olanı iç tekerlek boşa dönmeye başlayınca torku dıştakine aktarır.',
  icten: 'Hava ile yakıt silindirde yanar, basınç pistonu iter ve krank milini döndürür. Motosiklet motorunda debriyaj ve sıralı vites kutusu aynı gövdededir.',
  emme: 'Bütün hava tek bir kısıtlayıcıdan geçer: benzinde 20 mm, E85 yakıtında 19 mm. Gücün tavanını bu delik koyar. Plenum hava depolar, borular silindirlere dağıtır; boru boyu dolumun hangi devirde en iyi olacağını belirler.',
  egzoz: 'Yanmış gazı dışarı atar. Boru boyları, silindirden çıkan basınç dalgasının geri dönüp bir sonraki dolumu destekleyeceği devri ayarlar; susturucu sesi kural sınırının altına indirir.',
  depo: 'Yakıtı taşır. İçindeki bölmeler virajda yakıtın bir yana yığılıp pompanın hava emmesini önler.',
  hibrit: 'Küçük elektrik motoru, içten yanmalı motorun zayıf olduğu düşük devirde tork ekler. Kurallar bunu alçak gerilim sistemi sayar (CV 5.1.2).',
  arkadir: 'Bir eyleyici arka tekerlekleri birkaç derece çevirir. Düşük hızda önlerin tersine dönerlerse dönüş yarıçapı küçülür; elektrikle çalışanlar mekanik dayamayla en çok 6° ile sınırlanır (T 2.8.11).'
};
const SIRA = ['govde', 'kafes', 'cember', 'koltuk', 'onkanat', 'taban', 'arkakanat', 'teker', 'fren', 'susp', 'arkadir', 'pedal', 'tmotor', 'motor', 'icten', 'emme', 'egzoz', 'depo', 'tahrik', 'hibrit', 'batarya', 'inverter', 'kapak', 'sogutma', 'ecu', 'gosterge', 'kesici', 'tsal', 'anten', 'lidar', 'kamera'];
const grup = id => id.startsWith('motor') && id !== 'motor' ? 'tmotor' : id.replace(/^(teker|fren)..$/, '$1').replace(/^taban[LR]$/, 'taban');
const DIS = new Set(['govde', 'onkanat', 'arkakanat', 'taban', 'teker', 'cember', 'kapak', 'anten']);

// systems = headings of the part list; a car shows only the ones it has
const SIS = [['sasi', 'Şasi ve güvenlik', ['govde', 'kafes', 'cember', 'koltuk', 'kapak']], ['aero', 'Aerodinamik', ['onkanat', 'taban', 'arkakanat']], ['dinamik', 'Süspansiyon ve lastik', ['teker', 'susp', 'arkadir', 'gosterge']], ['fren', 'Fren ve pedallar', ['fren', 'pedal']], ['tahrik', 'Tahrik', ['tmotor', 'motor', 'inverter', 'tahrik', 'sogutma']], ['icten', 'Motor', ['icten', 'emme', 'egzoz', 'depo', 'hibrit']], ['batarya', 'Batarya', ['batarya']], ['elektrik', 'Elektronik', ['ecu', 'kesici', 'tsal', 'anten']], ['otonom', 'Sürücüsüz sistem', ['lidar', 'kamera']]];

// ---------- state ----------
const okuH = () => new URLSearchParams(location.hash.slice(1).replace(/&?kompakt\b/, ''));
const D = {a: 'cat18x', b: '', kip: 'yan', bak: 'capraz', kabuk: 'dolu', patlat: 0, olcu: false, surucu: false, sec: null, sekme: 'parca', sis: '', devre: '', dugum: '', acil: null, detay: '', alt: -1, ac: 0, calis: false, numara: true};
const kompakt = /\bkompakt\b/.test(location.hash); document.body.classList.toggle('kompakt', kompakt);
const AZ = matchMedia('(prefers-reduced-motion: reduce)');
function hashOku() { const q = okuH(); if (BUL[q.get('a')]) D.a = q.get('a'); D.b = BUL[q.get('b')] && q.get('b') !== D.a ? q.get('b') : ''; D.kip = q.get('kip') === 'ust' ? 'ust' : 'yan'; D.istek = q.get('p') || ''; D.istekDevre = q.get('d') || ''; }
hashOku(); D.olcu = !kompakt && innerWidth > 1020 && !D.istek && !D.istekDevre;
const hashYaz = () => { try { history.replaceState(null, '', '#a=' + D.a + (D.b ? '&b=' + D.b + (D.kip === 'ust' ? '&kip=ust' : '') : '') + (D.detay ? '&p=' + D.detay : D.devre ? '&d=' + D.devre : '') + (kompakt ? '&kompakt' : '')); } catch (e) {} if (parent !== window && !kompakt) parent.postMessage({fsYer: D.detay ? `parca-${D.a}-${D.detay}` : D.devre ? `devre-${D.a}-${D.devre}` : `modeller-${D.a}${D.b ? '-' + D.b : ''}`}, '*'); };

let T, Orb, re, sahne, sahne2, cam, kon, gun, gun2, zemin, zemin2, A, B, vurgu = [], cizgiler, istek = 0, ucus = null, PM = null, X = null, devreL = [], DV = null, gorunur = true, sonT = 0;
const yer = (x, y, z, dy = 0) => new T.Vector3(x, z, -(y + dy)), koyuMu = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && gece.matches), gece = matchMedia('(prefers-color-scheme: dark)');

function kurulum(M) {
  T = M.T; const c = $('#c');
  re = new T.WebGLRenderer({canvas: c, antialias: true, alpha: true, powerPreference: 'high-performance'}); re.toneMapping = T.NeutralToneMapping; re.shadowMap.enabled = true; re.shadowMap.autoUpdate = false; re.shadowMap.type = T.PCFShadowMap;
  re.setPixelRatio(kalite.pr);
  const isik = (s, g) => { g.castShadow = true; g.shadow.mapSize.set(innerWidth < 700 ? 1024 : 2048, innerWidth < 700 ? 1024 : 2048); g.shadow.bias = -.0004; g.shadow.normalBias = .004; s.add(g, g.target, new T.HemisphereLight(0xffffff, 0x8899aa, .45)); return g; }, yerYuzu = (s, o) => { const z = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({opacity: o})); z.rotation.x = -Math.PI / 2; z.position.y = -.004; z.receiveShadow = true; s.add(z); return z; };
  sahne = new T.Scene(); sahne2 = new T.Scene(); const pm = new T.PMREMGenerator(re), oda = window.ORNEK.studyo(T); sahne.environment = sahne2.environment = pm.fromScene(oda, .02).texture; pm.dispose();
  gun = isik(sahne, new T.DirectionalLight(0xffffff, 2.4)); gun.position.set(4.2, 6, -3.8); gun.target.position.set(.9, .3, 0); Object.assign(gun.shadow.camera, {left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 16});
  gun2 = isik(sahne2, new T.DirectionalLight(0xffffff, 2.4)); gun2.position.set(2.6, 5, 3.6); Object.assign(gun2.shadow.camera, {left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: .5, far: 13});
  zemin = yerYuzu(sahne, .26); zemin2 = yerYuzu(sahne2, .2);
  cam = new T.PerspectiveCamera(26, 1, .05, 80); Orb = M.OrbitControls; kon = new Orb(cam, c); kon.enableDamping = true; kon.dampingFactor = .12; kon.maxPolarAngle = Math.PI * .62; kon.minDistance = .6; kon.maxDistance = 16; kon.addEventListener('change', iste);
  if (kompakt) { c.style.touchAction = 'pan-y'; kon.enableZoom = false; c.addEventListener('pointerdown', () => { kon.enableZoom = true; }); c.addEventListener('pointerleave', () => { kon.enableZoom = false; }); } // inside an article the page must keep scrolling
  kon.addEventListener('start', () => { ucus = null; });
  const tema = () => { const k = koyuMu(); for (const s of [sahne, sahne2]) s.environmentIntensity = k ? .95 : .8; re.toneMappingExposure = k ? 1.12 : 1; if (DV) devreSec(D.devre, true); if (D.sec) vurgula(); iste(); };
  gece.addEventListener('change', tema); new MutationObserver(tema).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']}); tema();
  new ResizeObserver(boyutla).observe($('#sahne'));
  new IntersectionObserver(e => { gorunur = e[e.length - 1].isIntersecting; if (gorunur) iste(); }).observe(c); // nothing is drawn while the viewer is scrolled away
  document.addEventListener('visibilitychange', () => { if (!document.hidden) iste(); });
  let bas = null; c.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; }); c.addEventListener('pointerup', e => { if (bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 6) tikla(e); bas = null; });
  c.addEventListener('dblclick', () => { if (!D.detay && D.sec && D.sec.m === 'A') detayAc(D.sec.g); });
  c.addEventListener('keydown', e => { const y = {ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08]}[e.key], z = {'+': .88, '=': .88, '-': 1.14}[e.key]; if (!y && !z) return; e.preventDefault(); const s = new T.Spherical().setFromVector3(cam.position.clone().sub(kon.target)); if (y) { s.theta += y[0]; s.phi = Math.min(kon.maxPolarAngle, Math.max(.05, s.phi + y[1])); } else s.radius *= z; cam.position.setFromSpherical(s).add(kon.target); kon.update(); iste(); });
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); durum('Ekran kartı bağlantısı koptu. Sayfayı yenile.'); });
}
function durum(m) { const d = $('#durum'); d.hidden = !m; d.textContent = m || ''; }
function boyutla() { const s = $('#sahne'), w = s.clientWidth, h = s.clientHeight; if (!w || !h) return; const ilk = !boyutla.w; boyutla.w = w; boyutla.h = h; re.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (ilk || !D.oynadi) { if (X) parcaBak(true); else bak(D.bak, true); } if (istek) { cancelAnimationFrame(istek); istek = 0; } if (gorunur && (X || A)) cizim(performance.now()); else iste(); }
// lowers the resolution for good when a run of frames is slow
const kalite = {pr: Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2), n: 0, top: 0, olc(ms) { if (ms > 250 || document.hidden) { this.n = this.top = 0; return; } this.top += ms; if (++this.n < 24) return; const o = this.top / this.n; this.n = this.top = 0; if (o > 26 && this.pr > .8) { this.pr = Math.max(.75, this.pr * .8); re.setPixelRatio(this.pr); boyutla.w && re.setSize(boyutla.w, boyutla.h, false); } }};
const canli = () => (X && (D.calis || X.gecis)) || (!X && DV);
function iste() { if (!istek && gorunur) istek = requestAnimationFrame(cizim); }
function cizim(t) {
  istek = 0; if (!boyutla.w || !gorunur) return; const dt = Math.min(.05, sonT ? (t - sonT) / 1000 : .016); if (cizim.akti) kalite.olc(t - sonT); sonT = t;
  if (ucus) { const u = Math.min(1, (t - ucus.t0) / 420), e = u * u * (3 - 2 * u); cam.position.lerpVectors(ucus.p0, ucus.p1, e); kon.target.lerpVectors(ucus.h0, ucus.h1, e); if (u >= 1) ucus = null; }
  if (X) parcaKare(t, dt); else if (DV) devreKare(dt);
  const d = kon.update(); etiketle(); re.render(X ? sahne2 : sahne, cam); cizim.akti = !!(ucus || d || canli()); if (cizim.akti) iste();
}

// ---------- cars ----------
const hayalet = () => new T.MeshStandardMaterial({color: 0xd6338f, roughness: .55, metalness: 0, transparent: true, opacity: .42});
let GOLGE = null; const golge = () => GOLGE ||= new Proxy({}, {get(o, k) { return o[k] ||= new T.MeshStandardMaterial({color: 0x8d949c, roughness: .6, metalness: 0, transparent: true, opacity: k === 'koyu' ? .13 : .1, depthWrite: false}); }});
function yap() {
  devreKapat(); [A, B].forEach(m => { if (m) { geri(m); sahne.remove(m.kok); m.sil(); } }); vurgu = [];
  const kur = id => { const m = window.ORNEK.kur(T, id, BUL[id].v, window.ORNEK.ARAC[id]); sahne.add(m.kok); m.kok.updateMatrixWorld(true); return m; };
  A = kur(D.a); B = D.b ? kur(D.b) : null; devreL = [];
  for (const m of [A, B]) if (m) { const k = new T.Box3(); for (const [i, g] of Object.entries(m.parcalar)) if (i !== 'surucu') k.expandByObject(g); m.kutu = {x0: k.min.x, x1: k.max.x, z1: k.max.y}; m.dy = 0; }
  if (B && D.kip === 'yan') { A.dy = 1.05; B.dy = -1.05; A.kok.position.z = -1.05; B.kok.position.z = 1.05; }
  if (B && D.kip === 'ust') { const h = B.hayalet = hayalet(); for (const [i, g] of Object.entries(B.parcalar)) { if (!DIS.has(grup(i))) g.visible = false; else g.traverse(o => { if (o.isMesh) { o.material = h; o.castShadow = false; } }); } }
  if (D.sec && !Object.values(A.parcalar).some(g => grup(g.userData.id) === D.sec.g) && !(B && D.sec.m === 'B')) D.sec = null;
  if (B) { D.sekme = D.sekme === 'devre' ? 'parca' : D.sekme; D.sis = ''; } if (D.sis && !sistemler().some(s => s[0] === D.sis)) D.sis = '';
  durumla(); cizgi(); panel(); kart();
}
// parts outside the shown system (or circuit) become a faint shadow; geri() gives them their own material back
const geri = m => { for (const g of Object.values(m.parcalar)) g.traverse(o => { if (o.userData.asil) { o.material = o.userData.asil; o.castShadow = true; o.userData.asil = null; } }); };
function solgun(m, ac) { const g0 = golge()[koyuMu() ? 'koyu' : 'acik']; for (const [i, g] of Object.entries(m.parcalar)) { if (ac.has(grup(i)) || i === 'surucu') continue; g.traverse(o => { if (!o.isMesh || o.userData.vurgu) return; o.userData.asil ||= o.material; o.material = g0; o.castShadow = false; }); } }
function durumla() {
  geri(A); A.saydam(D.kabuk); A.patlat(D.patlat); A.parcalar.surucu.visible = D.surucu;
  if (B && D.kip === 'yan') { B.saydam(D.kabuk); B.patlat(D.patlat); B.parcalar.surucu.visible = D.surucu; }
  if (B && D.kip === 'ust') { B.patlat(D.patlat); B.parcalar.govde.visible = D.kabuk !== 'gizli'; }
  const g = DV ? new Set(DV.d.goster) : D.sis ? new Set(SIS.find(s => s[0] === D.sis)[2]) : null; if (g && !B) solgun(A, g);
  document.querySelectorAll('[data-kabuk]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kabuk === D.kabuk));
  document.querySelectorAll('[data-kip]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kip === D.kip));
  $('#kip').hidden = !D.b; $('#patlat').value = D.patlat * 100; $('#olcu').checked = D.olcu; $('#surucu').checked = D.surucu;
  vurgula(); re.shadowMap.needsUpdate = true; iste();
}
function vurgula() {
  vurgu.forEach(o => { o.parent && o.parent.remove(o); o.material.dispose(); }); vurgu = []; if (!D.sec || D.sis || DV) return; const m = D.sec.m === 'B' && B ? B : A;
  for (const g of Object.values(m.parcalar)) if (grup(g.userData.id) === D.sec.g) { const L = []; g.traverse(o => { if (o.isMesh) L.push(o); }); for (const o of L) { const v = new T.Mesh(o.geometry, new T.MeshBasicMaterial({color: VURGU(), transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2})); v.position.copy(o.position); v.quaternion.copy(o.quaternion); v.scale.copy(o.scale); v.userData.vurgu = true; v.visible = o.visible || D.kabuk === 'gizli'; o.parent.add(v); vurgu.push(v); } }
}

// ---------- camera ----------
const uc = (p1, h1, hemen) => { if (hemen || AZ.matches) { ucus = null; cam.position.copy(p1); kon.target.copy(h1); kon.update(); } else ucus = {t0: performance.now(), p0: cam.position.clone(), p1, h0: kon.target.clone(), h1}; iste(); };
function mercek(kokpit) { const f = kokpit ? 64 : 26; if (cam.fov !== f) { cam.fov = f; cam.updateProjectionMatrix(); } kon.rotateSpeed = kokpit ? -.35 : 1; kon.enableZoom = !kokpit && !kompakt; kon.enablePan = !kokpit; kon.minDistance = kokpit ? .01 : .6; kon.maxPolarAngle = kokpit ? Math.PI * .8 : Math.PI * .62; }
function bak(ad, hemen) {
  D.bak = ad; if (!D.a || !A) return; const cift = B && D.kip === 'yan', w = boyutla.w / boyutla.h, cx = 1.02, hy = .46;
  document.querySelectorAll('[data-bak]').forEach(b => b.setAttribute('aria-pressed', b.dataset.bak === ad));
  if (ad === 'kokpit') { // the driver's eyes: just in front of the head restraint, at its height
    if (D.surucu) { D.surucu = false; durumla(); } const h = window.ORNEK.ARAC[D.a].cember, k = h.kafa, z = (k.z || .83) + .035, x = h.x + .27, e = yer(x, 0, z, A.dy); mercek(true); kon.maxDistance = .05; return uc(e, yer(x + .046, 0, z - .015, A.dy), true); }
  if (cam.fov !== 26) { mercek(false); hemen = true; }
  const YON = {capraz: [.78, .62, .36], yan: [0, 1, .045], ust: [0, .0015, 1], on: [1, 0, .07], arka: [-.8, .58, .42]}[ad], y = new T.Vector3(YON[0], YON[2], -YON[1]).normalize();
  // half extents (metres) seen from each direction
  const gen = {capraz: cift ? 2.35 : 1.62, yan: 1.75, ust: 1.75, on: cift ? 2.05 : 1.0, arka: cift ? 2.3 : 1.6}[ad], yuk = {capraz: cift ? 1.3 : 1.12, yan: .8, ust: cift ? 2.05 : 1.02, on: .8, arka: cift ? 1.25 : 1.0}[ad], tg = Math.tan(cam.fov * Math.PI / 360), pay = 1.06 + D.patlat * .62, u = Math.max(gen * pay / (tg * w), yuk * pay / tg) + (ad === 'yan' || ad === 'ust' ? .4 : .5);
  const h1 = new T.Vector3(cx, ad === 'ust' ? 0 : hy + D.patlat * .14, 0), p1 = h1.clone().addScaledVector(y, u); kon.maxDistance = Math.max(16, u * 1.6); uc(p1, h1, hemen);
}

// comes closer to the shown system or circuit, from the same diagonal; nothing selected = the whole car again
function odakla(nokta) {
  if (B || D.bak === 'kokpit') return; D.oynadi = false; if (!nokta) return bak('capraz'); const k = new T.Box3(); nokta.forEach(p => k.expandByPoint(p)); const c = k.getCenter(new T.Vector3()), r = Math.max(.52, k.getSize(new T.Vector3()).length() / 2), tam = 1.62; if (r > tam * .72) return bak('capraz');
  D.bak = 'capraz'; document.querySelectorAll('[data-bak]').forEach(b => b.setAttribute('aria-pressed', 'false')); const u = r * 1.12 / Math.tan(cam.fov * Math.PI / 360) / Math.min(1, boyutla.w / boyutla.h) + .2; uc(c.clone().addScaledVector(new T.Vector3(.78, .36, -.62).normalize(), u), c);
}
const kose = L => { const k = new T.Box3(); L.forEach(g => k.expandByObject(g)); return [k.min, k.max]; };

// ---------- dimension lines and labels ----------
let ET = [];
const etiketSil = () => { ET = []; $('#etiket').textContent = ''; };
const etiketEkle = (p, m, sinif, uc, nesne) => { const s = document.createElement(sinif === 'no' ? 'button' : 'span'); s.textContent = m; if (sinif) s.className = sinif; if (nesne) Object.assign(s, nesne); $('#etiket').append(s); ET.push([p, s, uc]); return s; };
function cizgi() {
  if (cizgiler) { sahne.remove(cizgiler); cizgiler.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); } cizgiler = new T.Group(); sahne.add(cizgiler); if (X) return; etiketSil();
  const cift = B && D.kip === 'yan';
  if (cift) for (const m of [A, B]) etiketEkle(yer(m.kutu.x0 - .1, 0, m.kutu.z1 + .16, m.dy), BUL[m.id].ad, 'ad');
  if (DV) return devreEtiket();
  if (D.olcu && D.patlat === 0 && D.bak !== 'kokpit' && !D.sis) for (const m of [A, B]) {
    if (!m || (m === B && D.kip === 'ust')) continue; const v = BUL[m.id].v, mm = x => x / 1000, dis = m.dy < 0 ? -1 : 1, dy = m.dy, N = x => (BUL[m.id].biz ? '≈\u00a0' : '') + sd(x, 0) + ' mm';
    const ok = (a, b, ek, t) => { const Q = []; Q.push(yer(...a, dy), yer(...b, dy)); for (const p of [a, b]) Q.push(yer(p[0] - ek[0], p[1] - ek[1], p[2] - ek[2], dy), yer(p[0] + ek[0], p[1] + ek[1], p[2] + ek[2], dy)); const c = new T.LineSegments(new T.BufferGeometry().setFromPoints(Q), new T.LineBasicMaterial({color: VURGU(), depthTest: false, transparent: true})); c.renderOrder = 5; cizgiler.add(c); etiketEkle(yer((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, dy), t, '', [Q[0], Q[1], c]); };
    const y1 = dis * (mm(v.en) / 2 + .1), y2 = dis * (mm(v.en) / 2 + .3), or = (m.kutu.x0 + m.kutu.x1) / 2;
    ok([0, y1, .003], [mm(v.dm), y1, .003], [0, .05, 0], 'Dingil ' + N(v.dm)); ok([or - mm(v.boy) / 2, y2, .003], [or + mm(v.boy) / 2, y2, .003], [0, .05, 0], 'Boy ' + N(v.boy));
    ok([m.kutu.x1 + .16, -mm(v.en) / 2, .003], [m.kutu.x1 + .16, mm(v.en) / 2, .003], [.05, 0, 0], 'En ' + N(v.en));
    ok([mm(v.dm), -mm(v.iz1) / 2, .003], [mm(v.dm), mm(v.iz1) / 2, .003], [.05, 0, 0], 'Ön iz ' + N(v.iz1)); ok([0, -mm(v.iz2) / 2, .003], [0, mm(v.iz2) / 2, .003], [.05, 0, 0], 'Arka iz ' + N(v.iz2));
    ok([m.kutu.x0 - .12, 0, 0], [m.kutu.x0 - .12, 0, mm(v.yuk)], [.05, 0, 0], 'Yükseklik ' + N(v.yuk));
  }
  iste();
}
function etiketle() {
  if (!ET.length) return; const w = boyutla.w, h = boyutla.h, K = [], q = new T.Vector3(), q2 = new T.Vector3(); cam.updateMatrixWorld(); // labels move apart; dimensions seen end-on are hidden
  for (const e of ET) { const [p, s, uc] = e; e[3] ||= s.offsetWidth; e[4] ||= s.offsetHeight; let g = true; if (uc) { q.copy(uc[0]).project(cam); q2.copy(uc[1]).project(cam); g = uc[2].visible = Math.hypot((q.x - q2.x) * w, (q.y - q2.y) * h) / 2 > 95; } q.copy(p).project(cam); const x = (q.x + 1) / 2 * w, y = (1 - q.y) / 2 * h; g = g && q.z < 1; if (g) { const a = e[3], b = e[4], U = Math.max(4, Math.min(w - a - 4, x - a / 2)); let Y = y - b / 2; for (let i = 0; i < 6 && K.some(k => U < k[0] + k[2] + 3 && U + a + 3 > k[0] && Y < k[1] + k[3] + 2 && Y + b + 2 > k[1]); i++) Y += (i % 2 ? -1 : 1) * (b + 3) * (i + 1); g = x > -40 && x < w + 40 && Y > -10 && Y < h; K.push([U, Y, a, b]); s.style.transform = `translate(${U.toFixed(1)}px,${Y.toFixed(1)}px)`; if (s.className.startsWith('no')) { const k = y - Y - b / 2; s.style.setProperty('--b', Math.abs(k) > b * .6 ? (Math.abs(k) - b / 2).toFixed(1) + 'px' : '0px'); s.classList.toggle('alta', k > 0); } } const v = g ? '' : 'hidden'; if (e[5] !== v) s.style.visibility = e[5] = v; }
}

// ---------- picking, card, panel ----------
function isin(e, L) { const r = $('#c').getBoundingClientRect(), I = new T.Raycaster(); I.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); return I.intersectObjects(L, true); }
function tikla(e) {
  if (X) { for (const v of isin(e, [X.kok])) { let g = v.object; while (g && !X.k.A.includes(g)) g = g.parent; if (g && !(v.object.material.transparent && X.k.A.indexOf(g) !== D.alt)) return altSec(X.k.A.indexOf(g)); } return altSec(-1); }
  const ac = DV ? new Set(DV.d.goster) : D.sis && !B ? new Set(SIS.find(s => s[0] === D.sis)[2]) : null;
  for (const v of isin(e, [A.kok, ...(B && D.kip === 'yan' ? [B.kok] : [])])) {
    let g = v.object, gor = true; if (g.userData.vurgu) continue; while (g && !(g.userData && g.userData.dep)) { gor = gor && g.visible; g = g.parent; } if (!g || !gor || !g.visible || g.userData.id === 'surucu') continue;
    const k = grup(g.userData.id); if (ac && !ac.has(k)) continue; if (D.kabuk === 'saydam' && ['govde', 'kapak', 'onkanat', 'arkakanat', 'taban'].includes(k)) continue; let u = g; while (u && u !== A.kok && !(B && u === B.kok)) u = u.parent; return sec(k, B && u === B.kok ? 'B' : 'A');
  }
  if (D.sec) sec(null);
}
function sec(g, m = 'A', liste) {
  D.sec = g ? {g, m} : null; if (g && liste && !DIS.has(g) && D.kabuk === 'dolu' && !D.sis) { D.kabuk = 'saydam'; durumla(); } else { vurgula(); iste(); }
  kart(); document.querySelectorAll('#parcalar [data-p]').forEach(b => b.setAttribute('aria-pressed', !!D.sec && D.sec.m === 'A' && b.dataset.p === D.sec.g));
}
const parca = (m, g) => Object.values(m.parcalar).find(p => grup(p.userData.id) === g);
const detaylar = (g, c) => PM ? PM.detaylar(g, c) : ['kapak'].includes(g) ? [] : [g];
function kart() {
  const k = $('#kart'); k.hidden = !D.sec || !!X; if (k.hidden) return; const {g, m} = D.sec, M = m === 'B' && B ? B : A, c = BUL[M.id], p = parca(M, g).userData, boru = c.v.sasi === 'boru', d = p.dep, tb = c.tb[d], hedef = c.biz ? 'karsilastir' : c.bol[d] ? `a-${c.id}-${d}` : `a-${c.id}`, de = detaylar(g, c);
  k.innerHTML = `<h2>${esc(p.ad)}</h2><button class="kapat" aria-label="Kartı kapat">×</button><p>${KU(NE[g === 'govde' && boru ? 'govdeB' : g] || '')}</p>${p.metin ? `<p>${esc(p.metin)}</p>` : ''}${de.length ? `<p><button class="ana" data-ac="${g}" data-arac="${M.id}">Parçayı aç ve incele</button></p>` : ''}${tb && !/^(Yok|Değer yayımlanmadı)/.test(tb) ? `<p class="deger"><b>${esc(c.ad)}, ${DEP[d].toLocaleLowerCase('tr')}:</b> ${tb}</p>` : ''}<p class="kay">${c.biz && p.kaynak !== 'tahmin' ? 'Biçimi ve yeri aracın üç fotoğrafından ölçüldü.' : KAY[p.kaynak]} <a href="../index.html#${hedef}" target="_top" data-git="${hedef}">${c.biz ? 'Sayılarla karşılaştır' : c.bol[d] ? `${DEP[d]} bölümünü oku` : 'Araç sayfasını aç'}</a></p>`;
  if (window.IPUCU) window.IPUCU.isaretle(k); k.scrollTop = 0;
}
const SAT = [['dm', 'Dingil mesafesi', 'mm'], ['iz1', 'Ön iz', 'mm'], ['iz2', 'Arka iz', 'mm'], ['boy', 'Boy', 'mm'], ['en', 'En', 'mm'], ['yuk', 'Yükseklik', 'mm'], ['lastik', 'Lastik çapı', 'mm'], ['kutle', 'Kütle (sürücüsüz)', 'kg'], ['on', 'Ön aks yükü', '%']];
const sistemler = () => { const v = new Set(Object.keys(A.parcalar).map(grup)); return SIS.map(([i, a, L]) => [i, a, L.filter(g => v.has(g))]).filter(s => s[2].length); };
// small pictures: 3d/parca/<car>.webp is one sheet, six cells wide, in the order of PM.sira(car)
const resim = (g, c) => { const L = window.PARCASIRA && window.PARCASIRA[c.id], i = L ? L.indexOf(detaylar(g, c)[0]) : -1; return i < 0 ? '<i class="rs bos"></i>' : `<i class="rs" style="background-image:url(parca/${c.id}.webp);background-size:600% ${Math.ceil(L.length / 6) * 100}%;background-position:${i % 6 * 20}% ${Math.ceil(L.length / 6) > 1 ? Math.floor(i / 6) / (Math.ceil(L.length / 6) - 1) * 100 : 0}%"></i>`; };
function panel() {
  if (X) return parcaPanel(); const a = BUL[D.a], b = D.b && BUL[D.b], P = $('#panel');
  const S = [['parca', 'Parçalar'], ...(b ? [] : [['devre', 'Devreler']]), ['olcu', 'Ölçüler']];
  P.innerHTML = `<h2>${esc(a.ad)}${b ? ' ve ' + esc(b.ad) : ''}</h2><p>${esc(a.takim)}, ${a.yil}${b ? '; ' + esc(b.takim) + ', ' + b.yil : ''}</p><div class="sekme" role="tablist">${S.map(([i, t]) => `<button role="tab" data-sekme="${i}" aria-selected="${D.sekme === i}">${t}</button>`).join('')}</div><div id="ici" role="tabpanel">${{parca: pParca, devre: pDevre, olcu: pOlcu}[D.sekme](a, b)}</div>`;
  if (window.IPUCU) window.IPUCU.isaretle($('#ici')); if (D.sekme === 'devre' && DV && DV.d.acil) acilYaz();
}
function pParca(a, b) {
  const n = g => Object.values(A.parcalar).filter(p => grup(p.userData.id) === g).length, satir = g => `<li><button data-p="${g}" aria-pressed="${!!D.sec && D.sec.m === 'A' && D.sec.g === g}">${resim(g, a)}<span>${esc(parca(A, g).userData.ad)}${n(g) > 1 ? ` (${n(g)})` : ''}</span></button></li>`;
  return `<p class="not">${b ? `${esc(a.ad)} aracının parçaları.` : 'Bir sistem seç: araçta yalnız o kalır. Sonra bir parçayı aç, içine bak.'}</p><div id="parcalar">${sistemler().map(([i, t, L]) => `<section class="${D.sis === i ? 'acik' : ''}"><button class="bas" data-sis="${i}" aria-expanded="${D.sis === i || !!b && D.sisB === i}"><span>${t}</span><small>${L.length}</small></button>${D.sis === i || b && D.sisB === i ? `<ul>${L.map(satir).join('')}</ul>` : ''}</section>`).join('')}</div>${b && D.kip === 'ust' ? `<p class="not">Pembe, saydam araç: ${esc(b.ad)}. İki aracın arka aksları aynı noktada.</p>` : ''}${D.sis ? '<p><button data-sis="">Bütün aracı göster</button></p>' : ''}`;
}
function pOlcu(a, b) {
  const Y = (c, k, q) => { const x = c.v[k]; return x == null ? '–' : q === '%' ? '%' + sd(x, 1) : (c.biz && k !== 'kutle' ? '≈\u00a0' : '') + sd(x, 0) + (b ? '' : '\u00a0' + q); };
  return `<table><thead><tr><th>${a.biz || b && b.biz ? 'Ölçü' : 'Takımın bildirdiği'}</th><th>${b ? esc(a.ad) : 'değer'}</th>${b ? `<th>${esc(b.ad)}</th>` : ''}</tr></thead><tbody>${SAT.map(([k, t, q]) => `<tr><td>${t}${b ? ` (${q})` : ''}</td><td>${Y(a, k, q)}</td>${b ? `<td>${Y(b, k, q)}</td>` : ''}</tr>`).join('')}</tbody></table>
${a.biz || b && b.biz ? '<p class="not">UR-07E üç fotoğraftan çizildi: ≈ ile yazılan ölçüler fotoğraflardan hesaplandı ve birkaç santim sapabilir. 240 kg takımın yayımladığı değerdir. İç parçaların yeri tahmindir.</p>' : ''}${a.biz ? '' : `<p class="not">Takımlar çizim dosyalarını yayımlamadığı için bunlar birebir kopya değil. Aks ölçüleri ve lastik çapı takımın tablosundan; dış biçim ${a.yil} görselinden ölçüldü. Boy, en ve yükseklik takımın beyanından birkaç santim sapabilir.</p>`}`;
}

// ---------- circuits ----------
async function modul() { // detail drawings are loaded when they are first needed
  if (PM) return PM; if (location.protocol === 'file:') throw new Error('dosya'); const [k, a, b, v, d] = await Promise.all(['kit', 'a', 'b', 'veri', 'devre'].map(x => import(`./parca-${x}.js`))); return PM = {...k, F: {...a, ...b}, ...v, ...d};
}
const KU = h => h.replace(/\b(EV|CV|DV|T) (\d+(?:\.\d+)+)/g, (m, a, n) => `<a class="kural" data-r="${m}" href="../index.html#r-${a}-${n.replace(/\./g, '-')}" target="_top">${a}\u00a0${n}</a>`);
const hataYaz = e => { console.error(e); durum(''); const i = $('#ici') || $('#panel'); i.insertAdjacentHTML('afterbegin', `<p class="uyari">${location.protocol === 'file:' ? 'Ayrıntılı parça çizimleri diskten açılan sayfada çalışmaz; internetteki adresten aç: guideur.github.io' : 'Ayrıntılı çizimler yüklenemedi. Bağlantıyı denetleyip sayfayı yenile.'}</p>`); };
const devreListe = () => { if (!devreL.length) { const p = D.patlat; A.patlat(0); A.kok.updateMatrixWorld(true); devreL = PM.devreler(A, BUL[D.a], window.ORNEK.ARAC[D.a]); A.patlat(p); } return devreL; };
function pDevre() {
  if (!PM) { modul().then(() => { if (D.sekme === 'devre' && !X) panel(); }).catch(hataYaz); return '<p class="not">Yükleniyor…</p>'; }
  return `<p class="not">Bir devre seç: yolu araçta çizilir. Kabloların ve boruların geçtiği yer temsilîdir.</p><div id="devreler">${devreListe().map(d => { const ac = D.devre === d.id; return `<section class="${ac ? 'acik' : ''}"><button class="bas" data-devre="${ac ? '' : d.id}" aria-expanded="${ac}"><span>${d.ad}</span><small>${d.D.length}</small></button>${ac ? `<p>${KU(d.oz)}</p>${d.acil ? '<div id="acil"></div>' : ''}<ol class="dugum">${d.D.map((q, i) => `<li><button data-dugum="${q.id}" aria-expanded="${D.dugum === q.id}"><b>${i + 1}</b><span>${q.ad}</span></button>${D.dugum === q.id ? `<p>${KU(q.metin)}</p>` : ''}</li>`).join('')}</ol>` : ''}</section>`; }).join('')}</div>`;
}
function devreKapat() { if (!DV) return; sahne.remove(DV.c.kok); DV.c.sil(); lamba(null); DV = null; D.acil = null; }
function devreSec(id, tema) {
  const eski = D.acil; devreKapat(); D.devre = id; D.dugum = tema ? D.dugum : ''; if (id) { const d = devreListe().find(x => x.id === id); if (d) { DV = {d, c: PM.cizDevre(d, koyuMu()), t: 0, hv: 1, sdc: 1}; sahne.add(DV.c.kok); if (D.patlat) D.patlat = 0; if (D.surucu) D.surucu = false; D.sec = null; if (tema) D.acil = eski; } else D.devre = ''; }
  D.sis = ''; durumla(); cizgi(); if (!tema) { panel(); hashYaz(); odakla(DV && DV.d.D.map(q => yer(...q.p, A.dy))); } kart(); iste();
}
function devreEtiket() { DV.d.D.forEach((q, i) => { const s = etiketEkle(yer(...q.p, A.dy), D.dugum === q.id ? `${i + 1} ${q.ad}` : String(i + 1), 'no', null, {title: q.ad}); s.dataset.dugum = q.id; s.setAttribute('aria-label', q.ad); if (D.dugum === q.id) s.classList.add('secili'); }); iste(); }
// lamp under the main hoop: red while there is high voltage, green when it is gone
function lamba(hv) { if (!A) return; const g = A.parcalar.tsal; if (!g) return; g.traverse(o => { const m = o.isMesh && (o.userData.asil || o.material); if (!m || !m.emissive || o.userData.vurgu) return; const c = m.color.getHex(); if (c === 0xe5262f) m.emissiveIntensity = hv === null ? 1 : hv ? 6 : 0; if (c === 0x28c36a) m.emissiveIntensity = hv === null ? 1 : hv ? 0 : 6; }); }
// what happens after a shutdown button is pressed: s = time in the car; the first quarter second is shown slower
const V0 = () => { const c = BUL[D.a]; return c.biz ? 400 : c.v.v; }, TAU = () => 3 / Math.log(V0() / 60);
const acilSn = t => t < 1.6 ? t / 1.6 * .1 : .1 + (t - 1.6);
function acilDurum() { if (D.acil == null) return {s: 0, sdc: 1, hv: 1, v: V0(), faz: 0}; const s = acilSn(D.acil), ev = BUL[D.a].tip === 'ev'; if (!ev) return {s, sdc: 0, hv: 0, v: 0, faz: s < .05 ? 1 : 2}; const v = s < .1 ? V0() : V0() * Math.exp(-(s - .1) / TAU()); return {s, sdc: 0, hv: s < .1 ? 1 : Math.max(0, (v - 40) / (V0() - 40)), v, faz: s < .1 ? 1 : v > 60 ? 2 : 3}; }
function acilYaz() {
  const k = $('#acil'); if (!k || !DV) return; const q = acilDurum(), ev = BUL[D.a].tip === 'ev', N = ev ? ['Düğmenin kontağı açılır. Seri hatta akım kalmaz.', `Bobinleri akımsız kalan röleler (AIR) açılır. Kural en çok 250 ms gecikmeye izin verir (EV 6.1.5); burada 100 ms.`, `İnverterdeki sığaçlar boşalır. Gerilim 5 saniyeden kısa sürede 60 V'un altına inmelidir; burada 3 s.`, 'TSAL yeşile döner: dışarıdaki görevli yaklaşabilir.'] : ['Düğmenin kontağı açılır. Seri hatta akım kalmaz.', 'İki röle düşer: yakıt pompası, enjektörler ve bujiler elektriksiz kalır (CV 4.1.1).', 'Yanma durur, motor birkaç turda kendiliğinden durur.'], faz = D.acil == null ? -1 : ev ? q.faz : q.faz, im = faz + '|' + (D.acil == null);
  if (k.dataset.im !== im) { k.dataset.im = im; k.innerHTML = `<button class="${D.acil == null ? 'tehlike' : ''}" data-acil>${D.acil == null ? 'Acil durdurma düğmesine bas' : 'Düğmeyi çek, yeniden kur'}</button>${D.acil == null ? '' : `<p class="sayac" aria-live="off"><b data-s></b>${ev ? '<b data-v></b>' : ''}</p><ol>${N.map((t, i) => `<li class="${i < faz ? 'oldu' : i === faz ? 'simdi' : ''}">${KU(t)}</li>`).join('')}</ol>${ev && BUL[D.a].biz ? '<p class="not">Gerilim örnektir; takım kendi değerini yayımlamadı.</p>' : ''}`}`; if (window.IPUCU) window.IPUCU.isaretle(k); }
  if (D.acil != null) { k.querySelector('[data-s]').textContent = sd(Math.min(q.s, 9.99), 2) + ' s'; const v = k.querySelector('[data-v]'); if (v) v.textContent = Math.round(q.v) + ' V'; }
}
function devreKare(dt) {
  if (D.acil != null && D.acil < 7) { D.acil += dt; } const q = acilDurum(), d = DV.d; DV.sdc += ((d.acil ? q.sdc : 1) - DV.sdc) * Math.min(1, dt * 14); DV.hv = d.acil ? q.hv : 1; if (!AZ.matches) DV.t += dt;
  DV.c.guncelle(DV.t, tur => tur === 'sdc' ? DV.sdc : tur === 'hv' ? DV.hv : 1); if (d.id === 'sdc') lamba(q.v > 60); if (d.acil && D.acil != null) acilYaz();
}

// ---------- one part, opened ----------
const DETAD = d => PM.DET[d], sinir = [];
async function detayAc(ad, arac) {
  if (arac && arac !== D.a) { D.a = arac; D.b = ''; detaySil(); secenek(); yap(); }
  D.alt = -1; kart(); durum('Parça hazırlanıyor…'); const no = detayAc.no = (detayAc.no || 0) + 1;
  try { await modul(); } catch (e) { return hataYaz(e); } if (no !== detayAc.no) return; const c = BUL[D.a], tum = PM.detaylar(ad, c); if (tum.length && !PM.DET[ad]) ad = tum[0]; else if (tum.length && !tum.includes(ad)) ad = tum[0];
  if (!detayListe().some(x => x.d === ad)) { durum(''); return; }
  await new Promise(r => setTimeout(r, 0)); const ilk = !X; if (ilk) { D.arabaCam = [cam.position.clone(), kon.target.clone(), D.bak]; devreKapat(); } else detaySil();
  const k = PM.takim(); PM.kur(ad, k, c, window.ORNEK.ARAC[D.a], A, PM.F); X = {ad, k, kok: k.kok, ac: 0, t: 0};
  X.oynar = !!k.hareket; hazirla(X); sahne2.add(X.kok); re.shadowMap.needsUpdate = true;
  if (re.compileAsync) { const p = X.kok.parent; try { await Promise.race([re.compileAsync(sahne2, cam), new Promise(r => setTimeout(r, 2500))]); } catch (e) {} if (no !== detayAc.no) return; } // shaders are built without freezing the page
  D.detay = ad; D.ac = 0; D.calis = false; D.alt = -1; D.oynadi = false; if (cam.fov !== 26) mercek(false); kon.enablePan = true; kon.minDistance = .5; kon.maxPolarAngle = Math.PI * .95; document.body.classList.add('parca'); $('#yol').hidden = false; $('#kart').hidden = true; durum(''); calisirYaz('');
  panelAc(false); boyutla(); parcaEtiket(); panel(); parcaBak(true); hashYaz(); ustYaz(); acYaz();
  const h = PM.DET[ad].ac; if (AZ.matches) { D.ac = h; ayir(); parcaBak(true); acYaz(); } else X.gecis = {a: 0, b: h, t0: 0, bak: 1}; iste();
}
// order of all details of the car, for "previous / next"
const detayListe = () => sistemler().flatMap(([, , L]) => L.flatMap(g => PM.detaylar(g, BUL[D.a]).map(d => ({d, g}))));
function detaySil() { if (!X) return; sahne2.remove(X.kok); X.kok.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material && o.material.userData.ozel) { o.material.map && o.material.map.dispose(); o.material.dispose(); } }); X = null; }
function detayKapat() {
  detayAc.no = (detayAc.no || 0) + 1; detaySil(); D.detay = ''; D.calis = false; D.alt = -1; document.body.classList.remove('parca'); $('#yol').hidden = true; calisirYaz(''); durum(''); mercek(false); boyutla(); const q = D.arabaCam; if (q && q[2] !== 'kokpit') { cam.position.copy(q[0]); kon.target.copy(q[1]); kon.maxDistance = 16; kon.update(); } else bak('capraz', true);
  re.shadowMap.needsUpdate = true; if (D.devre) devreSec(D.devre); else { durumla(); cizgi(); panel(); hashYaz(); kart(); } D.oynadi = !!q;
}
// joins the meshes that never move against each other, measures every sub-part, scales the whole to a radius of one
function hazirla(X) {
  const {k} = X, H = new Set(k.A); k.kok.updateMatrixWorld(true); k.kok.traverse(o => { if (o.userData.kay) H.add(o); });
  if (k.hareket) { const L = []; k.kok.traverse(o => { if (!o.isMesh || o.children.length || o.userData.canli) L.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); }); for (const t of [0, .31, .9, 2.3, 4.1]) { k.hareket(t); for (const [o, p, q, s] of L) if (!H.has(o) && (o.position.distanceTo(p) > 1e-4 || 1 - Math.abs(o.quaternion.dot(q)) > 1e-9 || o.scale.distanceTo(s) > 1e-5)) H.add(o); } k.hareket(0); if (X.ad === 'vites') for (let i = 0; i < 40; i++) k.hareket(0); }
  k.kok.updateMatrixWorld(true); const K = new Map(), son = []; k.kok.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.userData.canli) return; let a = o; while (!H.has(a)) a = a.parent; const m = a.uuid + o.material.uuid; if (!K.has(m)) K.set(m, [a, o.material, []]); K.get(m)[2].push(o); });
  for (const [a, mt, L] of K.values()) { if (L.length === 1 && L[0].parent === a) continue; const ters = a.matrixWorld.clone().invert(), G = L.map(o => { const g = o.geometry.clone().applyMatrix4(ters.clone().multiply(o.matrixWorld)); return [g, o.matrixWorld.determinant() < 0]; }); let n = 0, m = 0; for (const [g] of G) { n += g.attributes.position.count; m += g.index ? g.index.count : g.attributes.position.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), I = new Uint32Array(m); let i = 0, j = 0; for (const [g, t] of G) { const q = g.attributes, c = q.position.count; P.set(q.position.array, i * 3); N.set(q.normal.array, i * 3); if (q.uv) U.set(q.uv.array, i * 2); const x = g.index ? g.index.array : null, w = x ? x.length : c; for (let z = 0; z < w; z += 3) { const e0 = x ? x[z] : z, e1 = x ? x[z + 1] : z + 1, e2 = x ? x[z + 2] : z + 2; I[j++] = i + e0; I[j++] = i + (t ? e2 : e1); I[j++] = i + (t ? e1 : e2); } i += c; g.dispose(); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('normal', new T.BufferAttribute(N, 3)); geo.setAttribute('uv', new T.BufferAttribute(U, 2)); geo.setIndex(new T.BufferAttribute(I, 1)); const o = new T.Mesh(geo, mt); o.castShadow = o.receiveShadow = !mt.transparent; if (L[0].userData.ozel) o.userData.ozel = true; a.add(o); for (const e of L) { son.push(e); } }
  for (const e of son) { e.removeFromParent(); e.geometry.dispose(); }
  X.kay = []; k.kok.traverse(o => { if (o.userData.kay) X.kay.push([o, o.position.clone(), o.userData.kay]); });
  X.kutu = k.A.map(g => { const p = g.position.clone(), r = g.rotation.z; X.poz ||= []; X.poz.push(p); const b = new T.Box3().setFromObject(g); return b; });
  const b = new T.Box3(); X.kutu.forEach(q => b.union(q)); const r = b.getBoundingSphere(new T.Sphere()).radius, o = b.getCenter(new T.Vector3()); X.s = 1 / r; X.o = o; k.kok.scale.setScalar(X.s); k.kok.position.copy(o).multiplyScalar(-X.s);
  // a number sits on the surface: the point of the sub-part nearest to the middle of its side that faces the camera
  const yon = new T.Vector3(...PM.DET[X.ad].yon).normalize(), v = new T.Vector3(), q = new T.Matrix4(), w = new T.Matrix4(); k.kok.position.set(0, 0, 0); k.kok.scale.setScalar(1); k.kok.updateMatrixWorld(true);
  X.nokta = k.A.map((g, i) => { const u = g.userData.p; if (u) return new T.Vector3(...u); const c = X.kutu[i].getCenter(new T.Vector3()), s = X.kutu[i].getSize(v).clone(), H = c.clone().add(new T.Vector3(yon.x * s.x, yon.y * s.y, yon.z * s.z).multiplyScalar(.45)); let en = 1 / 0, bul = c; g.traverse(o => { if (!o.isMesh) return; const P = o.geometry.attributes.position, m = o.isInstancedMesh ? o.count : 1, adim = Math.max(1, Math.floor(P.count * m / 6000)); for (let j = 0; j < m; j++) { w.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(j, q); w.multiply(q); } for (let z = 0; z < P.count; z += adim) { const e = v.fromBufferAttribute(P, z).applyMatrix4(w).distanceToSquared(H); if (e < en) { en = e; bul = v.clone(); } } } }); return bul; });
  k.kok.scale.setScalar(X.s); k.kok.position.copy(X.o).multiplyScalar(-X.s);
}
function ayir() { // D.ac = 0 closed .. 1 fully open
  const a = D.ac; X.k.A.forEach((g, i) => { const d = g.userData.d; g.position.set(X.poz[i].x + d[0] * a, X.poz[i].y + d[1] * a, X.poz[i].z + d[2] * a); }); for (const [o, p, d] of X.kay) o.position.set(p.x + d[0] * a, p.y + d[1] * a, p.z + d[2] * a);
  const q = kure(a); zemin2.position.y = q.alt - .012; re.shadowMap.needsUpdate = true; ET.forEach((e, i) => { if (X.noktaE) e[0].copy(yerN(i)); });
}
const yerN = i => { const n = X.nokta[i], d = X.k.A[i].userData.d; return new T.Vector3((n.x + d[0] * D.ac - X.o.x) * X.s, (n.y + d[1] * D.ac - X.o.y) * X.s, (n.z + d[2] * D.ac - X.o.z) * X.s); };
function kure(a) { const b = new T.Box3(), q = new T.Box3(), v = new T.Vector3(); X.kutu.forEach((k, i) => { const d = X.k.A[i].userData.d; b.union(q.copy(k).translate(v.set(d[0] * a, d[1] * a, d[2] * a))); }); const s = b.getSize(new T.Vector3()).multiplyScalar(X.s), c = b.getCenter(new T.Vector3()).sub(X.o).multiplyScalar(X.s); return {c, s, alt: (b.min.y - X.o.y) * X.s}; }
function parcaBak(hemen) {
  // the smallest distance at which every corner of every sub-part is inside the picture
  const y = new T.Vector3(...PM.DET[X.ad].yon).normalize(), w = boyutla.w / boyutla.h, tg = Math.tan(cam.fov * Math.PI / 360) * .88, sag = new T.Vector3(0, 1, 0).cross(y).normalize(), yuk = y.clone().cross(sag), K = [], v = new T.Vector3(), a = D.ac;
  X.kutu.forEach((b, i) => { const d = X.k.A[i].userData.d; for (let j = 0; j < 8; j++) { v.set((j & 1 ? b.max.x : b.min.x) + d[0] * a, (j & 2 ? b.max.y : b.min.y) + d[1] * a, (j & 4 ? b.max.z : b.min.z) + d[2] * a).sub(X.o).multiplyScalar(X.s); K.push([v.dot(sag), v.dot(yuk), v.dot(y)]); } });
  let cs = 0, cy = 0, u = 0; for (let n = 0; n < 4; n++) { u = 0; for (const [s, h, d] of K) u = Math.max(u, d + Math.abs(s - cs) / (tg * w), d + Math.abs(h - cy) / tg); let a0 = 9, a1 = -9, b0 = 9, b1 = -9; for (const [s, h, d] of K) { const z = u - d, p = (s - cs) / z, q = (h - cy) / z; a0 = Math.min(a0, p); a1 = Math.max(a1, p); b0 = Math.min(b0, q); b1 = Math.max(b1, q); } cs += (a0 + a1) / 2 * u; cy += (b0 + b1) / 2 * u; }
  const h = sag.clone().multiplyScalar(cs).addScaledVector(yuk, cy); kon.maxDistance = Math.max(12, u * 2); uc(h.clone().addScaledVector(y, u), h, hemen);
}
function parcaKare(t, dt) {
  const g = X.gecis; if (g) { g.t0 ||= t; const u = Math.min(1, (t - g.t0) / 700), e = u * u * (3 - 2 * u); D.ac = g.a + (g.b - g.a) * e; ayir(); if (g.bak && !D.oynadi) parcaBak(true); acYaz(); if (u >= 1) X.gecis = null; }
  if (D.calis && X.k.hareket) { X.t += dt; const m = X.k.hareket(X.t); calisirYaz(m || ''); if ((X.kare = (X.kare || 0) + 1) % 2) re.shadowMap.needsUpdate = true; }
}
const calisirYaz = m => { const k = $('#calisir'); k.hidden = !m; if (k.textContent !== m) k.textContent = m; };
const acYaz = () => { $('#acik').value = D.ac * 100; const b = $('#calis'); b.hidden = !X.oynar; b.textContent = D.calis ? 'Durdur' : 'Çalıştır'; b.setAttribute('aria-pressed', D.calis); $('#numara').checked = D.numara; };
function parcaEtiket() { etiketSil(); X.noktaE = 0; if (!D.numara) return; X.k.A.forEach((g, i) => { const s = etiketEkle(yerN(i), String(i + 1), 'no', null, {title: g.userData.ad}); s.dataset.alt = i; s.setAttribute('aria-label', g.userData.ad); s.classList.toggle('secili', i === D.alt); }); X.noktaE = 1; iste(); }
function altSec(i) {
  D.alt = i === D.alt ? -1 : i; const s = D.alt, g0 = golge()[koyuMu() ? 'koyu' : 'acik'];
  X.k.A.forEach((g, j) => g.traverse(o => { if (!o.isMesh) return; const sol = s >= 0 && j !== s; if (sol) { o.userData.asil ||= o.material; o.material = g0; o.castShadow = false; } else if (o.userData.asil) { o.material = o.userData.asil; o.userData.asil = null; o.castShadow = !o.material.transparent; } }));
  document.querySelectorAll('#etiket .no').forEach(b => b.classList.toggle('secili', +b.dataset.alt === s)); re.shadowMap.needsUpdate = true;
  document.querySelectorAll('#altlar > li').forEach((l, j) => { const ac = j === s; l.querySelector('button').setAttribute('aria-expanded', ac); l.querySelector('div').hidden = !ac; }); if (s >= 0) { const l = document.querySelectorAll('#altlar > li')[s], P = $('#panel'), a = l.getBoundingClientRect(), b = P.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom) P.scrollTop += a.top - b.top - Math.max(12, (b.height - a.height) / 3); } iste();
}
// the published value of the whole department helps only where it is about this part
const TB = new Set(['panel', 'kabuk', 'kafes', 'onkanat', 'taban', 'arkakanat', 'teker', 'susp', 'amortisor', 'arkadir', 'fren', 'tmotor', 'eksenel', 'batarya', 'bolme', 'vcu', 'icten', 'lidar', 'kamera']);
const oteki = (d, c) => { const S = window.PARCASIRA || {}, L = CARS.filter(q => q.id !== c.id && S[q.id] && S[q.id].includes(d)); return L.length ? `<details class="ne"><summary>Öteki araçlarda (${L.length})</summary><div class="otekiler">${L.map(q => { const L2 = S[q.id], i = L2.indexOf(d), n = Math.ceil(L2.length / 6); return `<button data-ac="${d}" data-arac="${q.id}"><i class="rs" style="background-image:url(parca/${q.id}.webp);background-size:600% ${n * 100}%;background-position:${i % 6 * 20}% ${n > 1 ? Math.floor(i / 6) / (n - 1) * 100 : 0}%"></i>${esc(q.ad)}</button>`; }).join('')}</div></details>` : ''; };
// photographs of the real device
const foto = d => { const L = ((window.CIHAZYER || {})[d] || []).map(f => window.CIHAZLAR.flatMap(g => g.items).find(c => c.f === f)).filter(Boolean); return L.length ? `<details class="ne"><summary>Gerçeği nasıl görünür? (${L.length})</summary>${L.map(c => `<figure class="fot"><img src="../img/cihaz/${c.f}.jpg" alt="${esc(c.ad)}" loading="lazy"><figcaption><b>${esc(c.ad)}</b>${KU(esc(c.ne.replace(/ ?\[[\d\], [\]]*\](?='|\.|;|,| )/g, '')))}<small>Fotoğraf: <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.kaynak.replace(/ ?\[\d+\]/g, ''))}</a></small></figcaption></figure>`).join('')}</details>` : ''; };
const ustYaz = () => { $('#yolad').textContent = X ? `${BUL[D.a].ad}: ${PM.DET[X.ad].ad}` : ''; };
function parcaPanel() {
  const c = BUL[D.a], d = PM.DET[X.ad], L = detayListe(), i = L.findIndex(x => x.d === X.ad), g = L[i].g, kar = PM.detaylar(g, c), p = parca(A, g).userData, tb = c.tb[p.dep], t = window.ORNEK.ARAC[D.a], sira = [L[(i + L.length - 1) % L.length].d, L[(i + 1) % L.length].d];
  $('#panel').innerHTML = `<h2>${d.ad}</h2><p>${esc(c.ad)}, ${esc(c.takim)}</p>${kar.length > 1 ? `<div class="sekme">${kar.map(x => `<button data-detay="${x}" aria-selected="${x === X.ad}">${PM.DET[x].ad}</button>`).join('')}</div>` : ''}<div id="ici"><p class="oz">${KU(d.oz)}</p>${tb && (TB.has(X.ad) || X.ad === 'tahrik' && c.tip === 'ev') && !/^(Yok|Değer yayımlanmadı)/.test(tb) ? `<p class="deger"><b>Bu araçta:</b> ${tb}</p>` : ''}
<ol id="altlar">${X.k.A.map((q, j) => `<li><button data-alt="${j}" aria-expanded="false"><b>${j + 1}</b><span>${q.userData.ad}</span></button><div hidden><p>${KU(q.userData.metin)}</p></div></li>`).join('')}</ol>
<details class="ne"><summary>Araçtaki görevi</summary><p>${KU(NE[g === 'govde' && c.v.sasi === 'boru' ? 'govdeB' : g] || '')}</p></details><p class="not">${KU(d.bu(c, t))}</p></div>
${foto(X.ad)}${oteki(X.ad, c)}
<div class="gez"><button data-detay="${sira[0]}"><small>Önceki</small>${PM.DET[sira[0]].ad}</button><button data-detay="${sira[1]}"><small>Sonraki</small>${PM.DET[sira[1]].ad}</button></div>`;
  $('#panel').scrollTop = 0; if (window.IPUCU) window.IPUCU.isaretle($('#ici'));
}

// ---------- controls ----------
const sA = $('#sA'), sB = $('#sB'), ops = bos => [['biz', 'Uludağ Racing'], ['ev', 'Elektrikli'], ['cv', 'İçten yanmalı']].filter(([t]) => t !== 'biz' || bos !== 'ur07e').map(([t, a]) => `<optgroup label="${a}">${CARS.filter(c => (c.biz ? 'biz' : c.tip) === t && c.id !== bos).map(c => `<option value="${c.id}">${esc(c.ad)}</option>`).join('')}</optgroup>`).join('');
function secenek() { sA.innerHTML = ops(''); sA.value = D.a; sB.innerHTML = '<option value="">Tek araç</option>' + ops(D.a); sB.value = D.b; }
const degis = f => { const p = D.detay; f(); if (D.b === D.a) D.b = ''; secenek(); if (X && !D.b) { detaySil(); yap(); detayAc(p); return; } if (X) detayKapat(); D.devre = ''; hashYaz(); yap(); bak(D.bak); };
sA.onchange = () => degis(() => { D.a = sA.value; }); sB.onchange = () => degis(() => { D.b = sB.value; });
document.addEventListener('click', e => {
  const ku = e.target.closest('a.kural'); if (ku) { if (parent !== window) { e.preventDefault(); parent.postMessage({fsKural: ku.dataset.r}, '*'); } return; }
  const b = e.target.closest('button,a[data-git]'); if (!b || !T) return; const d = b.dataset;
  if (d.git) { if (parent !== window) { e.preventDefault(); parent.postMessage({fsGit: d.git}, '*'); } }
  else if (d.bak) { D.oynadi = false; const o = D.bak; bak(d.bak); if (o === 'kokpit' || d.bak === 'kokpit') cizgi(); }
  else if (d.kabuk) { D.kabuk = d.kabuk; durumla(); }
  else if (d.kip) { D.kip = d.kip; hashYaz(); yap(); bak(D.bak); }
  else if (d.ac) detayAc(d.ac, d.arac);
  else if (d.detay) { if (d.detay !== D.detay) detayAc(d.detay); }
  else if (d.sekme) { D.sekme = d.sekme; if (d.sekme !== 'devre' && D.devre) devreSec(''); else panel(); }
  else if (d.sis !== undefined) { if (B) { D.sisB = D.sisB === d.sis ? '' : d.sis; panel(); } else { D.sis = D.sis === d.sis ? '' : d.sis; if (D.sec) { D.sec = null; kart(); } durumla(); cizgi(); panel(); odakla(D.sis && kose(Object.values(A.parcalar).filter(g => SIS.find(q => q[0] === D.sis)[2].includes(grup(g.userData.id))))); const y = document.querySelector('#parcalar .acik'); if (y) y.scrollIntoView({block: 'nearest'}); } }
  else if (d.devre !== undefined) { devreSec(d.devre); if (d.devre && innerWidth <= 1020) panelAc(false); }
  else if (d.dugum) { D.dugum = D.dugum === d.dugum ? '' : d.dugum; D.sekme = 'devre'; panel(); cizgi(); const y = document.querySelector('.dugum [aria-expanded=true]'); if (y) y.parentElement.scrollIntoView({block: 'nearest'}); }
  else if (d.acil !== undefined) { D.acil = D.acil == null ? 0 : null; if (D.acil == null) { lamba(true); } acilYaz(); iste(); }
  else if (d.alt !== undefined) altSec(+d.alt);
  else if (d.p) { if (D.sec && D.sec.g === d.p && D.sec.m === 'A') sec(null); else { sec(d.p, 'A', true); panelAc(false); } }
  else if (b.classList.contains('kapat')) { sec(null); $('#c').focus(); }
  else if (b.id === 'geri') detayKapat();
  else if (b.id === 'calis') { D.calis = !D.calis; if (!D.calis) calisirYaz(''); acYaz(); iste(); }
  else if (b.id === 'sifir') { X.gecis = null; D.oynadi = false; D.calis = false; X.t = 0; if (X.k.hareket) X.k.hareket(0); calisirYaz(''); if (D.alt >= 0) altSec(D.alt); X.gecis = {a: D.ac, b: PM.DET[X.ad].ac, t0: 0, bak: 1}; acYaz(); iste(); }
  else if (b.id === 'panelAc') panelAc(!$('#panel').classList.contains('acik'));
});
function panelAc(a) { $('#panel').classList.toggle('acik', a); $('#panelAc').setAttribute('aria-expanded', a); }
$('#patlat').oninput = e => { const o = D.patlat === 0; D.patlat = e.target.value / 100; if (DV && D.patlat) { devreKapat(); D.devre = ''; panel(); } durumla(); if (o !== (D.patlat === 0)) cizgi(); if (!D.oynadi) bak(D.bak, true); };
$('#acik').oninput = e => { if (!X) return; X.gecis = null; D.ac = e.target.value / 100; ayir(); if (!D.oynadi) parcaBak(true); iste(); };
$('#numara').onchange = e => { D.numara = e.target.checked; if (X) parcaEtiket(); };
$('#olcu').onchange = e => { D.olcu = e.target.checked; cizgi(); }; $('#surucu').onchange = e => { D.surucu = e.target.checked; if (D.surucu && D.bak === 'kokpit') bak('capraz'); durumla(); };
$('#c').addEventListener('pointerdown', () => { D.oynadi = true; }); $('#c').addEventListener('wheel', () => { D.oynadi = true; }, {passive: true});
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (X) { if (D.alt >= 0) altSec(D.alt); else detayKapat(); } else if (D.sec) sec(null); });
const istekler = () => { if (D.istek) { const p = D.istek; D.istek = ''; detayAc(p); } else if (D.istekDevre) { const q = D.istekDevre; D.istekDevre = ''; modul().then(() => { D.sekme = 'devre'; devreSec(q); }).catch(hataYaz); } };
addEventListener('message', e => { const p = e.source === parent && e.data && e.data.fsParca; if (typeof p !== 'string') return; if (T && A) detayAc(p); else D.istek = p; });
addEventListener('hashchange', () => { hashOku(); secenek(); if (T) { if (X) detayKapat(); D.devre = ''; yap(); bak(D.bak); istekler(); } });

secenek();
(async () => {
  let T3; try { T3 = await carDependencies(); } catch (e) { console.error(e); return durum('3B görüntü yüklenemedi. İnternet bağlantını denetleyip sayfayı yenile.'); }
  try { kurulum(T3); } catch (e) { console.error(e); return durum('3B görüntü açılamadı. Tarayıcının WebGL desteği kapalı olabilir; başka bir tarayıcıda dene.'); }
  await new Promise(r => setTimeout(r)); yap(); boyutla(); bak(D.bak, true); durum(''); window.__hazir = true; istekler();
  (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => { modul().catch(() => {}); }, {timeout: 4000}); // the first part then opens without waiting for the network
})();
window.__ornek = {D, liste: () => detayListe().map(x => x.d), cizim, get A() { return A; }, get B() { return B; }, get X() { return X; }, get PM() { return PM; }, get DV() { return DV; }, get cam() { return cam; }, get kon() { return kon; }, get re() { return re; }, get T() { return T; }, get kalite() { return kalite; }, get istek() { return istek; }, sec, bak, detayAc, detayKapat, altSec, devreSec};
}
