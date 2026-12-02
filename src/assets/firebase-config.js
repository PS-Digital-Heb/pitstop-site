/* Firebase connection for the admin dashboard, orders and catalogue (see store.js).
   Leave PITSTOP_FIREBASE as null to run in demo mode (everything stays in this browser).
   To connect: paste the web app's firebaseConfig from Firebase Console > Project settings > Your apps,
   and map the admin login name to the admin user's email (Authentication > Users).
   These values are not secret: Firestore security rules (firestore.rules) decide who may write. */
window.PITSTOP_FIREBASE = null;
/* Example:
window.PITSTOP_FIREBASE = {
  apiKey: '...', authDomain: '<project>.firebaseapp.com', projectId: '<project>',
  storageBucket: '<project>.appspot.com', messagingSenderId: '...', appId: '...',
  adminUsers: { avi: '<admin email>' }
};
*/
