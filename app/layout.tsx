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
  title: 'Digital Marketing Agency in South Delhi | Magnefiq – Be Seen, Be Chosen',
  description: 'Magnefiq is a results-driven digital marketing agency in South Delhi offering SEO, local SEO, social media marketing, Google Ads, and website development.',
  generator: 'Magnefiq',
  applicationName: 'Magnefiq',
  keywords: ['digital marketing', 'SEO', 'digital marketing agency', 'South Delhi', 'Google Ads', 'social media marketing'],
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
    title: 'Digital Marketing Agency in South Delhi | Magnefiq',
    description: 'Results-driven digital marketing agency offering SEO, social media, Google Ads, and website development.',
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
