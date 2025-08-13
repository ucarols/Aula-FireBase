// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth}from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBghY3X6exscmhU6w0mAF3IA938YKCglFg",
  authDomain: "fiap-b258b.firebaseapp.com",
  projectId: "fiap-b258b",
  storageBucket: "fiap-b258b.firebasestorage.app",
  messagingSenderId: "187847768516",
  appId: "1:187847768516:web:e71921a15de24aed320c91"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };