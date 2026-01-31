// Firebase Client Initialization
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore, connectFirestoreEmulator } from "firebase/firestore";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { firebaseConfig } from "./config";

// Initialize Firebase
let app: FirebaseApp;
let db: Firestore;

// Check if Firebase is already initialized
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);

  // Connect to Emulators if running locally
  // Note: Only do this if you are actually running the emulators via `firebase emulators:start`
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    console.log("🔌 Connecting to Firebase Emulators...");
    try {
      connectFirestoreEmulator(db, '127.0.0.1', 8080);
      const functions = getFunctions(app);
      connectFunctionsEmulator(functions, '127.0.0.1', 5001);
    } catch (e) {
      console.error("Error connecting to emulators", e);
    }
  }

} else {
  app = getApps()[0];
  db = getFirestore(app);
}

// Export Firebase app and Firestore instance
export { app, db };

// Export Firebase services for convenience
export {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";

// Helper function to get collection reference
export const getCollection = (collectionName: string) => {
  return collection(db, collectionName);
};

// Helper function to get document reference
export const getDocument = (collectionName: string, docId: string) => {
  return doc(db, collectionName, docId);
};

