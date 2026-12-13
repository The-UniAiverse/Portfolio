import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // './' resolves to each page's own path on uniaiverse.ai, so every page gets its canonical URL.
  alternates: { canonical: './' },
  // Fallback for pages without their own. The homepage sets the same in app/page.tsx (what Google shows for the brand).
  title: 'uniAiverse: AI Mentorship & GenAI Courses in Pune',
  description:
    'Become an AI engineer with uniAiverse: a 12-week Generative & Agentic AI mentorship cohort and hands-on AI courses, taught by engineers who build AI products. Onsite in Pune or online.',
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', url: './' },
  keywords: 'AI mentorship, AI course Pune, Generative AI course, Agentic AI course, GenAI mentorship cohort, AI training, AI engineering, Offline AI',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

import OrbiBot from '@/components/OrbiBot'
import { THEME_SCRIPT } from '@/components/academy/theme'
import { office } from '@/data/contact.data'
import { socialLinks } from '@/data/social.data'
import { SITE_NAME, SITE_URL } from '@/lib/site'

// Google Analytics 4: set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) in Vercel to turn it on. Without it, no tag loads.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

// Business details for search engines (name, address, phone, map), matching the Google Business Profile.
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  image: `${SITE_URL}/apple-icon.png`,
  email: office.email,
  telephone: office.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: office.street,
    addressLocality: office.locality,
    addressRegion: office.region,
    postalCode: office.postalCode,
    addressCountry: office.country,
  },
  hasMap: office.profileUrl,
  sameAs: socialLinks.map((s) => s.href),
  areaServed: 'IN',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: the theme script below sets data-theme before React hydrates.
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        {/* Academy light/dark preference (components/academy/ThemeToggle.tsx), applied before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
        <OrbiBot />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        {/* Tawk.to chat widget - Commented out as HubSpot chat is being used */}
        {/* <Script
          id="tawk-to-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            `,
          }}
        />
        <Script
          id="tawk-to-loader"
          src="https://embed.tawk.to/69a9c847684fb91c32f1e797/1jivjcmnc"
          strategy="afterInteractive"
          async
        /> */}
      </body>
    </html>
  )
}

