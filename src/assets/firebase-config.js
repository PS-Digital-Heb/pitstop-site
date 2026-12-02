/* Firebase connection for the admin dashboard, orders and catalogue (see store.js).
   Set PITSTOP_FIREBASE to null to run in demo mode (everything stays in this browser).
   To connect: paste the web app's firebaseConfig from Firebase Console > Project settings > Your apps,
   and map the admin login name to the admin user's email (Authentication > Users).
   These values are not secret: Firestore security rules (firestore.rules) decide who may write. */
window.PITSTOP_FIREBASE = {
  apiKey: 'AIzaSyDnKrbvJ5o3_t3mgqH8c-tG9QIoQwMaZLM',
  authDomain: 'pitstop-automation.firebaseapp.com',
  projectId: 'pitstop-automation',
  storageBucket: 'pitstop-automation.firebasestorage.app',
  messagingSenderId: '392530544563',
  appId: '1:392530544563:web:8cd83ed0df4af3e01e2dc6',
  adminUsers: { avi: 'avi@pitstop.co.il' }   // login name -> Firebase Auth user
};
/* Example:
window.PITSTOP_FIREBASE = {
  apiKey: '...', authDomain: '<project>.firebaseapp.com', projectId: '<project>',
  storageBucket: '<project>.appspot.com', messagingSenderId: '...', appId: '...',
  adminUsers: { avi: '<admin email>' }
};
*/
