export async function registerPushNotifications(force = false) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    console.log('Push notifications not supported');
    return;
  }

  // If permission is already denied, don't even try unless forced (and even then it will fail)
  if (Notification.permission === 'denied') {
    console.log('Push notifications permission denied');
    return;
  }

  // If permission is default (not yet asked) and we aren't forcing it, maybe wait
  // However, for a PWA emergency app, we might want to ask once.
  if (Notification.permission === 'default' && !force) {
    console.log('Push notifications permission not yet granted. Waiting for user action.');
    return;
  }

  try {
    // Request permission if we are forcing it or if we decided to ask
    if (Notification.permission === 'default' && force) {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.log('Push notification permission was denied');
        return;
      }
    }

    const registration = await navigator.serviceWorker.ready;
    
    // Check if we already have a subscription
    const existingSubscription = await registration.pushManager.getSubscription();
    if (existingSubscription) {
      // Still send to server to ensure it's synced
      syncSubscriptionWithServer(existingSubscription);
      return existingSubscription;
    }

    // Fetch public key
    const response = await fetch('/api/notifications/public-key');
    const { publicKey } = await response.json();

    if (!publicKey) {
      throw new Error('VAPID public key not found');
    }

    // Convert base64 public key to Uint8Array
    const convertedVapidKey = urlBase64ToUint8Array(publicKey);

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: convertedVapidKey
    });

    // Send subscription to server
    await syncSubscriptionWithServer(subscription);

    console.log('Push notification subscribed successfully');
    return subscription;
  } catch (error: any) {
    if (error.name === 'NotAllowedError' || error.message?.includes('permission denied')) {
      console.log('Push notification permission denied by user or browser');
    } else {
      console.error('Error subscribing to push notifications:', error);
    }
  }
}

async function syncSubscriptionWithServer(subscription: PushSubscription) {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    await fetch('/api/notifications/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ subscription })
    });
  } catch (error) {
    console.error('Failed to sync push subscription with server:', error);
  }
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
