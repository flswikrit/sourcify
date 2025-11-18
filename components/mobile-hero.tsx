import { CheckCircle2 } from 'lucide-react'

export default function MobileHero() {
  return (
    <section className="md:hidden relative h-screen bg-cover bg-center pt-16" style={{backgroundImage: 'url(/placeholder.svg?height=800&width=400&query=professional-working)'}}>
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 h-full flex flex-col justify-center px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
          Empowering limitless talent through borderless opportunities.
        </h1>
        
        <div className="space-y-3 mb-8">
          <div className="flex items-start gap-2 text-white text-sm">
            <CheckCircle2 size={20} className="text-[#2E6CBC] flex-shrink-0 mt-0.5" />
            <span>On-demand talent sourcing</span>
          </div>
          <div className="flex items-start gap-2 text-white text-sm">
            <CheckCircle2 size={20} className="text-[#2E6CBC] flex-shrink-0 mt-0.5" />
            <span>Experience life in Australia with our help.</span>
          </div>
          <div className="flex items-start gap-2 text-white text-sm">
            <CheckCircle2 size={20} className="text-[#2E6CBC] flex-shrink-0 mt-0.5" />
            <span>Partnerships assist with visas and migration.</span>
          </div>
        </div>
        
        <button className="bg-[#2E6CBC] text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 w-full sm:w-fit">
          Book Free Consultation →
        </button>
      </div>
    </section>
  )
}
