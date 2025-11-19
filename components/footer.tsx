import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/solid'


export default function Footer() {
  return (
    <footer 
      className="w-full text-white"
      style={{
        backgroundColor: '#2e6cbc',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '80px',
        paddingBottom: '80px',
      }}
    >
      <div 
        className="mx-auto"
        style={{
          maxWidth: '1280px',
        }}
      >
        {/* Main Content */}
        <div 
          className="flex flex-col md:flex-row mb-8"
          style={{
            gap: '80px',
            marginBottom: '50px',
          }}
        >
          {/* Logo & Description */}
          <div 
            style={{
              width: '500px',
            }}
          >
            <div 
              className="mb-6"
              style={{
                marginBottom: '24px',
              }}
            >
              <Image
                src="/sourcify-logo.png"
                alt="Sourcify Logo"
                width={40}
                height={40}
                style={{
                  width: '102.75px',
                  height: '40.21px',
                  objectFit: 'contain',
                }}
              />
            </div>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#f9f9f9',
                marginBottom: '16px',
              }}
            >
              Ready to take the next step in your career?
            </p>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#f9f9f9',
              }}
            >
              Sourcify is here to help. We partner with leading companies across the globe to connect exceptional talent just like you with exciting new opportunities. Let's find your perfect fit.
            </p>
          </div>
          
          {/* Link Columns */}
          <div 
            className="flex flex-col md:flex-row flex-1"
            style={{
              gap: '40px',
            }}
          >
            {/* Our Services Column */}
            <div className="flex flex-col" style={{ gap: '16px' }}>
              <h4 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Our Services
              </h4>
              <ul 
                className="flex flex-col"
                style={{
                  gap: '8px',
                }}
              >
                <li>
                  <Link 
                    href="/services" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    On-demand talent sourcing
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/services" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Niche Sector Sourcing
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/services" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Labour Market Testing (LMT)
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/services" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Corporate Visa Compliance Solutions
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/services" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Education Advice
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Useful Links Column */}
            <div className="flex flex-col" style={{ gap: '16px' }}>
              <h4 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Useful Links
              </h4>
              <ul 
                className="flex flex-col"
                style={{
                  gap: '8px',
                }}
              >
                <li>
                  <Link 
                    href="/" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/about" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Get in Touch
                  </Link>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                      paddingTop: '8px',
                      paddingBottom: '8px',
                    }}
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Contact Us Column */}
            <div className="flex flex-col" style={{ gap: '16px' }}>
              <h4 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Contact Us
              </h4>
              <ul 
                className="flex flex-col"
                style={{
                  gap: '12px',
                }}
              >
                <li 
                  className="flex items-center"
                  style={{
                    gap: '12px',
                  }}
                >
<PhoneIcon className="w-5 h-5 text-white" />
<span 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                    }}
                  >
                    0426 402 487
                  </span>
                </li>
                <li 
                  className="flex items-center"
                  style={{
                    gap: '12px',
                  }}
                >
<EnvelopeIcon 
  className="w-5 h-5 text-[#F4F5F5]"
/>                  <span 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                    }}
                  >
                    info@sourcify.com.au
                  </span>
                </li>
                <li 
                  className="flex items-center"
                  style={{
                    gap: '12px',
                  }}
                >
<MapPinIcon 
  className="w-5 h-5 text-[#F4F5F5]"
/>                  <span 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.5',
                      color: '#f9f9f9',
                    }}
                  >
                    Pitt St. Sydney, Australia, 2000
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div 
          style={{
            width: '100%',
            height: '1px',
            backgroundColor: '#F9F9F9',
            marginBottom: '32px',
          }}
        />
        
        {/* Credits Section */}
        <div 
          className="flex flex-col"
          style={{
            gap: '32px',
          }}
        >
          {/* Acknowledgement of Country */}
          <div>
            <h4 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                lineHeight: '1.5',
                color: '#f9f9f9',
                marginBottom: '8px',
              }}
            >
              Acknowledgement of Country
            </h4>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#f9f9f9',
              }}
            >
              Sourcify acknowledges the Traditional Owners of the lands and waters on which we live and work. We pay respect to elders' past and present as the custodians of the world's oldest continuing cultures.
            </p>
          </div>
          
          {/* Copyright Row */}
          <div 
            className="flex flex-col md:flex-row justify-between items-center"
            style={{
              gap: '24px',
            }}
          >
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#f9f9f9',
              }}
            >
              Copyright © 2025 Sourcify, All Rights Reserved | Powered by Flowzi
            </p>
            <div 
              className="flex"
              style={{
                gap: '24px',
              }}
            >
              <a 
                href="#" 
                className="hover:opacity-80 transition-opacity underline"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="hover:opacity-80 transition-opacity underline"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Terms of Service
              </a>
              <a 
                href="#" 
                className="hover:opacity-80 transition-opacity underline"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  color: '#f9f9f9',
                }}
              >
                Cookies Settings
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
