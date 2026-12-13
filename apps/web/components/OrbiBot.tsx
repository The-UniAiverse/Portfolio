'use client'

import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MessageCircle, Send, X } from 'lucide-react'

// Orbi, the site assistant. Talks to /api/orbi (Gemini, answers only from the website's own data).
// The conversation lives in this component only: nothing is saved on the server or in the browser.

type Role = 'user' | 'model'
interface Message {
  id: string
  role: Role
  text: string
}

const GREETING: Message = {
  id: 'hello',
  role: 'model',
  text: "Hi, I'm Orbi! Ask me about our AI services, Offline AI, Academy courses or demos. You can ask in English, Hindi or Hinglish.",
}

const STARTERS = ['Which course suits me?', 'What is Offline AI?', 'Can you build an AI product for us?', 'How do I contact you?']

const MAX_CHARS = 1000
const HIDDEN_ON = ['/admin', '/login']

// Links Orbi may render. Anything else shows as plain text.
const SAFE_HOSTS = ['uniaiverse.ai', 'www.youtube.com', 'youtube.com', 'www.google.com', 'maps.app.goo.gl', 'instagram.com', 'www.instagram.com', 'www.facebook.com', 'x.com', 'www.reddit.com']
function safeHref(href: string): string | null {
  if (href.startsWith('/') && !href.startsWith('//')) return href
  if (/^(tel|mailto):/.test(href)) return href
  try {
    const url = new URL(href)
    if (url.protocol === 'https:' && SAFE_HOSTS.includes(url.hostname)) {
      return url.hostname === 'uniaiverse.ai' ? `${url.pathname}${url.search}${url.hash}` : url.href
    }
  } catch {}
  return null
}

/** Minimal, safe markdown: **bold**, [links](...), bare URLs, and - / 1. lists. No HTML. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]+)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = `${key}-${m.index}`
    if (m[1]) out.push(<strong key={k} className="font-semibold text-white">{m[1]}</strong>)
    else {
      const label = m[2] ?? m[4]
      const href = safeHref(m[3] ?? m[4])
      if (!href) out.push(label)
      else if (href.startsWith('/'))
        out.push(<Link key={k} href={href} className="text-amber-300 underline underline-offset-2 hover:text-amber-200">{label}</Link>)
      else
        out.push(
          <a key={k} href={href} target={/^(tel|mailto):/.test(href) ? undefined : '_blank'} rel="noopener noreferrer" className="text-amber-300 underline underline-offset-2 hover:text-amber-200 break-words">
            {label}
          </a>,
        )
    }
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function Rich({ text }: { text: string }) {
  const blocks: ReactNode[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  const flush = (i: number) => {
    if (!list) return
    const Tag = list.ordered ? 'ol' : 'ul'
    blocks.push(
      <Tag key={`l${i}`} className={`${list.ordered ? 'list-decimal' : 'list-disc'} space-y-1 pl-5`}>
        {list.items.map((item, j) => <li key={j}>{inline(item, `l${i}-${j}`)}</li>)}
      </Tag>,
    )
    list = null
  }
  text.split('\n').forEach((raw, i) => {
    const line = raw.trim()
    const bullet = line.match(/^[-*•]\s+(.*)$/)
    const numbered = line.match(/^\d+[.)]\s+(.*)$/)
    if (bullet || numbered) {
      const ordered = Boolean(numbered)
      if (list && list.ordered !== ordered) flush(i)
      list ??= { ordered, items: [] }
      list.items.push((bullet ?? numbered)![1])
      return
    }
    flush(i)
    if (line) blocks.push(<p key={`p${i}`}>{inline(line.replace(/^#+\s*/, ''), `p${i}`)}</p>)
  })
  flush(-1)
  return <div className="space-y-2">{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</div>
}

export default function OrbiBot() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const nextId = useRef(0)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isOpen])
  useEffect(() => {
    if (!isOpen) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])
  useEffect(() => () => abortRef.current?.abort(), [])

  if (HIDDEN_ON.some((p) => pathname?.startsWith(p))) return null

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, MAX_CHARS)
    if (!text || busy) return
    const user: Message = { id: `u${++nextId.current}`, role: 'user', text }
    const reply: Message = { id: `m${++nextId.current}`, role: 'model', text: '' }
    const history = [...messages.filter((m) => m.id !== GREETING.id && m.text), user]
    setMessages((prev) => [...prev, user, reply])
    setInput('')
    setBusy(true)

    const update = (fn: (t: string) => string) =>
      setMessages((prev) => prev.map((m) => (m.id === reply.id ? { ...m, text: fn(m.text) } : m)))

    const controller = new AbortController()
    abortRef.current = controller
    try {
      const res = await fetch('/api/orbi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.map(({ role, text }) => ({ role, text })) }),
        signal: controller.signal,
      })
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null)
        update(() => data?.error ?? 'Sorry, something went wrong. Please try again.')
        return
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        update((t) => t + chunk)
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError')
        update((t) => t || 'Sorry, I could not connect. Please check your internet and try again.')
    } finally {
      setBusy(false)
      abortRef.current = null
    }
  }

  const onlyGreeting = messages.length === 1

  return (
    <div className="orbibot fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Chat with Orbi"
          className="fixed inset-0 flex flex-col overflow-hidden bg-[#0b1020] text-white sm:absolute sm:inset-auto sm:bottom-20 sm:right-0 sm:h-[34rem] sm:max-h-[calc(100vh-8rem)] sm:w-[24rem] sm:rounded-2xl sm:border sm:border-white/10 sm:shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-deck px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-900">O</div>
              <div>
                <p className="font-semibold leading-tight">Orbi</p>
                <p className="text-xs text-white/55">uniAiverse assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="rounded p-1.5 transition hover:bg-white/10" aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user' ? 'rounded-br-md bg-amber-300 text-slate-900' : 'rounded-bl-md bg-white/10 text-white/85'
                  }`}
                >
                  {m.role === 'user' ? (
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                  ) : m.text ? (
                    <Rich text={m.text} />
                  ) : (
                    <span className="flex gap-1 py-1" aria-label="Orbi is typing">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-white/40" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-white/40 [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-white/40 [animation-delay:240ms]" />
                    </span>
                  )}
                </div>
              </div>
            ))}
            {onlyGreeting && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-amber-300/40 px-3 py-1.5 text-xs text-amber-200 transition hover:bg-amber-300/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="border-t border-white/10 p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    send(input)
                  }
                }}
                placeholder="Ask about courses, services, demos…"
                aria-label="Message Orbi"
                className="max-h-28 min-h-[2.5rem] flex-1 resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-amber-300/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                className="rounded-lg bg-amber-300 p-2.5 text-slate-900 transition hover:bg-amber-200 disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-white/40">Orbi is an AI and can make mistakes. Chats are not saved.</p>
          </form>
        </div>
      )}

      {/* Launcher */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={`${isOpen ? 'hidden sm:flex' : 'flex'} h-14 w-14 items-center justify-center rounded-full bg-amber-300 text-slate-900 shadow-lg ring-1 ring-amber-200/40 transition hover:scale-105 hover:bg-amber-200 hover:shadow-xl`}
        aria-label={isOpen ? 'Close Orbi chat' : 'Open Orbi chat'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={26} />}
      </button>
    </div>
  )
}
