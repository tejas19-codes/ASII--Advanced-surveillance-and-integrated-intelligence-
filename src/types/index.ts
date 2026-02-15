export interface Patient {
  id: string
  ayushmanIdHash: string
  aadhaarHash: string
  phoneHash: string
  age: number
  gender: 'male' | 'female' | 'other'
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-'
  geneticProfile: GeneticProfile
  dnaData: DNAData
  healthTimeline: HealthTimelineEvent[]
  bloodReports: BloodReport[]
  consent: ConsentSettings
  createdAt: Date
  updatedAt: Date
}

export interface GeneticProfile {
  genes: Record<string, GeneMarker>
  riskScores: Record<string, number>
  predispositions: string[]
}

export interface GeneMarker {
  gene: string
  mutation: string
  effect: string
  medicines: string[]
}

export interface DNAData {
  profileId: string
  uploadDate: Date
  markers: string[]
  analysisComplete: boolean
}

export interface HealthTimelineEvent {
  id: string
  date: Date
  eventType: 'diagnosis' | 'treatment' | 'outcome' | 'checkup'
  disease?: string
  diagnosis?: string
  medicines?: Medicine[]
  vitals?: Vitals
  outcome?: TreatmentOutcome
  sideEffects?: string[]
  notes?: string
}

export interface Medicine {
  name: string
  dosage: string
  frequency: string
  startDate: Date
  endDate?: Date
}

export interface Vitals {
  temperature?: number
  bloodPressure?: {
    systolic: number
    diastolic: number
  }
  heartRate?: number
  oxygenSaturation?: number
  weight?: number
  height?: number
}

export interface TreatmentOutcome {
  status: 'recovered' | 'improving' | 'stable' | 'worsening' | 'deceased'
  recoveryTime?: number
  complications?: string[]
}

export interface BloodReport {
  id: string
  date: Date
  hemoglobin: number
  wbc: number
  rbc: number
  platelets: number
  glucose: number
  cholesterol: number
  normalRanges: Record<string, { min: number; max: number }>
  abnormalities: string[]
}

export interface ConsentSettings {
  shareWithGovernment: boolean
  shareWithPharma: boolean
  useForResearch: boolean
  lastUpdated: Date
}

export interface OutbreakAlert {
  id: string
  disease: string
  detectedDate: Date
  severity: 'low' | 'medium' | 'high' | 'critical'
  affectedPincodes: string[]
  caseCountCurrent: number
  caseCountBaseline: number
  anomalyScore: number
  forecast7Days: number
  status: 'active' | 'resolved' | 'monitoring'
  recommendedActions: string[]
}

export interface MedicineEfficacyAnalysis {
  disease: string
  medicine: string
  cohortStats: {
    totalPatients: number
    successRate: number
    sideEffectRate: number
    avgRecoveryTime: number
    mortalityRate: number
  }
  demographicBreakdown: {
    ageGroups: Record<string, number>
    gender: Record<string, number>
    regions: Record<string, number>
  }
  vsOtherMedicines: MedicineComparison[]
  geneticFactors: GeneticFactor[]
  generatedAt: Date
}

export interface MedicineComparison {
  medicine: string
  successRate: number
  sideEffectRate: number
  avgRecoveryTime: number
  costEffectiveness: number
}

export interface GeneticFactor {
  gene: string
  mutation: string
  effectOnEfficacy: number
  recommendation: string
}

export interface PharmaQuery {
  id: string
  companyId: string
  createdAt: Date
  disease: string
  medicines: string[]
  demographics: {
    ageMin?: number
    ageMax?: number
    gender?: string
    regions?: string[]
  }
  includeGeneticFactors: boolean
  cohortSize: number
  resultsSummary: MedicineEfficacyAnalysis[]
  accessedAt: Date
}

export interface User {
  id: string
  email: string
  type: 'patient' | 'government' | 'pharma'
  name: string
  role?: string
  region?: string
  companyId?: string
  permissions: string[]
  createdAt: Date
  lastLogin: Date
}
