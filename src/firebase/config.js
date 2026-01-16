// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAn7ZzZw6PJ6t_ouy4vaW4r4rRT1bb3iI",
  authDomain: "rick-and-morty-favorito.firebaseapp.com",
  projectId: "rick-and-morty-favorito",
  storageBucket: "rick-and-morty-favorito.firebasestorage.app",
  messagingSenderId: "956920227412",
  appId: "1:956920227412:web:15425962216b28619d6fc1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const db = getFirestore(app)
export {auth, db}   