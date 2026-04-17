import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBqjKKCex7MiySD0J5YMm_YEavJvGuFPzw",
  authDomain: "brew-app-51902.firebaseapp.com",
  projectId: "brew-app-51902",
  storageBucket: "brew-app-51902.firebasestorage.app",
  messagingSenderId: "498234157655",
  appId: "1:498234157655:web:8d99f9875679da11a9d112",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();