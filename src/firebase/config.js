import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqpIZ4UyB5ieINYOLZ4XTK0gxT24tT0i0",
  authDomain: "gonzalezparcial.firebaseapp.com",
  projectId: "gonzalezparcial",
  storageBucket: "gonzalezparcial.firebasestorage.app",
  messagingSenderId: "170477433036",
  appId: "1:170477433036:web:a5a2f348f7028578729269"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);