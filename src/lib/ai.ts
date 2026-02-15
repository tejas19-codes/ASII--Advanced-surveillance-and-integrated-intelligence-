export async function callLLM(content: string, options?: { model?: string; max_tokens?: number }) {
  const key = process.env.OPENAI_API_KEY

  if (!key) {
    throw new Error('OPENAI_API_KEY not set')
  }

  const model = options?.model || process.env.OPENAI_MODEL || 'gpt-4o-mini'

  const payload = {
    model,
    messages: [
      { role: 'system', content: 'You are a precise assistant that returns valid JSON when asked.' },
      { role: 'user', content }
    ],
    temperature: 0.0,
    max_tokens: options?.max_tokens || 800
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify(payload)
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`LLM request failed: ${res.status} ${text}`)
  }

  const json = await res.json()
  const reply = json?.choices?.[0]?.message?.content

  try {
    return JSON.parse(reply)
  } catch (e) {
    return reply
  }
}
