// Drawing kit for the detailed part models (parca-a.js, parca-b.js). Unit: millimetre.
// Axes: x = main axis of round assemblies (left to right), y = up, z = towards the viewer.
import * as T from 'three';
export {T};
export const {PI, sin, cos, tan, min, max, abs, hypot, round, sqrt, atan2, floor} = Math;
export const lerp = (a, b, t) => a + (b - a) * t, dizi = (n, f) => Array.from({length: n}, (_, i) => f(i)), IKI = [1, -1];
const EK = {x: new T.Vector3(1, 0, 0), y: new T.Vector3(0, 1, 0), z: new T.Vector3(0, 0, 1)};

// ---------- materials ----------
function doku(n, ciz, tekrar) { const c = document.createElement('canvas'); c.width = c.height = n; ciz(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(tekrar, tekrar); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
function malzeme() {
  const S = (color, metalness, roughness, ek = {}) => new T.MeshStandardMaterial({color, metalness, roughness, ...ek}), renk = new Map();
  const kar = doku(64, (q, n) => { const a = n / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const u = (i + j) % 4 < 2, g = u ? q.createLinearGradient(i * a, 0, i * a + a, 0) : q.createLinearGradient(0, j * a, 0, j * a + a); g.addColorStop(0, u ? '#2b2e32' : '#17191b'); g.addColorStop(.5, u ? '#43474d' : '#26292c'); g.addColorStop(1, u ? '#2b2e32' : '#17191b'); q.fillStyle = g; q.fillRect(i * a, j * a, a + 1, a + 1); } }, .045);
  const M = {
    celik: S(0xc2c7cc, .95, .27), koyu: S(0x70757c, .9, .42), al: S(0xdadde0, .88, .36), islenmis: S(0xe6e8ea, .92, .22), dokum: S(0xa3a8ad, .55, .62), mag: S(0x8d9298, .6, .5), siyah: S(0x212327, .35, .46), mat: S(0x2b2d31, .1, .72),
    karbon: new T.MeshPhysicalMaterial({map: kar, metalness: .15, roughness: .44, clearcoat: .55, clearcoatRoughness: .25}), bakir: S(0xcf7a3e, .95, .3), pirinc: S(0xcda54c, .95, .3), nikel: S(0xd9d5c8, .95, .3), kaucuk: S(0x1a1b1d, 0, .84), kord: S(0xb98f55, .1, .8),
    pcb: S(0x12654a, .1, .48), pcbk: S(0x1a1d22, .2, .42), cip: S(0x111214, .1, .5), turuncu: S(0xff7d14, 0, .42), kirmizi: S(0xd2232c, .05, .38), mavi: S(0x1f63d8, .1, .38), sari: S(0xf2b918, .05, .42), yesil: S(0x24a866, .05, .42), beyaz: S(0xeceef0, 0, .5), gri: S(0x9a9fa6, .1, .55),
    kopuk: S(0xe5c991, 0, .95), sunger: S(0x35383d, 0, .98), kumas: S(0x3a3d44, 0, .95), kece: S(0x59483a, 0, .95), balata: S(0x4b4540, .15, .9), miknatis: S(0x9aa2ad, .9, .3), miknatis2: S(0x5b6470, .9, .34), sac: S(0x9097a0, .8, .45), teal: S(0x0f8d94, .1, .4),
    cam: new T.MeshPhysicalMaterial({color: 0xdfe9ec, metalness: 0, roughness: .08, transparent: true, opacity: .22, depthWrite: false, side: T.DoubleSide}), su: new T.MeshStandardMaterial({color: 0x3fa9d8, metalness: 0, roughness: .2, transparent: true, opacity: .62, depthWrite: false}), yakit: new T.MeshStandardMaterial({color: 0xe0a02c, roughness: .2, transparent: true, opacity: .55, depthWrite: false})
  };
  M.renk = (c, metalness = .05, roughness = .42) => { const k = c + '_' + metalness + '_' + roughness; if (!renk.has(k)) renk.set(k, S(c, metalness, roughness)); return renk.get(k); };
  M.isik = c => { const k = 'i' + c; if (!renk.has(k)) renk.set(k, S(c, 0, .4, {emissive: c, emissiveIntensity: .75})); return renk.get(k); };
  M.karbonDoku = kar; return M;
}
let ORT = null; export const mal = () => ORT ||= malzeme();

// ---------- kit ----------
export function takim() {
  const M = mal(), kok = new T.Group(), A = []; let g = kok;
  const V = p => new T.Vector3(...p), ekle = (o, p) => { if (p) o.position.set(...p); g.add(o); return o; }, mesh = (geo, m, p) => { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = !m.transparent; return ekle(o, p); };
  // turn a shape that was made along z (extrusions) or y (cylinders) to the wanted axis
  const yonZ = (geo, e) => { if (e === 'x') geo.rotateY(PI / 2); else if (e === 'y') geo.rotateX(-PI / 2); return geo; }, yonY = (geo, e) => { if (e === 'x') geo.rotateZ(-PI / 2); else if (e === 'z') geo.rotateX(PI / 2); return geo; };
  const k = {
    M, kok, A, V, get g() { return g; },
    // a sub-part: name, what it does, how far it moves when the assembly is opened
    alt(ad, metin, d = [0, 0, 0], o = {}) { g = new T.Group(); g.userData = {ad, metin, d, s: o.s ?? 0, etiket: o.etiket !== false, p: o.p}; kok.add(g); A.push(g); return g; },
    // everything drawn inside f goes to one group that can be placed and turned
    grup(p, f, r) { const u = g, n = new T.Group(); n.position.set(...p); if (r) n.rotation.set(...r); u.add(n); g = n; f(n); g = u; return n; },
    // same thing at many places: the first is drawn, the others share its geometry
    cok(L, f) { let ilk; L.forEach(([p, r, s], i) => { if (!i) ilk = k.grup(p, f, r); else { const c = ilk.clone(); c.position.set(...p); c.rotation.set(...(r || [0, 0, 0])); g.add(c); } if (s) g.children[g.children.length - 1].scale.set(...s); }); },
    cevre(n, R, f, o = {}) { k.cok(dizi(n, i => { const a = (o.a0 || 0) + i / n * (o.tam || 2 * PI); return [[o.x || 0, R * cos(a), R * sin(a)], [a, 0, 0]]; }), f); }, // round the x axis; inside f, y points outwards
    kut(p, [w, h, d], m, r = 1.5) { const q = min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01); if (q < .25) return mesh(new T.BoxGeometry(w, h, d), m, p); const x = w / 2 - q, y = h / 2 - q, s = new T.Shape(), R = q; s.moveTo(-x, -y - R + q * .0); s.lineTo(x, -h / 2); s.absarc(x, -y, R, -PI / 2, 0); s.lineTo(w / 2, y); s.absarc(x, y, R, 0, PI / 2); s.lineTo(-x, h / 2); s.absarc(-x, y, R, PI / 2, PI); s.lineTo(-w / 2, -y); s.absarc(-x, -y, R, PI, PI * 1.5); const b = min(q * .6, 2.5), geo = new T.ExtrudeGeometry(s, {depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 4}); geo.translate(0, 0, -d / 2 + b); return mesh(geo, m, p); },
    sil(p, r, L, m, {e = 'x', ic = 0, pah = min(1, r * .12), seg = 40, r2 = r} = {}) { const y = L / 2, P = ic ? [[ic, -y], [r - pah, -y], [r, -y + pah], [r2, y - pah], [r2 - pah, y], [ic, y], [ic, -y]] : [[0, -y], [r - pah, -y], [r, -y + pah], [r2, y - pah], [r2 - pah, y], [0, y]]; return mesh(yonY(koseli(P, seg), e), m, p); },
    // solid of revolution round x. P = [[x, r], ...]; ac = opening angle that is left out (cut-away view)
    don(m, P, {seg = 72, ac = 0, bas = 0, p, yumusak = false} = {}) { const Q = P.map(([x, r]) => [r, x]), L = 2 * PI - ac, geo = yumusak ? new T.LatheGeometry(Q.map(q => new T.Vector2(...q)), seg, bas, L) : koseli(Q, seg, bas, L); yonY(geo, 'x'); const o = mesh(geo, m, p); if (ac) { const s = new T.Shape(P.map(([x, r]) => new T.Vector2(x, r))); for (const a of [bas, bas + L]) { const y = new T.ShapeGeometry(s); const n = new T.Mesh(y, m.userData.cift ||= Object.assign(m.clone(), {side: T.DoubleSide})); n.rotation.x = a === bas ? 0 : 0; n.matrixAutoUpdate = false; n.matrix.makeBasis(new T.Vector3(1, 0, 0), new T.Vector3(0, -sin(a), cos(a)), new T.Vector3(0, -cos(a), -sin(a))); n.receiveShadow = true; o.add(n); } o.material = m.userData.cift || m; } return o; },
    // plate with holes. pts = outline in the plane; e = direction of the thickness
    levha(p, pts, t, m, {delik = [], e = 'z', pah = min(1, t * .2), bosluk = [], seg = 10} = {}) { const s = pts instanceof T.Shape ? pts : sekil(pts); for (const [x, y, r] of delik) { const h = new T.Path(); h.absarc(x, y, r, 0, 2 * PI, true); s.holes.push(h); } for (const b of bosluk) s.holes.push(new T.Path(sekil(b).getPoints(5).reverse())); const geo = new T.ExtrudeGeometry(s, {depth: t - 2 * pah, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: 1, curveSegments: seg}); geo.translate(0, 0, -t / 2 + pah); return mesh(yonZ(geo, e), m, p); },
    // gear round x: z teeth, module m, width b; ic = ring gear with outer radius ic
    disli(p, {z, m: mo, b, delik = 0, ic = 0, mat = M.celik, seg = 0}) { const R = z * mo / 2, a = mo, d = mo * 1.2, s = new T.Shape(), n = z, dis = ic ? R + d : R + a, dip = ic ? R - a : R - d, th = 2 * PI / n, P = []; for (let i = 0; i < n; i++) { const t = i * th; P.push([dip, t - th * .5], [dip, t - th * .33], [R, t - th * .25], [dis, t - th * .13], [dis, t + th * .13], [R, t + th * .25], [dip, t + th * .33]); } const xy = P.map(([r, t]) => new T.Vector2(r * cos(t), r * sin(t))); if (ic) { s.absarc(0, 0, ic, 0, 2 * PI); s.holes.push(new T.Path(xy.reverse())); } else { s.setFromPoints(xy); s.closePath(); if (delik) { const h = new T.Path(); h.absarc(0, 0, delik, 0, 2 * PI, true); s.holes.push(h); } } const geo = new T.ExtrudeGeometry(s, {depth: b, bevelEnabled: false, curveSegments: seg || (ic ? 48 : 20)}); geo.translate(0, 0, -b / 2); return mesh(yonZ(geo, 'x'), mat, p); },
    boru(pts, r, m, {seg, kapali = false, duz = false, ger = .5, kose = 10} = {}) { const v = pts.map(V), c = duz ? yolDuz(v, duz === true ? r * 2.2 : duz) : new T.CatmullRomCurve3(v, kapali, 'centripetal', ger), n = seg || min(260, max(6, round(c.getLength() / max(2.4, r * .8)))); const o = mesh(new T.TubeGeometry(c, n, r, kose, kapali), m); if (!kapali) for (const u of [0, 1]) { const s = mesh(new T.CircleGeometry(r, kose), m); s.position.copy(c.getPointAt(u)); const t = c.getTangentAt(u); if (!u) t.negate(); s.lookAt(s.position.clone().add(t)); } return o; },
    yay(p, R, r, tur, L, m, e = 'y') { const P = []; for (let i = 0; i <= tur * 18; i++) { const u = i / (tur * 18), a = u * tur * 2 * PI, y = min(max((u * tur - .9) / (tur - 1.8), 0), 1); P.push(new T.Vector3(R * cos(a), -L / 2 + r + (L - 2 * r) * lerp(u, y, .55), R * sin(a))); } const geo = new T.TubeGeometry(new T.CatmullRomCurve3(P), P.length, r, 8); return mesh(yonY(geo, e), m, p); },
    // socket head screw: the head sits at p, the shank points along e * yon
    civ(p, d, L, e = 'x', yon = -1, m = M.celik) { return k.grup(p, () => { k.sil([0, 0, 0].map((_, i) => (('xyz'[i] === e) ? -yon * d * .5 : 0)), d * .82, d, m, {e, seg: 18}); k.sil([0, 0, 0].map((_, i) => ('xyz'[i] === e ? -yon * d * 1.001 : 0)), d * .42, .4, M.siyah, {e, seg: 6, pah: 0}); k.sil([0, 0, 0].map((_, i) => ('xyz'[i] === e ? yon * L / 2 : 0)), d / 2, L, m, {e, seg: 14}); }); },
    somun(p, d, e = 'x', m = M.celik) { return k.sil(p, d * .9, d * .8, m, {e, ic: d * .5, seg: 6, pah: 0}); },
    // ball bearing round x
    rulman(p, R, r, b) { return k.grup(p, () => { const w = (R - r) * .27; k.sil([0, 0, 0], R, b, M.celik, {ic: R - w, seg: 48}); k.sil([0, 0, 0], r + w, b, M.celik, {ic: r, seg: 48}); const o = (R + r) / 2, q = (R - r) / 2 - w * .7, n = max(6, round(2 * PI * o / (q * 2.5))); k.cevre(n, o, () => { mesh(new T.SphereGeometry(q, 14, 10), M.islenmis); }); }); },
    // rod end (spherical bearing) at p, shank towards yon (vector)
    mafsal(p, r, yon, L = r * 2.6, eks = 'z') { return k.grup(p, n => { k.sil([0, 0, 0], r, r * 1.1, M.koyu, {e: eks, ic: r * .72, seg: 26}); mesh(new T.SphereGeometry(r * .74, 18, 12), M.islenmis); k.sil([0, 0, 0], r * .4, r * 1.7, M.celik, {e: eks, ic: r * .3, seg: 16}); const d = V(yon).normalize(), s = mesh(new T.CylinderGeometry(r * .5, r * .5, L, 16), M.koyu); s.quaternion.setFromUnitVectors(EK.y, d); s.position.copy(d.multiplyScalar(r * .85 + L / 2)); }); },
    // moves the content of a sub-part into an inner group, so that it can move without touching the opened position
    ic(o) { const n = new T.Group(); while (o.children.length) n.add(o.children[0]); o.add(n); return n; },
    // turns group n round the z axis by a, so that the point p0 lands on p1
    don2(n, a, p0, p1 = p0) { n.rotation.z = a; n.position.set(p1[0] - p0[0] * cos(a) + p0[1] * sin(a), p1[1] - p0[0] * sin(a) - p0[1] * cos(a), 0); },
    // round bar or tube between two points
    cubuk(a, b, r, m, {seg = 20, r2 = r} = {}) { const A0 = V(a), B0 = V(b), d = B0.clone().sub(A0), o = mesh(new T.CylinderGeometry(r2, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(EK.y, d.normalize()); o.position.copy(A0.add(B0).multiplyScalar(.5)); return o; },
    kure(p, r, m, seg = 24) { return mesh(new T.SphereGeometry(r, seg, round(seg * .7)), m, p); }, mesh, ekle,
    // text or drawing on a flat face
    yazi(p, [w, h], ciz, {e = 'z', cz = 512, isik = false} = {}) { const c = document.createElement('canvas'); c.width = cz; c.height = round(cz * h / w); ciz(c.getContext('2d'), c.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = isik ? new T.MeshBasicMaterial({map: t}) : new T.MeshStandardMaterial({map: t, roughness: .55, transparent: true, polygonOffset: true, polygonOffsetFactor: -1}); m.userData.ozel = true; const geo = new T.PlaneGeometry(w, h); if (e === 'y') geo.rotateX(-PI / 2); else if (e === 'x') geo.rotateY(PI / 2); else if (e === '-z') geo.rotateY(PI); const o = mesh(geo, m, p); o.castShadow = false; return o; },
    // small circuit board: plate, chips, connectors
    kart(p, [w, d], {m = M.pcb, cip = [], soket = [], e = 'y', tane = 24, tohum = 7} = {}) { return k.grup(p, () => { k.kut([0, 0, 0], [w, 1.6, d], m, .2); for (const [x, z, a, b, h = 1.6, mm] of cip) k.kut([x, .8 + h / 2, z], [a, h, b], mm || M.cip, .3); for (const [x, z, a, b, h = 9, mm] of soket) k.kut([x, .8 + h / 2, z], [a, h, b], mm || M.beyaz, 1); let s = tohum; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, L = []; for (let i = 0; i < tane; i++) { const x = (R() - .5) * (w - 8), z = (R() - .5) * (d - 8); if ([...cip, ...soket].some(q => abs(x - q[0]) < q[2] / 2 + 2 && abs(z - q[1]) < q[3] / 2 + 2)) continue; L.push([x, z, R() > .5]); } const go = new T.BoxGeometry(2.4, 1.1, 1.3), im = new T.InstancedMesh(go, M.kord, L.length), m4 = new T.Matrix4(), ry = new T.Matrix4().makeRotationY(PI / 2); L.forEach(([x, z, y], i) => { m4.identity(); if (y) m4.copy(ry); m4.setPosition(x, 1.3, z); im.setMatrixAt(i, m4); }); g.add(im); }, e === 'x' ? [0, 0, -PI / 2] : e === 'z' ? [PI / 2, 0, 0] : undefined); },
    // honeycomb block: thin walled hexagons, instanced
    petek(p, [w, h, d], a = 6) { const s = new T.Shape(), H = new T.Path(), r = a * .577, R2 = r * .93; for (let i = 0; i < 6; i++) { const t = i * PI / 3, f = i ? 'lineTo' : 'moveTo'; s[f](r * cos(t), r * sin(t)); H[f](R2 * cos(-t), R2 * sin(-t)); } s.closePath(); H.closePath(); s.holes.push(H); const geo = new T.ExtrudeGeometry(s, {depth: h, bevelEnabled: false}); geo.rotateX(-PI / 2); geo.translate(0, -h / 2, 0); const L = [], dx = r * 1.5, dz = a; for (let i = 0; i * dx <= w; i++) for (let j = 0; j * dz + (i % 2 ? dz / 2 : 0) <= d; j++) L.push([-w / 2 + i * dx, -d / 2 + j * dz + (i % 2 ? dz / 2 : 0)]); const o = new T.InstancedMesh(geo, M.sac, L.length), m4 = new T.Matrix4(); L.forEach(([x, z], i) => o.setMatrixAt(i, m4.makeTranslation(x, 0, z))); o.castShadow = o.receiveShadow = true; return ekle(o, p); }
  };
  return k;
}
// lathe with hard edges: every segment of the profile gets its own normals
function koseli(P, seg, bas = 0, L = 2 * PI) {
  const pos = [], nor = [], ix = []; for (let i = 0; i < P.length - 1; i++) { const [r0, y0] = P[i], [r1, y1] = P[i + 1]; if (r0 < 1e-6 && r1 < 1e-6) continue; const dr = r1 - r0, dy = y1 - y0, l = hypot(dr, dy); if (l < 1e-6) continue; const nr = dy / l, ny = -dr / l, b = pos.length / 3; for (let j = 0; j <= seg; j++) { const a = bas + j / seg * L, s = sin(a), c = cos(a); pos.push(r0 * s, y0, r0 * c, r1 * s, y1, r1 * c); nor.push(nr * s, ny, nr * c, nr * s, ny, nr * c); if (j < seg) { const q = b + j * 2; ix.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(ix); return g;
}
// outline from points; a third number rounds that corner with this radius
export function sekil(pts) {
  const s = new T.Shape(), n = pts.length; for (let i = 0; i < n; i++) { const [x, y, r = 0] = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n]; if (!r) { i ? s.lineTo(x, y) : s.moveTo(x, y); continue; } const la = hypot(a[0] - x, a[1] - y), lb = hypot(b[0] - x, b[1] - y), q = min(r, la / 2, lb / 2), p0 = [x + (a[0] - x) / la * q, y + (a[1] - y) / la * q], p1 = [x + (b[0] - x) / lb * q, y + (b[1] - y) / lb * q]; i ? s.lineTo(...p0) : s.moveTo(...p0); s.quadraticCurveTo(x, y, ...p1); } s.closePath(); return s;
}
export const halkaDilim = (r0, r1, a0, a1) => { const s = new T.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath(); return s; };
// straight runs joined by round bends
export function yolDuz(v, R) { const c = new T.CurvePath(); let son = v[0]; for (let i = 1; i < v.length - 1; i++) { const a = v[i - 1].clone().sub(v[i]), b = v[i + 1].clone().sub(v[i]), q = min(R, a.length() / 2.05, b.length() / 2.05), p0 = v[i].clone().add(a.setLength(q)), p1 = v[i].clone().add(b.setLength(q)); if (son.distanceTo(p0) > .01) c.add(new T.LineCurve3(son.clone(), p0)); c.add(new T.QuadraticBezierCurve3(p0, v[i].clone(), p1)); son = p1; } c.add(new T.LineCurve3(son.clone(), v[v.length - 1])); return c; }
