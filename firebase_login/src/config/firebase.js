// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDI4XQLJb8PwFEeWadghicGpH5Fx_vOpF0",
  authDomain: "luxeliving-4e076.firebaseapp.com",
  projectId: "luxeliving-4e076",
  storageBucket: "luxeliving-4e076.firebasestorage.app",
  messagingSenderId: "664329199581",
  appId: "1:664329199581:web:e327904635e719ffb4e034",
  measurementId: "G-YRE3N45RWT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);