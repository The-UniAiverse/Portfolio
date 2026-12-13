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

// What Google shows for the brand search. Lead with mentorship, our main offer.
const HOME_TITLE = 'uniAiverse: AI Mentorship & GenAI Courses in Pune'
const HOME_DESCRIPTION =
  'Become an AI engineer with uniAiverse: a 12-week Generative & Agentic AI mentorship cohort and hands-on AI courses, taught by engineers who build AI products. Onsite in Pune or online.'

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
