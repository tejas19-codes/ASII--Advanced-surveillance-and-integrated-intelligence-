import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'
import { User as UserType } from '@/types'

export const signUpUser = async (email: string, password: string, userData: Omit<UserType, 'id' | 'createdAt' | 'lastLogin'>) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user
    
    const fullUserData: UserType = {
      ...userData,
      id: user.uid,
      createdAt: new Date(),
      lastLogin: new Date()
    }
    
    await setDoc(doc(db, 'users', user.uid), {
      ...fullUserData,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp()
    })
    
    return { success: true, user: fullUserData }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const signInUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user
    
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    if (userDoc.exists()) {
      const userData = userDoc.data() as UserType
      
      await setDoc(doc(db, 'users', user.uid), {
        ...userData,
        lastLogin: serverTimestamp()
      }, { merge: true })
      
      return { success: true, user: userData }
    } else {
      return { success: false, error: 'User profile not found' }
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const signInWithAyushman = async (ayushmanId: string, password: string) => {
  try {
    const email = `${ayushmanId}@sehatsathi.in`
    return await signInUser(email, password)
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const signOutUser = async () => {
  try {
    await signOut(auth)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const onAuthStateChangedListener = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback)
}

export const getCurrentUser = (): User | null => {
  return auth.currentUser
}

export const updateUserProfile = async (userId: string, updates: Partial<UserType>) => {
  try {
    await setDoc(doc(db, 'users', userId), updates, { merge: true })
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getUserProfile = async (userId: string): Promise<{ success: boolean; user?: UserType; error?: string }> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId))
    if (userDoc.exists()) {
      return { success: true, user: userDoc.data() as UserType }
    } else {
      return { success: false, error: 'User not found' }
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
