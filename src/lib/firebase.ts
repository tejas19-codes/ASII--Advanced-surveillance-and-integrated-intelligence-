import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getFunctions } from 'firebase/functions'

const firebaseConfig = {
  apiKey: "AIzaSyAmytRof7PR4-l1OdYF_nzXvBOpKV1Q4KM",
  authDomain: "sehatsathi-1c1a5.firebaseapp.com",
  databaseURL: "https://sehatsathi-1c1a5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sehatsathi-1c1a5",
  storageBucket: "sehatsathi-1c1a5.firebasestorage.app",
  messagingSenderId: "1023149105410",
  appId: "1:1023149105410:web:88619897b4f6c92c7de21b",
  measurementId: "G-BLPY7EYW1H"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export const functions = getFunctions(app)

export default app
