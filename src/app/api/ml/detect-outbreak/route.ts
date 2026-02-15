import { NextRequest, NextResponse } from 'next/server'
import { callLLM } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const { disease, region, caseData } = await request.json()

    const mockOutbreakDetection = {
      anomalyScore: 3.2,
      alertTriggered: true,
      severity: 'medium',
      forecast7Days: {
        expectedCases: 245,
        confidenceInterval: [220, 270],
        trend: 'increasing'
      },
      affectedPincodes: region === 'mumbai'
        ? ['400001', '400002', '400003', '400004', '400005']
        : ['560001', '560002', '560003'],
      recommendedActions: [
        'Increase surveillance in affected areas',
        'Deploy rapid response teams',
        'Public health advisory issuance',
        'Stockpile essential medicines'
      ],
      similarOutbreaks: [
        { year: 2023, cases: 189, duration: 14 },
        { year: 2022, cases: 156, duration: 11 },
        { year: 2021, cases: 203, duration: 16 }
      ]
    }

    // Try calling real LLM if API key is configured; otherwise fall back to mock
    let detection = mockOutbreakDetection
    let modelUsed = 'mock'

    try {
      const prompt = `You are an epidemiologist. Given this input: ${JSON.stringify({ disease, region, caseData })}. Respond with JSON containing: anomalyScore (number), alertTriggered (boolean), severity (low|medium|high|critical), forecast7Days: { expectedCases, confidenceInterval:[low,high], trend }, affectedPincodes (array of strings), recommendedActions (array of strings), similarOutbreaks (array of {year,cases,duration}). Return only JSON.`

      const llmResult = await callLLM(prompt, { max_tokens: 500 })
      if (llmResult && typeof llmResult === 'object') {
        detection = llmResult
        modelUsed = process.env.OPENAI_MODEL || 'llm'
      }
    } catch (err) {
      // fallback to mock
    }

    return NextResponse.json({
      success: true,
      detection,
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
