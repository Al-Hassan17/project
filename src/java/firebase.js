// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW8vzpQapgBNjipbKGV1xM2w16tqLlFC0",
  authDomain: "my-project-e2329.firebaseapp.com",
  projectId: "my-project-e2329",
  storageBucket: "my-project-e2329.firebasestorage.app",
  messagingSenderId: "749569168826",
  appId: "1:749569168826:web:b69360083fbae72a1d3983",
  measurementId: "G-J5F42NH8T7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);