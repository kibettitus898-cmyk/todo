// Fix: Use Firebase v8 compat imports and initialization to resolve module errors.
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsI1OpWnEt6UMDb7gzN3Rq0VW6ijGarJM",
  authDomain: "todo-95014.firebaseapp.com",
  projectId: "todo-95014",
  storageBucket: "todo-95014.firebasestorage.app",
  messagingSenderId: "45304202823",
  appId: "1:45304202823:web:8ee801ae68cb65af341362",
  measurementId: "G-8RM1GGXGNC"
};

// Initialize Firebase
if (!firebase.apps.length) {
  const app = firebase.initializeApp(firebaseConfig);
  firebase.analytics(app);
}

// Initialize Firebase Services
export const auth = firebase.auth();
export const db = firebase.firestore();