import Header from '@/components/header'
import MobileHeader from '@/components/mobile-header'
import MobileHero from '@/components/mobile-hero'
import HeroSection from '@/components/hero-section'
import MobileFooter from '@/components/mobile-footer'
import Footer from '@/components/footer'
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Mobile Prototype - Sourcify',
  description: 'Mobile-responsive design prototype for Sourcify landing page'
}

export default function MobilePrototype() {
  return (
    <>
      {/* Desktop Header */}
      <div className="hidden md:block">
        <Header />
      </div>

      {/* Mobile Header */}
      <MobileHeader />

      {/* Mobile Hero */}
      <MobileHero />

      {/* Desktop Hero */}
      <div className="hidden md:block">
        <HeroSection />
      </div>

      {/* Mobile Why Choose Us Section */}
      <section className="md:hidden bg-gray-50 py-8 px-4">
        <div className="space-y-4">
          <p className="text-sm text-[#2E6CBC] font-medium">About Us</p>
          <h2 className="text-2xl font-bold text-gray-900">Why Choose Us?</h2>
          
          <blockquote className="italic text-gray-700 text-sm border-l-4 border-[#2E6CBC] pl-4 my-4">
            "We specialize in bridging the gap between global talent and opportunity by connecting skilled candidates with forward-thinking employers."
          </blockquote>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-[#2E6CBC]">100%</p>
              <p className="text-sm text-gray-600 mt-1">Immigration Process Responsibility</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-[#2E6CBC]">100%</p>
              <p className="text-sm text-gray-600 mt-1">Faster & Reliable Executionlly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile FAQ Section */}
      <section className="md:hidden bg-white py-8 px-4">
        <p className="text-sm text-[#2E6CBC] font-medium mb-2">FAQs</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        
        <div className="space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="border border-gray-300 rounded">
              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
                <span className="text-sm font-medium text-gray-800">
                  What is Recruitment Process Outsourcing (RPO)?
                </span>
                <div className="w-6 h-6 rounded-full bg-[#2E6CBC] flex items-center justify-center text-white flex-shrink-0">
                  {item === 4 ? '−' : '+'}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-8 pt-8 border-t">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Customer testimonials</h2>
          <p className="text-sm text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <div className="bg-[#2E6CBC] text-white p-6 rounded">
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-lg">⭐</span>
              ))}
            </div>
            <p className="text-sm mb-4">
              "The team at Consulting exceeded our expectations in every way. We're grateful for their partnership and the positive impact they've made on our business."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#2E6CBC] font-bold">SW</span>
              </div>
              <div>
                <p className="font-medium text-sm">Sarah W</p>
                <p className="text-xs text-blue-100">Requirement Specialist</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            <button className="w-3 h-3 rounded-full bg-[#2E6CBC]"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
          </div>
        </div>
      </section>

      {/* Mobile Footer */}
      <MobileFooter />

      {/* Desktop Footer */}
      <div className="hidden md:block">
        <Footer />
      </div>
    </>
  )
}
