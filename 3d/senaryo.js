// Fault scenarios, the page: list, steps, diagram of the shutdown circuit, lamps, records. The 3D picture is in senaryo-sahne.js, the facts in senaryo-veri.js.
import {SENARYO, GRUP, HALKA, ASAMA, zincir, durum, at, fmt, VB} from './senaryo-veri.js';
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])), sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const slug = r => 'r-' + r.replace(/[ .]/g, '-'), kural = L => (L || []).map(r => `<a class="kural" data-r="${r}" href="../index.html#${slug(r)}" target="_top">${r}</a>`).join(''), ipucu = (el, s) => window.IPUCU && IPUCU.isaretle(el, s);
const azalt = matchMedia('(prefers-reduced-motion: reduce)').matches;
let sc, i = 0, t = 0, mod = 'dur', u = 0, t0 = 0, sure = 1, kalan = 0, oyn = false, hiz = 1, G = null, son = '', sahneDurum = 'yok', gorunur = true;

// ---------- list ----------
$('#liste').innerHTML = GRUP.map(([g, ad]) => `<h3>${ad}</h3>` + SENARYO.filter(s => s.grup === g).map(s => `<button data-s="${s.id}">${s.ad}</button>`).join('')).join('');
$('#sec').innerHTML = GRUP.map(([g, ad]) => `<optgroup label="${ad}">` + SENARYO.filter(s => s.grup === g).map(s => `<option value="${s.id}">${s.ad}</option>`).join('') + '</optgroup>').join('');
const SIRA = GRUP.flatMap(([g]) => SENARYO.filter(s => s.grup === g));
$('#hepsi').innerHTML = `<h2>${SENARYO.length} arıza yan yana</h2><p>Aynı beş soru her arıza için: kim fark ediyor, sınır ne, ne kadar bekliyor, ne kesiliyor ve araç yeniden nasıl açılıyor?</p><div class="tw"><table><thead><tr><th>Arıza</th><th>Fark eden</th><th>Sınır</th><th>Bekleme</th><th>Kesilen</th><th>Yanan ışık</th><th>Yeniden açılması</th></tr></thead>${GRUP.map(([g, ad, m]) => `<tbody><tr class="gr"><th colspan="7">${ad}. <span>${m}</span></th></tr>${SENARYO.filter(s => s.grup === g).map(s => `<tr data-id="${s.id}"><td><button data-s="${s.id}">${s.ad}</button></td>${['alg', 'esik', 'sure', 'kes', 'isik', 'ac'].map(k => `<td>${esc(s.bilgi[k])}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}</table></div>`;

// ---------- diagram ----------
let SE = null;
function semaKur() {
  const w = Math.round($('#cizim').clientWidth) || 800, dar = w < 700, Z = zincir(sc), n = Z.length, yn = dar ? 1 : -1, H = dar ? 318 : 208, y1 = 22, y2 = dar ? 94 : 0, y3 = 156, X = q => yn < 0 ? w - q : q, L = []; const p = [];
  // positions of the links
  const air = X(dar ? 118 : 118), ys = dar ? 226 : 120, yp = ys, yn2 = ys + 46; if (!dar) { const a = 70, b = air - 74; for (let k = 0; k < n; k++) L.push([a + 22 + (b - a - 22) * k / (n - 1), y1, 1]); } else { const m = Math.ceil(n / 2) , a = 66, b = w - 36; for (let k = 0; k < n; k++) L.push(k < m ? [a + (b - a) * k / (m - 1), y1, 1] : [b - (b - 30) * (k - m) / (n - m - 1 || 1), y2, -1]); }
  const hat = (c, d, id) => `<path class="h ${c}" data-h="${id}" d="${d}"/><path class="ak" data-a="${id}" d="${d}"/>`, yaz = (x, y, s, c = '', an = 'middle') => { const q = s.split(' '), yr = s.length > 9 && q.length > 1 ? [q.slice(0, Math.ceil(q.length / 2)).join(' '), q.slice(Math.ceil(q.length / 2)).join(' ')] : [s]; return `<text class="${c}" x="${x}" y="${y}" text-anchor="${an}">${yr.map((v, k) => `<tspan x="${x}" dy="${k ? 14 : 0}">${v}</tspan>`).join('')}</text>`; };
  const D = 12; let o = '';
  // low voltage row
  o += `<rect class="kut" x="4" y="${y1 - 15}" width="38" height="30" rx="4"/><text x="23" y="${y1 + 4.5}" text-anchor="middle">12 V</text>` + hat('', `M42 ${y1}H${L[0][0] - D}`, 0);
  L.forEach(([x, y, s], k) => { const q = L[k + 1]; if (q) o += q[1] === y ? hat('', `M${x + s * D} ${y}H${q[0] - s * D}`, k + 1) : hat('', `M${x + D} ${y}H${w - 6}V${q[1]}H${q[0] + D}`, k + 1);
    o += `<g data-z="${Z[k]}" tabindex="0" role="button" aria-label="${HALKA[Z[k]][0]}"><rect class="alan" x="${x - 26}" y="${y - 20}" width="52" height="62"/><line class="kol" style="transform-origin:${x - D}px ${y}px" x1="${x - D}" y1="${y}" x2="${x + D}" y2="${y}"/><circle class="uc" cx="${x - D}" cy="${y}" r="3.4"/><circle class="uc" cx="${x + D}" cy="${y}" r="3.4"/>${yaz(x, y + 24, HALKA[Z[k]][0], 'yz')}</g>`; });
  const lx = L[n - 1]; o += dar ? hat('', `M${lx[0] - D} ${y2}H5V${y3}H${air - 20}`, n) : hat('', `M${lx[0] + D} ${y1}H${air - 20}`, n); const yb = dar ? y3 : y1;
  o += `<g data-b="1"><rect class="bob" x="${air - 20}" y="${yb - 11}" width="40" height="22" rx="3"/><path class="bob" d="M${air - 9} ${yb + 11}L${air + 9} ${yb - 11}"/></g>${dar ? `<text class="y" x="${air + 28}" y="${yb + 4}">Röle bobini</text>` : yaz(air + 28, yb - 2, 'Röle bobini', 'y', 'start')}<path class="bag" d="M${air} ${yb + 14}V${yn2 - 6}"/>`;
  // high voltage row: battery, fuse, relays, resistor, capacitor, inverter, motor
  const dn = yn, b0 = X(dar ? 4 : 4), bw = 50, bx = yn < 0 ? b0 - bw : b0, sg = X(dar ? 78 : 78), son2 = dar ? w - 6 : 6, mx = dar ? w - 25 : Math.max(90, w * .13), ix = dar ? w - 92 : Math.max(210, w * .33), iw = dar ? 46 : 74, dr = dar ? 174 : ix + iw / 2 + (air - ix - iw / 2) * .62, os = sc.id === 'onsarj';
  o += `<rect class="kut" x="${bx}" y="${yp - 14}" width="${bw}" height="${yn2 - yp + 28}" rx="5"/><text x="${bx + bw / 2}" y="${(yp + yn2) / 2 - 2}" text-anchor="middle">Akü</text><text class="y" x="${bx + bw / 2}" y="${(yp + yn2) / 2 + 14}" text-anchor="middle">${VB} V</text>`;
  const ei = X(dar ? 54 : 54); o += hat('hv', `M${ei} ${yp}H${sg - dn * 11}`, 'b') + hat('hv', `M${ei} ${yn2}H${air - dn * D}`, 'be') + hat('hv', `M${sg + dn * 11} ${yp}H${air - dn * D}`, 'sg') + `<g data-g="1"><rect class="kut sol" x="${sg - 11}" y="${yp - 6}" width="22" height="12" rx="3"/><path class="sg" d="M${sg - 11} ${yp}H${sg + 11}"/><path class="sg at" hidden d="M${sg - 11} ${yp}h6M${sg + 11} ${yp}h-6"/></g>`;
  for (const [y, k] of [[yp, 'arti'], [yn2, 'eksi']]) o += `<g data-r="${k}"><line class="kol" style="transform-origin:${air - dn * D}px ${y}px" x1="${air - dn * D}" y1="${y}" x2="${air + dn * D}" y2="${y}"/><circle class="uc" cx="${air - D}" cy="${y}" r="3.4"/><circle class="uc" cx="${air + D}" cy="${y}" r="3.4"/></g>`; o += dar ? `<text class="y" x="${air}" y="${yn2 + 24}" text-anchor="middle">Röleler</text>` : yaz(air, yn2 + 22, 'Akü röleleri (AIR)', 'y'); o += `<text class="y" x="${sg}" y="${yp - 13}" text-anchor="middle">Sigorta</text>`;
  if (os) { const ya = yp - 26; o += `<path class="h hv" data-h="on" d="M${air - dn * D} ${yp}V${ya}H${air + dn * 34}"/><path class="dir" data-d="on" d="M${air + dn * 34} ${ya}${[0, 1, 2, 3, 4].map(k => `l${dn * 4} ${k % 2 ? 10 : -10}`).map((v, k) => k ? v : `l${dn * 2} -5`).join('')}l${dn * 2} 5"/><path class="h hv" data-h="on2" d="M${air + dn * 54} ${ya}V${yp}"/><text class="y" x="${air + dn * 44}" y="${ya - (dar ? 20 : 11)}" text-anchor="middle">Ön şarj direnci</text>`; }
  const sx = ix - dn * iw / 2 * -1 * -1; const giris = ix - dn * iw / 2; o += hat('hv', `M${air + dn * D} ${yp}H${giris}`, 'v') + hat('hv', `M${air + dn * D} ${yn2}H${giris}`, 've');
  o += `<g data-dr="1"><path class="dir" d="M${dr} ${yp}v8l5 3 -10 5 10 5 -10 5 10 5 -5 3v${yn2 - yp - 34}"/><circle r="3" class="uc" cx="${dr}" cy="${yp}"/><circle r="3" class="uc" cx="${dr}" cy="${yn2}"/><text class="y" x="${dr}" y="${yn2 + 22}" text-anchor="middle">${dar ? 'Boşaltma' : 'Boşaltma direnci'}</text></g>`;
  o += `<text class="V" x="${dar ? (dr + giris) / 2 + 2 : (dr + giris) / 2}" y="${yp - (dar ? 22 : 12)}" text-anchor="middle"></text>`;
  o += `<rect class="kut" x="${ix - iw / 2}" y="${yp - 14}" width="${iw}" height="${yn2 - yp + 28}" rx="5"/><rect class="dolu" x="${ix - iw / 2 + 5}" y="${yn2 + 6}" width="${iw - 10}" height="0" rx="2"/><text class="y" x="${ix}" y="${yn2 + (dar ? 40 : 32)}" text-anchor="middle">İnverter</text>`;
  const m1 = ix + dn * iw / 2, m2 = mx - dn * 21, ym = (yp + yn2) / 2; o += hat('hv', `M${m1} ${ym}H${m2}`, 'm') + `<circle class="kut" cx="${mx}" cy="${ym}" r="21"/><text x="${mx}" y="${ym + 5}" text-anchor="middle" style="font-size:15px">M</text><text class="y" x="${mx}" y="${yn2 + (dar ? 40 : 32)}" text-anchor="middle">Motor</text>`;
  $('#cizim').innerHTML = `<svg viewBox="0 0 ${w} ${H}" role="img" aria-label="Kapatma devresi ve yüksek gerilim yolu">${o}</svg>`; const s = $('#cizim svg'), al = (k, a) => s.querySelector(`[data-${k}="${a}"]`);
  SE = {w, n, Z, s, son: '', h: k => al('h', k), a: k => al('a', k), z: k => al('z', k), r: k => al('r', k), V: s.querySelector('.V'), dolu: s.querySelector('.dolu'), bob: s.querySelectorAll('.bob'), dr: al('dr', 1), sg: al('g', 1), al, yn, tam: yn2 - yp + 12, alt: yn2 + 9};
}
let uz = false; const halkaAc = z => { uz = !!z; if (z) $('#durum').innerHTML = `<b>${HALKA[z][0]}:</b> ${HALKA[z][1]}`; else if (SE) SE.son = ''; };
function durumYazi(d) { // one sentence that says what the diagram shows now
  const ad = d.acik && HALKA[d.acik][0], acik = !d.airArti && !d.airEksi; if (d.onsarj) return 'Ön şarj rölesi kapalı: gerilim dirençten geçerek yavaşça yükseliyor.';
  if (!d.bobin && !acik) return sc.id === 'yapisik' && t > sc.st.air ? 'Bobinler akımsız, ama artı kutuptaki röle yapışık kaldı.' : d.lv ? `${ad} açıldı: bobinlere akım gitmiyor, röleler açılmak üzere.` : '12 V kesildi: bobinlere akım gitmiyor, röleler açılmak üzere.';
  if (acik) return d.V > 60 ? 'Röleler açık, akü ayrıldı. Kalan enerji boşaltma direncinde tükeniyor.' : 'Röleler açık, akü ayrıldı. Araç tarafındaki gerilim 60 V sınırının altında.';
  if (!d.sigorta) return 'Sigorta attı: akü akım veremiyor, ama röleler hâlâ kapalı.'; if (!d.airArti || !d.airEksi) return 'Rölelerden yalnız biri kapalı: akü henüz bağlı değil.';
  return d.P > 0 || !sc.st.ariza || t < sc.st.ariza ? 'Bütün anahtarlar kapalı: bobinler akım alıyor, akü araca bağlı.' : 'Bütün anahtarlar kapalı ve akü bağlı, ama inverter motora güç vermiyor.';
}
const kol = (g, acik, d = 1) => { g.classList.toggle('acik', acik); g.querySelector('.kol').style.transform = acik ? `rotate(${-28 * d}deg)` : ''; };
function semaCiz(d) {
  const V = Math.round(d.V); SE.V.textContent = V + ' V'; const f = sinirla(d.V / VB, 0, 1) * SE.tam; SE.dolu.setAttribute('height', f); SE.dolu.setAttribute('y', SE.alt - f);
  const key = [d.acik, d.lv, d.airArti, d.airEksi, d.onsarj, d.bobin, d.sigorta, d.V > 5, d.P > 0, d.r.I > 1].join(); if (key === SE.son) return; SE.son = key;
  if (!uz) $('#durum').textContent = durumYazi(d); const k = d.acik ? SE.Z.indexOf(d.acik) : 99, on = (id, c, ak) => { const h = SE.h(id), a = SE.a(id); h && h.classList.toggle('on', c); a && a.classList.toggle('on', c && ak); }, lvY = sc.lvYok && !d.lv;
  for (let q = 0; q <= SE.n; q++) on(q, d.lv && q <= k, k === 99 && d.bobin); SE.Z.forEach((z, q) => kol(SE.z(z), q === k && !lvY, 1)); SE.bob.forEach(b => b.classList.toggle('on', d.bobin));
  const I = d.r.I > 1, p = d.sigorta; on('b', true, I); on('be', true, I); on('sg', p, I); kol(SE.r('arti'), !d.airArti, SE.yn); kol(SE.r('eksi'), !d.airEksi, SE.yn); const V5 = d.V > 5; on('v', V5, I); on('ve', V5, I); on('m', d.P > 0, true);
  SE.sg.querySelector('.sg').hidden = !p; SE.sg.querySelector('.sg').style.display = p ? '' : 'none'; SE.sg.querySelector('.at').style.display = p ? 'none' : ''; SE.sg.querySelector('.at').removeAttribute('hidden');
  const bos = !d.bobin || sc.id === 'onsarj'; SE.dr.querySelector('.dir').classList.toggle('on', bos && V5); SE.dr.style.opacity = bos ? 1 : .42; if (sc.id === 'onsarj') { on('on', d.onsarj, false); on('on2', d.onsarj, false); SE.al('d', 'on').classList.toggle('on', d.onsarj); }
}
let sonIsik = '';
function isikCiz(d) {
  const em = sc.surucusuz && d.acik, k = [d.tsal, d.tsoff, d.ams, d.imd, !!em, sc.id].join(); if (k === sonIsik) return; sonIsik = k; const L = (c, a, m) => `<div class="lm ${c}"><i></i><span><b>${a}</b><small>${m}</small></span></div>`;
  $('#isiklar').innerHTML = L(d.tsal === 'kirmizi' ? 'k yan' : d.tsal === 'yesil' ? 'g' : '', 'TSAL', d.tsal === 'kirmizi' ? 'Kırmızı yanıp sönüyor' : d.tsal === 'yesil' ? 'Yeşil yanıyor' : 'Karanlık') + (sc.surucusuz ? L(em ? 'm yan' : 'y yan', 'Sürücüsüz durum ışığı', em ? 'Mavi yanıp sönüyor' : 'Sarı yanıp sönüyor') : '') + L(d.tsoff ? 'g' : '', '“TS off”', d.tsoff ? 'Yeşil yanıyor' : 'Sönük') + L(d.ams ? 'k' : '', '“AMS”', d.ams ? 'Kırmızı yanıyor' : 'Sönük') + (sc.surucusuz ? '' : L(d.imd ? 'k' : '', '“IMD”', d.imd ? 'Kırmızı yanıyor' : 'Sönük'));
}

// ---------- records: one value per chart, one time axis ----------
let KY = [];
const ref = () => sc.st.ariza ?? 0, REN = {hv: 'var(--hv)'};
function kayitKur() {
  const w = Math.max(260, Math.round($('#kayit').clientWidth)), h = 96, sol = 40, sag = 8, ust = 8, alt = h - 18;
  $('#kayit').innerHTML = `<h2>Kayıtta nasıl görünür?</h2><p>Yarışmanın veri kaydedicisi yüksek gerilimi ve akımı kaydeder. Eğrilerin üzerinde sürükleyerek zamanda gezebilirsin.</p>` + sc.grafik.map((g, k) => `<figure data-k="${k}"><figcaption><span>${g.ad}${g.k2 ? `<span class="lj"><i style="background:var(--isaret)"></i>${g.ad}<i style="background:var(--soft)"></i>${g.ad2}</span>` : ''}</span><output></output></figcaption><svg viewBox="0 0 ${w} ${h}"></svg></figure>`).join(''); if (window.IPUCU) ipucu($('#kayit'), 'p,figcaption');
  KY = sc.grafik.map((g, k) => {
    const [a, b] = k === 0 && sc.yakin ? sc.yakin : [0, sc.T], X = x => sol + (x - a) / (b - a) * (w - sol - sag), Y = y => alt - (sinirla(y, g.min, g.max) - g.min) / (g.max - g.min) * (alt - ust), n = 420, r0 = ref(), yol = kk => { let d = ''; for (let q = 0; q <= n; q++) { const x = a + (b - a) * q / n; d += (q ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(at(sc, x)[kk]).toFixed(1); } return d; };
    let o = `<path class="iz" d="M${sol} ${Y(g.min)}H${w - sag}M${sol} ${Y(g.max)}H${w - sag}"/><text x="${sol - 7}" y="${Y(g.max) + 4}" text-anchor="end">${fmt(g.max, g.max < 2 ? 1 : 0)}</text><text x="${sol - 7}" y="${Y(g.min) + 4}" text-anchor="end">${fmt(g.min)}</text>`;
    const kisa = b - a < .1, ad = kisa ? .01 : 1, yakinT = kisa ? x => (x < r0 ? '−' : '+') + Math.abs(Math.round((x - r0) * 1000)) + ' ms' : x => (x < r0 ? '−' : '+') + Math.abs(Math.round(x - r0)) + ' s'; for (let x = r0 - Math.floor((r0 - a) / ad + 1e-6) * ad; x <= b + 1e-6; x += ad) o += `<path class="iz" d="M${X(x)} ${alt}v4"/><text x="${X(x)}" y="${h - 2}" text-anchor="middle">${Math.abs(x - r0) < 1e-6 ? '0' : yakinT(x)}</text>`;
    const ES = g.esik || []; ES.forEach(([y, ad], q) => { o += `<path class="es" d="M${sol} ${Y(y)}H${w - sag}"/><text x="${w - sag}" y="${Y(y) - 4 < ust + 6 ? Y(y) + 13 : Y(y) - 4}" text-anchor="end">${ad}</text>`; });
    if (g.k2) o += `<path class="ln" style="stroke:var(--soft)" d="${yol(g.k2)}"/>`; o += `<path class="ln" style="stroke:${REN[g.renk] || 'var(--isaret)'}" d="${yol(g.k)}"/><line class="im" y1="${ust}" y2="${alt}"/>`;
    const f = $(`#kayit [data-k="${k}"]`), s = f.querySelector('svg'); s.innerHTML = o; const tut = e => { const r = s.getBoundingClientRect(); zamanla(a + (sinirla((e.clientX - r.left) / r.width * w, sol, w - sag) - sol) / (w - sol - sag) * (b - a)); }; s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); tut(e); }); s.addEventListener('pointermove', e => { if (e.buttons) tut(e); });
    return {g, X, a, b, im: s.querySelector('.im'), out: f.querySelector('output')};
  });
}
function kayitCiz(r) { for (const k of KY) { const x = k.X(sinirla(t, k.a, k.b)); k.im.setAttribute('x1', x); k.im.setAttribute('x2', x); const d = k.g.d ?? (k.g.max <= 60 ? 1 : 0); k.out.textContent = fmt(r[k.g.k], d) + (k.g.k2 ? ' / ' + fmt(r[k.g.k2], d) : '') + ' ' + k.g.b; } }

// ---------- steps ----------
const goreli = x => { const d = x - ref(); if (d < -.0005) return 'arızadan önce'; if (d < .0015) return 'arıza anı'; return d < .9995 ? `+${Math.round(d * 1000)} ms` : `+${fmt(d, 1)} s`; };
function sec(id, oynat = true) {
  sc = SENARYO.find(s => s.id === id) || SIRA[0]; const g = GRUP.find(q => q[0] === sc.grup); $('#grup').innerHTML = `<b>${g[1]}.</b> ${g[2]}`; $('#ad').textContent = sc.ad; $('#ozet').textContent = sc.ozet; document.querySelectorAll('#liste button').forEach(b => b.dataset.s === sc.id ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); $('#sec').value = sc.id; document.querySelectorAll('#hepsi tr[data-id]').forEach(r => r.classList.toggle('bu', r.dataset.id === sc.id));
  $('#adimlar').innerHTML = sc.ev.map((e, k) => `<li><button data-a="${k}" aria-label="${k + 1}. adım, ${ASAMA[e.a]}: ${esc(e.b)}">${ASAMA[e.a]}<small>${goreli(e.t)}</small></button></li>`).join('');
  $('#neden').innerHTML = `<h2>Neden böyle çalışıyor?</h2>` + sc.neden.map(([b, p]) => `<h3>${esc(b)}</h3><p>${esc(p).replace(/\b((?:EV|T|A) \d+\.\d+(?:\.\d+)?)\b/g, m => kural([m]))}</p>`).join(''); for (const e of [$('#ozet'), $('#grup')]) ipucu(e); ipucu($('#neden'), 'p');
  semaKur(); kayitKur(); if (G) G.sec(sc); t = 0; mod = 'dur'; adim(0, true); oyn = oynat && !!G && !azalt; dugme(); boy(); history.replaceState(null, '', '#' + sc.id);
}
const oku = e => 1.7 + (e.b.length + e.p.length) / 19;
function adim(k, hemen) { // go to step k: one step ahead plays the time between, everything else jumps
  k = sinirla(k, 0, sc.ev.length - 1); const e = sc.ev[k], ileri = k === i + 1 && !hemen && G; i = k; const m = $('#metin'); $('#asama').textContent = ASAMA[e.a] + ', ' + goreli(e.t); m.querySelector('h3').textContent = e.b; m.querySelector('p').textContent = e.p; m.querySelector('.kurallar').innerHTML = kural(e.k); ipucu(m.querySelector('p'));
  document.querySelectorAll('#adimlar button').forEach((b, q) => { q === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.style.setProperty('--dol', q < i ? '100%' : '0%'); });
  if (ileri && e.t > t) { t0 = t; const d = e.t - t; sure = d < .05 ? .9 : d < .3 ? 1.3 : d < 1.2 ? 1.8 : 2.5; u = 0; mod = 'git'; } else { t = e.t; mod = 'tut'; kalan = oku(e); }
  if (G) G.bak(e.c, hemen && !i ? 0 : 1.25); etiketKur(); dugme();
}
function zamanla(x) { oyn = false; t = sinirla(x, 0, sc.T); let k = 0; sc.ev.forEach((e, q) => { if (e.t <= t + 1e-6) k = q; }); if (k !== i) { const s = t; adim(k, true); t = s; } mod = 'tut'; kalan = 1e9; dugme(); }
const sonda = () => i === sc.ev.length - 1, siradaki = () => SIRA[(SIRA.indexOf(sc) + 1) % SIRA.length];
function dugme() { const b = $('#oynat'), s = sonda() && !oyn && mod !== 'gercek'; b.textContent = mod === 'gercek' ? 'Durdur' : oyn ? 'Duraklat' : s ? 'Sıradaki arıza' : 'Oynat'; b.classList.toggle('son', s); $('#geri').disabled = i === 0; $('#ileri').disabled = sonda(); b.title = s ? siradaki().ad : ''; $('#gercek').textContent = mod === 'gercek' ? 'Adım adım anlat' : 'Gerçek hızda izle'; $('#gercek').disabled = !G; }
const ILK = {duran: 1};
function ilerlet(dt) {
  hiz = 0; const e = sc.ev[i], n = sc.ev[i + 1];
  if (mod === 'gercek') { t = Math.min(sc.T, t + dt); hiz = 1; let k = i; while (sc.ev[k + 1] && sc.ev[k + 1].t <= t) k++; if (k !== i) { i = k; const q = sc.ev[i], m = $('#metin'); $('#asama').textContent = ASAMA[q.a] + ', ' + goreli(q.t); m.querySelector('h3').textContent = q.b; m.querySelector('p').textContent = q.p; m.querySelector('.kurallar').innerHTML = kural(q.k); document.querySelectorAll('#adimlar button').forEach((b, j) => { j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.style.setProperty('--dol', j <= i ? '100%' : '0%'); }); etiketKur(); } if (t >= sc.T) { mod = 'tut'; kalan = 0; G.bak(sc.ev[i].c); dugme(); } return; }
  if (mod === 'git') { u = Math.min(1, u + dt / sure); const s = u * u * (3 - 2 * u), y = t0 + (e.t - t0) * s; hiz = (e.t - t0) / sure; t = y; if (u >= 1) { t = e.t; mod = 'tut'; kalan = oku(e); } return; }
  if (!oyn) return;
  if (i === 0) { t += dt; hiz = 1; document.querySelector('#adimlar button').style.setProperty('--dol', t / n.t * 100 + '%'); if (t >= n.t) { t = n.t; adim(1); } return; }
  const top = oku(e); kalan -= dt; if (n && e.a < 5) { hiz = Math.min(.03, .3 * (n.t - e.t) / top); t = Math.min(n.t, t + dt * hiz); } document.querySelectorAll('#adimlar button')[i].style.setProperty('--dol', sinirla(100 * (1 - kalan / top), 0, 100) + '%');
  if (kalan <= 0) { if (n) adim(i + 1); else { oyn = false; dugme(); } }
}

// ---------- label on the part ----------
const OLCP = () => sc.olc || [], icte = () => { const e = sc.ev[i]; return mod === 'gercek' ? t >= ref() && t < (sc.st.green ?? sc.st.yes ?? sc.T) + .6 : e.a > 0 && e.a < 5 && !['yan', 'yan2', 'carpma'].includes(e.c); };
let etK = '', etY = null;
function etiketKur() {
  const e = sc.ev[i], y = G && G.YER[e.c], olcum = (e.a === 1 || e.a === 2 || e.t < (sc.st.sdc ?? sc.st.cut ?? sc.st.iptal ?? 1e9)) && e.a !== 0; etK = !G || mod === 'gercek' ? '' : y ? e.c : e.c === 'genis' && sc.halka ? sc.parca : ''; const ad = etK && G.YER[etK][3];
  $('#etiket').innerHTML = etK ? `<b>${ad}</b>` + (olcum && etK !== 'tsal' ? OLCP().map((o, k) => `<div class="o" data-o="${k}"><span>${o.ad}</span><output></output><div class="cub"><i></i>${o.esik != null ? `<s style="left:${(o.esik - (o.min || 0)) / (o.max - (o.min || 0)) * 100}%"></s>` : ''}</div>${o.ek ? '<small></small>' : ''}</div>`).join('') + (OLCP().some(o => o.sure) ? '<div class="sure" hidden></div>' : '') : '') : '';
}
function etiketCiz(r) {
  const el = $('#etiket'), ok = $('#ok'), p = etK && icte() && G ? G.ekran(etK) : null, W = $('#sahne').clientWidth, H = $('#sahne').clientHeight, gor = p && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; el.hidden = !gor; ok.style.opacity = gor ? 1 : 0; if (!gor) { etY = null; return; }
  el.style.opacity = ok.style.opacity = G.ucuyor && !etY ? 0 : 1; if (G.ucuyor && !etY) return;
  el.querySelectorAll('.o').forEach(d => { const o = OLCP()[+d.dataset.o], v = r[o.k], mn = o.min || 0; d.classList.toggle('ast', t >= ref() && o.esik != null && (o.ters ? v < o.esik : v >= o.esik)); d.querySelector('output').textContent = (o.ust && v >= o.ust ? '> ' : '') + fmt(v, o.d ?? 0) + ' ' + o.b; d.querySelector('i').style.width = sinirla((v - mn) / (o.max - mn), 0, 1) * 100 + '%'; if (o.ek) d.querySelector('small').textContent = o.ek(r); });
  const s = el.querySelector('.sure'), o = OLCP().find(q => q.sure); if (s && o) { const b = sc.st[o.bas], g = b != null && t >= b ? Math.min(o.sure, t - b) : null; s.hidden = g == null; if (g != null) s.textContent = `Geçen süre: ${Math.round(g * 1000)} ms, sınır ${Math.round(o.sure * 1000)} ms`; }
  const w = el.offsetWidth, h = el.offsetHeight, uzak = sc.ev[i].c === 'genis', sagda = p[0] < W * .5 || p[0] - w - 50 < 8, x = sinirla(sagda ? p[0] + 54 : p[0] - 54 - w, 8, W - w - 8), y = sinirla(uzak ? 58 : p[1] - h - 34, 58, H - h - 40); etY = etY && Math.hypot(etY[0] - x, etY[1] - y) < 220 ? [etY[0] + (x - etY[0]) * .35, etY[1] + (y - etY[1]) * .35] : [x, y]; etY = [sinirla(etY[0], 8, Math.max(8, W - w - 8)), sinirla(etY[1], 50, Math.max(50, H - h - 36))]; el.style.transform = `translate(${etY[0].toFixed(1)}px,${etY[1].toFixed(1)}px)`; const l = ok.firstElementChild, c = ok.lastElementChild, ex = sinirla(p[0], etY[0] + 6, etY[0] + w - 6), ey = p[1] > etY[1] + h ? etY[1] + h : p[1] < etY[1] ? etY[1] : etY[1] + h / 2; l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', ex); l.setAttribute('y2', ey); c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]);
}

// ---------- frame ----------
let onceki = 0, sure50 = [], hizli = 0, geriDus = 0, atla = 0;
function ciz(dt) {
  const d = durum(sc, t); semaCiz(d); isikCiz(d); kayitCiz(d.r); $('#o-v').textContent = Math.round(d.v) + ' km/sa'; $('#o-p').textContent = fmt(d.P) + ' kW'; $('#o-u').textContent = Math.round(d.V) + ' V';
  const g = t - ref(); $('#saat b').textContent = g < -.0005 ? 'Arızadan önce' : g < 10 ? `Arızadan ${fmt(g, 3)} s sonra` : ''; $('#saat span').textContent = mod === 'tut' && !hiz ? 'zaman durduruldu' : hiz > 1.25 ? 'hızlandırılmış' : hiz > .8 ? 'gerçek hız' : hiz > 0 ? `yavaş çekim, 1/${[2, 5, 10, 20, 50, 100, 200, 500, 1000].find(q => 1 / hiz <= q * 1.4) || 1000}` : 'zaman durduruldu';
  if (G) { const e = sc.ev[i], ic = icte() && (e.c !== 'tsal' || mod === 'gercek'); G.ciz(t, d, {dt, icKam: ic, vurgu: ic ? (mod === 'gercek' ? null : G.YER[e.c] ? e.c : e.c === 'genis' ? sc.parca : null) : null}); $('#lejant').hidden = G.xr < .5; $('#lejant .s3').hidden = !sc.sinyal.length; etiketCiz(d.r); }
}
function kare(now) {
  requestAnimationFrame(kare); if (!gorunur || document.hidden) { onceki = now; return; } const ham = now - onceki, dt = Math.min(.05, ham / 1000); onceki = now;
  const canli = oyn || mod === 'git' || mod === 'gercek' || (G && (G.ucuyor || G.el)); if (!canli && ++atla % 3) return; if (!G && !canli) return; ilerlet(canli ? dt : 0); ciz(canli ? dt : dt * 3);
  // picture sharpness follows the speed: median of 50 frames; it comes back when the computer is free again (at most three times)
  if (canli && G && sure50.push(ham) >= 50) { const o = sure50.sort((a, b) => a - b)[25]; sure50 = []; if (o > 20.5) { hizli = 0; if (G.kucult()) geriDus++; } else if (o < 17.5 && ++hizli >= 4 && geriDus < 4) { hizli = 0; G.buyut(); } }
}

// ---------- events ----------
document.addEventListener('click', e => {
  const a = e.target.closest('a.kural'); if (a) { if (parent !== window) { e.preventDefault(); parent.postMessage({fsKural: a.dataset.r}, '*'); } return; } if (parent !== window) parent.postMessage({fsKural: ''}, '*');
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.s) { sec(b.dataset.s); if (b.closest('#hepsi')) $('#ust').scrollIntoView({behavior: azalt ? 'auto' : 'smooth', block: 'start'}); }
  else if (b.dataset.a) { const o = oyn; if (mod === 'gercek') mod = 'tut'; adim(+b.dataset.a, +b.dataset.a !== i + 1); oyn = o; dugme(); }
  else if (b.id === 'geri') { if (mod === 'gercek') mod = 'tut'; adim(i - 1, true); } else if (b.id === 'ileri') { if (mod === 'gercek') mod = 'tut'; adim(i + 1); }
  else if (b.id === 'oynat') { if (mod === 'gercek') { mod = 'tut'; oyn = false; kalan = 0; } else if (sonda() && !oyn) { sec(siradaki().id); return; } else { oyn = !oyn; if (oyn && mod === 'tut' && (kalan > 1e6 || kalan <= 0)) kalan = oku(sc.ev[i]); } dugme(); }
  else if (b.id === 'gercek') { if (mod === 'gercek') { sec(sc.id); return; } oyn = false; adim(0, true); t = Math.max(0, ref() - 1.2); mod = 'gercek'; G.bak('genis', .9); etiketKur(); dugme(); }
});
for (const [ac, ka] of [['pointerover', 'pointerout'], ['focusin', 'focusout']]) { $('#cizim').addEventListener(ac, e => { const g = e.target.closest('[data-z]'); if (g) halkaAc(g.dataset.z); }); $('#cizim').addEventListener(ka, e => { if (e.target.closest('[data-z]')) { halkaAc(null); if (sc) semaCiz(durum(sc, t)); } }); }
$('#sec').addEventListener('change', e => sec(e.target.value));
document.addEventListener('keydown', e => { if (e.target.closest('select,input') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight') $('#ileri').click(); else if (e.key === 'ArrowLeft') $('#geri').click(); else if (e.key === ' ' && !e.target.closest('button,a')) $('#oynat').click(); else return; e.preventDefault(); });
function boy() { try { parent.postMessage({fsSenaryoH: document.documentElement.scrollHeight}, '*'); } catch {} }
let gen = 0; new ResizeObserver(() => { if (sc && innerWidth !== gen) { gen = innerWidth; semaKur(); kayitKur(); ciz(0); } boy(); }).observe(document.body);
new IntersectionObserver(L => { gorunur = L[0].isIntersecting; }).observe($('#ust'));
addEventListener('message', e => { if (e.source === parent && e.data && e.data.fsSenaryo && SENARYO.some(s => s.id === e.data.fsSenaryo)) sec(e.data.fsSenaryo); });

sec(location.hash.slice(1), false); ciz(0); requestAnimationFrame(kare); window.__senaryo = {SENARYO, sec, adim, zamanla, anlik(id, k) { if (sc.id !== id) sec(id, false); oyn = false; adim(k, true); G.bak(sc.ev[i].c, 0); for (let q = 0; q < 4; q++) ciz(1); }, hazir: false, get G() { return G; }, get durum() { return {i, t, mod, oyn}; }};
(async () => {
  const yaz = k => { $('#yukle b').style.width = Math.round(k * 100) + '%'; };
  try { if (!window.ORNEK) throw new Error('Araç verileri eksik.'); const {kur} = await import('./senaryo-sahne.js'), dusuk = innerWidth < 700 || matchMedia('(pointer: coarse)').matches; const g = await kur($('#c'), {dusuk, ilerle: yaz}); g.boyut(); g.sec(sc); await g.derle(); G = g; }
  catch (e) { console.error(e); window.senaryoYukleme.hata('3B görüntü açılamadı. Bağlantıyı ve WebGL desteğini kontrol edin. Adımlar ve devre şeması kullanılabilir.'); return; }
  $('#sahne').classList.add('hazir'); window.senaryoYukleme.bitti(); $('#saat').hidden = $('#olcu').hidden = false; sec(sc.id); window.__senaryo.hazir = true;
})();
