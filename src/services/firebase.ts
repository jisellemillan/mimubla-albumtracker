import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBrpdNiNtiOGA4EiNsCdqB8AFRA908yfcU",
  authDomain: "mimubla-album.firebaseapp.com",
  projectId: "mimubla-album",
  storageBucket: "mimubla-album.firebasestorage.app",
  messagingSenderId: "468161055617",
  appId: "1:468161055617:web:7515ea97c6b1b22ebbf680"
};

// Inicializar la conexión con Firebase
const app = initializeApp(firebaseConfig);

// Exporta el servicio de autenticación y el proveedor de Google
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();