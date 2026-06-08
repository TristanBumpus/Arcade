import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const appli = initializeApp(firebaseConfig);
export const bd = getFirestore(appli);
export const auth = getAuth(appli);
export const authGoogle = new GoogleAuthProvider();

// Références aux noms des collections Firestore utilisées
export const COLL_JEUX = "tp2-arcadetim-jeux";
export const COLL_UTIL = "tp2-arcadetim-util";
