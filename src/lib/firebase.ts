import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import config from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId,
};

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with database ID if specified in config
export const db = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, config.firestoreDatabaseId)
  : getFirestore(app);

export const auth = getAuth(app);

// Authenticate anonymously if user isn't logged in
export async function ensureAnonymousAuth(): Promise<User | null> {
  try {
    if (auth.currentUser) {
      return auth.currentUser;
    }
    const userCredential = await signInAnonymously(auth);
    return userCredential.user;
  } catch (error) {
    console.warn('Firebase anonymous auth warning:', error);
    return null;
  }
}

export interface FirebaseOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  colorName: string;
  colorHex: string;
  material: string;
  infillPct: number;
  customNote?: string;
}

export interface FirebaseOrderData {
  id?: string;
  userId?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  shippingAddress: string;
  items: FirebaseOrderItem[];
  totalAmount: number;
  status: 'Pendiente' | 'En Impresión' | 'Completado' | 'Enviado';
  createdAt?: any;
}

export interface FirebaseQuoteData {
  id?: string;
  userId?: string;
  fileName: string;
  fileSizeMb?: number;
  volumeCm3: number;
  material: string;
  infillPct: number;
  estimatedTimeHours: number;
  estimatedCost: number;
  createdAt?: any;
}

// Order Functions
export async function createOrderInFirebase(orderData: FirebaseOrderData) {
  try {
    const user = await ensureAnonymousAuth();
    const ordersCol = collection(db, 'orders');
    const docRef = await addDoc(ordersCol, {
      ...orderData,
      userId: user?.uid || 'anonymous',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    console.error('Error creating order in Firestore:', err);
    throw err;
  }
}

export function subscribeOrdersFromFirebase(callback: (orders: FirebaseOrderData[]) => void) {
  try {
    const ordersCol = collection(db, 'orders');
    const q = query(ordersCol, orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const orders: FirebaseOrderData[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as FirebaseOrderData[];
      callback(orders);
    }, (error) => {
      console.warn('Firestore orders snapshot error:', error);
      callback([]);
    });
  } catch (err) {
    console.error('Error setting up orders listener:', err);
    return () => {};
  }
}

export async function createSTLQuoteInFirebase(quoteData: FirebaseQuoteData) {
  try {
    const user = await ensureAnonymousAuth();
    const quotesCol = collection(db, 'stl_quotes');
    const docRef = await addDoc(quotesCol, {
      ...quoteData,
      userId: user?.uid || 'anonymous',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    console.error('Error creating STL quote in Firestore:', err);
    throw err;
  }
}
