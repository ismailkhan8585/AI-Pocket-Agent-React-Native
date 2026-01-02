// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkJzLBi6yXqmkgZl7QDV3BWZmG0g_G2ZQ",
  authDomain: "ai-pocket-guide.firebaseapp.com",
  projectId: "ai-pocket-guide",
  storageBucket: "ai-pocket-guide.firebasestorage.app",
  messagingSenderId: "645228228365",
  appId: "1:645228228365:web:85eeab5d7b76835b6f8a44",
  measurementId: "G-9NDN6HNLJW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firestoredb = getFirestore(app);