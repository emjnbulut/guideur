'use strict';
// Example cars: list, one page per car, design choices by department, comparison with the reader's own car.
{
const KR = window.KR, IPUCU = window.IPUCU, H = KR.html, esc = KR.esc, {sd, orta} = window.ARACYARDIM, AV = window.ARACVERI, CARS = window.ARACLAR, SEC = window.SECIMLER;
const L = {ev: AV.ev.satir, cv: AV.cv.satir}, ALAN = {ev: "2026 elektrikli alanı", cv: "2023 içten yanmalı alanı"};
const DAD = Object.fromEntries(SEC.map(s => [s[0], s[1]]));
CARS.forEach(c => { c.v = c.ek ? AV.ek[c.ek] : L[c.tip].find(r => r.t === c.t); });
Object.assign(CARS.find(c => c.id === "cat15x").v, {s100: 3.8, scl: 3.9, guc: null});
const BUL = Object.fromEntries(CARS.map(c => [c.id, c]));
const fsg = t => `https://www.formulastudent.de/teams/fsc/details/tid/${t}`;
const SASI = {mono: "Monokok", boru: "Çelik boru kafes", karma: "Karma"};
const guc = (v, d) => v.guc ? `${v.motor} × ${sd(v.guc, d)} kW` : `${v.motor} motor`;
const hiz = r => r.devir && r.oran && r.lastik ? r.devir / r.oran * Math.PI * r.lastik / 1000 * 60 / 1000 : null;

// id, name, unit, decimals, class (ev/cv/empty), what it does, [word if more, word if less], extra sentence comparing own value a with the other car's b
const yuzde = r => "%" + sd(Math.abs(r - 1) * 100, 0);
const PAR = [
 ["kutle", "Sürücüsüz kütle", "kg", 0, "", "Hızlanırken, frende ve virajda hep bu kütle taşınır.", ["daha ağır", "daha hafif"], (a, b) => { const r = (a + 68) / (b + 68); return Math.abs(r - 1) < .01 ? "" : `Aynı itme kuvvetiyle ${yuzde(r)} daha ${r > 1 ? "fazla" : "az"} ivmelenir (68 kg'lık sürücü dâhil).`; }],
 ["kurulu", "Toplam motor gücü", "kW", 0, "ev", "Bataryadan en çok 80 kW çekilebilir (EV 2.2.1). Dört motorlu araçta bunun üstündeki güç, o anda yere daha iyi basan tekerleğe daha çok tork verebilmek içindir.", ["daha güçlü", "daha güçsüz"], (a, b) => Math.min(a, b) >= 80 ? "İkisi de 80 kW sınırına ulaşabildiği için düzlükteki fark küçüktür." : ""],
 ["kwh", "Batarya kapasitesi", "kWh", 1, "ev", "Dayanıklılık etabı yaklaşık 22 km'dir (D 7.1.3). Enerji yetmeyecekse güç kısılır; gereğinden büyük batarya ise fazladan kütledir.", ["daha fazla", "daha az"], (a, b) => `Kilometre başına ${sd(b / 22, 2)} kWh harcayabilir, seninki ${sd(a / 22, 2)} kWh.`],
 ["cc", "Motor hacmi", "cm³", 0, "cv", "En çok 710 cm³ olabilir (CV 1.1.1). Gücün tavanını hacim değil, emişteki hava kısıtlayıcı koyar (CV 1.7.2).", ["daha büyük", "daha küçük"], null],
 ["s100", "0–100 km/h", "s", 1, "", "Kalkışta sınırı lastiğin tutunması, hız arttıkça motor gücü koyar.", ["daha yavaş", "daha hızlı"], (a, b) => `Ortalama ivmesi ${sd(100 / 3.6 / b / 9.81, 2)} g, seninki ${sd(100 / 3.6 / a / 9.81, 2)} g.`],
 ["scl", "Bastırma, S·C<sub>L</sub>", "m²", 2, "", "Kanatların ve tabanın aracı yere bastırma gücü. Kütle eklemeden lastiğin tutunmasını artırır.", ["daha fazla", "daha az"], (a, b) => { const N = x => sd(.5 * 1.225 * x * (60 / 3.6) ** 2, 0); return `60 km/h'de ${N(b)} N bastırır, seninki ${N(a)} N.`; }],
 ["dm", "Dingil mesafesi", "mm", 0, "", "Ön ve arka tekerlek merkezlerinin arası, en az 1525 mm (T 2.9.1). Kısa araç dar virajda daha kolay döner, uzun araçta frende öne daha az yük geçer.", ["daha uzun", "daha kısa"], null],
 ["on", "Ön tekerleklere binen yük", "%", 1, "", "Sürücü otururken ölçülür. Arkadan çekişli araçta yükün arkada, dört tekerden çekişlide ortaya yakın olması istenir.", ["daha fazla", "daha az"], null],
 ["iz1", "Ön iz genişliği", "mm", 0, "", "Sol ve sağ tekerleğin arası. Geniş izde virajda dıştaki tekerleğe daha az yük geçer, iki lastik birlikte daha iyi tutunur.", ["daha geniş", "daha dar"], null],
 ["iz2", "Arka iz genişliği", "mm", 0, "", "Küçük olan iz, büyük olanın en az %75'i olmalıdır (T 2.9.2). Arkanın dar olması slalomda dubaya mesafe kazandırır.", ["daha geniş", "daha dar"], null],
 ["boy", "Toplam boy", "mm", 0, "", "Kanatlar dâhil. Kanatların lastiklerin önüne ve arkasına ne kadar taşabileceğini kural sınırlar (T 8.2.3).", ["daha uzun", "daha kısa"], null],
 ["en", "Toplam en", "mm", 0, "", "Dar araç dubalar arasında daha az yana gider.", ["daha geniş", "daha dar"], null],
 ["yuk", "Toplam yükseklik", "mm", 0, "", "Genellikle ana çember ya da arka kanat belirler.", ["daha yüksek", "daha alçak"], null],
 ["lastik", "Lastik dış çapı", "mm", 0, "", "Küçük lastik hafiftir ve aynı torkla yere daha çok kuvvet verir, ama aynı hızda daha çok döner.", ["daha büyük", "daha küçük"], null],
 ["devir", "En yüksek motor devri", "rpm", 0, "ev", "Tekerlek içi motorlar küçük ve yüksek devirlidir, tek büyük motor düşük devirlidir.", ["daha yüksek", "daha düşük"], null],
 ["oran", "Toplam dişli oranı", ":1", 2, "ev", "Tekerlekteki tork, motor torkunun bu sayıyla çarpımıdır. Oran büyüdükçe çekiş artar, son hız düşer.", ["daha büyük", "daha küçük"], null],
 ["hiz", "Kuramsal son hız", "km/h", 0, "ev", "Hesaptır: motor devri / dişli oranı × lastik çevresi. Kendi aracın için bu üç değeri yazınca çıkar.", ["daha hızlı", "daha yavaş"], null],
 ["v", "En yüksek sistem gerilimi", "V", 0, "ev", "Kural sınırı 600 V'tur (EV 4.1.1). Yüksek gerilimde aynı güç daha az akımla taşınır, kablolar daha az ısınır.", ["daha yüksek", "daha düşük"], (a, b) => `80 kW için ${sd(80000 / b, 0)} A çeker, seninki ${sd(80000 / a, 0)} A.`],
 ["sik", "Sıkıştırma oranı", ":1", 1, "cv", "Yüksek oran aynı yakıttan daha çok iş verir; vuruntu (yakıtın kendiliğinden erken yanması) sınırlar.", ["daha yüksek", "daha düşük"], null],
 ["pdev", "En büyük gücün devri", "rpm", 0, "cv", "Takımın motoru hangi devir için ayarladığını gösterir.", ["daha yüksek", "daha düşük"], null],
 ["tdev", "En büyük torkun devri", "rpm", 0, "cv", "Viraj çıkışında motorun bulunduğu devre yakın olması istenir.", ["daha yüksek", "daha düşük"], null]
].map(([id, ad, b, d, tip, a, soz, ek]) => ({id, ad, b, d, tip, a, soz, ek}));
const PB = Object.fromEntries(PAR.map(x => [x.id, x]));
const yaz = (q, x) => q.b === "%" ? "%" + sd(x, q.d) : q.b === ":1" ? sd(x, q.d) + ":1" : sd(x, q.d) + "\u00a0" + q.b;
const deger = (c, q) => q.id === "hiz" && c.v.hiz === undefined ? hiz(c.v) : c.v[q.id];

// ---------- charts ----------
function hist(alan, q, isaret = []) {
  const D = L[alan].map(r => [q.id === "hiz" ? hiz(r) : r[q.id], r]).filter(x => x[0] != null);
  if (!D.length) return "";
  const X = D.map(x => x[0]), tum = X.concat(isaret.map(m => m.x)), N = 26;
  let lo = Math.min(...tum), hi = Math.max(...tum); const w = (hi - lo) / N || 1, md = orta(D.map(x => ({x: x[0]})), "x");
  const K = Array.from({length: N}, () => []); D.forEach(x => K[Math.min(N - 1, Math.floor((x[0] - lo) / w))].push(x[1]));
  const mx = Math.max(...K.map(k => k.length)), pc = x => (x - lo) / (hi - lo || 1) * 100;
  const sat = []; // stack markers that would overlap
  const M = isaret.slice().sort((a, b) => a.x - b.x).map(m => { const p = pc(m.x); let s = 0; while (sat[s] != null && p - sat[s] < 8.5) s++; sat[s] = p; return `<i class="im" style="left:${p.toFixed(2)}%;top:${s * 24}px" data-i="${esc(m.ad)}: ${esc(yaz(q, m.x))}"><b>${m.h}</b></i>`; });
  return `<div class="hs" role="img" aria-label="${esc(ALAN[alan])}, ${D.length} araç: en küçük ${esc(yaz(q, lo))}, ortanca ${esc(yaz(q, md))}, en büyük ${esc(yaz(q, hi))}">
<div class="ht"><span style="${pc(md) < 20 ? "left:" + pc(md).toFixed(2) + "%" : pc(md) > 80 ? "right:" + (100 - pc(md)).toFixed(2) + "%" : "left:" + pc(md).toFixed(2) + "%;transform:translateX(-50%)"}">ortanca ${esc(yaz(q, md))}</span></div>
<div class="hk">${K.map((k, i) => `<i data-i="${esc(yaz(q, lo + i * w))} – ${esc(yaz(q, lo + (i + 1) * w))}: ${k.length} araç${k.length ? "|" + esc(k.slice(0, 8).map(r => r.takim).join(", ") + (k.length > 8 ? " ve " + (k.length - 8) + " takım daha" : "")) : ""}"><u style="height:${k.length ? Math.max(4, 54 * k.length / mx).toFixed(0) : 0}px"></u></i>`).join("")}<s style="left:${pc(md).toFixed(2)}%"></s></div>
<div class="hm" style="height:${sat.length * 24}px">${M.join("")}</div>
<div class="he"><span>${esc(yaz(q, lo))}</span><span>${esc(yaz(q, hi))}</span></div></div>`;
}
const cubuk = (bas, S, top) => `<div class="cb"><b>${bas}</b>${S.map(([a, n, ek]) => `<div class="cs"><span>${a}</span><i><u style="width:${(100 * n / top).toFixed(1)}%"></u></i><em>${n}</em>${ek ? `<small>${ek}</small>` : "<small></small>"}</div>`).join("")}</div>`;
const G = {
  sasi: () => `<div class="cbs">${["ev", "cv"].map(a => cubuk(`${a === "ev" ? "Elektrikli, 2026" : "İçten yanmalı, 2023"} (${L[a].length} araç)`, ["mono", "karma", "boru"].map(s => [SASI[s], L[a].filter(r => r.sasi === s).length]), L[a].length)).join("")}</div>`,
  motor: () => `<div class="cbs">${cubuk(`Elektrikli araçlarda motor sayısı, 2026 (${L.ev.length} araç)`, [[4, "Dört motor"], [2, "İki motor"], [1, "Tek motor"]].map(([n, a]) => { const x = L.ev.filter(r => r.motor === n); return [a, x.length, "ortanca " + sd(orta(x, "kutle"), 0) + " kg"]; }), L.ev.length)}</div>`,
  silindir: () => `<div class="cbs">${cubuk(`Motorun silindir sayısı, 2023 (${L.cv.length} araç)`, [4, 3, 2, 1].map(n => { const x = L.cv.filter(r => r.sil === n); return [n === 1 ? "Tek" : ["", "", "İki", "Üç", "Dört"][n], x.length, "ortanca " + sd(orta(x, "kutle"), 0) + " kg"]; }), L.cv.length)}</div>`,
  oran: () => `<div class="tw"><table><thead><tr><th>Araç</th><th>Motor devri</th><th>Oran</th><th>Lastik çapı</th><th>Kuramsal son hız</th></tr></thead><tbody>${CARS.filter(c => c.tip === "ev").map(c => `<tr><td><a href="#a-${c.id}">${esc(c.v.ad || c.ad)}</a></td><td>${yaz(PB.devir, c.v.devir)}</td><td>${yaz(PB.oran, c.v.oran)}</td><td>${yaz(PB.lastik, c.v.lastik)}</td><td>${yaz(PB.hiz, hiz(c.v))}</td></tr>`).join("")}</tbody></table></div>`
};
["dm", "kwh", "v"].forEach(k => G[k] = () => `<div class="hb"><b>${PB[k].ad}, ${L.ev.length} elektrikli araç (2026)</b>${hist("ev", PB[k])}</div>`);
const BOS = /^(Yok|Değer yayımlanmadı)/;
const metin = (h, on) => (on ? h => KR.katla(h, on, 0) : h => h)(H(h)).replace(/<div data-g="(\w+)"><\/div>/g, (m, g) => G[g]());

// ---------- pages ----------
const menu = on => [["araclar", "Araçlar"], ["modeller", "3B modeller"], ["karsilastir", "Karşılaştır"], ["secimler", "Takımlar ne seçti?"]].map(([r, a]) => [r, a, r === on]);
const bant = (on, h1, alt, ek) => KR.bant({h1, alt, ek, menu: menu(on)});
// 3D models (3d/ornek.html); thumbnails are rendered from the same models by araclar/kucuk_resim.mjs
const PS = window.PARCASIRA || {}, PA = window.PARCAAD || {};
const hucre = (c, d) => { const L = PS[c], i = L.indexOf(d), n = Math.ceil(L.length / 6); return `background-image:url(3d/parca/${c}.webp);background-size:600% ${n * 100}%;background-position:${i % 6 * 20}% ${n > 1 ? +(Math.floor(i / 6) / (n - 1) * 100).toFixed(2) : 0}%`; };
const parcaKart = (c, d, ek = "") => `<a href="#parca-${c}-${d}"${ek}><i style="${hucre(c, d)}"></i><span>${PA[d]}</span></a>`;
KR.parcalar = L => L && PS[L[0]] ? `<aside class="pser"><p><b>3B'de aç, içine bak</b> <span>${L[0] === "ur07e" ? "UR-07E" : esc(BUL[L[0]].ad)} üzerinde</span></p><div>${L.slice(1).filter(d => PS[L[0]].includes(d)).map(d => parcaKart(L[0], d)).join("")}</div></aside>` : "";
const ucb = (h, cls = "") => `<div class="stage ornek3d ${cls}"><iframe title="Örnek araçların 3B modeli" src="3d/ornek.html#${h}" loading="lazy"></iframe></div>`;
const olc = c => c.tip === "ev" ? [[sd(c.v.kutle, 0), "kg"], [c.v.guc ? sd(c.v.motor * c.v.guc, 0) : c.v.motor, c.v.guc ? "kW kurulu" : "motor"], [sd(c.v.kwh, 1), "kWh"]] : [[sd(c.v.kutle, 0), "kg"], [sd(c.v.cc, 0), "cm³"], [c.v.sil, "silindir"]];
const kart = c => `<a href="#a-${c.id}"><span class="no" title="Araç numarası">${c.no}</span><img src="3d/ornek/${c.id}.webp" alt="" width="560" height="315" loading="lazy"><b>${esc(c.ad)}</b><small>${esc(c.takim)}, ${esc(c.ulke)}, ${c.yil}</small><span class="uc">${olc(c).map(([n, b]) => `<span><strong>${n}</strong> ${b}</span>`).join("")}</span></a>`;
const AR = {kart, fsg};
const bizKart = () => `<a class="biz" href="#a-ur07e"><img src="3d/ornek/ur07e.webp" alt="" width="560" height="315"><div><b>UR-07E</b><small>Uludağ Racing, Türkiye, 2026</small><p>Takımın elektrikli aracı: 3B modeli, parçaları ve yayımlanan sayılardan çıkan hesaplar.</p><span class="uc"><span><strong>240</strong> kg</span><span><strong>4,2</strong> s, 0–100 km/h</span><span><strong>640</strong> N bastırma</span></span></div></a>`;
AR.araclar = () => bant("araclar", "Örnek araçlar", "On gerçek Formula Student aracı: ne kullanmışlar, neden, kaç kilogram, kaç kilovat. Birini seç, içine bak, kendi aracınla karşılaştır.") + `<div class="ic dolgu">${bizKart()}
<h2>Elektrikli</h2><div class="arabalar">${CARS.filter(c => c.tip === "ev").map(kart).join("")}</div>
<h2>İçten yanmalı</h2><div class="arabalar">${CARS.filter(c => c.tip === "cv").map(kart).join("")}</div>
<p class="note">Sayılar takımların Formula Student Germany'ye verdiği tablolardan ve herkese açık bitirme tezlerinden alındı; her sayfanın sonunda kaynağı var. “Neden” açıklamalarını takım yazmadıysa bu site yorumluyor.</p></div>`;

const sira = (c, k) => { const X = L[c.tip].map(r => r[k]).filter(x => x != null); return [X.filter(x => x < c.v[k]).length + 1, X.length]; };
function kaynak(c) {
  const K = (c.kay || []).map(n => window.KAYNAKLAR.find(k => k.id === n));
  return `<ul><li>Teknik tablo: <a href="${fsg(c.t)}" target="_blank" rel="noopener">FSG takım sayfası, ${esc(c.takim)}</a> (${c.yil}, araç no ${c.no}). Değerler takımın kendi bildirimidir.</li>${K.map(k => `<li>[${k.id}] <a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.kisa)}</a>. ${esc(k.destek)}</li>`).join("")}</ul>`;
}
AR.arac = id => {
  const c = BUL[id], v = c.v, S = SEC.map(s => s[0]).filter(d => c.bol[d]), Q = PAR.filter(q => (!q.tip || q.tip === c.tip) && deger(c, q) != null), [sr, n] = sira(c, "kutle");
  const kutu = c.tip === "ev" ? [["Sürücüsüz kütle", yaz(PB.kutle, v.kutle)], ["Motor", guc(v, 1)], ["Batarya", yaz(PB.kwh, v.kwh)], ["Kuramsal son hız", yaz(PB.hiz, hiz(v))]]
    : [["Sürücüsüz kütle", yaz(PB.kutle, v.kutle)], ["Motor hacmi", yaz(PB.cc, v.cc)], ["Sıkıştırma oranı", yaz(PB.sik, v.sik)], ["En büyük gücün devri", yaz(PB.pdev, v.pdev)]];
  const yok = c.id === "cat15x" ? " FSG tablosunda motor başına 54,4 kW yazıyor; aynı motor 2026 tablosunda 35 kW olduğundan kurulu güç satırına konmadı." : "";
  return KR.bant({ust: '<a href="#araclar">Örnek araçlar</a>', h1: `${esc(c.ad)} <span class="no" title="Araç numarası">${c.no}</span>`, alt: `${esc(c.takim)}, ${esc(c.okul)}, ${esc(c.ulke)}. ${c.yil}, ${c.tip === "ev" ? "elektrikli" : "içten yanmalı"}.`, ek: `<dl class="kutular">${kutu.map(([a, x]) => `<div><dt>${a}</dt><dd>${x}</dd></div>`).join("")}</dl>`}) + `<section id="a-${id}-model" class="ic model">${ucb("a=" + id + "&kompakt", "kucuk")}
<h2>Parçalarını aç</h2><p class="note">Resme dokun: parça yukarıdaki görüntüleyicide açılır, içindekiler numaralanır. Aks ölçüleri ve lastik çapı tablodan, dış biçim takımın görselinden; iç parçaların çoğu temsilîdir ve hangisinin öyle olduğu parçanın altında yazar.</p>
<div class="pizgara">${(PS[id] || []).map(d => parcaKart(id, d, ` data-parca="${d}"`)).join("")}</div>
<p class="row"><a class="dugme ikinci" href="#modeller-${id}">Büyük aç</a><a class="dugme ikinci" href="#modeller-ur07e-${id}">UR-07E ile yan yana koy</a><a class="dugme ikinci" href="#tur-${id}">Autocross turunu incele</a></p></section>
<div class="okuma ic">${KR.toc(`<b>${esc(c.ad)}</b><a href="#a-${id}-model">3B model ve parçalar</a>${S.map(d => `<a href="#a-${id}-${d}">${DAD[d]}</a>`).join("")}<a href="#a-${id}-tablo">Bütün değerler</a><a href="#a-${id}-kaynak">Kaynaklar</a>`)}
<article class="metin katli"><div class="alt giris">${metin(`<p>${c.oz}</p>`)}</div>
<div class="hb"><b>Kütlesi ${ALAN[c.tip]} içinde nerede?</b>${hist(c.tip, PB.kutle, [{x: v.kutle, h: "•", ad: c.ad}])}<p class="note">${c.ek ? `Araç bu yıldan değil; karşılaştırma için bu alana yerleştirildi. ` : ""}Hafiften ağıra ${sr}. sırada (${n} araç).${c.tip === "cv" || c.ek ? "" : " Sütunun üzerine gelince takımlar görünür."}</p></div>
${KR.hepsi}${S.map((d, i) => KR.bolum(`a-${id}-${d}`, DAD[d], BOS.test(c.tb[d] || "Yok") ? KR.ozet(c.bol[d]) : c.tb[d], metin(c.bol[d]), !i || KR.hep(), 2)).join("")}
${KR.bolum(`a-${id}-tablo`, "Bütün değerler", `${Q.length + 1} değer, alanın ortancasıyla`, `<div class="tw"><table class="dar"><thead><tr><th>Büyüklük</th><th>${esc(c.ad)}</th><th>Alanın ortancası</th></tr></thead><tbody><tr><td>Şasi</td><td>${SASI[v.sasi]}</td><td></td></tr>${Q.map(q => { const A = L[c.tip].map(r => ({x: q.id === "hiz" ? hiz(r) : r[q.id]})).filter(r => r.x != null); return `<tr><td>${q.ad}</td><td>${yaz(q, deger(c, q))}</td><td>${A.length ? yaz(q, orta(A, "x")) : ""}</td></tr>`; }).join("")}</tbody></table></div><p class="note">Kütle, tablodaki sürücülü aks yüklerinden 68 kg çıkarılarak bulundu. Kuramsal son hız hesaptır.${yok}</p>
<p><a class="dugme" href="#karsilastir">Kendi aracınla karşılaştır</a></p>`, KR.hep(), 2)}
${KR.bolum(`a-${id}-kaynak`, "Kaynaklar", `${1 + (c.kay || []).length} kaynak`, kaynak(c), KR.hep(), 2)}</article></div>`;
};
// ---------- the team's own car: only what the team has published, and what follows from it ----------
const GECMIS = [["UR-01", "2010–2012", "Takımın ilk aracı"], ["UR-02", "2012–2014", "İçten yanmalı"], ["UR-03", "2014–2016", "Tasarım konsepti; Formula Student Russia'da (Sınıf 3) maliyette ve iş planında üçüncü"], ["UR-04", "2016–2020", 'İçten yanmalı; <a href="#a-ur04">2017 teknik tablosu ve 3B modeli</a>'], ["UR-05E", "2020–2025", "Tasarlandı, üretilmedi"], ["UR-06E", "2025–2026", "İlk elektrikli araç; Formula Student Türkiye'de elektrikli sınıfında ikinci, iş planında ikinci, tasarım raporunda üçüncü"], ["UR-07E", "2026", "Bu araç; Formula Student Türkiye'de iş planında üçüncü"]];
AR.bizim = () => {
  const n = L.ev.map(r => r.kutle).filter(x => x != null), sr = n.filter(x => x < 240).length + 1, v = 100 / 3.6, m = 308, a = v / 4.2, S = 2 * 640 / (1.225 * 15.6 ** 2), N = k => .5 * 1.225 * S * (k / 3.6) ** 2, B = (id, ad, oz, ic, acik) => KR.bolum("a-ur07e-" + id, ad, oz, metin(ic), acik || KR.hep(), 2);
  return KR.bant({ust: '<a href="#araclar">Örnek araçlar</a>', h1: 'UR-07E <span class="no" title="Araç numarası">E5</span>', alt: "Uludağ Racing, Bursa Uludağ Üniversitesi, Türkiye. 2026, elektrikli.", ek: `<dl class="kutular">${[["Kütle", "240&nbsp;kg"], ["0–100 km/h", "4,2&nbsp;s"], ["Bastırma, 15,6 m/s'de", "640&nbsp;N"]].map(([a, x]) => `<div><dt>${a}</dt><dd>${x}</dd></div>`).join("")}</dl>`}) + `<section id="a-ur07e-model" class="ic model">${ucb("a=ur07e&kompakt", "kucuk")}
<h2>Parçalarını aç</h2><p class="note">Resme dokun: parça yukarıdaki görüntüleyicide açılır, içindekiler numaralanır. Dış biçim üç fotoğraftan çizildi; iç parçalar o tür parçanın genel yapısını gösterir.</p>
<div class="pizgara">${PS.ur07e.map(d => parcaKart("ur07e", d, ` data-parca="${d}"`)).join("")}</div>
<p class="row"><a class="dugme ikinci" href="#modeller-ur07e">Büyük aç</a><a class="dugme ikinci" href="#modeller-ur07e-ur04">2017'nin UR04'üyle yan yana koy</a><a class="dugme ikinci" href="#karsilastir">Başka araçlarla karşılaştır</a><a class="dugme ikinci" href="#tur-ur07e">Autocross turunu incele</a></p></section>
<div class="okuma ic">${KR.toc('<b>UR-07E</b><a href="#a-ur07e-model">3B model ve parçalar</a><a href="#a-ur07e-ivme">0–100 km/h</a><a href="#a-ur07e-bastirma">Bastırma</a><a href="#a-ur07e-cizim">Model nasıl çizildi?</a><a href="#a-ur07e-gecmis">Takımın araçları</a>')}
<article class="metin katli"><div class="alt giris">${metin("<p>Takım, UR-07E için kütle, 0–100 km/h süresi, bir hızdaki bastırma kuvveti ve yarış numarası yayımladı [3]. Batarya, motor, fren ve süspansiyon değerleri yayımlanmadı. Bu sayfa yayımlanan üç sayıdan hesapla ne çıkarılabileceğini gösterir.</p>")}</div>
<div class="hb"><b>240 kg, ${ALAN.ev} içinde nerede?</b>${hist("ev", PB.kutle, [{x: 240, h: "•", ad: "UR-07E"}])}<p class="note">Hafiften ağıra ${sr}. sırada olurdu (${n.length} araç). Tablodaki kütleler sürücülü aks yüklerinden 68 kg çıkarılarak bulundu; 240 kg'ın nasıl tartıldığı yazmıyor.</p></div>
${KR.hepsi}${B("ivme", "0–100 km/h ne anlatıyor?", "", `<div class="frm">a = Δv / Δt = 27,8 / 4,2 = ${sd(a, 1)} m/s² ≈ ${sd(a / 9.81, 2)} g</div><p>68 kg'lık sürücüyle toplam kütle 308 kg kabul edilirse tekerleklerin yere ortalama ${sd(m * a, 0)} N uygulaması gerekir. 100 km/h'deki hareket enerjisi ${sd(m * v * v / 2000, 0)} kJ'dür; bu enerji 4,2 saniyede kazanıldığına göre ortalama net güç ${sd(m * v * v / 2000 / 4.2, 0)} kW olur.</p><p>Güç, kuvvet ile hızın çarpımıdır. İvme sabit kalsaydı 100 km/h anında ${sd(m * a * v / 1000, 0)} kW gerekirdi; hava direnci ve yuvarlanma direnci buna eklenir. Kalkışta hız küçük olduğu için sınırı güç değil, lastiğin yere uygulayabildiği kuvvet koyar.</p>`, 1)}
${B("bastirma", "640 N bastırma kaç km/h'de ne eder?", `S·C<sub>L</sub> ≈ ${sd(S, 2)} m²; 100 km/h'de yaklaşık ${sd(N(100), 0)} N.`, `<div class="frm">S·C_L = 2 · F / (ρ · v²) = 2 · 640 / (1,225 · 15,6²) ≈ ${sd(S, 2)} m²</div><p>S·C_L, kanatların ve tabanın bastırma gücünü hızdan bağımsız tek sayıyla anlatır. Kuvvet hızın karesiyle büyür:</p><div class="tw"><table class="dar"><thead><tr><th>Hız</th><th>Bastırma</th><th>308 kg'ın ağırlığına oranı</th></tr></thead><tbody>${[40, 60, 80, 100].map(k => `<tr><td>${k} km/h</td><td>${sd(N(k), 0)} N</td><td>%${sd(N(k) / (m * 9.81) * 100, 0)}</td></tr>`).join("")}</tbody></table></div><p>Bastırma, aracın ve sürücünün ağırlığına yaklaşık ${sd(3.6 * Math.sqrt(2 * m * 9.81 / (1.225 * S)), 0)} km/h'de eşit olur. Lastiğin tutunması düşey yükle arttığı için araç hızlı virajda daha büyük yanal ivmeye çıkar; dar ve yavaş virajda bu kazanç küçüktür.</p><p>Hesapta katsayının hızla değişmediği ve havanın yoğunluğunun 1,225 kg/m³ olduğu kabul edildi.</p>`)}
${B("cizim", "Model nasıl çizildi, neresi kesin?", "Üç fotoğraftan; ölçüler yaklaşık, iç parçaların yeri tahmin.", `<p>Yandan, üstten ve garajda çekilmiş üç fotoğraf kullanıldı. Uzunluklar lastik çapına oranlandı, bu yüzden birkaç santim sapabilir. Bataryanın, motorun, inverterin ve kontrol ünitesinin yeri tahmindir; kabloların yolu şematiktir. Fren diski çapları ve süspansiyonun iç düzeni de yayımlanmadığı için temsilîdir.</p>`)}
${B("gecmis", "Takımın araçları", "2010'dan bugüne yedi tasarım, UR-01'den UR-07E'ye.", `<ol class="zaman">${GECMIS.map(([a, y, t]) => `<li><b>${a}</b><span>${y}</span><p>${t}</p></li>`).join("")}</ol><p class="note">Kaynak: takımın web sitesi [3], yarışma sıraları ayrıca FSG takım profili [4].</p>`)}</article></div>`;
};
AR.modeller = (a, b, ek = "") => KR.bant({ince: 1, h1: "3B modeller", menu: menu("modeller")}) + `<div class="ic dolgu dik metin katli">
${ucb("a=" + (a || "cat18x") + (b ? "&b=" + b : "") + ek, "buyuk")}
<p class="note">On bir aracın her biri ayrı çizildi. Sağdan bir sistem ya da devre seç, bir parçayı aç, “Çalıştır” ile hareketini izle. İki aracı yan yana ya da üst üste de koyabilirsin.</p>
${KR.bolum("model-nasil", "Modeller nasıl yapıldı, neresi kesin?", "Birebir kopya değiller; her bilginin kaynağı parçanın kartında yazar.", `<p>Formula Student takımları çizim dosyalarını yayımlamaz. Modellerdeki bilgi üç düzeydedir:</p>
<ul><li><b>Takımın verisi:</b> dingil mesafesi, ön ve arka iz, lastik çapı, motor sayısı; yayımlandıysa disk çapı, dişli oranı, silindir çapı ve strok.</li>
<li><b>Görselden ölçüldü:</b> gövde, kanatlar, taban, çemberler ve süspansiyon. Her görselin kamerası, yeri bilinen noktalardan (ön ve arka jantlar, kanatların köşeleri) hesaplandı; model aynı kameradan çizilip görselin üstüne bindirildi. Görünen yüzeylerde birkaç santimlik sapma kalır. Görselin göstermediği taraf, görünen tarafın aynası kabul edildi.</li>
<li><b>Temsilî:</b> bataryanın, inverterin, yakıt deposunun, kontrol ünitesinin ve pedalların yeri çoğu araçta yayımlanmadı; bu tür araçlarda bulundukları yere kondular. Açılan parçaların iç yapısı da o tür parçanın genel yapısıdır. Kabloların ve boruların yolu şematiktir.</li></ul>
<p>Boy, en ve yükseklik takımın bildirdiği değerdir. Ölçü çizgisi modelin ucundan biraz uzun ya da kısa kalıyorsa beyan ile görsel uyuşmuyor demektir. Araçların üzerindeki sponsor logoları çizilmedi.</p>
<p><b>UR-07E</b> için ölçü tablosu yayımlanmadı. Yandan, üstten ve garajda çekilmiş üç fotoğraftan çizildi; ölçüleri fotoğraflardan oranlandı ve yaklaşıktır. Bataryanın, motorun ve kontrol ünitesinin yeri tahmindir.</p>`, 0, 2)}</div>`;
const SOZ = {sasi: "Karbon monokok, çelik boru kafes ya da ikisi birden", dinamik: "Dingil mesafesi, lastik ve jant, yaylar, itme ve çekme çubuğu", fren: "Ön ve arka diskler, jantın koyduğu sınır, geri kazanım", aero: "Bastırma ne kazandırır, sürükleme neden kabul edilir?", powertrain: "Bir motor ya da dört motor, dişli oranı, inverter", batarya: "Kapasite, gerilim, bölme sayısı, hücre kimyası", icten: "Hava kısıtlayıcı, tek ya da dört silindir, E85, ses sınırı", elektrik: "Merkezi ya da dağıtık düzen, telemetri, alçak gerilim beslemesi", otonom: "LiDAR, kamera ya da ikisi; hesap süresi; acil fren"};
AR.secimler = () => bant("secimler", "Takımlar ne seçti, neden?", `2026'nın ${L.ev.length} elektrikli ve 2023'ün ${L.cv.length} içten yanmalı aracının kendi bildirdiği tablolardan: önce seçeneklerin nasıl çalıştığı ve hesabı, sonra örnek araçların kararı.`) + `<div class="okuma ic">${KR.toc(`<b>Departmana göre</b>${SEC.map(s => `<a href="#secim-${s[0]}">${s[1]}</a>`).join("")}`)}<article class="metin katli">
<p class="note">Takımların bazıları tabloya hatalı değer yazmış; fiziksel olarak mümkün olmayanlar (örneğin araç eninden geniş iz) çıkarıldı. Gerekçeler ve örnek hesaplar bu sitenindir.</p>${KR.hepsi}
${SEC.map(([d, a, dep, h]) => KR.bolum(`secim-${d}`, a, SOZ[d], `${metin(h)}<h3>Örnek araçlar ne seçti?</h3><div class="tw"><table class="dar"><tbody>${CARS.filter(c => c.tb[d] && !BOS.test(c.tb[d])).map(c => `<tr><td><a href="#a-${c.id}-${c.bol[d] ? d : "tablo"}">${esc(c.ad)}</a></td><td>${c.tb[d]}</td></tr>`).join("")}</tbody></table></div>${(x => x.length ? `<p class="note">${d === "otonom" ? "Sürücüsüz sistemi olmayan" : "Bu konuda değer yayımlamayan"} örnek araçlar: ${x.map(c => esc(c.ad)).join(", ")}.</p>` : "")(CARS.filter(c => BOS.test(c.tb[d] || "")))}<p>${dep.length > 1 ? "2027 kuralları: " + dep.map(x => `<a href="#d-${x}">${esc(window.KURAL.dep.find(d => d.id === x).ad)}</a>`).join(", ") : `<a href="#d-${dep[0]}">Bu departmanın 2027 kuralları</a>`}</p>`, KR.hep(), 2)).join("")}<section class="alt"><h2>Bütün araçlar</h2><details class="alanlar"><summary>${L.ev.length} elektrikli ve ${L.cv.length} içten yanmalı aracın tablosu</summary><div id="alantab"></div></details><p class="note">Kaynak: takımların FSG'ye bildirdiği tablolar. Değerler denetlenmemiş takım beyanıdır.</p></section></article></div>`;

// ---------- comparison: the reader's own car next to one other car ----------
const HAZIR = {kutle: 240, scl: 4.29, s100: 4.2}, ANA = ["kutle", "kurulu", "kwh", "cc", "s100", "scl", "dm"];
// the median of each field can be chosen like a car
const ORT = Object.fromEntries(["ev", "cv"].map(a => ["ort-" + a, {id: "ort-" + a, tip: a, ad: "Ortanca araç", v: Object.fromEntries(PAR.map(q => { const X = L[a].map(r => ({x: q.id === "hiz" ? hiz(r) : r[q.id]})).filter(r => r.x != null); return [q.id, X.length ? orta(X, "x") : null]; }))}]));
const kisaAd = c => c.id === "cat15x" ? "CAT15x" : c.ad;
const bul = i => BUL[i] || ORT[i];
let D = {arac: "cat15x", biz: {...HAZIR}}, dahasi = false, AL = "ev";
const sakla = () => { try { localStorage.setItem("fs-karsilastir", JSON.stringify(D)); } catch (e) {} };
try { const x = JSON.parse(localStorage.getItem("fs-karsilastir")); if (x && x.biz && typeof x.biz === "object") D = {arac: bul(x.arac) ? x.arac : Array.isArray(x.sec) && bul(x.sec[0]) ? x.sec[0] : D.arac, biz: x.biz}; } catch (e) {}
const say = t => { const m = String(t).trim().replace(/\s/g, "").replace(",", "."); return m !== "" && isFinite(m) && +m > 0 ? +m : null; };
const bizD = q => q.id === "hiz" ? hiz(D.biz) : typeof D.biz[q.id] === "number" ? D.biz[q.id] : null;
const fark = q => { const c = bul(D.arac), a = bizD(q), b = deger(c, q); if (a == null) return ""; const f = Math.abs(b - a); if (f < 10 ** -q.d / 2) return "İkisi aynı."; return `${kisaAd(c)} ${sd(f, q.d)}${q.b === "%" ? " puan" : q.b === ":1" ? "" : "\u00a0" + q.b} ${q.soz[b > a ? 0 : 1]}.${q.ek ? " " + q.ek(a, b) : ""}`; };
const giris = q => q.id === "hiz" ? `<output id="k-hiz">${bizD(q) == null ? "–" : yaz(q, bizD(q))}</output>` : `<input type="text" inputmode="decimal" id="k-${q.id}" aria-label="Senin aracın: ${q.ad.replace(/<[^>]+>/g, "")}" value="${bizD(q) == null ? "" : sd(bizD(q), 3).replace(/\u00a0/g, "")}" placeholder="yaz" autocomplete="off"><span>${q.b === ":1" ? ": 1" : q.b}</span>`;
const satir = q => `<div class="ks" data-q="${q.id}"><h3>${q.ad}</h3><div class="kin">${giris(q)}</div><div class="ko">${yaz(q, deger(bul(D.arac), q))}</div><div class="ka"><p class="kf" aria-live="polite">${esc(fark(q))}</p><p class="kn">${H(q.a)}</p></div></div>`;
const kisim = () => {
  const c = bul(D.arac), P = PAR.filter(q => !q.tip || q.tip === c.tip), V = P.filter(q => deger(c, q) != null), Y = P.filter(q => deger(c, q) == null && ANA.includes(q.id)), ana = V.filter(q => ANA.includes(q.id)), ek = V.filter(q => !ANA.includes(q.id));
  const op = X => X.map(x => `<option value="${x.id}"${x.id === c.id ? " selected" : ""}>${esc(x.ad)}, ${x.yil}</option>`).join("");
  return `<div class="kbas">${c.takim ? `<img src="3d/ornek/${c.id}.webp" alt="${esc(c.ad)}, ${esc(c.takim)}" width="560" height="315">` : ""}<div class="kbiz"><b>Senin aracın</b><p>Kutulara kendi değerlerini yaz.</p></div><div class="kdig"><label for="k-arac">Karşılaştırılan araç</label><select id="k-arac"><optgroup label="Elektrikli">${op(CARS.filter(x => x.tip === "ev"))}<option value="ort-ev"${c.id === "ort-ev" ? " selected" : ""}>Ortanca araç, 2026</option></optgroup><optgroup label="İçten yanmalı">${op(CARS.filter(x => x.tip === "cv"))}<option value="ort-cv"${c.id === "ort-cv" ? " selected" : ""}>Ortanca araç, 2023</option></optgroup></select>
${c.takim ? `<p><a href="#a-${c.id}">Araç sayfası</a> <a href="#modeller-ur07e-${c.id}">UR-07E ile 3B'de</a></p>` : `<p>${L[c.tip].length} takımın değerleri küçükten büyüğe dizildiğinde ortada kalan sayılar.</p>`}</div></div>
${ana.map(satir).join("")}
<details class="dahasi"${dahasi ? " open" : ""}><summary>${ek.length} değer daha: ölçüler${c.tip === "ev" ? ", dişli oranı, gerilim" : ", devirler"}</summary>${ek.map(satir).join("")}</details>
${Y.length ? `<p class="note">${esc(kisaAd(c))} için yayımlanmayan değerler: ${Y.map(q => q.id === "scl" ? "bastırma" : q.id === "s100" ? q.ad : q.ad.toLocaleLowerCase("tr")).join(", ")}.</p>` : ""}`;
};
AR.karsilastir = () => bant("karsilastir", "Karşılaştır", "Kendi aracını gerçek bir araçla yan yana koy. Her satırda farkın ne anlama geldiği yazar.") + `<div class="ic dolgu kars"><div id="karsi">${kisim()}</div>
<p class="note">Kutulardaki ilk değerler Uludağ Racing UR-07E'nin <a href="https://uludagracing.com/" target="_blank" rel="noopener">yayımladığı verilerdir</a>. Yazdıkların yalnızca bu tarayıcıda saklanır. Diğer araçların değerleri takımların kendi bildirimidir.</p>
<p><button id="k-sifir">İlk değerlere dön</button></p></div>`;

let SR = ["kutle", 1];
const KOL = {ev: [["takim", "Takım"], ["ad", "Araç"], ["ulke", "Ülke"], ["sasi", "Şasi"], ["motor", "Motor"], ["kutle", "Kütle (kg)"], ["dm", "Dingil (mm)"], ["kwh", "Batarya (kWh)"], ["v", "Gerilim (V)"], ["oran", "Oran"]], cv: [["takim", "Takım"], ["ulke", "Ülke"], ["sasi", "Şasi"], ["sil", "Silindir"], ["cc", "Hacim (cm³)"], ["sik", "Sıkıştırma"], ["yakit", "Yakıt"], ["kutle", "Kütle (kg)"], ["dm", "Dingil (mm)"]]};
function tabloCiz() {
  const e = document.getElementById("alantab"); if (!e) return; const K = KOL[AL]; if (!K.some(k => k[0] === SR[0])) SR = ["kutle", 1];
  const [k, y] = SR, R = L[AL].slice().sort((a, b) => (a[k] == null) - (b[k] == null) || (typeof a[k] === "number" ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]), "tr")) * y);
  e.innerHTML = `<div class="tabs">${["ev", "cv"].map(a => `<button data-alan="${a}" class="${a === AL ? "on" : ""}" aria-pressed="${a === AL}">${a === "ev" ? "Elektrikli, 2026" : "İçten yanmalı, 2023"}</button>`).join("")}</div><div class="tw"><table><thead><tr>${K.map(([i, a]) => `<th aria-sort="${i === k ? (y > 0 ? "ascending" : "descending") : "none"}"><button data-sirala="${i}">${a}${i === k ? (y > 0 ? " ↑" : " ↓") : ""}</button></th>`).join("")}</tr></thead><tbody>${R.map(r => `<tr>${K.map(([i]) => `<td>${i === "takim" ? `<a href="${fsg(r.t)}" target="_blank" rel="noopener">${esc(r.takim)}</a>` : i === "sasi" ? SASI[r.sasi] : typeof r[i] === "number" ? sd(r[i], 2) : esc(r[i] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
const isaretle = () => window.IPUCU && document.querySelectorAll("#karsi .kn").forEach(x => IPUCU.isaretle(x));
const yenile = () => { sakla(); const e = document.getElementById("karsi"); if (e) { e.innerHTML = kisim(); isaretle(); } };
document.addEventListener("click", e => {
  const pk = e.target.closest("[data-parca]"); if (pk && !e.ctrlKey && !e.metaKey && !e.shiftKey) { const f = document.querySelector(".ornek3d iframe"); if (f) { e.preventDefault(); f.contentWindow.postMessage({fsParca: pk.dataset.parca}, "*"); f.parentElement.scrollIntoView({block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); return; } }
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.alan) { AL = b.dataset.alan; tabloCiz(); document.querySelector(`[data-alan=${AL}]`).focus(); }
  else if (b.dataset.sirala) { const i = b.dataset.sirala; SR = [i, SR[0] === i ? -SR[1] : 1]; tabloCiz(); document.querySelector(`[data-sirala=${i}]`).focus(); }
  else if (b.id === "k-sifir") { D.biz = {...HAZIR}; yenile(); }
});
document.addEventListener("change", e => { if (e.target.id === "k-arac") { D.arac = e.target.value; yenile(); document.getElementById("k-arac").focus(); } });
document.addEventListener("input", e => {
  const t = e.target; if (!t.id || !t.id.startsWith("k-") || !PB[t.id.slice(2)]) return; const i = t.id.slice(2), x = say(t.value);
  t.setAttribute("aria-invalid", t.value.trim() !== "" && x == null); if (x == null) delete D.biz[i]; else D.biz[i] = x; sakla();
  const o = document.getElementById("k-hiz"); if (o) o.textContent = bizD(PB.hiz) == null ? "–" : yaz(PB.hiz, bizD(PB.hiz));
  document.querySelectorAll(".ks").forEach(k => { if (k.dataset.q === i || k.dataset.q === "hiz") k.querySelector(".kf").textContent = fark(PB[k.dataset.q]); });
});
document.addEventListener("toggle", e => { const t = e.target; if (!t.matches) return; if (t.matches(".alanlar") && t.open) tabloCiz(); if (t.matches(".dahasi")) dahasi = t.open; }, true);

// tooltip for chart marks
let pop; const gizle = () => { if (pop) pop.hidden = true; };
const goster = e => {
  const m = e.target.closest && e.target.closest("[data-i]"); if (!m) return gizle();
  if (!pop) { pop = document.createElement("div"); pop.id = "grpop"; pop.setAttribute("role", "status"); document.body.append(pop); }
  const [a, b] = m.dataset.i.split("|"); pop.textContent = ""; const s = document.createElement("b"); s.textContent = a; pop.append(s); if (b) { const d = document.createElement("div"); d.textContent = b; pop.append(d); }
  pop.hidden = false; const r = m.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; pop.style.top = (r.top - h - 8 > 4 ? r.top - h - 8 : r.bottom + 8) + "px";
};
document.addEventListener("pointerover", goster); document.addEventListener("pointerdown", goster); addEventListener("scroll", gizle, {passive: true}); addEventListener("hashchange", gizle);

AR.yol = h => {
  if (h === "araclar") return {key: h, nav: "araclar", draw: AR.araclar, target: ""};
  if (h === "karsilastir") return {key: h, nav: "araclar", draw: () => (setTimeout(isaretle), AR.karsilastir()), target: ""};
  if (h === "secimler" || (h.startsWith("secim-") && DAD[h.slice(6)])) return {key: "secimler", nav: "araclar", draw: AR.secimler, target: h === "secimler" ? "" : h};
  const u = h.match(/^modeller(?:-([a-z0-9]+)(?:-([a-z0-9]+))?)?$/);
  const uc = i => !i || i === "ur07e" || BUL[i];
  if (u && uc(u[1]) && uc(u[2])) return {key: h, nav: "araclar", draw: () => AR.modeller(u[1], u[2]), target: ""};
  const pr = h.match(/^(parca|devre)-([a-z0-9]+)-([a-z]+)$/); // one part or one circuit of a car
  if (pr && uc(pr[2]) && (pr[1] === "devre" ? ["sdc", "hv", "can", "su", "yakit", "hava"] : PS[pr[2]] || []).includes(pr[3])) return {key: h, nav: "araclar", draw: () => AR.modeller(pr[2], "", `&${pr[1][0]}=${pr[3]}`), target: ""};
  const m = h.match(/^a-([a-z0-9]+)(?:-([a-z]+))?$/);
  if (m && m[1] === "ur07e" && (!m[2] || ["model", "ivme", "bastirma", "cizim", "gecmis"].includes(m[2]))) return {key: "a-ur07e", nav: "araclar", draw: AR.bizim, target: m[2] ? h : ""};
  if (m && BUL[m[1]] && (!m[2] || BUL[m[1]].bol[m[2]] || m[2] === "tablo" || m[2] === "model" || m[2] === "kaynak")) return {key: "a-" + m[1], nav: "araclar", draw: () => AR.arac(m[1]), target: m[2] ? h : ""};
  return null;
};
AR.test = {hiz, PAR, SEC};
window.AR = AR;
}
