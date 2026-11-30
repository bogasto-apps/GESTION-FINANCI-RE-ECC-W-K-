// SW - ECC WEKE CENTRE - Version 3 - Force la suppression de l'ancien cache
var CACHE_NAME = 'ecc-weke-v3-cache-cache-efface';

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(
    caches.keys().then(function(noms){
      return Promise.all(noms.map(function(nom){
        return caches.delete(nom);
      }));
    })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(noms){
      return Promise.all(noms.map(function(nom){
        if(nom !== CACHE_NAME){
          return caches.delete(nom);
        }
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  // On ne garde RIEN en cache, on va toujours chercher le nouveau fichier
  // Ça évite que l'ancien mot de passe revienne
  e.respondWith(fetch(e.request));
});
