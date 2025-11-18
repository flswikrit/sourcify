'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { useState } from 'react'
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid"
import { ArrowUpRight } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '',
    phoneNumber: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <main className="min-h-screen contact-page" style={{ backgroundColor: '#f2f2f2' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .contact-page input::placeholder,
        .contact-page textarea::placeholder {
          color: #374151;
        }
      `}} />
      <Header />
      
      <div 
        className="mx-auto"
        style={{
          paddingLeft: '64px',
          paddingRight: '64px',
          paddingTop: '112px',
          paddingBottom: '112px',
          maxWidth: '1280px',
        }}
      >
        <div 
          className="flex flex-col md:flex-row"
          style={{
            gap: '80px',
          }}
        >
          {/* Left Column - Contact Info */}
          <div 
            className="flex-1"
            style={{
              flex: '1 1 0%',
            }}
          >
            {/* Tagline with decorative line */}
            <div 
              className="flex items-center mb-4"
              style={{
                gap: '16px',
                marginBottom: '32px',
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

            {/* Main Heading */}
            <h1 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '48px',
                fontWeight: 700,
                lineHeight: '1.2',
                color: '#0f1115',
                marginBottom: '24px',
                width: '100%',
              }}
            >
              Get In Touch
            </h1>
            
            {/* Description Text */}
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#0f1115',
                marginBottom: '48px',
                width: '100%',
              }}
            >
              Sourcify is dedicated to helping businesses excel by providing top-notch support for building and managing overseas teams. Our expert guidance ensures your business stays competitive in an ever-evolving global market.
            </p>

            {/* Contact Items */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '48px',
              }}
            >
              {/* Phone */}
              <div 
                style={{
                  borderLeft: '1px solid #0f1115',
                  paddingLeft: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <PhoneIcon 
                  style={{ 
                    width: '75px', 
                    height: '75px', 
                    color: '#2e6cbc',
                    flexShrink: 0 
                  }}
                />
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '20px',
                    fontWeight: 700,
                    lineHeight: '1.4',
                    color: '#0f1115',
                  }}
                >
                  0426 402 487
                </p>
              </div>

              {/* Email */}
              <div 
                style={{
                  borderLeft: '1px solid #0f1115',
                  paddingLeft: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <EnvelopeIcon 
                  style={{ 
                    width: '75px', 
                    height: '75px', 
                    color: '#2e6cbc',
                    flexShrink: 0 
                  }}
                />
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '20px',
                    fontWeight: 700,
                    lineHeight: '1.4',
                    color: '#0f1115',
                  }}
                >
                  info@sourcify.com.au
                </p>
              </div>

              {/* Location */}
              <div 
                style={{
                  borderLeft: '1px solid #0f1115',
                  paddingLeft: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <MapPinIcon 
                  style={{ 
                    width: '75px', 
                    height: '75px', 
                    color: '#2e6cbc',
                    flexShrink: 0 
                  }}
                />
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '20px',
                    fontWeight: 700,
                    lineHeight: '1.4',
                    color: '#0f1115',
                  }}
                >
                  Pitt St. Sydney, Australia, 2000
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div 
            className="flex-1"
            style={{
              flex: '1 1 0%',
            }}
          >
            {/* Form Heading */}
            <div
              style={{
                marginBottom: '16px',
                width: '100%',
              }}
            >
              <h2 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '48px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  color: '#0f1115',
                  marginBottom: '0',
                  marginTop: '0',
                  width: '100%',
                  whiteSpace: 'nowrap',
                }}
              >
                Feel Free To Enquire About
              </h2>
              <h2 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '48px',
                  fontWeight: 700,
                  lineHeight: '1.2',
                  color: '#0f1115',
                  marginTop: '0',
                  width: '100%',
                  whiteSpace: 'nowrap',
                }}
              >
                Any Question Your Got.
              </h2>
            </div>

            <form 
              onSubmit={handleSubmit} 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                marginTop: '16px',
              }}
            >
              {/* Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Your Full Name"
                  className="focus:outline-none"
                  style={{
                    width: '100%',
                    height: '48px',
                    backgroundColor: '#f9f9f9',
                    border: '1px solid #2e6cbc',
                    borderRadius: '10px',
                    padding: '12px',
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '1.5',
                    color: '#0f1115',
                  }}
                  onFocus={(e) => e.target.style.outline = 'none'}
                />
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Your Email"
                    className="focus:outline-none"
                    style={{
                      width: '100%',
                      height: '48px',
                      backgroundColor: '#f9f9f9',
                      border: '1px solid #2e6cbc',
                      borderRadius: '10px',
                      padding: '12px',
                      paddingRight: '48px',
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#0f1115',
                    }}
                    onFocus={(e) => e.target.style.outline = 'none'}
                  />
                  <EnvelopeIcon 
                    className="absolute"
                    style={{ 
                      width: '20px', 
                      height: '20px', 
                      color: '#374151',
                      pointerEvents: 'none',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                    }}
                  />
                </div>
              </div>

              {/* Country Code & Phone */}
              <div 
                style={{
                  display: 'flex',
                  gap: '24px',
                }}
              >
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    flex: '1 1 0%',
                  }}
                >
                  <label 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#0f1115',
                    }}
                  >
                    Country Code
                  </label>
                  <input
                    type="text"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    placeholder="Enter Your Code"
                    className="focus:outline-none"
                    style={{
                      width: '100%',
                      height: '48px',
                      backgroundColor: '#f9f9f9',
                      border: '1px solid #2e6cbc',
                      borderRadius: '10px',
                      padding: '12px',
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#0f1115',
                    }}
                    onFocus={(e) => e.target.style.outline = 'none'}
                  />
                </div>
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    flex: '1 1 0%',
                  }}
                >
                  <label 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#0f1115',
                    }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter Your Number"
                    className="focus:outline-none"
                    style={{
                      width: '100%',
                      height: '48px',
                      backgroundColor: '#f9f9f9',
                      border: '1px solid #2e6cbc',
                      borderRadius: '10px',
                      padding: '12px',
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#0f1115',
                    }}
                    onFocus={(e) => e.target.style.outline = 'none'}
                  />
                </div>
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message..."
                  className="focus:outline-none resize-none"
                  style={{
                    width: '100%',
                    height: '180px',
                    backgroundColor: '#f9f9f9',
                    border: '1px solid #2e6cbc',
                    borderRadius: '10px',
                    padding: '12px',
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '1.5',
                    color: '#0f1115',
                  }}
                  onFocus={(e) => e.target.style.outline = 'none'}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="focus:outline-none"
                style={{
                  width: '100%',
                  backgroundColor: '#2e6cbc',
                  borderRadius: '10px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                Send Message
                <ArrowUpRight 
                  style={{ 
                    width: '20px', 
                    height: '20px',
                  }}
                />
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
