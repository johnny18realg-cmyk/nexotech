import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAr5AmQxho9Pg6Fv3PrVNje1zHLGvwHpIw",
  authDomain: "nexotech-faa17.firebaseapp.com",
  projectId: "nexotech-faa17",
  storageBucket: "nexotech-faa17.firebasestorage.app",
  messagingSenderId: "1041831057758",
  appId: "1:1041831057758:web:a2a25d261c2e67f36917cf",
};

// Evita inicializar Firebase más de una vez durante el Fast Refresh de Expo
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
