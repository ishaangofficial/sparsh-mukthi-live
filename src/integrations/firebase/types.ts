// Firestore Types

import { Timestamp } from "firebase/firestore";

// Waitlist User Type
export interface WaitlistUser {
  id?: string;
  email: string;
  name: string;
  joinedAt: Timestamp;
}

// Suggestion Type
export interface Suggestion {
  id?: string;
  email: string;
  suggestion: string;
  submittedAt: Timestamp;
}

// Firestore Database Schema
export interface Database {
  waitlist: WaitlistUser;
  suggestions: Suggestion;
}

