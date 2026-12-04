// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpi6ZrSokN0F1oMxpZI3swmIO49APoQbA",
  authDomain: "sn-restaurant-management.firebaseapp.com",
  projectId: "sn-restaurant-management",
  storageBucket: "sn-restaurant-management.firebasestorage.app",
  messagingSenderId: "448941162970",
  appId: "1:448941162970:web:95f0dccb4231f6e79c40e3",
  measurementId: "G-R98KQTPMZ0",
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
