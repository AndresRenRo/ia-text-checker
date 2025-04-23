import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { text } = await req.json()

  // Simulación sencilla de detección IA
  const isAI = text.includes("GPT") || text.length > 200
  const probability = isAI ? 88 : 12
  const comment = isAI
    ? "Este texto muestra patrones comunes de generación por IA."
    : "Este texto parece haber sido escrito por un humano."

  return NextResponse.json({ probability, comment })
}
