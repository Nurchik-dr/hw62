import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyC-OdzSGXBNZKYTPyzLrZ-dUM69P41j_NY",
    authDomain: "homework62-648c4.firebaseapp.com",
    projectId: "homework62-648c4",
    storageBucket: "homework62-648c4.firebasestorage.app",
    messagingSenderId: "1091467197740",
    appId: "1:1091467197740:web:c87f451986e041da400089",
    measurementId: "G-PPSJEHB8V7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
