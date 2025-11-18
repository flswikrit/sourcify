import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import WhyChooseUs from '@/components/why-choose-us'
import Services from '@/components/services'
import FaqSection from '@/components/faq-section'
import ContactSection from '@/components/contact-section'
import Testimonials from '@/components/testimonials'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <WhyChooseUs />
      <Services />
      <FaqSection />
      <ContactSection />
      <Testimonials />
      <Footer />
    </main>
  )
}
