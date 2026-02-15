import { NextRequest, NextResponse } from 'next/server'
import { signUpUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, password, userData } = await request.json()

    if (!email || !password || !userData) {
      return NextResponse.json(
        { success: false, error: 'Email, password, and user data are required' },
        { status: 400 }
      )
    }

    const result = await signUpUser(email, password, userData)

    if (result.success) {
      return NextResponse.json(result)
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
