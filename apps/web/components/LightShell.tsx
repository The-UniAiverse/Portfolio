import { Newsreader } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Editorial serif for headings on light pages (font-display); body text stays Inter.
const display = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  style: ['normal', 'italic'],
  axes: ['opsz'],
})

/**
 * Frame for the light "paper" pages (Academy, Work): light by default with a dark option
 * (components/academy/ThemeToggle.tsx). The a-* colour tokens live in app/globals.css.
 */
export default function LightShell({ cta, children }: { cta: { label: string; href: string }; children: React.ReactNode }) {
  return (
    <div className={`paper ${display.variable} min-h-screen bg-a-paper text-a-ink antialiased`}>
      <Header variant="light" cta={cta} />
      {children}
      <Footer />
    </div>
  )
}
