// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCy_HNVbpj223rtdXfIYxzBFhLds_cO0Bc",
  authDomain: "blood-auth-fa45b.firebaseapp.com",
  projectId: "blood-auth-fa45b",
  storageBucket: "blood-auth-fa45b.firebasestorage.app",
  messagingSenderId: "141068984136",
  appId: "1:141068984136:web:844487fe65298db711dd7d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;