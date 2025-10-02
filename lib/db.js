// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCxTviv1ESDwWVdmVGT5xBF-djHX6Mje0E",
  authDomain: "srd-ls-5-fd0ff.firebaseapp.com",
  projectId: "srd-ls-5-fd0ff",
  storageBucket: "srd-ls-5-fd0ff.firebasestorage.app",
  messagingSenderId: "979823691860",
  appId: "1:979823691860:web:98fcac5cb04852716c05c1",
  measurementId: "G-HYJZGGMFX3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);