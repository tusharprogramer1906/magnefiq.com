'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-lg">⚡</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline">Magnefiq</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/about" className="text-foreground hover:text-accent transition-colors">
            About
          </Link>
          <div className="group relative">
            <button className="text-foreground hover:text-accent transition-colors flex items-center gap-1">
              Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-56 bg-card rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <Link href="/services/seo" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-t-lg">
                SEO & Local SEO
              </Link>
              <Link href="/services/social-media" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground">
                Social Media Marketing
              </Link>
              <Link href="/services/google-ads" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground">
                Google Ads & PPC
              </Link>
              <Link href="/services/web-design" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground">
                Website Design
              </Link>
              <Link href="/services/branding-content" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground">
                Branding & Content
              </Link>
              <Link href="/services/marketing-automation" className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-b-lg">
                Marketing Automation
              </Link>
            </div>
          </div>
          <Link href="/portfolio" className="text-foreground hover:text-accent transition-colors">
            Portfolio
          </Link>
          <Link href="/blog" className="text-foreground hover:text-accent transition-colors">
            Blog
          </Link>
          <Link href="/contact" className="text-foreground hover:text-accent transition-colors">
            Contact
          </Link>
        </div>

        {/* Theme toggle + CTA */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/audit"
            className="hidden sm:inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
          >
            Book Free Audit
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-card rounded-lg transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-2">
            <Link href="/" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              About
            </Link>
            <div className="px-4 py-2">
              <p className="font-semibold text-sm mb-2">Services</p>
              <div className="pl-2 space-y-1">
                <Link href="/services/seo" className="block text-sm hover:text-accent transition-colors">
                  SEO & Local SEO
                </Link>
                <Link href="/services/social-media" className="block text-sm hover:text-accent transition-colors">
                  Social Media Marketing
                </Link>
                <Link href="/services/google-ads" className="block text-sm hover:text-accent transition-colors">
                  Google Ads & PPC
                </Link>
                <Link href="/services/web-design" className="block text-sm hover:text-accent transition-colors">
                  Website Design
                </Link>
                <Link href="/services/branding-content" className="block text-sm hover:text-accent transition-colors">
                  Branding & Content
                </Link>
                <Link href="/services/marketing-automation" className="block text-sm hover:text-accent transition-colors">
                  Marketing Automation
                </Link>
              </div>
            </div>
            <Link href="/portfolio" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              Portfolio
            </Link>
            <Link href="/blog" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              Contact
            </Link>
            <Link
              href="/audit"
              className="block w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold text-center mt-4"
            >
              Book Free Audit
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
