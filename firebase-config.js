npm install firebase
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPcH2tTWUzgLzDGye2T5GEvOfljWuKf1g",
  authDomain: "acp-agro-geotec.firebaseapp.com",
  projectId: "acp-agro-geotec",
  storageBucket: "acp-agro-geotec.firebasestorage.app",
  messagingSenderId: "947908731276",
  appId: "1:947908731276:web:f5da3ba2b0bef28ab0f6a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);