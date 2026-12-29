'use strict';
// Shell: home page (the car is the menu), tools, sources, navigation, search window, theme.
{
const K = window.KAYNAKLAR, KR = window.KR, AR = window.AR, V = {}, $ = s => document.querySelector(s), DEP = window.KURAL.dep;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SZ = (window.SOZLUK || []).filter(x => !x[3]);
const SZRE = new RegExp("(^|[^A-Za-z0-9ÇĞİÖŞÜçğıöşü\\-])(" + SZ.map(x => x[0]).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")).join("|") + ")(?![A-Za-z0-9ÇĞİÖŞÜçğıöşü]|-[A-ZÇĞİÖŞÜ][a-zçğıöşü])", "g");
const ab = h => h.replace(SZRE, (m, p, k) => `${p}<abbr class="k" tabindex="0" data-k="${k}">${k}</abbr>`);
const cite = t => ab(esc(t)).replace(/\[(\d+)\]/g, (m, n) => `<a href="#kaynaklar" title="${esc((K.find(x => x.id == n) || {}).kisa || "")}">[${n}]</a>`);

// ---------- theme: pictures and embedded pages follow the page ----------
const gece = matchMedia("(prefers-color-scheme: dark)"), koyu = () => { const t = document.documentElement.dataset.theme; return t === "dark" || (t !== "light" && gece.matches); };
KR.tema = () => koyu() ? "k" : "a";
const temala = () => { document.querySelectorAll("img[data-r]").forEach(i => { i.src = `3d/dep/${i.dataset.r}_${KR.tema()}.webp`; }); document.querySelectorAll("iframe").forEach(f => { try { f.contentWindow.postMessage({fsTema: koyu() ? "koyu" : "acik"}, "*"); if (!f.closest(".sahne")) f.contentDocument.documentElement.dataset.theme = koyu() ? "dark" : "light"; } catch (e) {} }); const a = $("#sahnead"); if (a) a.innerHTML = sahneAd(); };
gece.addEventListener("change", temala); new MutationObserver(temala).observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});

// ---------- home ----------
const MENU = ["sasi", "dinamik", "fren", "aero", "powertrain", "elektrik", "yazilim", "batarya", "otonom", "icten"], DIGER = ["ortak", "yonetim", "saha"], dep = id => DEP.find(d => d.id === id), SEC = window.SECIMLER;
const sahneAd = d => { const c = window.ARACLAR.find(c => c.id === {icten: "ur04", otonom: "sc26"}[d]); return !c ? '<a href="#a-ur07e">UR-07E, Uludağ Racing</a>' : `<a href="#a-${c.id}">${esc(c.ad)}, ${esc(c.takim)}, ${c.yil}</a>`; };
const DENE = [["senaryolar", "Arıza senaryoları", "17 arıza: araç nasıl fark ediyor, neyi, kaç milisaniyede kesiyor?"], ["surus", "Yarışma günü", "Dört dinamik etabı kendin sür: hızlanma, skidpad, autocross, dayanıklılık."], ["tur", "Tur analizi", "On bir aracın autocross turu: zaman nerede geçiyor, neyi değiştirsen kaç saniye kazanırsın?"], ["puan", "Puan hesabı", "Süreni yaz, puanını gör: hangi etapta bir saniye kaç puan ediyor?"], ["muayene", "Teknik muayene", "Araç piste çıkmadan önce neye bakılır, sınır kaç ve neden?"]];
const dene = () => `<div class="dene">${DENE.map(([r, a, t]) => `<a href="#${r}">${r === "puan" ? window.PUAN.resim() : r === "tur" ? window.TUR.resim() : r === "muayene" ? window.MUAYENE.resim() : `<img src="3d/dep/dene_${r}.webp" alt="" width="960" height="600" loading="lazy">`}<b>${a}</b><span>${t}</span></a>`).join("")}</div>`;
V.bas = () => `<section class="kapak"><div class="sahne">${KR.gor("bas")}</div>
<div class="ic"><div class="km"><h1>Formula Student, parça parça</h1><p>Bir bölüm seç: araçta nerede durduğunu gör, nasıl çalıştığını ve 2027 kurallarını oku.</p>
<ul class="menu">${MENU.map(id => { const s = SEC.find(s => s[2].includes(id)); return `<li><button data-dep="${id}" aria-expanded="false" aria-controls="m-${id}">${esc(dep(id).ad)}</button><div id="m-${id}" hidden><p>${esc(window.DEPARTMAN[id].k)}</p><p class="gi"><a href="#d-${id}">Nasıl çalışır?</a><a href="#d-${id}-kurallar">${KR.say(id)} kural</a>${s ? `<a href="#secim-${s[0]}">Takımlar ne seçti?</a>` : ""}</p></div></li>`; }).join("")}</ul>
<p class="diger">Araç dışında: ${DIGER.map(id => `<a href="#d-${id}">${esc(dep(id).ad)}</a>`).join(" ")}</p></div></div><p id="sahnead">${sahneAd()}</p></section>
<section class="ic dolgu"><div class="sb"><h2>Her üyenin bilmesi gerekenler</h2><p>Kime sorulursa sorulsun cevabı beklenen on beş konu.</p></div>${KR.konuListe()}</section>
<section class="serit"><div class="ic dolgu"><div class="sb"><h2>On gerçek araç</h2><p>Takımların kendi verileriyle. Her birinin parçalarını 3B olarak açıp içine bakabilirsin.</p></div><div class="arabalar kay">${window.ARACLAR.map(AR.kart).join("")}</div>
<p class="row"><a class="dugme" href="#modeller">3B modelleri aç</a><a class="dugme ikinci" href="#karsilastir">Kendi aracınla karşılaştır</a><a class="dugme ikinci" href="#secimler">Takımlar ne seçti?</a></p></div></section>
<section class="ic dolgu"><div class="sb"><h2>Dene</h2><p>Okuduğunu çalışırken gör.</p></div>${dene()}<div class="indser"><div><b>İnternetsiz de çalışır</b><span>Telefonuna ya da bilgisayarına uygulama gibi kur.</span></div><a class="dugme ikinci" href="#indir">Siteyi indir</a></div></section>
<section class="kitap"><div class="ic"><div class="dolgu"><h2>${Object.keys(window.KURAL.kural).length} kural, hepsi Türkçe</h2>${KR.araDugme("TSAL, T 11.8.9, yerden yükseklik…")}<p class="row"><a href="#departmanlar">Departmanlara göre</a><a href="#degisenler">2027'de değişenler</a><a href="#kisaltmalar">Kısaltmalar</a></p></div>${KR.gor("yonetim")}</div></section>`;
// the scene covers the whole cover; the list lies on its left part
const solPay = () => innerWidth > 960 ? Math.round($(".km").getBoundingClientRect().right) : 0;
let hazir = false; const sahneye = m => { const f = $(".sahne iframe"); if (f && hazir) f.contentWindow.postMessage(m, "*"); };
function sahneKur() {
  hazir = false; const s = $(".sahne"); if (!s) return; s.style.setProperty("--sol", solPay() + "px");
  const f = document.createElement("iframe"); f.title = "3B araç menüsü"; f.src = `3d/bas.html#t=${koyu() ? "koyu" : "acik"}&sol=${solPay()}`; s.append(f);
}
function sec(d) {
  const sb = d && $(`[data-dep=${d}]`), y0 = sb && sb.getBoundingClientRect().top;
  document.querySelectorAll(".menu button").forEach(b => { const a = b.dataset.dep === d; b.setAttribute("aria-expanded", a); document.getElementById(b.getAttribute("aria-controls")).hidden = !a; });
  $(".kapak").classList.toggle("secili", !!d); $("#sahnead").innerHTML = sahneAd(d); sahneye({fsSec: d});
  // another row closing above must not move the chosen one, nor slide it under the car that stays on top on phones
  if (sb) { const y = sb.getBoundingClientRect().top, alt = innerWidth > 960 ? 0 : $(".sahne").getBoundingClientRect().bottom + 6, boy = sb.closest("li").offsetHeight, cb = $("#altbar").offsetHeight, hedef = Math.max(alt, Math.min(y0, innerHeight - cb - boy - 8)); if ((scrollY > 0 || y > hedef) && Math.abs(y - hedef) > 1) scrollBy(0, y - hedef); }
}
addEventListener("resize", () => { const s = $(".sahne"); if (s) { s.style.setProperty("--sol", solPay() + "px"); sahneye({fsSol: solPay()}); } });

// ---------- tools ----------
const tool = (id, h, yard) => KR.bant({ince: 1, h1: DENE.find(d => d[0] === id)[1], menu: DENE.map(([r, a]) => [r, a, r === id])}) + `<div class="ic dolgu dik">${h}<details class="yardim"><summary>Nasıl kullanılır?</summary>${KR.bag(yard)}</details></div>`;
V.dene = () => KR.bant({h1: "Dene", alt: "Okuduğunu çalışırken gör: arıza çıkar, pistte sür, turu incele, puanını hesapla, aracı muayeneye hazırla."}) + `<div class="ic dolgu">${dene()}</div>`;
V.senaryolar = () => tool("senaryolar", `<div class="senaryo"><iframe title="Arıza senaryoları: 3D araç, adım adım anlatım ve devre şeması" src="3d/senaryo.html"></iframe></div>`, `<ul><li>Soldan bir arıza seç. Araç pistte ilerler, arıza anında zaman yavaşlar ve aracın içi görünür. Parlayan kablolarda gerilim vardır, sönük kablolarda yoktur.</li><li>Altı adım hep aynı sırayla gelir: başlangıç, arıza, algılama, kesme, boşalma, yeniden başlatma. Bir adıma dokunarak ya da ok tuşlarıyla geçebilirsin. “Gerçek hızda izle” aynı olayı durmadan gösterir.</li><li>Görüntüyü sürükleyerek aracın çevresinde dönebilirsin. Şemadaki bir anahtarın üstüne gelince ne işe yaradığı yazar. Mavi-yeşil kural numarası, kuralın Türkçe metnini açar.</li></ul>`);
V.surus = () => tool("surus", `<div class="surus"><iframe title="Yarışma günü: Formula Student'ın dört dinamik etabı" src="3d/gp.html" allow="fullscreen; gamepad; autoplay" allowfullscreen></iframe></div>`, `<ul><li><b>Yarış nasıl işler:</b> Formula Student'ta araçlar yan yana start almaz, zamana karşı tek tek yarışır. Hızlanma 75 m düz çizgidir. Skidpad iki çemberden oluşan sekizdir ve viraj tutuşunu ölçer. Autocross, koniyle çizilmiş 1 km'lik pistte tek turdur. Dayanıklılıkta birkaç araç aynı anda pistte olur, geçiş yalnız geçiş bölgelerinde ve mavi bayrakla yapılır.</li><li><b>Süre ve ceza:</b> süreyi çizgideki ışık bariyeri başlatır, bu yüzden tepki süresi sayılmaz. Devrilen her koni 2 saniye (skidpad'de 0,2) ekler. Dört teker birden pist dışına çıkarsa autocross ve dayanıklılıkta 10 saniye eklenir, hızlanma ve skidpad'de o koşu sayılmaz.</li><li><b>Kaza:</b> hasar çarpma hızına ve yönüne göre oluşur; kanat kopar, süspansiyon eğrilir ya da tekerlek ayrılır. Çarpma 8 g'yi (yerçekimi ivmesinin 8 katı) aşarsa atalet anahtarı kapatma devresini keser ve araç yarış dışı kalır.</li><li><b>Kumanda:</b> W/S ya da ok tuşları gaz ve fren, A/D direksiyon. C kamerayı değiştirir, B arkaya bakar, R piste döndürür, P duraklatır. Telefonda ekrandaki düğmeler, oyun kolunda tetikler ve sol çubuk çalışır. Klavye çalışmazsa önce oyun alanına bir kez tıkla. Aracı bütünüyle sen sürersin; yoldaki ideal çizgi yalnızca gösterir, menüden kapanır.</li><li><b>Sayılar nereden:</b> kütle, güç ve çekiş düzeni her aracın kendisinindir. Lastik, yere basma kuvveti, dingil mesafesi ve ağırlık dağılımı bütün araçlarda aynı alındı, içten yanmalı araçların gücü tahmindir. Rakip süreleri aynı fizikle hesaplandı, gerçek yarışma sonucu değildir. Pist de kitapçığın sınırlarına göre çizildi, gerçek bir yarışmanın pisti değildir.</li><li><b>Kalkıştan önce:</b> elektrikli aracı sen sürüşe hazır moda (R2D, ready-to-drive) alırsın: frene basarken Enter ya da Başlat. Araç bu sırada 2 saniyelik uyarı sesini çıkarır (EV 4.12: 1–3 saniye), göstergede R2D ışığı yanar, sonra yeşil bayrak kalkar. İçten yanmalı araçta bu ses zorunlu değildir, onun yerine motor çalıştırılır. Dayanıklılıkta ikinci sürücü aynı adımı yeniden yapar.</li><li><b>Araç nasıl çalıştırılır?</b> Alçak gerilim, çekiş sistemi ve sürüşe hazır adımları <a href="#ortak-kontrol">Pedaldan torka</a> konusunda anlatılır.</li></ul>`);
V.tur = () => tool("tur", window.TUR.sayfa(), window.TUR.yardim);
V.puan = () => tool("puan", window.PUAN.sayfa(), window.PUAN.yardim);
V.muayene = () => tool("muayene", window.MUAYENE.sayfa(), window.MUAYENE.yardim);
const LIS = [["CC BY-SA 3.0 de", "by-sa/3.0/de"], ["CC BY-SA 4.0", "by-sa/4.0"], ["CC BY-SA 3.0", "by-sa/3.0"], ["CC BY 4.0", "by/4.0"], ["CC BY 3.0", "by/3.0"], ["CC BY 2.0", "by/2.0"], ["CC SA 1.0", "sa/1.0"], ["CC0", 0], ["Public domain", null]];
const kredi = c => { const l = LIS.find(l => c.kaynak.endsWith(l[0])), a = `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(l ? c.kaynak.slice(0, -l[0].length).replace(/, $/, "") : c.kaynak)}</a>`; return !l ? a : `${a}. ${l[1] === null ? "Kamu malı" : `<a href="https://creativecommons.org/${l[1] === 0 ? "publicdomain/zero/1.0" : "licenses/" + l[1]}/" target="_blank" rel="noopener">${l[0]}</a>`}`; };
const kaynakH = k => `<li value="${k.id}"><cite>${esc(k.tam)}</cite> <a href="${esc(k.url)}" target="_blank" rel="noopener">Aç</a><small>${esc(k.destek)}${k.yer.length ? ` <span>Sitede: ${k.yer.map(([r, a]) => `<a href="#${r}">${esc(a)}</a>`).join(", ")}</span>` : ""}</small></li>`;
V.kaynaklar = () => { const G = window.CIHAZLAR || [], n = G.reduce((t, g) => t + g.items.length, 0); return KR.bant({h1: "Kaynaklar", alt: `Sitedeki bilgilerin dayandığı ${K.length} kaynak, konularına göre. Metinlerde köşeli parantez içindeki sayı, kaynağın buradaki numarasıdır.`}) + `<div class="ic dolgu metin katli genis">
  ${KR.hepsi}${window.KAYNAKGRUP.map(([g, ad], i) => { const L = K.filter(k => k.g === g); return KR.bolum("kay-" + g, esc(ad), `${L.length} kaynak: ${L.map(k => esc(k.kisa)).join(", ")}`, `<ol class="src">${L.map(kaynakH).join("")}</ol>${g === "takim" ? `<p>On örnek aracın teknik tabloları, takımların FSG sayfalarında:</p><ul class="fsgl">${window.ARACLAR.map(c => `<li><a href="${AR.fsg(c.t)}" target="_blank" rel="noopener">${esc(c.ad)}</a> <small>${esc(c.takim)}, ${c.yil}</small></li>`).join("")}</ul>` : ""}`, !i || KR.hep(), 2); }).join("")}
  <p class="row"><button class="dugme ikinci" id="kopkay">Kaynakçayı kopyala</button><span class="note" id="kopmsg" role="status">Bağlantılar en son ${window.KAYNAKTARIH} tarihinde açıldı.</span></p>
  <h2 class="ara2">Gerçek cihazların ${n} fotoğrafı</h2><p class="note">3B parçaların yanında gösterilen fotoğraflar. Siteye uygun boya küçültüldü; sahibi ve lisansı altında yazar.</p>
  ${G.map((g, i) => KR.bolum("cihaz-" + (i + 1), esc(g.g), g.items.map(c => esc(c.ad.replace(/ \(.*/, ""))).join(", "), `<div class="gal cihaz">${g.items.map(c => `<figure><a href="img/cihaz/${c.f}.jpg" target="_blank" rel="noopener"><img src="img/cihaz/${c.f}.jpg" alt="${esc(c.ad)}" loading="lazy"></a><figcaption><b>${esc(c.ad)}</b><br>${KR.html(cite(c.ne))}<br><span class="note">Kaynak: ${kredi(c)}</span></figcaption></figure>`).join("")}</div>`, 0, 2)).join("")}</div>`; };
V.indir = () => window.UYG.sayfa();

// ---------- messages from the embedded pages ----------
addEventListener("message", e => {
  const d = e.data || {}, s = $(".sahne iframe"), f = $(".senaryo iframe");
  if (typeof d.fsGit === "string" && AR.yol(d.fsGit) && [...document.querySelectorAll(".ornek3d iframe")].some(x => x.contentWindow === e.source)) location.hash = d.fsGit; // links inside the 3D model cards
  const o = [...document.querySelectorAll(".ornek3d iframe")].find(x => x.contentWindow === e.source); if (o && typeof d.fsYer === "string" && o.parentElement.classList.contains("buyuk") && AR.yol(d.fsYer)) { history.replaceState(null, "", "#" + d.fsYer); son = d.fsYer; acik = d.fsYer; } // a copied address opens the same part
  if (typeof d.fsKural === "string" && (o || f && e.source === f.contentWindow)) { if (d.fsKural) KR.cekAc(d.fsKural); else KR.cekKapat(); }
  if (d.fsSenaryoH && f && e.source === f.contentWindow) f.style.height = Math.min(9000, Math.max(600, +d.fsSenaryoH)) + "px";
  if (s && e.source === s.contentWindow) {
    if (d.fsBas === "hazir") { hazir = true; $(".sahne").classList.add("canli"); const b = $('.menu [aria-expanded="true"]'); sahneye({fsSol: solPay()}); if (b) sahneye({fsSec: b.dataset.dep}); }
    if (typeof d.fsSecildi === "string" && (d.fsSecildi === "" || MENU.includes(d.fsSecildi))) sec(d.fsSecildi);
  }
});

// ---------- navigation ----------
const NAV = [["ortak", "Temel bilgiler", "kitap", "Temel"], ["departmanlar", "Departmanlar", "parca", "Departman"], ["araclar", "Araçlar", "araba", "Araçlar"], ["dene", "Dene", "oyna", "Dene"]];
KR.sayfalar = [...NAV.map(n => [n[0], n[1], "Bölüm", 1]), ["modeller", "3B modeller", "Örnek araçlar", 1], ["karsilastir", "Karşılaştır", "Örnek araçlar", 1], ["secimler", "Takımlar ne seçti?", "Örnek araçlar", 1], ...DENE.map(d => [d[0], d[1], "Dene", 1]), ["degisenler", "2027'de değişenler", "Kurallar", 1], ["kisaltmalar", "Kısaltmalar", "Kurallar", 1], ["kaynaklar", "Kaynaklar", "Bölüm", 1], ["indir", "Siteyi indir", "Bölüm", 1],
  ...window.ORTAK.map(o => ["ortak-" + o[0], o[2], "Temel bilgiler"]), ...DEP.map(d => ["d-" + d.id, d.ad, "Departman"]), ["a-ur07e", "UR-07E", "Uludağ Racing, 2026"], ...window.ARACLAR.map(c => ["a-" + c.id, c.ad, `Örnek araç, ${c.takim}, ${c.yil}`]), ...SEC.map(s => ["secim-" + s[0], s[1], "Takımlar ne seçti?"])];
const link = (n, ikon) => `<a href="#${n[0]}" data-n="${n[0]}">${ikon ? `<svg aria-hidden="true"><use href="#i-${n[2]}"/></svg>${n[3]}` : n[1]}</a>`;
$("#nav").innerHTML = NAV.map(n => link(n)).join(""); $("#altbar").innerHTML = NAV.map(n => link(n, 1)).join("") + '<button data-ara><svg aria-hidden="true"><use href="#i-ara"/></svg>Ara</button>';
const YER = new Map(), AC = new Map(); document.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("bol")) AC.set(acik, [...document.querySelectorAll("#main .bol")].map(d => d.open)); }, true);
let acik = null, tik = false; // scroll position of every page, restored on "back"
function render() {
  let h = decodeURIComponent(location.hash.slice(1)); if (h === "arac") { history.replaceState(null, "", "#devre-ur07e-sdc"); h = "devre-ur07e-sdc"; } // the former 3D page
  if (h.startsWith("tur-") && window.TUR.ac(h.slice(4))) { history.replaceState(null, "", "#tur"); h = "tur"; if (acik === "tur") acik = null; }
  const y = V[h] ? {key: h, nav: DENE.some(d => d[0] === h) ? "dene" : h, draw: V[h], target: ""} : KR.yol(h) || AR.yol(h) || {key: "bas", nav: "", draw: V.bas, target: ""};
  const yeni = acik !== y.key, geri = !tik && acik !== null; tik = false; KR.cekKapat(); araKapat();
  if (yeni) {
    acik = y.key; document.body.classList.toggle("bas", y.key === "bas");
    document.querySelectorAll("[data-n]").forEach(a => { const o = a.dataset.n === y.nav; a.classList.toggle("on", o); o ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    $("#main").innerHTML = y.draw(); KR.sonra(); if (y.key === "bas") sahneKur();
    const b = $("#main h1"); document.title = y.key === "bas" || !b ? BASLIK : `${b.textContent.trim()} · ${BASLIK}`;
  }
  if (geri && yeni && YER.has(h)) { const L = AC.get(y.key); if (L) document.querySelectorAll("#main .bol").forEach((d, i) => { d.open = !!L[i]; }); window.scrollTo(0, YER.get(h)); } else if (!KR.git(y.target)) window.scrollTo(0, 0);
  son = h;
}
const BASLIK = document.title; let son = ""; try { history.scrollRestoration = "manual"; } catch (e) {}
addEventListener("scroll", () => { if (decodeURIComponent(location.hash.slice(1)) === son) YER.set(son, scrollY); document.body.classList.toggle("kaydi", scrollY > 8); }, {passive: true});
addEventListener("hashchange", render);

// ---------- search window ----------
const pen = $("#arap"); let donus = null;
const araAc = () => { if (pen.open) return; donus = document.activeElement; $("#araq").value = ""; $("#arabölüm").value = ""; KR.ara(""); pen.showModal(); $("#araq").focus(); };
function araKapat() { if (pen.open) pen.close(); }
pen.addEventListener("close", () => { if (donus && donus.isConnected) donus.focus({preventScroll: true}); });
async function copy(txt) { const m = $("#kopmsg"); try { await navigator.clipboard.writeText(txt); if (m) m.textContent = "Kopyalandı."; } catch (e) { if (m) m.textContent = "Kopyalanamadı; metni seçip Ctrl+C yap."; } }
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'), m = e.target.closest(".menu button");
  if (a && !e.defaultPrevented) { tik = true; if (a.getAttribute("href").slice(1) === decodeURIComponent(location.hash.slice(1))) { tik = false; araKapat(); KR.cekKapat(); const y = KR.yol(son) || AR.yol(son); if (!KR.git(y && y.target)) scrollTo(0, 0); } }
  if (m) sec(m.getAttribute("aria-expanded") === "true" ? "" : m.dataset.dep);
  if (e.target.closest("[data-ara]")) araAc();
  if (e.target === pen || e.target.closest("#arakapat")) araKapat();
  if (e.target.closest("#kopkay")) copy(K.map(k => `[${k.id}] ${k.tam} ${k.url} (Erişim: ${window.KAYNAKTARIH})`).join("\n"));
});
document.addEventListener("keydown", e => { const y = e.target.closest && e.target.closest("input,textarea,select"); if ((e.key === "/" && !y) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); araAc(); } });
render();
}
