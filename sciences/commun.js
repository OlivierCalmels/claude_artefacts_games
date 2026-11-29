// Outils communs aux expériences de sciences
// Hasard : crypto.getRandomValues (générateur cryptographique du navigateur)
window.R = (() => {
  const pool = new Uint32Array(1024); let i = pool.length;
  const u32 = () => { if (i >= pool.length) { crypto.getRandomValues(pool); i = 0; } return pool[i++]; };
  const rand = () => (u32() * 2097152 + (u32() >>> 11)) / 9007199254740992; // 53 bits
  let spare = null;
  return {
    u32, rand,
    bit: () => u32() & 1,
    int: n => Math.floor(rand() * n),
    gauss() { // Box-Muller
      if (spare !== null) { const s = spare; spare = null; return s; }
      let u = 0; while (u === 0) u = rand();
      const v = rand(), m = Math.sqrt(-2 * Math.log(u));
      spare = m * Math.sin(2 * Math.PI * v); return m * Math.cos(2 * Math.PI * v);
    }
  };
})();

// Canvas net à toutes les densités ; cb(W, H) est appelé juste après le script de la page, puis à chaque redimensionnement
window.fit = (cv, cb) => {
  const ctx = cv.getContext('2d'); const box = cv.parentElement;
  const go = () => {
    const r = box.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    if (!r.width || !r.height) return;
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0); cb(r.width, r.height);
  };
  const ro = new ResizeObserver(go); ro.observe(box); queueMicrotask(go); // après la fin du script de la page
  return ctx;
};

window.$ = id => document.getElementById(id);
window.fr = (v, d = 0) => v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
