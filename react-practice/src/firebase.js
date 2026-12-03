import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC5HzvE6oN3HAr7NeuBvjgJceu-0iyts2A",
  authDomain: "motosalon-wortix.firebaseapp.com",
  projectId: "motosalon-wortix",
  storageBucket: "motosalon-wortix.firebasestorage.app",
  messagingSenderId: "1064291950307",
  appId: "1:1064291950307:web:0f8be97936ffdb6ab16fd6",
  measurementId: "G-1PRM1ZNQB9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
