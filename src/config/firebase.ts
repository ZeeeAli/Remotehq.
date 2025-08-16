// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyCbMRTSC949wpCR5XKxoG8qAGFUEhagTxA",
   authDomain: "remotehq-21f8e.firebaseapp.com",
   projectId: "remotehq-21f8e",
   storageBucket: "remotehq-21f8e.firebasestorage.app",
   messagingSenderId: "246810901127",
   appId: "1:246810901127:web:c4129f01e149f1b4235622",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
