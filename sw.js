// sw.js - Service Worker for Shadils Web Chat
self.addEventListener('push', function (event) {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: data.icon || 'ChatGPT_Image_Feb_12__2026__06_31_21_AM-removebg-preview.png',
            badge: data.badge || 'ChatGPT_Image_Feb_12__2026__06_31_21_AM-removebg-preview.png',
            data: data.url || '/',
            tag: data.tag || 'global',
            renotify: true,
            vibrate: [200, 100, 200]
        };
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
            if (clientList.length > 0) {
                let client = clientList[0];
                for (let i = 0; i < clientList.length; i++) {
                    if (clientList[i].focused) {
                        client = clientList[i];
                    }
                }
                return client.focus();
            }
            return clients.openWindow(event.notification.data);
        })
    );
});

// Handle notification show from main thread via registration.showNotification
self.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
        const { title, options } = event.data;
        self.registration.showNotification(title, options);
    }
});