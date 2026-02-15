"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function DNAUpload({ patientId }: { patientId: string | undefined }) {
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState<number>(0)
  const [status, setStatus] = useState<string | null>(null)

  const upload = () => {
    if (!file) return setStatus('Please select a file')
    if (!patientId) return setStatus('Not authenticated')

    const xhr = new XMLHttpRequest()
    xhr.open('POST', `/api/patients/${patientId}/dna-upload`)

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress(Math.round((e.loaded / e.total) * 100))
      }
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const resp = JSON.parse(xhr.responseText)
          if (resp.success) {
            setStatus(`Upload complete — markers: ${resp.markersCount}`)
          } else {
            setStatus(`Error: ${resp.error || 'unknown'}`)
          }
        } catch (e) {
          setStatus('Upload complete')
        }
      } else {
        setStatus(`Upload failed: ${xhr.status}`)
      }
      setProgress(100)
    }

    xhr.onerror = () => setStatus('Network error during upload')

    const form = new FormData()
    form.append('file', file)
    setStatus('Uploading...')
    xhr.send(form)
  }

  return (
    <div className="space-y-3 text-left">
      <label className="block text-sm font-medium text-gray-700">Upload DNA (VCF or 23andMe)</label>
      <div className="flex items-center space-x-2">
        <input
          type="file"
          accept=".vcf,text/*,application/octet-stream"
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          className="text-sm"
        />
        <Button onClick={upload} disabled={!file || !patientId}>Upload</Button>
      </div>
      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progress}%` }} />
        </div>
      )}
      {status && <p className="text-sm text-gray-600">{status}</p>}
    </div>
  )
}
