const _CACHE_NAME = 'birthday-calendar-v2';
const STATIC_CACHE = 'static-v2';
const DYNAMIC_CACHE = 'dynamic-v2';

const STATIC_ASSETS = [
    './',
    './calendar.html',
    './styles.css',
    './calendar-app.js',
    './manifest.json'
];

const EXTERNAL_ASSETS = [
    'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', event => {
    event.waitUntil(
        Promise.all([
            caches.open(STATIC_CACHE).then(cache => cache.addAll(STATIC_ASSETS)),
            caches.open(DYNAMIC_CACHE).then(cache => 
                Promise.allSettled(
                    EXTERNAL_ASSETS.map(url => 
                        fetch(url).then(response => {
                            if (response.ok) cache.put(url, response);
                        }).catch(() => {})
                    )
                )
            )
        ]).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => 
            Promise.all(
                keys.filter(key => ![STATIC_CACHE, DYNAMIC_CACHE].includes(key))
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const { request } = event;
    
    if (request.method !== 'GET') return;
    
    event.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;
            
            return fetch(request).then(response => {
                if (!response || response.status !== 200) return response;
                
                const responseClone = response.clone();
                caches.open(DYNAMIC_CACHE).then(cache => cache.put(request, responseClone));
                
                return response;
            }).catch(() => {
                if (request.destination === 'document') {
                    return caches.match('./calendar.html');
                }
                return new Response('', { status: 408, statusText: 'Offline' });
            });
        })
    );
});

self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};
    const options = {
        body: data.body || '您有新的提醒',
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%232196F3" width="100" height="100" rx="20"/><text y=".9em" x="50%" text-anchor="middle" font-size="60">🎂</text></svg>',
        badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%232196F3" width="100" height="100" rx="20"/><text y=".9em" x="50%" text-anchor="middle" font-size="60">🎂</text></svg>',
        vibrate: [200, 100, 200],
        tag: data.tag || 'calendar-reminder',
        renotify: true,
        data: { url: './calendar.html' }
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title || '生日日历', options)
    );
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windows => {
            for (const win of windows) {
                if (win.url.includes('calendar.html')) return win.focus();
            }
            return clients.openWindow('./calendar.html');
        })
    );
});

self.addEventListener('message', event => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting();
    }
});
