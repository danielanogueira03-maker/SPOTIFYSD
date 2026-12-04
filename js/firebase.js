import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// COLE AQUI o firebaseConfig do SEU projeto
const firebaseConfig = {
  apiKey: "AIzaSyCSbAdx9ZX9k4LHaXNeAlwXBVKRwC5YniY",
  authDomain: "site-spotify-2026-f1129.firebaseapp.com",
  projectId: "site-spotify-2026-f1129",
  storageBucket: "site-spotify-2026-f1129.firebasestorage.app",
  messagingSenderId: "596613172917",
  appId: "1:596613172917:web:e23d1b913f8465930478fc"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);

// Inicialização e exportação do Firestore
export const db = getFirestore(app);