// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// PASTE YOUR FIREBASE CONFIG OBJECT HERE
const firebaseConfig = {
  apiKey: "AIzaSyCUYEfmG31LS2aKb46h4xHcoWhCeMw9ETk",
  authDomain: "student-grouping-system-71fb6.firebaseapp.com",
  projectId: "student-grouping-system-71fb6",
  storageBucket: "student-grouping-system-71fb6.firebasestorage.app",
  messagingSenderId: "1083534233917",
  appId: "1:1083534233917:web:c5413d97373c38ee3ab554",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Make services available to the rest of your app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
