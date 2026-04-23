import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

// 🔥 YAHAN APNA CONFIG PASTE KARO (Firebase Console se)
const firebaseConfig = {
  apiKey: "AIzaSyDtk9pyG-ogmEgE7uNQ_TDPd-knRMXm7hU",
  authDomain: "al-hasola-recruitment.firebaseapp.com",
  projectId: "al-hasola-recruitment",
  storageBucket: "al-hasola-recruitment.firebasestorage.app",
  messagingSenderId: "942119478942",
  appId: "1:942119478942:web:f5ed85924970baf3ad3d8f",
  measurementId: "G-08Q02RJ7RM"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);