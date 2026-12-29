// 3D view of the fault scenarios: the UR-07E on the race page's field. When a fault starts, the surroundings get dark and
// a second picture of the same car is drawn on top: glass body, real electrical parts, wires whose light shows where power still arrives.
// Car frame: metres, x forward (rear axle = 0), y left, z up. Places of the electrical parts are typical, not the team's own.
import * as T from 'three';
import {OrbitControls} from 'three/addons/OrbitControls.js';
import {sahneKur, bekle} from './gp-sahne.js';
import {pistKur} from './gp-pist.js';
import {ISIK} from './gp-dunya.js';
import {zincir, at} from './senaryo-veri.js';
const {PI, min, max, abs, sin, cos, exp, hypot, round} = Math, V3 = (x, y, z) => new T.Vector3(x, y, z), W = (x, y, z) => new T.Vector3(x, z, -y);
const sinirla = (x, a, b) => max(a, min(b, x)), yum = u => { u = sinirla(u, 0, 1); return u * u * (3 - 2 * u); };
const TEAL = 0x3fd6da, TURUNCU = 0xff8a1f, BEYAZ = 0xe8eef0, KIRMIZI = 0xff4a42;

// place of each part (label anchor) and how the camera looks at it: direction (forward, left, up), distance
export const YER = {
  lvaku: [[1.33, 0, .2], [.5, -.62, .6], 1.5, 'Alçak gerilim aküsü'], lvms: [[.735, -.27, .7], [.35, -.85, .3], 1.2, 'Alçak gerilim ana şalteri (LVMS)'], tsms: [[.655, -.27, .7], [.1, -.9, .3], 1.2, 'Yüksek gerilim ana şalteri (TSMS)'],
  bspd: [[1.66, -.1, .22], [.42, -.62, .66], 1.35, 'Fren tutarlılık devresi (BSPD)'], imd: [[.4, .13, .49], [-.3, .66, .7], 1.15, 'Yalıtım izleme cihazı (IMD)'], ams: [[.55, 0, .48], [-.42, -.5, .76], 1.3, 'Akü yönetim sistemi (AMS)'],
  air: [[.31, -.095, .56], [-.5, -.52, .7], .92, 'Akü röleleri (AIR)'], sigorta: [[.42, -.14, .5], [-.2, -.7, .7], .8, 'Ana sigorta'], onsarj: [[.31, .075, .52], [-.5, .5, .72], .92, 'Ön şarj rölesi ve direnci'], hvd: [[-.14, -.1, .53], [-.72, -.55, .5], .95, 'Yüksek gerilim ayırıcı soketi (HVD)'],
  buton_kokpit: [[1.3, -.19, .57], [-.5, .42, .62], 1.15, 'Kokpit acil butonu'], buton: [[1.3, -.19, .57], [-.5, .42, .62], 1.15, 'Acil durdurma butonu'], atalet: [[1.12, .21, .19], [.3, .72, .6], 1.2, 'Atalet anahtarı'], bots: [[1.985, .085, .32], [.2, .74, .55], 1.05, 'Pedal aşırı yol anahtarı (BOTS)'],
  frenbas: [[2.03, .03, .25], [.42, .62, .6], 1.05, 'Fren basınç sensörü'], apps: [[1.93, -.1, .24], [.25, -.76, .55], 1.05, 'Gaz pedalı sensörleri (APPS)'], ecu: [[1.5, 0, .24], [.4, -.5, .76], 1.3, 'Kontrol ünitesi (ECU)'], can: [[1.44, .075, .235], [.1, .7, .68], 1, 'CAN soketi'],
  inverter: [[.02, 0, .5], [-.62, -.45, .62], 1.35, 'Motor kontrolcüsü (inverter)'], motor: [[.24, 0, .3], [-.5, -.7, .42], 1.3, 'Motor'], batarya: [[.5, 0, .42], [-.3, -.72, .6], 1.6, 'Çekiş aküsü'], pompa: [[.95, .36, .2], [.2, .84, .45], 1.3, 'Soğutma pompası'],
  hortum: [[1.72, .24, .3], [.35, .72, .55], 1.25, 'Ön fren hortumu'], asinma: [[.09, -.185, .52], [-.5, -.72, .45], .85, 'Aşınan kablo'], tsal: [[.69, 0, 1.045], [.62, -.62, .06], 1.5, 'TSAL lambası'], gosterge: [[1.4, 0, .62], [-.8, .08, .42], .95, 'Kokpit ışıkları'],
  res: [[.8, .2, .56], [.2, .8, .5], 1.3, 'Uzaktan durdurma alıcısı (RES)'], ebs: [[1.72, .13, .32], [.3, .72, .6], 1.25, 'Acil fren sistemi (EBS)']
};
const GENEL = {yan: [[.86, 0, .5], [.76, -.63, .115], 5.2], yan2: [[.9, 0, .48], [.3, -.94, .1], 5], genis: [[.86, 0, .4], [.12, -.82, .5], 3.35], carpma: [[2.1, 0, .4], [.12, -.95, .26], 4.6], kazason: [[1.5, 0, .3], [-.42, -.78, .42], 5.4], son: [[.86, 0, .5], [.64, -.75, .15], 4.9], sonyakin: [[.69, 0, .86], [.55, -.66, .3], 2.5]};

// ---------- routes of the wires ----------
const YOL = {
  'lvaku>lvms': [[1.33, -.06, .19], [1.1, -.22, .16], [.85, -.25, .2], [.745, -.25, .45], [.735, -.255, .68]], 'lvms>bspd': [[.735, -.255, .68], [.79, -.245, .5], [.95, -.258, .34], [1.3, -.24, .33], [1.55, -.15, .26], [1.65, -.11, .22]],
  'bspd>imd': [[1.66, -.07, .21], [1.58, .11, .16], [1.38, .21, .14], [.95, .25, .13], [.68, .238, .22], [.58, .235, .4], [.47, .19, .49], [.42, .15, .5]], 'imd>ams': [[.4, .11, .5], [.45, .07, .515], [.53, .06, .49]],
  'ams>kokpit': [[.55, -.05, .49], [.66, -.13, .5], [.85, -.255, .46], [1.1, -.262, .5], [1.28, -.21, .55]], 'kokpit>sol': [[1.3, -.19, .56], [1.385, -.12, .65], [1.39, .1, .65], [1.2, .258, .55], [.85, .26, .53], [.71, .248, .66], [.7, .238, .84]],
  'sol>sag': [[.7, .238, .86], [.69, .185, .99], [.69, .1, 1.075], [.69, 0, 1.115], [.69, -.1, 1.075], [.69, -.185, .99], [.7, -.238, .86]], 'sag>atalet': [[.7, -.238, .84], [.69, -.252, .62], [.7, -.25, .3], [.8, -.2, .125], [1, 0, .115], [1.11, .19, .15]],
  'sag>res': [[.7, -.238, .84], [.72, -.2, .72], [.76, .05, .62], [.8, .18, .56]], 'res>atalet': [[.8, .21, .54], [.84, .25, .35], [.98, .25, .18], [1.1, .22, .17]],
  'atalet>bots': [[1.14, .21, .17], [1.4, .225, .2], [1.75, .19, .25], [1.975, .1, .315]], 'bots>hvd': [[1.985, .08, .33], [1.9, .15, .42], [1.6, .2, .5], [1.2, .262, .43], [.8, .264, .37], [.5, .24, .48], [.2, .2, .52], [0, .08, .56], [-.12, -.06, .54]],
  'hvd>tsms': [[-.14, -.12, .53], [0, -.215, .56], [.3, -.245, .56], [.55, -.255, .6], [.655, -.258, .68]], 'hvd>ecu': [[-.14, -.12, .53], [.1, -.225, .4], [.4, -.24, .2], [.66, -.1, .115], [.72, -.03, .14]], 'ecu>tsms': [[.79, -.03, .15], [.76, -.2, .14], [.68, -.255, .34], [.655, -.258, .68]],
  'tsms>air': [[.655, -.258, .7], [.6, -.225, .6], [.47, -.12, .6], [.34, -.095, .575]]
};
const SDC = {lvms: ['lvaku>lvms'], bspd: ['lvms>bspd'], imd: ['bspd>imd'], ams: ['imd>ams'], buton: ['ams>kokpit'], atalet: ['sag>atalet'], bots: ['atalet>bots'], hvd: ['bots>hvd'], tsms: ['hvd>tsms']};
const HV = { // side: 'pil' stays at battery voltage, 'arac' = vehicle side, 'sig' = behind the fuse
  pil1: ['pil', [[.6, -.175, .47], [.52, -.165, .505], [.465, -.14, .497]]], sig1: ['sig', [[.375, -.14, .497], [.35, -.142, .52], [.33, -.142, .53]]], pil2: ['pil', [[.6, .02, .47], [.44, .01, .535], [.35, -.03, .54], [.33, -.048, .53]]],
  arti: ['arac', [[.29, -.142, .53], [.22, -.17, .545], [.14, -.185, .53], [.04, -.185, .52], [-.06, -.15, .52], [-.1, -.12, .52]]], arti2: ['arac', [[-.14, -.075, .51], [-.13, -.04, .47], [-.08, -.03, .45]]], eksi: ['arac', [[.29, -.048, .53], [.22, .05, .545], [.12, .15, .49]]], eksi2: ['arac', [[-.02, .15, .45], [-.03, .12, .45], [-.02, .09, .45]]], faz: ['motor', [[.1, .03, .42], [.17, .035, .43], [.22, .03, .385]]], faz2: ['motor', [[.1, -.03, .42], [.17, -.035, .43], [.22, -.03, .385]]]
};
const SINYAL = {
  'apps-ecu': [[1.93, -.115, .2], [1.78, -.15, .19], [1.63, -.13, .25], [1.55, -.06, .235]], 'ecu-inv': [[1.44, .09, .23], [1.3, .19, .14], [1.05, .245, .12], [.7, .232, .115], [.3, .228, .16], [.15, .13, .36], [.05, .06, .42]], 'fren-bspd': [[2.05, .03, .25], [2.02, -.02, .3], [1.85, -.13, .26], [1.71, -.1, .22]],
  'akim-bspd': [[.2, -.18, .545], [.36, -.236, .44], [.7, -.262, .26], [1.1, -.262, .2], [1.45, -.19, .19], [1.62, -.12, .2]], 'ams-ecu': [[.61, .12, .48], [.67, .235, .36], [.95, .262, .24], [1.25, .2, .17], [1.44, .06, .21]], 'imd-gosterge': [[.4, .165, .495], [.55, .235, .52], [.85, .268, .5], [1.15, .262, .57], [1.36, .1, .62]]
};

// ---------- extra parts, built with the drawing kit of the example cars ----------
function ekParca(k) {
  const {mt, boya} = k, p = (id, ad = YER[id]?.[3] || id) => k.parca(id, ad, 'elektrik', 'tahmin'), siyah = boya(0x1b1e22, .2, .5), gri = boya(0x596069, .5, .4), bakir = boya(0xd98b4e, .9, .28), beyaz = boya(0xe9ecee, .05, .4), fis = boya(0x101215, .1, .6);
  const kutu = (g, [x, y, z], [l, w, h], m = gri) => { k.yumusak(g, m, [x, y, z], [l, w, h], .007); for (const a of [-1, 1]) for (const b of [-1, 1]) k.silindir(g, mt.krom, [x + a * (l / 2 - .009), y + b * (w / 2 - .009), z + h / 2 + .0008], .0034, .002, 'z', 8); };
  { const g = p('lvaku'); k.yumusak(g, siyah, [1.33, 0, .155], [.17, .12, .09], .01); k.yumusak(g, boya(0x565d64, .05, .45), [1.33, 0, .203], [.166, .116, .008], .008); for (const s of [1, -1]) { k.silindir(g, s > 0 ? mt.kirmizi : mt.siyah, [1.38, s * .035, .213], .009, .016, 'z', 18); } }
  for (const [id, x, renk] of [['lvms', .735, 0xd8232b], ['tsms', .655, 0xff7a12]]) { const g = p(id), y = -.262; k.kutu(g, beyaz, [x, y, .7], [.074, .004, .074]); k.silindir(g, boya(renk, .05, .5), [x, y - .003, .7], .031, .003, 'y', 36); k.silindir(g, siyah, [x, y - .012, .7], .013, .02, 'y', 24); k.yumusak(g, mt.kirmizi, [x, y - .026, .7], [.056, .014, .014], .004); k.silindir(g, siyah, [x, y + .022, .7], .022, .036, 'y', 24); }
  { const g = p('bspd'); kutu(g, [1.66, -.1, .2], [.1, .075, .032]); k.yumusak(g, fis, [1.605, -.1, .2], [.02, .05, .02], .003); k.kutu(g, beyaz, [1.665, -.1, .2168], [.05, .03, .0008]); }
  { const g = p('imd'); kutu(g, [.4, .13, .472], [.1, .066, .03], boya(0x2f6f3f, .1, .5)); k.yumusak(g, fis, [.4, .17, .472], [.05, .016, .018], .003); k.kutu(g, beyaz, [.4, .125, .4878], [.06, .03, .0008]); }
  { const g = p('ams'); k.kutu(g, mt.kart, [.55, 0, .466], [.13, .34, .004]); for (let i = 0; i < 6; i++) { k.kutu(g, siyah, [.535, (i - 2.5) * .052, .471], [.026, .026, .006]); k.kutu(g, beyaz, [.59, (i - 2.5) * .052, .4705], [.012, .03, .006]); for (let j = 0; j < 4; j++) k.kutu(g, bakir, [.562, (i - 2.5) * .052 + (j - 1.5) * .008, .469], [.006, .004, .002]); } k.yumusak(g, fis, [.5, .1, .473], [.02, .05, .012], .003); }
  for (const [id, y] of [['air1', -.142], ['air2', -.048]]) { const g = p('air'); k.silindir(g, siyah, [.31, y, .486], .034, .056, 'z', 32); k.silindir(g, boya(0x3a3f45, .3, .5), [.31, y, .5155], .03, .004, 'z', 32); for (const s of [-1, 1]) { k.silindir(g, bakir, [.31 + s * .02, y, .528], .0075, .024, 'z', 18); k.silindir(g, mt.celik, [.31 + s * .02, y, .5405], .0055, .002, 'z', 6); } const h = p(id, 'Röle kontağı'); k.yumusak(h, bakir, [.31, y, .549], [.056, .016, .007], .003); k.silindir(h, beyaz, [.31, y, .556], .006, .012, 'z', 14); }
  { const g = p('sigorta'); k.silindir(g, new k.T.MeshPhysicalMaterial({color: 0xf0ece2, transparent: true, opacity: .34, roughness: .2, depthWrite: false}), [.42, -.14, .494], .017, .062, 'x', 30); for (const s of [-1, 1]) { k.silindir(g, bakir, [.42 + s * .035, -.14, .494], .018, .014, 'x', 30); k.kutu(g, bakir, [.42 + s * .048, -.14, .488], [.014, .018, .004]); } const h = p('sigortatel', 'Sigorta teli'); for (const s of [-1, 1]) k.kutu(h, mt.celik, [.42 + s * .0165, -.14, .494], [.027, .009, .0016]); k.kutu(p('sigortaboyun', 'Sigortanın dar yeri'), mt.celik, [.42, -.14, .494], [.008, .003, .0016]); }
  { const g = p('onsarj'); k.yumusak(g, siyah, [.31, .045, .482], [.04, .03, .044], .004); const d = boya(0xc9a24a, .75, .35); k.yumusak(g, d, [.31, .095, .476], [.07, .034, .024], .004); for (let i = -3; i < 4; i++) k.kutu(g, d, [.31 + i * .009, .095, .491], [.003, .032, .01]); k.hortum(g, mt.turuncu, [[.325, .05, .506], [.34, .07, .52], [.34, .09, .5]], .0035, 14); }
  { const g = p('hvd'); k.yumusak(g, siyah, [-.115, -.1, .505], [.05, .1, .05], .008); const h = p('hvdfis', 'HVD fişi'); k.yumusak(h, mt.turuncu, [-.163, -.1, .505], [.05, .086, .044], .008); k.hortum(h, mt.turuncu, [[-.185, -.135, .505], [-.225, -.13, .512], [-.225, -.07, .512], [-.185, -.065, .505]], .0062, 24); for (const s of [-1, 1]) k.silindir(h, bakir, [-.128, -.1 + s * .026, .505], .007, .05, 'x', 16); k.silindir(h, mt.krom, [-.142, -.1, .52], .003, .02, 'x', 10); }
  { const g = p('logger', 'Resmî veri kaydedici'); kutu(g, [.05, .165, .455], [.12, .05, .06], boya(0x3a3f45, .4, .45)); k.kutu(g, beyaz, [.05, .191, .455], [.07, .001, .03]); }
  { const g = p('atalet'); k.silindir(g, siyah, [1.12, .21, .155], .021, .05, 'z', 28); k.silindir(g, mt.kirmizi, [1.12, .21, .185], .012, .012, 'z', 22); k.kutu(g, mt.alu, [1.12, .21, .128], [.07, .03, .004]); }
  { const g = p('bots'); k.kutu(g, mt.alu, [2, .085, .3], [.004, .05, .06]); k.silindir(g, siyah, [1.99, .085, .305], .012, .03, 'x', 20); k.silindir(g, mt.kirmizi, [1.97, .085, .305], .01, .012, 'x', 20); }
  { const g = p('frenpedal', 'Fren pedalı'); k.yumusak(g, boya(0xdfe3e6, .3, .4), [1.879, .055, .335], [.008, .068, .07], .006); k.boru(g, mt.alu, [1.885, .055, .33], [1.9, .055, .2], .006); }
  { const g = p('frenbas'); k.silindir(g, bakir, [2.02, .03, .23], .009, .02, 'x', 6); k.silindir(g, mt.celik, [2.036, .03, .235], .012, .024, 'x', 20); k.silindir(g, fis, [2.056, .03, .24], .009, .018, 'x', 16); }
  { const g = p('apps'); k.silindir(g, siyah, [1.915, -.096, .185], .02, .018, 'y', 26); k.silindir(g, siyah, [1.915, -.118, .185], .02, .018, 'y', 26); k.silindir(g, mt.krom, [1.915, -.07, .185], .005, .05, 'y', 12); for (const y of [-.096, -.118]) k.yumusak(g, fis, [1.942, y, .185], [.022, .013, .014], .003); }
  { const g = p('can'); k.yumusak(g, fis, [1.43, .075, .215], [.024, .044, .02], .004); k.yumusak(g, boya(0xdfe3e6, .1, .5), [1.442, .075, .215], [.008, .036, .014], .003); }
  { const g = p('buton_kokpit'); k.silindir(g, mt.sari, [1.306, -.19, .545], .016, .012, 'x', 24); k.silindir(g, mt.siyah, [1.32, -.19, .545], .011, .02, 'x', 18); k.kutu(g, mt.alu, [1.314, -.2, .545], [.003, .06, .045]); const h = p('butonkafa', 'Buton başı'); k.silindir(h, mt.kirmizi, [1.29, -.19, .545], .008, .02, 'x', 18); k.silindir(h, mt.kirmizi, [1.278, -.19, .545], .0155, .01, 'x', 28); }
  { const g = p('pompa'); k.silindir(g, siyah, [.95, .36, .15], .026, .07, 'x', 26); k.silindir(g, gri, [.995, .36, .15], .03, .026, 'x', 26); k.hortum(g, mt.siyah, [[1.01, .36, .15], [1.05, .36, .16], [1.06, .36, .2]], .009, 14); k.hortum(g, mt.siyah, [[.995, .36, .18], [.96, .33, .2], [.7, .25, .2]], .009, 20); }
  { const g = p('hortum'); k.hortum(g, boya(0x8d959c, .5, .35), [[2.02, .045, .21], [1.92, .16, .2], [1.8, .21, .26], [1.72, .24, .3], [1.64, .32, .33], [1.6, .4, .3]], .006, 60); k.silindir(g, bakir, [1.72, .24, .3], .009, .022, 'x', 8); }
  { const g = p('gostergeisik', 'Kokpit ışıkları'); k.yumusak(g, siyah, [1.398, 0, .625], [.012, .17, .03], .006); for (const [y, r] of [[.055, 0xe5262f], [0, 0xe5262f], [-.055, 0x28c36a]]) k.silindir(p('isik' + (y > .01 ? 'AMS' : y < -.01 ? 'TS' : 'IMD'), 'Işık'), boya(r, 0, .3, {emissive: new k.T.Color(r)}), [1.39, y, .625], .0095, .006, 'x', 24); }
  { const g = p('res'); kutu(g, [.8, .2, .53], [.09, .06, .035], boya(0xe0b11a, .1, .5)); k.silindir(g, siyah, [.8, .2, .61], .004, .13, 'z', 10); const e = p('ebs'); k.silindir(e, boya(0xc9ced4, .85, .28), [1.72, .13, .28], .03, .14, 'x', 30); k.silindir(e, bakir, [1.625, .13, .28], .012, .05, 'x', 18); k.yumusak(e, siyah, [1.61, .13, .305], [.04, .04, .04], .005); }
}

const HAYALET = {govde: 1, onkanat: .8, arkakanat: .7, tabanL: .7, tabanR: .7, tekerOL: .55, tekerOR: .55, tekerAL: .55, tekerAR: .55, surucu: .5, koltuk: .35, cember: .7, kafes: .55, susp: .3, frenOL: .22, frenOR: .22, frenAL: .22, frenAR: .22, tahrik: .35, sogutma: .5};
const IC = new Set(['lvaku', 'bspd', 'imd', 'ams', 'air', 'air1', 'air2', 'sigorta', 'sigortatel', 'sigortaboyun', 'onsarj', 'logger', 'atalet', 'bots', 'frenpedal', 'frenbas', 'apps', 'can', 'pompa', 'hortum', 'res', 'ebs', 'gostergeisik', 'isikAMS', 'isikIMD', 'isikTS']); // not drawn in the outside picture, or only there when needed

export async function kur(kanvas, {dusuk = false, ilerle = () => {}} = {}) {
  const S = await sahneKur(kanvas, {dusuk}), {re, sahne, kam} = S; ilerle(.45); await bekle();
  S.isik('aksam'); S.etap(pistKur('hizlanma')); ilerle(.6); await bekle();
  const M = window.ORNEK.ARAC.ur07e, A = window.ORNEK.kur(T, 'ur07e', M.veri, {...M, yap(k) { M.yap(k); ekParca(k); }}), P = A.parcalar; ilerle(.85); await bekle();
  re.autoClear = false; re.localClippingEnabled = true; const gun = sahne.children.find(o => o.isDirectionalLight), yon = V3(...ISIK.aksam.gunes).normalize(), O = A.olcu;
  Object.assign(gun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9}); gun.shadow.camera.updateProjectionMatrix(); gun.shadow.normalBias = .012;
  P.surucu.visible = true; for (const id of IC) P[id].visible = false; A.kok.traverse(o => { if (o.isMesh && o.material.map && o.material.isMeshBasicMaterial && o.userData.tek && o.parent === A.kok) o.visible = false; }); sahne.add(A.kok);
  const GOLGE = new Set(['govde', 'onkanat', 'arkakanat', 'tabanL', 'tabanR', 'tekerOL', 'tekerOR', 'tekerAL', 'tekerAR', 'surucu', 'cember', 'susp']); for (const [id, g] of Object.entries(P)) if (!GOLGE.has(id)) g.traverse(o => { o.castShadow = false; }); // small parts inside the shadow of the body need no shadow of their own

  // ---------- the second picture ----------
  const xs = new T.Scene(), xk = new T.Group(), xa = new T.Group(); xa.rotation.x = -PI / 2; xk.add(xa); xs.add(xk); { const pm = new T.PMREMGenerator(re); xs.environment = pm.fromScene(window.ORNEK.studyo(T), .02).texture; pm.dispose(); } xs.environmentIntensity = 1.05;
  const xg = new T.DirectionalLight(0xffffff, 2); xg.position.set(2, 5, 3); xs.add(xg, xg.target, new T.HemisphereLight(0xffffff, 0x556066, .8));
  const duzlem = new T.Plane(V3(1, 0, 0), 0), kesim = [duzlem], U = {t: {value: 0}, guc: {value: 1}, tara: {value: 9}}, X = {};
  const hayMat = g => new T.ShaderMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, clipping: true, clippingPlanes: kesim, uniforms: {g: {value: g}, guc: U.guc, tara: U.tara, renk: {value: new T.Color(0x8fb3b8)}},
    vertexShader: '#include <clipping_planes_pars_vertex>\nvarying vec3 vN,vP;varying float vX;void main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);vX=position.x;vN=normalMatrix*normal;vP=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',
    fragmentShader: '#include <clipping_planes_pars_fragment>\nuniform float g,tara,guc;uniform vec3 renk;varying vec3 vN,vP;varying float vX;void main(){\n#include <clipping_planes_fragment>\nfloat f=1.-abs(dot(normalize(vN),normalize(vP)));float a=(.018*guc+.34*guc*pow(f,2.6))*g+smoothstep(.05,.0,abs(vX-tara))*.35*min(1.,g*1.4);gl_FragColor=vec4(renk*a,1.);}'});
  A.kok.updateMatrixWorld(true);
  for (const [id, g] of Object.entries(P)) {
    if (id === 'gosterge' && 0) continue; const o = new T.Group(), ters = g.matrixWorld.clone().invert(), h = HAYALET[id]; o.name = id; xa.add(o); const mats = new Map(); X[id] = o; o.userData.mats = mats; const hm = h && hayMat(h);
    g.traverse(q => { if (!q.isMesh) return; let m = hm; if (!m) { m = mats.get(q.material); if (!m) { m = q.material.clone(); m.clippingPlanes = kesim; m.userData.e0 = m.emissive ? m.emissive.clone() : null; m.userData.i0 = m.emissiveIntensity; mats.set(q.material, m); } } const y = new T.Mesh(q.geometry, m); y.matrixAutoUpdate = false; y.matrix.multiplyMatrices(ters, q.matrixWorld); y.renderOrder = h ? 3 : m.transparent ? 2 : 0; o.add(y); });
  }
  // wires: canli = still powered, akis = speed of the light that runs along it
  const telMat = (renk, hiz, sik) => new T.ShaderMaterial({clipping: true, clippingPlanes: kesim, uniforms: {renk: {value: new T.Color(renk)}, canli: {value: 1}, akis: {value: 1}, L: {value: 1}, t: U.t, hiz: {value: hiz}, sik: {value: sik}, kes: {value: 0}},
    vertexShader: '#include <clipping_planes_pars_vertex>\nvarying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 mvPosition=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',
    fragmentShader: '#include <clipping_planes_pars_fragment>\nuniform vec3 renk;uniform float canli,akis,L,t,hiz,sik,kes;varying vec2 vU;varying vec3 vN,vP;void main(){\n#include <clipping_planes_fragment>\nfloat s=vU.x*L,d=fract(s*sik-t*hiz),n=max(0.,dot(normalize(vN),normalize(vP)));float p=smoothstep(.0,.12,d)*smoothstep(.62,.3,d);vec3 olu=vec3(.075,.085,.09)*(.5+.9*n);vec3 can=renk*(.34+.36*n)+(renk*.75+.25)*p*akis*.85;gl_FragColor=vec4(mix(olu,can,canli),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const tel = (pts, renk, r, hiz = 1.1, sik = 5) => { const c = new T.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal'), L = c.getLength(), m = telMat(renk, hiz, sik); m.uniforms.L.value = L; const o = new T.Mesh(new T.TubeGeometry(c, max(12, round(L * 60)), r, 8), m); xa.add(o); return o; };
  const sdcTel = {}, hvTel = {}, sinTel = {}; for (const [k, p] of Object.entries(YOL)) sdcTel[k] = tel(p, TEAL, .0058); for (const [k, [y, p]] of Object.entries(HV)) { hvTel[k] = tel(p, TURUNCU, y === 'motor' ? .0066 : .0088, 1.6, 9); hvTel[k].userData.y = y; } for (const [k, p] of Object.entries(SINYAL)) sinTel[k] = tel(p, BEYAZ, .0036, 2.2, 7);
  // drops of brake fluid
  const damla = new T.InstancedMesh(new T.SphereGeometry(.0052, 10, 8), new T.MeshStandardMaterial({color: 0xe3c274, roughness: .15, emissive: 0x6b531c, clippingPlanes: kesim}), 14); damla.frustumCulled = false; xa.add(damla);
  // the steering wheel display shows the values of the moment
  const ek = document.createElement('canvas'); ek.width = 256; ek.height = 144; const eq = ek.getContext('2d', {willReadFrequently: true}), eT = new T.CanvasTexture(ek); eT.colorSpace = T.SRGBColorSpace; eT.generateMipmaps = false; eT.minFilter = T.LinearFilter; for (const K of [P.gosterge, X.gosterge]) K && K.traverse(o => { if (o.isMesh && o.material.map && o.material.isMeshBasicMaterial && o.material.map.image?.width === 256 && o.material.map.image?.height === 144) { o.material = o.material.clone(); o.material.map = eT; } }); let ekSon = '';
  function ekran(d) { const v = round(d.v), u = round(d.V), y = v + ',' + u + ',' + d.lv; if (y === ekSon) return; ekSon = y; eq.fillStyle = '#07141a'; eq.fillRect(0, 0, 256, 144); if (d.lv) { eq.textAlign = 'left'; eq.fillStyle = '#e8f4f5'; eq.font = '700 62px Arial'; eq.fillText(v, 16, 72); const w = eq.measureText(v).width; eq.font = '400 22px Arial'; eq.fillText('km/h', 24 + w, 70); eq.textAlign = 'right'; eq.font = '700 26px Arial'; eq.fillText(u + ' V', 242, 34); eq.fillStyle = '#1f3a40'; eq.fillRect(14, 104, 228, 18); eq.fillStyle = u > 60 ? '#ff9a3c' : '#35d07a'; eq.fillRect(14, 104, 228 * min(1, u / 392), 18); } eT.needsUpdate = true; }
  // soft light round the lamps
  const halT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 1, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.25, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const hale = (renk, boy) => { const o = new T.Sprite(new T.SpriteMaterial({map: halT, color: renk, blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false})); o.scale.setScalar(boy); return o; }, tsH = [hale(0xff2a22, .3), hale(0x2bff8a, .3)], tsX = tsH.map(o => { const c = o.clone(); c.scale.setScalar(.15); return c; }); tsH.forEach((o, i) => { o.position.set(.72, 1.046 - i * .011, 0); A.kok.add(o); }); tsX.forEach((o, i) => { o.position.set(.72, 1.046 - i * .011, 0); xk.add(o); });
  // status lights and LiDAR for the driverless car
  const asM = new T.MeshStandardMaterial({color: 0x14233f, emissive: 0x2f6bff, emissiveIntensity: 0, roughness: .4}), as = new T.Group(); for (const s of [1, -1]) { const o = new T.Mesh(new T.BoxGeometry(.05, .16, .012), asM); o.position.set(.69, .74, s * .262); as.add(o); } A.kok.add(as);
  // tyre barrier for the crash
  const br = new T.Group(); { const g = new T.TorusGeometry(.21, .095, 12, 26), m = [0x17181b, 0xe6e7e4, 0x17181b, 0x0a8a90].map(c => new T.MeshStandardMaterial({color: c, roughness: .82})), n = 8; for (let r = 0; r < 2; r++) for (let j = 0; j < n; j++) for (let h = 0; h < 5; h++) { const o = new T.Mesh(g, m[(j + (r ? 1 : 0)) % 4]); o.rotation.x = PI / 2; o.position.set(.3 + r * .56, .095 + h * .185, (j - (n - 1) / 2) * .6); o.castShadow = o.receiveShadow = true; o.userData.r = r; o.userData.h = h; o.userData.z = o.position.z; br.add(o); } } br.visible = false; sahne.add(br);
  // darkness between the two pictures
  const pm = new T.ShaderMaterial({transparent: true, depthTest: false, depthWrite: false, uniforms: {k: {value: 0}, o: {value: 1.6}}, vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform float k,o;void main(){float r=length(v*vec2(1.,.8));gl_FragColor=vec4(mix(vec3(.028,.037,.042),vec3(.008,.011,.013),smoothstep(.1,1.35,r)),k);}'}), ps = new T.Scene(), pk = new T.Camera(), pq = new T.Mesh(new T.PlaneGeometry(2, 2), pm); pq.frustumCulled = false; ps.add(pq);

  // ---------- camera ----------
  const kon = new OrbitControls(kam, kanvas); kon.enablePan = kon.enableZoom = false; kon.enableDamping = true; kon.dampingFactor = .12; kon.maxPolarAngle = PI * .56; kon.minPolarAngle = .25; kon.addEventListener('start', () => { ucus = null; el = true; }); kanvas.style.touchAction = 'pan-y';
  let ucus = null, el = false, xAra = 0, enB = 16 / 9, sonX = 0, sc = null, Gw = 0, Gh = 0, oran = min(devicePixelRatio || 1, dusuk ? 1.5 : 2), ezik = 0, xr = 0, xh = 0, tara = 0, saat = 0, kesikK = 0; const FOV = 30;
  const cek = (c, x) => { const g = GENEL[c], [p, y, r] = g || YER[c]; const d = W(...y).normalize(), k = enB < 1.5 ? (g ? min(1.7, 1.5 / enB) : min(1.35, 1.25 / enB)) : 1; return {h: W(...p).add(V3(x, 0, 0)), s: new T.Spherical().setFromVector3(d.multiplyScalar(r * k * 1.12))}; };
  function bak(c, sure = 1.25) { el = false; const b = cek(c, xAra), a = new T.Spherical().setFromVector3(kam.position.clone().sub(kon.target)); while (b.s.theta - a.theta > PI) b.s.theta -= 2 * PI; while (b.s.theta - a.theta < -PI) b.s.theta += 2 * PI; if (!sure) { kon.target.copy(b.h); kam.position.setFromSpherical(b.s).add(b.h); ucus = null; } else ucus = {u: 0, sure, h0: kon.target.clone().sub(V3(xAra, 0, 0)), h1: b.h.clone().sub(V3(xAra, 0, 0)), a, b: b.s}; }
  // a narrow picture is shifted down: room above for the label
  function boyut() { const w = kanvas.clientWidth, h = kanvas.clientHeight; if (!w || !h || (w === Gw && h === Gh)) return false; Gw = w; Gh = h; re.setPixelRatio(oran); re.setSize(w, h, false); enB = w / h; kam.aspect = enB; kam.fov = FOV; kam.near = .08; if (enB < 1.5) kam.setViewOffset(w, h, 0, -h * .14, w, h); else kam.clearViewOffset(); kam.updateProjectionMatrix(); return true; }

  // ---------- one scenario ----------
  let ZN = [], sira = []; const XB = {normal: -20, duran: -1.5};
  function sec(s) {
    sc = s; parla('batarya', 0, 0); ZN = zincir(s); sira = []; const res = ZN.includes('res'), ecu = ZN.includes('ecu'); // [wire, number of links that must be closed before it]
    const ek = (k, n) => sira.push([k, n]); ek('lvaku>lvms', 0); const sr = h => ZN.indexOf(h) + 1;
    ek('lvms>bspd', sr('lvms')); ek('bspd>imd', sr('bspd')); ek('imd>ams', sr('imd')); ek('ams>kokpit', sr('ams')); ek('kokpit>sol', sr('buton')); ek('sol>sag', sr('buton')); if (res) { ek('sag>res', sr('buton')); ek('res>atalet', sr('res')); } else ek('sag>atalet', sr('buton')); ek('atalet>bots', sr('atalet')); ek('bots>hvd', sr('bots')); if (ecu) { ek('hvd>ecu', sr('hvd')); ek('ecu>tsms', sr('ecu')); } else ek('hvd>tsms', sr('hvd')); ek('tsms>air', sr('tsms'));
    for (const [k, o] of Object.entries(sdcTel)) o.visible = sira.some(q => q[0] === k); for (const [k, o] of Object.entries(sinTel)) o.visible = s.sinyal.includes(k);
    for (const id of ['pompa']) X[id].visible = s.id === 'sicak'; X.hortum.visible = damla.visible = s.id === 'bots'; X.frenpedal.visible = ['bots', 'bspd', 'basinc'].includes(s.id); X.onsarj.visible = true; X.res.visible = X.ebs.visible = !!s.surucusuz; P.res.visible = !!s.surucusuz; as.visible = !!s.surucusuz; P.surucu.visible = !s.surucusuz; X.surucu.visible = !s.surucusuz; X.can.visible = s.id === 'can';
    br.visible = !!s.sBar; ez(0); xAra = sonX = XB[s.duran ? 'duran' : 'normal'] + (s.sBar ? 6 : 0); br.position.set(xAra + (s.sBar || 0) + 2.62, 0, 0); xr = tara = 0; kon.target.set(xAra + .8, .4, 0); s.bx = xAra; bak('yan', 0);
  }
  // front of the body is pushed in: every point ahead of x0 moves back in proportion
  const EZ = ['govde', 'onkanat'].flatMap(id => { const L = []; P[id].traverse(o => { if (o.isMesh) { const a = o.geometry.attributes.position; L.push([a, a.array.slice()]); } }); return L; });
  function ez(c) { if (abs(c - ezik) < .002) return; ezik = c; const x0 = 1.98, k = c / .62; for (const [a, b] of EZ) { const d = a.array; for (let i = 0; i < b.length; i += 3) { const u = b[i] - x0; if (u <= 0) continue; const r = sin(b[i + 1] * 47 + b[i + 2] * 29); d[i] = x0 + u * (1 - k) + c * .05 * r; d[i + 1] = b[i + 1] * (1 + .12 * k * min(1, u * 3)) + c * .03 * r; d[i + 2] = b[i + 2] + c * .05 * r * min(1, u * 4); } a.needsUpdate = true; } }

  const TK = {tekerOL: [O.dm, O.R1], tekerOR: [O.dm, O.R1], tekerAL: [0, O.R2], tekerAR: [0, O.R2]}, don = (g, c, r, a) => { g.rotation.y = a; g.position.set(c - c * cos(a) - r * sin(a), 0, r + c * sin(a) - r * cos(a)); }; // turn about the wheel centre
  const parla = (id, renk, k) => { const o = X[id]; if (!o || HAYALET[id]) return; for (const m of o.userData.mats.values()) { if (!m.emissive) continue; m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.i0; if (k > 0) { m.emissive.lerp(new T.Color(renk), .8); m.emissiveIntensity = max(m.userData.i0, k); } } }; let parlak = null;
  const lambalar = (g, liste) => { const r = []; g.traverse(o => { if (o.isMesh && o.material.color && liste.includes(o.material.color.getHex())) r.push(o.material); }); return r; }, TSR = [...lambalar(P.tsal, [0xe5262f]), ...lambalar(X.tsal, [0xe5262f])], TSG = [...lambalar(P.tsal, [0x28c36a]), ...lambalar(X.tsal, [0x28c36a])];
  const yak = (L, renk, on) => { for (const m of L) { m.emissive.setHex(on ? renk : 0); m.emissiveIntensity = on ? 2.4 : 0; } }, IS = {AMS: [0xff2a22, [...X.isikAMS.userData.mats.values()]], IMD: [0xff2a22, [...X.isikIMD.userData.mats.values()]], TS: [0x20d873, [...X.isikTS.userData.mats.values()]]};
  const mt4 = new T.Matrix4();

  function ciz(t, d, {dt, icKam, vurgu}) {
    boyut(); saat += dt; const r = d.r; xAra = (sc.bx ?? 0) + r.s; const dx = xAra - sonX; sonX = xAra; if (!ucus) { kon.target.x += dx; kam.position.x += dx; }
    // car
    for (const g of [A.kok, xk]) { g.position.x = xAra; g.rotation.z = sinirla(r.a * .0013, -.016, .012); } const a1 = r.s / O.R1, a2 = r.s / O.R2; for (const [id, [c, R]] of Object.entries(TK)) { don(P[id], c, R, id[5] === 'O' ? a1 : a2); X[id].position.copy(P[id].position); X[id].rotation.copy(P[id].rotation); }
    if (sc.sBar) { const g = max(0, r.s - sc.sBar), c = min(.36, g * .42); ez(c); const it = g - c; for (const o of br.children) { const y = exp(-((o.userData.z / 1.05) ** 2)); o.position.x = .3 + o.userData.r * .56 + it * y * (o.userData.r ? .8 : 1) * (1 - o.userData.h * .06); } }
    // lamps
    const yan = (saat * 2.6) % 1 < .5, kr = d.tsal === 'kirmizi' && yan, ye = d.tsal === 'yesil'; yak(TSR, 0xff2a22, kr); yak(TSG, 0x22e07c, ye); tsH[0].visible = tsX[0].visible = kr; tsH[1].visible = tsX[1].visible = ye; for (const [k, o] of [['AMS', d.ams], ['IMD', d.imd], ['TS', d.tsoff]]) yak(IS[k][1], IS[k][0], o); if (sc.surucusuz) { const em = d.acik && t > 3; asM.emissive.setHex(em ? 0x2f6bff : 0xffb000); asM.emissiveIntensity = yan ? 2.6 : 0; }
    if (icKam) ekran(d); // the display is only readable in the inside views
    // darkness and the plane that opens the car from nose to tail
    const hd = icKam ? 1 : 0; xr += sinirla(hd - xr, -dt / .55, dt / .55); tara += sinirla(hd - tara, -dt / .8, dt / 1.05); pm.uniforms.k.value = yum(xr) * (xr < 1 ? .96 : 1); const tx = 2.75 - 3.4 * yum(tara); U.tara.value = tara > .995 || tara < .005 ? 99 : tx; duzlem.constant = -(xAra + tx);
    // camera
    if (ucus) { ucus.u = min(1, ucus.u + dt / ucus.sure); const e = yum(ucus.u), s = new T.Spherical(ucus.a.radius + (ucus.b.radius - ucus.a.radius) * e, ucus.a.phi + (ucus.b.phi - ucus.a.phi) * e, ucus.a.theta + (ucus.b.theta - ucus.a.theta) * e); kon.target.lerpVectors(ucus.h0, ucus.h1, e).x += xAra; kam.position.setFromSpherical(s).add(kon.target); kam.lookAt(kon.target); if (ucus.u >= 1) ucus = null; } else kon.update(); if (kam.position.y < .12) { kam.position.y = .12; kam.lookAt(kon.target); }
    const v = V3(round((xAra + .8) * 50) / 50, 0, 0); gun.target.position.copy(v); gun.position.copy(v).addScaledVector(yon, 90); gun.target.updateMatrixWorld(); if (xr < 1) { S.D.guncelle(saat); S.E.guncelle(saat); }
    re.clear(); if (xr < 1) re.render(sahne, kam); else A.kok.updateMatrixWorld(); // the outside is fully dark: draw only the inside
    if (xr > .001) {
      U.t.value = saat; U.guc.value = 1 + 1.5 * yum((kam.position.distanceTo(kon.target) - 1.8) / 1.8); const n = d.acik ? ZN.indexOf(d.acik) : 99, sy = (m, h) => { m += sinirla(h - m, -dt * 5, dt * 5); return m; };
      for (const [k, i] of sira) { const u = sdcTel[k].material.uniforms, c = d.lv && i <= n && !(sc.lvYok && t >= sc.st.ariza) ? 1 : 0; u.canli.value = sy(u.canli.value, c); u.akis.value = sy(u.akis.value, n === 99 && d.bobin ? 1 : 0); }
      const vg = sinirla(d.V / 392, 0, 1), ak = r.I > 1 ? 1 : 0; for (const o of Object.values(hvTel)) { const u = o.material.uniforms, y = o.userData.y; u.canli.value = y === 'pil' ? 1 : y === 'sig' ? sy(u.canli.value, d.sigorta ? 1 : 0) : y === 'motor' ? sy(u.canli.value, d.P > 0 ? 1 : 0) : sc.id === 'kisa' && !d.sigorta ? sy(u.canli.value, 0) : max(.0, vg); u.akis.value = sy(u.akis.value, ak); }
      for (const k of sc.sinyal) { const u = sinTel[k].material.uniforms, kop = sc.st.ariza != null && t >= sc.st.ariza && ((sc.id === 'can' && k === 'ecu-inv') || (sc.id === 'basinc' && k === 'fren-bspd')); u.canli.value = sy(u.canli.value, kop ? 0 : 1); u.akis.value = u.canli.value; }
      // moving contacts, plug, fuse strip, pedal, button
      const h1 = d.airArti ? 0 : 1, h2 = d.airEksi ? 0 : 1, git = (g, k, h, w = 14) => { g.position[k] += (h - g.position[k]) * (1 - exp(-w * dt)); }; git(X.air1, 'z', h1 * .02); git(X.air2, 'z', h2 * .02); X.sigortaboyun.visible = d.sigorta; X.hvdfis.position.x = -(r.kay || 0) * .0055; if (X.frenpedal.visible) X.frenpedal.position.x = r.yol != null ? r.yol * .00083 : min(.03, r.bar * .0011); git(X.butonkafa, 'x', sc.halka === 'buton' && d.acik ? .011 : 0, 20); X.can.position.x = 0; if (sc.id === 'can') git(X.can, 'x', t >= 3 ? -.03 : 0, 9);
      if (sc.id === 'bots') for (let i = 0; i < 14; i++) { const f = (saat * .9 + i / 14) % 1, g = t >= 3 ? 1 : 0; mt4.makeScale(g, g, g); mt4.setPosition(1.72 + sin(i * 9.1) * .012, .24 + cos(i * 5.3) * .012, .29 - f * f * .26); damla.setMatrixAt(i, mt4); damla.instanceMatrix.needsUpdate = true; }
      // the part this step is about
      if (parlak && parlak !== vurgu) { parla(parlak, 0, 0); parlak = null; } if (vurgu && X[vurgu] && vurgu !== 'tsal' && vurgu !== 'gosterge') { parla(vurgu, d.acik || (sc.st.ariza != null && t >= sc.st.ariza) ? KIRMIZI : TEAL, .32 + .16 * sin(saat * 3.4)); parlak = vurgu; } if (sc.id === 'sicak' && parlak !== 'batarya') parla('batarya', 0xff3a18, max(0, (r.temp - 57.5) * .16));
      re.render(ps, pk); re.clearDepth(); re.render(xs, kam);
    }
  }
  const pv = V3(0, 0, 0);
  return {
    re, S, A, X, sec, bak, ciz, boyut, YER, kucult() { if (oran <= .8) return false; oran = max(.8, oran * .78); Gw = 0; return true; }, buyut() { const u = min(devicePixelRatio || 1, dusuk ? 1.5 : 2); if (oran >= u) return false; oran = min(u, oran / .78); Gw = 0; return true; }, get oran() { return oran; }, get ucuyor() { return !!ucus; }, get el() { return el; }, get xr() { return xr; },
    ekran(id) { const y = YER[id]; if (!y) return null; pv.set(y[0][0], y[0][2], -y[0][1]).applyMatrix4(A.kok.matrixWorld).project(kam); return pv.z > 1 ? null : [(pv.x + 1) / 2 * Gw, (1 - pv.y) / 2 * Gh]; },
    async derle() { xk.position.x = xAra; await Promise.all([re.compileAsync(sahne, kam), re.compileAsync(xs, kam)]).catch(() => {}); ilerle(1); }
  };
}
