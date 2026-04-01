const CACHE = 'vr-taller-v1';
const ASSETS = [
  './',
  './index.html',
  './registro.html',
  './css/styles.css',
  './js/app.js',
  './js/registro.js',
  './manifest.webmanifest',
  './assets/img/hero-vr.svg',
  './assets/img/step1-espacio.svg',
  './assets/img/step2-app.svg',
  './assets/img/step3-cuenta.svg',
  './assets/img/step4-emparejar.svg',
  './assets/img/step5-configuracion.svg',
  './assets/img/step6-primeros-pasos.svg',
  './assets/img/registro-hero.svg',
  './assets/img/icon-512.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});