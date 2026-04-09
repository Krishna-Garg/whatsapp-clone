
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from "firebase/auth";

// Your web app's Firebase configuration
// Replace with your own config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDU4S_1dueIC-uWlmLXPBcTnkQQy62e8V0",
  authDomain: "wemeet-b39d5.firebaseapp.com",
  projectId: "wemeet-b39d5",
  storageBucket: "wemeet-b39d5.firebasestorage.app",
  messagingSenderId: "1056681282977",
  appId: "1:1056681282977:web:131642793518a670ad0fe0"
};

// Initialize Firebase app (singleton)
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const signOut = () => firebaseSignOut(auth);
export const onAuthStateChange = (callback: any) => onAuthStateChanged(auth, callback)

export { auth };