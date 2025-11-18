import type { Metadata } from 'next'
import { Roboto, Istok_Web } from 'next/font/google'
import { Suspense } from 'react'
import { ScrollToTopProvider } from '@/components/scroll-to-top-provider'
import './globals.css'

const _roboto = Roboto({ weight: ['400', '500', '600', '700'], subsets: ['latin'] });
const _istokWeb = Istok_Web({ weight: ['700'], subsets: ['latin'], variable: '--font-istok' });

export const metadata: Metadata = {
  title: 'Sourcify - Talent & Migration Solutions',
  description: 'Empowering limitless talent through borderless opportunities',
  icons: {
    icon: [
      {
        url: '/sourcify-logo.png',
        type: 'image/png',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_roboto.className} ${_istokWeb.variable} font-sans antialiased`}>
        <Suspense fallback={null}>
          <ScrollToTopProvider />
        </Suspense>
        {children}
      </body>
    </html>
  )
}
