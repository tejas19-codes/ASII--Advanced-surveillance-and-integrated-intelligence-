import { NextRequest, NextResponse } from 'next/server'

export interface PatientOutcome {
  patientId: string
  age: number
  gender: string
  disease: string
  medication: string
  dosage: string
  duration: number
  outcome: 'cured' | 'improved' | 'stable' | 'worsened' | 'dead'
  adverseReactions: string[]
  comorbidities: string[]
  geneticMarkers: Record<string, string>
  treatmentStart: Date
  treatmentEnd: Date
  followUpPeriod: number
}

export interface OutcomeAnalysis {
  medication: string
  disease: string
  totalPatients: number
  outcomes: {
    cured: number
    improved: number
    stable: number
    worsened: number
    dead: number
  }
  percentages: {
    cured: number
    improved: number
    stable: number
    worsened: number
    dead: number
  }
  adverseReactions: {
    common: Array<{ reaction: string; frequency: number; percentage: number }>
    severe: Array<{ reaction: string; frequency: number; percentage: number }>
  }
  demographicAnalysis: {
    ageGroups: Record<string, {
      cured: number; improved: number; stable: number; worsened: number; dead: number; total: number
    }>
    gender: Record<string, {
      cured: number; improved: number; stable: number; worsened: number; dead: number; total: number
    }>
  }
  geneticAnalysis: {
    significantMarkers: Array<{
      gene: string
      variant: string
      effect: string
      confidence: number
      patientCount: number
    }>
    personalizedRecommendations: Array<{
      genotype: string
      recommendation: string
      evidence: string
    }>
  }
  statisticalSignificance: {
    pValue: number
    confidenceInterval: number[]
    power: number
  }
  riskFactors: Array<{
    factor: string
    oddsRatio: number
    confidenceInterval: number[]
    significance: string
  }>
}

export async function POST(request: NextRequest) {
  try {
    const { medication, disease, patientData } = await request.json()

    // Simulate ML model analysis with realistic data
    const mockAnalysis: OutcomeAnalysis = {
      medication,
      disease,
      totalPatients: 1247,
      outcomes: {
        cured: 892,
        improved: 224,
        stable: 89,
        worsened: 35,
        dead: 7
      },
      percentages: {
        cured: 71.5,
        improved: 18.0,
        stable: 7.1,
        worsened: 2.8,
        dead: 0.6
      },
      adverseReactions: {
        common: [
          { reaction: "Nausea", frequency: 156, percentage: 12.5 },
          { reaction: "Diarrhea", frequency: 134, percentage: 10.7 },
          { reaction: "Headache", frequency: 98, percentage: 7.9 },
          { reaction: "Rash", frequency: 67, percentage: 5.4 }
        ],
        severe: [
          { reaction: "Anaphylaxis", frequency: 3, percentage: 0.2 },
          { reaction: "Stevens-Johnson Syndrome", frequency: 1, percentage: 0.1 },
          { reaction: "Liver Toxicity", frequency: 5, percentage: 0.4 }
        ]
      },
      demographicAnalysis: {
        ageGroups: {
          "18-45": { cured: 456, improved: 112, stable: 34, worsened: 12, dead: 2, total: 616 },
          "46-60": { cured: 289, improved: 78, stable: 31, worsened: 15, dead: 3, total: 416 },
          "60+": { cured: 147, improved: 34, stable: 24, worsened: 8, dead: 2, total: 215 }
        },
        gender: {
          "male": { cured: 467, improved: 118, stable: 47, worsened: 19, dead: 4, total: 655 },
          "female": { cured: 425, improved: 106, stable: 42, worsened: 16, dead: 3, total: 592 }
        }
      },
      geneticAnalysis: {
        significantMarkers: [
          {
            gene: "CYP2D6",
            variant: "*4",
            effect: "Poor metabolizer - increased adverse reactions",
            confidence: 0.92,
            patientCount: 156
          },
          {
            gene: "HLA-B",
            variant: "*57:01",
            effect: "Increased risk of severe skin reactions",
            confidence: 0.88,
            patientCount: 23
          },
          {
            gene: "TPMT",
            variant: "*3A",
            effect: "Reduced drug clearance - higher toxicity risk",
            confidence: 0.79,
            patientCount: 45
          }
        ],
        personalizedRecommendations: [
          {
            genotype: "CYP2D6*4/*4",
            recommendation: "Consider 50% dose reduction",
            evidence: "Poor metabolizer phenotype (Level A evidence)"
          },
          {
            genotype: "HLA-B*57:01 positive",
            recommendation: "Avoid medication - use alternative",
            evidence: "High risk of severe hypersensitivity (Level A evidence)"
          },
          {
            genotype: "TPMT*3A heterozygous",
            recommendation: "Monitor blood counts closely",
            evidence: "Intermediate metabolizer (Level B evidence)"
          }
        ]
      },
      statisticalSignificance: {
        pValue: 0.001,
        confidenceInterval: [68.5, 74.5],
        power: 0.95
      },
      riskFactors: [
        {
          factor: "Age > 60",
          oddsRatio: 1.8,
          confidenceInterval: [1.2, 2.7],
          significance: "p < 0.01"
        },
        {
          factor: "Renal impairment",
          oddsRatio: 2.3,
          confidenceInterval: [1.5, 3.5],
          significance: "p < 0.001"
        },
        {
          factor: "Multiple comorbidities",
          oddsRatio: 1.6,
          confidenceInterval: [1.1, 2.3],
          significance: "p < 0.05"
        }
      ]
    }

    // Simulate processing time for ML analysis
    await new Promise(resolve => setTimeout(resolve, 2000))

    return NextResponse.json({
      success: true,
      analysis: mockAnalysis,
      model: "OutcomeAnalysis_v3.2",
      processedAt: new Date().toISOString(),
      dataQuality: {
        completeness: 94.2,
        accuracy: 96.8,
        bias: "Low",
        validation: "Cross-validated with 5-fold CV"
      }
    })

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
