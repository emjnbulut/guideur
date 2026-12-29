'use strict';
// Rule pages: common guide, departments, single rules, search, changes, abbreviations.
{
const V = window.KURAL, esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = r => "r-" + r.replace(/[ .]/g, "-");
const DEPB = {}; // section -> department id
V.dep.forEach(d => d.b.forEach(s => DEPB[s] = d.id));
const depOf = id => V.dep.find(d => d.id === id);
const sekilYer = {}, tabloYer = {}, SLUG = {};
for (const r in V.kural) { SLUG[slug(r)] = r; for (const x of V.kural[r][1]) { if (x[0] === "F") sekilYer[x[1]] = r; if (x[0] === "T") tabloYer[x[1]] = r; } }
for (const s in V.alt) SLUG[slug(s)] = s;
for (const c in V.bolum) SLUG[slug(c)] = c;
const altOf = ref => V.alt[ref] ? ref : ref.replace(/\.\d+$/, "");
const sadece = t => t.replace(/\[(yalnızca|YALNIZCA) [^\]]+\]\s*/gi, "");
const ad = ref => V.kural[ref] ? V.alt[altOf(ref)].t : V.alt[ref] ? V.alt[ref].t : V.bolum[ref];
function refDep(ref) {
  if (V.bolum[ref] && !V.alt[ref]) { const s = Object.keys(V.alt).find(x => x.startsWith(ref + ".")); return s && DEPB[s]; }
  return DEPB[altOf(ref)];
}
const REF = /(^|[^A-Za-z0-9_ÇĞİÖŞÜçğıöşü.])(CV|EV|IN|A|T|S|D) (\d+(?:\.\d+){0,2})(?!\d|,\d| ?mm| ?kN)/g;
const ref2a = (m, p, h, n) => { const r = h + " " + n; return (V.kural[r] || V.alt[r] || V.bolum[r]) ? `${p}<a class="kural" href="#${slug(r)}" title="${esc(sadece(ad(r)))}">${r}</a>` : m; };
const YL = /\[(?:YALNIZCA|Yalnızca) ([^\]]+)\]/g;
const YLT = {EV:"elektrikli araçlar", CV:"içten yanmalı araçlar", DC:"Sürücüsüz Kupası", HY:"içten yanmalı hibrit araçlar"};
const tag = t => t.replace(YL, (m, x) => `<span class="yl"${YLT[x] ? ` title="Yalnızca ${YLT[x]}"` : ""}>Yalnızca ${x}</span>`);
const alt = t => t.replace(/(^|[^A-Za-z_])(T|P|S|R|N|U|EF)_([A-Za-z0-9]+(?:,[A-Za-z0-9]+)?)/g, "$1$2<sub>$3</sub>");
const DCY = '<abbr class="k" tabindex="0" data-k="a:DC (yarışma)">DC</abbr>';
const bag = t => t.replace(/(\d) (?=(?:mm|cm|km|kg|kN|kW|kJ|MJ|mL|Hz|kHz|ms|dk|dB|bar|kPa|MPa|GPa|N|V|A|g|m|s|J|kΩ|MΩ|Ω)(?![A-Za-zçğıöşü]))/g, "$1\u00a0").replace(REF, ref2a)
  .replace(/Tablo (\d)(?!\d)/g, (m, n) => tabloYer["T" + n] ? `<a class="kural" href="#${slug(tabloYer["T" + n])}">${m}</a>` : m)
  .replace(/Şekil (\d+)/g, (m, n) => sekilYer[n] ? `<a class="kural" href="#${slug(sekilYer[n])}">${m}</a>` : m);
// rule text: escape -> tags -> "DC" as the cup in chapters A, S, D -> subscripts -> links
function isle(t, sec) {
  t = tag(esc(t));
  if (/^[ASD] /.test(sec || "")) t = t.replace(/(^|[^A-Za-z0-9])DC(?![A-Za-z0-9\/])/g, "$1" + DCY);
  return bag(alt(t));
}
// authored html: only text outside tags and links is touched
function html(h) {
  let a = 0;
  return h.replace(/\{\{([TUF])(\d+)\}\}/g, (m, k, n) => k === "F" ? `\u0001F${n}\u0001` : `\u0001${k}${n}\u0001`)
    .split(/(<[^>]+>)/).map(x => {
      if (x[0] === "<") { if (/^<a[ >]/.test(x)) a++; if (/^<\/a/.test(x)) a--; return x; }
      if (a) return x;
      return bag(x.replace(/Driverless Cup, DC\b/, "Driverless Cup, " + DCY).replace(/([A-Za-z])_([A-Za-zçğıöşü]+)/g, "$1<sub>$2</sub>").replace(/\^\(([^)]+)\)/g, "<sup>$1</sup>"));
    }).join("").replace(/\u0001([TUF]\d+)\u0001/g, (m, k) => k[0] === "F" ? sekil(k.slice(1)) : tablo(k));
}
function tablo(k) {
  const t = V.tablo[k], n = t.bas.length, h = x => bag(alt(tag(esc(x))));
  return `<figure class="tb"><figcaption>${alt(esc(t.ad))}</figcaption><div class="tw"><table${n < 3 ? ' class="dar"' : ""}><thead><tr>${t.bas.map(b => `<th>${alt(esc(b)).replace(/^DC(?= |$)/, DCY)}</th>`).join("")}</tr></thead><tbody>${t.sat.map(r =>
    r.length === 1 ? `<tr class="ara"><th colspan="${n}">${esc(r[0].replace("*", ""))}</th></tr>` : `<tr${r[0] === "Toplam" ? ' class="top"' : ""}>${r.map(c => `<td>${h(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${t.alt ? `<p class="note">${esc(t.alt)}</p>` : ""}</figure>`;
}
function sekil(n) {
  const [c, k] = V.sekil[n], f = String(n).padStart(2, "0");
  return `<figure class="sk"><a href="img/kural/f${f}.png" target="_blank" rel="noopener"><img src="img/kural/f${f}.png" alt="${esc(c)}" loading="lazy"></a><figcaption><b>Şekil ${n}.</b> ${bag(esc(c))} <span class="note">${esc(k)}</span></figcaption></figure>`;
}
function govde(L, sec) {
  let o = "", d = 0;
  const git = n => { while (d < n) { o += "<ul>"; d++; } while (d > n) { o += "</ul>"; d--; } };
  for (const [k, t] of L) {
    if (k[0] === "-") { git(k.length > d + 1 ? d + 1 : k.length); o += `<li${/^\((?:[a-z]|[ivx]+)\) /.test(t) ? ' class="sz"' : ""}>${isle(t, sec)}</li>`; continue; }
    git(0);
    o += k === "T" ? tablo(t) : k === "F" ? sekil(t) : k === "M" ? `<div class="frm">${isle(t, sec)}</div>` : `<p>${isle(t, sec)}</p>`;
  }
  git(0); return o;
}
const pdf = p => `${V.pdf}#page=${p}`;
function orijinal(r) {
  const L = window.KURAL_EN?.[r], p = V.kural[r][0];
  const kaynak = `<a href="${pdf(p)}" target="_blank" rel="noopener">FS Rules ${V.surum} · s. ${p}</a>`;
  const hucre = v => bag(alt(esc(v)));
  if (!L) return `<p class="note">İngilizce metin bulunamadı. ${kaynak}</p>`;
  const metin = L[0][0] === "row"
    ? `<div class="tw"><table>${L.map(([,row],i) => `<tr>${row.map((v,j) => i && j ? `<td>${esc(v)}</td>` : `<th>${esc(v)}</th>`).join("")}</tr>`).join("")}</table></div>`
    : L.map(([k,t,ad,sayfa]) => {
      if (k === "T") { const [H, ...S] = window.KURAL_EN_TABLO[t], n = H.length; return `<figure class="tb"><figcaption><a href="${pdf(sayfa || p)}" target="_blank" rel="noopener">${ad ? "Table " + t.slice(1) + " · " + alt(esc(ad)) : "Table"} (PDF)</a></figcaption><div class="tw"><table${n < 3 ? ' class="dar"' : ""}><thead><tr>${H.map(v => `<th>${hucre(v)}</th>`).join("")}</tr></thead><tbody>${S.map(r => r.length === 1 ? `<tr class="ara"><th colspan="${n}">${hucre(r[0])}</th></tr>` : `<tr>${r.map(v => `<td>${hucre(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></figure>`; }
      if (k === "F") return `<figure class="sk"><img loading="lazy" src="img/kural/f${t.slice(1).padStart(2,"0")}.png" alt=""><figcaption>Figure ${t.slice(1)}. ${bag(esc(ad))}</figcaption></figure>`;
      return `<p>${k.startsWith("-") ? "• " : ""}${bag(alt(esc(t)))}</p>`;
    }).join("");
  return `<details class="orijinal"><summary>İngilizce orijinal</summary><div lang="en">${metin}</div>${kaynak}</details>`;
}
const kuralH = r => `<div class="kr" id="${slug(r)}"><div class="kno"><a href="#${slug(r)}">${r}</a><a class="pdf" href="${pdf(V.kural[r][0])}" target="_blank" rel="noopener" title="Resmî İngilizce metin, PDF sayfa ${V.kural[r][0]}">s. ${V.kural[r][0]}</a></div><div class="kt">${govde(V.kural[r][1], r)}${orijinal(r)}</div></div>`;
const NOT = `<p class="uyari">Formula Student Rules 2027 v1.1 kitabının <b>resmî olmayan</b> Türkçe çevirisi. Bağlayıcı olan <a href="${V.pdf}" target="_blank" rel="noopener">İngilizce kitaptır</a>; kural numarasının altındaki sayfa bağlantısı o sayfayı açar.</p>`;
const araDugme = t => `<button class="arabtn" data-ara><svg aria-hidden="true"><use href="#i-ara"/></svg><span>${t}</span></button>`;

const KR = {html, esc, araDugme};
// ---------- shared page pieces ----------
// picture of the home page car; app.js swaps _a (light) and _k (dark)
KR.tema = () => "a";
KR.gor = (ad, cls = "") => `<img class="${cls}" data-r="${ad}" src="3d/dep/${ad}_${KR.tema()}.webp" alt="" width="900" height="600">`;
// the ridge of Uludag (own drawing): plain, climb, summit, far side
KR.SIRT = ["M0 112C40 111 74 110 104 106 138 101 150 92 176 88 196 85 204 90 222 82 246 71 254 56 274 47 286 42 294 45 304 36 314 27 322 15 334 12", "M334 12C343 14 347 25 356 31 366 37 373 30 382 36 394 44 398 57 412 63 428 70 438 62 452 70 470 80 480 92 502 97 532 104 566 109 600 110"];
KR.sirt = () => `<svg class="sirt" viewBox="0 0 600 114" aria-hidden="true"><path class="hat" d="${KR.SIRT[1]}"/><path class="tir" pathLength="1" d="${KR.SIRT[0]}"/><circle cx="334" cy="12" r="3"/></svg>`;
KR.bant = ({ust = "", ince, h1, alt = "", menu = "", gor = "", ek = ""}) => `<header class="bant${gor ? " gorlu" : ""}${ince ? " ince" : ""}"><div class="ic"><div class="bm">${ust ? `<p class="yol">${ust}</p>` : ""}<h1>${h1}</h1>${alt ? `<p class="ozet">${alt}</p>` : ""}${ek}</div>${gor ? `<div class="bg">${KR.gor(gor)}</div>` : ""}</div>${menu ? `<nav class="sekme ic" aria-label="Bu bölümün sayfaları">${menu.map(([r, a, on]) => `<a href="#${r}"${on ? ' class="on" aria-current="page"' : ""}>${a}</a>`).join("")}</nav>` : ""}${KR.sirt()}</header>`;
KR.toc = (ic, ad = "Bu bölümde") => `<details class="toc" open data-ad="${ad}"><summary>${ad}</summary><div role="navigation" aria-label="${ad}">${ic}</div></details>`;
// ---------- long texts: a short lead, then headings that open ----------
// the first sentence of a section stays visible under its closed heading; rule numbers are left out of it
const ozet = (g, el) => { if (el) return el; const p = g.replace(/<div class="hb">[\s\S]*?<\/div><\/div>/g, "").match(/<(p|li)>([\s\S]*?)<\/\1>/); if (!p) return ""; const t = p[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").replace(/ ?\((?:(?:CV|EV|IN|A|T|S|D)[ \u00a0][\d.]+(?:, )?)+\)/g, "").replace(/([A-Za-z])_([A-Za-zçğıöşü]+)/g, "$1 $2").trim(), c = t.match(/^.*?(?:[.?!]|.{40}:)(?=\s+[“"A-ZÇĞİÖŞÜ0-9]|$)/); return (c ? c[0] : t).replace(/:$/, "."); };
KR.ozet = ozet;
KR.hep = () => { try { return localStorage.getItem("fs-acik") === "1"; } catch (e) { return false; } }; // the reader's choice "open everything" holds for all text pages
KR.bolum = (id, ad, oz, ic, acik, h = 3, cls = "") => `<details class="bol ${cls}" id="${id}"${acik ? " open" : ""}><summary><h${h}>${ad}</h${h}>${oz ? `<span>${oz}</span>` : ""}</summary><div class="bic">${ic}</div></details>`;
KR.hepsi = `<p class="hep"><button data-hep>Hepsini aç</button></p>`;
const ikiye = g => { const m = g.match(/^\s*<p>([\s\S]*?)<\/p>/); if (!m || sadece(m[1]).split(/\s+/).length < 45) return g; const C = m[1].split(/(?<=[a-zçğıöşü)]\.)\s+(?=[<A-ZÇĞİÖŞÜ])/); let k = 1; while (k < C.length - 1 && sadece(C.slice(0, k).join(" ")).split(/\s+/).length < 14) k++; return C.length < 2 ? g : `<p>${C.slice(0, k).join(" ")}</p><p>${C.slice(k).join(" ")}</p>` + g.slice(m[0].length); };
KR.katla = (h, on = "b", acik = 1) => { const [g0, ...P] = h.split("<h3"), g = ikiye(g0); return g + (P.length > 1 ? KR.hepsi : "") + P.map((p, i) => { const j = p.indexOf("</h3>"), k = p.indexOf(">"), ic = p.slice(j + 5); return KR.bolum(`${on}-${i + 1}`, p.slice(k + 1, j), ozet(ic, (p.slice(0, k).match(/data-oz="([^"]*)"/) || [])[1]), ic, i < acik || KR.hep()); }).join(""); };
const hepYaz = () => { const b = document.querySelector("[data-hep]"); if (b) b.textContent = [...document.querySelectorAll("#main .bol")].every(d => d.open) ? "Hepsini kapat" : "Hepsini aç"; };
// opens every closed section around an element
KR.ac = e => { for (let d = e; d; d = d.parentElement) if (d.tagName === "DETAILS" && !d.classList.contains("toc")) d.open = true; };
document.addEventListener("toggle", e => { const d = e.target; if (!d.classList || !d.classList.contains("bol")) return; if (d.open && window.IPUCU && !d.dataset.ip) { d.dataset.ip = 1; IPUCU.isaretle(d.querySelector(".bic")); } hepYaz(); }, true);
addEventListener("beforeprint", () => document.querySelectorAll("#main .bol").forEach(d => { d.open = true; }));

KR.konular = [["Araç nasıl çalışıyor?", ["yapi", "sasi", "tasit", "fren", "aero", "enerji", "kontrol", "sdc", "tsal", "etkilesim"]], ["Yarışma", ["yarisma", "muayene", "juri", "saha", "sayilar"]]];
const KSIRA = KR.konular.flatMap(g => g[1]), KON = Object.fromEntries(window.ORTAK.map(o => [o[0], o]));
const KGOR = {yapi: "yonetim", sasi: "sasi", tasit: "dinamik", fren: "fren", aero: "aero", enerji: "powertrain", kontrol: "yazilim", etkilesim: "ortak", sdc: "elektrik", tsal: "batarya", yarisma: "saha", muayene: "ortak", juri: "yonetim", saha: "saha", sayilar: "ortak"};
// parts shown under a text: [car, details...]; the pictures open the part in the 3D viewer
const KPAR = {yapi: ["ur07e", "kabuk", "kafes", "susp", "batarya", "tmotor", "vcu"], sasi: ["cat18x", "panel", "burun", "cember", "koltuk"], tasit: ["cat18x", "teker", "susp", "amortisor", "kremayer"], fren: ["cat18x", "fren", "pedal"], aero: ["cat18x", "onkanat", "taban", "arkakanat"], enerji: ["cat18x", "batarya", "role", "inverter", "tmotor"], kontrol: ["cat18x", "pedal", "vcu", "direksiyon"], sdc: ["cat18x", "kesici", "role", "tsal"], tsal: ["cat18x", "tsal", "role", "batarya"]};
const DPAR = {sasi: ["cat18x", "panel", "burun", "cember", "koltuk"], dinamik: ["cat18x", "teker", "susp", "amortisor", "direksiyon", "kremayer"], fren: ["cat18x", "fren", "pedal"], aero: ["cat18x", "onkanat", "taban", "arkakanat"], powertrain: ["cat18x", "tmotor", "inverter", "sogutma"], elektrik: ["cat18x", "vcu", "lvaku", "kesici", "tsal"], yazilim: ["cat18x", "vcu", "pedal", "direksiyon"], batarya: ["cat18x", "batarya", "bolme", "role"], otonom: ["aquila", "lidar", "kamera"], icten: ["ur04", "icten", "vites", "emme", "egzoz", "depo", "tahrik"]};
KR.konuListe = () => `<div class="konular">${KR.konular.map(([g, L]) => `<div><h3>${g}</h3><ul>${L.map(i => `<li><a href="#ortak-${i}">${esc(KON[i][2])}</a></li>`).join("")}</ul></div>`).join("")}</div>`;
KR.ortak = () => KR.bant({h1: "Temel bilgiler", alt: "Hangi departmanda olursa olsun her üyenin bilmesi beklenen on beş konu.", gor: "yonetim"}) + `<div class="ic dolgu">${KR.konuListe()}
<p class="note">Kural numarasına tıklayınca kuralın Türkçesi yandan açılır, noktalı altı çizili kelimelerin üzerine gelince açıklaması görünür. Kitap çoğu kuralın gerekçesini yazmaz; “neden” açıklamaları ve örnek hesaplar bu sitenindir.</p></div>`;
KR.konu = id => {
  const [, m, t, h] = KON[id], n = KSIRA.indexOf(id), k = (i, y) => i ? `<a class="${y}" href="#ortak-${i}"><small>${y === "geri" ? "Önceki" : "Sonraki"}</small><b>${esc(KON[i][2])}</b></a>` : "<span></span>";
  return KR.bant({ust: '<a href="#ortak">Temel bilgiler</a>', h1: esc(t), gor: KGOR[id]}) + `<div class="okuma ic">${KR.toc(KR.konular.map(([g, L]) => `<b>${g}</b>${L.map(i => `<a href="#ortak-${i}"${i === id ? ' class="on" aria-current="page"' : ""}>${esc(KON[i][1])}</a>`).join("")}`).join(""), "Konular")}
<article class="metin katli"><section class="alt">${KR.katla(html(h))}${KR.parcalar ? KR.parcalar(KPAR[id]) : ""}</section><nav class="gec" aria-label="Konular arasında">${k(KSIRA[n - 1], "geri")}${k(KSIRA[n + 1], "ileri")}</nav></article></div>`;
};

const say = d => d.b.reduce((n, s) => n + V.alt[s].r.length, 0);
KR.say = id => say(depOf(id));
KR.kat = d => `<a href="#d-${d.id}">${KR.gor(d.id)}<b>${esc(d.ad)}</b><span>${esc(window.DEPARTMAN[d.id].k)}</span><small>${say(d)} kural</small></a>`;
KR.departmanlar = () => KR.bant({h1: "Departmanlar", alt: `Kural kitabının ${Object.keys(V.kural).length} kuralı Türkçe olarak ${V.dep.length} bölüme ayrıldı. Her bölümde önce sistemin nasıl çalıştığı, sonra kuralları var.`, ek: araDugme("Kurallarda ara: TSAL, T 11.8.9, yerden yükseklik")}) + `<div class="ic dolgu">
<div class="katalog">${V.dep.map(KR.kat).join("")}</div>
<div class="ikili"><a href="#degisenler"><b>2027'de değişenler</b><span>Kitabın değişiklik günlüğündeki ${V.gunluk.length} kayıt</span></a><a href="#kisaltmalar"><b>Kısaltmalar</b><span>Kitaptaki ${V.kisaltma.length} kısaltmanın açılımı ve anlamı</span></a></div>
${NOT}</div>`;
const bolumler = d => { const m = new Map(); d.b.forEach(s => { const c = s.replace(/\.\d+$/, ""); m.has(c) || m.set(c, []); m.get(c).push(s); }); return [...m]; };
const secim = id => (window.SECIMLER || []).find(s => s[2].includes(id));
const depBant = (id, k) => { const d = depOf(id), s = secim(id); return KR.bant({ust: '<a href="#departmanlar">Departmanlar</a>', h1: esc(d.ad), alt: esc(window.DEPARTMAN[id].k), gor: id, menu: [["d-" + id, "Nasıl çalışır?", !k], [`d-${id}-kurallar`, `Kurallar <small>${say(d)}</small>`, k]].concat(s ? [["secim-" + s[0], "Takımlar ne seçti?"]] : [])}); };

KR.dep = id => {
  const d = depOf(id);
  return depBant(id) + `<div class="okuma ic">${KR.toc(`<b>Departmanlar</b>${V.dep.map(x => `<a href="#d-${x.id}"${x.id === id ? ' class="on" aria-current="page"' : ""}>${esc(x.ad)}</a>`).join("")}`, "Departmanlar")}<article class="metin katli">
<div class="alt">${KR.katla(html(window.DEPARTMAN[id].h))}${KR.parcalar ? KR.parcalar(DPAR[id]) : ""}</div>
<p><a class="dugme" href="#d-${id}-kurallar">${say(d)} kuralın Türkçesini oku</a></p>
${d.ilgili.length ? KR.bolum("b-ilgili", "Başka bölümlerdeki ilgili kurallar", `${d.ilgili.length} başlık`, `<ul class="ilgili">${d.ilgili.map(r => `<li><a href="#${slug(r)}">${r} ${esc(sadece(ad(r)))}</a> <span class="note">${esc(depOf(refDep(r)).ad)}</span></li>`).join("")}</ul>`, 0) : ""}</article></div>`;
};
KR.depKural = id => {
  const B = bolumler(depOf(id));
  return depBant(id, true) + `<div class="okuma ic">${KR.toc(B.map(([c, L]) => `<div class="tg"><a href="#${slug(c)}">${c} ${esc(sadece(V.bolum[c]))}</a><div>${L.map(s => `<a class="alt2" href="#${slug(s)}">${s} ${esc(sadece(V.alt[s].t))}</a>`).join("")}</div></div>`).join(""))}<article class="metin katli">${NOT}${KR.hepsi}
${B.map(([c, L]) => `<section class="blm"><h2 id="${slug(c)}">${c} ${tag(esc(V.bolum[c]))}</h2>${L.map(s => KR.bolum(slug(s), `<i>${s}</i> ${tag(esc(V.alt[s].t))}`, `${V.alt[s].r.length} kural`, V.alt[s].r.map(kuralH).join(""), 0, 3, "kur")).join("")}</section>`).join("")}</article></div>`;
};
// ---------- drawer: a rule opens beside the text instead of leaving the page ----------
let CK = [];
const cek = () => document.getElementById("cekmece");
KR.cekKapat = () => { const c = cek(); if (c && !c.hidden) { c.hidden = true; CK = []; } };
KR.cekAc = (r, geri) => {
  const c = cek(); if (!c || (!V.kural[r] && !V.alt[r])) return false;
  if (!geri) CK.push(r); const a = V.kural[r] ? altOf(r) : r, L = V.kural[r] ? [r] : V.alt[r].r, d = depOf(refDep(r));
  c.querySelector("#cekad").textContent = d.ad; c.querySelector("#cekic").innerHTML = `<h2>${a} ${tag(esc(V.alt[a].t))}</h2><div class="alt">${L.map(x => kuralH(x).replace(/ id="[^"]+"/, "")).join("")}</div><p><a class="dugme" href="#${slug(r)}">${V.kural[r] ? "Çevresindeki kurallarla aç" : "Bölümünde aç"}</a></p>`;
  c.querySelector("#cekgeri").hidden = CK.length < 2; c.hidden = false; c.querySelector("#cekic").scrollTop = 0; yigin(c); if (window.IPUCU) IPUCU.isaretle(c.querySelector(".alt")); return true;
};
document.addEventListener("click", e => {
  if (e.target.closest("#cekgeri")) { CK.pop(); return KR.cekAc(CK[CK.length - 1], true); }
  if (e.target.closest("#cekkapat")) return KR.cekKapat();
  const i = e.target.closest("[data-in]"); if (i) { const x = document.getElementById(i.dataset.in); if (x) { tocKapat(); KR.ac(x); x.scrollIntoView({block: "start"}); } return; }
  const hp = e.target.closest("[data-hep]"); if (hp) { const L = [...document.querySelectorAll("#main .bol")], a = !L.every(d => d.open), y = hp.getBoundingClientRect().top; L.forEach(d => { d.open = a; }); if (!document.querySelector("#main .kur")) try { localStorage.setItem("fs-acik", a ? "1" : "0"); } catch (e) {} hepYaz(); scrollBy(0, hp.getBoundingClientRect().top - y); return; }
  const a = e.target.closest("a.kural"); if (!a && !e.target.closest("#cekmece,dialog,[data-ara]")) KR.cekKapat(); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const r = SLUG[a.getAttribute("href").slice(1)]; if (r && KR.cekAc(r)) e.preventDefault();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") KR.cekKapat(); });
const dar = () => innerWidth <= 960, tocKapat = () => { const t = document.querySelector("details.toc"); if (t && dar()) t.open = false; };
const HARF = {...V.harf, G: "Belgenin geneli"};
KR.degisenler = () => {
  const M = new Map(); V.gunluk.forEach(g => { const h = (g[0].match(/^(CV|EV|IN|[ATSD])(?= )/) || ["G"])[0]; M.has(h) || M.set(h, []); M.get(h).push(g); });
  return KR.bant({ust: '<a href="#departmanlar">Departmanlar</a>', h1: "2027'de değişenler", alt: `Kitabın başındaki değişiklik günlüğü: ${V.gunluk.length} kayıt, kitabın bölümlerine göre. “Sürüm”, değişikliğin kitabın hangi sürümünde yapıldığını gösterir.`}) + `<div class="ic dolgu metin katli genis">${KR.hepsi}${[...M].map(([h, L]) => KR.bolum("dg-" + h, esc(HARF[h]), `${L.length} değişiklik`, `<div class="tw"><table class="dgt"><thead><tr><th>Kural</th><th>Sürüm</th><th>Değişiklik</th></tr></thead><tbody>${L.map(g => `<tr><td>${bag(esc(g[0]))}</td><td>${esc(g[1])}</td><td>${bag(esc(g[2]))}</td></tr>`).join("")}</tbody></table></div>`, KR.hep(), 2)).join("")}${NOT}</div>`;
};
KR.kisaltmalar = () => {
  const S = new Map((window.SOZLUK || []).filter(x => !x[3]).map(x => [x[0], x]));
  return KR.bant({ust: '<a href="#departmanlar">Departmanlar</a>', h1: "Kısaltmalar", alt: `Kural kitabındaki ${V.kisaltma.length} kısaltma. Birine dokun: İngilizcesi ve ne işe yaradığı açılır.`}) + `<div class="ic dolgu metin katli genis">${KR.hepsi}<div class="kislar">${V.kisaltma.map(([a, e, t], i) => KR.bolum("ks-" + i, esc(a), esc(t), `<p class="ing" lang="en">${esc(e)}</p><p>${bag(esc((S.get(a === "DC" ? "DC (yarışma)" : a) || [])[2] || ""))}</p>`, KR.hep(), 2, "kis")).join("")}</div>
<p class="note">DC iki anlamda kullanılır: puan ve etap kurallarında Sürücüsüz Kupası (Driverless Cup), elektrik kurallarında doğru akım (Direct Current).</p></div>`;
};
// ---------- search ----------
const sade = t => t.toLocaleLowerCase("tr").replace(/[ıçğöşüâîû]/g, c => ({"ı":"i","ç":"c","ğ":"g","ö":"o","ş":"s","ü":"u","â":"a","î":"i","û":"u"}[c]));
let DIZ = null;
const diz = () => DIZ || (DIZ = Object.keys(V.kural).map(r => {
  const t = V.kural[r][1].filter(([k]) => k !== "T" && k !== "F").map(x => x[1]).join(" ");
  const en = (window.KURAL_EN?.[r] || []).map(([k,v,ad]) =>
    k === "row" ? v.join(" ") : k === "T" || k === "F" ? ad || "" : v).join(" ");
  return {r, t, en, s: sade(`${r} ${ad(r)} ${t}`), ing: sade(en)};
}));
const kuralKodu = q => q.trim().match(/^(cv|ev|in|a|t|s|d)\s*(\d+(?:\.\d+)*)\.?$/i);
function bul(q) {
  const m = kuralKodu(q);
  if (m) { const p = m[1].toUpperCase() + " " + m[2]; return diz().filter(x => x.r === p || x.r.startsWith(p + ".")); }
  const w = sade(q).split(/\s+/).filter(x => x.length > 1);
  if (!w.length) return null;
  const tam = sade(q).trim();
  const eslesir = s => w.every(k => s.includes(k));
  const bulunan = [];
  for (const x of diz()) {
    const tr = eslesir(x.s), en = eslesir(x.ing);
    if (!tr && !en) continue;
    const ingilizce = en && (!tr || (!x.s.includes(tam) && x.ing.includes(tam)));
    bulunan.push({...x, ingilizce, tam: (ingilizce ? x.ing : x.s).includes(tam)});
  }
  return bulunan.sort((a,b) => Number(b.tam) - Number(a.tam));
}
function vurgula(t, w) {
  const s = sade(t), iz = [];
  for (const x of w) {
    for (let j = 0; (j = s.indexOf(x, j)) >= 0; j += x.length) iz.push([j, j + x.length]);
  }
  iz.sort((a,b) => a[0] - b[0] || b[1] - a[1]);
  let o = "", p = 0;
  for (const [a,b] of iz) {
    if (b <= p) continue;
    o += esc(t.slice(p, Math.max(p,a))) + "<mark>" + esc(t.slice(Math.max(p,a),b)) + "</mark>";
    p = b;
  }
  return o + esc(t.slice(p));
}
function sonuc(x, w) {
  const t = x.ingilizce ? x.en : sadece(x.t), s = sade(t), bas = w.map(k => s.indexOf(k)).filter(i => i >= 0);
  const i = bas.length ? Math.min(...bas) : 0, b = i < 60 ? 0 : t.lastIndexOf(" ", i - 40) + 1;
  const kes = b + 190 < t.length, tam = b || kes;
  const parca = (b ? "… " : "") + vurgula(t.slice(b,b+190),w) + (kes ? " …" : "");
  const baslik = sadece(ad(x.r)) + " · " + depOf(refDep(x.r)).ad;
  const dil = x.ingilizce ? 'lang="en"' : 'lang="tr"';
  return `<a href="#${slug(x.r)}"${x.ingilizce ? " data-ingilizce" : ""}><b>${vurgula(x.r,w)}</b> <span class="note">${vurgula(baslik,w)}</span><br>${x.ingilizce ? "<strong>EN · </strong>" : ""}<span ${dil}>${parca}</span></a>` +
    (tam ? `<details><summary>${x.r} metninin tamamı</summary><span ${dil}>${vurgula(t,w)}</span></details>` : "");
}
const filtre = document.getElementById("arabölüm");
if (filtre) for (const [kod, isim] of Object.entries(V.harf)) filtre.add(new Option(kod + " · " + isim, kod));
filtre?.addEventListener("change", () => ara(document.getElementById("araq").value));
KR.sayfalar = []; // [route, title, kind], filled by app.js
function ara(q) {
  const k = document.getElementById("aras"); if (!k) return; const w = sade(q).split(/\s+/).filter(Boolean);
  const bolum = filtre.value;
  if (!w.length && !bolum) { k.innerHTML = `<h3>Bölümler</h3><div class="hizli">${KR.sayfalar.filter(p => p[3]).map(p => `<a href="#${p[0]}">${esc(p[1])}</a>`).join("")}</div>`; return; }
  const P = bolum ? [] : KR.sayfalar.filter(p => { const t = sade(p[1] + " " + p[2]); return w.every(x => t.includes(x)); }).slice(0, 6), S = bolum ? [] : (window.SOZLUK || []).filter(x => { const a = sade(x[0]); return a === w.join(" ") || (w.join(" ").length > 2 && (a.startsWith(w.join(" ")) || sade(x[1]).includes(w.join(" ")))); }).slice(0, 3), R = (w.length ? bul(q) || [] : diz()).filter(x => !bolum || x.r.startsWith(bolum + " "));
  const isaret = t => vurgula(t,w);
  const kod = kuralKodu(q);
  const terimler = kod ? [sade(kod[1] + " " + kod[2])] : w.filter(x => x.length > 1);
  k.innerHTML = (S.length ? `<h3>Ne demek?</h3>${S.map(x => `<p class="tanim"><b>${isaret(x[0])}</b> ${isaret(x[1])}. ${isaret(x[2])}</p>`).join("")}` : "") + (P.length ? `<h3>Sayfalar</h3>${P.map(p => `<a href="#${p[0]}"><b>${isaret(p[1])}</b> <span class="note">${isaret(p[2])}</span></a>`).join("")}` : "") + (R.length ? `<h3>Kurallar <small>${R.length} kural bulundu${R.length > 40 ? ", ilk 40'ı gösteriliyor" : ""}</small></h3>` + R.slice(0, 40).map(x => sonuc(x,terimler)).join("") : "") || `<p class="note">Eşleşme bulunamadı. Bölümü değiştirin veya daha az kelimeyle arayın.</p>`;
  k.scrollTop = 0;
}
KR.ara = ara;
let zam; document.addEventListener("input", e => { if (e.target.id === "araq") { clearTimeout(zam); zam = setTimeout(() => ara(e.target.value), 120); } });
document.addEventListener("submit", e => { if (e.target.matches(".ara")) { e.preventDefault(); clearTimeout(zam); ara(document.getElementById("araq").value); } });

// hash -> {key: page identity, nav: tab, draw, target: element id}
KR.yol = h => {
  if (h === "ortak") return {key: h, nav: "ortak", draw: KR.ortak, target: ""};
  if (h.startsWith("ortak-") && KON[h.slice(6)]) return {key: h, nav: "ortak", draw: () => KR.konu(h.slice(6)), target: ""};
  if (h === "departmanlar" || h === "degisenler" || h === "kisaltmalar") return {key: h, nav: "departmanlar", draw: KR[h], target: ""};
  const m = h.match(/^d-([a-z]+?)(-kurallar)?$/);
  if (m && depOf(m[1])) return {key: h, nav: "departmanlar", draw: () => m[2] ? KR.depKural(m[1]) : KR.dep(m[1]), target: ""};
  const r = SLUG[h]; if (r) { const d = refDep(r); return {key: `d-${d}-kurallar`, nav: "departmanlar", draw: () => KR.depKural(d), target: h}; }
  return null;
};
let goz;
// on a phone a wide table becomes one block per row; every cell then carries the name of its column
const yigin = k => k.querySelectorAll(".tw>table:not(.dar)").forEach(t => { const B = [...t.querySelectorAll("thead th")].map(x => x.textContent.trim()); if (B.length < 3) return; t.classList.add("yig"); t.querySelectorAll("tbody tr").forEach(r => { if (r.children.length === B.length) [...r.children].forEach((c, i) => { if (i && B[i]) c.dataset.b = B[i] + (/[?!]$/.test(B[i]) ? " " : ": "); }); }); });
KR.bag = bag; KR.kuralDep = refDep;
KR.sonra = () => {
  yigin(document.querySelector("#main"));
  for (const s of document.querySelectorAll("#main .sekme")) { const o = s.querySelector(".on"); if (o && s.scrollWidth > s.clientWidth) { const a = o.getBoundingClientRect(), b = s.getBoundingClientRect(); s.scrollLeft += a.left - b.left - (b.width - a.width) / 2; } } // the current tab is in view on phones
  goz && goz(); const D = document.querySelector("details.toc"); if (D) D.open = !dar();
  if (window.IPUCU) { document.querySelectorAll("#main .bol[open]>.bic").forEach(x => { x.parentElement.dataset.ip = 1; IPUCU.isaretle(x); }); document.querySelectorAll("#main .alt").forEach(x => { if (!x.closest(".bic")) [...x.children].forEach(y => { if (!y.matches(".bol")) IPUCU.isaretle(y); }); }); } hepYaz();
  const T = new Map([...document.querySelectorAll(".toc a[href^='#'],.toc [data-in]")].map(a => [a.dataset.in || a.getAttribute("href").slice(1), a])), E = [...T.keys()].map(i => document.getElementById(i)).filter(Boolean);
  if (!E.length) return;
  let son; const isaret = () => {
    let c = null; for (const x of E) { if (x.getBoundingClientRect().top < 170) c = x; else break; }
    if (c === son) return; son = c; T.forEach((a, i) => { if (document.getElementById(i)) a.classList.remove("on"); }); document.querySelectorAll(".tg.ac").forEach(g => g.classList.remove("ac"));
    const a = T.get((c || E[0]).id), g = a.closest(".tg"); if (g) g.classList.add("ac"); if (c || g) a.classList.add("on");
    const s = D && D.querySelector("summary"); if (s) s.textContent = c ? a.textContent : D.dataset.ad; const t = a.closest(".toc"); if (t && !dar() && t.scrollHeight > t.clientHeight + 4) t.scrollTop = a.offsetTop - t.clientHeight / 2;
  };
  const f = () => { cancelAnimationFrame(f.id); f.id = requestAnimationFrame(isaret); }, k = e => { if (e.target.closest(".toc a")) tocKapat(); };
  addEventListener("scroll", f, {passive: true}); document.addEventListener("click", k); goz = () => { removeEventListener("scroll", f); document.removeEventListener("click", k); goz = null; }; isaret();
};
let ingilizceHedef;
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-ingilizce]");
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) ingilizceHedef = a.hash.slice(1);
});
KR.git = id => {
  const ingilizce = id && id === ingilizceHedef;
  ingilizceHedef = null;
  document.querySelectorAll(".hedef").forEach(x => x.classList.remove("hedef"));
  const e = id && document.getElementById(id); if (!e) return false; KR.ac(e);
  if (e.classList.contains("kr")) e.classList.add("hedef");
  const detay = ingilizce && e.querySelector(".orijinal");
  if (detay) detay.open = true;
  e.scrollIntoView({block: "start"}); return true;
};
window.KR = KR;
}
