import { Newsreader } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Editorial serif for Academy headings (font-display); body text stays Inter.
const display = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  style: ['normal', 'italic'],
  axes: ['opsz'],
})

/** Academy pages: light by default with a dark option (components/academy/ThemeToggle.tsx). */
export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`academy ${display.variable} min-h-screen bg-a-paper text-a-ink antialiased`}>
      <Header variant="academy" />
      {children}
      <Footer />
    </div>
  )
}
