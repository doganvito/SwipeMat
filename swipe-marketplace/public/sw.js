const CACHE_NAME = 'swipemarket-v2.0.0';
const STATIC_CACHE_NAME = 'swipemarket-static-v2.0.0';
const DYNAMIC_CACHE_NAME = 'swipemarket-dynamic-v2.0.0';

// Files to cache immediately
const STATIC_FILES = [
  '/',
  '/offline',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// Files to cache dynamically
const DYNAMIC_FILES = [
  '/swipe',
  '/matches',
  '/chat',
  '/profile'
];

// Install event - cache static files
self.addEventListener('install', (event) => {
  console.log('SwipeMarket Service Worker: Installing...');

  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('SwipeMarket Service Worker: Caching static files');
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        console.log('SwipeMarket Service Worker: Static files cached');
        return self.skipWaiting(); // Activate immediately
      })
  );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  console.log('SwipeMarket Service Worker: Activating...');

  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('SwipeMarket Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('SwipeMarket Service Worker: Activated');
        return self.clients.claim(); // Take control immediately
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          console.log('SwipeMarket Service Worker: Serving from cache:', request.url);
          return cachedResponse;
        }

        // Not in cache, fetch from network
        return fetch(request)
          .then((networkResponse) => {
            // Don't cache non-successful responses
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
              return networkResponse;
            }

            // Cache dynamic files
            if (DYNAMIC_FILES.some(path => request.url.includes(path))) {
              const responseToCache = networkResponse.clone();
              caches.open(DYNAMIC_CACHE_NAME)
                .then((cache) => {
                  console.log('SwipeMarket Service Worker: Caching dynamic file:', request.url);
                  cache.put(request, responseToCache);
                });
            }

            return networkResponse;
          })
          .catch(() => {
            // Network failed, try to serve offline page for navigation requests
            if (request.destination === 'document') {
              return caches.match('/offline');
            }

            // For other requests, return a generic offline response
            return new Response('Offline', {
              status: 503,
              statusText: 'Service Unavailable'
            });
          });
      })
  );
});

// Push notification event
self.addEventListener('push', (event) => {
  console.log('SwipeMarket Service Worker: Push received');

  let notificationData = {};

  if (event.data) {
    try {
      notificationData = event.data.json();
    } catch (error) {
      console.error('SwipeMarket Service Worker: Error parsing push data:', error);
      notificationData = {
        title: 'SwipeMarket',
        body: event.data.text() || 'Neue Benachrichtigung'
      };
    }
  }

  const options = {
    body: notificationData.body || 'Du hast eine neue Nachricht',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    image: notificationData.image,
    vibrate: [100, 50, 100],
    data: {
      url: notificationData.url || '/',
      timestamp: Date.now(),
      ...notificationData.data
    },
    actions: [
      {
        action: 'open',
        title: 'Öffnen',
        icon: '/icons/action-open.png'
      },
      {
        action: 'close',
        title: 'Schließen',
        icon: '/icons/action-close.png'
      }
    ],
    requireInteraction: notificationData.requireInteraction || false,
    silent: notificationData.silent || false,
    tag: notificationData.tag || 'swipemarket-notification'
  };

  event.waitUntil(
    self.registration.showNotification(
      notificationData.title || 'SwipeMarket',
      options
    )
  );
});

// Notification click event
self.addEventListener('notificationclick', (event) => {
  console.log('SwipeMarket Service Worker: Notification clicked');

  event.notification.close();

  if (event.action === 'close') {
    return;
  }

  const urlToOpen = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Check if there's already a window/tab open with our app
        for (const client of clientList) {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        }

        // If not, open a new window/tab
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen);
        }
      })
  );
});

// Background sync event (for offline actions)
self.addEventListener('sync', (event) => {
  console.log('SwipeMarket Service Worker: Background sync triggered');

  if (event.tag === 'swipe-sync') {
    event.waitUntil(
      syncSwipeActions()
    );
  }

  if (event.tag === 'message-sync') {
    event.waitUntil(
      syncMessages()
    );
  }
});

// Sync offline swipe actions when back online
async function syncSwipeActions() {
  try {
    // Get offline swipes from IndexedDB
    const offlineSwipes = await getOfflineSwipes();

    for (const swipe of offlineSwipes) {
      try {
        await fetch('/api/swipes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(swipe)
        });

        // Remove from offline storage after successful sync
        await removeOfflineSwipe(swipe.id);
      } catch (error) {
        console.error('SwipeMarket Service Worker: Failed to sync swipe:', error);
      }
    }
  } catch (error) {
    console.error('SwipeMarket Service Worker: Sync failed:', error);
  }
}

// Sync offline messages when back online
async function syncMessages() {
  try {
    const offlineMessages = await getOfflineMessages();

    for (const message of offlineMessages) {
      try {
        await fetch('/api/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(message)
        });

        await removeOfflineMessage(message.id);
      } catch (error) {
        console.error('SwipeMarket Service Worker: Failed to sync message:', error);
      }
    }
  } catch (error) {
    console.error('SwipeMarket Service Worker: Message sync failed:', error);
  }
}

// Placeholder functions for IndexedDB operations
async function getOfflineSwipes() {
  // Implementation would use IndexedDB to get offline swipes
  return [];
}

async function removeOfflineSwipe(id) {
  // Implementation would remove swipe from IndexedDB
}

async function getOfflineMessages() {
  // Implementation would use IndexedDB to get offline messages
  return [];
}

async function removeOfflineMessage(id) {
  // Implementation would remove message from IndexedDB
}

// Update check
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
