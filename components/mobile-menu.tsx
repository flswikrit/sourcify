'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, ChevronDown } from 'lucide-react'

interface MobileMenuProps {
  onClose: () => void
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <div className="hidden md:hidden fixed inset-0 bg-white z-40 pt-16 overflow-y-auto">
      <div className="p-4">
        <nav className="space-y-4">
          <Link 
            href="/" 
            className="block text-lg font-medium text-gray-800 py-2"
            onClick={onClose}
          >
            Home
          </Link>
          
          <Link 
            href="/about" 
            className="block text-lg font-medium text-gray-800 py-2"
            onClick={onClose}
          >
            About Us
          </Link>
          
          <Link 
            href="/contact" 
            className="block text-lg font-medium text-gray-800 py-2"
            onClick={onClose}
          >
            Contact Us
          </Link>
          
          <Link 
            href="/careers" 
            className="block text-lg font-medium text-gray-800 py-2"
            onClick={onClose}
          >
            Careers
          </Link>

          <div>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center justify-between w-full text-lg font-medium text-gray-800 py-2"
            >
              Our Services
              <ChevronDown size={20} className={`transform transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {servicesOpen && (
              <div className="pl-4 space-y-2 mt-2 border-l-2 border-[#2E6CBC]">
                <Link 
                  href="/services" 
                  className="block text-base text-gray-600 py-1"
                  onClick={onClose}
                >
                  Link Five
                </Link>
                <Link 
                  href="/services" 
                  className="block text-base text-gray-600 py-1"
                  onClick={onClose}
                >
                  Link Six
                </Link>
                <Link 
                  href="/services" 
                  className="block text-base text-gray-600 py-1"
                  onClick={onClose}
                >
                  Link Seven
                </Link>
              </div>
            )}
          </div>
        </nav>

        <button className="w-full bg-[#2E6CBC] text-white py-3 rounded font-semibold mt-8 flex items-center justify-center gap-2">
          📞 Call Us
        </button>
      </div>
    </div>
  )
}
