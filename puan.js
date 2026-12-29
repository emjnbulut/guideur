'use strict';
// Points calculator for the manual dynamic events: D 9.1.1, D 9.4.1, D 9.4.2, Table 1 and Table 9 of FS Rules 2027.
{
const sd = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ","), oku = t => { const m = String(t).trim().replace(",", "."); return /^(?:\d+\.?\d*|\.\d+)$/.test(m) && Number.isFinite(+m) && +m > 0 ? +m : null; };
// id, name, P_max, T_max / T_min, P_min / P_max, example best and own time, cone penalty (s), step for the hint, decimals, what is measured
const E = [["skidpad", "Skidpad", 50, 1.35, .05, 4.9, 5.3, .2, .1, 2, "Sağ ve sol turun ortalaması (D 4.2.2)"], ["hizlanma", "Hızlanma", 50, 1.7, .05, 3.4, 4.1, 2, .1, 2, "75 m düz, duran araçtan (D 5.1.1)"], ["autocross", "Autocross", 100, 1.4, .1, 70, 77, 2, 1, 1, "Tek tur (D 6.2.1)"], ["dayaniklilik", "Dayanıklılık", 250, 1.5, .1, 1350, 1500, 2, 10, 0, "Yaklaşık 22 km (D 7.1.3)"]].map(([id, ad, P, k, m, en, biz, duba, adim, d, ne]) => ({id, ad, P, k, m, en, biz, duba, adim, d, ne}));
const puan = (e, en, t) => { const T = Math.min(t, en * e.k); return T <= en ? e.P : (e.P - e.m * e.P) * ((en * e.k - T) / (en * e.k - en)) ** 2 + e.m * e.P; };
const verim = (en, ben) => ben <= en ? 75 : 75 * ((2 * en - Math.min(ben, 2 * en)) / en) ** 2;
const ILK = () => ({...Object.fromEntries(E.map(e => [e.id, {en: e.en, biz: e.biz, duba: 0}])), verim: {enT: 1400, enE: 4, bizE: 4.4}});
let D = ILK(); try { const x = JSON.parse(localStorage.getItem("fs-puan")); if (x) for (const k in D) for (const j in D[k]) if (typeof (x[k] || {})[j] === "number" && isFinite(x[k][j]) && (j === "duba" ? x[k][j] >= 0 : x[k][j] > 0)) D[k][j] = x[k][j]; } catch (e) {}
const sakla = () => { try { localStorage.setItem("fs-puan", JSON.stringify(D)); } catch (e) {} };
const sure = e => D[e.id].biz + D[e.id].duba * e.duba, P = e => puan(e, D[e.id].en, sure(e)), V = (E0 = D.verim.bizE, T0 = D.dayaniklilik.biz) => verim(D.verim.enT ** 2 * D.verim.enE, T0 ** 2 * E0);

// curve: x from the best time to T_max, y from 0 to P_max; the dot can be dragged
const W = 260, H = 92, X0 = 8, X1 = 252, Y0 = 10, Y1 = 74, egri = f => Array.from({length: 41}, (_, i) => `${i ? "L" : "M"}${(X0 + (X1 - X0) * i / 40).toFixed(1)} ${(Y1 - (Y1 - Y0) * f(i / 40)).toFixed(1)}`).join("");
const cizim = (id, f, sol, sag, ad) => `<svg class="pe" viewBox="0 0 ${W} ${H}" data-e="${id}" role="img" aria-label="${ad}"><path class="tb0" d="M${X0} ${Y1}H${X1}"/><path class="eg" d="${egri(f)}"/><line class="dk" y1="${Y0}" y2="${Y1}"/><circle r="6"/><text x="${X0}" y="${H - 3}">${sol}</text><text x="${X1}" y="${H - 3}" text-anchor="end">${sag}</text></svg>`;
const girdi = (x, d) => +sd(x, d).replace(",", ".") === x ? sd(x, d) : x.toLocaleString("tr", {useGrouping:false, maximumSignificantDigits:17});
const sayi = (id, alan, ad, birim, d) => `<label><span>${ad}</span><span class="gr"><input type="text" inputmode="decimal" data-p="${id}.${alan}" aria-describedby="hata-${id}-${alan}" value="${girdi(D[id][alan], d)}" autocomplete="off"><em>${birim}</em></span><span class="phata" role="alert" id="hata-${id}-${alan}"></span></label>`;
const satir = e => `<section class="pn" data-s="${e.id}"><div class="pa"><h3>${e.ad}</h3><p>${window.KR.bag(e.ne)}</p></div><div class="pg">${sayi(e.id, "en", "En hızlı araç", "s", e.d)}${sayi(e.id, "biz", "Senin süren", "s", e.d)}<label><span>Devrilen duba</span><span class="gr"><button data-duba="${e.id}" data-n="-1" aria-label="Bir duba eksilt">−</button><output data-d="${e.id}">${D[e.id].duba}</output><button data-duba="${e.id}" data-n="1" aria-label="Bir duba ekle">+</button></span></label></div><div class="pc"></div><div class="ps"><b data-o="${e.id}"></b><span>/ ${e.P}</span><p data-h="${e.id}"></p></div></section>`;
const PUAN = window.PUAN = {E, puan, verim};
PUAN.sayfa = () => { setTimeout(guncelle); return `<div class="puan"><div class="ptop"><div><b data-top></b><span>/ 525 puan</span></div><p>Sürücülü dinamik etapların toplamı. Kutulardaki sayılar örnektir; yarıştığın etkinliğin sürelerini yaz ya da eğrideki noktayı sürükle.</p><button data-psifir>Örneğe dön</button></div>
${E.map(satir).join("")}
<section class="pn" data-s="verim"><div class="pa"><h3>Verimlilik</h3><p>${window.KR.bag("Süre² × enerji, Dayanıklılık içinde (D 9.4.2)")}</p></div><div class="pg">${sayi("verim", "enT", "En verimlinin süresi", "s", 0)}${sayi("verim", "enE", "Harcadığı enerji", "kWh", 2)}${sayi("verim", "bizE", "Senin enerjin", "kWh", 2)}</div><div class="pc"></div><div class="ps"><b data-o="verim"></b><span>/ 75</span><p data-h="verim"></p></div></section>
<section class="pkaz"><h3>Nereye çalışmak daha çok puan getirir?</h3><p>Her etapta süreni (Verimlilikte enerjini) %1 azaltırsan kazanacağın puan:</p><div class="pb"></div></section></div>`; };
PUAN.yardim = `<ul><li>Zamanlı etaplarda puan <b>(P_max − P_min) · ((T_max − T) / (T_max − T_min))² + P_min</b> ile bulunur (D 9.1.1). T_min en hızlı aracın süresidir; T_max bunun Skidpad'de 1,35, Hızlanmada 1,7, Autocross'ta 1,4, Dayanıklılıkta 1,5 katıdır (Tablo 9).</li><li>Eğri başta diktir: en hızlı araca yakınken kazanılan her saniye, gerideyken kazanılandan değerlidir. T_max'tan yavaş olan ama etabı bitiren araç en düşük puanı alır.</li><li>Devrilen duba Skidpad'de 0,2 s, öteki etaplarda 2 s ekler. Verimlilikte ceza eklenmemiş süre kullanılır. İçten yanmalı araçlarda enerji yerine yakıt kütlesi yazılır.</li><li>Sürücüsüz Skidpad ve Hızlanma'nın 75'er puanı süreye değil sıralamaya göre verilir (D 9.2.2); statik etapları jüri puanlar. İkisi de bu hesapta yok.</li></ul>`;
// picture of the tool on the "Dene" cards: the Autocross curve
PUAN.resim = () => `<svg class="presim" viewBox="0 0 960 600" aria-hidden="true"><path class="tb0" d="M130 470H850"/><path class="eg" d="${Array.from({length: 61}, (_, i) => `${i ? "L" : "M"}${(130 + 12 * i).toFixed(1)} ${(470 - 350 * (.9 * (1 - i / 60) ** 2 + .1)).toFixed(1)}`).join("")}"/><path class="dk" d="M274 470V${(470 - 350 * (.9 * .64 + .1)).toFixed(1)}"/><circle cx="274" cy="${(470 - 350 * (.9 * .64 + .1)).toFixed(1)}" r="15"/><text x="310" y="${(470 - 350 * (.9 * .64 + .1) + 4).toFixed(1)}">67,6 puan</text><text class="kc" x="130" y="520">en hızlı süre</text><text class="kc" x="850" y="520" text-anchor="end">1,4 katı</text></svg>`;

function guncelle(kaynak) {
  const k = document.querySelector(".puan"); if (!k) return; let top = 0; const K = [];
  const hatali = id => k.querySelector(`[data-s=${id}] [aria-invalid=true]`);
  const temizle = (id, mesaj) => {
    const s = k.querySelector(`[data-s=${id}]`);
    s.querySelector(".pc").replaceChildren();
    s.querySelector("[data-o]").textContent = "—";
    s.querySelector("[data-h]").textContent = mesaj;
  };
  for (const e of E) {
    k.querySelector(`[data-d=${e.id}]`).textContent = D[e.id].duba;
    if (hatali(e.id)) { temizle(e.id, "Süreyi düzeltin."); continue; }
    const d = D[e.id], t = sure(e), p = P(e), s = k.querySelector(`[data-s=${e.id}]`), v = Math.max(0, Math.min(1, (t - d.en) / (d.en * (e.k - 1)))); top += p;
    const c = s.querySelector(".pc"); if (!c.firstChild || c.dataset.en !== String(d.en)) { c.dataset.en = d.en; c.innerHTML = cizim(e.id, u => puan(e, 1, 1 + u * (e.k - 1)) / e.P, sd(d.en, e.d) + " s", sd(d.en * e.k, e.d) + " s", `${e.ad}: süreye göre puan eğrisi`); }
    nokta(c, v, p / e.P); s.querySelector(`[data-o]`).textContent = sd(p, 1);
    const f = puan(e, d.en, t - e.adim) - p; s.querySelector(`[data-h]`).textContent = t <= d.en ? "En hızlı süre sende: tam puan." : t >= d.en * e.k ? `${sd(d.en * e.k, e.d)} s ve üstünde yalnızca en düşük puan alınır.` : `${sd(e.adim, e.adim < 1 ? 1 : 0)} s daha hızlı olsan +${sd(f, 1)} puan`; K.push([e.ad, puan(e, d.en, t * .99) - p]); }
  if (k.querySelector('[data-p="dayaniklilik.biz"][aria-invalid=true]')) temizle("verim", "Dayanıklılık sürenizi düzeltin.");
  else if (hatali("verim")) temizle("verim", "İşaretli alanları düzeltin.");
  else { const q = D.verim, en = q.enT ** 2 * q.enE, b = D.dayaniklilik.biz ** 2 * q.bizE, p = V(), s = k.querySelector("[data-s=verim]"), c = s.querySelector(".pc"); top += p; if (!c.firstChild) c.innerHTML = cizim("verim", u => (1 - u) ** 2, "en verimli", "2 katı", "Verimlilik: çarpıma göre puan eğrisi"); nokta(c, Math.max(0, Math.min(1, b / en - 1)), p / 75); s.querySelector("[data-o]").textContent = sd(p, 1); s.querySelector("[data-h]").textContent = b <= en ? "En verimli araç sensin: tam puan." : b >= 2 * en ? "Çarpımın en verimli aracınkinin iki katından büyük: puan yok." : `0,1 kWh daha az harcasan +${sd(V(Math.max(.01, q.bizE - .1)) - p, 1)} puan`; K.push(["Verimlilik", V(q.bizE * .99) - p]); }
  if (K.length !== E.length + 1) {
    k.querySelector("[data-top]").textContent = "—";
    k.querySelector(".pb").textContent = "Karşılaştırma için işaretli alanları düzeltin.";
    return;
  }
  k.querySelector("[data-top]").textContent = sd(top, 1); K.sort((a, b) => b[1] - a[1]); const mx = Math.max(.01, K[0][1]); k.querySelector(".pb").innerHTML = K.map(([a, x]) => `<div class="cs"><span>${a}</span><i><u style="width:${(100 * Math.max(0, x) / mx).toFixed(1)}%"></u></i><em>+${sd(Math.max(0, x), 2)}</em></div>`).join("");
  if (kaynak) sakla();
}
function nokta(c, x, y) { const X = X0 + (X1 - X0) * x, Y = Y1 - (Y1 - Y0) * y, o = c.querySelector("circle"), l = c.querySelector(".dk"); o.setAttribute("cx", X); o.setAttribute("cy", Y); l.setAttribute("x1", X); l.setAttribute("x2", X); l.setAttribute("y1", Y); }
function dogrula(i) {
  const x = oku(i.value);
  i.setAttribute("aria-invalid", x == null);
  document.getElementById(i.getAttribute("aria-describedby")).textContent = x != null ? "" :
    !i.value.trim() ? "Bu alanı doldurun." : "Sıfırdan büyük bir sayı girin.";
  return x;
}
const kutu = (id, alan, d) => {
  const i = document.querySelector(`[data-p="${id}.${alan}"]`);
  if (i) { i.value = girdi(D[id][alan], d); dogrula(i); }
};
document.addEventListener("input", e => {
  const p = e.target.dataset?.p; if (!p) return;
  const [i, a] = p.split("."), x = dogrula(e.target);
  if (x != null) D[i][a] = x;
  guncelle(1);
});
document.addEventListener("click", e => { const b = e.target.closest("[data-duba],[data-psifir]"); if (!b) return; if (b.dataset.duba) D[b.dataset.duba].duba = Math.max(0, Math.min(20, D[b.dataset.duba].duba + +b.dataset.n)); else { D = ILK(); E.forEach(e => { kutu(e.id, "en", e.d); kutu(e.id, "biz", e.d); }); kutu("verim", "enT", 0); kutu("verim", "enE", 2); kutu("verim", "bizE", 2); } guncelle(1); });
let tut = null; const surukle = e => { const s = tut, r = s.getBoundingClientRect(), u = Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * W - X0) / (X1 - X0))), i = s.dataset.e; if (i === "verim") { const q = D.verim; q.bizE = Math.round(q.enT ** 2 * q.enE * (1 + u) / D.dayaniklilik.biz ** 2 * 100) / 100 || .01; kutu("verim", "bizE", 2); } else { const z = E.find(x => x.id === i), d = D[i]; d.biz = Math.max(.01, Math.round((d.en * (1 + u * (z.k - 1)) - d.duba * z.duba) * 10 ** z.d) / 10 ** z.d); kutu(i, "biz", z.d); } guncelle(1); };
document.addEventListener("pointerdown", e => { const s = e.target.closest && e.target.closest(".pe"); if (!s) return; tut = s; try { s.setPointerCapture(e.pointerId); } catch (x) {} surukle(e); });
document.addEventListener("pointermove", e => { if (tut) surukle(e); }); for (const n of ["pointerup", "pointercancel"]) document.addEventListener(n, () => { tut = null; });
}
