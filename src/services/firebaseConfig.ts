import { initializeApp } from 'firebase/app';
// @ts-ignore
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCd29Cg1_dtz17egvZbU4I7aHvM9bH5oaU",
  authDomain: "react-navtive-d8e82.firebaseapp.com",
  projectId: "react-navtive-d8e82",
  storageBucket: "react-navtive-d8e82.firebasestorage.app",
  messagingSenderId: "319155755437",
  appId: "1:319155755437:web:ac43ffff01dfb76bc6a924",
  measurementId: "G-RRK0QB27VQ"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence for React Native
let auth: ReturnType<typeof getAuth>;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch {
  // If auth was already initialized (e.g. hot reload), just get the instance
  auth = getAuth(app);
}

// Fix for Expo Android silent WebSocket disconnections causing hangs
import { initializeFirestore } from 'firebase/firestore';
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

export { auth, db };

