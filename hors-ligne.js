// Active le mode hors ligne (service worker sw.js) et affiche un petit message
// quand tout est téléchargé ou qu'une nouvelle version est arrivée.
(function () {
  if (!('serviceWorker' in navigator)) return;
  var ici = document.currentScript.src;
  var sw = new URL('sw.js', ici).href;
  var portee = new URL('./', ici).href;

  navigator.serviceWorker.register(sw, { scope: portee }).catch(function () {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  function synchro() {
    navigator.serviceWorker.ready.then(function (r) {
      if (r.active) r.active.postMessage({ type: 'synchroniser' });
    });
  }
  // Une page qui vient de se charger est déjà à jour ; seule une page restée ouverte peut être en retard.
  var restee = false;
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { restee = true; synchro(); }
  });

  function bulle(texte, recharger) {
    var b = document.createElement('div');
    b.textContent = texte;
    b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
      'z-index:99999;max-width:calc(100% - 32px);box-sizing:border-box;padding:12px 18px;border-radius:14px;' +
      'background:#1c1c1e;color:#fff;font:15px -apple-system,BlinkMacSystemFont,sans-serif;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.25);cursor:pointer;text-align:center';
    b.onclick = function () { recharger ? location.reload() : b.remove(); };
    document.body.appendChild(b);
    if (!recharger) setTimeout(function () { b.remove(); }, 5000);
  }

  navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'pret') bulle('✓ Tout est enregistré : les jeux marchent hors ligne');
    if (d.type === 'maj' && restee) bulle('Nouveautés téléchargées — toucher pour recharger', true);
  });
})();
