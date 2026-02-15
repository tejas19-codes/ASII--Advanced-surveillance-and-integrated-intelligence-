import { NextRequest, NextResponse } from 'next/server'
import { signOutUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const result = await signOutUser()

    if (result.success) {
      return NextResponse.json(result)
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
