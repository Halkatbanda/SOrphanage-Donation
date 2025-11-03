import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";

// REPLACE THESE WITH YOUR ACTUAL FIREBASE CREDENTIALS
const firebaseConfig = {
  apiKey: "AIzaSyAPtsLJfUYkFGgTIfu6hMHd8A6aT5cgdBw",
  authDomain: "shalini-database.firebaseapp.com",
  projectId: "shalini-database",
  storageBucket: "shalini-database.firebasestorage.app",
  messagingSenderId: "746968440571",
  appId: "1:746968440571:web:2113f78bed9311a3179a5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
