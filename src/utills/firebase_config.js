import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA7cXJ9DUu3TRojg5S0nzAw_N5UoIDqUtE",
  authDomain: "uat-auth-b90a1.firebaseapp.com",
  projectId: "uat-auth-b90a1",
  storageBucket: "uat-auth-b90a1.appspot.com",
  messagingSenderId: "670789663496",
  appId: "1:670789663496:web:20d18bb1f08960fe1f0abd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth()
export default app;