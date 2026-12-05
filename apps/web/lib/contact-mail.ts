// Emails sent when someone submits the website contact form (after it is saved to MongoDB):
//  1. a notification to the team, routed by topic, with Reply-To set to the visitor;
//  2. a short confirmation to the visitor.
// Routing settings: CONTACT_TO_DEFAULT, CONTACT_TO_TRAINING, CONTACT_CC, CONTACT_AUTOREPLY (see .env.example).
import type { ObjectId } from 'mongodb'
import { addressList, esc, mailConfigured, sendMail } from './mailer'
import { contactMessages, type ContactMessage } from './contacts'

const TRAINING = /training|workshop|course|mentorship|academy|cohort/i

type Lead = Pick<ContactMessage, 'name' | 'email' | 'phone' | 'company' | 'service' | 'message'>

/** Team inbox for a submission: training topics go to the training alias, everything else to the default. */
export function contactRecipients(service: string) {
  const fallback = addressList(process.env.CONTACT_TO_DEFAULT)
  const training = addressList(process.env.CONTACT_TO_TRAINING)
  const to = TRAINING.test(service) && training.length ? training : fallback
  const cc = addressList(process.env.CONTACT_CC).filter((a) => !to.includes(a))
  return { to, cc }
}

const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || '').replace(/\/$/, '')

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f6fb;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0">
<tr><td style="background:#060914;padding:18px 24px;color:#ffffff;font-size:18px;font-weight:700">uni<span style="color:#a78bfa">Ai</span>verse</td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px">${title}</h1>${body}</td></tr>
</table></td></tr></table></body></html>`
}

function teamEmail(lead: Lead, id: string) {
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Company', lead.company],
    ['Topic', lead.service || 'Not specified'],
  ]
  const table = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#64748b;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
    .join('')
  const admin = siteUrl() ? `${siteUrl()}/admin/contacts` : ''
  const html = layout(
    `New enquiry from ${esc(lead.name)}`,
    `<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;margin-bottom:16px">${table}</table>
<div style="background:#f8fafc;border-left:4px solid #2563eb;padding:12px 16px;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(lead.message)}</div>
<p style="font-size:13px;color:#64748b;margin:20px 0 0">Reply to this email to answer ${esc(lead.name)} directly.${
      admin ? ` Manage it in the <a href="${admin}" style="color:#2563eb">admin panel</a>.` : ''
    }<br>Reference: ${id}</p>`,
  )
  const text = [
    `New enquiry from ${lead.name}`,
    '',
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    '',
    lead.message,
    '',
    `Reply to this email to answer ${lead.name} directly.`,
    admin ? `Admin panel: ${admin}` : '',
    `Reference: ${id}`,
  ].join('\n')
  return { subject: `New enquiry: ${lead.service || 'General'} from ${lead.name}`, html, text }
}

function confirmationEmail(lead: Lead) {
  const first = lead.name.split(/\s+/)[0]
  const html = layout(
    `Thanks, ${esc(first)}. We've got your message.`,
    `<p style="font-size:15px;line-height:1.6">Someone from our team will get back to you within one business day${
      lead.service ? ` about <strong>${esc(lead.service)}</strong>` : ''
    }. If anything is urgent, just reply to this email.</p>
<p style="font-size:13px;color:#64748b;margin-bottom:6px">Your message:</p>
<div style="background:#f8fafc;padding:12px 16px;font-size:14px;line-height:1.6;color:#334155;white-space:pre-wrap">${esc(lead.message)}</div>
<p style="font-size:15px;margin-top:20px">The uniAiverse team</p>`,
  )
  const text = `Thanks, ${first}. We've got your message.\n\nSomeone from our team will get back to you within one business day${
    lead.service ? ` about ${lead.service}` : ''
  }. If anything is urgent, just reply to this email.\n\nYour message:\n${lead.message}\n\nThe uniAiverse team`
  return { subject: "We've got your message | uniAiverse", html, text }
}

type Outcome = 'sent' | 'failed' | 'skipped'

/**
 * Send both emails for a saved submission and record the outcome on the MongoDB record.
 * Never throws: the submission is already saved, so a mail problem must not fail the request.
 */
export async function notifyContact(id: ObjectId, lead: Lead) {
  const ref = id.toHexString()
  const result: { team: Outcome; confirmation: Outcome; error?: string } = { team: 'skipped', confirmation: 'skipped' }
  const { to, cc } = contactRecipients(lead.service)

  if (!mailConfigured() || !to.length) {
    console.warn('[contact] email not configured; enquiry saved without notification', ref)
  } else {
    try {
      await sendMail({ to, cc, replyTo: lead.email, ...teamEmail(lead, ref), idempotencyKey: `contact-team-${ref}` })
      result.team = 'sent'
    } catch (e) {
      result.team = 'failed'
      result.error = e instanceof Error ? e.message.slice(0, 300) : 'unknown error'
      console.error('[contact] team notification failed', ref, result.error)
    }
    if (process.env.CONTACT_AUTOREPLY !== 'false') {
      try {
        await sendMail({ to: lead.email, replyTo: to[0], ...confirmationEmail(lead), idempotencyKey: `contact-ack-${ref}` })
        result.confirmation = 'sent'
      } catch (e) {
        result.confirmation = 'failed'
        result.error ??= e instanceof Error ? e.message.slice(0, 300) : 'unknown error'
        console.error('[contact] confirmation failed', ref)
      }
    }
  }

  await contactMessages()
    .updateOne({ _id: id }, { $set: { notification: { ...result, at: new Date() } } })
    .catch(() => console.error('[contact] could not record notification status', ref))
}
