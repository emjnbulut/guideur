// Tracks of the four manual dynamic disciplines (FS Rules 2027, D 4 to D 7): centre line, edges, cones, passing zones, ideal line, speed profile.
// Metres, x east, y north. Everything stands on one flat asphalt field. Runs without a browser, so node can test it.
const {PI, hypot, atan2, sin, cos, tan, abs, min, max, sqrt, sign, round, floor, ceil} = Math, G = 9.81;
export const sinirla = (x, a, b) => max(a, min(b, x)), sar = a => atan2(sin(a), cos(a));
export const ALAN = {x0: -152, x1: 176, y0: -19, y1: 186}; // the asphalt field, tyre barrier on its edge

// puan, tmax, pmin: D 9.1.1 and table 9. hak = runs per team (table 7, manual). doo, oc in seconds: D 10.1.7 (oc 0 = disqualified)
export const ETAP = {
  hizlanma: {ad: 'Hızlanma', puan: 50, tmax: 1.7, pmin: .05, hak: 2, doo: 2, oc: 0},
  skidpad: {ad: 'Skidpad', puan: 50, tmax: 1.35, pmin: .05, hak: 2, doo: .2, oc: 0},
  autocross: {ad: 'Autocross', puan: 100, tmax: 1.4, pmin: .1, hak: 4, doo: 2, oc: 10},
  dayaniklilik: {ad: 'Dayanıklılık', puan: 250, tmax: 1.5, pmin: .1, hak: 1, doo: 2, oc: 10}
};
export const puanHesap = (etap, t, tmin) => { const e = ETAP[etap]; if (!t) return 0; const P = e.puan, a = P * e.pmin, T = tmin * e.tmax; return (P - a) * ((T - min(t, T)) / (T - tmin)) ** 2 + a; };

// Autocross and Endurance lap: [x, y, corner radius]. No straight longer than 80 m, no corner tighter than the 9 m turning circle.
const KOSE = [[62, 0, 12], [62, 34, 9], [118, 34, 15], [118, 92, 10], [70, 92, 9], [70, 126, 11], [134, 126, 8.6], [134, 146, 8.6], [30, 146, 13], [30, 104, 8], [-22, 104, 10], [-22, 150, 12], [-98, 150, 17], [-98, 98, 9], [-58, 98, 8], [-58, 64, 8], [-4, 64, 9], [-4, 34, 9], [-106, 34, 15], [-106, 0, 15]];
const YARI = 2.8, SERIT = 3.6; // half width of the track (5.6 m, the rule asks for 3 m or more), width of the slow lane
// slaloms: first cone x, y, step x, number. Cones 9 to 12 m apart suit both disciplines (D 6.1.1, D 7.1.2)
const SLALOM = [{x: 112, y: 146, dx: -11, n: 6, ilk: 1}, {x: -83, y: 0, dx: 10.6, n: 6, ilk: -1}];
const GECIS = [{x0: -16, x1: -87, y: 34, yan: -1, ad: 'A'}, {x0: -37, x1: -80, y: 150, yan: -1, ad: 'B'}]; // passing zones: slow lane on the right

export function pistKur(etap) {
  const kapali = etap === 'autocross' || etap === 'dayaniklilik'; let P = [], N, boy, ds, m; const ek = (x, y) => { const p = P.at(-1); if (!p || hypot(x - p[0], y - p[1]) > .04) P.push([x, y]); };
  const cizgi = (x, y) => { const p = P.at(-1), n = ceil(hypot(x - p[0], y - p[1]) * 2); for (let i = 1; i <= n; i++) ek(p[0] + (x - p[0]) * i / n, p[1] + (y - p[1]) * i / n); };
  const yay = (cx, cy, r, a0, d) => { const n = ceil(abs(d) * r * 3); for (let i = 1; i <= n; i++) ek(cx + r * cos(a0 + d * i / n), cy + r * sin(a0 + d * i / n)); };
  if (kapali) { const n = KOSE.length; ek(0, 0); KOSE.forEach(([x, y, r], i) => { const [ax, ay] = KOSE[(i + n - 1) % n], [bx, by] = KOSE[(i + 1) % n], a = atan2(y - ay, x - ax), b = atan2(by - y, bx - x), d = sar(b - a), o = r * tan(abs(d) / 2), R = r * sign(d), x0 = x - o * cos(a), y0 = y - o * sin(a); cizgi(x0, y0); yay(x0 - R * sin(a), y0 + R * cos(a), r, a - PI / 2 * sign(d), d); }); cizgi(-.4, 0); }
  else if (etap === 'hizlanma') { ek(-30, 0); cizgi(142, 0); }
  else { ek(3, 5); cizgi(20, 5); for (let i = 0; i < 2; i++) yay(20, 5 - 9.125, 9.125, PI / 2, -2 * PI); for (let i = 0; i < 2; i++) yay(20, 5 + 9.125, 9.125, -PI / 2, 2 * PI); cizgi(52, 5); }

  // even spacing
  const esit = L => { const S = [0], u = kapali ? L.length : L.length - 1; for (let i = 0; i < u; i++) { const a = L[i], b = L[(i + 1) % L.length]; S.push(S[i] + hypot(b[0] - a[0], b[1] - a[1])); } const B = S.at(-1), n = N || (N = kapali ? 64 * round(B / 64) : round(B) + 1), o = []; let j = 0; for (let i = 0; i < n; i++) { const s = B * i / (kapali ? n : n - 1); while (j < u - 1 && S[j + 1] < s) j++; const a = L[j], b = L[(j + 1) % L.length], f = min(1, (s - S[j]) / (S[j + 1] - S[j] || 1)); o.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } boy = B; ds = B / (kapali ? n : n - 1); return o; };
  P = esit(P); m = kapali ? i => (i % N + N) % N : i => max(0, min(N - 1, i)); if (kapali) { for (let t = 0; t < 8; t++) P = P.map((p, i) => { const a = P[m(i - 1)], b = P[m(i + 1)]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; }); P = esit(P); }
  const D = k => new Float64Array(N).map((_, i) => k(i)), yum = (A, t) => { for (; t--;) A = D(i => (A[m(i - 1)] + 2 * A[i] + A[m(i + 1)]) / 4); return A; };
  const x = D(i => P[i][0]), y = D(i => P[i][1]), a = D(i => atan2(y[m(i + 1)] - y[m(i - 1)], x[m(i + 1)] - x[m(i - 1)])), k = yum(D(i => sar(a[m(i + 2)] - a[m(i - 2)]) / ((m(i + 2) - m(i - 2) + (kapali ? N : 0)) % N * ds || 1)), 2);
  const g = {etap, kapali, N, ds, boy, x, y, a, k, m, koniler: [], slalom: [], gecis: [], cizgiler: []};
  g.at = (s, w = 0) => { s = kapali ? (s % boy + boy) % boy : sinirla(s, 0, boy - 1e-6); const f = s / ds, i = min(N - 1, floor(f)), j = m(i + 1), u = f - floor(f), h = a[i] + sar(a[j] - a[i]) * u, X = x[i] + (x[j] - x[i]) * u, Y = y[i] + (y[j] - y[i]) * u; return {x: X - sin(h) * w, y: Y + cos(h) * w, a: h, i, s}; };
  // nearest point, searched around the last known node, so a spin cannot skip part of the lap
  g.bul = (px, py, son, ara = 7) => { let e = 1e9, o = m(son); for (let q = son - ara; q <= son + ara; q++) { const i = m(q), d = (px - x[i]) ** 2 + (py - y[i]) ** 2; if (d < e) { e = d; o = i; } } const c = cos(a[o]), s = sin(a[o]), dx = px - x[o], dy = py - y[o], u = dx * c + dy * s, sy = o * ds + u; return {i: o, s: kapali ? (sy + boy) % boy : sy, yan: dy * c - dx * s, a: a[o] + k[o] * sinirla(u, -2, 2)}; };
  const dugum = (px, py) => { let e = 1e9, o = 0; for (let i = 0; i < N; i++) { const d = (px - x[i]) ** 2 + (py - y[i]) ** 2; if (d < e) { e = d; o = i; } } return o; };

  // edges: distance from the centre line to the painted line on each side, and where the ideal line may go
  const yari = etap === 'hizlanma' ? 1.75 : etap === 'skidpad' ? 1.5 : YARI, sol = D(() => yari), sag = D(() => yari), A = .9, lo = D(() => 0), hi = D(() => 0);
  if (kapali) {
    for (const S of SLALOM) for (let j = 0; j < S.n; j++) { const cx = S.x + j * S.dx, i = dugum(cx, S.y), yan = j % 2 ? -S.ilk : S.ilk; g.slalom.push({s: i * ds, i, yan, x: cx, y: S.y}); for (let q = -9; q <= 9; q++) { const e = m(i + q), w = YARI + .85 * min(1, (10 - abs(q)) / 4); sol[e] = max(sol[e], w); sag[e] = max(sag[e], w); } }
    if (etap === 'dayaniklilik') for (const Z of GECIS) { const i0 = dugum(Z.x0, Z.y), i1 = dugum(Z.x1, Z.y), n = m(i1 - i0), K = Z.yan > 0 ? sol : sag; for (let q = 0; q <= n; q++) { const e = m(i0 + q), t = min(q, n - q) * ds; K[e] = YARI + SERIT * sinirla(t / 9, 0, 1); } g.gecis.push({...Z, i0, i1, s0: i0 * ds, s1: i0 * ds + n * ds, uz: n * ds, w: Z.yan * (YARI + SERIT / 2 + .1)}); }
  }
  g.sol = sol; g.sag = sag; g.yari = yari; g.serit = SERIT; for (let i = 0; i < N; i++) { hi[i] = min(sol[i], kapali ? 3.65 : 9) - A; lo[i] = -min(sag[i], 3.65) + A; if (g.gecis.length && abs(sag[i]) > 3.66) lo[i] = -YARI + A; } for (const z of g.gecis) for (let q = 0; q <= m(z.i1 - z.i0); q++) lo[m(z.i0 + q)] = -YARI + A;
  for (const c of g.slalom) for (let q = -1; q <= 1; q++) { const e = m(c.i + q); c.yan > 0 ? lo[e] = 1.12 : hi[e] = -1.12; }
  g.bas = kapali ? 0 : etap === 'hizlanma' ? 30 : 17; g.son = kapali ? boy : etap === 'hizlanma' ? 105 : 17 + 4 * 2 * PI * 9.125; // start and finish line

  // ---------- cones: 1 blue (left), 2 yellow (right), 3 tall orange (start, finish), 4 orange (slalom, lane) ----------
  const koni = (px, py, tip, i) => g.koniler.push({x: px, y: py, tip, i: m(i)}), nk = (i, w) => [x[m(i)] - sin(a[m(i)]) * w, y[m(i)] + cos(a[m(i)]) * w];
  if (kapali) {
    g.giris = {s0: boy - 25, s1: boy - 9}; g.cikis = {s0: 13, s1: 33}; const bos = i => { const s = i * ds; return etap === 'dayaniklilik' && (s > g.giris.s0 - 5 && s < g.giris.s1 || s > g.cikis.s0 && s < g.cikis.s1); };
    for (const s of [1, -1]) { let son = null; for (let i = 0; i < N; i++) { if (s < 0 && bos(i)) { son = null; continue; } if (i < 4 || i > N - 4) continue; const p = nk(i, s * ((s > 0 ? sol : sag)[i] + .22)); if (son && hypot(p[0] - son[0], p[1] - son[1]) < 3.9) continue; koni(...p, s > 0 ? 1 : 2, i); son = p; } }
    for (const w of [YARI + .3, YARI + .85]) for (const s of [1, -1]) koni(...nk(0, s * w), 3, 0);
    for (const c of g.slalom) koni(c.x, c.y, 4, c.i); for (const z of g.gecis) for (let q = 11; q <= z.uz - 11; q += 5) { const i = z.i0 + round(q / ds); koni(...nk(i, z.yan * (YARI + .12)), 4, i); }
  } else if (etap === 'hizlanma') { for (let s = 5; s <= 170; s += 5) for (const q of [1, -1]) if (s !== 30 && s !== 105) koni(-30 + s, q * (yari + .2), q > 0 ? 1 : 2, s); for (const s of [30, 105]) for (const q of [1, -1]) for (const w of [.25, .8]) koni(-30 + s, q * (yari + w), 3, s); }
  else { const C = [[20, 5 - 9.125, 17], [20, 5 + 9.125, 17 + 2 * 2 * PI * 9.125]]; C.forEach(([cx, cy, s0], j) => { const yon = j ? 1 : -1, tip0 = j ? 1 : 2; for (let q = 0; q < 17; q++) { const f = q / 17 * 2 * PI + .18, i = round((s0 + f * 9.125) / ds), h = (j ? -PI / 2 : PI / 2) + yon * f; koni(cx + cos(h) * 7.45, cy + sin(h) * 7.45, tip0, i); } for (let q = 0; q < 13; q++) { const f = (q + .5) / 13 * (2 * PI - 1.5) + .75, i = round((s0 + f * 9.125) / ds), h = (j ? -PI / 2 : PI / 2) + yon * f; koni(cx + cos(h) * 10.8, cy + sin(h) * 10.8, 3 - tip0, i); } }); for (const [px, i] of [[4, 1], [8, 5], [12, 9], [36, N - 16], [40, N - 12], [44, N - 8]]) for (const q of [1, -1]) koni(px, 5 + q * 1.75, 3, i); }
  g.kova = Array.from({length: N}, () => []); g.koniler.forEach((c, n) => { c.no = n; const L = etap === 'skidpad' ? [0, 1, 2, 3].map(t => t * 2 * PI * 9.125) : [0]; if (etap === 'skidpad') { for (let i = 0; i < N; i++) if (hypot(x[i] - c.x, y[i] - c.y) < 4.2) g.kova[i].push(c); } else for (const _ of L) g.kova[c.i].push(c); });

  // ---------- ideal line: K1999, every point moves until its curvature is the average of its neighbours ----------
  if (kapali) {
    const w = D(i => sinirla(0, lo[i], hi[i])), lx = new Float64Array(x), ly = new Float64Array(y), koy = (i, v, pay = 0) => { w[i] = sinirla(v, lo[i] - pay, hi[i] + pay); lx[i] = x[i] - sin(a[i]) * w[i]; ly[i] = y[i] + cos(a[i]) * w[i]; }; for (let i = 0; i < N; i++) koy(i, w[i]);
    const egri = (p, i, q) => { const x1 = lx[q] - lx[i], y1 = ly[q] - ly[i], x2 = lx[p] - lx[i], y2 = ly[p] - ly[i], x3 = lx[q] - lx[p], y3 = ly[q] - ly[p]; return 2 * (x1 * y2 - x2 * y1) / sqrt((x1 * x1 + y1 * y1) * (x2 * x2 + y2 * y2) * (x3 * x3 + y3 * y3)); };
    const ayar = (p, i, q, hedef) => { const c = -sin(a[i]), s = cos(a[i]), dx = lx[q] - lx[p], dy = ly[q] - ly[p], pay = dx * s - dy * c; if (abs(pay) < 1e-6) return; const w0 = sinirla((dx * (ly[p] - y[i]) - dy * (lx[p] - x[i])) / pay, -6, 6); koy(i, w0 + .01, 8); const r = egri(p, i, q) / .01; koy(i, abs(r) < 1e-7 ? w0 : w0 + hedef / r); };
    for (let adim = 16; adim >= 1; adim >>= 1) {
      for (let t = 180 * sqrt(adim) | 0; t--;) for (let i = 0; i < N; i += adim) { const p = m(i - adim), pp = m(p - adim), q = m(i + adim), qq = m(q + adim), r0 = egri(pp, p, i), r1 = egri(i, q, qq), l0 = hypot(lx[i] - lx[p], ly[i] - ly[p]), l1 = hypot(lx[i] - lx[q], ly[i] - ly[q]); ayar(p, i, q, (l1 * r0 + l0 * r1) / (l0 + l1)); }
      if (adim > 1) for (let i = 0; i < N; i += adim) { const q = m(i + adim), p = m(i - adim), qq = m(q + adim), r0 = egri(p, i, q), r1 = egri(i, q, qq); for (let j = 1; j < adim; j++) { const u = j / adim, e = i + j; ayar(i, e, q, 0); ayar(i, e, q, r0 + (r1 - r0) * u); } }
    }
    g.cizgi = yum(w, 2);
  } else g.cizgi = etap === 'hizlanma' ? D(() => 0) : yum(D(i => { const s = i * ds - 17, B = 2 * 2 * PI * 9.125; return s < 0 || s > 2 * B ? 0 : s < B ? -.42 : .42; }), 14);
  const X = D(i => x[i] - sin(a[i]) * g.cizgi[i]), Y = D(i => y[i] + cos(a[i]) * g.cizgi[i]), H = D(i => atan2(Y[m(i + 1)] - Y[m(i - 1)], X[m(i + 1)] - X[m(i - 1)])), J = D(i => max(.2, hypot(X[m(i + 1)] - X[i], Y[m(i + 1)] - Y[i])));
  g.cizgiK = yum(D(i => sar(H[m(i + 2)] - H[m(i - 2)]) / (J[m(i - 2)] + J[m(i - 1)] + J[i] + J[m(i + 1)])), 2); g.cizgiDs = J;

  // Speed profile of one car on the ideal line. tut = share of its grip the driver uses.
  g.hiz = (sp, tut = 1) => {
    const mu = 1.36 * tut, c = .6125 * sp.ClA / sp.mass, cd = .6125 * sp.CdA / sp.mass, v = D(i => { const q = abs(g.cizgiK[i]) - mu * c; return q > 1e-4 ? min(38, sqrt(mu * G / q)) : 38; }), kalan = (i, u) => sqrt(max(0, 1 - (u * u * abs(g.cizgiK[i]) / (mu * (G + c * u * u))) ** 2)), tr = kapali ? 2 : 1; if (!kapali) v[N - 1] = 1.5;
    for (let t = 0; t < tr; t++) for (let i = kapali ? N - 1 : N - 2; i >= 0; i--) { const u = v[m(i + 1)], f = 1.22 * tut * (G + c * u * u) * max(.12, kalan(m(i + 1), u)) + cd * u * u; v[i] = min(v[i], sqrt(u * u + 2 * f * J[i])); }
    for (let t = 0; t < tr; t++) for (let i = 0; i < (kapali ? N : N - 1); i++) { const u = v[i], cek = (sp.awd ? .95 : .72) * mu * (G + c * u * u) * kalan(i, u), guc = .87 * min(sp.power, 2 * sp.motor) / (sp.mass * max(5, u)), f = min(cek, guc) - cd * u * u - .14; v[m(i + 1)] = min(v[m(i + 1)], sqrt(max(9, u * u + 2 * f * J[i]))); }
    let sure = 0; for (let i = 0; i < N; i++) sure += 2 * J[i] / (v[i] + v[m(i + 1)]); v.sure = sure; return v;
  };
  return g;
}
