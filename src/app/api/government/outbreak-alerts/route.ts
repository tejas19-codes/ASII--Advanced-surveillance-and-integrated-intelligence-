import { NextRequest, NextResponse } from 'next/server'
import { getActiveOutbreakAlerts } from '@/lib/firestore'

export async function GET(request: NextRequest) {
  try {
    const result = await getActiveOutbreakAlerts()

    if (result.success) {
      return NextResponse.json(result.alerts)
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
