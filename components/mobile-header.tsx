'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import MobileMenu from './mobile-menu'

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="hidden md:hidden bg-[#2c3e50] text-white px-4 py-3 flex items-center justify-between fixed w-full top-0 z-50">
        <Link href="/" className="flex items-center">
          <Image
            src="/sourcify-logo.png"
            alt="Sourcify Logo"
            width={100}
            height={32}
            className="h-8 w-auto"
          />
        </Link>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
    </>
  )
}
