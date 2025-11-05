const CACHE_NAME = 'absensi-pwa-v1'; // Ubah versi jika ada perubahan besar
const urlsToCache = [
  '/', // Harus ada untuk root aplikasi
  '/index.html',
  '/manifest.json',
  // Tambahkan semua ikon Anda di sini
  '/icons/icon-72x72.png',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Tambahkan library eksternal yang Anda gunakan
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css',
  'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js', 
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js' 
];

// 1. Event: INSTALL (Caching files)
self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// 2. Event: FETCH (Mengambil dari cache jika ada)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Jika ada di cache, kirim dari cache
        if (response) {
          return response;
        }
        // Jika tidak ada, fetch dari jaringan
        return fetch(event.request);
      }
    )
  );
});

// 3. Event: ACTIVATE (Membersihkan cache lama)
self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});