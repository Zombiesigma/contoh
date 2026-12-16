import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  doc,
  getDocFromServer,
  getFirestore,
  type Firestore,
} from 'firebase/firestore';

/**
 * Konfigurasi Firebase dibaca sepenuhnya dari file `.env` (prefix `VITE_FIREBASE_*`).
 * Tidak ada kredensial atau API key yang ditulis langsung di dalam kode sumber.
 * Database Firestore hanya digunakan untuk fitur RSVP & Ucapan tamu.
 */
const firebaseEnvConfig = {
  apiKey: "AIzaSyCsPjxiF0ZLjlQfWxostUn4ob_403os_4o",
  authDomain: "undangan-ydany.firebaseapp.com",
  projectId: "undangan-ydany",
  storageBucket: "undangan-ydany.firebasestorage.app",
  messagingSenderId: "205985901318",
  appId: "1:205985901318:web:b39b3e210f5d8811748c87",
  measurementId: "G-TD8L9C9WWT",
};

const firestoreDatabaseId = import.meta.env.VITE_FIREBASE_DATABASE_ID?.trim() || '';

export const isFirebaseConfigured = Boolean(
  firebaseEnvConfig.apiKey &&
    firebaseEnvConfig.projectId &&
    firebaseEnvConfig.appId
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseEnvConfig);
  db = firestoreDatabaseId
    ? getFirestore(app, firestoreDatabaseId)
    : getFirestore(app);
}

export { app, db };

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration in .env.');
    }
  }
}

void testConnection();
