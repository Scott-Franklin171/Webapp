// This file runs in the background and makes your app work offline

 

// Give your cache a name - change this if you update your app files
const CACHE_NAME = 'my-app-v1';

 

// List every file your app needs to work
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/genre.html',
  '/questions.html',
  '/results.html',
  '/settings.html',
  '/settingsgenre.html',
  '/style.css',
  '/script.js',
  '/icon-192.png',
  '/icon-512.png'
];

 

// INSTALL - runs once when the app is first visited
// Downloads and saves all your files into the cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

 

// ACTIVATE - runs when a new version of this file is detected
// Deletes old caches so users get your updated files
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

 

// FETCH - runs every time the app requests a file
// Tries the cache first, falls back to the internet if not found
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});


