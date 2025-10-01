'use client';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "studio-2511042965-ade90",
  "appId": "1:741593792421:web:37793637dc5788a02fb24c",
  "apiKey": "AIzaSyDGPuxaKD2tleCzWFjDGy4m8k6wIWuTe2Q",
  "authDomain": "studio-2511042965-ade90.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "741593792421"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
