// Runs of the four manual dynamic disciplines, drivers, flags, cones, contact and damage. No drawing here, so node can run it.
// Every car, the player's too, runs on the same tyre and motor model (fizik.js) with its own mass and drive.
import {Vehicle, Driver, dt, Hz} from './fizik.js';
import {sar, sinirla, ETAP, ALAN} from './gp-pist.js';
const {abs, sin, cos, tan, hypot, atan2, min, max, sign, floor, round, sqrt, PI} = Math, G = 9.81, GEO = {wheelbase: 1.55, track: 1.22, wheel_radius: .23}, KILIT = 25 * PI / 180;

// kg = published car mass without driver, kw = published power (≈ estimate for combustion cars). The engine side of fizik.js
// is written per side: torque Nm and power W of one side. Combustion cars use the same curve with their own power.
export const ARAC = {
  ur07e: {ad: 'UR-07E', okul: 'Uludağ Racing', kg: 240, guc: 'en çok 80 kW', cekis: 'Arkadan itiş', tip: 'e', renk: '#18b7ba', spec: {}},
  cat18x: {ad: 'CAT18x', okul: 'BCN eMotorsport', kg: 199, guc: '4 × 35 kW', cekis: 'Dört çeker', tip: 'e', renk: '#f0a53a', spec: {awd: .42, torque: 42, motor: 62000}},
  cat15x: {ad: 'CAT15x', okul: 'BCN eMotorsport', kg: 226, guc: '4 motor', cekis: 'İki teker', tip: 'e', renk: '#e9d44a', spec: {torque: 38, motor: 54000}},
  aquila: {ad: 'AQUILA', okul: 'Revolve NTNU', kg: 160, guc: '4 × 35,4 kW', cekis: 'Dört çeker', tip: 'e', renk: '#f4f6f8', spec: {awd: .42, torque: 40, motor: 60000}},
  sc26: {ad: 'SC26', okul: 'Squadra Corse PoliTo', kg: 210, guc: '4 × 35 kW', cekis: 'Dört çeker', tip: 'e', renk: '#4b8ff0', spec: {awd: .42, torque: 42, motor: 62000}},
  ft26: {ad: 'FT26', okul: 'FaSTTUBe', kg: 174, guc: '4 × 34 kW', cekis: 'Dört çeker', tip: 'e', renk: '#57c4f2', spec: {awd: .42, torque: 41, motor: 60000}},
  er26: {ad: 'ER26', okul: 'LiU Formula Student', kg: 225, guc: '124 kW', cekis: 'Arkadan itiş', tip: 'e', renk: '#59c46a', spec: {torque: 38, motor: 56000}},
  ur04: {ad: 'UR04', okul: 'Uludağ Racing', kg: 242, guc: '599 cc', cekis: 'Arkadan itiş', tip: 'y', renk: '#8fd3cf', spec: {power: 56000, torque: 35, motor: 32000}},
  f117: {ad: 'F-117', okul: 'High Speed Karlsruhe', kg: 162, guc: '488 cc', cekis: 'Arkadan itiş', tip: 'y', renk: '#d64a4a', spec: {power: 44000, torque: 30, motor: 26000}},
  stuttgart23: {ad: 'Stuttgart', okul: 'Rennteam Uni Stuttgart', kg: 194, guc: '599 cc', cekis: 'Arkadan itiş', tip: 'y', renk: '#b9bec6', spec: {power: 60000, torque: 36, motor: 34000}},
  c23: {ad: 'C-23', okul: 'CAT-Racing', kg: 175, guc: '599 cc', cekis: 'Arkadan itiş', tip: 'y', renk: '#f2713c', spec: {power: 60000, torque: 36, motor: 34000}}
};
const FIZIK = {mass: 315, ClA: 2 * 640 / (1.225 * 15.6 ** 2), CdA: 1.2, power: 80000, motor: 52000, awd: 0};
export const ozellik = id => ({...ARAC[id].spec, mass: ARAC[id].kg + 75});
export const DUZEY = {orta: {ad: 'Orta', tut: .7}, iyi: {ad: 'İyi', tut: .77}, usta: {ad: 'Usta', tut: .835}}; // tut = share of the grip a driver uses
const ON = 1.6, ARKA = -1.3, YAN = .7, KUTU = [(ON + ARKA) / 2, (ON - ARKA) / 2]; // body from its centre of mass: nose, tail, half width
const DARBE = .07, SDC_G = 8; // s a hard hit lasts (assumed), longitudinal g that opens the inertia switch (T 11.5.2: 8 to 11 g)
const YILDIZ = [[.84, -.6, 2], [.84, .6, 3], [-.71, -.6, 0], [-.71, .6, 1]]; // wheels: x, y, number in fizik.js

export class Kosu {
  // rakip = [{id, once, fark}]: cars sharing the track in Endurance, once = seconds they start before the player (minus: after), fark = change of grip use
  constructor(g, {ben = 'ur07e', rakip = [], tur = 1, duzey = 'iyi', tut = 0, tohum = 7, olay = () => {}} = {}) {
    this.g = g; this.etap = g.etap; this.E = ETAP[g.etap]; this.TUR = g.etap === 'dayaniklilik' ? tur : 1; this.olay = olay; let r = tohum; this.rast = () => (r = (r * 16807 + 11) % 2147483647) / 2147483647; this.duzey = DUZEY[duzey];
    this.ben = this.kur(ben, tut || this.duzey.tut, true); this.arac = [this.ben, ...rakip.map(q => Object.assign(this.kur(q.id, min(.85, this.duzey.tut * (.99 + this.rast() * .02) + (q.fark || 0)), false), {once: q.once}))]; this.saat = 0; this.adimNo = 0; this.t = 0;
    this.koni = g.koniler.map(c => ({...c, x0: c.x, y0: c.y, z: 0, vx: 0, vy: 0, vz: 0, eg: 0, veg: 0, yon: 0, don: 0, vdon: 0, dus: false, uyur: true, kalk: 0})); this.dagilan = new Set(); this.sirket = [];
    this.arac.forEach((c, i) => { c.no = i; this.dizil(c); if (!c.ben) c.gizli = true; });
  }
  kur(id, tut, ben) {
    const v = new Vehicle(GEO, () => {}, ozellik(id)); Object.assign(v, {lv: true, airs: true, ready: false, dc: 392}); v.settings.regen = ARAC[id].tip === 'e';
    return {id, ...ARAC[id], v, ben, tut, prof: this.g.hiz({...FIZIK, ...ozellik(id)}, tut), kay: 0, gir: {gas: 0, brake: 1, steer: 0}, tur: this.g.kapali ? -1 : 0, evre: 'bekle', t0: 0, turlar: [], iz: [], doo: 0, oc: 0, ek: 0, sure: 0, bitti: 0, dnf: '', dis: false, dur: 0, cim: 0, vur: 0, faz: this.rast() * 9, mavi: null, zSon: -1,
      rol: 0, vrol: 0, yun: 0, vyun: 0, z: 0, vz: 0, hasar: {on: 0, arka: 0, egri: 0, teker: [0, 0, 0, 0]}, hizK: 1};
  }
  // staging place: solo runs on the track just behind the line, Endurance in the entry lane beside the track
  dizil(c) { const g = this.g, serit = this.etap === 'dayaniklilik', s = serit ? g.boy - 33 : g.kapali ? g.boy - 2.2 : g.bas - ON - .3, p = g.at(s, serit ? -4.7 : g.cizgi[g.at(s).i]); c.v.place({x: p.x, y: p.y, a: p.a}); c.i = p.i; c.kay = 0; this.konum(c); }
  konum(c) { const b = this.g.bul(c.v.x, c.v.y, c.i); c.i = b.i; c.s = b.s; c.yan = b.yan; c.acii = b.a; c.yol = c.tur * (this.g.kapali ? this.g.boy : 0) + c.s; }
  yesil(c = this.ben) { if (c.evre !== 'bekle') return; c.evre = 'kos'; c.gizli = false; c.v.ready = true; c.kalkis = this.saat; this.olay('yesil', {c}); } // green flag: the car may go
  // Endurance: let the others drive until the player's turn
  *onKosu(adim = 400) { const L = this.arac.filter(c => c.once > 0), T = max(0, ...L.map(c => c.once)); this.onT = T; let n = 0; this.ben.gizli = true; while (this.saat < T) { this.adim(null); if (++n % adim === 0) yield this.saat / T; } this.ben.gizli = false; }

  // ---------- one computer driver, 100 times a second ----------
  dusun(c) {
    const g = this.g, v = c.v, u = max(0, v.u), on = 2.5 + .2 * u, ds = g.ds, h = g.m(c.i + round(on / ds)), h2 = g.m(c.i + round(u * .1 / ds)); let ist = g.cizgi[h], hv = c.prof[h2] * c.hizK, serbest = false;
    if (g.etap === 'dayaniklilik') {
      if (c.tur < 0 && c.s > g.boy / 2) { const q = sinirla((c.s + on - g.giris.s0) / 13, 0, 1); ist = -4.7 + (g.cizgi[h] + 4.7) * q; hv = min(hv, 9); serbest = true; }
      if (c.bitti) { const q = sinirla((c.s + on - g.cikis.s0) / 15, 0, 1); ist = g.cizgi[h] * (1 - q) - 6.2 * q; hv = min(hv, 8); serbest = true; }
      const m = c.mavi; if (m && !m.bos) { const d = g.kapali ? (c.s - m.z.s0 + g.boy * 1.5) % g.boy - g.boy / 2 : 0; if (d > -on && d < m.z.uz - 9) { const kal = m.z.uz - 14 - d; ist = m.z.w; hv = min(hv, m.gecildi ? 9 : max(2.2, sqrt(max(0, 2 * 5 * kal)) * .7), 9); serbest = true; } else if (d <= -on) hv = min(hv, sqrt(81 + 2 * 7 * max(0, -d))); }
    } else if (g.kapali) { if (c.bitti) hv = min(hv, 9); } else if (c.s > g.son + 1) hv = min(hv, sqrt(max(0, 2 * 7 * (g.boy - 9 - c.s))));
    for (const o of this.arac) { // cars ahead: follow, or pass a stopped one slowly
      if (o === c || o.gizli || o.evre === 'bekle') continue; let d = o.yol - c.yol; d -= round(d / g.boy) * g.boy; if (d < 0 || d > 42) continue; const dy = o.yan - c.yan, ou = o.v.u;
      if (abs(o.yan - ist) > 1.95 && abs(dy) > 1.6 || o.mavi?.girdi && !c.mavi) continue; if (ou < 2.4 && !o.mavi) { const q = o.yan > ist ? -1 : 1; ist = sinirla(o.yan + q * 1.95, -g.sag[h] - 1, g.sol[h] + 1); hv = min(hv, d < 9 ? 5 : sqrt(25 + 2 * 7 * (d - 9))); serbest = true; } else hv = min(hv, max(0, ou + (d - 5.5) * .8), sqrt(max(0, ou * ou + 2 * 8 * max(0, d - 4.6)))); }
    if (!serbest) ist = sinirla(ist + sin(this.saat * .4 + c.faz) * .05, -g.sag[h] + .74, g.sol[h] - .74);
    c.gir.steer = nisan(g, c, on, ist); const e = hv - u; c.gir.gas = e > -.15 && hv > .4 ? sinirla(.28 + e * .8, 0, 1) : 0; c.gir.brake = hv < .4 ? 1 : e < -.3 ? sinirla(-e * .36, 0, .95) : 0; if (abs(v.v) > 2.6) c.gir.gas *= .3; if (g.etap === 'hizlanma') c.gir.gas = min(c.gir.gas, .45 + (c.tut - .66) * 2.2 + (this.saat - (c.kalkis || 0)) * 1.1); // a weaker driver opens the throttle later
  }

  // ---------- flags of the passing zones (D 7.4): the slower car goes to the slow lane ----------
  bayraklar() {
    const g = this.g, B = g.boy; for (const c of this.arac) {
      if (c.evre !== 'kos' || c.tur < 0) continue;
      for (const z of g.gecis) { const dz = (z.s0 - c.s + B) % B, ad = c.tur + z.ad; if (dz < 34 && dz > 20 && c.zSon !== ad && !c.mavi) { let f = null; for (const o of this.arac) { if (o === c || o.evre !== 'kos' || o.tur < 0 || o.mavi) continue; let d = c.yol - o.yol; d -= floor(d / B) * B; if (d < max(13, o.v.u * 1.7) && (!f || d < f.d)) f = {o, d}; } if (f) { c.zSon = ad; c.mavi = {z, f: f.o, girdi: false, gecildi: false}; this.olay('mavi', {c, f: f.o, z}); } else if (dz < 21.5) c.zSon = ad; } }
      const m = c.mavi; if (!m) continue; const d = (c.s - m.z.s0 + B * 1.5) % B - B / 2; if (d > 4 && d < m.z.uz && c.yan * m.z.yan > g.yari + .25) m.girdi = true; let one = m.f.yol - c.yol; one -= round(one / B) * B;
      if (!m.gecildi && (one > 3.4 || m.f.evre !== 'kos')) { m.gecildi = true; this.olay('gecti', {c: m.f, o: c}); if (m.girdi) this.olay('yesilBayrak', {c}); } if (!m.bas && d > 0) m.bas = this.saat; if (!m.bos && m.bas && !m.gecildi && this.saat - m.bas > 9) m.bos = true;
      if (d > m.z.uz - 4 && d < B / 2 - 9) { if (!m.girdi && !m.gecildi && one > -26) { c.ek += 60; this.olay('bayrakCeza', {c}); } c.mavi = null; }
    }
  }

  // ---------- contact: flat rigid bodies, friction, damage ----------
  hiz2(c, px, py) { const v = c.v, cs = cos(v.a), sn = sin(v.a); return [v.u * cs - v.v * sn - v.yaw * (py - v.y), v.u * sn + v.v * cs + v.yaw * (px - v.x)]; }
  kose(c) { const v = c.v, cs = cos(v.a), sn = sin(v.a); return [[ON, YAN], [ON, -YAN], [ARKA, -YAN], [ARKA, YAN]].map(([a, b]) => [v.x + cs * a - sn * b, v.y + sn * a + cs * b]); }
  icinde(c, p) { const v = c.v, dx = p[0] - v.x, dy = p[1] - v.y, cs = cos(v.a), sn = sin(v.a), a = dx * cs + dy * sn, b = dy * cs - dx * sn; return a < ON + .02 && a > ARKA - .02 && abs(b) < YAN + .02; }
  // impulse (jx, jy) at a point. dt_ = how long the hit lasts
  darbe(c, jx, jy, px, py, sure = DARBE) {
    const v = c.v, m = v.spec.mass, cs = cos(v.a), sn = sin(v.a), dx = (jx * cs + jy * sn) / m, dy = (jy * cs - jx * sn) / m, rx = px - v.x, ry = py - v.y, lx = rx * cs + ry * sn, ly = ry * cs - rx * sn, dv = hypot(dx, dy); v.u += dx; v.v += dy; v.yaw = sinirla(v.yaw + (rx * jy - ry * jx) / v.Iz, -9, 9);
    // the body leans, dips and hops; the tyres lose load for a moment
    c.vyun -= dx * .34; c.vrol += dy * .42; if (dv > 3) c.vz += min(2.6, (dv - 3) * .32); c.vur = max(c.vur, dv); const gx = abs(dx) / sure / G, H = c.hasar, x = px, y = py, kir = (tur, k) => this.olay('hasar', {c, tur, k, x, y, dv, dx: jx / m, dy: jy / m}); if (gx > SDC_G) this.cekil(c, 'Atalet anahtarı açıldı', gx);
    if (lx > .95 && dv > 2.1 && !H.on) { H.on = 1; kir('on'); } if (lx < -.85 && dv > 2.4 && !H.arka) { H.arka = 1; kir('arka'); }
    if (dv > 2.2) { const w = YILDIZ.map(([a, b, k]) => [hypot(a - lx, b - ly), k]).sort((a, b) => a[0] - b[0])[0]; if (w[0] < .95) { if (dv > 6.2 && !H.teker[w[1]]) { H.teker[w[1]] = 1; kir('teker', w[1]); this.cekil(c, 'Tekerlek koptu'); } else if (abs(dy) > 1.4) { H.egri = sinirla(H.egri + sign(dy) * min(.09, dv * .014), -.16, .16); kir('egri', w[1]); } } }
    this.aero(c);
  }
  aero(c) { const H = c.hasar, P = c.v.spec; P.ClA = FIZIK.ClA * (1 - .4 * H.on - .48 * H.arka); P.on = (.45 - .38 * H.on) / (1 - .4 * H.on - .48 * H.arka) * (H.on && H.arka ? 1.4 : 1); P.CdA = FIZIK.CdA * (1 - .2 * H.on - .35 * H.arka); c.hizK = 1 - .1 * H.on - .11 * H.arka - abs(H.egri) * .8; }
  cekil(c, neden, gx = 0) { if (c.dnf || c.bitti) return; c.dnf = neden; c.vurG = gx; c.v.ready = false; c.dnfT = this.saat; this.olay('dnf', {c, neden, g: gx}); }
  carpis() {
    const A = this.arac; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
      const a = A[i], b = A[j]; if (a.gizli || b.gizli || a.z > .45 || b.z > .45 || hypot(a.v.x - b.v.x, a.v.y - b.v.y) > 3.4) continue; const P = this.kose(a), Q = this.kose(b), M = L => [(L[0][0] + L[2][0]) / 2, (L[0][1] + L[2][1]) / 2], ca = M(P), cb = M(Q); let en = 1e9, nx = 0, ny = 0;
      for (const h of [a.v.a, a.v.a + PI / 2, b.v.a, b.v.a + PI / 2]) { const ex = cos(h), ey = sin(h), pr = L => { let lo = 1e9, hi = -1e9; for (const p of L) { const q = p[0] * ex + p[1] * ey; lo = min(lo, q); hi = max(hi, q); } return [lo, hi]; }, [a0, a1] = pr(P), [b0, b1] = pr(Q), o = min(a1, b1) - max(a0, b0); if (o <= 0) { en = -1; break; } if (o < en) { en = o; const s = (cb[0] - ca[0]) * ex + (cb[1] - ca[1]) * ey < 0 ? -1 : 1; nx = ex * s; ny = ey * s; } } if (en <= 0) continue;
      const T = [...P.filter(p => this.icinde(b, p)), ...Q.filter(p => this.icinde(a, p))], n = T.length || 1, px = T.length ? T.reduce((t, p) => t + p[0], 0) / n : (ca[0] + cb[0]) / 2, py = T.length ? T.reduce((t, p) => t + p[1], 0) / n : (ca[1] + cb[1]) / 2, ma = a.v.spec.mass, mb = b.v.spec.mass, K = ma + mb;
      a.v.x -= nx * en * .8 * mb / K; a.v.y -= ny * en * .8 * mb / K; b.v.x += nx * en * .8 * ma / K; b.v.y += ny * en * .8 * ma / K; const [ux, uy] = this.hiz2(a, px, py), [wx, wy] = this.hiz2(b, px, py), rx = wx - ux, ry = wy - uy, vn = rx * nx + ry * ny; if (vn >= 0) continue;
      const kol = (c, ex, ey) => ((px - c.v.x) * ey - (py - c.v.y) * ex) ** 2 / c.v.Iz, e = vn > -1.5 ? 0 : .14, Jn = -(1 + e) * vn / (1 / ma + 1 / mb + kol(a, nx, ny) + kol(b, nx, ny)), tx = -ny, ty = nx, vt = rx * tx + ry * ty, Jt = sinirla(-vt / (1 / ma + 1 / mb + kol(a, tx, ty) + kol(b, tx, ty)), -.38 * Jn, .38 * Jn), jx = nx * Jn + tx * Jt, jy = ny * Jn + ty * Jt;
      this.darbe(a, -jx, -jy, px, py); this.darbe(b, jx, jy, px, py); if (vn < -.5) { this.olay('temas', {a, b, s: -vn, x: px, y: py}); if (this.saat - (this.temasT ?? -9) > 3) { this.temasT = this.saat; let d = b.yol - a.yol; d -= round(d / this.g.boy) * this.g.boy; const suc = d > 0 ? a : b; suc.ek += 120; this.olay('temasCeza', {c: suc, o: suc === a ? b : a}); } }
    }
    // tyre barrier on the edge of the field
    const F = 5.4; for (const c of A) { if (c.gizli) continue; const v = c.v; if (v.x > ALAN.x0 + 3 && v.x < ALAN.x1 - 3 && v.y > ALAN.y0 + 3 && v.y < ALAN.y1 - 3) continue;
      for (const [nx, ny, d0] of [[1, 0, ALAN.x0], [-1, 0, -ALAN.x1], [0, 1, ALAN.y0], [0, -1, -ALAN.y1]]) { let en = 0, p = null; for (const q of this.kose(c)) { const d = d0 - (q[0] * nx + q[1] * ny); if (d > en) { en = d; p = q; } } if (!p) continue; v.x += nx * en; v.y += ny * en; const [px, py] = p, [wx, wy] = this.hiz2(c, px, py), vn = wx * nx + wy * ny; if (vn >= 0) continue; const ma = v.spec.mass, kol = (ex, ey) => ((px - v.x) * ey - (py - v.y) * ex) ** 2 / v.Iz, Jn = -(vn > -1.5 ? 1 : 1.2) * vn / (1 / ma + kol(nx, ny)), tx = -ny, ty = nx, vt = wx * tx + wy * ty, Jt = sinirla(-vt / (1 / ma + kol(tx, ty)), -.55 * Jn, .55 * Jn); this.darbe(c, nx * Jn + tx * Jt, ny * Jn + ty * Jt, px, py, .1); if (vn < -.8) this.olay('duvar', {a: c, s: -vn, x: px, y: py}); } }
  }

  // ---------- cones ----------
  koniler() {
    for (const c of this.arac) { if (c.gizli || c.z > .3) continue; const v = c.v, cs = cos(v.a), sn = sin(v.a), dene = k => { const dx = k.x - v.x, dy = k.y - v.y; if (abs(dx) > 2.2 || abs(dy) > 2.2) return; const a = dx * cs + dy * sn, b = dy * cs - dx * sn, r = k.dus ? .05 : k.tip === 3 ? .16 : .12; if (a > ON + r || a < ARKA - r || abs(b) > YAN + r || k.z > .5) return;
        const onden = min(ON + r - a, a - ARKA + r) < YAN + r - abs(b), nx = onden ? (a > .15 ? cs : -cs) : -sn * sign(b || 1), ny = onden ? (a > .15 ? sn : -sn) : cs * sign(b || 1), [wx, wy] = this.hiz2(c, k.x, k.y), vn = (wx - k.vx) * nx + (wy - k.vy) * ny; if (vn <= .05) { k.x += nx * .02; k.y += ny * .02; return; }
        const q = vn * (1.02 + this.rast() * .25), kac = (this.rast() - .5) * vn * .5; k.vx += nx * q - ny * kac; k.vy += ny * q + nx * kac; k.vz = max(k.vz, min(4.2, .5 + vn * (.1 + this.rast() * .14))); k.veg = vn * (1.1 + this.rast()); k.yon = atan2(k.vy, k.vx); k.vdon = (this.rast() - .5) * vn * 1.4; k.uyur = false; this.dagilan.add(k); v.u -= sign(v.u) * min(abs(v.u), .05); if (!k.dus) { k.dus = true; k.kalk = this.saat + 14 + this.rast() * 6; if (!c.bitti && !c.dnf) c.doo++; this.olay('koni', {c, k, s: vn}); } };
      for (let q = -4; q <= 4; q++) for (const n of this.g.kova[this.g.m(c.i + q)] || []) { const k = this.koni[n.no]; if (!k.dus) dene(k); } for (const k of this.dagilan) dene(k); }
  }
  koniAdim(h) {
    for (const k of this.dagilan) { if (k.uyur) { if (this.etap === 'dayaniklilik' && this.saat > k.kalk && !this.arac.some(c => !c.gizli && hypot(c.v.x - k.x0, c.v.y - k.y0) < 26)) { Object.assign(k, {x: k.x0, y: k.y0, z: 0, eg: 0, dus: false}); this.dagilan.delete(k); this.olay('koniKalk', {k}); } continue; }
      k.x += k.vx * h; k.y += k.vy * h; k.z += k.vz * h; k.vz -= G * h; k.don += k.vdon * h; const yer = k.z <= 0; if (yer) { k.z = 0; if (k.vz < -1) k.vz *= -.32; else k.vz = 0; const f = 1 - min(1, 5.2 * h); k.vx *= f; k.vy *= f; k.vdon *= f; } k.eg += k.veg * h; const son = round(k.eg / PI - .5) * PI + PI / 2; if (yer) { k.veg += (son - k.eg) * 70 * h; k.veg *= 1 - min(1, 9 * h); } if (yer && !k.vz && hypot(k.vx, k.vy) < .06 && abs(son - k.eg) < .03) { k.uyur = true; k.eg = son; k.vx = k.vy = 0; } }
  }

  // ---------- one physics step, 500 a second ----------
  adim(gir) { // gir = the player's own commands, filtered by Driver outside. null = the computer drives
    const g = this.g; this.adimNo++; this.t += dt; this.saat += dt; const dusun = this.adimNo % 5 === 0, seyrek = this.adimNo % 10 === 0;
    for (const c of this.arac) {
      if (c.gizli && !(c.evre === 'bekle' && !c.ben)) continue; const v = c.v; if (!c.ben && c.evre === 'bekle') { const T = (this.onT ?? 0) - c.once; if (this.saat > T - 6 && c.gizli && !this.arac.some(o => o !== c && !o.gizli && hypot(o.v.x - v.x, o.v.y - v.y) < 4)) { c.gizli = false; this.olay('hazir', {c}); } if (this.saat >= T && !c.gizli && this.bos(c)) this.yesil(c); if (c.gizli) continue; }
      if (dusun) this.konum(c); let k = c.gir; if (c.ben && gir && !c.bitti) k = gir; else if (dusun && c.evre !== 'bekle' && !c.dnf) this.dusun(c); if (c.evre === 'bekle') k = {gas: 0, brake: 1, steer: k.steer || 0};
      if (c.dnf) k = {gas: 0, brake: c.ben ? max(.25, k.brake || 0) : .5, steer: k.steer || 0}; else if (c.bitti && c.ben && !gir) k = c.gir;
      if (seyrek) { let ot = 0; const kalk = c.z > .02 ? .12 : 1; for (const w of v.wheels) { const X = v.x + cos(v.a) * w.x - sin(v.a) * w.y, Y = v.y + sin(v.a) * w.x + cos(v.a) * w.y; w.ot = X < ALAN.x0 + 6 || X > ALAN.x1 - 6 || Y < ALAN.y0 + 6 || Y > ALAN.y1 - 6; w.mu = (w.ot ? .5 : 1) * kalk * (abs(c.rol) > .12 ? .7 : 1); ot += w.ot; } c.hasar.teker.forEach((q, i) => { if (q) v.wheels[i].mu = .2; }); c.cim = ot / 4; let a = 0; if (this.arac.length > 1) for (const o of this.arac) if (o !== c && !o.gizli) { const d = (o.yol - c.yol) % g.boy; if (d > 2 && d < 14 && abs(o.yan - c.yan) < 1.5) a = max(a, (1 - (d - 2) / 12) * min(1, v.u / 16)); } v.air = 1 - .35 * a; }
      const egri = c.hasar.egri; v.step(egri ? {gas: k.gas, brake: k.brake, steer: sinirla(k.steer + egri, -1, 1)} : k); if (c.cim && v.u > 1) v.u -= min(v.u, (1.2 + v.u * .1) * c.cim * dt); if (c.hasar.teker.some(q => q) && abs(v.u) > .3) v.u -= sign(v.u) * 3.2 * dt;
      // springs of the visible body: lean, dip, hop
      if (c.rol || c.vrol || c.yun || c.vyun || c.z || c.vz) { const yer = c.z <= 0; c.vz -= G * dt; c.z += c.vz * dt; if (c.z <= 0) { c.z = 0; if (c.vz < -.8) { c.vz *= -.22; c.vur = max(c.vur, 2); } else c.vz = 0; } c.vrol += (-c.rol * (abs(c.rol) > .06 ? 26 : 210) - c.vrol * (yer ? 7 : .4)) * dt; c.vyun += (-c.yun * 190 - c.vyun * (yer ? 9 : .6)) * dt; c.rol = sinirla(c.rol + c.vrol * dt, -.75, .75); c.yun = sinirla(c.yun + c.vyun * dt, -.3, .3); if (abs(c.rol) + abs(c.vrol) + abs(c.yun) + abs(c.vyun) < 1e-3 && !c.z) c.rol = c.vrol = c.yun = c.vyun = c.vz = 0; }
    }
    this.carpis(); if (this.adimNo % 2 === 0) this.koniler(); if (this.dagilan.size && this.adimNo % 4 === 0) this.koniAdim(dt * 4); if (dusun) this.say(); if (this.adimNo % 25 === 0 && g.gecis.length) this.bayraklar();
  }
  bos(c) { const g = this.g; return !this.arac.some(o => { if (o === c || o.gizli || o.evre === 'bekle') return false; let d = c.yol - o.yol; d -= round(d / g.boy) * g.boy; return d > -14 && d < 38; }); } // is there a gap in the traffic for a green flag?
  // time gap at the last split both cars have passed, penalties included
  fark(c, b) { const q = min(c.iz.length, b.iz.length) - 1; return q < 1 || c.iz[q] === undefined || b.iz[q] === undefined ? null : c.iz[q] + this.ceza(c) - b.iz[q] - this.ceza(b); }
  ceza(c) { return c.doo * this.E.doo + c.oc * this.E.oc + c.ek; }
  gecen(c) { return c.t0 ? (c.bitti ? c.sure : (c.mola || c.dnf && c.dnfT || this.saat) - c.t0) : 0; }
  mola(c) { c.mola = this.saat; const t = c.tur; c.tur--; c.enUzak = t - 1; c.evre = 'bekle'; c.mavi = null; Object.assign(c.hasar, {egri: 0}); this.dizil(c); this.aero(c); c.tur = t - 1; c.sSon = undefined; }
  say() {
    const g = this.g, B = g.boy, E = this.E;
    for (const c of this.arac) {
      if (c.gizli || c.evre === 'bekle') continue; const s0 = c.sSon ?? c.s; this.konum(c); const d = c.s - s0; c.sSon = c.s;
      if (g.kapali) { if (d < -B / 2) this.cizgi(c, 1); else if (d > B / 2) this.cizgi(c, -1); this.konum(c); } else if (!c.bitti && !c.dnf) { if (!c.t0 && c.s + ON > g.bas) { c.t0 = this.saat; this.olay('sayac', {c}); } if (etapIz(g, c, this)) this.bitir(c, this.etap === 'skidpad' ? (c.ara[2] - c.ara[1] + c.ara[4] - c.ara[3]) / 2 : this.saat - c.t0); }
      if (c.t0 && !c.bitti && !c.mola) { const q = g.kapali ? floor(c.yol / B * 64) : floor((c.s - g.bas) / (g.son - g.bas) * 64); if (q >= 0 && c.iz[q] === undefined) c.iz[q] = this.saat - c.t0; }
      // all four wheels outside the painted edge: off-course (D 10.1.5). A slalom cone passed on the wrong side counts too.
      if (c.t0 && !c.bitti && !c.dnf) { const h = c.v.a - c.acii, sn = sin(h), cs = cos(h), Y = c.v.wheels.map(w => c.yan + w.x * sn + w.y * cs), cik = Y.every(q => q > g.sol[c.i]) || Y.every(q => q < -g.sag[c.i]); if (cik && !c.dis) { if (E.oc) { c.oc++; this.olay('dis', {c}); } else { this.olay('dis', {c, dq: 1}); this.cekil(c, 'Pist dışı: diskalifiye'); } } c.dis = cik;
        for (const q of g.slalom) { let e = c.s - q.s; if (e > 0 && e < 3 && c.slSon !== c.tur + ':' + q.i) { c.slSon = c.tur + ':' + q.i; if (c.yan * q.yan < 0 && !cik) { c.oc++; this.olay('kapi', {c}); } } } }
      if (!c.ben && !c.dnf || c.bitti) { c.dur = abs(c.v.u) < .7 && !c.mavi && !c.bitti || cos(c.v.a - c.acii) < -.1 ? c.dur + 5 * dt : 0; if (c.dur > 3 && !c.bitti) this.kurtar(c); }
      if (!c.ben && c.bitti && c.s > g.cikis.s1 + 16 && c.s < B / 2) { c.gizli = true; c.evre = 'gitti'; } if (!c.ben && c.dnf && this.saat - c.dnfT > 9) { c.gizli = true; c.evre = 'gitti'; } // marshals take a stopped car away
      c.vur *= .92;
    }
  }
  cizgi(c, y) {
    const once = c.tur; c.tur += y; if (y < 0) { c.enUzak = max(c.enUzak ?? -1, once); return; } if (c.tur <= (c.enUzak ?? -1)) return; c.enUzak = c.tur; if (c.mola) { c.t0 += this.saat - c.mola; c.turBas = this.saat; c.mola = 0; return; } if (c.bitti || c.dnf) return;
    if (c.tur === 0) { c.t0 = this.saat; c.turBas = this.saat; this.olay('sayac', {c}); return; } const t = this.saat - c.turBas; c.turBas = this.saat; c.turlar.push(t); c.toplam = (c.toplam || []).concat(this.saat - c.t0 + this.ceza(c)); this.olay('tur', {c, t}); if (c.tur >= this.TUR) this.bitir(c, this.saat - c.t0);
  }
  bitir(c, t) { c.sure = t; c.bitti = this.saat; c.evre = 'bitti'; this.olay('bitti', {c}); }
  // back to the middle of the track, only for the player's R key and cars that are stuck
  kurtar(c) { const g = this.g, p = g.at(c.s, g.cizgi[c.i]); c.v.place({x: p.x, y: p.y, a: p.a}); c.dur = 0; c.kay = 0; c.rol = c.vrol = c.yun = c.vyun = 0; this.konum(c); c.sSon = c.s; }
}
// skidpad: line crossings 0..4 at the crossing of the circles. true when the run is over
function etapIz(g, c, y) { if (!c.t0) return false; if (g.etap !== 'skidpad') return c.s + ON > g.son; const L = 2 * PI * 9.125; c.ara ||= [c.t0]; const n = c.ara.length; if (c.s + ON > g.bas + n * L) { c.ara.push(y.saat); y.olay('cember', {c, n}); return n === 4; } return false; }
// steering that brings the car to the lateral place y, `on` metres ahead
function nisan(g, c, on, y) { const v = c.v, u = max(0, v.u), p = g.at(c.s + on, y), al = sar(atan2(p.y - v.y, p.x - v.x) - v.a), K = 2 * sin(al) / hypot(p.y - v.y, p.x - v.x); return sinirla((K * (1.55 + .0016 * u * u) - (v.yaw - K * u) * .03) / KILIT, -1, 1); }
export {Driver, dt, Hz};
