import type { Metadata } from 'next'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import WhyUs from '@/components/home/WhyUs'
import Spotlight from '@/components/home/Spotlight'
import OfflineAI from '@/components/home/OfflineAI'
import LearnerStories from '@/components/home/LearnerStories'
import Contact from '@/components/Contact'
import { visibleLearnerStories } from '@/data/learner-stories.data'
import Footer from '@/components/Footer'

// What Google shows for the brand search. Order: Consultancy, Academy, Engineering.
const HOME_TITLE = 'uniAiverse: AI Consultancy, Academy & Engineering'
const HOME_DESCRIPTION =
  'AI consultancy to plan your AI projects, the uniAiverse Academy with hands-on courses and a 12-week GenAI mentorship cohort, and engineering that builds your AI products.'

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  openGraph: { type: 'website', siteName: 'uniAiverse', locale: 'en_IN', url: '/', title: HOME_TITLE, description: HOME_DESCRIPTION },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Spotlight />
      <Services />
      <OfflineAI />
      <LearnerStories stories={visibleLearnerStories()} />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  )
}
