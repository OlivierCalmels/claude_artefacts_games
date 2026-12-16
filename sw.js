/*
 * Service worker : rend tout le site utilisable hors ligne.
 *
 * Avec du réseau, chaque page est redemandée au serveur, donc toujours à jour.
 * Sans réseau, c'est la copie gardée sur le téléphone qui s'ouvre.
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
const ATTENTE_MAX = 6000;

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
    // Tous les sites de oliviercalmels.github.io partagent ce stockage : ne supprimer que les anciens caches des jeux.
    const garder = [CACHE, CACHE_EXTERNE];
    for (const nom of await caches.keys()) if (nom.startsWith('jeux-') && !garder.includes(nom)) await caches.delete(nom);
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
    e.respondWith(depuisLeSite(req, e));
    if (req.mode === 'navigate') e.waitUntil(synchroniser(false));
  } else {
    e.respondWith(depuisAilleurs(req, e));
  }
});

// Réseau d'abord, pour être toujours à jour ; la copie du téléphone sert sans réseau,
// ou si le réseau ne répond pas à temps.
async function depuisLeSite(req, e) {
  const cache = await caches.open(CACHE);
  const url = new URL(req.url);
  url.hash = '';
  const sansParam = url.origin + url.pathname;
  const fichier = url.pathname.endsWith('/') ? sansParam + 'index.html' : sansParam;
  const reseau = fetch(new Request(req, { cache: 'no-cache' })).then(async (net) => {
    if (net.ok && net.type === 'basic' && !net.redirected) await cache.put(fichier, net.clone()).catch(() => {});
    return net;
  });
  e.waitUntil(reseau.catch(() => {}));
  let minuteur;
  const delai = new Promise((ok) => { minuteur = setTimeout(ok, ATTENTE_MAX, null); });
  try {
    const rep = await Promise.race([reseau, delai]);
    if (rep) return rep;
    return (await cache.match(fichier)) || (await reseau);
  } catch (err) {
    const gardee = await cache.match(fichier);
    if (gardee) return gardee;
    if (req.mode === 'navigate') return pageHorsLigne();
    throw err;
  } finally {
    clearTimeout(minuteur);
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
