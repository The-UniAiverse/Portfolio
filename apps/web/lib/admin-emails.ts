// Who counts as an admin, by email. No imports, so both lib/auth.ts and lib/admin.ts can use it.
// ADMIN_EMAILS: exact addresses. ADMIN_EMAIL_DOMAINS: exact domains (e.g. "uniaiverse.ai"; subdomains don't count).

const list = (v: string | undefined) => (v || '').split(',').map((e) => e.trim().toLowerCase().replace(/^@/, '')).filter(Boolean)

export const adminEmailDomains = () => list(process.env.ADMIN_EMAIL_DOMAINS)

export function isAdminEmail(email: string): boolean {
  const e = email.trim().toLowerCase()
  const domain = e.slice(e.lastIndexOf('@') + 1)
  return list(process.env.ADMIN_EMAILS).includes(e) || adminEmailDomains().includes(domain)
}
