'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function Services() {
  const services = [
    {
      number: '01',
      title: 'On-demand talent sourcing',
      description: 'Sourcify delivers high-quality candidates exactly when your business needs them. Our rapid sourcing model provides reliable, short notice staffing solutions, ensuring uninterrupted operations and access to skilled professionals across Australia.'
    },
    {
      number: '02',
      title: 'Niche Sector Sourcing',
      description: 'We specialize in recruiting talent for hard-to-fill, industry-specific roles. Our targeted approach connects employers with highly skilled candidates who match specialised sector requirements, improving recruitment outcomes and long-term workforce stability.'
    },
    {
      number: '03',
      title: 'Labour Market Testing (LMT)',
      description: 'We handle complete Labour Market Testing with accuracy and compliance. Sourcify ensures every step from job advertising to documentation meets Australian requirements, helping employers justify overseas hiring with confidence and efficiency.'
    },
    {
      number: '04',
      title: 'Corporate Visa Compliance Solutions',
      description: 'We support businesses with structured visa compliance solutions. Working alongside migration specialists, we help employers meet sponsorship obligations, minimize risk, and maintain a compliant, well-managed international workforce.'
    },
    {
      number: '05',
      title: 'Education Advice',
      description: 'Sourcify provides personalized education guidance for students and professionals exploring Australian study pathways. We recommend suitable courses, institutions, and career-aligned options to support academic success and future job opportunities.'
    }
  ]

  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#2e6cbc',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px',
      }}
    >
      <div 
        className="mx-auto"
        style={{
          maxWidth: '1280px',
        }}
      >
        {/* Two Column Layout: Title Section + Cards Grid */}
        <div 
          className="flex flex-col md:flex-row"
          style={{
            gap: '80px',
          }}
        >
          {/* Left Column - Section Title */}
          <div 
            className="flex flex-col"
            style={{
              width: '380px',
              flexShrink: 0,
            }}
          >
            {/* Tagline */}
            <div 
              className="flex items-center mb-4"
              style={{
                gap: '16px',
                marginBottom: '24px',
              }}
            >
              <div 
                style={{
                  width: '40.013px',
                  height: '1.387px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '1px',
                }}
              />
              <p 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Services
              </p>
            </div>
            
            {/* Heading */}
            <h2 
              className="mb-4"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '48px',
                fontWeight: 700,
                lineHeight: '1.2',
                color: '#f9f9f9',
                marginBottom: '16px',
              }}
            >
              Services we offer
            </h2>
            
            {/* Description */}
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#f9f9f9',
              }}
            >
              We developed an innovative and flexible process that allows us to understand your business better
            </p>
          </div>
          
          {/* Right Column - Service Cards Grid */}
          <div 
            className="flex-1"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '48px',
            }}
          >
            {/* Row 1: Cards 01, 02 */}
            <div 
              className="service-card flex flex-col rounded-[10px] cursor-pointer"
              style={{
                padding: '32px',
                gap: '32px',
              }}
            >
              <div 
                className="card-number"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '72px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  whiteSpace: 'nowrap',
                }}
              >
                01.
              </div>
              <h3 
                className="card-title"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  width: '100%',
                }}
              >
                {services[0].title}
              </h3>
              <p 
                className="card-description"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  width: '100%',
                  flex: 1,
                }}
              >
                {services[0].description}
              </p>
              <Link 
                href="/services" 
                className="card-link flex items-center"
                style={{
                  gap: '8px',
                  overflow: 'clip',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                  }}
                >
                  View More
                </span>
                <ChevronRight size={24} className="card-icon" style={{ width: '24px', height: '24px' }} />
              </Link>
            </div>
            
            <div 
              className="service-card flex flex-col rounded-[10px] cursor-pointer"
              style={{
                padding: '32px',
                gap: '32px',
              }}
            >
              <div 
                className="card-number"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '72px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  whiteSpace: 'nowrap',
                }}
              >
                02.
              </div>
              <h3 
                className="card-title"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  width: '100%',
                }}
              >
                {services[1].title}
              </h3>
              <p 
                className="card-description"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  width: '100%',
                  flex: 1,
                }}
              >
                {services[1].description}
              </p>
              <Link 
                href="/services" 
                className="card-link flex items-center"
                style={{
                  gap: '8px',
                  overflow: 'clip',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                  }}
                >
                  View More
                </span>
                <ChevronRight size={24} className="card-icon" style={{ width: '24px', height: '24px' }} />
              </Link>
            </div>
            
            {/* Row 2: Cards 03, 04 */}
            <div 
              className="service-card flex flex-col rounded-[10px] cursor-pointer"
              style={{
                padding: '32px',
                gap: '32px',
              }}
            >
              <div 
                className="card-number"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '72px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  whiteSpace: 'nowrap',
                }}
              >
                03.
              </div>
              <h3 
                className="card-title"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  width: '100%',
                }}
              >
                {services[2].title}
              </h3>
              <p 
                className="card-description"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  width: '100%',
                  flex: 1,
                }}
              >
                {services[2].description}
              </p>
              <Link 
                href="/services" 
                className="card-link flex items-center"
                style={{
                  gap: '8px',
                  overflow: 'clip',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                  }}
                >
                  View More
                </span>
                <ChevronRight size={24} className="card-icon" style={{ width: '24px', height: '24px' }} />
              </Link>
            </div>
            
            <div 
              className="service-card flex flex-col rounded-[10px] cursor-pointer"
              style={{
                padding: '32px',
                gap: '32px',
              }}
            >
              <div 
                className="card-number"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '72px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  whiteSpace: 'nowrap',
                }}
              >
                04.
              </div>
              <h3 
                className="card-title"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  width: '100%',
                }}
              >
                {services[3].title}
              </h3>
              <p 
                className="card-description"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  width: '100%',
                  flex: 1,
                }}
              >
                {services[3].description}
              </p>
              <Link 
                href="/services" 
                className="card-link flex items-center"
                style={{
                  gap: '8px',
                  overflow: 'clip',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                  }}
                >
                  View More
                </span>
                <ChevronRight size={24} className="card-icon" style={{ width: '24px', height: '24px' }} />
              </Link>
            </div>
            
            {/* Row 3: Card 05 (full width) */}
            <div 
              className="service-card flex flex-col rounded-[10px] cursor-pointer col-span-2"
              style={{
                padding: '32px',
                gap: '32px',
              }}
            >
              <div 
                className="card-number"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '72px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  whiteSpace: 'nowrap',
                }}
              >
                05.
              </div>
              <h3 
                className="card-title"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  width: '100%',
                }}
              >
                {services[4].title}
              </h3>
              <p 
                className="card-description"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  width: '100%',
                  flex: 1,
                }}
              >
                {services[4].description}
              </p>
              <Link 
                href="/services" 
                className="card-link flex items-center"
                style={{
                  gap: '8px',
                  overflow: 'clip',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                  }}
                >
                  View More
                </span>
                <ChevronRight size={24} className="card-icon" style={{ width: '24px', height: '24px' }} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
