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
  title: 'uniAiverse - AI Consulting & Development Services',
  description: 'uniAiverse builds AI products and full-stack applications, advises on AI projects, and trains teams and individuals through courses and mentorship.',
  keywords: 'AI engineering, AI product development, AI consultancy, Generative AI, Agentic AI, AI training, AI mentorship',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

import OrbiBot from '@/components/OrbiBot'
import { THEME_SCRIPT } from '@/components/academy/theme'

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
        {children}
        <OrbiBot />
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

