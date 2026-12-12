import { createHash } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { ORBI_SYSTEM_PROMPT } from '@/lib/orbi/prompt'

// Orbi chat endpoint. Streams a Gemini reply back as plain text.
// Nothing is stored: the conversation lives only in the visitor's browser tab.
// Env: GEMINI_API_KEY (required), GEMINI_MODEL (optional, default below).

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
const MAX_TURNS = 12 // most recent messages sent to the model
const MAX_CHARS = 1000 // per visitor message
const HEADERS_TIMEOUT_MS = 12000 // per attempt, until Gemini starts answering
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 30 // messages per visitor per window (per server instance)

type Turn = { role: 'user' | 'model'; text: string }

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

// Best-effort, in-memory rate limit. Each serverless instance keeps its own counts; it stops casual abuse,
// and Gemini's own quota is the hard ceiling.
const hits = new Map<string, number[]>()
function limited(req: NextRequest): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'
  const key = createHash('sha256').update(ip).digest('hex')
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > RATE_MAX
}

function parseTurns(body: unknown): Turn[] | string {
  const raw = (body as { messages?: unknown })?.messages
  if (!Array.isArray(raw) || !raw.length) return 'No message'
  const turns: Turn[] = []
  for (const m of raw.slice(-MAX_TURNS)) {
    const role = (m as Turn)?.role
    const text = typeof (m as Turn)?.text === 'string' ? (m as Turn).text.trim() : ''
    if ((role !== 'user' && role !== 'model') || !text) return 'Invalid message'
    if (role === 'user' && text.length > MAX_CHARS) return `Please keep messages under ${MAX_CHARS} characters`
    turns.push({ role, text: text.slice(0, 4000) })
  }
  while (turns.length && turns[0].role !== 'user') turns.shift()
  if (!turns.length || turns[turns.length - 1].role !== 'user') return 'Invalid message'
  return turns
}

export async function POST(req: NextRequest) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return fail('Orbi is not switched on yet.', 503)
  if (limited(req)) return fail('You are sending messages quickly. Please wait a few minutes and try again.', 429)

  const turns = parseTurns(await req.json().catch(() => null))
  if (typeof turns === 'string') return fail(turns, 400)

  const generationConfig: Record<string, unknown> = { temperature: 0.3, maxOutputTokens: 700 }
  // Gemini 2.5 Flash "thinks" by default; Orbi's answers are lookups, so skip it for speed and cost.
  if (MODEL.includes('2.5-flash')) generationConfig.thinkingConfig = { thinkingBudget: 0 }

  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: ORBI_SYSTEM_PROMPT }] },
    contents: turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    generationConfig,
  })

  // Two attempts. Each must start answering within HEADERS_TIMEOUT_MS (a stuck connection is retried
  // instead of leaving the visitor waiting); once it is streaming, the answer is not cut off.
  let upstream: Response | null = null
  for (let attempt = 1; attempt <= 2 && !upstream; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), HEADERS_TIMEOUT_MS)
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:streamGenerateContent?alt=sse`,
        { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body, signal: controller.signal },
      )
      if (res.ok && res.body) upstream = res
      else {
        console.error(`Orbi: Gemini responded ${res.status} (attempt ${attempt})`)
        res.body?.cancel().catch(() => {})
        if (res.status < 500 && res.status !== 429) break // a bad key or request will not fix itself
      }
    } catch (error) {
      console.error(`Orbi: Gemini request failed (attempt ${attempt}):`, error instanceof Error ? error.name : error)
    } finally {
      clearTimeout(timer)
    }
  }
  if (!upstream?.body) return fail('Orbi is busy right now. Please try again in a moment.', 502)

  // Turn Gemini's server-sent events into a plain text stream of the answer.
  const reader = upstream.body.getReader()
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = ''
      let sent = false
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          const events = buffer.split('\n')
          buffer = events.pop() ?? ''
          for (const line of events) {
            if (!line.startsWith('data:')) continue
            const data = JSON.parse(line.slice(5).trim() || '{}')
            const text = (data.candidates?.[0]?.content?.parts ?? [])
              .map((p: { text?: string; thought?: boolean }) => (p.thought ? '' : p.text ?? ''))
              .join('')
            if (text) {
              controller.enqueue(encoder.encode(text))
              sent = true
            }
          }
        }
        if (!sent) controller.enqueue(encoder.encode("Sorry, I couldn't answer that. Please ask the team on the [contact form](/#contact)."))
      } catch (error) {
        console.error('Orbi: stream failed:', error instanceof Error ? error.name : error)
        if (!sent) controller.enqueue(encoder.encode('Sorry, something went wrong. Please try again.'))
      } finally {
        controller.close()
      }
    },
    cancel() {
      reader.cancel().catch(() => {})
    },
  })

  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  })
}
