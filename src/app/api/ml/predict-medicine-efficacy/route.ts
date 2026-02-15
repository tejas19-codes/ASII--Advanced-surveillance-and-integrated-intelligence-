import { NextRequest, NextResponse } from 'next/server'
import { callLLM } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const { disease, medicine, patientProfile } = await request.json()

    const mockPrediction = {
      successProbability: 0.89,
      sideEffectProbability: 0.12,
      confidenceInterval: [0.85, 0.93],
      expectedRecoveryTime: 7.2,
      adverseReactionRisk: 0.05,
      recommendations: [
        'High efficacy for this demographic',
        'Monitor for mild gastrointestinal side effects',
        'Consider dosage adjustment for elderly patients'
      ]
    }

    let prediction: any = mockPrediction
    let modelUsed = 'mock'

    try {
      const prompt = `You are a clinical data scientist. Given disease: ${disease}, medicine: ${medicine}, patientProfile: ${JSON.stringify(
        patientProfile
      )}. Provide a JSON object with: successProbability (0-1), sideEffectProbability (0-1), confidenceInterval [low,high], expectedRecoveryTime (days), adverseReactionRisk (0-1), recommendations (array of strings). Return only JSON.`

      const llmResult = await callLLM(prompt, { max_tokens: 400 })
      if (llmResult && typeof llmResult === 'object') {
        prediction = llmResult
        modelUsed = process.env.OPENAI_MODEL || 'llm'
      }
    } catch (err) {
      // fall back to mock prediction
    }

    return NextResponse.json({
      success: true,
      prediction,
      model: modelUsed,
      processedAt: new Date().toISOString()
    })

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
