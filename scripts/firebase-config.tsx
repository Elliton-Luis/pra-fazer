
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyByKbyb_RTOtvcG8VFUypJ-BuPE5g9mCLE",
  authDomain: "projetos-2026-1-349f1.firebaseapp.com",
  projectId: "projetos-2026-1-349f1",
  storageBucket: "projetos-2026-1-349f1.firebasestorage.app",
  messagingSenderId: "489172304574",
  appId: "1:489172304574:web:5f523b9d525cede5a094ef"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export {auth}