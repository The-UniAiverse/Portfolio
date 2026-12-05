'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

const input =
  'w-full px-4 py-3 rounded-xl bg-[#0A0F1E] border border-blue-900/50 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition'

/**
 * Admin sign-in with a 6-digit code emailed to a work address. The domain check here only gives a
 * quick message; the server refuses codes for any non-admin email.
 */
export default function AdminEmailCode({ domains, next }: { domains: string[]; next: string }) {
  const router = useRouter()
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const allowed = (e: string) => {
    const d = e.trim().toLowerCase().split('@')[1]
    return !domains.length || (!!d && domains.includes(d))
  }
  const hint = domains.length ? domains.map((d) => `@${d}`).join(' or ') : 'your work email'

  const sendCode = async (e?: FormEvent) => {
    e?.preventDefault()
    setError(''); setNotice('')
    if (!allowed(email)) return setError(`Use your ${hint} email address.`)
    setBusy(true)
    const { error: err } = await authClient.emailOtp.sendVerificationOtp({ email: email.trim(), type: 'sign-in' })
    setBusy(false)
    if (err) return setError(err.status === 403 ? `Use your ${hint} email address.` : err.status === 429 ? 'Too many requests. Wait a minute and try again.' : err.message || 'Could not send the code.')
    setStep('code'); setOtp('')
    setNotice(`We sent a 6-digit code to ${email.trim()}. It expires in 5 minutes.`)
  }

  const verify = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { error: err } = await authClient.signIn.emailOtp({ email: email.trim(), otp: otp.trim() })
    setBusy(false)
    if (err) return setError(err.status === 429 ? 'Too many attempts. Wait a minute and try again.' : 'That code is wrong or has expired. Request a new one.')
    router.push(next)
    router.refresh()
  }

  return (
    <div>
      {step === 'email' ? (
        <form onSubmit={sendCode} className="space-y-3" noValidate>
          <label htmlFor="admin-email" className="block text-sm font-medium text-slate-300">Work email</label>
          <input id="admin-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder={domains[0] ? `name@${domains[0]}` : 'name@company.com'} className={input} />
          <button type="submit" disabled={busy || !email}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold transition">
            {busy ? 'Sending…' : 'Email me a sign-in code'}
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="space-y-3" noValidate>
          <label htmlFor="admin-otp" className="block text-sm font-medium text-slate-300">6-digit code</label>
          <input id="admin-otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={6} required autoFocus
            value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="••••••"
            className={`${input} text-center text-2xl tracking-[0.5em] font-mono`} />
          <button type="submit" disabled={busy || otp.length !== 6}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold transition">
            {busy ? 'Checking…' : 'Sign in'}
          </button>
          <div className="flex justify-between text-sm">
            <button type="button" onClick={() => { setStep('email'); setError(''); setNotice('') }} className="text-slate-400 hover:text-white">← Change email</button>
            <button type="button" onClick={() => sendCode()} disabled={busy} className="text-blue-400 hover:text-blue-300 disabled:opacity-50">Resend code</button>
          </div>
        </form>
      )}
      {notice && !error && <p className="mt-3 text-sm text-slate-400" role="status">{notice}</p>}
      {error && <p className="mt-3 text-sm text-red-400" role="alert">{error}</p>}
    </div>
  )
}
