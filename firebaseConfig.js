
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBn6l_iNlOl40Vb3nrBte1aKQc9J2u9_T8",
  authDomain: "caffinity-70ed7.firebaseapp.com",
  projectId: "caffinity-70ed7",
  storageBucket: "caffinity-70ed7.firebasestorage.app",
  messagingSenderId: "165362056635",
  appId: "1:165362056635:web:7e957ca1f94fffdbf8589e",
  measurementId: "G-XKQFBBZ4X2"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app)
export const auth = getAuth(app)