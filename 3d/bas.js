'use strict';
// Home page car: the car is the menu. The page around it sends {fsSec: department}, this scene answers {fsSecildi: department} when a part is clicked.
// Address: bas.html#t=koyu&d=fren&resim (resim = transparent still for the department pictures; sol = width in px covered by the list, the car is centred in the rest)
{
const $ = s => document.querySelector(s), q = new URLSearchParams(location.hash.slice(1)), resim = q.has('resim');
const AV = window.ARACVERI, CARS = window.ARACLAR, L = {ev: AV.ev.satir, cv: AV.cv.satir}, BUL = Object.fromEntries(CARS.map(c => [c.id, c]));
CARS.forEach(c => { c.v = c.ek ? AV.ek[c.ek] : L[c.tip].find(r => r.t === c.t); });
document.body.classList.toggle('resim', resim); if (q.get('t')) document.documentElement.dataset.theme = q.get('t') === 'koyu' ? 'dark' : 'light';
const koyu = () => document.documentElement.dataset.theme === 'dark', EVA = d => ({icten: 'ur04', otonom: 'sc26'}[d] || 'ur07e'); // UR-07E, except for what it does not have
const grup = id => id.startsWith('motor') && id !== 'motor' ? 'tmotor' : id.replace(/^(teker|fren)..$/, '$1').replace(/^taban[LR]$/, 'taban');
// department -> part groups, viewing direction (forward, left, up), closest framing radius (m)
const DEP = {
  sasi: [['govde', 'kafes', 'cember', 'koltuk'], [.7, .72, .34], 1.25], dinamik: [['susp', 'teker', 'arkadir'], [.86, .5, .42], 1.3], fren: [['fren', 'pedal'], [.8, .6, .5], 1.4],
  aero: [['onkanat', 'arkakanat', 'taban'], [.72, .66, .3], 1.4], powertrain: [['tmotor', 'motor', 'tahrik', 'inverter', 'sogutma'], [-.62, .74, .46], 1.15], elektrik: [['ecu', 'kesici', 'tsal'], [.5, .82, .5], 1.42], yazilim: [['ecu', 'gosterge', 'anten'], [.5, .82, .5], 1.42],
  batarya: [['batarya'], [-.3, .9, .42], 1.15], otonom: [['lidar', 'kamera'], [.86, .46, .3], 1.4], icten: [['icten', 'emme', 'egzoz', 'depo'], [-.5, .82, .4], 1.3]
};
const GEN = [.8, .6, .27]; // default direction
let sol = +q.get('sol') || 0, T, re, sahne, cam, kon, A, sec = null, ucus = null, kur0 = null, istek = 0, W = 0, H = 0, hay = null, renk, ET = [], isik, yari;
const azalt = resim || matchMedia('(prefers-reduced-motion: reduce)').matches, yumusak = u => 1 - (1 - u) ** 3;

function kurulum(M) {
  T = M.T; re = new T.WebGLRenderer({canvas: $('#c'), antialias: true, alpha: true, preserveDrawingBuffer: resim});
  re.toneMapping = T.NeutralToneMapping; re.shadowMap.enabled = true; re.shadowMap.autoUpdate = false; re.shadowMap.type = T.PCFShadowMap; re.setPixelRatio(resim ? 1 : Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2));
  sahne = new T.Scene(); const pm = new T.PMREMGenerator(re); sahne.environment = pm.fromScene(window.ORNEK.studyo(T), .02).texture; pm.dispose();
  isik = new T.DirectionalLight(0xffffff, 2.6); isik.position.set(3, 6.4, 1.2); isik.target.position.set(.8, .2, 0); isik.castShadow = true; isik.shadow.mapSize.set(2048, 2048); Object.assign(isik.shadow.camera, {left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 14}); isik.shadow.bias = -.0004; isik.shadow.normalBias = .004;
  sahne.add(isik, isik.target, new T.HemisphereLight(0xffffff, 0x998866, .5));
  const yer = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({opacity: .3})); yer.rotation.x = -Math.PI / 2; yer.position.y = -.002; yer.receiveShadow = true; sahne.add(yer);
  // orange cones, only for the picture of the driver and events department
  const profil = [[.074, .03], [.019, .325], [0, .325]].map(p => new T.Vector2(...p)), sr = h => .074 - (h - .03) * .055 / .295;
  const koni = (x, y, r, s) => { const g = new T.Group(), m = c => new T.MeshStandardMaterial({color: c, roughness: .8, envMapIntensity: .6}), n = m(r); g.add(new T.Mesh(new T.LatheGeometry(profil, 28), n)); const t = new T.Mesh(new T.BoxGeometry(.228, .03, .228), n); t.position.y = .015; g.add(t); const b = new T.Mesh(new T.CylinderGeometry(sr(.24) + .0015, sr(.15) + .0015, .09, 28, 1, true), m(s)); b.position.y = .195; g.add(b); g.traverse(o => { o.castShadow = o.isMesh; }); g.position.set(x, 0, -y); sahne.add(g); };
  if (q.has('koni')) for (const [x, y] of [[.75, 1.72], [2.1, 1.5], [-.9, -1.5], [.75, -2.02]]) koni(x, y, 0xe8590c, 0xffffff);
  cam = new T.PerspectiveCamera(24, 1, .05, 60); kon = new M.OrbitControls(cam, $('#c')); kon.enableZoom = kon.enablePan = false; kon.enableDamping = true; kon.dampingFactor = .1; kon.minPolarAngle = .5; kon.maxPolarAngle = Math.PI * .485; kon.addEventListener('change', iste); kon.addEventListener('start', () => { ucus = null; }); $('#c').style.touchAction = 'pan-y';
  let bas = null; const c = $('#c'); c.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; }); c.addEventListener('pointerup', e => { if (bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 6) tikla(e); bas = null; });
  c.addEventListener('keydown', e => { const y = {ArrowLeft: -.14, ArrowRight: .14}[e.key]; if (!y) return; e.preventDefault(); const s = new T.Spherical().setFromVector3(cam.position.clone().sub(kon.target)); s.theta += y; cam.position.setFromSpherical(s).add(kon.target); kon.update(); iste(); });
  new ResizeObserver(boy).observe(document.body);
}
function temala() { renk = koyu() ? 0x2fc4c8 : 0x0a8f96; sahne.environmentIntensity = koyu() ? .95 : .8; re.toneMappingExposure = koyu() ? 1.12 : 1; }
function boy() { document.body.style.setProperty('--sol', sol + 'px'); document.body.style.setProperty('--gen', sol ? '44%' : '50%'); W = document.body.clientWidth; H = document.body.clientHeight; if (!W || !H) return; re.setSize(W, H, false); const S = sol < W * .6 ? sol : 0, a = (W - S) / H, tg = Math.tan(12 * Math.PI / 180); cam.aspect = W / H; cam.fov = 2 * Math.atan(tg * Math.max(1, 1.5 / a)) * 180 / Math.PI; if (S) cam.setViewOffset(W, H, -S / 2, 0, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); iste(); } // a 3:2 frame always fits, like object-fit: contain
function iste() { if (!istek) istek = requestAnimationFrame(ciz); }
function ciz(t) {
  istek = 0; if (!W) return; let d = false;
  if (kur0 !== null) { const u = (t - kur0) / 1700; let n = 0; for (const g of Object.values(A.parcalar)) { const p = g.userData.patlat, e = 1 - yumusak(Math.max(0, Math.min(1, u * 1.5 - .5 * (n++ % 7) / 6))); g.position.set(p[0] * e * 1.25, p[1] * e * 1.25, p[2] * e * 1.25); } re.shadowMap.needsUpdate = true; if (u >= 1) { kur0 = null; } d = true; }
  if (ucus) { const u = Math.min(1, (t - ucus.t0) / ucus.s), e = u * u * (3 - 2 * u), s = new T.Spherical(ucus.a.radius + (ucus.b.radius - ucus.a.radius) * e, ucus.a.phi + (ucus.b.phi - ucus.a.phi) * e, ucus.a.theta + (ucus.b.theta - ucus.a.theta) * e); kon.target.lerpVectors(ucus.h0, ucus.h1, e); cam.position.setFromSpherical(s).add(kon.target); if (hay) hay.opacity = hay.userData.o + (.75 - hay.userData.o) * (1 - Math.min(1, u * 1.6)); if (u >= 1) ucus = null; d = true; }
  d = kon.update() || d; etiketle(); re.render(sahne, cam); if (d) iste();
}
function arac(id) { if (A && A.id === id) return false; if (A) { sahne.remove(A.kok); A.sil(); } const M = window.ORNEK.ARAC[id]; A = window.ORNEK.kur(T, id, M.veri || BUL[id].v, M); A.parcalar.surucu.visible = false; sahne.add(A.kok); A.kok.updateMatrixWorld(true); if (!azalt) kur0 = performance.now(); return true; }
function isle(d, hemen) {
  sec = DEP[d] ? d : null; const yeni = arac(EVA(sec)), S = sec && new Set(DEP[sec][0]);
  hay && hay.dispose(); yari && yari.dispose(); hay = sec ? new T.MeshStandardMaterial({color: koyu() ? 0xe6e6e8 : 0x33353a, roughness: .7, transparent: true, opacity: hemen ? .13 : .75, depthWrite: false, side: T.DoubleSide}) : null; if (hay) hay.userData.o = koyu() ? .13 : .12; yari = hay && hay.clone(); if (yari) yari.opacity = .02;
  const kutu = new T.Box3(), k1 = new T.Box3(); ET = []; $('#et').textContent = ''; const ad = new Set();
  for (const g of Object.values(A.parcalar)) { if (g.userData.id === 'surucu') continue; const gr = grup(g.userData.id), on = !S || S.has(gr), P = g.position.clone(); g.position.set(0, 0, 0); g.updateMatrixWorld(true);
    g.traverse(o => { if (!o.isMesh) return; if (!o.userData.asil) o.userData.asil = [o.material, o.castShadow]; const [m, c] = o.userData.asil; if (o.userData.vur) { o.userData.vur.dispose(); o.userData.vur = null; }
      if (on && S) { const v = (Array.isArray(m) ? m[0] : m).clone(); if (v.color) { v.color.lerp(new T.Color(renk), .82); if (v.map) v.color.set(renk); v.metalness = 0; v.roughness = .72; v.envMapIntensity = .55; if (v.emissive) { v.emissive.set(renk); v.emissiveIntensity = koyu() ? .28 : .24; } } o.userData.vur = v; o.material = v; o.castShadow = c; o.renderOrder = 0; } else { o.material = on ? m : ['batarya', 'inverter', 'ecu', 'sogutma', 'tmotor'].includes(gr) ? yari : hay; o.castShadow = on && c; o.renderOrder = on ? 0 : 2; } });
    const b = new T.Box3().setFromObject(g); k1.union(b); if (S && on) { kutu.union(b); if (!ad.has(gr) && !resim) { ad.add(gr); const s = document.createElement('span'); s.textContent = g.userData.ad.replace(/ \(.*\)$|:.*$/, ''); $('#et').append(s); ET.push([new T.Vector3((b.min.x + b.max.x) / 2, b.max.y + .05, (b.min.z + b.max.z) / 2), s]); } }
    g.position.copy(P); }
  re.shadowMap.needsUpdate = true;
  const m1 = k1.getCenter(new T.Vector3()), m = sec ? kutu.getCenter(new T.Vector3()).lerp(m1, resim ? .55 : .45) : m1.clone(), Y = sec ? DEP[sec][1] : GEN, r = sec ? Math.max(DEP[sec][2], kutu.getSize(new T.Vector3()).length() * .42) * (resim ? 1.32 : sol ? 1.06 : 1.14) : resim && !q.has('poster') ? (q.get('p') ? 1.8 : 1.62) : 1.62; m.y = sec ? Math.max(.3, m.y) : .42;
  const y = new T.Vector3(Y[0], Y[2], -Y[1]).normalize(), b = new T.Spherical().setFromVector3(y.multiplyScalar(r / Math.tan(12 * Math.PI / 180) / 1.18)), a = new T.Spherical().setFromVector3(cam.position.clone().sub(kon.target));
  if (hemen || azalt) { ucus = null; kon.target.copy(m); cam.position.setFromSpherical(b).add(m); if (hay) hay.opacity = hay.userData.o; kon.update(); }
  else { while (b.theta - a.theta > Math.PI) b.theta -= 2 * Math.PI; while (b.theta - a.theta < -Math.PI) b.theta += 2 * Math.PI; ucus = {t0: performance.now(), s: yeni ? 1500 : 850, a, b, h0: kon.target.clone(), h1: m}; }
  iste();
}
function etiketle() {
  const K = [], p = new T.Vector3(); cam.updateMatrixWorld();
  // each label sits above its part; on a clash it moves up, then down, and is left out if there is no room
  for (const [n, s] of ET) {
    p.copy(n).project(cam); const a = s.offsetWidth, b = s.offsetHeight, X = Math.max(6, Math.min(W - a - 6, (p.x + 1) / 2 * W - a / 2)), Y0 = (1 - p.y) / 2 * H - b - 6;
    const bos = Y => Y >= 6 && Y <= H - b - 6 && !K.some(k => X < k[0] + k[2] + 6 && X + a + 6 > k[0] && Y < k[1] + k[3] + 4 && Y + b + 4 > k[1]), Y = [0, -1, -2, 1, 2, -3, 3].map(i => Y0 + i * (b + 6)).find(bos);
    if (Y !== undefined) { K.push([X, Y, a, b]); s.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; } s.style.opacity = Y === undefined || ucus || kur0 !== null ? 0 : 1;
  }
}
function tikla(e) {
  const r = $('#c').getBoundingClientRect(), I = new T.Raycaster(); I.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
  const id = o => { while (o && !(o.userData && o.userData.dep)) o = o.parent; return o && o.visible && o.userData.id !== 'surucu' ? grup(o.userData.id) : null; }, B = I.intersectObject(A.kok, true).map(v => id(v.object)).filter(Boolean);
  const S = sec && new Set(DEP[sec][0]), g = B.find(x => S && S.has(x)) || B[0], d = g && (S && S.has(g) && sec || Object.keys(DEP).find(k => DEP[k][0].includes(g) && (k === 'icten') === (A.id === 'ur04')) || Object.keys(DEP).find(k => DEP[k][0].includes(g)));
  parent.postMessage({fsSecildi: d && d !== sec ? d : ''}, '*');
}
addEventListener('message', e => { if (e.source !== parent || !e.data || !T) return; if (typeof e.data.fsSol === 'number') { sol = e.data.fsSol; boy(); } if (typeof e.data.fsSec === 'string') isle(e.data.fsSec); if (e.data.fsTema) { document.documentElement.dataset.theme = e.data.fsTema === 'koyu' ? 'dark' : 'light'; temala(); isle(sec, true); } });
(async () => {
  try { kurulum(await carDependencies()); temala(); } catch (e) { console.error(e); return parent.postMessage({fsBas: 'yok'}, '*'); }
  await document.fonts.ready; const d = q.get('d') || '';
  isle(d, true); boy(); if (resim && q.get('p')) { A.patlat(+q.get('p')); iste(); }
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__hazir = true; if (!resim) parent.postMessage({fsBas: 'hazir'}, '*'); }));
})();
window.__bas = {isle, get A() { return A; }, get sec() { return sec; }, DEP, get re() { return re; }};
}
