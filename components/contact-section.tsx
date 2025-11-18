'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mail } from 'lucide-react'
import { CheckCircleIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid"


export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#f9f9f9',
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
        <div 
          className="mb-12"
          style={{
            marginBottom: '80px',
          }}
        >
          <div 
            className="flex items-center mb-4"
            style={{
              gap: '16px',
              marginBottom: '16px',
            }}
          >
            <div 
              style={{
                width: '40.013px',
                height: '1.387px',
                backgroundColor: '#2e6cbc',
                borderRadius: '1px',
              }}
            />
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 600,
                lineHeight: '1.5',
                color: '#2e6cbc',
              }}
            >
              Contact Us
            </p>
          </div>
          <h2 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0f1115',
              marginBottom: '16px',
            }}
          >
            Get In Touch
          </h2>
          <p 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#0f1115',
              marginBottom: '8px',
            }}
          >
            Need guidance on where to start? Our team is here to assist you.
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
            Send us your query, we'll get back to you.
          </p>
        </div>
        
        {/* Two Column Layout */}
        <div 
          className="flex flex-col md:flex-row"
          style={{
            gap: '80px',
          }}
        >
          {/* Form Column */}
          <form 
            onSubmit={handleSubmit} 
            className="flex flex-col"
            style={{
              flex: '1 1 0%',
              gap: '24px',
            }}
          >
            <div className="flex flex-col" style={{ gap: '8px' }}>
              <label 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#0f1115',
                }}
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Your Full Name"
                value={formData.name}
                onChange={handleChange}
                className="rounded-[10px] focus:outline-none"
                style={{
                  height: '48px',
                  backgroundColor: '#f9f9f9',
                  border: '1px solid #2e6cbc',
                  padding: '12px',
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  color: '#0f1115',
                }}
              />
            </div>
            
            <div className="flex flex-col" style={{ gap: '8px' }}>
              <label 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#0f1115',
                }}
              >
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="rounded-[10px] focus:outline-none w-full"
                  style={{
                    height: '48px',
                    backgroundColor: '#f9f9f9',
                    border: '1px solid #2e6cbc',
                    padding: '12px',
                    paddingRight: '48px',
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    color: '#0f1115',
                  }}
                />
                <EnvelopeIcon 
  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2e6cbc] pointer-events-none"
/>
              </div>
            </div>
            
            <div className="flex flex-col" style={{ gap: '8px' }}>
              <label 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#0f1115',
                }}
              >
                Message
              </label>
              <textarea
                name="message"
                placeholder="Type your message..."
                value={formData.message}
                onChange={handleChange}
                className="rounded-[10px] focus:outline-none resize-none"
                style={{
                  height: '180px',
                  backgroundColor: '#f9f9f9',
                  border: '1px solid #2e6cbc',
                  padding: '12px',
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  color: '#0f1115',
                }}
              />
            </div>
            
            <button
              type="submit"
              className="w-full text-white rounded-[10px] hover:opacity-90 transition-opacity"
              style={{
                backgroundColor: '#2e6cbc',
                paddingLeft: '24px',
                paddingRight: '24px',
                paddingTop: '12px',
                paddingBottom: '12px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                lineHeight: '1.5',
                color: '#f9f9f9',
                height: '48px',
              }}
            >
              Book Free Consultation
            </button>
          </form>
          
          {/* Image Column */}
          <div 
            className="flex-1"
            style={{
              flex: '1 1 0%',
            }}
          >
            <Image
              src="/professional-man-with-headphones-working.jpg"
              alt="Contact"
              width={600}
              height={600}
              className="w-full h-full object-cover rounded-[10px]"
              style={{
                borderRadius: '10px',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
