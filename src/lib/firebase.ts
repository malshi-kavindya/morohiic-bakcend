import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyD1kABtJIeLCB7ipz238kb_hbanI96-ELk',
  authDomain: 'morphiic.firebaseapp.com',
  projectId: 'morphiic',
  storageBucket: 'morphiic.firebasestorage.app',
  messagingSenderId: '514091788838',
  appId: '1:514091788838:web:37c9395ed8f0fd68c494e7',
  measurementId: 'G-F9ZW2GR2RW',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
