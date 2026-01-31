// Firebase Helper Functions
import { 
  addDoc, 
  collection, 
  query, 
  where, 
  orderBy, 
  getDocs,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./client";
import { COLLECTIONS } from "./config";
import type { WaitlistUser, Suggestion } from "./types";

/**
 * Add a user to the waitlist
 */
export async function addToWaitlist(email: string, name: string): Promise<string> {
  const waitlistRef = collection(db, COLLECTIONS.WAITLIST);
  const docRef = await addDoc(waitlistRef, {
    email,
    name,
    joinedAt: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Get all waitlist users
 */
export async function getWaitlistUsers(): Promise<WaitlistUser[]> {
  const waitlistRef = collection(db, COLLECTIONS.WAITLIST);
  const q = query(waitlistRef, orderBy("joinedAt", "desc"));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as WaitlistUser[];
}

/**
 * Check if email already exists in waitlist
 */
export async function isEmailInWaitlist(email: string): Promise<boolean> {
  const waitlistRef = collection(db, COLLECTIONS.WAITLIST);
  const q = query(waitlistRef, where("email", "==", email));
  const querySnapshot = await getDocs(q);
  return !querySnapshot.empty;
}

/**
 * Submit a suggestion
 */
export async function submitSuggestion(email: string, suggestion: string): Promise<string> {
  const suggestionsRef = collection(db, COLLECTIONS.SUGGESTIONS);
  const docRef = await addDoc(suggestionsRef, {
    email,
    suggestion,
    status: "pending",
    submittedAt: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Get all suggestions
 */
export async function getSuggestions(): Promise<Suggestion[]> {
  const suggestionsRef = collection(db, COLLECTIONS.SUGGESTIONS);
  const q = query(suggestionsRef, orderBy("submittedAt", "desc"));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Suggestion[];
}

