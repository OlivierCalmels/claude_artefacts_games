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

// Boucle d'animation : fn(dt en secondes), dt plafonné pour éviter les sauts
window.loop = fn => { let last = performance.now(); const f = now => { const dt = Math.min(now - last, 60) / 1000; last = now; fn(dt); requestAnimationFrame(f); }; requestAnimationFrame(f); };
// Groupe de boutons dont un seul est actif (classe .on)
window.seg = (sel, cb) => { const bs = [...document.querySelectorAll(sel)]; bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.classList.toggle('on', x === b)); cb(b); })); };
// Position du doigt ou de la souris dans un canvas
window.ptr = (cv, e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

// Mémorise les expériences ouvertes, pour la section « Jamais vu » de l'accueil Sciences
// Copier un lien dans le presse-papiers, avec un petit message de confirmation
window.copyLink = async url => {
  const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1700); };
  try { await navigator.clipboard.writeText(url); toast('Lien copié'); } catch (e) { prompt('Copiez ce lien :', url); }
};
try {
  const parts = location.pathname.split('/').filter(Boolean); if (/\.html$/.test(parts[parts.length - 1] || '')) parts.pop();
  const id = parts[parts.length - 1];
  if (id && id !== 'sciences' && parts[parts.length - 2] === 'sciences') {
    const vus = JSON.parse(localStorage.getItem('sciences-vus') || '[]');
    if (!vus.includes(id)) { vus.push(id); localStorage.setItem('sciences-vus', JSON.stringify(vus)); }
    // Étoile « favori » à côté du lien de retour, et retour vers la catégorie d'où l'on vient
    const star = () => {
      const back = document.querySelector('a.back'); if (!back) return;
      const bar = document.createElement('div'); bar.className = 'topbar'; back.replaceWith(bar); bar.appendChild(back);
      const b = document.createElement('button'); b.className = 'favstar'; b.type = 'button';
      const get = () => { try { return JSON.parse(localStorage.getItem('sciences-favoris') || '[]'); } catch (e) { return []; } };
      const show = () => { const on = get().includes(id); b.textContent = on ? '★ Favori' : '☆ Ajouter aux favoris'; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); };
      b.onclick = () => { let f = get(); f = f.includes(id) ? f.filter(x => x !== id) : [id, ...f]; try { localStorage.setItem('sciences-favoris', JSON.stringify(f)); } catch (e) {} show(); };
      show();
      const sh = document.createElement('button'); sh.className = 'favstar'; sh.type = 'button'; sh.textContent = '⤴ Partager'; sh.setAttribute('aria-label', 'Partager : copier le lien de cette expérience');
      sh.onclick = () => copyLink(location.href.split('#')[0]);
      const grp = document.createElement('div'); grp.className = 'tbtns'; grp.append(sh, b); bar.appendChild(grp);
      if (document.referrer && /\/sciences\/(index\.html)?(#.*)?$/.test(new URL(document.referrer).pathname + new URL(document.referrer).hash) && history.length > 1) back.addEventListener('click', e => { e.preventDefault(); history.back(); });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', star); else star();
  }
} catch (e) {}
