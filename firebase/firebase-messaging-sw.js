importScripts('https://www.gstatic.com/firebasejs/10.11.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.11.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyCRLHEfNIWidkxlexqrN4pcr47eDvQ-LH4",
  authDomain: "mobile-15b40.firebaseapp.com",
  projectId: "mobile-15b40",
  storageBucket: "mobile-15b40.firebasestorage.app",
  messagingSenderId: "83934904875",
  appId: "1:83934904875:web:9384f7dc17e8dc8994a06e"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Background message: ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
