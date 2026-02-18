// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 👇 เอาโค้ดของคุณมาวางทับตรงนี้
const firebaseConfig = {
  apiKey: "AIzaSyBkSv_aajd0gBaOMjOaZLOZXJyzH3goT_o",
  authDomain: "my-react-shop-3b1b1.firebaseapp.com",
  projectId: "my-react-shop-3b1b1",
  storageBucket: "my-react-shop-3b1b1.firebasestorage.app",
  messagingSenderId: "992736593978",
  appId: "1:992736593978:web:ee1cf356cd72f34452cd03"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);