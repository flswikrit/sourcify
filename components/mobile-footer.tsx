'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react'

export default function MobileFooter() {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [linksOpen, setLinksOpen] = useState(false)

  return (
    <footer className="md:hidden bg-[#2E6CBC] text-white py-8 px-4">
      <div className="space-y-6">
        {/* Logo and Intro */}
        <div>
          <Image
            src="/sourcify-logo.png"
            alt="Sourcify Logo"
            width={100}
            height={32}
            className="h-8 w-auto mb-4"
          />
          <p className="text-blue-100 text-sm">
            Are you looking for your next career opportunity? Look no further than Sourcify! We work with top companies around the world to connect them with top talent like you.
          </p>
        </div>

        {/* Services Accordion */}
        <div className="border-t border-blue-400 pt-4">
          <button
            onClick={() => setServicesOpen(!servicesOpen)}
            className="flex items-center justify-between w-full font-semibold text-lg"
          >
            Our Services
            <ChevronDown size={20} className={`transform transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {servicesOpen && (
            <ul className="space-y-2 text-blue-100 text-sm mt-4 pl-4">
              <li><a href="#" className="hover:text-white">Business Plan</a></li>
              <li><a href="#" className="hover:text-white">Labour Marketing Test</a></li>
              <li><a href="#" className="hover:text-white">Migration Law Report</a></li>
              <li><a href="#" className="hover:text-white">Labour Agreement</a></li>
            </ul>
          )}
        </div>

        {/* Useful Links Accordion */}
        <div className="border-t border-blue-400 pt-4">
          <button
            onClick={() => setLinksOpen(!linksOpen)}
            className="flex items-center justify-between w-full font-semibold text-lg"
          >
            Useful Links
            <ChevronDown size={20} className={`transform transition-transform ${linksOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {linksOpen && (
            <ul className="space-y-2 text-blue-100 text-sm mt-4 pl-4">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Get in Touch</Link></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          )}
        </div>

        {/* Contact Info */}
        <div className="border-t border-blue-400 pt-4">
          <h4 className="font-semibold mb-3 text-lg">Contact Us</h4>
          <ul className="space-y-2 text-blue-100 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} /> 0426 402 487
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> info@sourcify.com.au
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Pitt St, Sydney, Australia, 2000
            </li>
          </ul>
        </div>

        {/* Acknowledgement */}
        <div className="border-t border-blue-400 pt-4">
          <p className="text-blue-100 text-xs">
            Sourcify acknowledges the Traditional Owners of the lands and waters on which we live and work. We pay respect to Elders past and present as the custodians of the world's oldest continuing cultures.
          </p>
        </div>

        {/* Footer Links */}
        <div className="border-t border-blue-400 pt-4 text-center text-blue-100 text-xs space-y-2">
          <p>Copyright © 2025 Sourcify. All Rights Reserved | Powered by Flowzi</p>
          <div className="space-x-2">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
