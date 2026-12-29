'use strict';
// "Siteyi indir": installs the site as an app, keeps all of it on the device and switches to a new version. The worker is sw.js.
{
const S = navigator.serviceWorker, U = navigator.userAgent, $ = s => document.querySelector(s), mb = b => (b / 1e6).toFixed(b < 9.95e6 ? 1 : 0).replace(".", ",") + " MB";
const YEREL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]uygulama/.test(location.search), OLUR = !!S && isSecureContext && window.top === window && !YEREL && !/claude/.test(location.hostname);
const IOS = /iPhone|iPad|iPod/.test(U) || /Macintosh/.test(U) && navigator.maxTouchPoints > 1, CIHAZ = IOS ? "ios" : /Android/.test(U) ? "android" : /Macintosh/.test(U) ? "mac" : "windows", GOMULU = /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(U);
const kurulu = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
let sor0 = null, D = null, iniyor = false, hata = "", yenile = false, reg = null, kuruldu = false;
const KOPUK = "Site cihaza hazırlanamadı. İnterneti denetleyip yeniden dene.";
const sor = (m, sure = 120000) => new Promise((ok, no) => { const z = setTimeout(() => no(new Error("zaman")), sure); S.ready.then(r => { const c = new MessageChannel(); c.port1.onmessage = e => { clearTimeout(z); ok(e.data); }; r.active.postMessage(m, [c.port2]); }); });
const silindi = v => { try { if (v === undefined) return localStorage.getItem("fs-silindi") === "1"; v ? localStorage.setItem("fs-silindi", "1") : localStorage.removeItem("fs-silindi"); } catch (e) {} return false; };
const otomatik = () => kurulu() && !silindi() && !(navigator.connection && navigator.connection.saveData); // the installed app fetches everything by itself

// ---------- the page ----------
const ADIM = {
  ios: ["iPhone ve iPad", ["Bu sayfayı Safari'de aç.", "Paylaş düğmesine dokun (yukarı ok çıkan kare). Görünmüyorsa önce ••• düğmesine dokun.", "“Ana Ekrana Ekle”yi, sonra “Ekle”yi seç.", "Uygulamayı internet varken bir kez aç ve ekranın altındaki indirme bitene kadar bekle."]],
  android: ["Android telefon ve tablet", ["Bu sayfayı Chrome'da aç.", "Yukarıdaki “Uygulamayı kur” düğmesine dokun. Düğme görünmüyorsa sağ üstteki ⋮ menüsünden “Ana ekrana ekle”yi seç.", "Çıkan pencerede yüklemeyi onayla.", "Uygulamayı internet varken bir kez aç ve ekranın altındaki indirme bitene kadar bekle."]],
  windows: ["Windows bilgisayar", ["Bu sayfayı Chrome ya da Edge'de aç.", "Yukarıdaki “Uygulamayı kur” düğmesine ya da adres çubuğunun sağındaki yükleme simgesine tıkla.", "Çıkan pencerede yüklemeyi onayla. Uygulama başlat menüsüne eklenir ve kendi penceresinde açılır."]],
  mac: ["Mac", ["Safari'de: Dosya menüsünden “Dock'a Ekle”yi seç (macOS Sonoma ve sonrası).", "Chrome ya da Edge'de: adres çubuğunun sağındaki yükleme simgesine tıkla ve onayla.", "Uygulamayı internet varken bir kez aç ve pencerenin altındaki indirme bitene kadar bekle. Safari'nin indirdiği sayfalar uygulamaya geçmez."]]};
const sayfa = () => {
  setTimeout(() => { baslat(); ciz(); tazele(); }); const KR = window.KR, adim = ([ad, L], i) => KR.bolum("kur-" + i, ad, "", `<ol>${L.map(x => `<li>${x}</li>`).join("")}</ol>`, i === CIHAZ, 2);
  return KR.bant({h1: "Siteyi indir", alt: "Telefona ya da bilgisayara uygulama gibi kurulur ve internet olmadan da açılır. Mağaza, üyelik ve ücret yok."}) + `<div class="ic dolgu metin katli genis"><div class="uyg">
<section><h2>Uygulamayı kur</h2><p data-uk></p><p class="row"><button class="dugme" data-ukur hidden>Uygulamayı kur</button></p></section>
<section><h2>İnternetsiz kullan</h2><p data-ui role="status"></p><i class="ucub" data-uc><u></u></i><p class="row"><button class="dugme ikinci" data-uindir hidden>Bütün siteyi indir</button><button class="dugme ikinci" data-usil hidden>İndirileni sil</button></p></section></div>
<h2 class="ara2">Cihazına göre kurulum</h2>${Object.entries(ADIM).sort(([a], [b]) => (b === CIHAZ) - (a === CIHAZ)).map(([k, v]) => adim(v, k)).join("")}
<h2 class="ara2">Merak edilenler</h2>${KR.bolum("kur-ne", "İnternetsiz neler çalışır?", "", "<p>Bütün metinler, kural arama, 3B modeller, arıza senaryoları, yarışma günü, tur analizi, puan hesabı ve teknik muayene listesi. Kaynaklardaki bağlantılar başka sitelere gittiği için internet ister.</p>", 0, 2)}${KR.bolum("kur-yeni", "Yeni sürüm nasıl gelir?", "", "<p>Uygulama internet varken açıldığında yeni sürümü kendisi denetler ve yalnız değişen dosyaları indirir. Yeni sürüm bir sonraki açılışta ya da “Yenile” dediğinde devreye girer.</p>", 0, 2)}${KR.bolum("kur-sil", "Nasıl kaldırılır?", "", "<p>Telefonda simgesine basılı tutup kaldır. Bilgisayarda uygulamayı aç ve penceresinin üstündeki menüden kaldırmayı seç. Sitede üyelik ve izleme kodu yoktur; seçtiğin araç ve ayarlar yalnız senin cihazında durur.</p>", 0, 2)}</div>`;
};
function ciz() {
  cubuk(); const k = $("[data-uk]"); if (!k) return; const b = $("[data-ukur]"), i = $("[data-uindir]"), s = $("[data-usil]"), u = $("[data-ui]"), c = $("[data-uc]");
  if (!OLUR) { k.innerHTML = window.top !== window || /claude/.test(location.hostname) ? 'Kurulum sitenin asıl adresinden yapılır: <a href="https://guideur.github.io/#indir" target="_blank" rel="noopener">guideur.github.io</a>' : "Bu tarayıcı uygulama kurmayı desteklemiyor. Siteyi Chrome, Edge ya da Safari'de aç."; u.textContent = "Bu adreste kapalı."; c.hidden = true; return; }
  b.hidden = !sor0 || kurulu(); k.textContent = kurulu() ? "Şu an kurulu uygulamanın içindesin." : kuruldu ? "Uygulama kuruldu. Simgesi ana ekranında ya da başlat menüsünde." : sor0 ? "Tek dokunuşla kurulur, simgesi öteki uygulamaların yanında durur." : GOMULU ? "Bu sayfa başka bir uygulamanın içinde açılmış. Önce menüden “tarayıcıda aç”ı seç." : "Bu tarayıcıda kurulum menüden yapılıyor; adımları aşağıda.";
  const p = D ? D.inen / D.toplam : 0; c.hidden = !D || D.tam; c.firstElementChild.style.width = (100 * p).toFixed(1) + "%";
  i.hidden = D ? D.tam || iniyor : !hata; i.textContent = !D ? "Yeniden dene" : hata ? "Kaldığı yerden devam et" : "Bütün siteyi indir"; s.hidden = !D || !D.tam;
  u.textContent = !D ? hata || "Hazırlanıyor…" : D.tam ? `Bütün site bu cihazda (${mb(D.toplam)}). İnternet olmadan da açılır.` : iniyor ? `İniyor: ${mb(D.inen)} / ${mb(D.toplam)}` : hata || `Açtığın sayfalar cihazda kalır. Hepsi için yaklaşık ${mb(D.iner * (1 - p))} iner; cihazda ${mb(D.toplam)} yer tutar.`;
}
// a thin line at the bottom: the download inside the installed app, or a new version
function cubuk(yeni) {
  let b = $("#uygbar"); const ind = $("#ust .indust"); if (ind) ind.hidden = !!(kurulu() && D && D.tam);
  if (yeni) { if (!b) { b = document.createElement("div"); b.id = "uygbar"; b.setAttribute("role", "status"); document.body.append(b); } b.className = "yeni"; b.innerHTML = '<span>Sitenin yeni sürümü hazır.</span><button data-uyeni>Yenile</button><button data-ukapat aria-label="Kapat">×</button>'; return; }
  if (b && b.className === "yeni") return;
  if (!(kurulu() && (iniyor || hata)) || $("[data-ui]")) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement("div"); b.id = "uygbar"; b.setAttribute("role", "status"); document.body.append(b); }
  b.innerHTML = `<span>${hata && !iniyor ? hata : `Site cihaza iniyor: %${Math.floor(100 * D.inen / D.toplam)}`}</span>`;
}

// ---------- download ----------
async function gecis() { // a newer version is on the way: switch to it first, the download then goes on with its files
  const y = reg && (reg.installing || reg.waiting); if (!y || !S.controller) return false; await bekle(y); if (!reg.waiting) return false; gec(); return true;
}
async function indir() {
  if (iniyor || !OLUR) return; iniyor = true; hata = ""; ciz();
  try {
    if (navigator.onLine) await reg.update().catch(() => {}); if (await gecis()) return;
    if (navigator.storage && navigator.storage.persist && !/Firefox/.test(U)) navigator.storage.persist().catch(() => {});
    D = await sor({is: "durum"}); const L = D.eksik; let i = 0, kotu = 0; ciz();
    const al = async y => { for (let t = 0, z = 0; t < 3 && z < 12 && kotu < 11 && !dur;) { const c = await sor({is: "indir", y}, 45000).catch(() => ({gec: 1})); if (c.ok) return true; if (c.gec) z++; else await new Promise(ok => setTimeout(ok, 700 * ++t)); } return false; }; // no answer: a slow file, or the phone has stopped the worker. Asking again wakes it.
    await Promise.all(Array.from({length: 10}, async () => { while (i < L.length && kotu < 11 && !dur) { const [y, b] = L[i++]; if (await al(y)) { D.inen += b; ciz(); } else kotu++; } }));
    if (dur || await gecis()) return; if (!kotu) await sor({is: "bitti"}); D = await sor({is: "durum"}); if (!D.tam) hata = `İndirme yarıda kaldı. Kalan ${mb(D.toplam - D.inen)}, internet gelince tamamlanır.`;
  } catch (e) { hata = "İndirme yarıda kaldı. İnterneti denetleyip yeniden dene."; }
  iniyor = false; ciz();
}
async function tazele() { // the visitor is back on the page, or internet is back; another tab may have changed the files
  if (!OLUR || iniyor) return; if (!basladi) { if (hata && navigator.onLine) baslat(); return; } if (!D) return;
  D = await sor({is: "durum"}).catch(() => D); ciz(); if (!D.tam && navigator.onLine && (hata || otomatik())) indir();
}
addEventListener("online", tazele); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") tazele(); });

// ---------- worker and versions ----------
const bekle = w => new Promise(ok => { const f = () => { if (w.state !== "installing") { w.removeEventListener("statechange", f); ok(); } }; w.addEventListener("statechange", f); f(); });
function gec() { // The page is about to reload. Its 3D frame goes first: while it keeps asking the old worker for files, that worker is never idle and Chromium leaves the new one waiting.
  if (!reg || !reg.waiting || yenile) return; yenile = true; document.querySelectorAll("iframe").forEach(f => f.remove()); let n = 0, zorla = true; try { zorla = sessionStorage.getItem("fs-zorla") !== "1"; } catch (e) { zorla = false; }
  const it = () => { if (!reg.waiting) return; reg.waiting.postMessage({is: "gec"}); if (++n === 6 && zorla) { try { sessionStorage.setItem("fs-zorla", "1"); if (iniyor) sessionStorage.setItem("fs-indir", "1"); } catch (e) {} location.reload(); return; } setTimeout(it, 1000); }; it(); // still waiting after 5 s: one reload, never a second one
}
let basladi = false, eskidi = false, dur = false;
if (OLUR) {
  let vardi = !!S.controller; S.addEventListener("controllerchange", () => { try { sessionStorage.removeItem("fs-zorla"); } catch (e) {} if (vardi) { if (iniyor) try { sessionStorage.setItem("fs-indir", "1"); } catch (e) {} location.reload(); } vardi = true; }); // every open tab moves to the new version, so that no page mixes two
  S.addEventListener("message", async e => { if (e.data && e.data.is === "dur") { dur = true; return; } if (!e.data || e.data.is !== "eski" || eskidi || !reg) return; eskidi = true; await reg.update().catch(() => {}); if (!iniyor) gecis(); });
}
async function baslat() {
  if (basladi || !OLUR) return; basladi = true; hata = ""; ciz(); const olmadi = m => { hata = m; basladi = false; ciz(); };
  try { reg = await S.register("sw.js", {updateViaCache: "none"}); } catch (e) { return olmadi(e.name === "SecurityError" ? "Tarayıcı sayfaları cihazda saklamaya izin vermiyor." : KOPUK); }
  const ilk = !reg.active && reg.installing; if (ilk) { await bekle(ilk); if (ilk.state === "redundant") return olmadi(KOPUK); }
  const yeni = w => bekle(w).then(() => { if (w.state === "installed" && S.controller && !yenile && !iniyor) cubuk(1); });
  if (reg.waiting && S.controller) { if (performance.now() < 5000) return gec(); cubuk(1); } // the page has just opened: nothing to lose, switch now
  if (reg.installing) yeni(reg.installing); reg.addEventListener("updatefound", () => yeni(reg.installing));
  D = await sor({is: "durum"}).catch(() => null); if (!D) return olmadi(KOPUK); let devam = false; try { devam = sessionStorage.getItem("fs-indir") === "1"; sessionStorage.removeItem("fs-indir"); } catch (e) {}
  ciz(); if (!D.tam && navigator.onLine && (devam || otomatik())) indir();
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); sor0 = e; ciz(); });
addEventListener("appinstalled", () => { sor0 = null; kuruldu = true; ciz(); baslat().then(() => { if (D && !D.tam) indir(); }); });
document.addEventListener("click", async e => {
  const t = e.target.closest("[data-ukur],[data-uindir],[data-usil],[data-uyeni],[data-ukapat]"); if (!t) return; const d = t.dataset;
  if ("ukur" in d && sor0) { const p = sor0; sor0 = null; p.prompt(); await p.userChoice; ciz(); }
  if ("uindir" in d) { silindi(false); D ? indir() : baslat(); }
  if ("usil" in d) { silindi(true); await sor({is: "sil"}); D = await sor({is: "durum"}); ciz(); }
  if ("uyeni" in d) gec(); if ("ukapat" in d) $("#uygbar").remove();
});
if (OLUR) { const git = () => S.controller || kurulu() ? baslat() : setTimeout(baslat, 4000); document.readyState === "complete" ? git() : addEventListener("load", git); } // a first visit is not slowed down
// in the installed app a drawing opens on the page itself: a new window may have no internet and no way back
document.addEventListener("click", e => { const a = e.target.closest('a[href^="img/kural/"]'); if (!a || !kurulu()) return; e.preventDefault(); const d = document.createElement("dialog"); d.id = "buyuksekil"; d.innerHTML = `<button aria-label="Kapat">×</button><div><img src="${a.getAttribute("href")}" alt=""></div>`; d.addEventListener("click", x => { if (x.target.tagName !== "IMG") d.close(); }); d.addEventListener("close", () => d.remove()); document.body.append(d); d.showModal(); });
window.UYG = {sayfa, get durum() { return {D, iniyor, hata, OLUR}; }};
}
