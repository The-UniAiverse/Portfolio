// Server-side authentication (Better Auth). Users sign in with Google or GitHub; the first sign-in
// creates the account. Users and sessions live in MongoDB.
// Admins can also sign in with a 6-digit code emailed to them (email OTP). That route is limited to
// admin emails (lib/admin-emails.ts); every other email-OTP endpoint is switched off.
// The JWT plugin issues short-lived tokens (GET /api/auth/token) that the AI Services API (apps/api)
// verifies against the public keys at /api/auth/jwks, so the API enforces login itself.
import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { emailOTP, jwt } from 'better-auth/plugins'
import { mongoClient, mongoDb } from './mongo'
import { isAdminEmail } from './admin-emails'
import { mailConfigured, sendMail } from './mailer'

const OTP_MINUTES = 5

/** Email codes work when Resend is set up; in local development the code is printed to the server log instead. */
export const emailCodeEnabled = () => mailConfigured() || process.env.NODE_ENV !== 'production'

async function sendAdminCode(email: string, otp: string) {
  if (!mailConfigured()) {
    if (process.env.NODE_ENV === 'production') throw new APIError('SERVICE_UNAVAILABLE', { message: 'Email sign-in is not configured' })
    console.info(`[admin sign-in] code for ${email}: ${otp} (dev only: email is not configured)`)
    return
  }
  await sendMail({
    to: email,
    subject: `${otp} is your uniAiverse admin sign-in code`,
    text: `Your uniAiverse admin sign-in code is ${otp}. It expires in ${OTP_MINUTES} minutes. If you didn't ask for it, ignore this email.`,
    html: `<p>Your uniAiverse admin sign-in code is</p><p style="font-size:28px;font-weight:700;letter-spacing:6px;font-family:monospace">${otp}</p><p>It expires in ${OTP_MINUTES} minutes. If you didn't ask for it, ignore this email.</p>`,
  })
}

// Email-OTP endpoints that stay on: request a sign-in code, and sign in with it. Admin emails only.
const OTP_ALLOWED = new Set(['/email-otp/send-verification-otp', '/sign-in/email-otp'])
const OTP_PATH = /^\/(email-otp|sign-in\/email-otp|forget-password\/email-otp)(\/|$)/

const adminOnlyEmailCodes = createAuthMiddleware(async (ctx) => {
  if (!OTP_PATH.test(ctx.path)) return
  const body = (ctx.body ?? {}) as { email?: unknown; type?: unknown }
  const email = typeof body.email === 'string' ? body.email : ''
  if (!OTP_ALLOWED.has(ctx.path)) throw new APIError('NOT_FOUND')
  if (ctx.path === '/email-otp/send-verification-otp' && body.type !== 'sign-in') throw new APIError('NOT_FOUND')
  if (!email || !isAdminEmail(email)) throw new APIError('FORBIDDEN', { message: 'Use your uniAiverse work email' })
})

const socialProviders = {
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
    : {}),
  ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
    ? { github: { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET } }
    : {}),
}

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(mongoDb(), {
    client: mongoClient,
    // Atlas supports transactions; a standalone local mongod does not (set MONGODB_TRANSACTIONS=false).
    transaction: process.env.MONGODB_TRANSACTIONS !== 'false',
  }),
  socialProviders,
  hooks: { before: adminOnlyEmailCodes },
  databaseHooks: {
    user: {
      create: {
        // Email-code sign-ups have no name; use the part before the @ (e.g. "ravi").
        before: async (user) => ({ data: { ...user, name: user.name?.trim() || user.email.split('@')[0] } }),
      },
    },
  },
  rateLimit: {
    customRules: {
      '/email-otp/send-verification-otp': { window: 60, max: 3 },
      '/sign-in/email-otp': { window: 60, max: 5 },
    },
  },
  account: {
    // Same verified email via Google and GitHub = one account.
    accountLinking: { enabled: true, trustedProviders: ['google', 'github'] },
  },
  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: OTP_MINUTES * 60,
      allowedAttempts: 3,
      storeOTP: 'hashed',
      sendVerificationOTP: ({ email, otp, type }) => (type === 'sign-in' ? sendAdminCode(email, otp) : Promise.resolve()),
    }),
    jwt({
      jwt: {
        expirationTime: '15m',
        // Keep the token small: only what the API needs to identify the user.
        definePayload: ({ user }) => ({ email: user.email, name: user.name }),
      },
    }),
    nextCookies(),
  ],
})

/** Which sign-in buttons to show (providers without credentials are hidden). */
export const enabledProviders = Object.keys(socialProviders) as ('google' | 'github')[]
