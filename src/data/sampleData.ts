import { Patient, HealthTimelineEvent, BloodReport, OutbreakAlert, MedicineEfficacyAnalysis, PharmaQuery } from '@/types'

export const samplePatients: Patient[] = [
  {
    id: 'patient_001',
    ayushmanIdHash: 'hash_ayushman_001',
    aadhaarHash: 'hash_aadhaar_001',
    phoneHash: 'hash_phone_001',
    age: 45,
    gender: 'male',
    bloodType: 'O+',
    geneticProfile: {
      genes: {
        'CYP3A4': { gene: 'CYP3A4', mutation: '*1B', effect: 'Normal metabolism', medicines: ['Amoxicillin', 'Levofloxacin'] },
        'TPMT': { gene: 'TPMT', mutation: '*3A', effect: 'Reduced activity', medicines: ['Azathioprine'] }
      },
      riskScores: {
        'cardiovascular': 0.3,
        'diabetes': 0.2,
        'respiratory': 0.4
      },
      predispositions: ['Hypertension', 'Type 2 Diabetes']
    },
    dnaData: {
      profileId: 'dna_001',
      uploadDate: new Date('2024-01-10'),
      markers: ['CYP3A4*1B', 'TPMT*3A', 'VKORC1A'],
      analysisComplete: true
    },
    healthTimeline: [],
    bloodReports: [],
    consent: {
      shareWithGovernment: true,
      shareWithPharma: true,
      useForResearch: true,
      lastUpdated: new Date('2024-01-15')
    },
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'patient_002',
    ayushmanIdHash: 'hash_ayushman_002',
    aadhaarHash: 'hash_aadhaar_002',
    phoneHash: 'hash_phone_002',
    age: 32,
    gender: 'female',
    bloodType: 'A+',
    geneticProfile: {
      genes: {
        'CYP2D6': { gene: 'CYP2D6', mutation: '*4', effect: 'Poor metabolizer', medicines: ['Codeine', 'Tramadol'] },
        'G6PD': { gene: 'G6PD', mutation: 'Mediterranean', effect: 'Deficient', medicines: ['Primaquine'] }
      },
      riskScores: {
        'autoimmune': 0.6,
        'cardiovascular': 0.1,
        'cancer': 0.3
      },
      predispositions: ['Rheumatoid Arthritis', 'Lupus']
    },
    dnaData: {
      profileId: 'dna_002',
      uploadDate: new Date('2024-01-12'),
      markers: ['CYP2D6*4', 'G6PD Mediterranean', 'HLA-B*57:01'],
      analysisComplete: true
    },
    healthTimeline: [],
    bloodReports: [],
    consent: {
      shareWithGovernment: true,
      shareWithPharma: false,
      useForResearch: true,
      lastUpdated: new Date('2024-01-14')
    },
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-14')
  }
]

export const sampleHealthTimelineEvents: HealthTimelineEvent[] = [
  {
    id: 'event_001',
    date: new Date('2024-01-15'),
    eventType: 'diagnosis',
    disease: 'Community Acquired Pneumonia',
    diagnosis: 'Confirmed CAP based on chest X-ray and clinical symptoms',
    medicines: [
      { name: 'Amoxicillin', dosage: '500mg', frequency: '3 times daily', startDate: new Date('2024-01-15'), endDate: new Date('2024-01-22') }
    ],
    vitals: {
      temperature: 38.5,
      bloodPressure: { systolic: 120, diastolic: 80 },
      heartRate: 95,
      oxygenSaturation: 94
    },
    outcome: { status: 'improving', recoveryTime: 7 },
    sideEffects: ['Mild nausea'],
    notes: 'Patient responding well to treatment'
  },
  {
    id: 'event_002',
    date: new Date('2024-01-14'),
    eventType: 'checkup',
    disease: 'Routine Checkup',
    medicines: [],
    vitals: {
      temperature: 36.8,
      bloodPressure: { systolic: 118, diastolic: 78 },
      heartRate: 72,
      oxygenSaturation: 98
    },
    notes: 'Routine health checkup - all vitals normal'
  }
]

export const sampleBloodReports: BloodReport[] = [
  {
    id: 'report_001',
    date: new Date('2024-01-14'),
    hemoglobin: 14.5,
    wbc: 12000,
    rbc: 4.8,
    platelets: 250000,
    glucose: 95,
    cholesterol: 180,
    normalRanges: {
      hemoglobin: { min: 13.5, max: 17.5 },
      wbc: { min: 4000, max: 11000 },
      rbc: { min: 4.5, max: 5.9 },
      platelets: { min: 150000, max: 450000 },
      glucose: { min: 70, max: 100 },
      cholesterol: { min: 0, max: 200 }
    },
    abnormalities: ['Elevated WBC count']
  },
  {
    id: 'report_002',
    date: new Date('2023-12-20'),
    hemoglobin: 13.8,
    wbc: 7500,
    rbc: 4.6,
    platelets: 280000,
    glucose: 88,
    cholesterol: 165,
    normalRanges: {
      hemoglobin: { min: 13.5, max: 17.5 },
      wbc: { min: 4000, max: 11000 },
      rbc: { min: 4.5, max: 5.9 },
      platelets: { min: 150000, max: 450000 },
      glucose: { min: 70, max: 100 },
      cholesterol: { min: 0, max: 200 }
    },
    abnormalities: []
  }
]

export const sampleOutbreakAlerts: OutbreakAlert[] = [
  {
    id: 'alert_001',
    disease: 'Dengue',
    detectedDate: new Date('2024-01-15'),
    severity: 'high',
    affectedPincodes: ['400001', '400002', '400003', '400004', '400005'],
    caseCountCurrent: 156,
    caseCountBaseline: 45,
    anomalyScore: 4.2,
    forecast7Days: 245,
    status: 'active',
    recommendedActions: [
      'Increase vector control measures',
      'Deploy medical teams to affected areas',
      'Public awareness campaign',
      'Stockpile platelets and IV fluids'
    ]
  },
  {
    id: 'alert_002',
    disease: 'Malaria',
    detectedDate: new Date('2024-01-14'),
    severity: 'medium',
    affectedPincodes: ['560001', '560002', '560003'],
    caseCountCurrent: 89,
    caseCountBaseline: 62,
    anomalyScore: 2.8,
    forecast7Days: 120,
    status: 'active',
    recommendedActions: [
      'Intensify screening programs',
      'Ensure adequate antimalarial drug supply',
      'Monitor treatment outcomes'
    ]
  },
  {
    id: 'alert_003',
    disease: 'Cholera',
    detectedDate: new Date('2024-01-13'),
    severity: 'critical',
    affectedPincodes: ['700001', '700002', '700003', '700004', '700005', '700006'],
    caseCountCurrent: 234,
    caseCountBaseline: 78,
    anomalyScore: 5.8,
    forecast7Days: 380,
    status: 'active',
    recommendedActions: [
      'Emergency water sanitation measures',
      'Deploy rapid response medical teams',
      'Establish temporary treatment centers',
      'Public health emergency declaration'
    ]
  }
]

export const sampleMedicineEfficacyAnalysis: MedicineEfficacyAnalysis[] = [
  {
    disease: 'Community Acquired Pneumonia',
    medicine: 'Amoxicillin',
    cohortStats: {
      totalPatients: 1247,
      successRate: 89.3,
      sideEffectRate: 12.4,
      avgRecoveryTime: 7.2,
      mortalityRate: 1.8
    },
    demographicBreakdown: {
      ageGroups: {
        '18-45': 92.1,
        '46-60': 87.5,
        '60+': 82.3
      },
      gender: {
        'male': 88.7,
        'female': 90.1
      },
      regions: {
        'Maharashtra': 91.2,
        'Karnataka': 87.8,
        'Tamil Nadu': 89.5
      }
    },
    vsOtherMedicines: [
      { medicine: 'Levofloxacin', successRate: 87.1, sideEffectRate: 15.2, avgRecoveryTime: 6.8, costEffectiveness: 7.2 },
      { medicine: 'Azithromycin', successRate: 78.4, sideEffectRate: 8.7, avgRecoveryTime: 8.1, costEffectiveness: 6.8 },
      { medicine: 'Ceftriaxone', successRate: 91.5, sideEffectRate: 18.9, avgRecoveryTime: 6.2, costEffectiveness: 5.4 }
    ],
    geneticFactors: [
      { gene: 'CYP3A4', mutation: '*1B', effectOnEfficacy: 0.05, recommendation: 'Standard dosage appropriate' },
      { gene: 'TPMT', mutation: '*3A', effectOnEfficacy: -0.02, recommendation: 'Monitor for reduced efficacy' }
    ],
    generatedAt: new Date('2024-01-15')
  },
  {
    disease: 'Dengue',
    medicine: 'Supportive Care',
    cohortStats: {
      totalPatients: 892,
      successRate: 96.2,
      sideEffectRate: 3.1,
      avgRecoveryTime: 10.5,
      mortalityRate: 0.8
    },
    demographicBreakdown: {
      ageGroups: {
        '18-45': 97.8,
        '46-60': 95.2,
        '60+': 92.1
      },
      gender: {
        'male': 95.8,
        'female': 96.7
      },
      regions: {
        'Maharashtra': 94.5,
        'Karnataka': 97.2,
        'Tamil Nadu': 96.8
      }
    },
    vsOtherMedicines: [
      { medicine: 'IV Fluids Only', successRate: 89.3, sideEffectRate: 2.1, avgRecoveryTime: 12.3, costEffectiveness: 8.1 },
      { medicine: 'Platelet Transfusion', successRate: 94.7, sideEffectRate: 12.3, avgRecoveryTime: 9.8, costEffectiveness: 4.2 }
    ],
    geneticFactors: [
      { gene: 'HLA-B', mutation: '*57:01', effectOnEfficacy: -0.08, recommendation: 'Increased monitoring required' }
    ],
    generatedAt: new Date('2024-01-14')
  }
]

export const samplePharmaQueries: PharmaQuery[] = [
  {
    id: 'query_001',
    companyId: 'pharma_001',
    createdAt: new Date('2024-01-15'),
    disease: 'Community Acquired Pneumonia',
    medicines: ['Amoxicillin', 'Levofloxacin'],
    demographics: {
      ageMin: 30,
      ageMax: 50,
      gender: 'male',
      regions: ['Maharashtra', 'Karnataka']
    },
    includeGeneticFactors: true,
    cohortSize: 1247,
    resultsSummary: sampleMedicineEfficacyAnalysis.filter(a => a.disease === 'Community Acquired Pneumonia'),
    accessedAt: new Date('2024-01-15')
  },
  {
    id: 'query_002',
    companyId: 'pharma_002',
    createdAt: new Date('2024-01-14'),
    disease: 'Dengue',
    medicines: ['Supportive Care'],
    demographics: {
      ageMin: 18,
      ageMax: 60,
      regions: ['Tamil Nadu', 'Kerala']
    },
    includeGeneticFactors: false,
    cohortSize: 892,
    resultsSummary: sampleMedicineEfficacyAnalysis.filter(a => a.disease === 'Dengue'),
    accessedAt: new Date('2024-01-14')
  }
]
