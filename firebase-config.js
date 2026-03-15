import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyBI8di1O-4zljA03M5OgoQX_Ix05bNcLyM",
  authDomain: "cardapio-2-0-ec7c0.firebaseapp.com",
  projectId: "cardapio-2-0-ec7c0",
  storageBucket: "cardapio-2-0-ec7c0.firebasestorage.app",
  messagingSenderId: "878472104980",
  appId: "1:878472104980:web:ed7ea078e302549aaf2b01",
  measurementId: "G-W45ETCE8LT"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};