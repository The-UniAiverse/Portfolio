// Outgoing email through Resend (https://resend.com). Settings: RESEND_API_KEY, MAIL_FROM.
// The sending domain in MAIL_FROM must be verified in the Resend dashboard.
import { Resend } from 'resend'

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM)

let client: Resend | null = null

export interface Mail {
  to: string | string[]
  cc?: string[]
  replyTo?: string
  subject: string
  text: string
  html: string
  /** Same key = same email: Resend drops repeats for 24 hours, so a retry never double-sends. */
  idempotencyKey?: string
}

/** Comma-separated env var to a list of addresses. */
export const addressList = (v: string | undefined) => (v || '').split(',').map((e) => e.trim()).filter(Boolean)

export async function sendMail({ to, cc, replyTo, subject, text, html, idempotencyKey }: Mail): Promise<string | undefined> {
  if (!mailConfigured()) throw new Error('Email is not configured (RESEND_API_KEY / MAIL_FROM)')
  client ??= new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await client.emails.send(
    {
      from: process.env.MAIL_FROM!,
      to,
      cc: cc?.length ? cc : undefined,
      replyTo,
      subject: subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
      text,
      html,
    },
    idempotencyKey ? { idempotencyKey } : undefined,
  )
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`)
  return data?.id
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
/** Escape visitor-supplied text before it goes into an HTML email. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c])
