'use client'

import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { CheckCircleIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid"


export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            objectFit: 'cover',
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          preload="metadata"
          poster="/placeholder.svg?height=800&width=1200&query=sydney-opera-house-harbor"
          onLoadedData={(e) => {
            // Video loaded, ensure it plays
            const video = e.target as HTMLVideoElement
            video.play().catch(() => {
              // Auto-play failed, fallback to poster
            })
          }}
        >
          <source src="/hero_video.mp4" type="video/mp4" />
        </video>
        {/* Fallback image if video doesn't load */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/placeholder.svg?height=800&width=1200&query=sydney-opera-house-harbor)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: -1,
          }}
        />
      </div>
      
      {/* Content Container */}
      <div 
        className="relative z-10 h-full flex items-center mx-auto"
        style={{
          maxWidth: '1280px',
          width: '100%',
          paddingLeft: '64px',
          paddingRight: '0px',
        }}
      >
        <div 
          className="flex flex-col"
          style={{
            maxWidth: '560px',
            gap: '32px',
          }}
        >
          {/* Headline */}
          <h1 
            className="text-white"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '56px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#ffffff',
              width: '682.013px',
              marginBottom: '0px',
            }}
          >
            Empowering limitless talent through borderless opportunities.
          </h1>
          
          {/* Bullet Points */}
          <div 
            className="flex flex-col"
            style={{
              gap: '0px',
            }}
          >
            <div 
              className="flex items-center"
              style={{
                paddingTop: '12px',
                paddingBottom: '12px',
                paddingLeft: '0px',
                paddingRight: '0px',
                gap: '12px',
              }}
            >
<CheckCircleIcon 
  className="w-5 h-5 text-white flex-shrink-0" 
/>              <span 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  lineHeight: '1.5',
                  color: '#ffffff',
                }}
              >
                On-demand talent sourcing
              </span>
            </div>
            <div 
              className="flex items-center"
              style={{
                paddingTop: '12px',
                paddingBottom: '12px',
                paddingLeft: '0px',
                paddingRight: '0px',
                gap: '12px',
              }}
            >
<CheckCircleIcon 
  className="w-5 h-5 text-white flex-shrink-0" 
/>                 <span 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  lineHeight: '1.5',
                  color: '#ffffff',
                }}
              >
                Experience life in Australia with our help.
              </span>
            </div>
            <div 
              className="flex items-center"
              style={{
                paddingTop: '12px',
                paddingBottom: '12px',
                paddingLeft: '0px',
                paddingRight: '0px',
                gap: '12px',
              }}
            >
<CheckCircleIcon 
  className="w-5 h-5 text-white flex-shrink-0" 
/>                 <span 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  lineHeight: '1.5',
                  color: '#ffffff',
                }}
              >
                Partnerships assist with visas and migration.
              </span>
            </div>
          </div>
          
          {/* CTA Button */}
          <button
  className="flex items-center justify-center rounded-[10px] transition-opacity hover:opacity-90"
  style={{
    backgroundColor: '#2e6cbc',
    padding: '8px 20px',
    gap: '8px',
    fontFamily: 'Roboto, sans-serif',
    fontSize: '16px',
    fontWeight: 700,
    lineHeight: '1.5',
    color: '#f9f9f9',
    width: 'fit-content',
  }}
>
  Book Free Consultation
  <ArrowUpRight size={20} />
</button>
        </div>
      </div>
    </section>
  )
}
