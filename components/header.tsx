'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Phone } from 'lucide-react'
import { PhoneIcon } from '@heroicons/react/24/solid'


export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      <header 
        className="fixed w-full top-0 z-50 flex items-center justify-between"
        style={{
          backgroundColor: '#2C4361',
          paddingLeft: '64px',
          paddingRight: '64px',
          paddingTop: '0px',
          paddingBottom: '0px',
          height: 'auto',
          minHeight: '60px',
        }}
      >
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center"
          style={{
            height: '40px',
            width: 'auto',
          }}
        >
          <Image
            src="/sourcify-logo.png"
            alt="Sourcify Logo"
            width={40}
            height={40}
            style={{
              width: '85.4px',
              height: '40px',
              objectFit: 'contain',
            }}
            priority
          />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center" style={{ gap: '32px' }}>
          <Link 
            href="/" 
            className="text-white hover:opacity-80 transition-opacity"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#ffffff',
            }}
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className="text-white hover:opacity-80 transition-opacity"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#ffffff',
            }}
          >
            About Us
          </Link>
          
          {/* Services Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center text-white hover:opacity-80 transition-opacity"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#ffffff',
                gap: '4px',
              }}
            >
              Our Services
              <ChevronDown size={24} style={{ width: '24px', height: '24px' }} />
            </button>
            {isDropdownOpen && (
              <div 
                className="absolute top-full left-0 mt-8 rounded-[10px] z-10"
                style={{
                  width: '189px',
                  backgroundColor: '#f9f9f9',
                  padding: '24px',
                  gap: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Link 
                  href="/services" 
                  className="text-black hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '16px',
                    color: '#000000',
                  }}
                >
                  Business Plan
                </Link>
                <div style={{ height: '1px', backgroundColor: '#F3F4F6', width: '100%' }}></div>
                <Link 
                  href="/services?service=lmt" 
                  className="text-black hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '16px',
                    color: '#000000',
                  }}
                >
                  Labour Market Testing (LMT)
                </Link>
                <div style={{ height: '1px', backgroundColor: '#F3F4F6', width: '100%' }}></div>
                <Link 
                  href="/services?service=migration" 
                  className="text-black hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '16px',
                    color: '#000000',
                  }}
                >
                  Migration Law Report Package
                </Link>
                <div style={{ height: '1px', backgroundColor: '#F3F4F6', width: '100%' }}></div>
                <Link 
                  href="/services?service=labour-agreements" 
                  className="text-black hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '16px',
                    color: '#000000',
                  }}
                >
                  Labour Agreements
                </Link>
              </div>
            )}
          </div>
          
          <Link 
            href="/contact" 
            className="text-white hover:opacity-80 transition-opacity"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#ffffff',
            }}
          >
            Contact Us
          </Link>
          <Link 
            href="/careers" 
            className="text-white hover:opacity-80 transition-opacity"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#ffffff',
            }}
          >
            Careers
          </Link>
          
          {/* Call Us Button */}
          <a 
            href="tel:0426402487"
            className="flex items-center text-white rounded-[10px] hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: '#2e6cbc',
              paddingLeft: '24px',
              paddingRight: '24px',
              paddingTop: '12px',
              paddingBottom: '12px',
              gap: '12px',
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 700,
              lineHeight: '1.5',
              color: '#f9f9f9',
              textDecoration: 'none',
            }}
          >
<PhoneIcon className="w-5 h-5 text-white" />
Call Us?
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 top-20 bg-white z-40 md:hidden overflow-y-auto"
          style={{ paddingTop: '24px', paddingBottom: '24px', paddingLeft: '24px', paddingRight: '24px' }}
        >
          <div className="space-y-4">
            <Link 
              href="/" 
              className="block py-2 text-gray-800 font-medium hover:text-[#2E6CBC]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="block py-2 text-gray-800 font-medium hover:text-[#2E6CBC]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              className="block py-2 text-gray-800 font-medium hover:text-[#2E6CBC]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link 
              href="/careers" 
              className="block py-2 text-gray-800 font-medium hover:text-[#2E6CBC]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Careers
            </Link>
            <div className="border-t pt-4">
              <Link 
                href="/services" 
                className="block py-2 text-gray-800 font-medium hover:text-[#2E6CBC]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Services
              </Link>
            </div>
            <div className="pt-4 border-t">
              <a 
                href="tel:0426402487"
                className="w-full bg-[#2E6CBC] text-white px-6 py-3 rounded-[10px] font-semibold hover:bg-blue-700 flex items-center justify-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ textDecoration: 'none' }}
              >
                <Phone size={20} />
                Call Us?
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
