'use client'

import { useState } from 'react'
import Header from '@/components/header'
import FaqSection from '@/components/faq-section'
import Footer from '@/components/footer'
import ServicesHero from '@/components/services-hero'
import ServicesSidebar from '@/components/services-sidebar'
import ServicesContent from '@/components/services-content'

export default function ServicesPage() {
  const [activeService, setActiveService] = useState('business-plans')

  const services = {
    'business-plans': {
      title: 'Business Plans',
      label: 'Overview',
      description: 'Creating a solid business plan is crucial for any business looking to succeed. At Sourcify, we help you craft detailed and tailored business plans that align with your goals and meet regulatory requirements.',
      content: {
        overview: 'Creating a solid business plan is crucial for any business looking to succeed. At Sourcify, we help you craft detailed and tailored business plans that align with your goals and meet regulatory requirements.',
        whatWeOffer: [
          'Strategic Business Planning: Develop comprehensive business plans aligned with your vision and market positioning',
          'Financial Projections: Create realistic financial models and forecasts based on market data',
          'Regulatory Compliance: Ensure all plans meet regulatory requirements and industry standards',
          'Risk Assessment: Identify potential risks and develop mitigation strategies for sustainable growth'
        ]
      }
    },
    'lmt': {
      title: 'Labour Market Testing (LMT)',
      label: 'Services',
      description: 'Labour Market Testing is a critical step in the recruitment process. Our comprehensive LMT services ensure compliance with regulations while helping you find the right talent.',
      submenu: [
        'Our Labour Market',
        'Customized LMT Strategies',
        'Market Analysis',
        'Regulatory Compliance',
        'Reporting and Documentation'
      ],
      content: {
        mainTitle: 'On-Demand Talent Sourcing: Empowering Your Workforce with Flexibility and Expertise',
        overview: 'At Sourcify, we specialize in providing on-demand talent sourcing to help businesses find and engage skilled professionals exactly when they need them. Whether you\'re scaling up for a new project, filling urgent vacancies, or testing the market—we\'ve got you covered. Our approach combines cutting-edge recruitment technology with industry expertise to ensure speed and precision in talent acquisition.',
        whatWeOffer: [
          'Tailored Talent Match: Our in-depth understanding of your industry ensures we source candidates who not only have the technical skills but also a culture fit for your business.',
          'Scalable Solutions: Whether you\'re looking for a single expert or a short-term project or need to scale up a team quickly, we offer flexible talent solutions that work with your business.',
          'Compliance Management: We handle the complexity of payroll and compliance, ensuring every on-demand hire is properly compensated and compliant with Australian labor laws.',
          'Cost Efficiency: Accessing on-demand talent allows you to optimize your workforce without the overhead of full-time employment. Sourcify supports the journey from temporary work arrangements to permanent placements.',
          'Dedicated Account Manager: For unparalleled talent sourcing, Sourcify provides a dedicated account manager to ensure your specific requirements are met. Access to our network of pre-vetted professionals.',
          'Market Analysis: In-depth analysis of the local labor market to identify qualified candidates and assess talent availability.'
        ]
      }
    },
    'migration': {
      title: 'Migration Law Report Package',
      label: 'Services',
      description: 'Navigate the complex landscape of migration law with our comprehensive report packages.',
      content: {
        overview: 'Our migration law report packages provide detailed analysis and guidance for businesses navigating Australian immigration regulations.',
        whatWeOffer: [
          'Visa Sponsorship Guidance: Detailed guidance on visa options and sponsorship requirements',
          'Compliance Documentation: Complete documentation packages ensuring regulatory compliance',
          'Market Analysis: Assessment of labor market conditions and visa availability',
          'Strategic Planning: Long-term immigration strategy development for your organization'
        ]
      }
    },
    'labour-agreements': {
      title: 'Labour Agreements',
      label: 'Services',
      description: 'Flexible labour agreement solutions tailored to your business needs.',
      content: {
        overview: 'Labour agreements provide flexibility in hiring while maintaining compliance with employment standards.',
        whatWeOffer: [
          'Customized Agreements: Tailor-made labour agreements based on your specific requirements',
          'Legal Compliance: Ensure all agreements meet statutory requirements and regulations',
          'Negotiation Support: Expert support in negotiating terms and conditions',
          'Documentation: Complete documentation and filing support throughout the process'
        ]
      }
    }
  }

  return (
    <>
      <Header />
      <main className="bg-white">
        <ServicesHero />
        
        {/* Content Section (Content 31) */}
        <section 
          className="bg-white"
          style={{
            paddingLeft: '64px',
            paddingRight: '64px',
            paddingTop: '112px',
            paddingBottom: '112px',
          }}
        >
          {/* Container */}
          <div 
            className="mx-auto flex flex-row"
            style={{
              maxWidth: '1280px',
              gap: '80px',
            }}
          >
            <ServicesSidebar 
              services={services} 
              activeService={activeService}
              onSelectService={setActiveService}
            />
            <ServicesContent 
              service={services[activeService]}
              activeService={activeService}
            />
          </div>
        </section>

        <FaqSection />
        <Footer />
      </main>
    </>
  )
}
