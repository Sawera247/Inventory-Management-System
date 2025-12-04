import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBGdKQQoZiYJAvsIGCbka0MESr7zO0NZg8",
  authDomain: "inventory-management-sys-acb2f.firebaseapp.com",
  projectId: "inventory-management-sys-acb2f",
  storageBucket: "inventory-management-sys-acb2f.firebasestorage.app",
  messagingSenderId: "396280426586",
  appId: "1:396280426586:web:f42e2091baba9ee06ee863",
  measurementId: "G-6NFH46F7D0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
