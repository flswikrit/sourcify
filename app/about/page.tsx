import Header from '@/components/header'
import Footer from '@/components/footer'
import AboutHero from '@/components/about-hero'
import AboutSourcify from '@/components/about-sourcify'
import MissionVision from '@/components/mission-vision'
import OurTeam from '@/components/our-team'
import SuccessMetrics from '@/components/success-metrics'
import FaqSection from '@/components/faq-section'

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutHero />
      <AboutSourcify />
      <MissionVision />
      <OurTeam />
      <SuccessMetrics />
      <FaqSection />
      <Footer />
    </main>
  )
}
