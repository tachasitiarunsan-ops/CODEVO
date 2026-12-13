import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCe5IjZ4IGpHGYcO33yD4nxSrHEOcou5fw",
    authDomain: "codevo-2540f.firebaseapp.com",
    projectId: "codevo-2540f",
    storageBucket: "codevo-2540f.firebasestorage.app",
    messagingSenderId: "753196960364",
    appId: "1:753196960364:web:4f0690132213becbc16649",
    measurementId: "G-3EMKRPWYLB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

console.log("CODEVO Firebase initialized");