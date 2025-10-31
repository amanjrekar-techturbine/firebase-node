// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCGn9yO_NyF5US-cHBStmiXqGG2ySlmH8",
  authDomain: "fir-node-adf15.firebaseapp.com",
  projectId: "fir-node-adf15",
  storageBucket: "fir-node-adf15.firebasestorage.app",
  messagingSenderId: "812828110393",
  appId: "1:812828110393:web:eb0048e49c2bbbc5b4e7e8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;