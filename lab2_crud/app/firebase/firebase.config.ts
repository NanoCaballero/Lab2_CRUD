// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI_D8-9Jcf3br_R_k-HIaw8EcYi43pD2Q",
  authDomain: "basefirebase-4dca6.firebaseapp.com",
  projectId: "basefirebase-4dca6",
  storageBucket: "basefirebase-4dca6.firebasestorage.app",
  messagingSenderId: "154726498246",
  appId: "1:154726498246:web:2ed0256d4112f907ee7cc7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db }