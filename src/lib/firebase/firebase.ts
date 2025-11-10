// src/lib/firebase/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBdhdF4uYEbaZghvrCm0Ih6iJ-0wmEpxt0",
  authDomain: "pdrnet-terapi.firebaseapp.com",
  projectId: "pdrnet-terapi",
  storageBucket: "pdrnet-terapi.firebasestorage.app",
  messagingSenderId: "403180196031",
  appId: "1:403180196031:web:a3ee58f5c6ccd8f4d6360a",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);


