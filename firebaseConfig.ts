// Fix: Switched to Firebase v9 compatibility library to resolve module import errors.
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";


// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRWTTRZJy0wzY9YUtB6-0UuvY",
  authDomain: "dashboard-46b45.firebaseapp.com",
  projectId: "dashboard-46b45",
  storageBucket: "dashboard-46b45.appspot.com",
  messagingSenderId: "449429630637",
  appId: "1:449429630637:web:d50993ec577d211c086024"
};

let app: firebase.app.App;

// Initialize the Firebase app (prevent re-init during hot reload)
if (!firebase.apps.length) {
  app = firebase.initializeApp(firebaseConfig);
} else {
  app = firebase.app();
}

// Export Firestore instance using the compat API
export const db = app.firestore();