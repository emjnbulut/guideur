'use strict';
// Loads three.js. A page opened from the disk cannot import modules, so the same three files are then read from offline.js.
async function carDependencies() {
  if (location.protocol !== 'file:') {
    const gec = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 60000));
    const [T, {OrbitControls}] = await Promise.race([Promise.all([import('three'), import('three/addons/OrbitControls.js')]), gec]);
    return {T, OrbitControls};
  }
  await new Promise((tamam, hata) => { const s = document.createElement('script'); s.src = './offline.js'; s.onload = tamam; s.onerror = hata; document.head.append(s); });
  const B = Uint8Array.from(atob(window.offlineData), x => x.charCodeAt(0)); delete window.offlineData;
  const [cekirdek, modul, kon] = await new Response(new Blob([B]).stream().pipeThrough(new DecompressionStream('gzip'))).json(), url = k => URL.createObjectURL(new Blob([k], {type: 'text/javascript'}));
  const a = url(cekirdek), b = url(modul.replaceAll("'./three.core.js'", `'${a}'`)), c = url(kon.replace("'three'", `'${b}'`)), [T, {OrbitControls}] = await Promise.all([import(b), import(c)]);
  [a, b, c].forEach(u => URL.revokeObjectURL(u)); return {T, OrbitControls};
}
