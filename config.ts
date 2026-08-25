import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export const DEMO_MODE =
  import.meta.env.VITE_DEMO_MODE === "true" || !import.meta.env.VITE_FIREBASE_API_KEY;

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// In demo mode we skip real Firebase initialization so the app can run
// entirely on seed data without valid credentials (see src/data/seed.ts).
export const app = DEMO_MODE ? null : initializeApp(firebaseConfig);
export const auth = DEMO_MODE ? null : getAuth(app!);
export const db = DEMO_MODE ? null : getFirestore(app!);
export const storage = DEMO_MODE ? null : getStorage(app!);

export const COLLECTIONS = {
  users: "users",
  students: "students",
  companies: "companies",
  jobs: "jobs",
  applications: "applications",
  interviews: "interviews",
  notifications: "notifications",
  placementStats: "placementStats",
} as const;
