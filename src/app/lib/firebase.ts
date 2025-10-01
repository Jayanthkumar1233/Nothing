'use client';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'studio-2511042965-ade90',
  appId: '1:741593792421:web:37793637dc5788a02fb24c',
  apiKey: 'AIzaSyDGPuxaKD2tleCzWFjDGy4m8k6wIWuTe2Q',
  authDomain: 'studio-2511042965-ade90.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '741593792421',
};

// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);

export { app, auth };
