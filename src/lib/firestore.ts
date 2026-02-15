import { collection, doc, addDoc, getDoc, getDocs, query, where, orderBy, limit, updateDoc, deleteDoc, serverTimestamp, Timestamp } from 'firebase/firestore'
import { db } from './firebase'
import { Patient, HealthTimelineEvent, BloodReport, MedicineEfficacyAnalysis, OutbreakAlert, PharmaQuery } from '@/types'

export const createPatient = async (patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'patients'), {
      ...patientData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return { success: true, id: docRef.id }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getPatient = async (patientId: string): Promise<{ success: boolean; patient?: Patient; error?: string }> => {
  try {
    const docRef = doc(db, 'patients', patientId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      const patient = docSnap.data() as Patient
      return { success: true, patient }
    } else {
      return { success: false, error: 'Patient not found' }
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const updatePatient = async (patientId: string, updates: Partial<Patient>) => {
  try {
    const docRef = doc(db, 'patients', patientId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const updateGeneticProfile = async (patientId: string, geneticProfile: Omit<Patient['geneticProfile'], 'createdAt'>) => {
  try {
    const docRef = doc(db, 'patients', patientId)
    await updateDoc(docRef, {
      geneticProfile,
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const addHealthTimelineEvent = async (patientId: string, eventData: Omit<HealthTimelineEvent, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'patients', patientId, 'health_timeline'), {
      ...eventData,
      date: Timestamp.fromDate(eventData.date)
    })
    return { success: true, id: docRef.id }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getHealthTimeline = async (patientId: string, limitCount?: number): Promise<{ success: boolean; events?: HealthTimelineEvent[]; error?: string }> => {
  try {
    let q = query(
      collection(db, 'patients', patientId, 'health_timeline'),
      orderBy('date', 'desc')
    )
    
    if (limitCount) {
      q = query(q, limit(limitCount))
    }
    
    const querySnapshot = await getDocs(q)
    const events = querySnapshot.docs.map(doc => {
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
        date: data.date.toDate()
      } as HealthTimelineEvent
    })
    
    return { success: true, events }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const addBloodReport = async (patientId: string, reportData: Omit<BloodReport, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'patients', patientId, 'blood_reports'), {
      ...reportData,
      date: Timestamp.fromDate(reportData.date)
    })
    return { success: true, id: docRef.id }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getBloodReports = async (patientId: string): Promise<{ success: boolean; reports?: BloodReport[]; error?: string }> => {
  try {
    const q = query(
      collection(db, 'patients', patientId, 'blood_reports'),
      orderBy('date', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    const reports = querySnapshot.docs.map(doc => {
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
        date: data.date.toDate()
      } as BloodReport
    })
    
    return { success: true, reports }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getMedicineEfficacyAnalysis = async (disease: string, medicine?: string): Promise<{ success: boolean; analyses?: MedicineEfficacyAnalysis[]; error?: string }> => {
  try {
    let q = query(collection(db, 'medicine_efficacy_analysis'), where('disease', '==', disease))
    
    if (medicine) {
      q = query(q, where('medicine', '==', medicine))
    }
    
    const querySnapshot = await getDocs(q)
    const analyses = querySnapshot.docs.map(doc => {
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
        generatedAt: data.generatedAt.toDate()
      } as unknown as MedicineEfficacyAnalysis
    })
    
    return { success: true, analyses }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getActiveOutbreakAlerts = async (): Promise<{ success: boolean; alerts?: OutbreakAlert[]; error?: string }> => {
  try {
    const q = query(
      collection(db, 'outbreak_alerts'),
      where('status', '==', 'active'),
      orderBy('severity', 'desc'),
      orderBy('detectedDate', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    const alerts = querySnapshot.docs.map(doc => {
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
        detectedDate: data.detectedDate.toDate()
      } as OutbreakAlert
    })
    
    return { success: true, alerts }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const createPharmaQuery = async (queryData: Omit<PharmaQuery, 'id' | 'createdAt' | 'accessedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'pharma_queries'), {
      ...queryData,
      createdAt: serverTimestamp(),
      accessedAt: serverTimestamp()
    })
    return { success: true, id: docRef.id }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getPharmaQueries = async (companyId: string): Promise<{ success: boolean; queries?: PharmaQuery[]; error?: string }> => {
  try {
    const q = query(
      collection(db, 'pharma_queries'),
      where('companyId', '==', companyId),
      orderBy('createdAt', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    const queries = querySnapshot.docs.map(doc => {
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt.toDate(),
        accessedAt: data.accessedAt.toDate()
      } as PharmaQuery
    })
    
    return { success: true, queries }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
