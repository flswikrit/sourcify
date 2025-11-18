'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      name: 'Sarah W.',
      role: 'Requirement Specialist',
      text: 'Outstanding service and professionalism. Sourcify helped us find the perfect candidates for our specialized roles. Their market knowledge is invaluable to our recruitment process.',
      initials: 'SW'
    },
    {
      name: 'Michael Chen',
      role: 'HR Director',
      text: 'Outstanding service and professionalism. Sourcify helped us find the perfect candidates for our specialized roles. Their market knowledge is invaluable to our recruitment process.',
      initials: 'MC'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Operations Manager',
      text: 'Working with Sourcify has been transformative for our business. They truly understand our industry needs and delivered exceptional results. Highly recommended!',
      initials: 'ER'
    },
    {
      name: 'David Thompson',
      role: 'CEO',
      text: 'Sourcify\'s expertise in talent sourcing is unmatched. They have consistently provided us with top-tier candidates who have become integral to our team. A trusted partner indeed.',
      initials: 'DT'
    },
    {
      name: 'Lisa Anderson',
      role: 'Business Owner',
      text: 'From first contact to placement, Sourcify demonstrated exceptional attention to detail and commitment to finding the right fit for our company. Excellent experience throughout!',
      initials: 'LA'
    }
  ]

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#f2f2f2',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px',
      }}
    >
      <div 
        className="mx-auto relative"
        style={{
          maxWidth: '1280px',
          width: '1280px',
        }}
      >
        <div 
          className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between"
          style={{
            marginBottom: '80px',
            gap: '1px',
          }}
        >
          <h2 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0f1115',
            }}
          >
            Customer testimonials
          </h2>
          <div 
            style={{
              maxWidth: '400px',
              textAlign: 'right',
            }}
          >
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#0f1115',
                marginBottom: '0px',
              }}
            >
              Whether you're a small startup or a multinational corporation, let us be
            </p>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#0f1115',
              }}
            >
              your trusted advisor on the path to success.
            </p>
          </div>
        </div>
        
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-300"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / 3)}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index} 
                  className="flex-shrink-0"
                  style={{
                    width: '405px',
                    marginRight: '32px',
                  }}
                >
                  <div 
                    className="bg-white rounded-[10px] h-full"
                    style={{
                      padding: '32px',
                    }}
                  >
                    {/* Stars */}
                    <div 
                      className="flex gap-1 mb-4"
                      style={{
                        marginBottom: '24px',
                      }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={18} 
                          style={{ 
                            width: '18.889px', 
                            height: '18.889px',
                            fill: '#2e6cbc',
                            color: '#2e6cbc',
                          }} 
                        />
                      ))}
                    </div>
                    
                    {/* Quote */}
                    <p 
                      className="mb-6"
                      style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: '18px',
                        fontWeight: 400,
                        lineHeight: '1.5',
                        color: '#000000',
                        marginBottom: '24px',
                      }}
                    >
                      "{testimonial.text}"
                    </p>
                    
                    {/* Author */}
                    <div 
                      className="flex items-center"
                      style={{
                        gap: '16px',
                      }}
                    >
                      <div 
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src="/professional-person-working-at-desk.jpg"
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          style={{
                            width: '48px',
                            height: '48px',
                            objectFit: 'cover',
                          }}
                        />
                      </div>
                      <div>
                        <p 
                          style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: '16px',
                            fontWeight: 600,
                            lineHeight: '1.5',
                            color: '#0f1115',
                            marginBottom: '4px',
                          }}
                        >
                          {testimonial.name}
                        </p>
                        <p 
                          style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: '16px',
                            fontWeight: 400,
                            lineHeight: '1.5',
                            color: '#0f1115',
                          }}
                        >
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-[#2e6cbc] text-white rounded-full hover:opacity-90 transition-opacity z-10 hidden md:flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
            }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-[#2e6cbc] text-white rounded-full hover:opacity-90 transition-opacity z-10 hidden md:flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
            }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        {/* Dots Indicator */}
        <div 
          className="flex justify-center gap-2 mt-8"
          style={{
            marginTop: '32px',
            gap: '8px',
          }}
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="rounded-full transition-all"
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: index === currentSlide ? '#2e6cbc' : 'rgba(46, 108, 188, 0.2)',
              }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
