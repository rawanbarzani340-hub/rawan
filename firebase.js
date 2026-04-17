/* ============================================================
   firebase.js — DIGIVAULT Firebase Initialization
   Include FIRST in every page, before api.js and global.js.
   ============================================================ */
if (!window._dvFirebaseReady) {
  window._dvFirebaseReady = true;
  var firebaseConfig = {
    apiKey:            "AIzaSyBnA19oTkxKLfM3FYJMWv7RRZN8bDtRmxg",
    authDomain:        "my-app-dv.firebaseapp.com",
    projectId:         "my-app-dv",
    storageBucket:     "my-app-dv.firebasestorage.app",
    messagingSenderId: "512433107767",
    appId:             "1:512433107767:web:2395274303ec6354ef20b2",
    measurementId:     "G-XSD3F97FS0"
  };
  if (typeof firebase === 'undefined') {
    console.error('[DV] Firebase SDK not loaded.');
  } else {
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(firebaseConfig);
    window.DVDB    = firebase.firestore();
    window.DVAuth  = firebase.auth();
    window.DVStorage = (typeof firebase.storage === 'function') ? firebase.storage() : null;
    window.DVAuth.onAuthStateChanged(function (firebaseUser) {
      if (firebaseUser) {
        window.DVDB.doc('users/' + firebaseUser.uid).get().then(function (snap) {
          if (snap.exists) {
            var data = snap.data(); data.id = firebaseUser.uid;
            localStorage.setItem('tw_user', JSON.stringify(data));
            if (typeof TW !== 'undefined' && TW.renderNavbar) TW.renderNavbar();
          }
        }).catch(function (err) { if (err.code !== 'permission-denied') console.warn('[DV] auth sync:', err.message); });
      }
    });
  }
}