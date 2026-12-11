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
