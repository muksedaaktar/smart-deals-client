// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBu2d7qF00-W3Ul1iuM4HKmrpzQl-avE64",
  authDomain: "smart-deals-41d67.firebaseapp.com",
  projectId: "smart-deals-41d67",
  storageBucket: "smart-deals-41d67.firebasestorage.app",
  messagingSenderId: "703780111244",
  appId: "1:703780111244:web:09d234a1d98521a1bacca9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);