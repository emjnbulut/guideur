// All sound of the race page is made here with Web Audio, no sound files.
const {max, min, abs, tanh, random, PI} = Math;
export const R2D_S = 2; // s, the rule asks for 1 to 3
export function sesKur() {
  let c, ana, gur, lastik, ruzgar, seyirci, M = new Map(), acik = true; const VITES = [13, 18, 23.5, 29.5, 37, 48];
  const kaz = v => { const g = c.createGain(); g.gain.value = v; return g; }, osc = (t, f = 100) => { const o = c.createOscillator(); o.type = t; o.frequency.value = f; o.start(); return o; }, suz = (t, f, q = .7) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; return b; };
  const kat = (f, ...ek) => { const s = c.createBufferSource(); s.buffer = gur; s.loop = true; s.start(0, random() * 2); const g = kaz(0); [f, ...ek].reduce((a, b) => a.connect(b), s).connect(g).connect(ana); return {g: g.gain, f: f.frequency}; };
  function ac() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; if (c) { if (c.state === 'suspended') c.resume(); return; }
    c = new A({latencyHint: 'balanced'}); ana = kaz(acik ? .8 : 0); const s = c.createDynamicsCompressor(); ana.connect(s).connect(c.destination); gur = c.createBuffer(1, c.sampleRate * 3, c.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1;
    lastik = kat(suz('bandpass', 1050, 9), suz('lowpass', 1500)); ruzgar = kat(suz('lowpass', 420)); seyirci = kat(suz('bandpass', 380, .9), suz('lowpass', 620), suz('lowpass', 900)); // a far murmur: unfiltered noise is heard as static
  }
  function motor(id, tip) {
    const g = kaz(0), p = c.createStereoPanner ? c.createStereoPanner() : kaz(1), f = suz('lowpass', 1800, .9); f.connect(g).connect(p).connect(ana); const O = [];
    const ek = (t, k, v, y = f) => { const o = osc(t), z = kaz(v); o.connect(z).connect(y); O.push([o, k]); };
    if (tip === 'e') { ek('sawtooth', 1, .11); ek('triangle', 1, .12); ek('triangle', 5, .5); ek('sine', 11.02, .16, g); ek('sine', 7.03, .1); }
    else { const w = c.createWaveShaper(), e = new Float32Array(257); for (let i = 0; i < 257; i++) e[i] = tanh((i / 128 - 1) * 3.2); w.curve = e; w.connect(f); ek('sawtooth', 1, .55, w); ek('square', .5, .34, w); ek('sawtooth', .252, .2, w); }
    const m = {g: g.gain, p: p.pan, f: f.frequency, O, tip, vites: 0, kes: 0}; M.set(id, m); return m;
  }
  return {
    ac, get acik() { return acik; }, sus(v) { acik = !v; if (c) ana.gain.setTargetAtTime(acik ? .8 : 0, c.currentTime, .05); },
    // L = [{id, tip, u, gaz, uz, yan, yak, tek}], uz = distance to the ear, yak = closing speed
    kare(L, d) {
      if (!c) return; const t = c.currentTime, var_ = new Set();
      for (const a of L) { var_.add(a.id); const m = M.get(a.id) || motor(a.id, a.tip); let f, v; const dop = 343 / (343 - max(-60, min(60, a.yak || 0)));
        if (a.tip === 'e') { f = 22 + a.u * 6.2; v = (.1 + .5 * a.gaz + min(.28, a.u * .008)) * min(1, .12 + a.u / 5); m.f.setTargetAtTime(600 + a.u * 50 + a.gaz * 800, t, .06); }
        else { let q = m.vites; if (a.u > VITES[q] * .985 && q < 5) { q++; m.kes = t + .07; } else if (q && a.u < VITES[q - 1] * .8) q--; m.vites = q; const dev = max(.3, a.u / VITES[q]); f = (a.tek ? 82 : 335) * dev; v = t < m.kes ? .1 : .32 + .5 * a.gaz; m.f.setTargetAtTime(500 + dev * 1300 + a.gaz * 2300, t, .04); }
        if (a.sus) v = 0; const uzak = 1 / (1 + (a.uz / 7) ** 1.7); m.g.setTargetAtTime(d.sessiz ? 0 : v * (a.ben ? .15 : .3 * uzak), t, .05); m.p?.setTargetAtTime?.(max(-.85, min(.85, a.yan || 0)), t, .05); for (const [o, k] of m.O) o.frequency.setTargetAtTime(max(8, f * k * dop), t, .03); }
      for (const [id, m] of M) if (!var_.has(id)) m.g.setTargetAtTime(0, t, .1);
      const s = d.sessiz ? 0 : 1; lastik.g.setTargetAtTime(s * min(.2, max(0, (d.kay || 0) - .2) * .75), t, .07); lastik.f.setTargetAtTime(820 + min(700, (d.kay || 0) * 1100), t, .08); ruzgar.g.setTargetAtTime(s * (min(.2, (d.u || 0) ** 2 * .00016) + (d.cim || 0) * .25), t, .1); ruzgar.f.setTargetAtTime(260 + (d.u || 0) * 16, t, .1); seyirci.g.setTargetAtTime(s * (d.seyirci || 0) * .22 * (.8 + .2 * Math.sin(t * .9) * Math.sin(t * 2.3)), t, .3);
    },
    cal(ad, v = 1) {
      if (!c || !acik) return; const t = c.currentTime, nota = (f, s, u, g, tur = 'triangle', f2 = f) => { const o = c.createOscillator(), k = kaz(0); o.type = tur; o.frequency.setValueAtTime(f, t + s); o.frequency.exponentialRampToValueAtTime(max(20, f2), t + s + u); k.gain.setValueAtTime(0, t + s); k.gain.linearRampToValueAtTime(g * v, t + s + .008); k.gain.exponentialRampToValueAtTime(.0001, t + s + u); o.connect(k).connect(ana); o.start(t + s); o.stop(t + s + u + .02); }, vur = (f, u, g, tip = 'lowpass') => { const b = c.createBufferSource(), z = suz(tip, f, 1), k = kaz(g * v); b.buffer = gur; k.gain.setValueAtTime(g * v, t); k.gain.exponentialRampToValueAtTime(.0001, t + u); b.connect(z).connect(k).connect(ana); b.start(t, random()); b.stop(t + u); };
      if (ad === 'yesil') { nota(2350, 0, .12, .16, 'square', 2500); nota(2450, .16, .34, .2, 'square', 2300); } if (ad === 'sayac') nota(1180, 0, .13, .16, 'sine', 1180); if (ad === 'bayrak') { nota(740, 0, .12, .22, 'triangle', 740); nota(740, .18, .12, .22, 'triangle', 740); }
      if (ad === 'koni') { nota(210, 0, .09, .4, 'triangle', 90); vur(620, .1, .45); } if (ad === 'ceza') nota(330, 0, .2, .2, 'triangle', 250);
      if (ad === 'kaza') { nota(74, 0, .5, .9, 'sine', 26); nota(150, .01, .2, .5, 'triangle', 50); vur(1400, .3, .9); vur(3800, .55, .35, 'highpass'); for (let i = 0; i < 5; i++) nota(900 + random() * 2600, .06 + random() * .5, .05 + random() * .06, .07, 'square', 500); } if (ad === 'guc') nota(420, .1, .9, .14, 'sawtooth', 40);
      if (ad === 'temas') { nota(120, 0, .2, .55, 'sine', 45); vur(1600, .16, .5); } if (ad === 'duvar') { nota(90, 0, .32, .7, 'sine', 32); vur(900, .34, .6); }
      if (ad === 'gec') { nota(660, 0, .1, .16); nota(990, .07, .16, .16); } if (ad === 'tur') nota(880, 0, .16, .18, 'sine'); if (ad === 'eniyi') [784, 988, 1318].forEach((f, i) => nota(f, i * .08, .24, .18));
      if (ad === 'r2d') { // ready-to-drive sound, EV 4.12: one unbroken sound of 1 to 3 s that nothing else on the car resembles. Two notes glide up a fifth and stay there.
        const g = kaz(0), z = suz('lowpass', 2600, .5), tr = osc('sine', 6), td = kaz(.1 * v * .3), T = R2D_S; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3 * v, t + .07); g.gain.setValueAtTime(.3 * v, t + T - .28); g.gain.linearRampToValueAtTime(0, t + T); tr.connect(td).connect(g.gain); td.gain.setValueAtTime(.03 * v, t); td.gain.setValueAtTime(.03 * v, t + T - .3); td.gain.linearRampToValueAtTime(0, t + T - .02); z.connect(g).connect(ana); tr.stop(t + T + .05);
        for (const [k, q, tur] of [[1, .5, 'triangle'], [1.5, .3, 'triangle'], [2, .16, 'sine'], [.5, .22, 'sine']]) { const o = osc(tur, 440 * k), a = kaz(q); o.frequency.setValueAtTime(440 * k, t); o.frequency.exponentialRampToValueAtTime(660 * k, t + .55); o.connect(a).connect(z); o.stop(t + T + .05); } }
      if (ad === 'mars') { for (let i = 0; i < 7; i++) nota(128 + i * 3, i * .13, .125, .2, 'triangle', 92); const o = osc('triangle', 230), a = kaz(0); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.07 * v, t + .05); a.gain.setValueAtTime(.07 * v, t + .8); a.gain.linearRampToValueAtTime(0, t + .95); o.frequency.linearRampToValueAtTime(330, t + .9); o.connect(a).connect(ana); o.stop(t + 1); } // starter motor
      if (ad === 'sec') nota(700, 0, .05, .1, 'sine'); if (ad === 'bitis') { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => nota(f, i * .13, .42, .2)); vur(620, 2.4, .4, 'bandpass'); }
      if (ad === 'patla') { nota(180, 0, .5, .4, 'sine', 40); vur(2400, .7, .3, 'highpass'); }
    }
  };
}
