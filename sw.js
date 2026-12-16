/*
 * Service worker : rend tout le site utilisable hors ligne.
 *
 * Pas de liste de fichiers à tenir à jour : à chaque ouverture (au plus une
 * fois toutes les 10 minutes), il demande à GitHub la liste des fichiers du
 * dépôt avec leur empreinte, et ne télécharge que ce qui a changé.
 * Chaque fichier téléchargé est vérifié avec la même empreinte que git :
 * si GitHub Pages sert encore l'ancienne version (déploiement en cours),
 * on la réessaiera à la prochaine ouverture.
 */
const DEPOT = 'OlivierCalmels/claude_artefacts_games';
const BRANCHE = 'main';
const CACHE = 'jeux-fichiers-v1';
const CACHE_EXTERNE = 'jeux-externes-v1';
const BASE = new URL('./', self.location).href;
const CLE_REVISIONS = BASE + '__revisions.json';
const IGNORES = /(^|\/)\.|^outils\/|\.md$|\.py$/;
const DELAI_SYNCHRO = 10 * 60 * 1000;

// Bibliothèques chargées depuis des CDN par certains jeux.
const EXTERNES = [
  'https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
  'https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image.prod.js',
  'https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-three.prod.js',
];

let derniereSynchro = 0;
let synchroEnCours = null;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.add(BASE + 'index.html').catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const garder = [CACHE, CACHE_EXTERNE];
    for (const nom of await caches.keys()) if (!garder.includes(nom)) await caches.delete(nom);
    await self.clients.claim();
    synchroniser(true);
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'synchroniser') e.waitUntil(synchroniser(!!e.data.force));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  if (req.headers.has('range')) return;
  if (req.url.startsWith(BASE)) {
    e.respondWith(depuisLeSite(req));
    if (req.mode === 'navigate') e.waitUntil(synchroniser(false));
  } else {
    e.respondWith(depuisAilleurs(req, e));
  }
});

async function depuisLeSite(req) {
  const cache = await caches.open(CACHE);
  const url = new URL(req.url);
  url.hash = '';
  const sansParam = url.origin + url.pathname;
  let rep = await cache.match(sansParam);
  if (!rep && url.pathname.endsWith('/')) rep = await cache.match(sansParam + 'index.html');
  if (rep) return rep;
  try {
    const net = await fetch(req);
    if (net.ok && net.type === 'basic') cache.put(sansParam, net.clone());
    return net;
  } catch (err) {
    if (req.mode === 'navigate') return pageHorsLigne();
    throw err;
  }
}

async function depuisAilleurs(req, e) {
  const cache = await caches.open(CACHE_EXTERNE);
  const enCache = await cache.match(req);
  const reseau = fetch(req).then((rep) => {
    if (rep.ok || rep.type === 'opaque') cache.put(req, rep.clone());
    return rep;
  });
  if (enCache) {
    e.waitUntil(reseau.catch(() => {}));
    return enCache;
  }
  return reseau;
}

function pageHorsLigne() {
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hors ligne</title><body style="font:17px -apple-system,sans-serif;padding:40px 20px;text-align:center;color:#222">
<p style="font-size:48px;margin:0">📴</p><p>Cette page n'est pas encore enregistrée sur le téléphone.</p>
<p>Ouvrez l'application une fois avec du réseau pour tout télécharger.</p>
<p><a href="${BASE}">Retour à l'accueil</a></p></body>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

function synchroniser(force) {
  if (synchroEnCours) return synchroEnCours;
  if (!force && Date.now() - derniereSynchro < DELAI_SYNCHRO) return Promise.resolve();
  synchroEnCours = faireSynchro()
    .catch(() => {})
    .finally(() => { synchroEnCours = null; });
  return synchroEnCours;
}

async function faireSynchro() {
  const api = `https://api.github.com/repos/${DEPOT}/git/trees/${BRANCHE}?recursive=1`;
  const r = await fetch(api, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } });
  if (!r.ok) return;
  const arbre = await r.json();
  derniereSynchro = Date.now();

  const cache = await caches.open(CACHE);
  const ancien = await cache.match(CLE_REVISIONS);
  const revisions = ancien ? await ancien.json() : {};
  const fichiers = arbre.tree.filter((f) => f.type === 'blob' && !IGNORES.test(f.path));
  const presents = new Set(fichiers.map((f) => f.path));

  // Fichiers supprimés du dépôt
  for (const chemin of Object.keys(revisions)) {
    if (presents.has(chemin)) continue;
    await cache.delete(BASE + encodeURI(chemin));
    delete revisions[chemin];
  }

  const aFaire = fichiers.filter((f) => revisions[f.path] !== f.sha);
  const premiereFois = Object.keys(revisions).length === 0;
  let faits = 0, modifies = 0;
  const sauver = () => cache.put(CLE_REVISIONS, new Response(JSON.stringify(revisions), { headers: { 'Content-Type': 'application/json' } }));

  async function telecharger(f) {
    try {
      const rep = await fetch(BASE + encodeURI(f.path), { cache: 'no-cache' });
      if (!rep.ok) return;
      const octets = await rep.arrayBuffer();
      if (await empreinteGit(octets) !== f.sha) return; // pas encore déployé : on réessaiera
      const entete = { 'Content-Type': rep.headers.get('Content-Type') || 'application/octet-stream' };
      await cache.put(BASE + encodeURI(f.path), new Response(octets, { headers: entete }));
      revisions[f.path] = f.sha;
      modifies++;
    } catch (_) { /* hors ligne ou erreur : prochaine fois */ }
    finally {
      faits++;
      if (faits % 25 === 0) { await sauver(); annoncer({ type: 'progression', faits, total: aFaire.length }); }
    }
  }

  const file = aFaire.slice();
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (file.length) await telecharger(file.shift());
  }));
  await sauver();

  const ext = await caches.open(CACHE_EXTERNE);
  for (const u of EXTERNES) {
    if (await ext.match(u)) continue;
    try { const r = await fetch(u); if (r.ok) await ext.put(u, r); } catch (_) {}
  }

  if (modifies) annoncer({ type: premiereFois ? 'pret' : 'maj', modifies, restants: aFaire.length - modifies });
}

async function empreinteGit(octets) {
  const tete = new TextEncoder().encode(`blob ${octets.byteLength}\0`);
  const tout = new Uint8Array(tete.length + octets.byteLength);
  tout.set(tete, 0);
  tout.set(new Uint8Array(octets), tete.length);
  const h = await crypto.subtle.digest('SHA-1', tout);
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function annoncer(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(msg);
}
