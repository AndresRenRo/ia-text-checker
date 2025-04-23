'use client'

import { useState } from 'react'
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Page() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<null | { probability: number; comment: string }>(null)
  const [loading, setLoading] = useState(false)

  const handleCheck = async () => {
    setLoading(true)
    setResult(null)

    const response = await fetch('/api/checker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })

    const data = await response.json()
    setResult(data)
    setLoading(false)
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-4">Detector de Texto IA</h1>
      <Textarea
        rows={10}
        placeholder="Pega aquí el texto que quieres analizar..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-4">
        <Button onClick={handleCheck} disabled={loading || !text}>
          {loading ? 'Analizando...' : 'Analizar texto'}
        </Button>
      </div>

      {result && (
        <Card className="mt-6">
          <CardContent>
            <p className="text-lg">
              <strong>Probabilidad de IA:</strong> {result.probability}%
            </p>
            <p className="text-sm mt-2">{result.comment}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
