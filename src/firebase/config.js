import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDTOgUtlEMWqv4RoWMzl0eaayd0-lvDjSk",
  authDomain: "canteen-connect-85f2a.firebaseapp.com",
  appId: "1:893219346794:android:7566744c65a04ee866ad13",
  messagingSenderId: "893219346794",
  projectId: "canteen-connect-85f2a",
  measurementId: "G-XXXXXXXXXX" // Add your measurement ID if using Analytics
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
