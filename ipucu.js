'use strict';
// Hover / tap explanations for terms from window.SOZLUK.
// IPUCU.isaretle(root, scope) marks the first use of each term inside every
// element matching scope (or once in root) with <abbr class="k">.
{
const SZ = window.SOZLUK || [];
const AM = new Map(SZ.filter(x => !x[3]).map(x => [x[0], x]));
const KM = new Map(SZ.filter(x => x[3]).map(x => [x[0].toLowerCase(), x]));
const L = 'A-Za-z0-9ÇĞİÖŞÜçğıöşüÂâÎîÛû';
const kac = s => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
const liste = a => a.sort((x, y) => y.length - x.length).map(kac).join('|');
const reA = new RegExp(`(^|[^${L}])(${liste([...AM.keys()])})(?![${L}]|-[A-ZÇĞİÖŞÜ][a-zçğıöşü])`, 'g'); // not in names such as CAT-Racing
const reK = new RegExp(`(^|[^${L}])(${liste(SZ.filter(x => x[3]).map(x => x[0]))})([${L}']*)`, 'gi');
const ATLA = 'a,abbr,cite,button,summary,h1,h2,h3,code,script,style,textarea,input,time,svg,#abpop,.kural';

function isaretle(root, scope) {
  if (!root || !SZ.length) return;
  const goruldu = new Map();
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT,
    {acceptNode: n => n.parentElement.closest(ATLA) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  const nodes = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  for (const n of nodes) {
    const k = (scope && n.parentElement.closest(scope)) || root;
    if (!goruldu.has(k)) goruldu.set(k, new Set());
    const set = goruldu.get(k), s = n.nodeValue, bul = [];
    for (const [re, tip] of [[reA, 'a'], [reK, 'w']]) {
      re.lastIndex = 0;
      for (let m; (m = re.exec(s));) {
        const bas = m.index + m[1].length, metin = tip === 'a' ? m[2] : m[2] + m[3];
        bul.push({bas, son: bas + metin.length, id: tip + ':' + (tip === 'a' ? m[2] : m[2].toLowerCase()), metin});
        if (re.lastIndex <= m.index) re.lastIndex = m.index + 1;
      }
    }
    if (!bul.length) continue;
    bul.sort((a, b) => a.bas - b.bas || b.son - a.son);
    const frag = document.createDocumentFragment();
    let poz = 0, degisti = false;
    for (const b of bul) {
      if (b.bas < poz || set.has(b.id)) continue;
      set.add(b.id); degisti = true;
      frag.append(s.slice(poz, b.bas));
      const el = document.createElement('abbr');
      el.className = 'k'; el.tabIndex = 0; el.dataset.k = b.id; el.textContent = b.metin;
      frag.append(el);
      poz = b.son;
    }
    if (degisti) { frag.append(s.slice(poz)); n.replaceWith(frag); }
  }
}
function kayit(id) {
  if (id.startsWith('w:')) return KM.get(id.slice(2));
  return AM.get(id.startsWith('a:') ? id.slice(2) : id);
}
const stil = document.createElement('style');
stil.textContent = `abbr.k{text-decoration:underline dotted;text-decoration-color:color-mix(in srgb,currentColor 55%,transparent);text-underline-offset:3px;cursor:help}
abbr.k:hover,abbr.k:focus-visible{background:light-dark(#fff2c6,#4a3a10);outline:none;border-radius:3px}
#abpop{position:fixed;z-index:50;background:#15171a;color:#fff;border-radius:10px;padding:10px 14px;font:15px/1.45 "Segoe UI",Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none}
#abpop i{color:#ffd27a}#abpop div{margin-top:4px}`;
document.head.append(stil);
let pop = null, acik = null;
function goster(el) {
  const x = kayit(el.dataset.k || '');
  if (!x) return;
  if (!pop) { pop = document.createElement('div'); pop.id = 'abpop'; pop.setAttribute('role', 'tooltip'); document.body.append(pop); }
  pop.replaceChildren();
  const b = document.createElement('b'); b.textContent = x[0];
  const i = document.createElement('i'); i.textContent = x[1];
  const d = document.createElement('div'); d.textContent = x[2];
  pop.append(b, ' · ', i, d);
  pop.hidden = false; acik = el;
  const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
  pop.style.width = w + 'px';
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px';
  const h = pop.offsetHeight;
  pop.style.top = (r.bottom + 6 + h < innerHeight ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + 'px';
}
function gizle() { if (pop) pop.hidden = true; acik = null; }
document.addEventListener('mouseover', e => { const k = e.target.closest && e.target.closest('abbr.k'); if (k) goster(k); });
document.addEventListener('mouseout', e => { const k = e.target.closest && e.target.closest('abbr.k'); if (k && !k.contains(e.relatedTarget)) gizle(); });
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('abbr.k')) goster(e.target); });
document.addEventListener('focusout', e => { if (e.target.matches && e.target.matches('abbr.k')) gizle(); });
document.addEventListener('click', e => {
  const k = e.target.closest && e.target.closest('abbr.k');
  if (k) { e.preventDefault(); e.stopPropagation(); goster(k); return; }
  gizle();
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') gizle(); });
addEventListener('scroll', gizle, {passive: true});
addEventListener('hashchange', gizle);
window.IPUCU = {isaretle, kayit};
}
