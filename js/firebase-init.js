// js/firebase-init.js
// Paste YOUR config from Firebase Console > Project settings > Your apps > Web app
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCnunV52Tlm6_5R2J0qzjnNvlgrosk4k_E",
  authDomain: "proyecto-apc-302.firebaseapp.com",
  projectId: "proyecto-apc-302",
  storageBucket: "proyecto-apc-302.firebasestorage.app",
  messagingSenderId: "871660021496",
  appId: "1:871660021496:web:89a866c6254cd25c0dfd0d",
  measurementId: "G-1TZZ8BRCT4"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // session is kept automatically across pages (IndexedDB)
export const db = getFirestore(app);
