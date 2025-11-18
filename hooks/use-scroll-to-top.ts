'use client'

import { useEffect } from 'react'
import { useSearchParams, usePathname } from 'next/navigation'

export function useScrollToTop() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Scroll to top when route or search params change
    window.scrollTo(0, 0)
  }, [pathname, searchParams])
}
