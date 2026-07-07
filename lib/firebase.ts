import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArbdrbL0EA1OfB0oHUEmG1ALaX1faqbQw",
  authDomain: "smart-center-lms.firebaseapp.com",
  projectId: "smart-center-lms",
  storageBucket: "smart-center-lms.firebasestorage.app",
  messagingSenderId: "163711981793",
  appId: "1:163711981793:web:a09c6888f183d6e7943fa0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);