import { NextRequest, NextResponse } from 'next/server'
import { parseVCF, parse23andMe, mapMarkersToGeneticProfile } from '@/lib/dna'
import { updateGeneticProfile } from '@/lib/firestore'

export async function POST(request: NextRequest, { params }: { params: { patientId: string } }) {
  try {
    const { patientId } = params

    // Accept multipart/form-data or raw text upload
    const contentType = request.headers.get('content-type') || ''
    let text = ''

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData()
      const file = form.get('file') as File | null
      if (!file) {
        return NextResponse.json({ success: false, error: 'file is required' }, { status: 400 })
      }
      text = await file.text()
    } else {
      text = await request.text()
    }

    // Detect format
    let markers: string[] = []
    if (text.includes('\t') && text.includes('rs')) {
      markers = parse23andMe(text)
    } else if (text.includes('#') || text.split('\n')[0].startsWith('##fileformat=VCF')) {
      markers = parseVCF(text)
    } else {
      // attempt both
      markers = parseVCF(text)
      if (markers.length === 0) markers = parse23andMe(text)
    }

    if (!markers || markers.length === 0) {
      return NextResponse.json({ success: false, error: 'no genetic markers found' }, { status: 400 })
    }

    const geneticProfile = mapMarkersToGeneticProfile(markers)

    const result = await updateGeneticProfile(patientId, geneticProfile)

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true, markersCount: markers.length })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || String(err) }, { status: 500 })
  }
}
