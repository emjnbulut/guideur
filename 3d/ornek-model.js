'use strict';
// Parametric 3D models of the example cars. Wheelbase, tracks, tyre size, width, length and height are the
// teams' own numbers (../arac-veri.js). Shapes were fitted to the teams' published FSG renders
// (araclar/foto_kamera.py solves the camera, araclar/foto_olc.py measures points). Shapes per car: ornek-arac.js.
// Frame: metres, x forward (rear axle = 0), y left, z up.
window.ORNEK = (() => {
const PI = Math.PI, IKI = [1, -1];

// ---------- small maths ----------
function pchip(t, v) { // monotone cubic interpolation
  const n = t.length, h = [], d = [], m = [];
  for (let i = 0; i < n - 1; i++) { h.push(t[i + 1] - t[i] || 1e-9); d.push((v[i + 1] - v[i]) / h[i]); }
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m.push(0);
    else { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m.push((a + b) / (a / d[i - 1] + b / d[i])); }
  }
  m.push(d[n - 2]);
  return q => {
    let i = 0; while (i < n - 2 && q > t[i + 1]) i++;
    const s = Math.min(1, Math.max(0, (q - t[i]) / h[i])), s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * v[i] + (s3 - 2 * s2 + s) * h[i] * m[i] + (3 * s2 - 2 * s3) * v[i + 1] + (s3 - s2) * h[i] * m[i + 1];
  };
}
const lerp = (a, b, t) => a + (b - a) * t;

// Light studio for the reflections: a grey room with large soft boxes, like the ones car renders are lit with.
function studyo(T) {
  const s = new T.Scene(), isik = (g, p, d, renk = [1, 1, 1]) => { const o = new T.Mesh(new T.BoxGeometry(...d), new T.MeshBasicMaterial({color: new T.Color(...renk).multiplyScalar(g)})); o.position.set(...p); s.add(o); };
  const oda = new T.Mesh(new T.SphereGeometry(12, 40, 24), new T.MeshBasicMaterial({side: T.BackSide, vertexColors: true})), y = oda.geometry.attributes.position, r = []; for (let i = 0; i < y.count; i++) { const u = y.getY(i) / 12, k = u < -.02 ? .5 : .3 + .5 * Math.max(0, u); r.push(k, k, k * 1.02); } oda.geometry.setAttribute('color', new T.Float32BufferAttribute(r, 3)); s.add(oda);
  isik(9, [.5, 7, 0], [7, .1, 2.2]); isik(4, [0, 5.5, -6], [8, 1.6, .1]); isik(3.2, [0, 5, 6.5], [8, 1.2, .1]); isik(6, [8, 3.2, -3], [.1, 3.4, 1.6]); isik(3, [-8, 3.4, 2.5], [.1, 2.6, 3]); isik(5, [5.5, 2.2, 7], [2, 3, .1]);
  return s;
}

function kur(T, id, V, tanim) {
  const mm = x => x / 1000;
  const O = {dm: mm(V.dm), iz1: mm(V.iz1), iz2: mm(V.iz2), boy: mm(V.boy), en: mm(V.en), yuk: mm(V.yuk),
    R1: mm(tanim.lastik ? tanim.lastik[0] : V.lastik) / 2, R2: mm(tanim.lastik ? tanim.lastik[1] : V.lastik) / 2, W1: .2, W2: .2, ...(tanim.olcu || {})};
  const kok = new T.Group(), arac = new T.Group(); kok.add(arac); arac.rotation.x = -PI / 2;
  const P = {}, dokular = [], V3 = (x, y, z) => new T.Vector3(x, y, z);

  // ---------- textures and finishes ----------
  function tuval(w, h, ciz) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; dokular.push(t); return t;
  }
  function karo(boy, w, h, ciz) { const t = tuval(w, h, ciz); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / boy, 1 / boy); return t; }
  // 2x2 twill: every tow runs over two and under two, which gives the diagonal lines of carbon cloth
  const orgu = (q, n, a, acik, koyu) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const ust = (i + j) % 4 < 2, g = ust ? q.createLinearGradient(i * a, 0, (i + 1) * a, 0) : q.createLinearGradient(0, j * a, 0, (j + 1) * a); g.addColorStop(0, koyu); g.addColorStop(.5, ust ? acik : koyu); g.addColorStop(1, koyu); q.fillStyle = g; q.fillRect(i * a, j * a, a, a); } };
  const kumas = karo(.024, 96, 96, q => orgu(q, 8, 12, '#ffffff', '#8f949b'));
  const desen = document.createElement('canvas'); desen.width = desen.height = 32; orgu(desen.getContext('2d'), 8, 4, '#33363b', '#1a1c1f');
  const M = {};
  const boya = (renk, metal = .08, puruz = .42, ek = {}) => {
    const k = renk + '|' + metal + '|' + puruz + '|' + Object.keys(ek).join();
    return M[k] || (M[k] = new T.MeshPhysicalMaterial({color: renk, metalness: metal, roughness: puruz, side: T.DoubleSide, ...ek}));
  };
  const parlak = tanim.mat ? {clearcoat: .3, clearcoatRoughness: .42} : {clearcoat: .8, clearcoatRoughness: .13};
  const mt = {
    karbon: boya(0x2b2d31, .1, .52, {map: kumas, ...parlak}), mat: boya(0x1d1f22, .05, .62, {map: kumas}), siyah: boya(0x15171a, .15, .42),
    lastik: boya(0x1c1d1f, 0, .74), sirt: boya(0x222325, 0, .93), koyu: boya(0x08090b, .1, .6), celik: boya(0x777f88, .85, .32), alu: boya(0xc9ced4, .88, .28), krom: boya(0xeef1f5, 1, .13),
    boru: boya(0x1c1f24, .35, .34), kirmizi: boya(0xd0202a, .1, .36), turuncu: boya(0xff7a12, .05, .42), sari: boya(0xf2c012, .05, .45), mavi: boya(0x1f6fd6, .1, .4),
    kart: boya(0x176b52, .05, .6), beyaz: boya(0xf1f3f5, .05, .36), kopuk: boya(0x22242a, 0, .95), hucre: boya(0xb8c0c8, .35, .45), altin: boya(0xd9a441, .85, .28), kemer: boya(tanim.kemer ? tanim.kemer[0] : 0x1f2124, 0, .72), etiket: boya(tanim.kemer ? tanim.kemer[1] : 0x3a3d42, 0, .7), hortum: boya(0x101113, .1, .5)
  };
  if (tanim.dama) mt.dama = boya(0xffffff, .15, .42, {map: karo(.056, 128, 128, q => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const a = (i + j) % 2, g = a ? q.createLinearGradient(i * 64, 0, i * 64 + 64, 0) : q.createLinearGradient(0, j * 64, 0, j * 64 + 64), [k, o] = a ? ['#17191c', '#25282c'] : ['#2f3338', '#41464c']; g.addColorStop(0, k); g.addColorStop(.5, o); g.addColorStop(1, k); q.fillStyle = g; q.fillRect(i * 64, j * 64, 64, 64); } }), ...parlak});
  const renkli = (r) => boya(r, .08, .32, parlak);

  // ---------- parts ----------
  // kaynak: 'foto' (seen in the team's render), 'veri' (stated by the team), 'tahmin' (typical place)
  function parca(id, ad, dep, kaynak, patlat = [0, 0, 0], metin = '') {
    if (P[id]) return P[id];
    const g = new T.Group(); g.userData = {id, ad, dep, kaynak, patlat, metin}; arac.add(g); return P[id] = g;
  }
  function ag(g, geo, m, p) { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = true; if (p) o.position.set(...p); g.add(o); return o; }
  const kup = new T.BoxGeometry(), sil = {};
  function kutu(g, m, p, d, donus = [0, 0, 0]) { const o = ag(g, kup, m, p); o.scale.set(...d); o.rotation.set(...donus); return o; }
  function yumusak(g, m, p, d, r = .012, donus = [0, 0, 0]) { // box with rounded vertical edges and a small bevel
    const [l, w, h] = d; r = Math.min(r, l * .48, w * .48); const b = Math.min(r * .5, h * .3), s = new T.Shape(), a = l / 2 - b, c = w / 2 - b, k = Math.max(.0005, r - b);
    s.moveTo(-a + k, -c); s.lineTo(a - k, -c); s.quadraticCurveTo(a, -c, a, -c + k); s.lineTo(a, c - k); s.quadraticCurveTo(a, c, a - k, c); s.lineTo(-a + k, c); s.quadraticCurveTo(-a, c, -a, c - k); s.lineTo(-a, -c + k); s.quadraticCurveTo(-a, -c, -a + k, -c);
    const o = ag(g, new T.ExtrudeGeometry(s, {depth: h - 2 * b, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 5}).translate(0, 0, -h / 2 + b), m, p); o.rotation.set(...donus); return o;
  }
  function silindir(g, m, p, r, l, eksen = 'y', n = 28, r2 = r) {
    const k = n + '|' + (r2 / r).toFixed(3), geo = sil[k] || (sil[k] = new T.CylinderGeometry(r2 / r, 1, 1, n));
    const o = ag(g, geo, m, p); o.scale.set(r, l, r); if (eksen === 'z') o.rotation.x = PI / 2; if (eksen === 'x') o.rotation.z = -PI / 2; return o;
  }
  function boru(g, m, a, b, r, n = 12) {
    const A = V3(...a), B = V3(...b), o = ag(g, sil['b' + n] || (sil['b' + n] = new T.CylinderGeometry(1, 1, 1, n)), m); o.position.lerpVectors(A, B, .5);
    o.scale.set(r, A.distanceTo(B), r); o.quaternion.setFromUnitVectors(V3(0, 1, 0), B.sub(A).normalize()); return o;
  }
  function hortum(g, m, pts, r, n = 40, kapali = false, yan = 10, tip = 'centripetal') { return ag(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V3(...p)), kapali, tip), n, r, yan, kapali), m); }
  function yay(g, m, a, b, r, tel = .0032, tur = 8) { // coil spring between two points
    const A = V3(...a), B = V3(...b), e = B.clone().sub(A), u = e.clone().normalize(), v = Math.abs(u.z) < .9 ? V3(0, 0, 1).cross(u).normalize() : V3(1, 0, 0), w = u.clone().cross(v), pts = [];
    for (let i = 0; i <= tur * 12; i++) { const t = i / (tur * 12), a = i / 12 * 2 * PI; pts.push(A.clone().addScaledVector(e, t).addScaledVector(v, r * Math.cos(a)).addScaledVector(w, r * Math.sin(a))); }
    ag(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts), tur * 12, tel, 6), m);
  }
  function amortisor(g, a, b, renk = mt.kirmizi, r = .02) { // damper with coil spring, spring seats, rod eyes and a side reservoir
    const L = t => a.map((v, i) => lerp(v, b[i], t)); boru(g, mt.siyah, L(.05), L(.56), r * .58, 22); boru(g, mt.altin, L(.4), L(.57), r * .62, 22); boru(g, mt.krom, L(.5), L(.95), r * .28, 14); yay(g, renk, L(.2), L(.84), r, .0034, 7);
    for (const [t, m] of [[.175, mt.alu], [.86, mt.alu]]) boru(g, m, L(t - .016), L(t + .016), r * 1.16, 26); boru(g, mt.siyah, L(.13), L(.158), r * 1.05, 26);
    for (const p of [a, b]) { const o = ag(g, sil.top || (sil.top = new T.SphereGeometry(1, 20, 14)), mt.krom, p); o.scale.setScalar(r * .5); } const u = V3(...b).sub(V3(...a)).normalize(), v = Math.abs(u.z) > .9 ? V3(1, 0, 0) : V3(u.y, -u.x, 0).normalize().multiplyScalar(-1), y = t => { const p = L(t); return [p[0] + v.x * r * 1.5, p[1] + v.y * r * 1.5, p[2] + r * .25]; };
    boru(g, mt.siyah, y(.06), y(.34), r * .42, 18); boru(g, renk, y(.335), y(.36), r * .44, 18); boru(g, mt.alu, L(.09), y(.09), r * .25, 10);
  }
  function izgara(rows, kapali) { // grid of [x,y,z] rows -> smooth surface with metre UVs
    const n = rows.length, m = rows[0].length, pos = [], uv = [], ix = [];
    let su = 0; rows.forEach((r, i) => {
      if (i) su += Math.hypot(...[0, 1, 2].map(k => r[m >> 1][k] - rows[i - 1][m >> 1][k])); let sv = 0;
      r.forEach((p, j) => { if (j) sv += Math.hypot(...[0, 1, 2].map(k => p[k] - r[j - 1][k])); pos.push(...p); uv.push(su, sv);
        if (i && j) { const a = (i - 1) * m + j - 1, b = a + 1, c = i * m + j - 1, d = c + 1; ix.push(a, b, d, a, d, c); } });
    });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    if (kapali) { const N = g.attributes.normal; for (let i = 0; i < n; i++) { const a = i * m, b = a + m - 1, v = V3().fromBufferAttribute(N, a).add(V3().fromBufferAttribute(N, b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } }
    return g;
  }
  // Outline with optional corner radii: [x, z, radius]
  function sekil(pts) {
    const s = new T.Shape(), n = pts.length, K = pts.map((p, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), r = Math.min(p[2] || 0, la * .49, lb * .49);
      return [[p[0] + (a[0] - p[0]) * r / la, p[1] + (a[1] - p[1]) * r / la], p, [p[0] + (b[0] - p[0]) * r / lb, p[1] + (b[1] - p[1]) * r / lb], r];
    });
    s.moveTo(...K[0][2]); for (let i = 1; i <= n; i++) { const k = K[i % n]; s.lineTo(...k[0]); if (k[3]) s.quadraticCurveTo(k[1][0], k[1][1], ...k[2]); } return s;
  }
  // ---------- painting in car coordinates ----------
  // H: a(x, z) = distance across the surface in metres, px(x, a) = canvas point, olc(x) = [px per metre along x, across].
  function resim(kutuXZ, olcek, yan, ciz) { // flat plate, z up. yan = +1: seen from the left, -1: from the right
    const [x0, x1, z0, z1] = kutuXZ, w = Math.ceil((x1 - x0) * olcek), h = Math.ceil((z1 - z0) * olcek), sx = w / (x1 - x0), sz = h / (z1 - z0);
    return tuval(w, h, q => { const b = kalem(q, {duz: true, a: (x, z) => -z, px: (x, a) => [(x - x0) * sx, h + (a + z0) * sz], olc: () => [sx, sz]}, yan, w, h); b.zemin('karbon'); ciz(b); });
  }
  function kalem(q, H, yan, w, h) {
    let orta; const boyar = r => r === 'karbon' ? (orta || (orta = q.createPattern(desen, 'repeat'))) : r;
    const sik = (p, kapali) => { // the body map is not linear: cut straight lines into short steps
      const r = [], n = p.length - (kapali ? 0 : 1); for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % p.length], k = H.duz ? 1 : Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .015)); for (let j = 0; j < k; j++) r.push([lerp(a[0], b[0], j / k), lerp(a[1], b[1], j / k)]); }
      if (!kapali) r.push(p[p.length - 1]); return r; };
    const yumus = p => { if (p.length < 3) return sik(p); const r = [p[0]]; let s = p[0]; // rounded polyline
      for (let i = 1; i < p.length - 1; i++) { const e = i === p.length - 2 ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; for (let j = 1; j <= 12; j++) { const t = j / 12, u = 1 - t; r.push([0, 1].map(k => u * u * s[k] + 2 * u * t * p[i][k] + t * t * e[k])); } s = e; } return r; };
    const yaz = (r, L) => { q.beginPath(); L.forEach((c, i) => i ? q.lineTo(...c) : q.moveTo(...c)); q.closePath(); q.fillStyle = boyar(r); q.fill(); };
    const serit = (r, kal, c) => { // line with its width in metres on the surface
      const A = c.map(([x, z]) => [x, H.a(x, z)]), U = [], D = []; A.forEach((p, i) => { const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], dx = b[0] - a[0], da = b[1] - a[1], l = Math.hypot(dx, da) || 1, nx = -da / l * kal / 2, na = dx / l * kal / 2; U.push(H.px(p[0] + nx, p[1] + na)); D.push(H.px(p[0] - nx, p[1] - na)); }); yaz(r, [...U, ...D.reverse()]); };
    const nokta = p => H.px(p[0], H.a(p[0], p[1]));
    return {q, yan,
      zemin(r) { q.fillStyle = boyar(r); q.fillRect(0, 0, w, h); },
      alan(r, p) { yaz(r, sik(p, true).map(nokta)); },
      bant(r, ust, alt) { yaz(r, [...yumus(ust), ...sik([ust[ust.length - 1], alt[alt.length - 1]]), ...yumus(alt).reverse()].map(nokta)); },
      cizgi(r, kal, p) { serit(r, kal, yumus(p)); },
      kirik(r, kal, p) { serit(r, kal, sik(p)); },
      derz(p) { const c = sik(p); serit('rgba(0,0,0,.75)', .0028, c); serit('rgba(255,255,255,.10)', .0016, c.map(([x, z]) => [x - .0022, z])); }, // panel gap
      vida(...L) { for (const [x, z] of L) { const [X, Y] = nokta([x, z]), [sx, sa] = H.olc(x); q.save(); q.translate(X, Y); q.scale(sx, sa); for (const [c, r] of [['rgba(0,0,0,.6)', .0052], ['#8d949b', .0038], ['#4a4f55', .0016]]) { q.beginPath(); q.arc(0, 0, r, 0, 2 * PI); q.fillStyle = c; q.fill(); } q.restore(); } },
      yazi(t, x, z, hh, r, {kalin = 800, egim = 0, italik = '', en = 1} = {}) { const [X, Y] = nokta([x, z]), [sx, sa] = H.olc(x); q.save(); q.translate(X, Y); q.scale(yan > 0 ? -1 : 1, 1); q.rotate(-egim * PI / 180); q.scale(hh * sx / 72 * en, hh * sa / 72); q.fillStyle = boyar(r); q.font = `${italik} ${kalin} 100px "Arial Narrow", Arial, sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, 0, 4); q.restore(); }
    };
  }
  // Vertical plate (endplate, fence). y = centre plane, painted skin on the outer face.
  function levha(g, m, y, t, pts, ciz, delik) {
    const s = sekil(pts); for (const d of delik || []) s.holes.push(sekil(d)); const f = Math.min(.0011, t * .22), geo = new T.ExtrudeGeometry(s, {depth: t - 2 * f, bevelThickness: f, bevelSize: f, bevelSegments: 1, curveSegments: 14}); ag(g, geo, m, [0, y + t / 2 - f, 0]).rotation.x = PI / 2;
    if (!ciz) return; const X = pts.map(p => p[0]), Z = pts.map(p => p[1]), k = [Math.min(...X), Math.max(...X), Math.min(...Z), Math.max(...Z)], yan = Math.sign(y);
    const sg = new T.ShapeGeometry(s, 14), uv = sg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - k[0]) / (k[1] - k[0]), (uv.getY(i) - k[2]) / (k[3] - k[2]));
    const o = ag(g, sg, new T.MeshPhysicalMaterial({map: resim(k, 900, yan, ciz), roughness: .36, metalness: .08, side: T.DoubleSide, ...parlak}), [0, y + yan * (t / 2 + .0007), 0]); o.rotation.x = PI / 2; o.castShadow = false;
  }
  function boyali(g, geo, k, yan, ciz) { // side view paint on any surface, k = [x0, x1, z0, z1]
    const a = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < a.count; i++) uv.setXY(i, (a.getX(i) - k[0]) / (k[1] - k[0]), (a.getZ(i) - k[2]) / (k[3] - k[2]));
    return ag(g, geo, new T.MeshPhysicalMaterial({map: resim(k, 800, yan, ciz), roughness: .38, metalness: .08, side: T.DoubleSide, ...parlak}));
  }
  function etiket(g, [a, b, c, d], t, renk) { // corners seen from the reading side: lower left, lower right, upper right, upper left
    const u = Math.hypot(...a.map((v, i) => v - b[i])), h = Math.hypot(...a.map((v, i) => v - d[i])), w = Math.min(2048, Math.round(160 * u / h)), geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); geo.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); geo.setIndex([0, 1, 2, 0, 2, 3]); geo.computeVertexNormals();
    ag(g, geo, new T.MeshStandardMaterial({map: tuval(w, 160, q => { q.fillStyle = renk; q.font = '700 118px Arial, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, w / 2, 88, w * .97); }), transparent: true, roughness: .5, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2})).castShadow = false;
  }
  // Bolt heads on a plate: y = outer face, yan = side they point to
  function civata(g, y, yan, L, r = .0042, m = mt.krom) { for (const [x, z] of L) { silindir(g, m, [x, y + yan * .0012, z], r, .003, 'y', 10, r * .8); } }
  // Profile in the XZ plane (open polyline), thickened and extruded from y0 to y1: floors, ramps, flaps.
  function profil(g, m, pts, y0, y1, t = .005, duz = false) {
    let p = pts; if (!duz && pts.length > 2) { const c = new T.CatmullRomCurve3(pts.map(a => V3(a[0], 0, a[1])), false, 'centripetal'); p = c.getPoints(pts.length * 7).map(v => [v.x, v.z]); }
    const U = [], A = []; p.forEach((a, i) => { const b = p[Math.min(p.length - 1, i + 1)], c = p[Math.max(0, i - 1)], dx = b[0] - c[0], dz = b[1] - c[1], l = Math.hypot(dx, dz) || 1; U.push([a[0] - dz / l * t / 2, a[1] + dx / l * t / 2]); A.push([a[0] + dz / l * t / 2, a[1] - dx / l * t / 2]); });
    const s = new T.Shape([...U, ...A.reverse()].map(a => new T.Vector2(...a))), y = Math.max(y0, y1); return ag(g, new T.ExtrudeGeometry(s, {depth: Math.abs(y1 - y0), bevelEnabled: false}), m, [0, y, 0]).rotation.x = PI / 2;
  }
  // Horizontal plate, outline in XY.
  function yatay(g, m, z, t, pts, ayna = 1) { ag(g, new T.ExtrudeGeometry(sekil(ayna > 0 ? pts : pts.map(p => [p[0], -p[1], p[2]])), {depth: t, bevelEnabled: false, curveSegments: 12}), m, [0, 0, z - t / 2]); }
  // Wing through sections {y, x, z (leading edge), c chord, a angle, k camber, t thickness}. The belly points down: downforce.
  function kanat(g, m, K, n = 14) {
    const U = Array.from({length: n + 1}, (_, i) => (1 - Math.cos(PI * i / n)) / 2);
    const rows = K.map(s => {
      const {y, x, z, c, a = 0, k = .08, t = .1} = s, ca = Math.cos(a * PI / 180), sa = Math.sin(a * PI / 180);
      const nk = (u, taraf) => { const kal = 5 * t * c * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4), h = -4 * k * c * u * (1 - u) * (1.25 - .5 * u) + taraf * kal; return [x - (u * c * ca - h * sa), y, z + u * c * sa + h * ca]; };
      return [...U.slice().reverse().map(u => nk(u, 1)), ...U.slice(1).map(u => nk(u, -1))];
    });
    ag(g, izgara(rows), m);
    if (K[0].gur) ag(g, izgara(K.map(({y, x, z, c, a = 0}) => { const q = a * PI / 180, X = x - c * Math.cos(q), Zt = z + c * Math.sin(q); return [[X, y, Zt], [X + K[0].gur * Math.sin(q), y, Zt + K[0].gur * Math.cos(q)]]; })), m);
    for (const r of [rows[0], rows[rows.length - 1]]) { const pos = [], ix = []; r.forEach((p, i) => { pos.push(...p); const j = r.length - 1 - i; if (i < n) ix.push(i, i + 1, j - 1, i, j - 1, j); }); const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); cg.setAttribute('uv', new T.Float32BufferAttribute(new Array(r.length * 2).fill(0), 2)); cg.setIndex(ix); cg.computeVertexNormals(); ag(g, cg, m); }
  }
  const duzKanat = (g, m, y0, y1, s) => kanat(g, m, [{...s, y: y0}, {...s, y: y1}]);

  // ---------- bodywork ----------
  // tanim.govde: sections along the car [x, half width, top z, bottom z, widest z], front to back.
  // tanim.kesit: outline of the half section at a few x positions, from the top centre line to the bottom one:
  // [x, [u, v, r], ...] with u = share of the half width, v = +1 top, 0 widest point, -1 bottom, r = corner radius (m).
  function kabuk(ist, kesit) {
    const t = [0]; ist.forEach((s, i) => { if (i) { const p = ist[i - 1]; t.push(t[i - 1] + Math.hypot(s[0] - p[0], s[1] - p[1], s[2] - p[2], s[3] - p[3])); } });
    const F = [0, 1, 2, 3, 4].map(k => pchip(t, ist.map(s => s[k]))), son = t[t.length - 1], kes = q => F.map(f => f(q));
    const qx = x => { let a = 0, b = son; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (F[0](m) > x) a = m; else b = m; } return (a + b) / 2; };
    const eks = kesit.map(k => -k[0]), n = kesit[0].length - 1, C = []; for (let i = 1; i <= n; i++) C.push([0, 1, 2].map(j => pchip(eks, kesit.map(k => k[i][j] ?? .02))));
    // outline points [y, z, distance from the top centre line]; the same number of points at every x
    function prof(q) {
      const [x, w, zt, zb, zm] = kes(q), P = [[0, zt, 0]], R = [];
      for (const c of C) { const u = c[0](-x), v = c[1](-x); P.push([u * w, v > 0 ? zm + v * (zt - zm) : zm + v * (zm - zb), c[2](-x)]); } P.push([0, zb, 0]);
      let s = P[0]; const duz = (b, k) => { for (let j = 1; j <= k; j++) R.push([lerp(s[0], b[0], j / k), lerp(s[1], b[1], j / k)]); s = b; }; R.push([0, zt]);
      for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], p = P[i], b = P[i + 1], la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1e-6, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1e-6, d = Math.min(p[2], la * .47, lb * .47), A = [0, 1].map(k => p[k] + (a[k] - p[k]) * d / la), E = [0, 1].map(k => p[k] + (b[k] - p[k]) * d / lb);
        duz(A, i === 1 ? 5 : 3); for (let j = 1; j <= 5; j++) { const f = j / 5, e = 1 - f; R.push([0, 1].map(k => e * e * A[k] + 2 * e * f * p[k] + f * f * E[k])); } s = E; }
      duz([0, zb], 4); let u = 0; R.forEach((p, i) => { if (i) u += Math.hypot(p[0] - R[i - 1][0], p[1] - R[i - 1][1]); p.push(u); }); return R;
    }
    const bul = (R, k, d, art) => { for (let i = 1; i < R.length; i++) if (art ? R[i][k] >= d : R[i][k] <= d) { const a = R[i - 1], b = R[i], f = Math.min(1, Math.max(0, (d - a[k]) / ((b[k] - a[k]) || 1e-9))); return [0, 1, 2].map(j => lerp(a[j], b[j], f)); } return R[R.length - 1]; };
    const ustZ = (x, y) => bul(prof(qx(x)), 0, Math.abs(y), true)[1], yanY = (x, z) => z >= kes(qx(x))[2] ? 0 : bul(prof(qx(x)), 1, z, false)[0];
    return {kes, qx, son, ustZ, yanY, ist, prof, bul};
  }
  function govde(g, B, kokpit, ciz, olcek = 900) {
    const {kes, qx, son, ist, prof, bul} = B, [k0, k1, ky, km = 3] = kokpit || [0, 0, 0], [kya, kyo] = [].concat(ky, ky), [kma, kmo] = [].concat(km, km);
    const acik = (x, w) => { if (!kokpit || x <= k0 || x >= k1) return 0; const u = (x - k0) / (k1 - k0), e = Math.abs(2 * u - 1), m = u < .5 ? kma : kmo; return Math.min(w * .955, lerp(kya, kyo, u) * (1 - e ** m) ** (1 / m)); };
    const Q = new Set(); for (let i = 0; i <= 90; i++) Q.add(son * i / 90); if (kokpit) for (const d of [0, .0004, .0015, .004, .009, .016, .026, .04, .06, .085]) { Q.add(qx(k1 - d)); Q.add(qx(k0 + d)); }
    const QS = [...Q].sort((a, b) => a - b), x0 = ist[ist.length - 1][0], x1 = ist[0][0], W = Math.min(2600, Math.ceil((x1 - x0) * olcek)), Hp = 768, sx = W / (x1 - x0), rim = [];
    // table for the painter: outline every ~2 cm
    const TB = Array.from({length: 129}, (_, i) => prof(qx(lerp(x0, x1, i / 128)))), ara = (x, f) => { const u = Math.min(127.999, Math.max(0, (x - x0) / (x1 - x0) * 128)), i = Math.floor(u); return lerp(f(TB[i]), f(TB[i + 1]), u - i); }, son1 = R => R[R.length - 1][2], tam = x => ara(x, son1);
    const px = (x, a) => [(x - x0) * sx, a / tam(x) * Hp], olc = x => [sx, Hp / tam(x)], hy = {a: (x, z) => ara(x, R => z >= R[0][1] ? 0 : bul(R, 1, z, false)[2]), px, olc}, hu = {a: (x, y) => ara(x, R => bul(R, 0, y, true)[2]), px, olc};
    for (const yan of IKI) {
      const uv = [], rows = QS.map(q => {
        const R = prof(q), [x, w] = kes(q), yo = acik(x, w), T1 = son1(R); let P = R, c = null;
        if (yo > 0) { c = bul(R, 0, yo, true); let gecti = false; P = R.map(p => { if (!gecti && p[0] >= yo) gecti = true; return gecti ? p : c; }); rim.push([yan, x, c[0], c[1]]); }
        return P.map(p => { uv.push((x - x0) / (x1 - x0), 1 - p[2] / T1); return [x, yan * p[0], p[1]]; });
      });
      const geo = izgara(rows), N = geo.attributes.normal, m = rows[0].length; geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      rows.forEach((r, i) => { for (const j of [0, m - 1]) if (Math.abs(r[j][1]) < 1e-6) { const k = i * m + j, l = Math.hypot(N.getX(k), N.getZ(k)) || 1; N.setXYZ(k, N.getX(k) / l, 0, N.getZ(k) / l); } }); // no seam along the centre line
      const mal = new T.MeshPhysicalMaterial({map: tuval(W, Hp, q => { const b = kalem(q, hy, yan, W, Hp); b.ust = kalem(q, hu, yan, W, Hp); b.zemin('karbon'); ciz(b); if (tanim.kenarYazi) { const [t, x, hh, renk, ek] = tanim.kenarYazi, ag2 = X => bul(prof(qx(X)), 0, acik(X, kes(qx(X))[1]), true)[1], e = (ag2(x + .15) - ag2(x - .15)) / .3; b.yazi(t, x, ag2(x) - hh * .5 - .03, hh, renk, {egim: yan * Math.atan(e) * 180 / PI, ...ek}); } }), roughness: .4, metalness: .08, side: T.DoubleSide, ...parlak});
      ag(g, geo, mal).userData.kabuk = true;
      for (const [i, d] of [[0, 1], [rows.length - 1, -1]]) { const r = rows[i], z = (r[0][2] + r[m - 1][2]) / 2, u = i ? 0 : 1, cg = izgara([r, r.map(p => [p[0] + d * .001, 0, z])]), a = cg.attributes.uv; for (let j = 0; j < m; j++) { a.setXY(j, u, uv[(i * m + j) * 2 + 1]); a.setXY(m + j, u, .5); } ag(g, cg, d > 0 ? mal : mt.karbon).userData.kabuk = true; }
    }
    if (kokpit) {
      const S = rim.filter(r => r[0] === 1).sort((a, b) => b[1] - a[1]), don = [...S.map(r => [r[1], r[2], r[3]]), ...S.slice().reverse().map(r => [r[1], -r[2], r[3]])].filter((p, i, L) => !i || Math.hypot(...p.map((v, k) => v - L[i - 1][k])) > .004);
      hortum(g, tanim.agiz ? boya(...tanim.agiz) : mt.siyah, don, tanim.agizR || .0055, 220, true, 8, 'catmullrom');
      const ic = S.map(([, x, y, z]) => { const zb = kes(qx(x))[3] + .03, Y = (f, zz) => Math.min(Math.max(0, y - .006) * f, Math.max(0, B.yanY(x, zz) - .012)), sat = [[1, 0], [1, .15], [1, .35], [1, .55], [.99, .75], [.94, .92], [.7, 1], [.35, 1]].map(([f, k]) => { const zz = lerp(z, zb, k); return [x, k ? Y(f, zz) : Math.max(0, y - .002), zz]; }); return [...sat, [x, 0, zb], ...sat.slice().reverse().map(p => [p[0], -p[1], p[2]])]; });
      ag(g, izgara(ic), tanim.icRenk ? boya(...tanim.icRenk) : mt.mat).userData.kabuk = true;
    }
  }
  // Text on top of the nose, readable from the front.
  function burunYazi(g, B, t, x, boyX, enY, renk) {
    const n = 14, rows = []; for (let i = 0; i <= n; i++) { const r = []; for (let j = 0; j <= n; j++) { const X = x + boyX * (i / n - .5), Y = enY * (j / n - .5); r.push([X, Y, B.ustZ(X, Y) + .0018]); } rows.push(r); }
    const geo = izgara(rows), uv = geo.attributes.uv; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) uv.setXY(i * (n + 1) + j, j / n, 1 - i / n);
    const h = 256, w = Math.round(256 * enY / boyX), dk = tuval(w, h, q => { q.fillStyle = renk; q.font = '800 230px "Arial Narrow", Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, w / 2, h / 2 + 12, w * .98); });
    const o = ag(g, geo, new T.MeshStandardMaterial({map: dk, transparent: true, roughness: .45, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2})); o.castShadow = false; o.userData.kabuk = true;
  }
  // Small winglet on the body side, usually just ahead of the push rod
  function kanatcik({x, z, c = .2, boy = .13, a = 4, m = mt.karbon, dus = .015}) {
    for (const s of IKI) { const y0 = B.yanY(x - c * .3, z) - .012; kanat(P.govde, m, [[0, 1.12, 0], [.35, 1, .1], [.7, .86, .45], [.92, .62, .8], [1, .3, 1]].map(([u, f, d]) => ({y: s * (y0 + boy * u), x: x - c * (1 - f) * .35, z: z - dus * d, c: c * f, a, k: .05, t: .11})), 10); }
  }

  // ---------- wheels, brakes ----------
  const yanak = {}; // sidewall lettering: tyre type and the outside diameter from the car data
  function yanakYazi(cap) {
    const r = tanim.lastikYazi === undefined ? '#54585e' : tanim.lastikYazi; if (!r) return null; if (yanak[cap]) return yanak[cap];
    const d = tuval(2048, 96, (q, w, h) => { q.fillStyle = r; q.font = '700 62px Arial, sans-serif'; q.textBaseline = 'middle'; q.textAlign = 'center'; for (const x of [.25, .75]) { q.fillText(`${tanim.disliLastik ? '' : 'SLICK  '}Ø ${Math.round(cap * 1000)} mm`, w * x, h / 2 + 3); } q.globalAlpha = .5; q.fillRect(0, 1, w, 2.5); q.fillRect(0, h - 4, w, 2.5); });
    return yanak[cap] = new T.MeshStandardMaterial({map: d, transparent: true, roughness: .7, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2});
  }
  function teker(s, on) {
    const R = on ? O.R1 : O.R2, W = on ? O.W1 : O.W2, x = on ? O.dm : 0, yc = s * (on ? O.iz1 : O.iz2) / 2, J = tanim.jant, ad = (on ? 'ön' : 'arka') + (s > 0 ? ' sol' : ' sağ'), jr = J.r || .137;
    const g = parca('teker' + (on ? 'O' : 'A') + (s > 0 ? 'L' : 'R'), 'Lastik ve jant', 'dinamik', 'veri', [0, s * .42, 0]); g.userData.yer = ad;
    const y = d => yc + s * d; // d: outward from the wheel centre plane
    const lathe = (p, m, n = 72) => ag(g, new T.LatheGeometry(p.map(a => new T.Vector2(a[0], a[1] * s)), n), m, [x, yc, R]);
    // tyre: bead, bulging sidewall, round shoulder, almost flat tread
    const H = R - jr, yarim = [[jr - .003, .43], [jr + .004, .452], [jr + H * .18, .476], [jr + H * .42, .498], [jr + H * .62, .5], [jr + H * .8, .478], [jr + H * .91, .438], [jr + H * .972, .385], [R - .0012, .32], [R, .2], [R, 0]].map(([r, d]) => V3(r, d * W, 0));
    const lp = new T.CatmullRomCurve3([...yarim, ...yarim.slice(0, -1).reverse().map(p => V3(p.x, -p.y, 0))], false, 'centripetal').getPoints(64).map(p => [p.x, p.y]); lathe(lp, mt.lastik, 96);
    if (tanim.disliLastik) { // treaded tyre: raised blocks in three rows
      const bl = 54; for (let i = 0; i < bl; i++) for (const [d, dw, ka] of [[-.3, .19, 0], [-.03, .24, .5], [.27, .21, .25]]) { const a = (i + ka) * 2 * PI / bl, L = 2 * PI * R / bl * .8, o = kutu(g, mt.sirt, [x + (R - .0012) * Math.cos(a), y(d * W), R + (R - .0012) * Math.sin(a)], [.005, dw * W * 1.1, L], [0, -a, 0]); o.rotateX((ka - .25) * .7); }
    } else lathe([[R + .0004, -W * .31], [R + .0009, -W * .15], [R + .0009, W * .15], [R + .0004, W * .31]], mt.sirt, 96);
    const ym = yanakYazi(R * 2); if (ym) { const U = lp.filter(p => p[1] > 0 && p[0] > jr + H * .3 && p[0] < jr + H * .74).map(p => [p[0], p[1] + .0008]).sort((a, b) => a[0] - b[0]), o = lathe(U, ym, 96), uv = o.geometry.attributes.uv; if (s > 0) for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); o.castShadow = false; }
    // rim barrel with a rolled outer lip
    const jm = J.govde ? boya(...J.govde) : mt.karbon, kol = boya(...(J.kol || [0x1b1d21, .4, .35]));
    lathe([[jr + .001, -W * .455], [jr + .006, -W * .465], [jr + .004, -W * .44], [jr - .012, -W * .4], [jr - .02, -W * .22], [jr - .021, W * .1], [jr - .014, W * .36], [jr - .006, W * .425], [jr + .0045, W * .442], [jr + .0065, W * .458], [jr + .003, W * .472], [jr - .004, W * .462]], jm);
    const d0 = J.derin ?? .045, ic = jr - .017, sek = (r0, r1, a0, a1) => { const p = new T.Shape(); p.absarc(0, 0, r1, a0, a1, false); if (a1 - a0 > 6.28) { const h = new T.Path(); h.absarc(0, 0, r0, 0, 2 * PI, true); p.holes.push(h); } else p.absarc(0, 0, r0, a1, a0, true); return p; };
    const yuz = (sh, m, d, t, f = Math.min(.0014, t * .3)) => { const o = ag(g, new T.ExtrudeGeometry(sh, {depth: t - 2 * f, bevelThickness: f, bevelSize: f, bevelOffset: -f, bevelSegments: 2, curveSegments: 14}), m, [x, y(d) + (s > 0 ? t - f : -f), R]); o.rotation.x = PI / 2; return o; };
    const cevre = (n, r, f, a0 = 0) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + a0; f([x + r * Math.cos(a), R + r * Math.sin(a)], a, i); } };
    if (J.tip === 'pencere') { // closed carbon disc with coloured windows
      yuz(sek(.03, ic, 0, 2 * PI), jm, d0, .007); yuz(sek(.112, ic - .002, 0, 2 * PI), jm, d0 + .006, .005); yuz(sek(.034, .072, 0, 2 * PI), jm, d0 + .006, .008);
      for (let i = 0; i < 10; i++) { const a = i * 2 * PI / 10; yuz(sek(.076, .11, a + .06, a + .33), boya(i < 7 ? J.renk[0] : J.renk[1], .1, .34, parlak), d0 + .0066, .003); yuz(sek(.076, .11, a + .37, a + .58), mt.koyu, d0 + .0066, .001, 0); }
      cevre(5, .053, ([a, b]) => { silindir(g, mt.celik, [a, y(d0 + .0155), b], .0052, .005, 'y', 6); });
    } else if (J.tip === 'koni') { const kp = boya(0xa9adb2, .92, .2); lathe([[ic + .002, W * .37], [ic - .006, W * .36], [.062, W * .17], [.05, W * .155], [.044, W * .155]], kp); lathe([[.05, W * .158], [.052, W * .2], [.047, W * .215], [.02, W * .215]], boya(0x33373c, .6, .35)); cevre(8, .092, ([a, b]) => silindir(g, mt.koyu, [a, y(W * .245), b], .0035, .003, 'y', 10)); }
    else if (J.tip === 'dolu' || J.tip === 'celik') { // dished disc wheel: vents all round, four nuts
      const n = J.n || 16; lathe([[ic + .004, d0 + .012], [ic - .008, d0 + .004], [ic - .028, d0 - .004], [ic - .046, d0 + .006], [.075, d0 + .014], [.066, d0 + .004], [.03, d0 + .004]], kol, 96);
      cevre(n, ic - .029, ([a, b], f) => { const o = J.tip === 'celik' ? silindir(g, mt.koyu, [a, y(d0 - .0025), b], .0105, .003, 'y', 18) : kutu(g, mt.koyu, [a, y(d0 - .002), b], [.03, .004, .011], [0, -f, 0]); return o; });
      cevre(4, .05, ([a, b]) => { silindir(g, mt.krom, [a, y(d0 + .012), b], .0095, .018, 'y', 6); silindir(g, mt.celik, [a, y(d0 + .021), b], .005, .008, 'y', 12); }, PI / 4);
    } else { // spokes
      const n = J.n || 6, w0 = J.w0 || .024, w1 = J.w1 || .016, rr = J.r1 || ic;
      for (let i = 0; i < n; i++) for (const c of J.cift ? [-.13, .13] : [0]) { const a = i * 2 * PI / n + PI / 2, a1 = a + c * 1.6, u = [Math.cos(a), Math.sin(a)], v = [Math.cos(a1), Math.sin(a1)], p = new T.Shape(), r0 = .028; p.moveTo(u[0] * r0 - u[1] * w0 / 2, u[1] * r0 + u[0] * w0 / 2); p.lineTo(v[0] * rr - v[1] * w1 / 2, v[1] * rr + v[0] * w1 / 2); p.lineTo(v[0] * rr + v[1] * w1 / 2, v[1] * rr - v[0] * w1 / 2); p.lineTo(u[0] * r0 + u[1] * w0 / 2, u[1] * r0 - u[0] * w0 / 2); yuz(p, kol, d0, .014, .0024); }
      if (J.r1) { yuz(sek(J.r1 - .004, ic, 0, 2 * PI), jm, d0 - .005, .008); cevre(n * (J.cift ? 2 : 1), J.r1 + .006, ([a, b]) => { silindir(g, mt.krom, [a, y(d0 + .005), b], .0055, .008, 'y', 6); silindir(g, mt.celik, [a, y(d0 + .01), b], .003, .006, 'y', 10); }, PI / 2 + .1); } else yuz(sek(ic - .012, ic + .001, 0, 2 * PI), kol, d0 - .002, .012);
      yuz(sek(.012, .036, 0, 2 * PI), kol, d0 - .001, .016);
    }
    // hub and centre nut
    const gr = J.gobek || [.026, .05], gm = J.gobekRenk ? boya(...J.gobekRenk) : mt.alu, gy = d0 + gr[1] - .01;
    silindir(g, gm, [x, y(d0 + gr[1] / 2 - .01), R], gr[0], gr[1], 'y', 36); silindir(g, gm, [x, y(gy + .003), R], gr[0] * .82, .008, 'y', J.tip === 'dolu' || J.tip === 'celik' ? 30 : 6); silindir(g, mt.koyu, [x, y(gy + .0076), R], gr[0] * .46, .002, 'y', 20); for (const d of [.25, .5]) lathe([[gr[0] + .0002, d0 - .01 + gr[1] * d], [gr[0] + .0016, d0 - .009 + gr[1] * d], [gr[0] + .0002, d0 - .008 + gr[1] * d]], mt.celik, 36);
    boru(g, mt.sari, [x + (jr - .022) * .7, y(W * .3), R + (jr - .022) * .71], [x + (jr - .034) * .7, y(W * .38), R + (jr - .034) * .71], .003, 8); // valve
    // brake disc and caliper
    const f = parca('fren' + (on ? 'O' : 'A') + (s > 0 ? 'L' : 'R'), 'Fren diski ve kaliper', 'fren', tanim.disk.kaynak || 'veri', [0, s * .24, 0]); f.userData.yer = ad;
    const dr = (on ? tanim.disk.on : tanim.disk.arka) / 2000, dy = y(-.012), disk = sek(dr * .68, dr, 0, 2 * PI); for (let i = 0; i < 30; i++) { const h = new T.Path(), a = i * PI / 15, r = dr * [.76, .84, .92][i % 3]; h.absarc(r * Math.cos(a), r * Math.sin(a), .003, 0, 2 * PI, true); disk.holes.push(h); }
    ag(f, new T.ExtrudeGeometry(disk, {depth: .004, bevelEnabled: false, curveSegments: 48}), mt.celik, [x, dy + .002, R]).rotation.x = PI / 2;
    for (let i = 0; i < 6; i++) { const a = i * PI / 3, b = a + .32; for (const c of [a, b]) boru(f, mt.alu, [x + dr * .3 * Math.cos(a + .16), dy, R + dr * .3 * Math.sin(a + .16)], [x + dr * .69 * Math.cos(c), dy, R + dr * .69 * Math.sin(c)], .0034, 8); silindir(f, mt.celik, [x + dr * .69 * Math.cos(a), dy, R + dr * .69 * Math.sin(a)], .006, .007, 'y', 14); }
    const kx = x + dr * (on ? -.86 : .86), kh = on ? .085 : .066, km = boya(...(tanim.disk.kaliper || [0x2a2d31, .4, .4])); for (const e of IKI) { yumusak(f, km, [kx, dy + e * .015, R + .005], [.036, .016, kh], .007); for (const q of [-.5, .5]) silindir(f, mt.celik, [kx, dy + e * .0245, R + .005 + q * kh * .42], .0095, .004, 'y', 20); } for (const q of [-1, 1]) yumusak(f, km, [kx + (on ? -.013 : .013), dy, R + .005 + q * kh * .36], [.014, .03, kh * .2], .004);
    hortum(f, mt.hortum, [[kx, y(-.036), R + .005 + kh * .4], [kx + (on ? -.02 : .02), y(-.07), R + .1], [x + (on ? -.06 : .06), y(-.17), R + .085], [x + (on ? -.08 : .08), y(-.3), R + .05]], .0032, 26, false, 8); // brake hose
    // upright (wheel carrier) with lightening holes, ball joint lugs
    const u = parca('susp', 'Süspansiyon', 'dinamik', 'foto', [0, 0, 0]), us = sekil([[-.018, -.1, .006], [.02, -.1, .006], [.048, -.02, .012], [.046, .03, .012], [.012, .1, .006], [-.026, .1, .006], [-.046, .03, .012], [-.044, -.02, .012]]); for (const [a, b, r] of [[0, 0, .024], [-.004, .066, .0095], [.001, -.064, .0095]]) { const h = new T.Path(); h.absarc(a, b, r, 0, 2 * PI, true); us.holes.push(h); }
    ag(u, new T.ExtrudeGeometry(us, {depth: .02, bevelThickness: .002, bevelSize: .002, bevelSegments: 2, curveSegments: 14}), mt.alu, [x, y(-.045) + .01, R]).rotation.x = PI / 2; silindir(u, mt.celik, [x, y(-.034), R], .031, .03, 'y', 30);
    if (tanim.tekerMotor) {
      const m = parca('motor' + (on ? 'O' : 'A') + (s > 0 ? 'L' : 'R'), 'Tekerlek motoru ve redüktör', 'powertrain', 'veri', [0, s * .1, 0]); m.userData.yer = ad;
      silindir(m, mt.alu, [x, y(-.005), R], .058, .05, 'y', 40); cevre(8, .0515, ([a, b]) => silindir(m, mt.celik, [a, y(.0205), b], .0032, .003, 'y', 6)); silindir(m, boya(0x9aa3ad, .75, .34), [x, y(-.095), R], .047, .125, 'y', 40);
      for (let i = 0; i < 9; i++) silindir(m, boya(0x7f878f, .8, .36), [x, y(-.045 - i * .012), R], .0505, .0045, 'y', 40);
      silindir(m, mt.siyah, [x, y(-.166), R], .04, .018, 'y', 30); cevre(6, .034, ([a, b]) => silindir(m, mt.krom, [a, y(-.176), b], .003, .003, 'y', 6)); for (let i = -1; i < 2; i++) { silindir(m, mt.siyah, [x + i * .016, y(-.172), R + .02], .0066, .012, 'y', 12); hortum(m, mt.turuncu, [[x + i * .016, y(-.17), R + .02], [x + i * .016, y(-.215), R + .05], [x + i * .02 - .02, s * .27, R + .1], [x + i * .02 - .05, s * .17, R + .08]], .0048, 26, false, 8); }
    }
  }
  // ---------- suspension ----------
  function mafsal(g, p, b, r = .0095) { // rod end at p, pointing to b
    const k = V3(...b).sub(V3(...p)).normalize(), q = d => p.map((v, i) => v + [k.x, k.y, k.z][i] * d); ag(g, sil.mf || (sil.mf = new T.SphereGeometry(1, 12, 8)), mt.krom, p).scale.setScalar(r * .95); boru(g, mt.celik, q(.004), q(.024), r * .62, 10); boru(g, mt.alu, q(.02), q(.03), r * 1.02, 6);
  }
  function suspansiyon(B) {
    const g = parca('susp', 'Süspansiyon', 'dinamik', 'foto'), S = tanim.susp, kr = boya(...(S.kol || [0x202327, .3, .36])), ir = S.itme ? boya(...S.itme) : kr;
    for (const on of [true, false]) {
      const x = on ? O.dm : 0, R = on ? O.R1 : O.R2, iz = on ? O.iz1 : O.iz2, u = on ? S.on : S.arka;
      for (const s of IKI) {
        const yo = s * (iz / 2 - .055), alt = [x, yo, R - .088], ust = [x - .008, yo - s * .012, R + .088];
        const ic = (dx, z) => { const xx = x + dx; return [xx, s * (Math.max(.1, B.yanY(xx, z)) + .012), z]; };
        const kol2 = (a, p, r) => { boru(g, kr, a, p, r, 14); mafsal(g, a, p); mafsal(g, p, a); for (const e of IKI) yumusak(g, mt.alu, [a[0] + e * .0085, a[1] - s * .006, a[2]], [.004, .026, .024], .002); yumusak(g, mt.alu, [a[0], a[1] - s * .0165, a[2]], [.044, .005, .034], .003); for (const e of IKI) silindir(g, mt.celik, [a[0] + e * .0165, a[1] - s * .0125, a[2]], .003, .004, 'y', 6); };
        for (const [p, z] of [[alt, R - .075], [ust, R + .055]]) { for (const dx of on ? [.15, -.17] : [.2, -.12]) kol2(ic(dx, z), p, .0078); silindir(g, mt.celik, p, .006, .034, 'z', 14); yumusak(g, mt.alu, [p[0], p[1] + s * .008, p[2]], [.034, .03, .016], .005); }
        const c = ic(on ? .09 : -.09, R - .02), dis = [x + (on ? .07 : -.07), yo, R - .02]; boru(g, kr, c, dis, .0062); mafsal(g, c, dis, .008); mafsal(g, dis, c, .008);
        if (on) boru(g, mt.alu, [c[0], c[1] - s * .01, c[2]], [c[0], 0, c[2]], .012, 18); // steering rack
        // push rod to the rocker
        const [rx, ry, rz] = u.kulbutor, ro = [x + rx, s * ry, rz], ia = [x + .004, yo - s * .02, R - .07]; boru(g, ir, ia, ro, S.itmeR || .0085, 16); mafsal(g, ia, ro, .0105); mafsal(g, ro, ia, .0105);
        const k = sekil([[-.034, -.014, .01], [.04, -.01, .01], [.009, .05, .01]]); for (const [a, b, r] of [[-.018, -.002, .0045], [.022, 0, .0045], [.005, .02, .0085]]) { const h = new T.Path(); h.absarc(a, b, r, 0, 2 * PI, true); k.holes.push(h); }
        for (const e of [-.007, .007]) { const o = ag(g, new T.ExtrudeGeometry(k, {depth: .0035, bevelThickness: .0006, bevelSize: .0006, bevelSegments: 1}), mt.alu, [ro[0], ro[1] - s * .012 + e, ro[2]]); o.rotation.set(PI / 2, 0, s * .2); } silindir(g, mt.celik, [ro[0] + .005, ro[1] - s * .012, ro[2] + .02], .0055, .034, 'y', 12);
      }
      const [rx, ry, rz] = u.kulbutor, X = x + rx, renk = boya(...(u.renk || [0xd0202a, .1, .36]));
      if (u.tip === 'ust' || u.tip === 'ic') {
        amortisor(g, [X + .004, -ry + .012, rz + .034], [X + .004, ry - .012, rz + .034], renk, .021); // heave spring between the two rockers
        silindir(g, mt.altin, [X - .046, 0, rz + .022], .0105, ry * 1.5, 'y', 22); for (const e of [-.5, 0, .5]) silindir(g, mt.alu, [X - .046, ry * e * 1.3, rz + .022], .0145, .012, 'y', 20); for (const s of IKI) { boru(g, mt.alu, [X - .046, s * ry * .75, rz + .022], [X, s * ry, rz + .014], .0055); mafsal(g, [X - .046, s * ry * .75, rz + .022], [X, s * ry, rz + .014], .008); }
        if (u.tip === 'ust') for (const s of IKI) { const yb = s * ry * .72, zb = on || rz < .55 ? Math.min(rz - .01, B.ustZ(X - .02, yb) - .004) : rz - .06; for (const [dx, dy] of [[-.05, 0], [.04, 0], [-.005, .03]]) boru(g, mt.alu, [X - .004, yb + s * .012, rz + .006], [X + dx, yb + s * dy, zb], .0045, 10); yumusak(g, mt.alu, [X - .005, yb + s * .01, zb + .003], [.11, .05, .005], .008); } // pedestal
      }
      if (u.tip === 'capraz' || u.tip === 'yatay') for (const s of IKI) { const b = [X + (u.boy ?? -.17), s * ry * .5, rz + (u.egim ?? .02)]; amortisor(g, [X, s * ry, rz + .028], b, renk, .021); yumusak(g, mt.alu, [b[0], b[1], b[2] - .012], [.03, .03, .03], .005); }
    }
  }

  // ---------- chassis, cockpit, driver ----------
  function cemberler(B) {
    const c = tanim.cember, g = parca('cember', 'Ana çember, ön çember ve destekler', 'sasi', 'foto', [0, 0, .32]), m = c.renk ? boya(...c.renk) : mt.boru, H = c.H ?? O.yuk - .004, r = .0135, top = H - r, w0 = c.w0, w1 = c.w1, zs = c.zs, x = c.x, e = c.egim || 0;
    const X = z => x - e * (z - .5), yan = s => [[X(.12), s * Math.min(w0, .22), .12], [X(.4), s * w0, .4], [X(.55), s * w0, .55], [X(zs - .06), s * lerp(w1, w0, .08), zs - .06], [X(zs), s * w1, zs]];
    const tepe = c.sivri ? [[X(top - .03), c.w1 * .42, top - .025], [X(top), .035, top], [X(top), -.035, top], [X(top - .03), -c.w1 * .42, top - .025]] : [[X(top - .055), w1 * .72, top - .05], [X(top - .012), w1 * .36, top - .01], [X(top), 0, top], [X(top - .012), -w1 * .36, top - .01], [X(top - .055), -w1 * .72, top - .05]];
    hortum(g, m, [...yan(1), ...tepe, ...yan(-1).reverse()], r, 140, false, 18);
    for (const s of IKI) {
      const d = c.destek, da = [X(d[0]), s * (d[4] ?? w1 * .97), d[0]], db = [d[1], s * d[2], d[3]]; boru(g, m, da, db, .0127, 18); yumusak(g, mt.alu, [db[0], db[1], db[2] - .004], [.05, .034, .012], .005); for (const q of IKI) silindir(g, mt.krom, [db[0] + q * .016, db[1], db[2] + .004], .004, .005, 'z', 6);
      yumusak(g, mt.alu, [X(.44), s * (w0 - .016), .44], [.05, .008, .06], .006); for (const q of IKI) silindir(g, mt.krom, [X(.44) + q * .015, s * (w0 - .021), .44 + q * .016], .0042, .005, 'y', 6); // hoop mounts
      if (c.ped !== false) boru(g, c.ped ? boya(...c.ped) : mt.kopuk, [X(zs - .26), s * lerp(w1, w0, .7), zs - .28], [X(zs - .05), s * lerp(w1, w0, .08), zs - .06], .022, 20);
      const b = parca('kesici', 'Acil durdurma düğmesi', 'elektrik', 'foto', [0, 0, .32]); if (!c.dugmeYok) { const p = [X(c.dz || zs - .08) + .012, s * (lerp(w1, w0, .2) + .022), c.dz || zs - .08]; silindir(b, mt.sari, p, .018, .016, 'y', 26); silindir(b, mt.siyah, [p[0], p[1] - s * .016, p[2]], .013, .02, 'y', 20); silindir(b, mt.kirmizi, [p[0], p[1] + s * .012, p[2]], .009, .012, 'y', 20); silindir(b, mt.kirmizi, [p[0], p[1] + s * .021, p[2]], .017, .009, 'y', 30); }
      if (tanim.serit) { const q = [X(zs - .16) + .016, s * lerp(w1, w0, .42), zs - .16]; const o = kutu(g, mt.beyaz, q, [.006, .012, .2]); o.rotation.x = s * -.14; for (let i = 0; i < 9; i++) kutu(g, mt.celik, [q[0] + .0035, q[1] + s * (i - 4) * -.0026, q[2] + (i - 4) * .02], [.001, .008, .007]); } // LED strip of the driverless status lamps
    }
    const k = parca('koltuk', 'Koltuk, kemer ve kafa desteği', 'sasi', 'foto', [0, 0, .5]), kf = c.kafa || {}, kz = kf.z || .83, kw = kf.w || .15, kh = kf.h || .19, kx = X(kz) + .036;
    yumusak(k, mt.karbon, [kx - .018, 0, kz], [.008, kw + .012, kh + .012], .004); yumusak(k, kf.renk ? boya(...kf.renk) : mt.kopuk, [kx + .008, 0, kz], [.042, kw, kh], .014); for (const a of IKI) { boru(k, m, [X(kz + kh * .3), a * lerp(w1, w0, .5) * .98, kz + kh * .3], [kx - .02, a * kw * .3, kz + kh * .3], .006, 10); boru(k, m, [X(kz - kh * .3), a * lerp(w1, w0, .75) * .98, kz - kh * .3], [kx - .02, a * kw * .3, kz - kh * .3], .006, 10); }
    boru(k, m, [X(.6), -w0 * .97, .6], [X(.6), w0 * .97, .6], .0125, 16); // harness bar
    // tractive system lamp under the hoop (electric cars)
    if (tanim.tip === 'ev') { const l = parca('tsal', 'TSAL: yüksek gerilim uyarı lambası', 'elektrik', 'tahmin', [0, 0, .32]), z = top - .036; yumusak(l, mt.siyah, [X(top) + .002, 0, z], [.04, .05, .022], .004); silindir(l, boya(0xe5262f, 0, .3, {emissive: new T.Color(0x7a0a10)}), [X(top) + .002, 0, z - .018], .014, .013, 'z', 24); silindir(l, boya(0x28c36a, 0, .3, {emissive: new T.Color(0x07401f)}), [X(top) + .002, 0, z - .029], .014, .009, 'z', 24); }
    // front hoop follows the inside of the bodywork
    const fx = c.on, R = B.prof(B.qx(fx)), tepeZ = R[0][1], us = R.filter(p => p[1] > .2).filter((_, i) => i % 3 === 0).map(([yy, zz]) => { const l = Math.hypot(yy, zz - .36) || 1; return [yy - yy / l * .026, zz - (zz - .36) / l * .026]; }), sol = us.map(p => [fx, p[0], p[1]]); sol.push([fx, sol[sol.length - 1][1], .11]); hortum(g, m, [...sol.slice(1).reverse(), [fx, 0, tepeZ - .026], ...sol.slice(1).map(p => [p[0], -p[1], p[2]])], .012, 100, false, 14);
  }
  function kokpit(B) {
    const K = tanim.kokpit, k0 = K[0], k1 = K[1], ky = [].concat(K[2])[0], zb = B.kes(B.qx((k0 + k1) / 2))[3], g = parca('koltuk', 'Koltuk, kemer ve kafa desteği', 'sasi', 'foto', [0, 0, .5]), sm = tanim.koltuk ? boya(...tanim.koltuk) : mt.karbon, f = Math.min(1.12, ky / .23), kz = B.yanY(k0 + .05, .4);
    // seat shell with side bolsters
    const kes = [[k0 + .03, .6, .15], [k0 + .055, .54, .18], [k0 + .095, .43, .2], [k0 + .155, .3, .208], [k0 + .235, .18, .206], [k0 + .35, .118, .196], [k0 + .5, .128, .18]].map(([x, z, w]) => { const r = []; for (let j = 0; j <= 20; j++) { const u = j / 10 - 1, a = Math.abs(u); r.push([x + (z > .5 ? .03 : .06) * a ** 4, Math.min(kz - .02, w * f) * u, Math.max(zb + .03, z + (z > .5 ? -.13 * a ** 4 : .06 * a ** 4))]); } return r; }), kc = [0, 1, 2, 3, 4, 5].flatMap(i => [0, .25, .5, .75].map(t => kes[0].map((_, j) => new T.CatmullRomCurve3([kes[Math.max(0, i - 1)][j], kes[i][j], kes[i + 1][j], kes[Math.min(6, i + 2)][j]].map(p => V3(...p))).getPoint((1 + t) / 3).toArray()))); ag(g, izgara(kc), sm);
    // firewall behind the seat
    const fz = Math.min(.6, B.kes(B.qx(k0 + .012))[2]), fw = [[.93, .58], [.96, .48], [1, .36], [1, .24], [.9, zb + .03]].map(([a, z]) => [k0 + .012, Math.max(.05, B.yanY(k0 + .012, Math.min(z, fz)) - .012) * a, Math.min(z, fz)]); ag(g, izgara(fw.map(p => [p, [p[0], 0, p[2]], [p[0], -p[1], p[2]]])), mt.mat);
    // six-point harness: shoulder and lap belts, crotch strap, buckle
    const toka = [k0 + .235, 0, .262], serit = (L, w, dz = 0) => ag(g, izgara(new T.CatmullRomCurve3(L.map(p => V3(...p)), false, 'centripetal').getPoints(26).map((p, i, A) => { const q = A[Math.min(i + 1, A.length - 1)].clone().sub(A[Math.max(0, i - 1)]).normalize(), n = V3(-.8, 0, -.6).cross(q).normalize().multiplyScalar(w / 2); return [[p.x - n.x, p.y - n.y, p.z - n.z + dz], [p.x + n.x, p.y + n.y, p.z + n.z + dz]]; })), mt.kemer);
    for (const s of IKI) { serit([[k0 - .035, s * .085, .608], [k0 + .02, s * .083, .622], [k0 + .085, s * .08, .54], [k0 + .125, s * .072, .43], [k0 + .175, s * .05, .335], [toka[0] - .01, s * .02, toka[2] + .025]], .048); serit([[k0 + .13, s * Math.min(kz - .03, .185), .2], [k0 + .2, s * .13, .255], [toka[0], s * .03, toka[2]]], .046); yumusak(g, mt.celik, [k0 + .118, s * .0745, .458], [.007, .056, .03], .003, [0, .3, 0]); yumusak(g, mt.etiket, [k0 + .098, s * .078, .5], [.004, .036, .07], .002, [0, .33, 0]); }
    serit([[toka[0], 0, toka[2] - .01], [k0 + .3, 0, .19], [k0 + .33, 0, .135]], .04); const tk = silindir(g, mt.celik, toka, .029, .013, 'x', 28); tk.rotation.set(0, 0, -PI / 2); silindir(g, tanim.kemer ? mt.siyah : mt.kirmizi, [toka[0] + .008, 0, toka[2] + .002], .017, .008, 'x', 20);
    // steering wheel with display, dash panel under the front hoop
    const e = parca('gosterge', 'Direksiyon ve gösterge', 'elektrik', 'tahmin', [.05, 0, .5]), top = B.ustZ(k1 + .02, 0), dz = Math.min(.53, top - .1), dx = k1 - .1, W = .128, dk = [[0, .056], [.05, .058], [.105, .052], [W, .03], [W + .004, -.01], [W - .006, -.05], [.09, -.074], [.04, -.066], [0, -.062]], tam = [...dk, ...dk.slice(1, -1).reverse().map(p => [-p[0], p[1]])].map(([a, b]) => [dx + b * .4, a, dz + b]);
    hortum(e, mt.kopuk, tam, .0125, 120, true, 12); for (const s of IKI) hortum(e, mt.siyah, [[dx + .012, s * W, dz + .03], [dx - .004, s * (W + .004), dz - .01], [dx - .02, s * (W - .006), dz - .05]], .0148, 20, false, 12);
    const pl = new T.Group(); pl.position.set(dx, 0, dz); pl.rotation.y = .38; e.add(pl); yumusak(pl, mt.karbon, [0, 0, 0], [.006, .235, .072], .004); yumusak(pl, mt.siyah, [-.009, 0, .008], [.018, .118, .076], .008); const ek = ag(pl, new T.PlaneGeometry(.1, .056), new T.MeshBasicMaterial({map: tuval(256, 144, q => { q.fillStyle = '#07141a'; q.fillRect(0, 0, 256, 144); q.fillStyle = '#35d0d6'; q.fillRect(14, 14, 150, 12); q.fillStyle = '#e8f4f5'; q.font = '700 62px Arial'; q.fillText('47', 18, 92); q.font = '400 22px Arial'; q.fillText('km/h', 92, 90); q.fillStyle = '#7fb8bc'; q.font = '400 20px Arial'; q.fillText('68 °C', 180, 52); q.fillText('81 %', 180, 88); q.fillStyle = '#1f3a40'; q.fillRect(14, 112, 228, 14); q.fillStyle = '#35d07a'; q.fillRect(14, 112, 184, 14); })}), [-.0187, 0, .012]); ek.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V3(0, -1, 0), V3(0, 0, 1), V3(-1, 0, 0))); ek.castShadow = false;
    for (let i = 0; i < 8; i++) kutu(pl, [mt.mavi, mt.sari, mt.kirmizi][i < 3 ? 0 : i < 6 ? 1 : 2], [-.0186, (i - 3.5) * .0125, .0425], [.002, .007, .004]);
    for (const s of IKI) for (let i = 0; i < 3; i++) silindir(pl, [mt.kirmizi, mt.sari, mt.mavi][i], [-.005, s * (.076 + (i % 2) * .018), .018 - i * .02], .0062, .008, 'x', 16); silindir(e, mt.alu, [dx + .035, 0, dz - .01], .028, .04, 'x', 30); boru(e, mt.celik, [dx + .05, 0, dz - .016], [k1 + .32, 0, .3], .009);
    const gp = B.prof(B.qx(k1 + .012)).filter(p => p[1] > dz + .02), pan = gp.map(([yy, zz]) => [[k1 + .012, yy * .93, zz - .008], [k1 + .012, yy * .93, dz + .01]]); if (pan.length > 2) for (const s of IKI) ag(e, izgara(pan.map(r => r.map(p => [p[0], s * p[1], p[2]]))), mt.mat); for (const [a, r] of [[-.12, 0xd0202a], [.12, 0x28a05a], [.085, 0xf2c012]]) if (top > dz + .06) silindir(e, boya(r, 0, .4), [k1 + .006, a, dz + .04], .008, .012, 'x', 16);
    const p = parca('pedal', 'Pedal kutusu', 'fren', 'tahmin', [.1, 0, .1]), px = O.dm + (tanim.pedal ?? .32), pz = B.kes(B.qx(px))[3] + .03; yumusak(p, mt.alu, [px, 0, pz], [.16, .2, .012], .008); for (const s of IKI) { boru(p, mt.alu, [px + .02, s * .055, pz], [px - .01, s * .055, pz + .17], .007); yumusak(p, mt.siyah, [px - .016, s * .055, pz + .165], [.012, .06, .06], .006); for (let i = -1; i < 2; i++) kutu(p, mt.celik, [px - .0225, s * .055, pz + .165 + i * .016], [.002, .05, .003]); silindir(p, mt.siyah, [px + .055, s * .03, pz + .06], .012, .08, 'x', 16); silindir(p, mt.alu, [px + .1, s * .03, pz + .06], .008, .02, 'x', 14); silindir(p, boya(0xe8e2c8, 0, .3), [px + .07, s * .03, pz + .085], .014, .036, 'z', 18); }
  }
  function surucu() {
    const g = parca('surucu', 'Sürücü (yaklaşık 1,75 m)', 'sasi', 'tahmin', [0, 0, .75]), k0 = tanim.kokpit[0], k1 = tanim.kokpit[1], tul = boya(0x2f5fa8, 0, .8), el = boya(0x1b1d21, 0, .8), top = (p, d, m, ry = 0) => { const o = ag(g, sil.top || (sil.top = new T.SphereGeometry(1, 28, 20)), m, p); o.scale.set(...d); o.rotation.y = ry; };
    const bx = k0 + .1, bz = tanim.bas || .86; top([bx + .05, 0, bz], [.13, .115, .13], mt.beyaz); top([bx + .1, 0, bz + .005], [.09, .108, .048], boya(0x10141a, .3, .15)); top([bx + .07, 0, bz - .075], [.1, .09, .05], mt.beyaz);
    top([bx + .06, 0, .56], [.11, .19, .22], tul, -.3); for (const s of IKI) { hortum(g, tul, [[bx + .05, s * .17, .67], [bx + .16, s * .21, .52], [k1 - .13, s * .13, .52]], .042, 24, false, 12); top([k1 - .1, s * .125, .52], [.04, .035, .042], el); hortum(g, tul, [[bx + .13, s * .08, .24], [k1 - .12, s * .1, .4], [k1 + .18, s * .08, .27], [O.dm + .22, s * .055, .24]], .06, 34, false, 12); top([O.dm + .28, s * .055, .27], [.05, .038, .1], el); }
  }
  // Tubular frame or rear subframe: nodes come from the car file.
  function kafes(ad, kaynak, cubuk, r = .0125, renk) { const g = parca('kafes', ad, 'sasi', kaynak, [0, 0, 0]), m = renk ? boya(...renk) : mt.boru;
    // nodes that would poke through the body shell are pulled just inside it
    const ic = p => { const son = tanim.govde[tanim.govde.length - 1][0], c = B.kes(B.qx(p[0])); if (p[0] < son || p[0] > tanim.govde[0][0]) return p; const z = Math.max(c[3] + r + .006, Math.min(p[2], c[2] - 2.4 * r)), y = Math.min(Math.abs(p[1]), B.yanY(p[0], z) - r - .005); return [p[0], Math.sign(p[1]) * y, z]; };
    for (const [a, b, q, dis] of cubuk) boru(g, m, dis ? a : ic(a), dis ? b : ic(b), q || r, 16); }
  const simetrik = L => L.flatMap(([a, b, ...q]) => [[a, b, ...q], [[a[0], -a[1], a[2]], [b[0], -b[1], b[2]], ...q]]);

  // ---------- powertrain ----------
  function batarya(b, metin) {
    const g = parca('batarya', 'Batarya kutusu', 'batarya', b.kaynak || 'tahmin', [-.05, 0, .62], metin), {x, z, l, w, h, seg = 5} = b; const zb = z - h / 2;
    yumusak(g, boya(b.renk || 0x3b3a30, .05, .6), [x, 0, zb + .006], [l, w, .012], .012); for (const s of IKI) kutu(g, boya(b.renk || 0x3b3a30, .05, .6), [x, s * (w / 2 - .003), z - .02], [l - .02, .006, h - .05]);
    const sl = (l - .03) / seg; for (let i = 0; i < seg; i++) { const cx = x - l / 2 + .015 + sl * (i + .5); kutu(g, mt.siyah, [cx - sl / 2, 0, z - .02], [.003, w - .016, h - .045]); const n = 11; for (let j = 0; j < n; j++) kutu(g, mt.hucre, [cx, (j - (n - 1) / 2) * (w - .04) / n, z - .03], [sl - .014, (w - .04) / n - .004, h - .085]); kutu(g, mt.kart, [cx, 0, z + h / 2 - .06], [sl - .02, w * .72, .004]); for (let j = 0; j < 4; j++) kutu(g, mt.siyah, [cx, (j - 1.5) * w * .16, z + h / 2 - .054], [sl * .3, .018, .008]); }
    for (const s of IKI) { silindir(g, mt.siyah, [x - l / 2 + .035, s * .06, z + h / 2 - .035], .02, .042, 'z', 20); hortum(g, mt.turuncu, [[x - l / 2 + .035, s * .06, z + h / 2 - .01], [x - l / 2 - .03, s * .07, z + h / 2 + .005], [x - l / 2 - .07, s * .08, z + .04]], .007, 20, false, 8); }
    const kap = yumusak(g, new T.MeshPhysicalMaterial({color: 0x9fb4c8, transparent: true, opacity: .16, roughness: .15, side: T.DoubleSide, depthWrite: false}), [x, 0, z + .004], [l + .006, w + .006, h - .012], .014); kap.castShadow = false; kap.userData.tek = true;
  }
  function inverter(l, ad = 'İnverter', kaynak = 'tahmin') { const g = parca('inverter', ad, 'powertrain', kaynak, [-.25, 0, .35]); for (const [x, y, z, a, b, c] of l) { yumusak(g, boya(0x8f979f, .7, .38), [x, y, z], [a, b, c], .008); for (let i = 0; i < 9; i++) kutu(g, boya(0x7b838b, .7, .4), [x + (i - 4) * a * .1, y, z + c / 2 + .004], [.003, b * .86, .012]); for (let i = 0; i < 3; i++) silindir(g, mt.turuncu, [x - a / 2 - .008, y + (i - 1) * b * .24, z], .008, .02, 'x', 14); } }
  function radyator(l, kaynak = 'veri', dep) { const g = parca('sogutma', 'Radyatör ve soğutma', dep || (tanim.tip === 'cv' ? 'icten' : 'powertrain'), kaynak, [-.1, 0, .12]); for (const {p, d, r = [0, 0, 0], fan} of l) { const k = new T.Group(); k.position.set(...p); k.rotation.set(...r); g.add(k); const [a, b, c] = d; kutu(k, boya(0x9aa3ab, .7, .45), [0, 0, 0], [a, b, c * .86]); for (let i = 0; i < 16; i++) kutu(k, mt.koyu, [a / 2 + .0006, 0, (i / 15 - .5) * c * .8], [.001, b * .96, .0025]); for (const s of IKI) yumusak(k, mt.alu, [0, 0, s * c * .46], [a * 1.25, b, c * .09], .004); if (fan) { silindir(k, mt.siyah, [-a / 2 - .014, 0, 0], Math.min(b, c) * .44, .026, 'x', 30); for (let i = 0; i < 7; i++) { const u = i * 2 * PI / 7, q = Math.min(b, c) * .24; kutu(k, mt.kopuk, [-a / 2 - .029, q * Math.cos(u), q * Math.sin(u)], [.003, .016, Math.min(b, c) * .36], [u + PI / 2, 0, 0]); } } } }
  function diferansiyel(sp = .1, kaynak = 'veri') {
    const g = parca('tahrik', 'Zincir, diferansiyel ve akslar', tanim.tip === 'cv' ? 'icten' : 'powertrain', kaynak, [-.2, 0, .1]), z = O.R2; silindir(g, mt.alu, [0, 0, z], .05, .13, 'y', 30); silindir(g, mt.celik, [0, .085, z], sp, .006, 'y', 44); for (const s of IKI) { boru(g, mt.celik, [0, s * .07, z], [0, s * (O.iz2 / 2 - .07), z], .012, 14); silindir(g, mt.siyah, [0, s * .15, z], .032, .05, 'y', 22); silindir(g, mt.siyah, [0, s * (O.iz2 / 2 - .11), z], .03, .05, 'y', 22); }
    const [mx, mz, mr] = tanim.disli; silindir(g, mt.celik, [mx, .085, mz], mr, .008, 'y', 26); const u = Math.atan2(mz - z, mx); for (const k of IKI) boru(g, boya(0x3a3d42, .8, .4), [-sp * Math.sin(u) * k, .085, z + sp * Math.cos(u) * k], [mx - mr * Math.sin(u) * k, .085, mz + mr * Math.cos(u) * k], .0055, 8);
  }
  function motor4(e) { // four-cylinder motorcycle engine, transverse
    const {x, z, egim = .5, plenum, egzoz} = e, g = parca('icten', e.ad || 'Dört silindirli motor', 'icten', 'veri', [-.12, 0, .7]), ho = boya(0x4a4e54, .6, .45), k = new T.Group(); k.position.set(x, 0, z); g.add(k);
    yumusak(k, ho, [-.06, 0, 0], [.34, .3, .2], .03); silindir(k, boya(0x2e3136, .4, .4), [-.02, .165, 0], .075, .04, 'y', 34); silindir(k, boya(0x2e3136, .4, .4), [-.12, -.165, .01], .085, .045, 'y', 34); yumusak(k, ho, [-.02, 0, -.12], [.22, .2, .06], .02);
    const b = new T.Group(); b.position.set(.08, 0, .08); b.rotation.y = egim; k.add(b); yumusak(b, boya(0x7d848c, .7, .4), [0, 0, .07], [.13, .33, .13], .012); for (let i = 0; i < 5; i++) kutu(b, ho, [0, 0, .03 + i * .02], [.142, .34, .005]); yumusak(b, mt.alu, [0, 0, .175], [.15, .35, .075], .015); yumusak(b, boya(e.kapak || 0x24272b, .3, .4), [0, 0, .23], [.13, .34, .045], .018);
    const cy = i => (i - 1.5) * .078, w = p => b.localToWorld(V3(...p)); kok.updateMatrixWorld(true); const yerel = p => arac.worldToLocal(w(p)).toArray();
    const em = parca('emme', 'Emme: hava kısıtlayıcı, plenum ve kanallar', 'icten', 'foto', [-.1, 0, 1]), eg = parca('egzoz', 'Egzoz', 'icten', 'foto', [-.45, 0, .15]);
    for (let i = 0; i < 4; i++) { const a = yerel([-.08, cy(i), .19]), P0 = [plenum[0], cy(i) * .8, plenum[1]]; hortum(em, mt.siyah, [a, [lerp(a[0], P0[0], .5) - .02, cy(i) * .9, lerp(a[2], P0[2], .5)], P0], .02, 20, false, 14); const c = yerel([.08, cy(i), .17]); hortum(eg, boya(0x9c8f7d, .85, .32), [c, [c[0] + .06, cy(i), c[2] - .05], [c[0] + .05, cy(i) * .7, z - .1], [x - .02, .06 + cy(i) * .15, z - .165], [x - .2, .1 + cy(i) * .05, z - .165]], .0165, 34, false, 12); }
    const o = silindir(em, mt.karbon, [plenum[0], 0, plenum[1] + .02], plenum[2] || .055, .3, 'y', 30); o.scale.x *= 1; const ag1 = plenum[3] || [plenum[0] + .02, .02, plenum[1] + .17]; hortum(em, mt.siyah, [[plenum[0], ag1[1] * .4, plenum[1] + .05], [lerp(plenum[0], ag1[0], .5), ag1[1] * .7, lerp(plenum[1], ag1[2], .6)], ag1], .017, 20, false, 14); silindir(em, mt.alu, ag1, .028, .05, 'z', 24, .017); silindir(em, mt.koyu, [ag1[0], ag1[1], ag1[2] + .035], .04, .05, 'z', 26, .034);
    hortum(eg, boya(0x9c8f7d, .85, .32), [[x - .18, .1, z - .165], ...egzoz.yol], .024, 34, false, 14); boru(eg, boya(0x8b9198, .85, .3), egzoz.a, egzoz.b, egzoz.r || .05, 30); boru(eg, mt.koyu, egzoz.b.map((v, i) => lerp(v, egzoz.a[i], .02)), egzoz.b.map((v, i) => lerp(v, egzoz.a[i], -.05)), .02, 20);
  }
  function motor1(e) { // single cylinder
    const {x, z, plenum, egzoz} = e, g = parca('icten', e.ad, 'icten', 'veri', [-.12, 0, .7]), ho = boya(0x4a4e54, .6, .45); yumusak(g, ho, [x - .05, 0, z], [.3, .19, .19], .035); silindir(g, boya(0x2e3136, .4, .4), [x + .01, .105, z], .075, .035, 'y', 34); silindir(g, boya(0x2e3136, .4, .4), [x - .08, -.105, z + .01], .07, .035, 'y', 34);
    yumusak(g, boya(0x7d848c, .7, .4), [x + .04, 0, z + .165], [.125, .13, .16], .02); for (let i = 0; i < 6; i++) kutu(g, ho, [x + .04, 0, z + .11 + i * .02], [.135, .14, .005]); yumusak(g, mt.alu, [x + .04, 0, z + .275], [.14, .145, .07], .018); yumusak(g, boya(0x24272b, .3, .4), [x + .04, 0, z + .325], [.12, .13, .04], .018);
    const em = parca('emme', 'Emme: hava kısıtlayıcı ve plenum', 'icten', 'foto', [-.1, 0, 1]), eg = parca('egzoz', 'Egzoz', 'icten', 'tahmin', [-.45, 0, .15]); hortum(em, mt.siyah, [[x - .03, 0, z + .28], [x - .1, 0, z + .33], [plenum[0], 0, plenum[1] - .08]], .026, 24, false, 16); const rows = [[-.12, .035], [-.08, .06], [0, .07], [.08, .055], [.13, .03], [.17, .02]].map(([d, r]) => { const q = []; for (let i = 0; i <= 20; i++) { const a = i * PI / 10; q.push([plenum[0] + d * .55 + r * Math.cos(a) * .8, r * Math.sin(a) * 1.15, plenum[1] + d * .85 - r * Math.cos(a) * .55]); } return q; }); ag(em, izgara(rows, true), mt.siyah); silindir(em, mt.alu, [plenum[0] + .1, 0, plenum[1] + .16], .019, .06, 'z', 20); silindir(em, mt.koyu, [plenum[0] + .1, 0, plenum[1] + .21], .042, .055, 'z', 26, .036);
    hortum(eg, boya(0x9c8f7d, .85, .32), [[x + .1, 0, z + .26], [x + .17, .03, z + .2], [x + .14, .1, z], ...egzoz.yol], .022, 44, false, 14); boru(eg, boya(0x8b9198, .85, .3), egzoz.a, egzoz.b, egzoz.r || .055, 30); boru(eg, mt.koyu, egzoz.b, egzoz.b.map((v, i) => lerp(v, egzoz.a[i], -.05)), .02, 20);
  }
  function depo(p, d) { const g = parca('depo', 'Yakıt deposu', 'icten', 'tahmin', [.05, 0, .5]); yumusak(g, boya(0xa9b0b7, .7, .4), p, d, .02); silindir(g, mt.siyah, [p[0], p[1] + d[1] * .3, p[2] + d[2] / 2 + .012], .024, .03, 'z', 22); }
  function elektronik(l) { const g = parca('ecu', 'Kontrol ünitesi ve alçak gerilim', 'elektrik', 'tahmin', [.05, 0, .5]); for (const [x, y, z, a, b, c, m] of l) { yumusak(g, m ? boya(m, .1, .5) : boya(0x33383f, .3, .45), [x, y, z], [a, b, c], .006); for (let i = 0; i < 2; i++) kutu(g, mt.siyah, [x + a / 2 + .006, y + (i - .5) * b * .45, z], [.014, b * .32, c * .5]); } }
  function lidar(p, kaynak, ad = 'LiDAR', tip = 'silindir', renk = [0x2b5fb0, .2, .4]) { const g = parca('lidar', ad, 'otonom', kaynak, [.12, 0, .22]); if (tip === 'silindir') { silindir(g, boya(...renk), [p[0], p[1], p[2] - .012], .042, .05, 'z', 36); silindir(g, mt.beyaz, [p[0], p[1], p[2] + .026], .0425, .026, 'z', 36); } else { yumusak(g, boya(0xd6dade, .4, .4), p, [.1, .14, .062], .01); kutu(g, boya(0x0b0d10, .3, .12), [p[0] + .051, p[1], p[2]], [.002, .12, .046]); } }
  function kamera(l, kaynak) { const g = parca('kamera', 'Kameralar', 'otonom', kaynak, [.1, 0, .2]); for (const p of l) { yumusak(g, mt.siyah, p, [.04, .05, .036], .006); silindir(g, boya(0x20304a, .6, .1), [p[0] + .024, p[1], p[2]], .012, .012, 'x', 20); } }

  // ---------- merge static meshes per part and finish ----------
  function birlestir(g) {
    g.updateMatrixWorld(true); const ters = g.matrixWorld.clone().invert(), K = new Map(), sil2 = [];
    g.traverse(o => { if (!o.isMesh || o.userData.tek || o.userData.kabuk) return; const k = o.material.uuid + o.castShadow; if (!K.has(k)) K.set(k, []); K.get(k).push(o); sil2.push(o); });
    for (const L of K.values()) {
      let n = 0; const G = L.map(o => { const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(ters.clone().multiply(o.matrixWorld)); n += q.attributes.position.count; return q; }), geo = new T.BufferGeometry();
      for (const [ad, b] of [['position', 3], ['normal', 3], ['uv', 2]]) { const A = new Float32Array(n * b); let i = 0; for (const q of G) { const a = q.attributes[ad]; if (a) A.set(a.array, i); i += q.attributes.position.count * b; } geo.setAttribute(ad, new T.BufferAttribute(A, b)); }
      const o = new T.Mesh(geo, L[0].material); o.castShadow = L[0].castShadow; o.receiveShadow = true; g.add(o); G.forEach(q => q.dispose());
    }
    sil2.forEach(o => o.parent.remove(o));
  }

  // ---------- drawn contact shadow under the car ----------
  function zeminGolgesi() {
    const X0 = -.95, X1 = O.dm + 1.35, Y1 = 1, n = 160, d = tuval(Math.round((X1 - X0) * n), 2 * Y1 * n, q => {
      const leke = (x0, x1, y0, y1, bl, al) => { q.save(); q.shadowColor = `rgba(0,0,0,${al})`; q.shadowBlur = bl; q.shadowOffsetX = 9999; q.fillStyle = '#000'; q.fillRect((x0 - X0) * n - 9999, (y0 + Y1) * n, (x1 - x0) * n, (y1 - y0) * n); q.restore(); };
      leke(-.3, O.dm + .8, -.62, .62, 60, .3); leke(-.05, O.dm + .55, -.3, .3, 40, .32);
      for (const [x, iz, W] of [[O.dm, O.iz1, O.W1], [0, O.iz2, O.W2]]) for (const s of IKI) { const c = s * iz / 2; leke(x - .15, x + .15, c - W * .52, c + W * .52, 26, .5); leke(x - .055, x + .055, c - W * .46, c + W * .46, 9, .8); }
    });
    const o = new T.Mesh(new T.PlaneGeometry(X1 - X0, 2 * Y1), new T.MeshBasicMaterial({map: d, transparent: true, depthWrite: false, toneMapped: false})); o.rotation.x = -PI / 2; o.position.set((X0 + X1) / 2, .0012, 0); o.renderOrder = -1; o.userData.tek = true; kok.add(o);
  }

  const k = {T, O, P, mt, boya, renkli, parca, ag, kutu, yumusak, silindir, boru, hortum, yay, amortisor, izgara, boyali, etiket, levha, civata, mafsal, kanatcik, profil, yatay, kanat, duzKanat, kabuk, govde, burunYazi, kafes, simetrik, batarya, inverter, radyator, diferansiyel, motor4, motor1, depo, elektronik, lidar, kamera, IKI, lerp};
  const D = [.35, .7, 1.05, PI / 2, 2.1, 2.7]; // without tanim.kesit: superellipse sections (exponents in columns 6 and 7)
  const B = kabuk(tanim.govde, tanim.kesit || tanim.govde.map(s => [s[0], ...D.map(f => { const n = f > PI / 2 ? s[6] ?? 3.2 : s[5] ?? 2.6; return [Math.sin(f) ** (2 / n), Math.sign(Math.cos(f)) * Math.abs(Math.cos(f)) ** (2 / n), .06]; })])); k.B = B;
  const gv = parca('govde', tanim.govdeAd || 'Karbon monokok gövde', 'sasi', 'foto', [0, 0, .95]);
  govde(gv, B, tanim.kokpit, tanim.boya);
  for (const w of [].concat(tanim.kanatcik || [])) kanatcik({...w, m: w.renk ? renkli(w.renk) : mt.karbon});
  if (tanim.no) burunYazi(gv, B, ...tanim.no);
  for (const s of IKI) { teker(s, true); teker(s, false); }
  suspansiyon(B); cemberler(B); kokpit(B); surucu(); tanim.yap(k);
  Object.values(P).forEach(birlestir);
  zeminGolgesi(); P.surucu.visible = false;

  // ---------- state ----------
  const dis = ['govde', 'onkanat', 'arkakanat', 'tabanL', 'tabanR', 'kapak'], kabuklar = [];
  Object.entries(P).forEach(([id, g]) => { if (dis.includes(id)) g.traverse(o => { if (o.isMesh) kabuklar.push([o, o.material, null, id]); }); });
  function saydam(durum) { // 'dolu' | 'saydam' | 'gizli'
    for (const r of kabuklar) {
      const [o, m] = r, bu = r[3] === 'govde' || r[3] === 'kapak'; o.visible = !(durum === 'gizli' && bu);
      if (durum === 'saydam') { if (!r[2]) { r[2] = m.clone(); Object.assign(r[2], {transparent: true, opacity: bu ? .16 : .3, depthWrite: false}); } o.material = r[2]; o.castShadow = false; } else { o.material = m; o.castShadow = true; }
    }
  }
  function patlat(t) { Object.values(P).forEach(g => { const p = g.userData.patlat; g.position.set(p[0] * t, p[1] * t, p[2] * t); }); }
  function sil3() { kok.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); kabuklar.forEach(r => { r[1].dispose(); r[2] && r[2].dispose(); }); dokular.forEach(t => t.dispose()); }
  return {id, kok, arac, parcalar: P, olcu: O, saydam, patlat, sil: sil3, uc: tanim.uc};
}
return {kur, studyo, ARAC: {}};
})();
