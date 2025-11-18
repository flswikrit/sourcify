'use client'

import { useState } from 'react'
import { Mail, ArrowUpRight } from 'lucide-react'

export default function ServicesHero() {
  const [email, setEmail] = useState('')

  return (
    <section 
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: `url('/About-us/temp1.png')`,        paddingLeft: '64px',
        paddingRight: '0px',
        paddingTop: '112px',
        paddingBottom: '112px',
      }}
    >
      {/* 50% black overlay */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
      ></div>
      
      {/* Container */}
      <div 
        className="relative mx-auto flex flex-col items-center"
        style={{
          maxWidth: '1280px',
          gap: '80px',
        }}
      >
        {/* Content Area */}
        <div 
          className="flex flex-col w-full"
          style={{
            maxWidth: '768px',
            gap: '32px',
          }}
        >
          {/* Section Title (Tagline + Heading + Description) */}
          <div 
            className="flex flex-col w-full"
          >
            {/* Tagline */}
            <p 
              className="whitespace-nowrap"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 600,
                lineHeight: '1.5',
                color: '#ffffff',
                marginBottom: '16px',
              }}
            >
              Overview
            </p>
            
            {/* Main Heading */}
            <h1 
              className="w-full"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '56px',
                fontWeight: 700,
                lineHeight: '1.2',
                color: '#ffffff',
                marginBottom: '24px',
              }}
            >
              Business Plan
            </h1>
            
            {/* Description */}
            <p 
              className="w-full"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#ffffff',
              }}
            >
              Creating a solid business plan is crucial for any business looking to succeed. At Sourcify, we help you craft detailed and tailored business plans that align with your goals and meet regulatory requirements.
            </p>
          </div>
          
          {/* Actions Section (Email + Button) */}
          <div 
            className="flex flex-row"
            style={{
              width: '513px',
              gap: '16px',
            }}
          >
            {/* Email Input Field */}
            <div 
              className="flex items-center justify-between flex-1"
              style={{
                height: '48px',
                backgroundColor: '#f9f9f9',
                border: '1px solid #2e6cbc',
                borderRadius: '10px',
                padding: '12px',
                gap: '12px',
              }}
            >
              <input
                type="email"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border-0 outline-0 placeholder:text-gray-700"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#374151',
                }}
              />
              <Mail 
                size={20} 
                style={{
                  color: '#374151',
                  flexShrink: 0,
                }}
              />
            </div>
            
            {/* Order Now Button */}
            <button 
              className="flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: '#2e6cbc',
                borderRadius: '10px',
                paddingLeft: '24px',
                paddingRight: '24px',
                paddingTop: '12px',
                paddingBottom: '12px',
                gap: '8px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                lineHeight: '1.5',
                color: '#f9f9f9',
              }}
            >
              Order Now
              <ArrowUpRight 
                size={20} 
                style={{
                  color: '#f9f9f9',
                  flexShrink: 0,
                }}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
