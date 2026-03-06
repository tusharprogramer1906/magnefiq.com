import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: '#ffa500',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://magnefiq.in'),
  title: 'Global Digital Marketing Agency | Magnefiq – Be Seen, Be Chosen',
  description: 'Magnefiq is a performance-driven digital marketing agency helping businesses worldwide grow through SEO, Paid Advertising, Social Media Marketing, and High-Converting Websites.',
  generator: 'Magnefiq',
  applicationName: 'Magnefiq',
  keywords: ['digital marketing', 'SEO', 'digital marketing agency', 'performance marketing', 'Google Ads', 'social media marketing'],
  authors: [{ name: 'Magnefiq' }],
  creator: 'Magnefiq',
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://magnefiq.in',
    siteName: 'Magnefiq',
    title: 'Global Digital Marketing Agency | Magnefiq',
    description: 'Performance-driven digital marketing agency helping businesses worldwide grow through SEO, paid ads, social media, and web development.',
    images: [
      {
        url: '/images/magnefiq-20logo-20-281-29-20-281-29.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Magnefiq - Digital Marketing Agency',
    description: 'Be Seen. Be Chosen.',
  },
  icons: {
    icon: [
      {
        url: '/Magnefiq.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/Magnefiq.svg',
    shortcut: '/Magnefiq.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${_geist.className} font-sans antialiased bg-background text-foreground`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='light')d.classList.remove('dark');else if(t==='dark')d.classList.add('dark');else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches)d.classList.add('dark');else d.classList.remove('dark');})();`,
          }}
        />
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
