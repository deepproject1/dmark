//new

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyColbRDXpRFnzCEG7wqnCPPjR3OEoUUul8",
  authDomain: "auth-commerce-9680a.firebaseapp.com",
  projectId: "auth-commerce-9680a",
  storageBucket: "auth-commerce-9680a.firebasestorage.app",
  messagingSenderId: "148010773285",
  appId: "1:148010773285:web:38acb18fe3eb6d3f9408cc",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export default auth;
